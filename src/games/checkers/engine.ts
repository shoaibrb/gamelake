/**
 * English draughts / American checkers on an 8×8 board, square = row * 8 + col, row 0 at the top.
 * Pieces: 1 = green man, 2 = green king (you, start at the bottom, move up);
 * -1 = wood man, -2 = wood king (Hops or player 2, start at the top, move down). 0 = empty.
 * Rules: men move one square diagonally forward, kings both ways; captures are compulsory
 * (any capture sequence may be chosen, not necessarily the longest) and a jumping piece must
 * keep jumping while it can; a man that reaches the far row is crowned and its move ends.
 * You lose when you have no legal move (no pieces left, or all blocked).
 */
export type Side = 1 | -1;
export type State = { b: number[]; turn: Side; quiet: number };
export type Move = {
  from: number;
  path: number[];
  caps: number[];
  crown: boolean;
};
export type Level = "easy" | "medium" | "hard";

/** Plies without a capture or a man moving before the game is called a draw (40 moves each). */
export const QUIET_LIMIT = 80;

export const rowOf = (sq: number) => sq >> 3;
export const colOf = (sq: number) => sq & 7;
export const isDark = (sq: number) => (rowOf(sq) + colOf(sq)) % 2 === 1;
export const to = (m: Move) => m.path[m.path.length - 1];
export const sideOf = (v: number): Side | 0 => (v > 0 ? 1 : v < 0 ? -1 : 0);
export const isKing = (v: number) => v === 2 || v === -2;
const crownRow = (side: Side) => (side === 1 ? 0 : 7);
export const backRow = (side: Side) => (side === 1 ? 7 : 0);

export function initial(): State {
  const b = new Array(64).fill(0);
  for (let sq = 0; sq < 64; sq++) {
    if (!isDark(sq)) continue;
    if (rowOf(sq) <= 2) b[sq] = -1;
    else if (rowOf(sq) >= 5) b[sq] = 1;
  }
  return { b, turn: 1, quiet: 0 };
}

const ALL: [number, number][] = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];
const UP = ALL.slice(0, 2);
const DOWN = ALL.slice(2);
const dirs = (v: number) => (isKing(v) ? ALL : v > 0 ? UP : DOWN);

function jumpsFrom(
  b: number[],
  from: number,
  sq: number,
  v: number,
  side: Side,
  path: number[],
  caps: number[],
  out: Move[],
): boolean {
  let any = false;
  const r = rowOf(sq);
  const c = colOf(sq);
  for (const [dr, dc] of dirs(v)) {
    const lr = r + 2 * dr;
    const lc = c + 2 * dc;
    if (lr < 0 || lr > 7 || lc < 0 || lc > 7) continue;
    const mid = (r + dr) * 8 + c + dc;
    const land = lr * 8 + lc;
    if (b[mid] * side >= 0 || caps.includes(mid) || b[land] !== 0) continue;
    any = true;
    const np = [...path, land];
    const nc = [...caps, mid];
    if (!isKing(v) && lr === crownRow(side))
      out.push({ from, path: np, caps: nc, crown: true });
    else if (!jumpsFrom(b, from, land, v, side, np, nc, out))
      out.push({ from, path: np, caps: nc, crown: false });
  }
  return any;
}

/** Every capture available to `side` (ignores whose turn it is). */
export function captures(b: number[], side: Side): Move[] {
  const out: Move[] = [];
  for (let sq = 0; sq < 64; sq++) {
    const v = b[sq];
    if (!v || sideOf(v) !== side) continue;
    b[sq] = 0; // the jumping piece leaves its square (a king may circle back to it)
    jumpsFrom(b, sq, sq, v, side, [], [], out);
    b[sq] = v;
  }
  return out;
}

/** Legal moves for the side to move. Captures are compulsory. */
export function legal(s: State): Move[] {
  const caps = captures(s.b, s.turn);
  if (caps.length) return caps.sort((a, b) => b.caps.length - a.caps.length);
  const out: Move[] = [];
  for (let sq = 0; sq < 64; sq++) {
    const v = s.b[sq];
    if (!v || sideOf(v) !== s.turn) continue;
    for (const [dr, dc] of dirs(v)) {
      const r = rowOf(sq) + dr;
      const c = colOf(sq) + dc;
      if (r < 0 || r > 7 || c < 0 || c > 7) continue;
      const t = r * 8 + c;
      if (s.b[t] === 0)
        out.push({
          from: sq,
          path: [t],
          caps: [],
          crown: !isKing(v) && r === crownRow(s.turn),
        });
    }
  }
  return out;
}

export function make(s: State, m: Move): State {
  const b = s.b.slice();
  const v = b[m.from];
  b[m.from] = 0;
  for (const c of m.caps) b[c] = 0;
  b[to(m)] = m.crown ? v * 2 : v;
  const reset = m.caps.length > 0 || !isKing(v);
  return { b, turn: s.turn === 1 ? -1 : 1, quiet: reset ? 0 : s.quiet + 1 };
}

