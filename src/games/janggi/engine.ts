/**
 * Janggi (장기, Korean chess) rules and Hops' search. Pure TypeScript, no browser APIs (the bot worker and the table use it).
 *
 * The board is 9 files × 10 ranks of points, index = rank * 9 + file. 한 (red, Han) sits at the top (ranks 0–3), 초 (green, Cho)
 * at the bottom (ranks 6–9) and moves first. Pieces: 궁 general, 사 guards (both stay in the palace and move one step along its
 * lines, diagonals too), 차 chariot (any distance in a line, and along the palace diagonals), 포 cannon (must jump exactly one
 * piece, never another 포, and can't take a 포), 마 horse (one straight then one diagonal, blocked by a piece on the straight
 * point), 상 elephant (one straight then two diagonal, blocked by a piece on either point on the way), 졸/병 soldiers (forward or
 * sideways one, and forward along the palace diagonals inside the enemy palace).
 * A move may not leave your own general in check. Not in check, you may pass. Checkmate wins. When the two generals face each
 * other on one file with nothing between (빅장), the other side must break it on the next move; if they don't (or pass), the game
 * ends on points. Two passes in a row and MAX_PLIES also end it on points: 차 13, 포 7, 마 5, 상 3, 사 3, 졸 2, and 한 gets 1.5 for moving second (so there are no ties).
 */

export const FILES = 9;
export const RANKS = 10;
export const CHO = 0;
export const HAN = 1;
export type Side = 0 | 1;
/** Piece types: 1 궁, 2 사, 3 상, 4 마, 5 차, 6 포, 7 졸/병. A board cell holds type | side << 3 (0 = empty). */
export const K = 1, A = 2, E = 3, H = 4, R = 5, C = 6, P = 7;
export const VALUE = [0, 0, 3, 3, 5, 13, 7, 2];
export const MAX_PLIES = 200;
export const HAN_BONUS = 1.5;

/** 상차림: the order of 마 (H) and 상 (E) on files 1, 2, 6, 7. */
export type Setup = "mshs" | "smsm" | "mssm" | "smms";
export const SETUPS: Record<Setup, number[]> = { mshs: [H, E, H, E], smsm: [E, H, E, H], mssm: [H, E, E, H], smms: [E, H, H, E] };

export const sq = (f: number, r: number) => r * FILES + f;
export const fileOf = (i: number) => i % FILES;
export const rankOf = (i: number) => (i / FILES) | 0;
export const sideOf = (v: number): Side => ((v >> 3) & 1) as Side;
export const typeOf = (v: number) => v & 7;

export type State = {
  b: number[];
  turn: Side;
  /** Plies played (moves and passes). */
  ply: number;
  /** The last action: a move [from, to] or a pass. */
  last: { from: number; to: number } | { pass: true } | null;
  passes: number;
  /** Pieces each side has taken (types). */
  taken: [number[], number[]];
  over: { winner: Side; why: "mate" | "points" | "bikjang" | "resign" | "time" } | null;
  /** Every ply for the move list (기보): a move is type × 10000 + from × 100 + to (+ 1000000 when it took a piece), a pass −1. */
  hist?: number[];
};

export function newGame(cho: Setup = "mshs", han: Setup = "mshs"): State {
  const b = new Array(90).fill(0);
  const back = (side: Side, rank: number, s: Setup) => {
    const he = SETUPS[s];
    const row = [R, he[0], he[1], A, 0, A, he[2], he[3], R];
    // 한 looks at the board from the other side, so its left-to-right order is mirrored on our files
    row.forEach((t, f) => t && (b[sq(side === HAN ? 8 - f : f, rank)] = t | (side << 3)));
  };
  back(HAN, 0, han);
  back(CHO, 9, cho);
  b[sq(4, 1)] = K | (HAN << 3);
  b[sq(4, 8)] = K | (CHO << 3);
  for (const f of [1, 7]) {
    b[sq(f, 2)] = C | (HAN << 3);
    b[sq(f, 7)] = C | (CHO << 3);
  }
  for (const f of [0, 2, 4, 6, 8]) {
    b[sq(f, 3)] = P | (HAN << 3);
    b[sq(f, 6)] = P | (CHO << 3);
  }
  return { b, turn: CHO, ply: 0, last: null, passes: 0, taken: [[], []], over: null, hist: [] };
}

// ---- geometry --------------------------------------------------------------------------------------

