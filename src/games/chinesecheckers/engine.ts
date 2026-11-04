/**
 * Chinese Checkers rules, star geometry and the bots for Hops and his pond friends. Pure functions, no React.
 *
 * The board is the six-pointed star of 121 holes: a hexagon of 61 holes with a triangle of 10 on each side.
 * Holes use axial coordinates (q, r) with s = -q - r; on screen x = q + r / 2 and y = r · √3 / 2.
 * The six triangles ("camps") are numbered clockwise on screen from the bottom:
 *   0 bottom (r > 4) · 1 bottom-left (q < -4) · 2 top-left (s > 4) · 3 top (r < -4) · 4 top-right (q > 4) · 5 bottom-right (s < -4)
 * Each player starts in one camp and races to the camp opposite it, (camp + 3) % 6.
 *
 * Rules (as in the help): on your turn move one marble, either one step to a neighbouring empty hole, or a
 * chain of jumps over single marbles of any colour into the empty hole straight behind them. Nothing is
 * captured. A marble that has reached its target triangle stays in it. You win when every hole of your
 * target triangle is filled and at least one of the marbles there is yours (so a rival can't block you by
 * leaving marbles in your target). A player with no move passes. After MAX_TURNS turns each, the player
 * closest to finishing wins.
 */

export const HOLES = 121;
export const MARBLES = 10;
/** Turns per player before the game is decided on distance (stops endless games). */
export const MAX_TURNS = 150;

export type Level = "easy" | "medium" | "hard";
export type Kind = "human" | "bot";
/** camp: where the player starts; char: who they are (colour, symbol, name). */
export type Player = { camp: number; kind: Kind; char: number };
export type Move = {
  from: number;
  to: number;
  /** Holes the marble lands on, in order (one for a step, one per jump for a chain). */
  path: number[];
  /** Number of jumps (0 for a step). */
  jumps: number;
};
export type State = {
  players: Player[];
  /** board[hole] = player index, or -1 when empty. */
  board: number[];
  cur: number;
  /** Moves made so far (all players). */
  ply: number;
  /** Each player's last move, so bots don't shuffle a marble back and forth. */
  prev: ({ from: number; to: number } | null)[];
};

/** Camps used for 2, 3, 4 and 6 players: opposite triangles for 2, every other one for 3, two opposite pairs for 4. */
export const SEATS: Record<number, number[]> = {
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
};
export const COUNTS = [2, 3, 4, 6] as const;
export const target = (camp: number) => (camp + 3) % 6;

/* ---------------- Geometry ---------------- */

export const Q: number[] = [];
export const R: number[] = [];
/** Camp of each hole, or -1 for the centre hexagon. */
export const CAMP: number[] = [];
const AT = new Map<number, number>();
const keyOf = (q: number, r: number) => (q + 16) * 64 + (r + 16);

function campOf(q: number, r: number): number {
  const s = -q - r;
  if (r > 4) return 0;
  if (q < -4) return 1;
  if (s > 4) return 2;
  if (r < -4) return 3;
  if (q > 4) return 4;
  if (s < -4) return 5;
  return -1;
}

for (let r = -8; r <= 8; r++)
  for (let q = -8; q <= 8; q++) {
    const s = -q - r;
    if (s < -8 || s > 8) continue;
    const inA = q <= 4 && r <= 4 && s <= 4;
    const inB = q >= -4 && r >= -4 && s >= -4;
    if (!inA && !inB) continue;
    AT.set(keyOf(q, r), Q.length);
    Q.push(q);
    R.push(r);
    CAMP.push(campOf(q, r));
  }

export const holeAt = (q: number, r: number) => AT.get(keyOf(q, r)) ?? -1;

/** The six directions, clockwise on screen starting with "right". */
const DIRS: [number, number][] = [
  [1, 0],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [0, -1],
  [1, -1],
];
/** NB[hole * 6 + d] = neighbouring hole in direction d, or -1. */
const NB = new Int16Array(HOLES * 6).fill(-1);
for (let i = 0; i < HOLES; i++)
  DIRS.forEach(([dq, dr], d) => {
    NB[i * 6 + d] = holeAt(Q[i] + dq, R[i] + dr);
  });
export const neighbours = (i: number) => [0, 1, 2, 3, 4, 5].map((d) => NB[i * 6 + d]).filter((n) => n >= 0);

/** Holes of each camp, nearest the tip first. */
export const CAMP_HOLES: number[][] = [0, 1, 2, 3, 4, 5].map(() => []);
/** Tip of each camp in axial coordinates. */
const TIP: [number, number][] = [
  [-4, 8],
  [-8, 4],
  [-4, -4],
  [4, -8],
  [8, -4],
  [4, 4],
];
const hexDist = (q1: number, r1: number, q2: number, r2: number) =>
  Math.max(Math.abs(q1 - q2), Math.abs(r1 - r2), Math.abs(q1 + r1 - q2 - r2));
