/**
 * Reversi rules, an alpha-beta bot and the "Teach me" coach.
 * The board is 64 squares, index = row * 8 + col, row 0 at the top.
 * 1 = green lily pad (player 1, moves first), 2 = pink lotus (Hops / player 2).
 */
export type Side = 1 | 2;
export type Cell = 0 | Side;
export type Board = Cell[];
export type Level = "easy" | "medium" | "hard";

export const SIZE = 8;
export const other = (s: Side): Side => (s === 1 ? 2 : 1);

export function start(): Board {
  const b: Board = new Array(64).fill(0);
  b[27] = 2;
  b[28] = 1;
  b[35] = 1;
  b[36] = 2;
  return b;
}

const DIRS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

/** For every square, the eight rays of squares walking away from it. */
const RAYS: number[][][] = Array.from({ length: 64 }, (_, i) => {
  const r = Math.floor(i / 8);
  const c = i % 8;
  return DIRS.map(([dr, dc]) => {
    const ray: number[] = [];
    for (
      let rr = r + dr, cc = c + dc;
      rr >= 0 && rr < 8 && cc >= 0 && cc < 8;
      rr += dr, cc += dc
    )
      ray.push(rr * 8 + cc);
    return ray;
  }).filter((ray) => ray.length >= 2);
});

/** Discs that `who` would flip by playing `i`, in order outward along each line. */
export function flipsFor(b: Board, i: number, who: Side): number[] {
  if (b[i]) return [];
  const them = other(who);
  const out: number[] = [];
  for (const ray of RAYS[i]) {
    let k = 0;
    while (k < ray.length && b[ray[k]] === them) k++;
    if (k > 0 && k < ray.length && b[ray[k]] === who)
      for (let j = 0; j < k; j++) out.push(ray[j]);
  }
  return out;
}

function canPlay(b: Board, i: number, who: Side): boolean {
  if (b[i]) return false;
  const them = other(who);
  for (const ray of RAYS[i]) {
    let k = 0;
    while (k < ray.length && b[ray[k]] === them) k++;
    if (k > 0 && k < ray.length && b[ray[k]] === who) return true;
  }
  return false;
}

export function legalMoves(b: Board, who: Side): number[] {
  const out: number[] = [];
  for (let i = 0; i < 64; i++) if (canPlay(b, i, who)) out.push(i);
  return out;
}

/** Discs that turn over, sorted by distance from the new disc so they flip in a wave. */
export function play(
  b: Board,
  i: number,
  who: Side,
): { board: Board; flipped: number[] } {
  const f = flipsFor(b, i, who);
  const nb = b.slice();
  nb[i] = who;
  for (const j of f) nb[j] = who;
  const r = Math.floor(i / 8);
  const c = i % 8;
  const dist = (j: number) =>
    Math.max(Math.abs(Math.floor(j / 8) - r), Math.abs((j % 8) - c));
  return { board: nb, flipped: f.sort((a, z) => dist(a) - dist(z)) };
}

export function count(b: Board): { 1: number; 2: number } {
  let a = 0;
  let z = 0;
  for (const v of b) {
    if (v === 1) a++;
    else if (v === 2) z++;
  }
  return { 1: a, 2: z };
}

export const isOver = (b: Board) =>
  !legalMoves(b, 1).length && !legalMoves(b, 2).length;

/* ---------------- Square types ---------------- */

export const CORNERS = [0, 7, 56, 63];
/** Diagonal neighbour of each corner (the "X-square"). */
const X_OF: Record<number, number> = { 9: 0, 14: 7, 49: 56, 54: 63 };
/** Edge neighbours of each corner (the "C-squares"). */
const C_OF: Record<number, number> = {
  1: 0,
  8: 0,
  6: 7,
  15: 7,
  48: 56,
  57: 56,
  55: 63,
  62: 63,
};
export const isCorner = (i: number) => CORNERS.includes(i);
export const isEdge = (i: number) => {
  const r = Math.floor(i / 8);
  const c = i % 8;
  return r === 0 || r === 7 || c === 0 || c === 7;
};
/** The empty corner this square gives away, if it's an X- or C-square next to one. */
export function riskyCorner(b: Board, i: number): number | null {
  const corner = X_OF[i] ?? C_OF[i];
  return corner !== undefined && !b[corner] ? corner : null;
}