const inPalace = (f: number, r: number) => f >= 3 && f <= 5 && (r <= 2 || r >= 7);
/** Palace diagonal links: each palace centre to its four corners. */
const DIAG: number[][] = Array.from({ length: 90 }, () => []);
for (const cr of [1, 8]) {
  const c = sq(4, cr);
  for (const [df, dr] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const k = sq(4 + df, cr + dr);
    DIAG[c].push(k);
    DIAG[k].push(c);
  }
}
const ORTH = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const on = (f: number, r: number) => f >= 0 && f < FILES && r >= 0 && r < RANKS;
/** The palace centre a point's diagonals run through (or −1). */
const centreOf = (i: number) => (DIAG[i].length === 4 ? i : DIAG[i].length === 1 ? DIAG[i][0] : -1);

export type Move = { from: number; to: number };

/** Moves for the piece on `i`, ignoring whether they leave the own general in check. */
export function pieceMoves(b: number[], i: number, out: Move[] = []): Move[] {
  const v = b[i];
  if (!v) return out;
  const side = sideOf(v);
  const t = typeOf(v);
  const f = fileOf(i);
  const r = rankOf(i);
  const free = (j: number) => !b[j] || sideOf(b[j]) !== side;
  const add = (j: number) => out.push({ from: i, to: j });
  switch (t) {
    case K:
    case A: {
      for (const [df, dr] of ORTH) {
        const nf = f + df;
        const nr = r + dr;
        if (!on(nf, nr) || !inPalace(nf, nr) || (r <= 2) !== (nr <= 2)) continue;
        const j = sq(nf, nr);
        if (free(j)) add(j);
      }
      for (const j of DIAG[i]) if (free(j)) add(j);
      break;
    }
    case R: {
      for (const [df, dr] of ORTH) {
        let nf = f + df;
        let nr = r + dr;
        while (on(nf, nr)) {
          const j = sq(nf, nr);
          if (b[j]) {
            if (sideOf(b[j]) !== side) add(j);
            break;
          }
          add(j);
          nf += df;
          nr += dr;
        }
      }
      // along the palace diagonals: from a corner through the centre to the far corner, or from the centre to a corner
      for (const j of DIAG[i]) {
        if (b[j]) {
          if (sideOf(b[j]) !== side) add(j);
          continue;
        }
        add(j);
        const c = centreOf(i);
        if (j === c) {
          const far = sq(2 * fileOf(c) - f, 2 * rankOf(c) - r);
          if (!b[far] || sideOf(b[far]) !== side) add(far);
        }
      }
      break;
    }
    case C: {
      for (const [df, dr] of ORTH) {
        let nf = f + df;
        let nr = r + dr;
        let jumped = false;
        while (on(nf, nr)) {
          const j = sq(nf, nr);
          if (!jumped) {
            if (b[j]) {
              if (typeOf(b[j]) === C) break;
              jumped = true;
            }
          } else if (b[j]) {
            if (sideOf(b[j]) !== side && typeOf(b[j]) !== C) add(j);
            break;
          } else add(j);
          nf += df;
          nr += dr;
        }
      }
      // palace diagonal: from a corner over the centre (a piece that isn't a 포) to the far corner
      const c = centreOf(i);
      if (c >= 0 && c !== i && b[c] && typeOf(b[c]) !== C) {
        const far = sq(2 * fileOf(c) - f, 2 * rankOf(c) - r);
        if (!b[far] || (sideOf(b[far]) !== side && typeOf(b[far]) !== C)) add(far);
      }
      break;
    }
    case H: {
      for (const [df, dr] of ORTH) {
        const sf = f + df;
        const sr = r + dr;
        if (!on(sf, sr) || b[sq(sf, sr)]) continue;
        for (const s of [-1, 1]) {
          const nf = sf + (df || s);
          const nr = sr + (dr || s);
          if (on(nf, nr) && free(sq(nf, nr))) add(sq(nf, nr));
        }
      }
      break;
    }
    case E: {
      for (const [df, dr] of ORTH) {
        const sf = f + df;
        const sr = r + dr;
        if (!on(sf, sr) || b[sq(sf, sr)]) continue;
        for (const s of [-1, 1]) {
          const ddf = df || s;
          const ddr = dr || s;
          const mf = sf + ddf;
          const mr = sr + ddr;
          if (!on(mf, mr) || b[sq(mf, mr)]) continue;
          const nf = mf + ddf;
          const nr = mr + ddr;
          if (on(nf, nr) && free(sq(nf, nr))) add(sq(nf, nr));
        }
      }
      break;
    }
    case P: {
      const fwd = side === CHO ? -1 : 1;
      for (const [df, dr] of [[0, fwd], [-1, 0], [1, 0]]) {
        const nf = f + df;
        const nr = r + dr;
        if (on(nf, nr) && free(sq(nf, nr))) add(sq(nf, nr));
      }
      // forward along the enemy palace's diagonals
      for (const j of DIAG[i]) if ((rankOf(j) - r) * fwd > 0 && free(j)) add(j);
      break;
    }
  }
  return out;
}

