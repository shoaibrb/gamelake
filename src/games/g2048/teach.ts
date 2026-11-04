/**
 * "Teach me" for 2048: Hops picks the next swipe with a short look ahead (every swipe, then every spot
 * the new tile could appear in, then the best reply) and names the corner principle behind it.
 */
import { move, type Dir, type State, type Tile } from "./engine";

export const DIRS: Dir[] = ["left", "down", "right", "up"];

export type Lesson2048 = {
  dir: Dir;
  kind:
    | "start" // tiny tiles: choose a corner
    | "forced" // only one swipe moves anything
    | "intoCorner" // this swipe puts the biggest tile into its corner
    | "avoid" // a tempting swipe would pull the big tile out of the corner
    | "chain" // the edge row reads big → small; this merge feeds it
    | "mergeCorner" // a merge on the corner's edge, towards the big tile
    | "fillRow" // fills the corner row so the big tile can't slide out
    | "space" // the board is crowded: free up room
    | "safe"; // keeps the big tile tucked in
  /** The biggest tile. */
  v: number;
  /** The swipe to avoid (kind "avoid"). */
  avoid?: Dir;
  /** Tiles along the edge from the corner, biggest first (kind "chain"). */
  chain?: number[];
  /** Value made by the merge (kind "mergeCorner"). */
  made?: number;
  /** Empty squares after the swipe (kind "space"). */
  free?: number;
  /** Cells to point at: the big tile's corner, and the row it guards. */
  focus: [number, number][];
};

type G = number[][];

const toGrid = (s: State): G => {
  const g: G = Array.from({ length: s.n }, () => Array(s.n).fill(0));
  for (const t of s.tiles) if (!(t as Tile & { gone?: boolean }).gone) g[t.r][t.c] = t.v;
  return g;
};

/** Slide a plain grid; returns null if nothing moves. */
function slide(g: G, dir: Dir): { g: G; gained: number; merged: [number, number][] } | null {
  const n = g.length;
  const out: G = Array.from({ length: n }, () => Array(n).fill(0));
  let moved = false;
  let gained = 0;
  const merged: [number, number][] = [];
  for (let line = 0; line < n; line++) {
    const cells: [number, number][] = [];
    for (let k = 0; k < n; k++) {
      if (dir === "left") cells.push([line, k]);
      if (dir === "right") cells.push([line, n - 1 - k]);
      if (dir === "up") cells.push([k, line]);
      if (dir === "down") cells.push([n - 1 - k, line]);
    }
    const items = cells.map(([r, c]) => g[r][c]);
    const vals = items.filter((v) => v);
    let pos = 0;
    for (let i = 0; i < vals.length; i++) {
      const [r, c] = cells[pos];
      if (vals[i + 1] === vals[i]) {
        out[r][c] = vals[i] * 2;
        gained += vals[i] * 2;
        merged.push([r, c]);
        i++;
      } else out[r][c] = vals[i];
      pos++;
    }
    for (let k = 0; k < n; k++) if (out[cells[k][0]][cells[k][1]] !== items[k]) moved = true;
  }
  return moved ? { g: out, gained, merged } : null;
}

const corners = (n: number): [number, number][] => [
  [n - 1, 0],
  [n - 1, n - 1],
  [0, 0],
  [0, n - 1],
];
const isCorner = (n: number, r: number, c: number) => (r === 0 || r === n - 1) && (c === 0 || c === n - 1);
const maxOf = (g: G) => Math.max(...g.map((row) => Math.max(...row)));
const empties = (g: G) => g.reduce((a, row) => a + row.filter((v) => !v).length, 0);

/** Where the biggest tile is (a cornered one if there are several). */
function bigAt(g: G): [number, number] {
  const n = g.length;
  const m = maxOf(g);
  let at: [number, number] = [0, 0];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (g[r][c] === m) {
        if (isCorner(n, r, c)) return [r, c];
        at = [r, c];
      }
  return at;
}

/** The corner Hops builds in: the big tile's own corner, else the nearest one (bottom-left first). */
function homeCorner(g: G): [number, number] {
  const n = g.length;
  const [r, c] = bigAt(g);
  if (isCorner(n, r, c)) return [r, c];
  let best = corners(n)[0];
  let bd = Infinity;
  for (const k of corners(n)) {
    const d = Math.abs(k[0] - r) + Math.abs(k[1] - c);
    if (d < bd) {
      bd = d;
      best = k;
    }
  }
  return best;
}

/** Snake-shaped weights from a corner: the corner heaviest, then along its edge, then back the next row. */
function weights(n: number, corner: [number, number], rowFirst: boolean): G {
  const w: G = Array.from({ length: n }, () => Array(n).fill(0));
  let k = 0;
  for (let a = 0; a < n; a++) {
    for (let b0 = 0; b0 < n; b0++) {
      const b = a % 2 ? n - 1 - b0 : b0;
      const r = rowFirst ? (corner[0] ? n - 1 - a : a) : corner[0] ? n - 1 - b : b;
      const c = rowFirst ? (corner[1] ? n - 1 - b : b) : corner[1] ? n - 1 - a : a;
      w[r][c] = Math.pow(0.5, k++);
    }
  }
  return w;
}

