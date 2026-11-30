/**
 * Isolation (Abluka): a 7 × 7 board, two pieces. A turn is two steps: move your piece one square in any of the eight
 * directions onto an open square, then block any open square for the rest of the game. A player who can't move
 * when their turn comes loses the set; if the last turn shut both players in, the player who made it wins (it is the
 * other player who can't move next). Pure and shared with the table server (tables/src/plugins/isolation.ts) and
 * the bot worker. Cells: index = row × 7 + col; 0 open, 1 blocked.
 */
export const N = 7;
export const CELLS = N * N;
export type Side = 0 | 1;
export type Level = "easy" | "medium" | "hard";
export type Phase = "move" | "block";
export type State = {
  cells: number[];
  /** Where each side's piece stands. */
  pos: [number, number];
  turn: Side;
  phase: Phase;
  /** Whole turns played. */
  plies: number;
  /** The last turn: from, to, the square blocked (−1 while it's still being played). */
  last: { side: Side; from: number; to: number; block: number } | null;
  winner: Side | null;
  /** Online: the side that resigned, if one did. */
  resigned?: Side | null;
};
export type Action = { to: number; block: number };
type Rand = () => number;

/** Starting squares: the middle of each player's home row (side 0 at the bottom). */
export const START: [number, number] = [6 * N + 3, 3];

export function newState(first: Side = 0): State {
  return { cells: new Array(CELLS).fill(0), pos: [START[0], START[1]], turn: first, phase: "move", plies: 0, last: null, winner: null };
}

/** The up-to-eight squares around i (no wrapping at the edges). */
const AROUND: number[][] = Array.from({ length: CELLS }, (_, i) => {
  const r = Math.floor(i / N);
  const c = i % N;
  const out: number[] = [];
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const rr = r + dr;
      const cc = c + dc;
      if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(rr * N + cc);
    }
  return out;
});
export const around = (i: number) => AROUND[i];

const free = (s: Pick<State, "cells" | "pos">, i: number) => s.cells[i] === 0 && i !== s.pos[0] && i !== s.pos[1];

/** Squares `side` may step to now. */
export function movesFor(s: Pick<State, "cells" | "pos">, side: Side): number[] {
  return AROUND[s.pos[side]].filter((i) => free(s, i));
}
/** Squares that may be blocked now (every open square without a piece). */
export function blocksFor(s: Pick<State, "cells" | "pos">): number[] {
  const out: number[] = [];
  for (let i = 0; i < CELLS; i++) if (free(s, i)) out.push(i);
  return out;
}

export const other = (x: Side): Side => (x === 0 ? 1 : 0);

/** Step 1: move the piece of the side to play. Null when not allowed. */
export function stepMove(s: State, to: number): State | null {
  if (s.winner !== null || s.phase !== "move" || !movesFor(s, s.turn).includes(to)) return null;
  const pos: [number, number] = [s.pos[0], s.pos[1]];
  const from = pos[s.turn];
  pos[s.turn] = to;
  const next: State = { ...s, pos, phase: "block", last: { side: s.turn, from, to, block: -1 } };
  // nothing left to block (a nearly full board): the turn ends here
  return blocksFor(next).length ? next : endTurn(next, -1);
}

/** Step 2: block a square. Null when not allowed. */
export function stepBlock(s: State, i: number): State | null {
  if (s.winner !== null || s.phase !== "block" || !(i >= 0 && i < CELLS) || !free(s, i)) return null;
  const cells = s.cells.slice();
  cells[i] = 1;
  return endTurn({ ...s, cells }, i);
}

function endTurn(s: State, block: number): State {
  const me = s.turn;
  const next = other(me);
  const last = s.last ? { ...s.last, block } : null;
  const t: State = { ...s, turn: next, phase: "move", plies: s.plies + 1, last };
  // the other side can't move: the side that just played wins (also when both are shut in)
  if (!movesFor(t, next).length) t.winner = me;
  return t;
}