export function pseudoMoves(b: number[], side: Side): Move[] {
  const out: Move[] = [];
  for (let i = 0; i < 90; i++) if (b[i] && sideOf(b[i]) === side) pieceMoves(b, i, out);
  return out;
}

export const generalOf = (b: number[], side: Side) => b.indexOf(K | (side << 3));

/** Is `side`'s general attacked? */
export function inCheck(b: number[], side: Side): boolean {
  const g = generalOf(b, side);
  if (g < 0) return true;
  const other = (1 - side) as Side;
  for (let i = 0; i < 90; i++) {
    if (!b[i] || sideOf(b[i]) !== other) continue;
    for (const m of pieceMoves(b, i)) if (m.to === g) return true;
  }
  return false;
}

/** The two generals face each other on one file with nothing between (빅장). */
export function facing(b: number[]): boolean {
  const a = generalOf(b, CHO);
  const c = generalOf(b, HAN);
  if (a < 0 || c < 0 || fileOf(a) !== fileOf(c)) return false;
  for (let i = c + FILES; i < a; i += FILES) if (b[i]) return false;
  return true;
}

export function legalMoves(s: State): Move[] {
  const b = s.b.slice();
  return pseudoMoves(b, s.turn).filter((m) => {
    const cap = b[m.to];
    b[m.to] = b[m.from];
    b[m.from] = 0;
    const ok = !inCheck(b, s.turn);
    b[m.from] = b[m.to];
    b[m.to] = cap;
    return ok;
  });
}

export function points(b: number[], side: Side): number {
  let p = side === HAN ? HAN_BONUS : 0;
  for (const v of b) if (v && sideOf(v) === side) p += VALUE[typeOf(v)];
  return p;
}
const byPoints = (b: number[]): Side => (points(b, CHO) > points(b, HAN) ? CHO : HAN);

/** Play a legal move (or a pass with `null`). Returns the new state; the old one is left alone. */
export function apply(s: State, m: Move | null): State {
  const b = s.b.slice();
  const taken: [number[], number[]] = [s.taken[0].slice(), s.taken[1].slice()];
  const side = s.turn;
  const other = (1 - side) as Side;
  let passes = 0;
  let last: State["last"];
  const hist = (s.hist ?? []).slice();
  if (m) {
    hist.push(typeOf(b[m.from]) * 10000 + m.from * 100 + m.to + (b[m.to] ? 1000000 : 0));
    if (b[m.to]) taken[side].push(typeOf(b[m.to]));
    b[m.to] = b[m.from];
    b[m.from] = 0;
    last = { from: m.from, to: m.to };
  } else {
    passes = s.passes + 1;
    last = { pass: true };
    hist.push(-1);
  }
  const n: State = { b, turn: other, ply: s.ply + 1, last, passes, taken, over: null, hist };
  if (facing(s.b) && facing(b)) n.over = { winner: byPoints(b), why: "bikjang" };
  else if (passes >= 2 || n.ply >= MAX_PLIES) n.over = { winner: byPoints(b), why: "points" };
  else if (inCheck(b, other) && !legalMoves(n).length) n.over = { winner: side, why: "mate" };
  return n;
}

/** May the side to move pass? Only when not in check. */
export const canPass = (s: State) => !s.over && !inCheck(s.b, s.turn);

// ---- Hops ------------------------------------------------------------------------------------------

export type Level = "easy" | "medium" | "hard";
const PV = [0, 10000, 300, 300, 500, 1300, 700, 200];
/** A little for soldiers that have crossed the middle and for pieces near the centre files. */
function evalSide(b: number[], side: Side): number {
  let e = 0;
  for (let i = 0; i < 90; i++) {
    const v = b[i];
    if (!v || sideOf(v) !== side) continue;
    const t = typeOf(v);
    e += PV[t];
    const r = rankOf(i);
    const adv = side === CHO ? 9 - r : r;
    if (t === P) e += adv >= 5 ? 30 + (adv - 5) * 8 : 0;
    else if (t === H || t === C || t === R) e += 12 - Math.abs(fileOf(i) - 4) * 3 + (adv >= 3 && adv <= 6 ? 10 : 0);
  }
  return e;
}
const evaluate = (b: number[], side: Side) => evalSide(b, side) - evalSide(b, (1 - side) as Side);

function ordered(b: number[], ms: Move[]): Move[] {
  return ms
    .map((m) => ({ m, k: b[m.to] ? PV[typeOf(b[m.to])] * 10 - PV[typeOf(b[m.from])] : 0 }))
    .sort((x, y) => y.k - x.k)
    .map((x) => x.m);
}

/** `max`: positions to look at, at most (the tables Worker's clock stands still while it searches). */
type Ctx = { nodes: number; stop: number; aborted: boolean; max: number; q: number };