export const key = (s: State) => `${s.turn}:${s.b.join(",")}`;

/** The square's number in checkers notation: 1–32 over the dark squares, counted from the top-left as the board is drawn. */
export const squareNo = (sq: number) => rowOf(sq) * 4 + (colOf(sq) >> 1) + 1;
/** A move as checkers players write it: "22-18", or "18x11" for a jump ("26x17x10" for a double). */
export const notation = (m: Move) =>
  m.caps.length ? [m.from, ...m.path].map(squareNo).join("x") : `${squareNo(m.from)}-${squareNo(to(m))}`;

export type Outcome =
  | { over: false }
  | {
      over: true;
      winner: Side | 0;
      reason: "captured" | "blocked" | "quiet" | "repeat";
    };

export function outcome(s: State, history: string[]): Outcome {
  if (!legal(s).length) {
    const left = s.b.some((v) => sideOf(v) === s.turn);
    return {
      over: true,
      winner: s.turn === 1 ? -1 : 1,
      reason: left ? "blocked" : "captured",
    };
  }
  if (s.quiet >= QUIET_LIMIT) return { over: true, winner: 0, reason: "quiet" };
  const k = key(s);
  if (history.filter((h) => h === k).length >= 3)
    return { over: true, winner: 0, reason: "repeat" };
  return { over: false };
}

export function count(b: number[], side: Side) {
  let men = 0;
  let kings = 0;
  for (const v of b) {
    if (sideOf(v) !== side) continue;
    if (isKing(v)) kings++;
    else men++;
  }
  return { men, kings };
}

/** Squares of `side`'s pieces that the opponent could jump if it were their move. */
export function threatened(b: number[], side: Side): Set<number> {
  const set = new Set<number>();
  for (const m of captures(b, side === 1 ? -1 : 1))
    for (const c of m.caps) set.add(c);
  return set;
}

/* ---------------- Evaluation and search ---------------- */

const MAN = 100;
const KING = 155;

/** Score from the point of view of `side`. */
export function evaluate(b: number[], side: Side): number {
  let score = 0;
  let matMine = 0;
  let matTheirs = 0;
  let pieces = 0;
  const kingsMine: number[] = [];
  const kingsTheirs: number[] = [];
  const allMine: number[] = [];
  const allTheirs: number[] = [];
  for (let sq = 0; sq < 64; sq++) {
    const v = b[sq];
    if (!v) continue;
    pieces++;
    const own = sideOf(v);
    const r = rowOf(sq);
    const c = colOf(sq);
    let val: number;
    if (isKing(v)) {
      val = KING;
      // kings like the middle of the board, not the corners
      val += 6 - (Math.abs(3.5 - r) + Math.abs(3.5 - c)) * 1.5;
      (own === side ? kingsMine : kingsTheirs).push(sq);
    } else {
      const adv = own === 1 ? 7 - r : r; // 0 on the back row, 6 just before crowning
      val = MAN + adv * 3 + (adv >= 5 ? 6 : 0);
      if (adv === 0) val += 9; // back-row guard stops the other side crowning
      if (c >= 2 && c <= 5 && r >= 2 && r <= 5) val += 4;
      if (c === 0 || c === 7) val += 2; // can't be jumped from the side
    }
    if (own === side) {
      matMine += isKing(v) ? KING : MAN;
      score += val;
      allMine.push(sq);
    } else {
      matTheirs += isKing(v) ? KING : MAN;
      score -= val;
      allTheirs.push(sq);
    }
  }
  // Ahead in material? Trade down: the same lead counts for more with fewer pieces on the board.
  const diff = matMine - matTheirs;
  score += Math.round((diff * (24 - pieces)) / 40);
  // Winning side's kings hunt down the other side's pieces so the game doesn't stall.
  if (diff > 0 && kingsMine.length) score -= nearest(kingsMine, allTheirs);
  else if (diff < 0 && kingsTheirs.length)
    score += nearest(kingsTheirs, allMine);
  return score;
}

function nearest(kings: number[], targets: number[]) {
  let total = 0;
  for (const k of kings) {
    let best = 8;
    for (const t of targets)
      best = Math.min(
        best,
        Math.max(Math.abs(rowOf(k) - rowOf(t)), Math.abs(colOf(k) - colOf(t))),
      );
    total += best * 2;
  }
  return total;
}

const WIN = 100000;

type Ctx = {
  nodes: number;
  deadline: number;
  maxPly: number;
  noise: number;
  rng: () => number;
  /** Positions to look at, at most (the tables Worker's clock stands still while it searches). */
  maxNodes: number;
};
class Timeout extends Error {}

