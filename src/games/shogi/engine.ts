/**
 * Shogi (将棋) rules and Hops' search. Pure TypeScript, no browser APIs (the bot worker and the table use it).
 *
 * The board is 9 × 9, index = row * 9 + col, row 0 at the top (gote's back rank, 一段) and col 0 on the left (file 9 as Japanese
 * boards are read: files run 9 → 1 from left to right for sente). 先手 (sente, side 0) sits at the bottom and moves first,
 * 後手 (gote, side 1) at the top. A cell holds type | side << 4 (0 = empty). Types 1–8 are the plain pieces, 9–15 their promoted
 * forms (type + 8; gold and king don't promote, so 13 and 16 never occur).
 * Rules: captured pieces change sides and wait in hand (持ち駒) as plain pieces; a move may drop one on any empty square instead
 * of moving. A piece that moves into, out of or within the far three rows may promote; a pawn or lance on the last row and a
 * knight on the last two must (and may not be dropped there). No two unpromoted pawns of one side on a file (二歩), and a pawn
 * drop may not give checkmate (打ち歩詰め). A move may not leave your own king in check; a side with no legal move has lost
 * (checkmate). The same position four times (千日手) is a draw, unless one side gave check with every move of the repeat: then
 * that side loses. After MAX_PLIES the game is counted like an impasse (rook and bishop 5, every other piece 1, on the board and
 * in hand; gote gets one point for moving second): more points wins, equal is a draw.
 */

export const N = 9;
export const SENTE = 0;
export const GOTE = 1;
export type Side = 0 | 1;
export const P = 1, L = 2, NN = 3, S = 4, G = 5, B = 6, R = 7, K = 8;
export const PROMO = 8;
/** Promoted forms: と 9, 成香 10, 成桂 11, 成銀 12, 馬 14, 龍 15. */
export const TP = 9, TL = 10, TN = 11, TS = 12, UMA = 14, RYU = 15;
export const MAX_PLIES = 320;

export const sq = (r: number, c: number) => r * N + c;
export const rowOf = (i: number) => (i / N) | 0;
export const colOf = (i: number) => i % N;
export const sideOf = (v: number): Side => ((v >> 4) & 1) as Side;
export const typeOf = (v: number) => v & 15;
/** The plain piece a promoted one goes back to in hand. */
export const baseOf = (t: number) => (t > PROMO ? t - PROMO : t);
export const canPromoteType = (t: number) => t >= P && t <= R && t !== G;
/** Japanese square name for a cell: file (9 → 1 from left) and row (一 → 九 from top). */
export const fileNo = (i: number) => 9 - colOf(i);
export const rankNo = (i: number) => rowOf(i) + 1;

/** A move: from a square (`from` ≥ 0, optional promotion) or a drop from the hand (`from` = −1, `drop` = type). */
export type Move = { from: number; to: number; promo?: boolean; drop?: number };

export type State = {
  b: number[];
  /** Pieces in hand per side, counts indexed by plain type 1–7. */
  hand: [number[], number[]];
  turn: Side;
  ply: number;
  last: Move | null;
  over: { winner: Side | "draw"; why: "mate" | "resign" | "time" | "repetition" | "perpetual" | "points" } | null;
  /** Every move for the kifu: the moving piece's type × 1000000, + 100000 when it took a piece, + encodeMove. */
  hist: number[];
  /** Position hashes after each ply (for 千日手) and whether that ply gave check. */
  keys: number[];
  checks: boolean[];
};

export const encodeMove = (m: Move) => (m.from < 0 ? 90000 + (m.drop ?? 0) * 100 + m.to : m.from * 1000 + m.to * 10 + (m.promo ? 1 : 0));
export function decodeMove(n: number): Move {
  const v = n % 100000;
  if (v >= 90000) return { from: -1, drop: Math.floor((v - 90000) / 100), to: v % 100 };
  return { from: Math.floor(v / 1000), to: Math.floor(v / 10) % 100, promo: v % 10 === 1 };
}

