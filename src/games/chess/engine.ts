/**
 * Chess rules + a small alpha-beta bot.
 * Squares 0..63, index 0 = a8, 63 = h1. Pieces: "PNBRQK" white, "pnbrqk" black, "" empty.
 */
export type Color = "w" | "b";
export type Move = { from: number; to: number; promo?: string; capture?: string; castle?: "K" | "Q"; ep?: boolean; double?: boolean };
export type State = {
  b: string[];
  turn: Color;
  castle: string; // subset of "KQkq"
  ep: number; // en passant target square or -1
  half: number;
  full: number;
};

export const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export function fromFEN(fen: string): State {
  const [pos, turn, castle, ep, half, full] = fen.split(" ");
  const b: string[] = [];
  for (const ch of pos.replace(/\//g, "")) {
    if (/\d/.test(ch)) for (let i = 0; i < Number(ch); i++) b.push("");
    else b.push(ch);
  }
  return { b, turn: turn as Color, castle: castle === "-" ? "" : castle, ep: ep === "-" ? -1 : sq(ep), half: Number(half ?? 0), full: Number(full ?? 1) };
}

export const file = (i: number) => i % 8;
export const rank = (i: number) => 8 - Math.floor(i / 8);
export const sq = (name: string) => (8 - Number(name[1])) * 8 + (name.charCodeAt(0) - 97);
export const name = (i: number) => String.fromCharCode(97 + file(i)) + rank(i);
export const colorOf = (p: string): Color | null => (!p ? null : p === p.toUpperCase() ? "w" : "b");

const N_OFF = [-17, -15, -10, -6, 6, 10, 15, 17];
const K_OFF = [-9, -8, -7, -1, 1, 7, 8, 9];
const onBoard = (from: number, to: number, maxDf: number) => to >= 0 && to < 64 && Math.abs(file(to) - file(from)) <= maxDf;

export function attacked(b: string[], s: number, by: Color): boolean {
  // pawns
  const pawn = by === "w" ? "P" : "p";
  const pr = by === "w" ? 8 : -8; // pawns attack "up" for white: attacker sits below the square
  for (const df of [-1, 1]) {
    const f = s + pr + df;
    if (onBoard(s, f, 1) && Math.abs(Math.floor(f / 8) - Math.floor(s / 8)) === 1 && b[f] === pawn) return true;
  }
  const knight = by === "w" ? "N" : "n";
  for (const o of N_OFF) {
    const t = s + o;
    if (onBoard(s, t, 2) && b[t] === knight) return true;
  }
  const king = by === "w" ? "K" : "k";
  for (const o of K_OFF) {
    const t = s + o;
    if (onBoard(s, t, 1) && b[t] === king) return true;
  }
  const rq = by === "w" ? ["R", "Q"] : ["r", "q"];
  const bq = by === "w" ? ["B", "Q"] : ["b", "q"];
  for (const [o, set] of [
    [-8, rq],
    [8, rq],
    [-1, rq],
    [1, rq],
    [-9, bq],
    [-7, bq],
    [7, bq],
    [9, bq],
  ] as [number, string[]][]) {
    let t = s;
    for (;;) {
      const n = t + o;
      if (!onBoard(t, n, 1)) break;
      t = n;
      if (b[t]) {
        if (set.includes(b[t])) return true;
        break;
      }
    }
  }
  return false;
}

export const kingSq = (b: string[], c: Color) => b.indexOf(c === "w" ? "K" : "k");
export const inCheck = (s: State, c: Color = s.turn) => attacked(s.b, kingSq(s.b, c), c === "w" ? "b" : "w");

function pseudo(s: State): Move[] {
  const out: Move[] = [];
  const { b, turn } = s;
  const enemy: Color = turn === "w" ? "b" : "w";
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p || colorOf(p) !== turn) continue;
    const t = p.toLowerCase();
    if (t === "p") {
      const dir = turn === "w" ? -8 : 8;
      const startRank = turn === "w" ? 2 : 7;
      const lastRank = turn === "w" ? 8 : 1;
      const one = i + dir;
      const push = (to: number, extra: Partial<Move> = {}) => {
        if (rank(to) === lastRank) for (const pr of "qrbn") out.push({ from: i, to, promo: turn === "w" ? pr.toUpperCase() : pr, ...extra });
        else out.push({ from: i, to, ...extra });
      };
      if (one >= 0 && one < 64 && !b[one]) {
        push(one);
        const two = i + dir * 2;
        if (rank(i) === startRank && !b[two]) out.push({ from: i, to: two, double: true });
      }
      for (const df of [-1, 1]) {
        const to = one + df;
        if (!onBoard(one, to, 1) || Math.abs(file(to) - file(i)) !== 1) continue;
        if (b[to] && colorOf(b[to]) === enemy) push(to, { capture: b[to] });
        else if (to === s.ep) out.push({ from: i, to, ep: true, capture: turn === "w" ? "p" : "P" });
      }
    } else if (t === "n" || t === "k") {
      for (const o of t === "n" ? N_OFF : K_OFF) {
        const to = i + o;
        if (!onBoard(i, to, t === "n" ? 2 : 1)) continue;
        if (b[to] && colorOf(b[to]) === turn) continue;
        out.push({ from: i, to, capture: b[to] || undefined });
      }
      if (t === "k") {
        const home = turn === "w" ? 60 : 4;
        if (i === home && !attacked(b, i, enemy)) {
          const K = turn === "w" ? "K" : "k";
          const Q = turn === "w" ? "Q" : "q";
          const R = turn === "w" ? "R" : "r";
          if (s.castle.includes(K) && !b[i + 1] && !b[i + 2] && b[i + 3] === R && !attacked(b, i + 1, enemy) && !attacked(b, i + 2, enemy)) out.push({ from: i, to: i + 2, castle: "K" });
          if (s.castle.includes(Q) && !b[i - 1] && !b[i - 2] && !b[i - 3] && b[i - 4] === R && !attacked(b, i - 1, enemy) && !attacked(b, i - 2, enemy)) out.push({ from: i, to: i - 2, castle: "Q" });
        }
      }
    } else {
      const dirs = t === "r" ? [-8, 8, -1, 1] : t === "b" ? [-9, -7, 7, 9] : [-8, 8, -1, 1, -9, -7, 7, 9];
      for (const o of dirs) {
        let cur = i;
        for (;;) {
          const to = cur + o;
          if (!onBoard(cur, to, 1)) break;
          cur = to;
          if (b[to]) {
            if (colorOf(b[to]) === enemy) out.push({ from: i, to, capture: b[to] });
            break;
          }
          out.push({ from: i, to });
        }
      }
    }
  }
  return out;
}