/** DIST[camp * HOLES + hole]: steps from the hole to the tip of that camp ("distance along the star"). */
export const DIST = new Int8Array(6 * HOLES);
/** ROWS[camp * HOLES + hole]: rows between the hole and the tip of that camp, counted straight along the star. */
export const ROWS = new Int8Array(6 * HOLES);
for (let c = 0; c < 6; c++) {
  for (let i = 0; i < HOLES; i++) {
    DIST[c * HOLES + i] = hexDist(Q[i], R[i], TIP[c][0], TIP[c][1]);
    const s = -Q[i] - R[i];
    ROWS[c * HOLES + i] = [8 - R[i], Q[i] + 8, 8 - s, R[i] + 8, 8 - Q[i], s + 8][c];
  }
  CAMP_HOLES[c] = Array.from({ length: HOLES }, (_, i) => i)
    .filter((i) => CAMP[i] === c)
    .sort((a, b) => DIST[c * HOLES + a] - DIST[c * HOLES + b] || a - b);
}

/** Screen position of a hole in board units (hole spacing 1), centre (0, 0), y down. */
export const SQ3 = Math.sqrt(3) / 2;
export function holeXY(i: number): [number, number] {
  return [Q[i] + R[i] / 2, R[i] * SQ3];
}

/* ---------------- Rules ---------------- */

export function newGame(players: Player[]): State {
  const board = new Array(HOLES).fill(-1);
  players.forEach((p, pi) => CAMP_HOLES[p.camp].forEach((h) => (board[h] = pi)));
  return { players, board, cur: 0, ply: 0, prev: players.map(() => null) };
}

export const playersFor = (n: number, kindOf: (i: number) => Kind): Player[] =>
  (SEATS[n] ?? SEATS[2]).map((camp, i) => ({ camp, kind: kindOf(i), char: i }));

/* scratch buffers for the move search (the bots call it many thousands of times) */
const seen = new Int32Array(HOLES);
const parent = new Int16Array(HOLES);
const queue = new Int16Array(HOLES);
let stamp = 0;

/**
 * Every move of the marble on `from`: steps to empty neighbours, and every hole a chain of jumps can reach
 * (each with the shortest chain). `maxJumps` limits chains (Easy doesn't see the long ones).
 */
export function movesFrom(board: number[], from: number, tcamp: number, maxJumps = 99): Move[] {
  const out: Move[] = [];
  const locked = CAMP[from] === tcamp;
  const ok = (h: number) => !locked || CAMP[h] === tcamp;
  for (let d = 0; d < 6; d++) {
    const n = NB[from * 6 + d];
    if (n >= 0 && board[n] < 0 && ok(n)) out.push({ from, to: n, path: [n], jumps: 0 });
  }
  const st = ++stamp;
  seen[from] = st;
  parent[from] = -1;
  const depth: number[] = [];
  depth[from] = 0;
  let head = 0;
  let tail = 0;
  queue[tail++] = from;
  while (head < tail) {
    const at = queue[head++];
    if (depth[at] >= maxJumps) continue;
    for (let d = 0; d < 6; d++) {
      const mid = NB[at * 6 + d];
      if (mid < 0 || mid === from || board[mid] < 0) continue;
      const land = NB[mid * 6 + d];
      if (land < 0 || seen[land] === st || board[land] >= 0) continue;
      seen[land] = st;
      parent[land] = at;
      depth[land] = depth[at] + 1;
      queue[tail++] = land;
    }
  }
  const steps = new Set(out.map((m) => m.to));
  for (let k = 1; k < tail; k++) {
    const h = queue[k];
    if (steps.has(h) || !ok(h)) continue;
    const path: number[] = [];
    for (let x = h; x !== from; x = parent[x]) path.push(x);
    path.reverse();
    out.push({ from, to: h, path, jumps: path.length });
  }
  return out;
}

/** All legal moves for player `pi` (default: the player to move). */
export function legalMoves(s: State, pi = s.cur, maxJumps = 99): Move[] {
  const t = target(s.players[pi].camp);
  const out: Move[] = [];
  for (let h = 0; h < HOLES; h++) if (s.board[h] === pi) for (const m of movesFrom(s.board, h, t, maxJumps)) out.push(m);
  return out;
}

export function hasMove(s: State, pi: number): boolean {
  const t = target(s.players[pi].camp);
  for (let h = 0; h < HOLES; h++) if (s.board[h] === pi && movesFrom(s.board, h, t, 1).length) return true;
  return false;
}