/* ---------------- Evaluation ---------------- */

// classic positional weights: corners great, X-squares awful, C-squares poor, edges decent
const W = [
  100, -20, 10, 5, 5, 10, -20, 100, -20, -50, -2, -2, -2, -2, -50, -20, 10, -2,
  1, 1, 1, 1, -2, 10, 5, -2, 1, 0, 0, 1, -2, 5, 5, -2, 1, 0, 0, 1, -2, 5, 10,
  -2, 1, 1, 1, 1, -2, 10, -20, -50, -2, -2, -2, -2, -50, -20, 100, -20, 10, 5,
  5, 10, -20, 100,
];

function evaluate(b: Board, me: Side): number {
  const them = other(me);
  let pos = 0;
  let empties = 0;
  for (let i = 0; i < 64; i++) {
    const v = b[i];
    if (!v) {
      empties++;
      continue;
    }
    // once a corner is taken, its X- and C-squares stop being dangerous
    let w = W[i];
    const corner = X_OF[i] ?? C_OF[i];
    if (corner !== undefined && b[corner]) w = 4;
    pos += v === me ? w : -w;
  }
  const myMoves = legalMoves(b, me).length;
  const theirMoves = legalMoves(b, them).length;
  const mob =
    myMoves + theirMoves
      ? (100 * (myMoves - theirMoves)) / (myMoves + theirMoves + 2)
      : 0;
  const n = count(b);
  const discs = n[me] - n[them];
  // early: position and mobility; late: discs start to matter
  const late = empties < 14 ? (14 - empties) * 1.5 : 0;
  return pos * 2 + mob * 1.2 + discs * late;
}

const ORDER = (() => {
  const idx = Array.from({ length: 64 }, (_, i) => i);
  return idx.sort((a, z) => W[z] - W[a]);
})();

function movesOrdered(b: Board, who: Side): number[] {
  const out: number[] = [];
  for (const i of ORDER) if (canPlay(b, i, who)) out.push(i);
  return out;
}

const WIN = 100000;

function finalScore(b: Board, me: Side): number {
  const n = count(b);
  const d = n[me] - n[other(me)];
  return d > 0 ? WIN + d : d < 0 ? -WIN + d : 0;
}