function negamax(
  s: State,
  depth: number,
  alpha: number,
  beta: number,
  ply: number,
  ctx: Ctx,
): number {
  if ((++ctx.nodes & 1023) === 0 && (Date.now() > ctx.deadline || ctx.nodes > ctx.maxNodes))
    throw new Timeout();
  const moves = legal(s);
  if (!moves.length) return -WIN + ply;
  if (s.quiet >= QUIET_LIMIT) return 0;
  const forcing = moves[0].caps.length > 0;
  // keep going through capture sequences so a trade is never cut in half
  if (depth <= 0 && (!forcing || ply >= ctx.maxPly)) {
    const e = evaluate(s.b, s.turn);
    return ctx.noise ? e + Math.round((ctx.rng() - 0.5) * ctx.noise) : e;
  }
  const next =
    depth <= 0 ? 0 : moves.length === 1 && ply < ctx.maxPly ? depth : depth - 1;
  let best = -Infinity;
  for (const m of moves) {
    const v = -negamax(make(s, m), next, -beta, -alpha, ply + 1, ctx);
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

/** Score each root move with an iterative-deepening search, best first. */
export function analyse(
  s: State,
  maxDepth: number,
  ms: number,
  noise = 0,
  rng: () => number = Math.random,
  maxNodes = Infinity,
): { move: Move; score: number }[] {
  const moves = legal(s);
  const ctx: Ctx = {
    nodes: 0,
    deadline: Date.now() + ms,
    maxPly: maxDepth + 10,
    noise,
    rng,
    maxNodes,
  };
  let scored = moves.map((move) => ({ move, score: 0 }));
  for (let d = 1; d <= maxDepth; d++) {
    try {
      const round = scored.map(({ move }) => ({
        move,
        score: -negamax(make(s, move), d - 1, -Infinity, Infinity, 1, ctx),
      }));
      round.sort((a, b) => b.score - a.score);
      scored = round;
      if (Math.abs(scored[0].score) > WIN - 100) break;
    } catch (e) {
      if (e instanceof Timeout) break;
      throw e;
    }
  }
  return scored;
}

/** How Hops plays at each level: search depth, how often he slips, and how fuzzy his judgement is. */
export const LEVELS: Record<
  Level,
  { depth: number; ms: number; slip: number; noise: number }
> = {
  easy: { depth: 1, ms: 200, slip: 0.45, noise: 120 },
  medium: { depth: 2, ms: 300, slip: 0.3, noise: 70 },
  hard: { depth: 12, ms: 900, slip: 0, noise: 0 },
};

export function botMove(
  s: State,
  level: Level,
  rng: () => number = Math.random,
  maxNodes = Infinity,
): Move {
  const moves = legal(s);
  if (moves.length === 1) return moves[0];
  const cfg = LEVELS[level];
  if (rng() < cfg.slip) return moves[Math.floor(rng() * moves.length)];
  const scored = analyse(s, cfg.depth, cfg.ms, cfg.noise, rng, maxNodes);
  const top = scored.filter(
    (x) => x.score >= scored[0].score - (level === "hard" ? 0 : 2),
  );
  return top[Math.floor(rng() * top.length)].move;
}

/* ---------------- Teach me ---------------- */

export type LessonKind =
  | "multi"
  | "onlyJump"
  | "jumpSafe"
  | "jumpSetup"
  | "jump"
  | "crown"
  | "trade"
  | "escape"
  | "block"
  | "threat"
  | "backRow"
  | "edge"
  | "king"
  | "safe";
export type Lesson = { kind: LessonKind; move: Move; jumps: number };

/** Hops suggests a move for the side to move and works out the plain-words reason for it. */
export function teach(s: State): Lesson | null {
  const moves = legal(s);
  if (!moves.length) return null;
  const move = moves.length === 1 ? moves[0] : analyse(s, 8, 350)[0].move;
  const side = s.turn;
  const them: Side = side === 1 ? -1 : 1;
  const after = make(s, move);
  const dest = to(move);
  const moved = after.b[dest];
  const danger = threatened(after.b, side);
  const safe = !danger.has(dest);
  const lesson = (kind: LessonKind): Lesson => ({
    kind,
    move,
    jumps: move.caps.length,
  });

  if (move.caps.length >= 2) return lesson("multi");
  if (move.caps.length === 1) {
    if (moves.length === 1) return lesson("onlyJump");
    if (captures(after.b, side).length && safe) return lesson("jumpSetup");
    if (safe) return lesson("jumpSafe");
    return lesson("jump");
  }
  if (move.crown) return lesson("crown");
  if (captures(after.b, them).length) return lesson("trade");
  const before = threatened(s.b, side);
  if (before.has(move.from) && safe) return lesson("escape");
  if (before.size && !danger.size) return lesson("block");
  if (captures(after.b, side).length) return lesson("threat");
  const home = backRow(side);
  const guards = s.b.filter((v, sq) => v === side && rowOf(sq) === home).length;
  const total = count(s.b, side);
  if (
    !isKing(moved) &&
    rowOf(move.from) !== home &&
    guards >= 2 &&
    total.men + total.kings >= 8
  )
    return lesson("backRow");
  if (!isKing(moved) && (colOf(dest) === 0 || colOf(dest) === 7))
    return lesson("edge");
  if (isKing(moved)) return lesson("king");
  return lesson("safe");
}