export function make(s: State, m: Move): State {
  const b = s.b.slice();
  const p = b[m.from];
  b[m.to] = m.promo ?? p;
  b[m.from] = "";
  if (m.ep) b[m.to + (s.turn === "w" ? 8 : -8)] = "";
  if (m.castle === "K") {
    b[m.to - 1] = b[m.to + 1];
    b[m.to + 1] = "";
  } else if (m.castle === "Q") {
    b[m.to + 1] = b[m.to - 2];
    b[m.to - 2] = "";
  }
  let castle = s.castle;
  const strip = (chars: string) => {
    for (const ch of chars) castle = castle.replace(ch, "");
  };
  if (p === "K") strip("KQ");
  if (p === "k") strip("kq");
  for (const sqx of [m.from, m.to]) {
    if (sqx === 63) strip("K");
    if (sqx === 56) strip("Q");
    if (sqx === 7) strip("k");
    if (sqx === 0) strip("q");
  }
  return {
    b,
    turn: s.turn === "w" ? "b" : "w",
    castle,
    ep: m.double ? (m.from + m.to) / 2 : -1,
    half: p.toLowerCase() === "p" || m.capture ? 0 : s.half + 1,
    full: s.full + (s.turn === "b" ? 1 : 0),
  };
}

export function legal(s: State): Move[] {
  return pseudo(s).filter((m) => {
    const n = make(s, m);
    return !attacked(n.b, kingSq(n.b, s.turn), n.turn);
  });
}

export const key = (s: State) => s.b.map((p) => p || ".").join("") + s.turn + s.castle + s.ep;