function evaluate(g: G, corner: [number, number]): number {
  const n = g.length;
  let best = -Infinity;
  for (const rowFirst of [true, false]) {
    const w = weights(n, corner, rowFirst);
    let v = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) v += g[r][c] * w[r][c];
    best = Math.max(best, v);
  }
  const m = maxOf(g);
  // room to breathe matters more as the tiles grow
  return best + empties(g) * m * 0.06 - (g[corner[0]][corner[1]] === m ? 0 : m * 0.5);
}

function bestReply(g: G, corner: [number, number]): number {
  let best = -Infinity;
  for (const d of DIRS) {
    const r = slide(g, d);
    if (r) best = Math.max(best, evaluate(r.g, corner));
  }
  // no swipe at all = game over
  return best === -Infinity ? -1e9 : best;
}

/** Expected value of a board just after a swipe: average over where the new 2 (or 4) lands. */
function chance(g: G, corner: [number, number]): number {
  const n = g.length;
  const free: [number, number][] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!g[r][c]) free.push([r, c]);
  if (!free.length) return bestReply(g, corner);
  let sum = 0;
  for (const [r, c] of free) {
    for (const [v, p] of [
      [2, 0.9],
      [4, 0.1],
    ] as const) {
      g[r][c] = v;
      sum += p * bestReply(g, corner);
      g[r][c] = 0;
    }
  }
  return sum / free.length;
}

/** The swipe Hops suggests for this board, and why. Null when no swipe moves anything. */
export function teach(s: State): Lesson2048 | null {
  const g = toGrid(s);
  const n = s.n;
  const corner = homeCorner(g);
  const options = DIRS.map((d) => ({ d, r: slide(g, d) })).filter((o) => o.r) as {
    d: Dir;
    r: NonNullable<ReturnType<typeof slide>>;
  }[];
  if (!options.length) return null;
  // the engine agrees on which swipes move (it is the source of truth)
  const legal = options.filter((o) => move(s, o.d).moved);
  if (!legal.length) return null;
  let pick = legal[0];
  let pv = -Infinity;
  for (const o of legal) {
    const v = chance(o.r.g.map((row) => [...row]), corner);
    if (v > pv) {
      pv = v;
      pick = o;
    }
  }
  const after = pick.r.g;
  const m = maxOf(g);
  const [br, bc] = bigAt(g);
  const cornered = isCorner(n, br, bc);
  const ma = maxOf(after);
  const holds = (x: G) => x[corner[0]][corner[1]] === maxOf(x);
  // the edge line through the corner Hops guards: the fuller of its row and its column
  const rowCells = Array.from({ length: n }, (_, k) => [corner[0], corner[1] ? n - 1 - k : k] as [number, number]);
  const colCells = Array.from({ length: n }, (_, k) => [corner[0] ? n - 1 - k : k, corner[1]] as [number, number]);
  const fill = (x: G, cells: [number, number][]) => cells.reduce((a, [r, c]) => a + (x[r][c] ? x[r][c] : 0), 0);
  const edge = fill(after, rowCells) >= fill(after, colCells) ? rowCells : colCells;
  const focus: [number, number][] = [corner];
  const base = { dir: pick.d, v: Math.max(m, ma), focus };

  if (legal.length === 1) return { ...base, kind: "forced", focus: [bigAt(after)] };
  if (m <= 4) return { ...base, kind: "start" };
  if (!cornered && holds(after)) return { ...base, kind: "intoCorner" };

  if (pick.r.gained > 0 && holds(after)) {
    const onEdge = pick.r.merged.find(([r, c]) => edge.some(([er, ec]) => er === r && ec === c));
    if (onEdge) {
      // read the edge from the corner while it keeps getting smaller
      const run: number[] = [];
      for (const [r, c] of edge) {
        const v = after[r][c];
        if (!v || (run.length && v > run[run.length - 1])) break;
        run.push(v);
      }
      if (run.length >= 3 && new Set(run).size >= 3) return { ...base, kind: "chain", chain: run, focus: edge.slice(0, run.length) };
      return { ...base, kind: "mergeCorner", made: after[onEdge[0]][onEdge[1]], focus: [corner, onEdge] };
    }
  }
  // a swipe that would pull the big tile out of its corner, and looks tempting (it merges as much)
  if (cornered && holds(after)) {
    const lure = legal.find((o) => o.d !== pick.d && !holds(o.r.g) && o.r.gained > 0 && o.r.gained > pick.r.gained);
    if (lure) return { ...base, kind: "avoid", avoid: lure.d };
  }

  const full = (x: G) => edge.every(([r, c]) => x[r][c]);
  if (holds(after) && !full(g) && full(after)) return { ...base, kind: "fillRow", focus: edge };
  if (empties(g) <= 3 && pick.r.gained > 0) return { ...base, kind: "space", free: empties(after) };
  return { ...base, kind: "safe" };
}