/** Negamax with alpha-beta. `who` is the side to move; the score is from its point of view. */
function negamax(
  b: Board,
  depth: number,
  alpha: number,
  beta: number,
  who: Side,
  passed: boolean,
  exact: boolean,
): number {
  const moves = movesOrdered(b, who);
  if (!moves.length) {
    if (passed) return finalScore(b, who);
    return -negamax(b, depth, -beta, -alpha, other(who), true, exact);
  }
  if (depth === 0 && !exact) return evaluate(b, who);
  let best = -Infinity;
  for (const m of moves) {
    const { board } = play(b, m, who);
    const v = -negamax(
      board,
      depth - 1,
      -beta,
      -alpha,
      other(who),
      false,
      exact,
    );
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

/** Score every legal move for `who` at the given depth (exact to the end when few squares are left). */
export function scoreMoves(
  b: Board,
  who: Side,
  depth: number,
  solveAt = 0,
): { move: number; score: number }[] {
  const empties = b.filter((v) => !v).length;
  const exact = empties <= solveAt;
  const out: { move: number; score: number }[] = [];
  let alpha = -Infinity;
  for (const m of movesOrdered(b, who)) {
    const { board } = play(b, m, who);
    // a narrow window after the first move keeps it fast; exact scores only matter for the best move
    const v = -negamax(
      board,
      exact ? 64 : depth - 1,
      -Infinity,
      exact ? Infinity : -alpha + 1e-9,
      other(who),
      false,
      exact,
    );
    out.push({ move: m, score: v });
    if (v > alpha) alpha = v;
  }
  return out;
}

const LEVEL = {
  // Easy: looks one move ahead, often just grabs the most discs, sometimes plays anywhere
  easy: { depth: 1, solveAt: 0, slip: 0.6, greedy: 0.6, noise: 80 },
  // Medium: two moves ahead with some noise and the odd slip
  medium: { depth: 2, solveAt: 6, slip: 0.4, greedy: 0.4, noise: 40 },
  // Hard: five moves ahead, plays the last 10 squares perfectly
  hard: { depth: 5, solveAt: 10, slip: 0, greedy: 0, noise: 3 },
} as const;

export function botMove(
  b: Board,
  who: Side,
  level: Level,
  rnd: () => number = Math.random,
): number {
  const moves = legalMoves(b, who);
  if (moves.length <= 1) return moves[0] ?? -1;
  const L = LEVEL[level];
  if (rnd() < L.slip) {
    // a slip: a random move. On Easy Hops doesn't notice the corners and loves the squares next to them,
    // which gives a beginner the corners to grab.
    let from = moves;
    if (level === "easy") {
      const risky = moves.filter((m) => riskyCorner(b, m) !== null);
      const plain = moves.filter((m) => !isCorner(m));
      from = risky.length && rnd() < 0.6 ? risky : plain.length ? plain : moves;
    }
    return from[Math.floor(rnd() * from.length)];
  }
  if (rnd() < L.greedy) {
    // a casual grab: most discs flipped
    let best = -1;
    let pick: number[] = [];
    for (const m of moves) {
      const f = flipsFor(b, m, who).length;
      if (f > best) {
        best = f;
        pick = [m];
      } else if (f === best) pick.push(m);
    }
    return pick[Math.floor(rnd() * pick.length)];
  }
  const scored = scoreMoves(b, who, L.depth, L.solveAt).map((s) => ({
    ...s,
    score: s.score + (rnd() - 0.5) * 2 * L.noise,
  }));
  let best = scored[0];
  for (const s of scored) if (s.score > best.score) best = s;
  return best.move;
}

/* ---------------- Teach me ---------------- */

export type Lesson =
  | { kind: "corner"; move: number }
  | { kind: "blockCorner"; move: number }
  | { kind: "avoidX"; move: number; avoid: number }
  | {
      kind: "fewChoices";
      move: number;
      replies: number;
      flips: number;
      maxFlips: number;
    }
  | { kind: "foePass"; move: number }
  | { kind: "edge"; move: number }
  | { kind: "endgame"; move: number; margin: number }
  | { kind: "quiet"; move: number; replies: number };

/** Pick a strong move for `who` and the simplest true reason for it. */
export function teach(b: Board, who: Side): Lesson | null {
  const moves = legalMoves(b, who);
  if (!moves.length) return null;
  const them = other(who);
  const empties = b.filter((v) => !v).length;
  const scored = scoreMoves(b, who, 4, 10);
  let best = scored[0];
  for (const s of scored) if (s.score > best.score) best = s;
  const move = best.move;
  const after = play(b, move, who).board;
  const replies = legalMoves(after, them);
  const theyCornerNow = legalMoves(b, them).some(isCorner);
  const theyCornerAfter = replies.some(isCorner);

  if (isCorner(move)) return { kind: "corner", move };
  if (empties <= 12 && Math.abs(best.score) >= WIN) {
    return {
      kind: "endgame",
      move,
      margin: best.score > 0 ? best.score - WIN : best.score + WIN,
    };
  }
  if (!replies.length && legalMoves(after, who).length)
    return { kind: "foePass", move };
  if (theyCornerNow && !theyCornerAfter) return { kind: "blockCorner", move };

  // the greedy move a beginner would pick
  let greedy = moves[0];
  let maxFlips = 0;
  for (const m of moves) {
    const f = flipsFor(b, m, who).length;
    if (f > maxFlips) {
      maxFlips = f;
      greedy = m;
    }
  }
  const greedyRisk = riskyCorner(b, greedy);
  if (greedy !== move && greedyRisk !== null)
    return { kind: "avoidX", move, avoid: greedy };
  const flips = flipsFor(b, move, who).length;
  if (replies.length <= 3 && flips < maxFlips)
    return {
      kind: "fewChoices",
      move,
      replies: replies.length,
      flips,
      maxFlips,
    };
  if (isEdge(move) && riskyCorner(b, move) === null)
    return { kind: "edge", move };
  return { kind: "quiet", move, replies: replies.length };
}