function insufficient(b: string[]): boolean {
  const pieces = b.filter((p) => p && p.toLowerCase() !== "k");
  if (pieces.length === 0) return true;
  if (pieces.length === 1 && "nNbB".includes(pieces[0])) return true;
  return false;
}

export type Outcome = { over: false } | { over: true; result: "w" | "b" | "draw"; reason: "checkmate" | "stalemate" | "fifty" | "material" | "repetition" };

export function outcome(s: State, history: string[] = []): Outcome {
  const moves = legal(s);
  if (moves.length === 0) return inCheck(s) ? { over: true, result: s.turn === "w" ? "b" : "w", reason: "checkmate" } : { over: true, result: "draw", reason: "stalemate" };
  if (s.half >= 100) return { over: true, result: "draw", reason: "fifty" };
  if (insufficient(s.b)) return { over: true, result: "draw", reason: "material" };
  const k = key(s);
  if (history.filter((h) => h === k).length >= 3) return { over: true, result: "draw", reason: "repetition" };
  return { over: false };
}

/* ---------------- Bot ---------------- */

const VAL: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
// Piece-square tables from white's point of view (index 0 = a8).
const PST: Record<string, number[]> = {
  p: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  n: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  b: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  r: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  k: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
};

/** Static evaluation from the side to move's point of view. */
function evaluate(s: State): number {
  let score = 0;
  for (let i = 0; i < 64; i++) {
    const p = s.b[i];
    if (!p) continue;
    const t = p.toLowerCase();
    const white = p !== t;
    const v = VAL[t] + PST[t][white ? i : i ^ 56];
    score += white ? v : -v;
  }
  return s.turn === "w" ? score : -score;
}

const order = (ms: Move[]) => ms.sort((a, b) => (b.capture ? VAL[b.capture.toLowerCase()] * 10 - VAL[s0(b)] : 0) + (b.promo ? 800 : 0) - ((a.capture ? VAL[a.capture.toLowerCase()] * 10 - VAL[s0(a)] : 0) + (a.promo ? 800 : 0)));
let curBoard: string[] = [];
const s0 = (m: Move) => (curBoard[m.from] || "p").toLowerCase();

/** Make a pseudo-legal move; null if it leaves our own king in check. */
function tryMake(s: State, m: Move): State | null {
  const n = make(s, m);
  return attacked(n.b, kingSq(n.b, s.turn), n.turn) ? null : n;
}