function quiesce(b: number[], side: Side, alpha: number, beta: number, ctx: Ctx, depth: number): number {
  ctx.q++;
  const stand = evaluate(b, side);
  if (stand >= beta || depth <= 0) return stand;
  if (stand > alpha) alpha = stand;
  const caps = ordered(b, pseudoMoves(b, side).filter((m) => b[m.to]));
  for (const m of caps) {
    if (typeOf(b[m.to]) === K) return 9000;
    const cap = b[m.to];
    b[m.to] = b[m.from];
    b[m.from] = 0;
    const sc = -quiesce(b, (1 - side) as Side, -beta, -alpha, ctx, depth - 1);
    b[m.from] = b[m.to];
    b[m.to] = cap;
    if (sc >= beta) return sc;
    if (sc > alpha) alpha = sc;
  }
  return alpha;
}

function search(b: number[], side: Side, depth: number, alpha: number, beta: number, ctx: Ctx): number {
  if (++ctx.nodes % 2048 === 0 && Date.now() > ctx.stop) ctx.aborted = true;
  if (ctx.nodes + ctx.q > ctx.max) ctx.aborted = true;
  if (ctx.aborted) return 0;
  if (depth <= 0) return quiesce(b, side, alpha, beta, ctx, 3);
  const ms = ordered(b, pseudoMoves(b, side));
  let best = -Infinity;
  for (const m of ms) {
    // taking the general ends it: the side that let it happen made an illegal move
    if (typeOf(b[m.to]) === K) return 9000 + depth;
    const cap = b[m.to];
    b[m.to] = b[m.from];
    b[m.from] = 0;
    const sc = -search(b, (1 - side) as Side, depth - 1, -beta, -alpha, ctx);
    b[m.from] = b[m.to];
    b[m.to] = cap;
    if (sc > best) best = sc;
    if (sc > alpha) alpha = sc;
    if (alpha >= beta) break;
  }
  // no move at all: passing is allowed, so call it the position as it stands
  return best === -Infinity ? evaluate(b, side) : best;
}

const DEPTH: Record<Level, number> = { easy: 1, medium: 2, hard: 4 };
const TIME: Record<Level, number> = { easy: 200, medium: 600, hard: 1500 };

/**
 * Hops' move for the side to move (null = pass). Easy looks one move ahead with a wide random wobble, Normal two, Hard deepens
 * up to four plies within its time. Only legal moves are considered at the root.
 */
export function bestMove(s: State, level: Level, rand: () => number = Math.random, timeMs = TIME[level], maxNodes = Infinity): Move | null {
  const ms = legalMoves(s);
  if (!ms.length) return null;
  const b = s.b.slice();
  const side = s.turn;
  const ctx: Ctx = { nodes: 0, stop: Date.now() + timeMs, aborted: false, max: maxNodes, q: 0 };
  const noise = level === "easy" ? 220 : level === "medium" ? 30 : 4;
  let best = ms[0];
  let scored = ordered(b, ms).map((m) => ({ m, sc: 0 }));
  for (let d = 1; d <= DEPTH[level]; d++) {
    const round: { m: Move; sc: number }[] = [];
    for (const { m } of scored) {
      const cap = b[m.to];
      b[m.to] = b[m.from];
      b[m.from] = 0;
      let sc = -search(b, (1 - side) as Side, d - 1, -Infinity, Infinity, ctx);
      // leaving a 빅장 standing ends the game on points: worth it only when ahead
      if (facing(s.b) && facing(b)) sc = points(b, side) > points(b, (1 - side) as Side) ? 8000 : -8000;
      b[m.from] = b[m.to];
      b[m.to] = cap;
      if (ctx.aborted) break;
      round.push({ m, sc: sc + rand() * noise });
    }
    if (ctx.aborted && round.length < scored.length) break;
    round.sort((x, y) => y.sc - x.sc);
    scored = round;
    best = round[0].m;
  }
  return best;
}

/** Why Teach me's move is good, for Hops' line: a capture, a check, a piece out of danger, or plain development. */
export function why(s: State, m: Move): { k: "take" | "check" | "save" | "develop"; t: number } {
  const b = s.b;
  if (b[m.to]) return { k: "take", t: typeOf(b[m.to]) };
  const nb = b.slice();
  nb[m.to] = nb[m.from];
  nb[m.from] = 0;
  if (inCheck(nb, (1 - s.turn) as Side)) return { k: "check", t: typeOf(b[m.from]) };
  const threatened = pseudoMoves(b, (1 - s.turn) as Side).some((x) => x.to === m.from);
  if (threatened) return { k: "save", t: typeOf(b[m.from]) };
  return { k: "develop", t: typeOf(b[m.from]) };
}