const BACK = [L, NN, S, G, K, G, S, NN, L];
export function newGame(): State {
  const b = new Array(81).fill(0);
  for (let c = 0; c < N; c++) {
    b[sq(0, c)] = BACK[c] | (GOTE << 4);
    b[sq(8, c)] = BACK[c];
    b[sq(2, c)] = P | (GOTE << 4);
    b[sq(6, c)] = P;
  }
  // gote's rook sits on its right (our left side, file 8), its bishop on file 2; sente the mirror
  b[sq(1, 1)] = R | (GOTE << 4);
  b[sq(1, 7)] = B | (GOTE << 4);
  b[sq(7, 1)] = B;
  b[sq(7, 7)] = R;
  const s: State = { b, hand: [new Array(8).fill(0), new Array(8).fill(0)], turn: SENTE, ply: 0, last: null, over: null, hist: [], keys: [], checks: [] };
  s.keys.push(hashOf(s.b, s.hand, s.turn));
  s.checks.push(false);
  return s;
}

// ---- piece movement (deltas for sente; gote flips the row) ------------------------------------------

type D = [number, number];
const ORTH: D[] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const DIAG: D[] = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const GOLD: D[] = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0]];
const STEP: D[][] = [];
const SLIDE: D[][] = [];
for (let t = 0; t < 16; t++) {
  STEP[t] = [];
  SLIDE[t] = [];
}
STEP[P] = [[-1, 0]];
SLIDE[L] = [[-1, 0]];
STEP[NN] = [[-2, -1], [-2, 1]];
STEP[S] = [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 1]];
for (const t of [G, TP, TL, TN, TS]) STEP[t] = GOLD;
SLIDE[B] = DIAG;
SLIDE[R] = ORTH;
STEP[K] = [...ORTH, ...DIAG];
SLIDE[UMA] = DIAG;
STEP[UMA] = ORTH;
SLIDE[RYU] = ORTH;
STEP[RYU] = DIAG;

const inZone = (side: Side, r: number) => (side === SENTE ? r <= 2 : r >= 6);
/** Rows at the far end where a piece of this type would never move again (must promote / can't be dropped). */
function dead(t: number, side: Side, r: number): boolean {
  const far = side === SENTE ? r : 8 - r;
  if (t === P || t === L) return far === 0;
  if (t === NN) return far <= 1;
  return false;
}

function pushMove(out: Move[], side: Side, t: number, from: number, to: number) {
  const fr = rowOf(from);
  const tr = rowOf(to);
  if (canPromoteType(t) && (inZone(side, fr) || inZone(side, tr))) {
    out.push({ from, to, promo: true });
    if (!dead(t, side, tr)) out.push({ from, to });
  } else out.push({ from, to });
}

/** Board moves for the piece on `i`, ignoring checks on the own king. */
export function pieceMoves(b: number[], i: number, out: Move[] = []): Move[] {
  const v = b[i];
  if (!v) return out;
  const side = sideOf(v);
  const t = typeOf(v);
  const r = rowOf(i);
  const c = colOf(i);
  const fl = side === SENTE ? 1 : -1;
  for (const [dr, dc] of STEP[t]) {
    const nr = r + dr * fl;
    const nc = c + dc;
    if (nr < 0 || nr > 8 || nc < 0 || nc > 8) continue;
    const j = nr * N + nc;
    if (b[j] && sideOf(b[j]) === side) continue;
    pushMove(out, side, t, i, j);
  }
  for (const [dr, dc] of SLIDE[t]) {
    let nr = r + dr * fl;
    let nc = c + dc;
    while (nr >= 0 && nr <= 8 && nc >= 0 && nc <= 8) {
      const j = nr * N + nc;
      if (b[j]) {
        if (sideOf(b[j]) !== side) pushMove(out, side, t, i, j);
        break;
      }
      pushMove(out, side, t, i, j);
      nr += dr * fl;
      nc += dc;
    }
  }
  return out;
}