/** The legal move of the marble on `from` that ends on `to`, if any. */
export function findMove(s: State, from: number, to: number): Move | null {
  if (s.board[from] !== s.cur) return null;
  return movesFrom(s.board, from, target(s.players[s.cur].camp)).find((m) => m.to === to) ?? null;
}

/** Make a move for the player to move (the turn doesn't pass; see `advance`). */
export function applyMove(s: State, m: Move): State {
  const board = s.board.slice();
  board[m.to] = board[m.from];
  board[m.from] = -1;
  const prev = s.prev.slice();
  prev[s.cur] = { from: m.from, to: m.to };
  return { ...s, board, ply: s.ply + 1, prev };
}

/** Pass the turn to the next player who can move (a player with no move passes). */
export function advance(s: State): State {
  const n = s.players.length;
  let cur = s.cur;
  for (let k = 0; k < n; k++) {
    cur = (cur + 1) % n;
    if (hasMove(s, cur)) break;
  }
  return { ...s, cur };
}

/** Marbles of player `pi` in their target triangle. */
export function homeCount(s: State, pi: number): number {
  const t = target(s.players[pi].camp);
  return CAMP_HOLES[t].reduce((a, h) => a + (s.board[h] === pi ? 1 : 0), 0);
}

/** Has player `pi` won: every target hole filled, at least one with their own marble. */
export function hasWon(s: State, pi: number): boolean {
  const t = target(s.players[pi].camp);
  let mine = false;
  for (const h of CAMP_HOLES[t]) {
    if (s.board[h] < 0) return false;
    if (s.board[h] === pi) mine = true;
  }
  return mine;
}

/** How far a player still has to go: the sum of each marble's distance to its target tip, less the least possible. */
export function remaining(s: State, pi: number): number {
  const t = target(s.players[pi].camp);
  let sum = 0;
  for (let h = 0; h < HOLES; h++) if (s.board[h] === pi) sum += DIST[t * HOLES + h];
  return sum - 20;
}

export type Outcome = { winner: number; reason: "fill" | "limit" } | null;

/** After a move by `s.cur`: has anyone won? (Only the mover can complete a triangle; others' targets may fill too.) */
export function outcome(s: State): Outcome {
  const n = s.players.length;
  for (let k = 0; k < n; k++) {
    const pi = (s.cur + k) % n;
    if (hasWon(s, pi)) return { winner: pi, reason: "fill" };
  }
  if (s.ply >= MAX_TURNS * n) {
    let best = 0;
    for (let pi = 1; pi < n; pi++) if (remaining(s, pi) < remaining(s, best)) best = pi;
    return { winner: best, reason: "limit" };
  }
  return null;
}

/* ---------------- The bots ---------------- */

/** Cost of a marble at distance d from its target tip: stragglers far behind cost extra, so they get moving. */
const W = new Float64Array(40);
for (let d = 0; d < 40; d++) W[d] = d + (d * d) / 14;
const costAt = (t: number, h: number) => W[DIST[t * HOLES + h]];

/** How much a move improves its player's position (bigger is better). */
export function gainOf(t: number, m: Move): number {
  return costAt(t, m.from) - costAt(t, m.to);
}

/** The best gain player `pi` could get with one move on this board. */
function bestGain(s: State, pi: number, maxJumps = 99): number {
  const t = target(s.players[pi].camp);
  let best = -99;
  for (let h = 0; h < HOLES; h++) {
    if (s.board[h] !== pi) continue;
    for (const m of movesFrom(s.board, h, t, maxJumps)) {
      const g = gainOf(t, m);
      if (g > best) best = g;
    }
  }
  return best;
}

export type Reason = "win" | "enter" | "chain" | "jump" | "deeper" | "straggler" | "ladder" | "step" | "sideways" | "only";
export type Scored = { move: Move; score: number; gain: number; next: number; rows: number; reason: Reason };

