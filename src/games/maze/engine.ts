/**
 * Maze (미로찾기) rules, shared by the browser and the table server (tables/src/plugins/maze.ts). Pure TypeScript.
 *
 * A maze is COLS × ROWS cells (row-major, the size held upright), carved from a seed by a depth-first walk, so it has
 * exactly one way between any two cells and the Daily and an online Challenge give everyone the same maze. You start in
 * the top-left cell and leave by the moon gate in the bottom-right one. `open[i]` holds the sides of cell i you can walk
 * through (N 1, E 2, S 4, W 8). Wide screens show the maze turned (columns across become rows), which changes the
 * drawing only. A walk is stored as a string of N E S W letters, one per step.
 */

export const N = 1;
export const E = 2;
export const S = 4;
export const W = 8;
export type Dir = typeof N | typeof E | typeof S | typeof W;
export const DIRS: Dir[] = [N, E, S, W];
export const LETTER: Record<Dir, string> = { 1: "N", 2: "E", 4: "S", 8: "W" };
export const OF_LETTER: Record<string, Dir> = { N, E, S, W };

export type Size = "easy" | "medium" | "hard";
/** Easy 10 × 14, Normal 16 × 22, Hard 24 × 34 in the dark (only the lantern's circle is lit). */
export const SIZES: Record<Size, { cols: number; rows: number; flies: number; dark: boolean }> = {
  easy: { cols: 10, rows: 14, flies: 3, dark: false },
  medium: { cols: 16, rows: 22, flies: 5, dark: false },
  hard: { cols: 24, rows: 34, flies: 5, dark: true },
};
/** The Daily and the online Challenge use the Normal size. */
export const SHARED_SIZE: Size = "medium";

export type Maze = {
  cols: number;
  rows: number;
  open: number[];
  /** Steps from each cell to the exit (the walk along the only way there). */
  dist: number[];
  /** Firefly cells: dead ends off the way out. */
  flies: number[];
  exit: number;
};

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The cell one step from `i` in direction `d`, or -1 off the edge. */
export function step(cols: number, rows: number, i: number, d: Dir): number {
  const x = i % cols;
  const y = (i - x) / cols;
  if (d === N) return y > 0 ? i - cols : -1;
  if (d === S) return y < rows - 1 ? i + cols : -1;
  if (d === E) return x < cols - 1 ? i + 1 : -1;
  return x > 0 ? i - 1 : -1;
}
export const back = (d: Dir): Dir => (d === N ? S : d === S ? N : d === E ? W : E);

export function makeMaze(seed: number, size: Size, dims?: { cols: number; rows: number; flies: number }): Maze {
  const { cols, rows, flies: nFlies } = dims ?? SIZES[size];
  const n = cols * rows;
  const rand = mulberry32(seed);
  const open = new Array<number>(n).fill(0);
  const seen = new Uint8Array(n);
  const stack = [0];
  seen[0] = 1;
  while (stack.length) {
    const c = stack[stack.length - 1];
    const next: Dir[] = [];
    for (const d of DIRS) {
      const k = step(cols, rows, c, d);
      if (k >= 0 && !seen[k]) next.push(d);
    }
    if (!next.length) {
      stack.pop();
      continue;
    }
    const d = next[Math.floor(rand() * next.length)];
    const k = step(cols, rows, c, d);
    open[c] |= d;
    open[k] |= back(d);
    seen[k] = 1;
    stack.push(k);
  }
  const exit = n - 1;
  const dist = distances(cols, rows, open, exit);
  // the way out, then fireflies in dead ends at least 3 steps off it (a detour worth a star, never on the way)
  const onWay = new Uint8Array(n);
  for (let c = 0; c !== exit; ) {
    onWay[c] = 1;
    c = nextOnWay({ cols, rows, open, dist } as Maze, c);
  }
  onWay[exit] = 1;
  const off = distances(cols, rows, open, -1, onWay);
  const ends: number[] = [];
  for (let i = 0; i < n; i++) if (i !== 0 && i !== exit && degree(open[i]) === 1 && off[i] >= 3) ends.push(i);
  // spread them out: take dead ends in a shuffled order, skipping any too close (in a straight line) to one already taken
  for (let i = ends.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ends[i], ends[j]] = [ends[j], ends[i]];
  }
  const flies: number[] = [];
  const gap = Math.max(3, Math.floor(Math.min(cols, rows) / 3));
  for (const e of ends) {
    if (flies.length >= nFlies) break;
    const ex = e % cols;
    const ey = (e - ex) / cols;
    if (flies.every((f) => Math.abs((f % cols) - ex) + Math.abs(Math.floor(f / cols) - ey) >= gap)) flies.push(e);
  }
  for (const e of ends) if (flies.length < nFlies && !flies.includes(e)) flies.push(e);
  return { cols, rows, open, dist, flies, exit };
}