/** Drops for `side` (二歩 and dead squares already left out; 打ち歩詰め is checked by legalMoves). */
export function dropMoves(b: number[], hand: number[], side: Side, out: Move[] = []): Move[] {
  let pawnFiles = 0;
  if (hand[P]) for (let i = 0; i < 81; i++) if (b[i] === (P | (side << 4))) pawnFiles |= 1 << colOf(i);
  for (let t = P; t <= R; t++) {
    if (!hand[t]) continue;
    for (let i = 0; i < 81; i++) {
      if (b[i]) continue;
      if (dead(t, side, rowOf(i))) continue;
      if (t === P && pawnFiles & (1 << colOf(i))) continue;
      out.push({ from: -1, to: i, drop: t });
    }
  }
  return out;
}

export function pseudoMoves(b: number[], hand: number[], side: Side): Move[] {
  const out: Move[] = [];
  for (let i = 0; i < 81; i++) if (b[i] && sideOf(b[i]) === side) pieceMoves(b, i, out);
  dropMoves(b, hand, side, out);
  return out;
}

export const kingOf = (b: number[], side: Side) => b.indexOf(K | (side << 4));

/** Is square `y` attacked by `by`? Walks out from y in the eight lines and checks the two knight squares. */
export function attacked(b: number[], y: number, by: Side): boolean {
  const r = rowOf(y);
  const c = colOf(y);
  const fl = by === SENTE ? 1 : -1;
  for (const [dr, dc] of [...ORTH, ...DIAG]) {
    let nr = r + dr;
    let nc = c + dc;
    let k = 1;
    while (nr >= 0 && nr <= 8 && nc >= 0 && nc <= 8) {
      const v = b[nr * N + nc];
      if (v) {
        if (sideOf(v) === by) {
          const t = typeOf(v);
          // the attacker moves (−dr, −dc); in its own (sente) terms the row step is −dr * fl
          const mr = -dr * fl;
          const mc = -dc;
          if (k === 1 && STEP[t].some(([a, bb]) => a === mr && bb === mc)) return true;
          if (SLIDE[t].some(([a, bb]) => a === mr && bb === mc)) return true;
        }
        break;
      }
      nr += dr;
      nc += dc;
      k++;
    }
  }
  // knights: a knight of `by` stands two rows behind y (from its own view) and one file over
  const kr = r + 2 * fl;
  if (kr >= 0 && kr <= 8) for (const dc of [-1, 1]) {
    const nc = c + dc;
    if (nc < 0 || nc > 8) continue;
    const v = b[kr * N + nc];
    if (v && sideOf(v) === by && typeOf(v) === NN) return true;
  }
  return false;
}

/** Is `side`'s king attacked? A side with no king (the attacker in a tsume problem) is never in check. */
export function inCheck(b: number[], side: Side): boolean {
  const k = kingOf(b, side);
  return k >= 0 && attacked(b, k, (1 - side) as Side);
}

// ---- making moves in place (search) and on a copy (game) -------------------------------------------

type Undo = { cap: number; moved: number };
function make(b: number[], hand: [number[], number[]], side: Side, m: Move): Undo {
  if (m.from < 0) {
    b[m.to] = (m.drop as number) | (side << 4);
    hand[side][m.drop as number]--;
    return { cap: 0, moved: 0 };
  }
  const cap = b[m.to];
  const moved = b[m.from];
  if (cap) hand[side][baseOf(typeOf(cap))]++;
  b[m.to] = m.promo ? moved + PROMO : moved;
  b[m.from] = 0;
  return { cap, moved };
}
function unmake(b: number[], hand: [number[], number[]], side: Side, m: Move, u: Undo) {
  if (m.from < 0) {
    b[m.to] = 0;
    hand[side][m.drop as number]++;
    return;
  }
  b[m.from] = u.moved;
  b[m.to] = u.cap;
  if (u.cap) hand[side][baseOf(typeOf(u.cap))]--;
}

/** Legal moves (no check left on the own king, no 打ち歩詰め). */
export function legalMoves(s: State): Move[] {
  if (s.over) return [];
  const b = s.b.slice();
  const hand: [number[], number[]] = [s.hand[0].slice(), s.hand[1].slice()];
  const side = s.turn;
  const other = (1 - side) as Side;
  const out: Move[] = [];
  for (const m of pseudoMoves(b, hand[side], side)) {
    const u = make(b, hand, side, m);
    let ok = !inCheck(b, side);
    if (ok && m.drop === P && inCheck(b, other) && !hasLegal(b, hand, other)) ok = false;
    unmake(b, hand, side, m, u);
    if (ok) out.push(m);
  }
  return out;
}