function quiesce(s: State, alpha: number, beta: number, depth: number): number {
  const stand = evaluate(s);
  if (stand >= beta || depth === 0) return stand;
  if (alpha < stand) alpha = stand;
  curBoard = s.b;
  const caps = order(pseudo(s).filter((m) => m.capture));
  for (const m of caps) {
    const n = tryMake(s, m);
    if (!n) continue;
    const v = -quiesce(n, -beta, -alpha, depth - 1);
    if (v >= beta) return v;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

function search(s: State, depth: number, alpha: number, beta: number, ply: number): number {
  if (s.half >= 100) return 0;
  if (depth === 0) return quiesce(s, alpha, beta, 3);
  const moves = pseudo(s);
  curBoard = s.b;
  order(moves);
  let best = -Infinity;
  let any = false;
  for (const m of moves) {
    const n = tryMake(s, m);
    if (!n) continue;
    any = true;
    const v = -search(n, depth - 1, -beta, -alpha, ply + 1);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  if (!any) return inCheck(s) ? -100000 + ply : 0;
  return best;
}

/** A quick score of the position for the evaluation bar: pawns, + is good for white (a short capture search). */
export function assess(s: State): number {
  const v = quiesce(s, -Infinity, Infinity, 3);
  return (s.turn === "w" ? v : -v) / 100;
}

export function botMove(s: State, level: "easy" | "medium" | "hard"): Move {
  const moves = legal(s);
  if (level === "easy" && Math.random() < 0.35) {
    // a casual move, but still grab hanging material sometimes
    const caps = moves.filter((m) => m.capture);
    if (caps.length && Math.random() < 0.5) return caps[Math.floor(Math.random() * caps.length)];
    return moves[Math.floor(Math.random() * moves.length)];
  }
  const depth = level === "easy" ? 1 : level === "medium" ? 2 : 3;
  curBoard = s.b;
  order(moves);
  let best = -Infinity;
  let picks: Move[] = [];
  for (const m of moves) {
    const v = -search(make(s, m), depth - 1, -Infinity, Infinity, 1);
    // small noise so Hops doesn't play the identical game every time
    const noisy = v + (level === "hard" ? 0 : Math.random() * (level === "easy" ? 60 : 20));
    if (noisy > best + 0.001) {
      best = noisy;
      picks = [m];
    } else if (Math.abs(noisy - best) < 0.001) picks.push(m);
  }
  return picks[Math.floor(Math.random() * picks.length)];
}

export function perft(s: State, d: number): number {
  if (d === 0) return 1;
  let n = 0;
  for (const m of legal(s)) n += perft(make(s, m), d - 1);
  return n;
}

/* ---------------- Teach me ---------------- */

export type LessonKind =
  | "mate"
  | "escapeKing"
  | "escapeTake"
  | "escapeBlock"
  | "promote"
  | "free"
  | "trade"
  | "swap"
  | "fork"
  | "attack"
  | "rescue"
  | "castle"
  | "develop"
  | "centre"
  | "passed"
  | "check"
  | "safe";
/** What Hops suggests: the move, why, and the pieces the explanation names (lowercase letters). */
export type Lesson = { kind: LessonKind; move: Move; piece: string; target?: string; targets?: string[] };

const lower = (p: string) => p.toLowerCase();

/** Enemy pieces (not pawns) that the piece on `at` attacks, by square. */
function hits(s: State, at: number): number[] {
  const c = colorOf(s.b[at]);
  if (!c) return [];
  const view: State = { ...s, turn: c, castle: "", ep: -1 };
  return pseudo(view)
    .filter((m) => m.from === at && m.capture && lower(m.capture) !== "p")
    .map((m) => m.to);
}

/** Could the piece on `at` be won by its owner's opponent? (attacked and unguarded, or attacked by something cheaper) */
function hanging(b: string[], at: number): boolean {
  const p = b[at];
  const c = colorOf(p);
  if (!c) return false;
  const them: Color = c === "w" ? "b" : "w";
  if (!attacked(b, at, them)) return false;
  if (!attacked(b, at, c)) return true;
  const s: State = { b, turn: them, castle: "", ep: -1, half: 0, full: 1 };
  return pseudo(s).some((m) => m.to === at && VAL[lower(b[m.from])] < VAL[lower(p)]);
}

/** No enemy pawn ahead of it on its own or the next files. */
function passedPawn(b: string[], at: number): boolean {
  const p = b[at];
  if (lower(p) !== "p") return false;
  const white = p === "P";
  const enemy = white ? "p" : "P";
  const f = file(at);
  for (let r = Math.floor(at / 8) + (white ? -1 : 1); r >= 0 && r < 8; r += white ? -1 : 1) {
    for (const df of [-1, 0, 1]) {
      const ff = f + df;
      if (ff >= 0 && ff < 8 && b[r * 8 + ff] === enemy) return false;
    }
  }
  return true;
}

const CENTRE = new Set([27, 28, 35, 36]); // d5 e5 d4 e4

/** Say what a move does, the way a coach would. */
export function explain(s: State, m: Move): Lesson {
  const piece = lower(s.b[m.from]);
  const n = make(s, m);
  const L = (kind: LessonKind, extra: Partial<Lesson> = {}): Lesson => ({ kind, move: m, piece, ...extra });
  if (inCheck(n) && !legal(n).length) {
    // name the piece that gives the check: after a quiet or discovered mate it isn't the one that moved
    const king = kingSq(n.b, n.turn);
    const hitsKing = pseudo({ ...n, turn: s.turn, castle: "", ep: -1 }).filter((x) => x.to === king);
    const by = hitsKing.find((x) => x.from === m.to) ?? hitsKing[0];
    return { ...L("mate"), piece: by ? lower(n.b[by.from]) : piece };
  }
  if (inCheck(s)) {
    if (m.capture) return L("escapeTake", { target: lower(m.capture) });
    if (piece === "k") return L("escapeKing");
    return L("escapeBlock");
  }
  const safeThere = !hanging(n.b, m.to);
  if (m.promo && safeThere) return L("promote");
  if (m.capture) {
    const cap = lower(m.capture);
    if (!attacked(n.b, m.to, n.turn)) return L("free", { target: cap });
    if (VAL[cap] > VAL[piece]) return L("trade", { target: cap });
    if (Math.abs(VAL[cap] - VAL[piece]) <= 10) return L("swap", { target: cap });
  }
  if (safeThere && piece !== "k") {
    const big = hits(n, m.to).filter((t) => lower(n.b[t]) === "k" || VAL[lower(n.b[t])] > VAL[piece] || hanging(n.b, t));
    if (big.length >= 2) {
      const ts = big.map((t) => lower(n.b[t])).sort((a, b) => (a === "k" ? -1 : b === "k" ? 1 : VAL[b] - VAL[a]));
      return L("fork", { targets: ts.slice(0, 2) });
    }
    if (big.length === 1 && lower(n.b[big[0]]) !== "k") return L("attack", { target: lower(n.b[big[0]]) });
  }
  if (!m.capture && piece !== "p" && hanging(s.b, m.from) && safeThere) return L("rescue");
  if (m.castle) return L("castle");
  const opening = s.full <= 12;
  const backRank = s.turn === "w" ? 7 : 0;
  if (opening && (piece === "n" || piece === "b") && Math.floor(m.from / 8) === backRank && safeThere) return L("develop");
  if (opening && piece === "p" && CENTRE.has(m.to) && safeThere) return L("centre");
  if (piece === "p" && passedPawn(n.b, m.to) && safeThere) return L("passed");
  if (inCheck(n) && safeThere) return L("check");
  return L("safe");
}

/** Clearest ideas first: among equally good moves Hops shows the one that teaches most. */
const KIND_RANK: LessonKind[] = ["mate", "escapeTake", "escapeBlock", "escapeKing", "promote", "free", "fork", "trade", "rescue", "castle", "develop", "centre", "passed", "attack", "swap", "check", "safe"];

/**
 * "Teach me": a strong move for the side to move, explained by what it does.
 * The bot's own search rates every move; among the ones (nearly) as good as the best,
 * Hops picks the one with the clearest idea. Heavy: run it in the bot worker.
 */
export function teach(s: State): Lesson | null {
  const moves = legal(s);
  if (!moves.length) return null;
  for (const m of moves) {
    const n = make(s, m);
    if (inCheck(n) && !legal(n).length) return explain(s, m);
  }
  curBoard = s.b;
  order(moves);
  const list = moves.map((m) => ({ m, v: -search(make(s, m), 2, -Infinity, Infinity, 1) })).sort((a, b) => b.v - a.v);
  const best = list[0].v;
  let pick: Lesson | null = null;
  // castling looks a little slow to a shallow search, but it's worth teaching early on
  for (const { m } of list.filter((x) => x.v >= best - (x.m.castle ? 40 : 20)).slice(0, 10)) {
    const l = explain(s, m);
    if (!pick || KIND_RANK.indexOf(l.kind) < KIND_RANK.indexOf(pick.kind)) pick = l;
  }
  return pick;
}

/**
 * Game review: the best move here (by a short search) and the position's score after it, in pawns,
 * + good for white. Mates count as ±15 so one blunder can't swamp a whole game's numbers.
 */
export function analyse(s: State, depth = 2): { move: Move | null; score: number } {
  const moves = legal(s);
  if (!moves.length) {
    const mated = inCheck(s);
    return { move: null, score: mated ? (s.turn === "w" ? -15 : 15) : 0 };
  }
  curBoard = s.b;
  order(moves);
  let best = -Infinity;
  let pick: Move = moves[0];
  for (const m of moves) {
    const v = -search(make(s, m), depth - 1, -Infinity, -best, 1);
    if (v > best) {
      best = v;
      pick = m;
    }
  }
  const pawns = Math.max(-15, Math.min(15, best / 100));
  return { move: pick, score: s.turn === "w" ? pawns : -pawns };
}