export const degree = (o: number) => (o & 1) + ((o >> 1) & 1) + ((o >> 2) & 1) + ((o >> 3) & 1);

/** Steps from `from` (or, with `sources`, from the nearest marked cell) to every cell. */
function distances(cols: number, rows: number, open: number[], from: number, sources?: Uint8Array): number[] {
  const n = cols * rows;
  const d = new Array<number>(n).fill(-1);
  const q: number[] = [];
  if (sources) {
    for (let i = 0; i < n; i++) if (sources[i]) (d[i] = 0), q.push(i);
  } else {
    d[from] = 0;
    q.push(from);
  }
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    for (const dir of DIRS) {
      if (!(open[c] & dir)) continue;
      const k = step(cols, rows, c, dir);
      if (d[k] < 0) {
        d[k] = d[c] + 1;
        q.push(k);
      }
    }
  }
  return d;
}

/** The next cell on the way out from `c`. */
export function nextOnWay(m: Maze, c: number): number {
  for (const d of DIRS) {
    if (!(m.open[c] & d)) continue;
    const k = step(m.cols, m.rows, c, d);
    if (m.dist[k] === m.dist[c] - 1) return k;
  }
  return c;
}

/** The next `n` cells on the way out from `c` (Teach me). */
export function wayFrom(m: Maze, c: number, n: number): number[] {
  const out: number[] = [];
  let at = c;
  while (out.length < n && at !== m.exit) {
    at = nextOnWay(m, at);
    out.push(at);
  }
  return out;
}

/** The cells from `a` to `b` (without `a`), or null if `b` is more than `limit` steps away (dragging never jumps far). */
export function route(m: Maze, a: number, b: number, limit = Infinity): number[] | null {
  if (a === b) return [];
  const prev = new Map<number, number>([[a, -1]]);
  let frontier = [a];
  for (let depth = 0; depth < limit && frontier.length; depth++) {
    const next: number[] = [];
    for (const c of frontier)
      for (const d of DIRS) {
        if (!(m.open[c] & d)) continue;
        const k = step(m.cols, m.rows, c, d);
        if (prev.has(k)) continue;
        prev.set(k, c);
        if (k === b) {
          const out = [k];
          for (let p = c; p !== a; p = prev.get(p)!) out.unshift(p);
          return out;
        }
        next.push(k);
      }
    frontier = next;
  }
  return null;
}

/** The letter for the step from cell `a` to the next cell `b`. */
export function letterOf(m: Maze, a: number, b: number): string {
  for (const d of DIRS) if (step(m.cols, m.rows, a, d) === b) return LETTER[d];
  return "";
}

/** How far along the way out a cell is, 0–100 (the Challenge's progress bar). */
export const progress = (m: Maze, c: number) => Math.round(100 * (1 - m.dist[c] / Math.max(1, m.dist[0])));

/**
 * Walk the letters from the start. Returns the cell reached, or -1 if a step goes through a hedge (a forged or broken
 * walk: the table refuses it).
 */
export function walk(m: Maze, moves: string, from = 0): number {
  let c = from;
  for (let i = 0; i < moves.length; i++) {
    const d = OF_LETTER[moves[i]];
    if (!d || !(m.open[c] & d)) return -1;
    c = step(m.cols, m.rows, c, d);
  }
  return c;
}

/** Stars: 1 for getting out, 2 with at least half the fireflies, 3 with all of them. */
export function starsOf(m: Maze, got: number): 1 | 2 | 3 {
  if (got >= m.flies.length) return 3;
  if (got >= Math.ceil(m.flies.length / 2)) return 2;
  return 1;
}

/** Points for XP: bigger mazes and fireflies count more (the boards rank by time). */
export function pointsOf(size: Size, got: number, secs: number): number {
  const base = size === "easy" ? 120 : size === "medium" ? 260 : 520;
  return Math.max(60, base + got * 40 - Math.min(base / 2, Math.floor(secs)));
}

/** A walk can't be faster than this many steps a second (the table's check: fingers and held keys are slower). */
export const MAX_STEPS_PER_S = 24;