/** A whole turn at once (the bot's and the table's shape). */
export function play(s: State, a: Action): State | null {
  const m = stepMove(s, a.to);
  if (!m) return null;
  if (m.phase === "move") return m; // nothing could be blocked
  return stepBlock(m, a.block);
}

// ---- Hops -------------------------------------------------------------------------------------------

/** Squares reachable by king steps from `from` through open squares (the other piece is a wall). */
function reach(cells: number[], from: number, wall: number, cap = CELLS): number {
  const seen = new Uint8Array(CELLS);
  seen[from] = 1;
  seen[wall] = 1;
  const q = [from];
  let n = 0;
  while (q.length && n < cap) {
    const x = q.pop()!;
    for (const y of AROUND[x])
      if (!seen[y] && cells[y] === 0) {
        seen[y] = 1;
        q.push(y);
        n++;
      }
  }
  return n;
}

/** How good the board is for `me`, with `me` about to be moved against (the other side to play). */
export function evaluate(s: State, me: Side): number {
  if (s.winner !== null) return s.winner === me ? 10000 - s.plies : -10000 + s.plies;
  const foe = other(me);
  const mine = movesFor(s, me).length;
  const theirs = movesFor(s, foe).length;
  // apart from each other: whoever has more room lasts longer
  const a = reach(s.cells, s.pos[me], s.pos[foe]);
  const b = reach(s.cells, s.pos[foe], s.pos[me]);
  return 3 * mine - 4 * theirs + 0.35 * (a - b);
}

/** Squares worth blocking: open squares near the other piece (the only ones that matter for a long while). */
function blockCands(s: State, foe: Side): number[] {
  const out: number[] = [];
  const fp = s.pos[foe];
  const fr = Math.floor(fp / N);
  const fc = fp % N;
  for (let i = 0; i < CELLS; i++) {
    if (!free(s, i)) continue;
    const d = Math.max(Math.abs(Math.floor(i / N) - fr), Math.abs((i % N) - fc));
    if (d <= 2) out.push(i);
  }
  return out.length ? out : blocksFor(s);
}

/** Every (move, block) pair worth looking at for the side to play. */
export function actions(s: State): Action[] {
  const me = s.turn;
  const out: Action[] = [];
  for (const to of movesFor(s, me)) {
    const m = stepMove(s, to);
    if (!m) continue;
    if (m.phase === "move") {
      out.push({ to, block: -1 });
      continue;
    }
    for (const b of blockCands(m, other(me))) out.push({ to, block: b });
  }
  return out;
}

const apply = (s: State, a: Action) => (a.block < 0 ? stepMove(s, a.to)! : play(s, a)!);

/** One-turn score of an action for the side to play (ordering and Normal). */
function quick(s: State, a: Action): number {
  const me = s.turn;
  return evaluate(apply(s, a), me);
}

/** `stop.n` counts positions across the whole search; `stop.max` caps them (the tables Worker's clock stands still). */
type Stop = { hit: boolean; n: number; max: number };
function negamax(s: State, depth: number, alpha: number, beta: number, deadline: number, stop: Stop): number {
  const me = s.turn;
  if (s.winner !== null) return s.winner === me ? 10000 - s.plies : -10000 + s.plies;
  if (depth === 0) return evaluate(s, me); // the side to play's view
  if (++stop.n > stop.max || Date.now() > deadline) {
    stop.hit = true;
    return evaluate(s, me);
  }
  const acts = actions(s);
  if (!acts.length) return -10000 + s.plies;
  // best-looking first, and only the best 24 at depth > 1: the rest are almost never right
  const scored = acts.map((a) => ({ a, v: quick(s, a) })).sort((x, y) => y.v - x.v);
  const list = depth > 1 ? scored.slice(0, 24) : scored;
  let best = -Infinity;
  for (const { a } of list) {
    const v = -negamax(apply(s, a), depth - 1, -beta, -alpha, deadline, stop);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta || stop.hit) break;
  }
  return best;
}