/** Has `side` any legal move? (stops at the first one) */
function hasLegal(b: number[], hand: [number[], number[]], side: Side): boolean {
  for (const m of pseudoMoves(b, hand[side], side)) {
    const u = make(b, hand, side, m);
    const ok = !inCheck(b, side);
    unmake(b, hand, side, m, u);
    if (ok) return true;
  }
  return false;
}

function hashOf(b: number[], hand: [number[], number[]], turn: Side): number {
  let h = 2166136261 ^ turn;
  for (let i = 0; i < 81; i++) h = Math.imul(h ^ b[i], 16777619);
  for (const s of [0, 1]) for (let t = 1; t < 8; t++) h = Math.imul(h ^ (hand[s][t] + 32 * t + 300 * s), 16777619);
  return h >>> 0;
}

/** Impasse-style count: rook and bishop (promoted or not) 5, other pieces 1, board and hand; gote +1 for moving second. */
export function points(s: State, side: Side): number {
  let p = side === GOTE ? 1 : 0;
  for (const v of s.b) {
    if (!v || sideOf(v) !== side) continue;
    const t = baseOf(typeOf(v));
    if (t !== K) p += t === B || t === R ? 5 : 1;
  }
  for (let t = P; t <= R; t++) p += s.hand[side][t] * (t === B || t === R ? 5 : 1);
  return p;
}

/** Play a legal move; returns a new state. */
export function apply(s: State, m: Move): State {
  const b = s.b.slice();
  const hand: [number[], number[]] = [s.hand[0].slice(), s.hand[1].slice()];
  const side = s.turn;
  const other = (1 - side) as Side;
  const took = m.from >= 0 && !!b[m.to];
  const moved = m.from < 0 ? (m.drop as number) : typeOf(b[m.from]);
  make(b, hand, side, m);
  const hist = [...s.hist, moved * 1000000 + (took ? 100000 : 0) + encodeMove(m)];
  const key = hashOf(b, hand, other);
  const check = inCheck(b, other);
  const n: State = { b, hand, turn: other, ply: s.ply + 1, last: m, over: null, hist, keys: [...s.keys, key], checks: [...s.checks, check] };
  if (!hasLegal(b, hand, other)) {
    n.over = { winner: side, why: "mate" };
    return n;
  }
  // 千日手: the fourth time this position comes round
  const seen: number[] = [];
  for (let k = 0; k < n.keys.length; k++) if (n.keys[k] === key) seen.push(k);
  if (seen.length >= 4) {
    const first = seen[0];
    // plies by each side between the first time and now: did one of them give check every time?
    const allChecks = (by: Side) => {
      let any = false;
      for (let k = first + 1; k < n.keys.length; k++) {
        // keys[k] is the position after ply k; odd plies are sente's (the game starts with sente)
        const mover: Side = k % 2 === 1 ? SENTE : GOTE;
        if (mover !== by) continue;
        any = true;
        if (!n.checks[k]) return false;
      }
      return any;
    };
    if (allChecks(SENTE)) n.over = { winner: GOTE, why: "perpetual" };
    else if (allChecks(GOTE)) n.over = { winner: SENTE, why: "perpetual" };
    else n.over = { winner: "draw", why: "repetition" };
    return n;
  }
  if (n.ply >= MAX_PLIES) {
    const a = points(n, SENTE);
    const g = points(n, GOTE);
    n.over = { winner: a === g ? "draw" : a > g ? SENTE : GOTE, why: "points" };
  }
  return n;
}

export const resign = (s: State, side: Side): State => ({ ...s, over: { winner: (1 - side) as Side, why: "resign" } });

/** Moves that match a tap from → to (both the promoted and plain one when there's a choice). */
export const sameMove = (a: Move, b: Move) => a.from === b.from && a.to === b.to && !!a.promo === !!b.promo && (a.drop ?? 0) === (b.drop ?? 0);