/** Score every move for the player to move: its own gain plus the best move it sets up for next turn. */
export function rankMoves(s: State, opts: { maxJumps?: number; look?: number } = {}): Scored[] {
  const pi = s.cur;
  const t = target(s.players[pi].camp);
  const look = opts.look ?? 0.55;
  const moves = legalMoves(s, pi, opts.maxJumps ?? 99);
  const prev = s.prev[pi];
  let far = -1;
  for (let h = 0; h < HOLES; h++) if (s.board[h] === pi && (far < 0 || DIST[t * HOLES + h] > DIST[t * HOLES + far])) far = h;
  const res: Scored[] = moves.map((m) => {
    const after = applyMove(s, m);
    const gain = gainOf(t, m);
    let score = gain;
    if (hasWon(after, pi)) score += 1000;
    const next = look ? bestGain(after, pi, opts.maxJumps ?? 99) : 0;
    score += look * Math.max(0, next);
    // don't just undo the last move
    if (prev && prev.from === m.to && prev.to === m.from) score -= 6;
    // leaving the home triangle early frees a rival's target and gets marbles into play
    if (CAMP[m.from] === s.players[pi].camp && CAMP[m.to] !== s.players[pi].camp) score += 0.6;
    const rows = ROWS[t * HOLES + m.from] - ROWS[t * HOLES + m.to];
    let reason: Reason;
    if (score >= 1000) reason = "win";
    else if (CAMP[m.to] === t && CAMP[m.from] !== t) reason = "enter";
    else if (CAMP[m.from] === t) reason = "deeper";
    else if (m.jumps >= 2 && rows > 0) reason = "chain";
    else if (m.from === far && rows > 0) reason = "straggler";
    else if (m.jumps === 1 && rows > 0) reason = "jump";
    else if (next > gain + 4 && next > 6) reason = "ladder";
    else if (rows > 0) reason = "step";
    else reason = "sideways";
    return { move: m, score, gain, next, rows, reason };
  });
  res.sort((a, b) => b.score - a.score || b.move.jumps - a.move.jumps);
  if (res.length === 1 && res[0].reason !== "win") res[0].reason = "only";
  return res;
}

/**
 * Hard, two players: look two plies ahead. For the best candidates, find the opponent's best answer
 * (by the same greedy-plus-lookahead) and what's left for us after it.
 */
function twoPly(s: State, ranked: Scored[]): Move {
  const pi = s.cur;
  const oi = (pi + 1) % s.players.length;
  const top = ranked.slice(0, 10);
  let best = top[0];
  let bestScore = -Infinity;
  for (const c of top) {
    if (c.score >= 1000) return c.move;
    const after = applyMove(s, c.move);
    const theirs = rankMoves({ ...after, cur: oi }, { look: 0.4 });
    const reply = theirs[0];
    let sc = c.gain;
    if (reply) {
      if (reply.score >= 1000) sc -= 500;
      sc -= 0.55 * Math.max(0, reply.gain + 0.4 * reply.next);
      const then = applyMove({ ...after, cur: oi }, reply.move);
      sc += 0.6 * Math.max(0, bestGain({ ...then, cur: pi }, pi));
    } else sc += 0.6 * Math.max(0, c.next);
    if (c.reason === "sideways" && c.gain < 0) sc -= 0.5;
    if (sc > bestScore) {
      bestScore = sc;
      best = c;
    }
  }
  return best.move;
}

export function botMove(s: State, level: Level, rnd: () => number = Math.random): Move | null {
  if (level === "easy") {
    // sees short chains only, thinks one move at a time and often settles for less
    const ranked = rankMoves(s, { maxJumps: 2, look: 0 });
    if (!ranked.length) return null;
    if (ranked[0].score >= 1000) return ranked[0].move;
    const fwd = ranked.filter((x) => x.gain > 0);
    if (fwd.length && rnd() < 0.45) return fwd[Math.floor(rnd() * Math.min(fwd.length, 6))].move;
    return noisy(ranked, 2.5, rnd).move;
  }
  const ranked = rankMoves(s, { look: level === "hard" ? 0.6 : 0.4 });
  if (!ranked.length) return null;
  if (ranked[0].score >= 1000) return ranked[0].move;
  if (level === "medium") {
    if (ranked.length > 2 && rnd() < 0.15) return ranked[1 + Math.floor(rnd() * 2)].move;
    return noisy(ranked, 0.6, rnd).move;
  }
  if (s.players.length === 2) return twoPly(s, ranked);
  return noisy(ranked, 0.05, rnd).move;
}

function noisy(ranked: Scored[], amount: number, rnd: () => number): Scored {
  let best = ranked[0];
  let bs = -Infinity;
  for (const x of ranked.slice(0, 12)) {
    const v = x.score + (rnd() - 0.5) * 2 * amount;
    if (v > bs) {
      bs = v;
      best = x;
    }
  }
  return best;
}

/** Teach me: the move Hops suggests for the player to move, with why. */
export function teach(s: State): Scored | null {
  const ranked = rankMoves(s, { look: 0.6 });
  if (!ranked.length) return null;
  if (s.players.length === 2 && ranked[0].score < 1000) {
    const m = twoPly(s, ranked);
    return ranked.find((x) => x.move === m) ?? ranked[0];
  }
  return ranked[0];
}