/** Hops' whole turn. Easy wanders, Normal looks one turn ahead, Hard searches ahead for `ms`. */
export function botAction(s: State, level: Level, rand: Rand = Math.random, ms = 700, maxNodes = Infinity): Action | null {
  const acts = actions(s);
  if (!acts.length) return null;
  if (level === "easy") {
    const tos = [...new Set(acts.map((a) => a.to))];
    const to = rand() < 0.6 ? acts.map((a) => ({ a, v: quick(s, a) })).sort((x, y) => y.v - x.v)[0].a.to : tos[Math.floor(rand() * tos.length)];
    const m = stepMove(s, to)!;
    if (m.phase === "move") return { to, block: -1 };
    // half the time a square next to the other piece, else anywhere
    const near = movesFor(m, other(s.turn));
    const all = blocksFor(m);
    const pool = near.length && rand() < 0.5 ? near : all;
    return { to, block: pool[Math.floor(rand() * pool.length)] };
  }
  const scored = acts.map((a) => ({ a, v: quick(s, a) + rand() * (level === "medium" ? 1.2 : 0.01) })).sort((x, y) => y.v - x.v);
  if (level === "medium") return scored[0].a;
  // Hard: deepen while there's time
  const deadline = Date.now() + ms;
  let best = scored[0].a;
  let used = 0;
  for (let depth = 2; depth <= 8; depth++) {
    const stop: Stop = { hit: false, n: used, max: maxNodes };
    let bestHere: Action | null = null;
    let alpha = -Infinity;
    for (const { a } of scored.slice(0, 40)) {
      const v = -negamax(apply(s, a), depth - 1, -Infinity, -alpha, deadline, stop);
      if (stop.hit) break;
      if (v > alpha) {
        alpha = v;
        bestHere = a;
      }
    }
    used = stop.n;
    if (stop.hit) break;
    if (bestHere) best = bestHere;
    if (alpha > 9000) break; // a forced win found
  }
  return best;
}

export type Lesson = { to: number; block: number; mine: number; theirs: number; win: boolean };
/** Teach me: Hard's turn (or, after the move, the best square to block) and what it leaves both sides. */
export function teach(s: State): Lesson | null {
  if (s.winner !== null) return null;
  const me = s.turn;
  if (s.phase === "block") {
    const st = botStep(s, "hard");
    if (!st || !("b" in st)) return null;
    const t = stepBlock(s, st.b)!;
    return { to: -1, block: st.b, mine: movesFor(t, me).length, theirs: movesFor(t, other(me)).length, win: t.winner === me };
  }
  const a = botAction(s, "hard", Math.random, 500);
  if (!a) return null;
  const t = apply(s, a);
  return { to: a.to, block: a.block, mine: movesFor(t, me).length, theirs: movesFor(t, other(me)).length, win: t.winner === me };
}

/** A square's name for screen readers: columns a–g, rows 1–7 from the bottom. */
export const squareName = (i: number) => `${String.fromCharCode(97 + (i % N))}${N - Math.floor(i / N)}`;

/** One step of Hops' turn (the table plays turns step by step): where to go, or what to block now. */
export function botStep(s: State, level: Level, rand: Rand = Math.random, maxNodes = Infinity): { to: number } | { b: number } | null {
  if (s.winner !== null) return null;
  if (s.phase === "move") {
    const a = botAction(s, level, rand, 300, maxNodes);
    return a ? { to: a.to } : null;
  }
  const foe = other(s.turn);
  let best = -1;
  let bv = -Infinity;
  for (const b of blockCands(s, foe)) {
    const t = stepBlock(s, b)!;
    const v = evaluate(t, s.turn) + rand() * (level === "easy" ? 6 : 0.2);
    if (v > bv) {
      bv = v;
      best = b;
    }
  }
  return best >= 0 ? { b: best } : null;
}