// ---- Hops ------------------------------------------------------------------------------------------

export type Level = "easy" | "medium" | "hard";
/** Values on the board (index = type) and in hand (a little more: a piece in hand can go anywhere). */
const PV = [0, 100, 300, 360, 520, 580, 820, 1000, 20000, 560, 560, 560, 580, 0, 1150, 1350];
const HV = [0, 115, 330, 400, 580, 640, 950, 1150];

function evalSide(b: number[], hand: number[], side: Side, enemyKing: number, ownKing: number): number {
  let e = 0;
  const ekr = enemyKing >= 0 ? rowOf(enemyKing) : 4;
  const ekc = enemyKing >= 0 ? colOf(enemyKing) : 4;
  const okr = ownKing >= 0 ? rowOf(ownKing) : 4;
  const okc = ownKing >= 0 ? colOf(ownKing) : 4;
  for (let i = 0; i < 81; i++) {
    const v = b[i];
    if (!v || sideOf(v) !== side) continue;
    const t = typeOf(v);
    e += PV[t];
    if (t === K) continue;
    const r = rowOf(i);
    const c = colOf(i);
    const adv = side === SENTE ? 8 - r : r;
    // attackers close to the enemy king, defenders (gold/silver) close to our own
    const de = Math.max(Math.abs(r - ekr), Math.abs(c - ekc));
    const dk = Math.max(Math.abs(r - okr), Math.abs(c - okc));
    if (de <= 2) e += t === P ? 10 : 28;
    if ((t === G || t === S) && dk <= 1) e += 24;
    if (t === P) e += adv >= 4 ? (adv - 3) * 6 : 0;
  }
  for (let t = P; t <= R; t++) e += hand[t] * HV[t];
  return e;
}
function evaluate(b: number[], hand: [number[], number[]], side: Side): number {
  const k0 = kingOf(b, side);
  const k1 = kingOf(b, (1 - side) as Side);
  return evalSide(b, hand[side], side, k1, k0) - evalSide(b, hand[1 - side], (1 - side) as Side, k0, k1);
}

function moveKey(b: number[], m: Move): number {
  if (m.from < 0) return 0;
  let k = 0;
  if (b[m.to]) k += PV[typeOf(b[m.to])] * 10 - PV[typeOf(b[m.from])];
  if (m.promo) k += 400;
  return k;
}
function ordered(b: number[], ms: Move[]): Move[] {
  return ms
    .map((m) => ({ m, k: moveKey(b, m) }))
    .sort((x, y) => y.k - x.k)
    .map((x) => x.m);
}

/** `max`: positions to look at, at most (the tables Worker's clock stands still while it searches). */
type Ctx = { nodes: number; stop: number; aborted: boolean; max: number; q: number };
const MATE = 100000;

function quiesce(b: number[], hand: [number[], number[]], side: Side, alpha: number, beta: number, ctx: Ctx, depth: number): number {
  ctx.q++;
  const stand = evaluate(b, hand, side);
  if (stand >= beta || depth <= 0) return stand;
  if (stand > alpha) alpha = stand;
  const caps: Move[] = [];
  for (let i = 0; i < 81; i++) if (b[i] && sideOf(b[i]) === side) pieceMoves(b, i, caps);
  for (const m of ordered(b, caps.filter((x) => b[x.to]))) {
    if (typeOf(b[m.to]) === K) return MATE;
    const u = make(b, hand, side, m);
    const sc = -quiesce(b, hand, (1 - side) as Side, -beta, -alpha, ctx, depth - 1);
    unmake(b, hand, side, m, u);
    if (sc >= beta) return sc;
    if (sc > alpha) alpha = sc;
  }
  return alpha;
}

function search(b: number[], hand: [number[], number[]], side: Side, depth: number, alpha: number, beta: number, ctx: Ctx): number {
  if (++ctx.nodes % 1024 === 0 && Date.now() > ctx.stop) ctx.aborted = true;
  if (ctx.nodes + ctx.q > ctx.max) ctx.aborted = true;
  if (ctx.aborted) return 0;
  if (depth <= 0) return quiesce(b, hand, side, alpha, beta, ctx, 4);
  const ms = ordered(b, pseudoMoves(b, hand[side], side));
  let best = -Infinity;
  let any = false;
  for (const m of ms) {
    if (m.from >= 0 && typeOf(b[m.to]) === K) return MATE + depth;
    const u = make(b, hand, side, m);
    if (inCheck(b, side)) {
      unmake(b, hand, side, m, u);
      continue;
    }
    any = true;
    const sc = -search(b, hand, (1 - side) as Side, depth - 1, -beta, -alpha, ctx);
    unmake(b, hand, side, m, u);
    if (sc > best) best = sc;
    if (sc > alpha) alpha = sc;
    if (alpha >= beta) break;
  }
  // no legal move: mated
  return any ? best : -MATE - depth;
}

const DEPTH: Record<Level, number> = { easy: 1, medium: 2, hard: 4 };
const TIME: Record<Level, number> = { easy: 250, medium: 700, hard: 1800 };

/**
 * Hops' move. Easy looks one move ahead with a wide wobble (and sometimes keeps a piece it could promote unpromoted), Normal
 * two plies, Hard deepens up to four within its time. Every level searches captures to the end, so it doesn't hang pieces in
 * one move; only legal moves are considered at the root.
 */
export function bestMove(s: State, level: Level, rand: () => number = Math.random, timeMs = TIME[level], maxNodes = Infinity): Move | null {
  const ms = legalMoves(s);
  if (!ms.length) return null;
  const b = s.b.slice();
  const hand: [number[], number[]] = [s.hand[0].slice(), s.hand[1].slice()];
  const side = s.turn;
  const ctx: Ctx = { nodes: 0, stop: Date.now() + timeMs, aborted: false, max: maxNodes, q: 0 };
  const noise = level === "easy" ? 260 : level === "medium" ? 30 : 4;
  let best = ms[0];
  let scored = ordered(b, ms).map((m) => ({ m, sc: 0 }));
  for (let d = 1; d <= DEPTH[level]; d++) {
    const round: { m: Move; sc: number }[] = [];
    let alpha = -Infinity;
    for (const { m } of scored) {
      const u = make(b, hand, side, m);
      // a window from the best so far keeps deeper rounds quick; noise is added after
      const sc = -search(b, hand, (1 - side) as Side, d - 1, -Infinity, -alpha + noise, ctx);
      unmake(b, hand, side, m, u);
      if (ctx.aborted) break;
      const v = sc + rand() * noise;
      if (sc > alpha) alpha = sc;
      round.push({ m, sc: v });
    }
    if (ctx.aborted && round.length < scored.length) {
      // keep what this round found for the moves it reached first (the best ones from the round before)
      if (round.length) {
        const top = round.reduce((x, y) => (y.sc > x.sc ? y : x));
        if (top.sc > (scored[0].sc ?? -Infinity)) best = top.m;
      }
      break;
    }
    round.sort((x, y) => y.sc - x.sc);
    scored = round;
    best = round[0].m;
    if (round[0].sc > MATE / 2) break;
  }
  return best;
}

/** Why Teach me's move is good, for Hops' line: mate, a capture, a check, a promotion, a piece saved, a drop, or a plain move. */
export function why(s: State, m: Move): { k: "mate" | "take" | "check" | "promote" | "save" | "drop" | "develop"; t: number } {
  const b = s.b;
  const n = apply(s, m);
  const t = m.from < 0 ? (m.drop as number) : typeOf(b[m.from]);
  if (n.over && n.over.winner === s.turn) return { k: "mate", t };
  if (m.from >= 0 && b[m.to]) return { k: "take", t: typeOf(b[m.to]) };
  if (inCheck(n.b, n.turn)) return { k: "check", t };
  if (m.promo) return { k: "promote", t };
  if (m.from < 0) return { k: "drop", t };
  if (attacked(b, m.from, (1 - s.turn) as Side)) return { k: "save", t };
  return { k: "develop", t };
}
