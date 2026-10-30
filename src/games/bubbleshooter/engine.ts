/**
 * Bubble Shooter engine: a hex-packed field in "bubble units" (one bubble
 * radius = 1). Pure functions, shared by the game and the tuning simulation.
 *
 * Row r holds COLS bubbles when even and COLS - 1 when odd (odd rows are
 * shifted right by one radius). The whole grid hangs from a ceiling that
 * moves down one row every few shots.
 */

export type Mode = "easy" | "medium" | "hard" | "daily";
export type Cell = { r: number; c: number };
export type Grid = number[][]; // colour index, -1 = empty
export type Pt = { x: number; y: number };

export const COLS = 9;
export const W = COLS * 2; // field width in units
export const ROW_H = Math.sqrt(3);
/** Bubbles must stay above this many rows (counting the dropped ceiling). */
export const DEAD = 11;
export const ROWS = DEAD + 2;
export const H = 23; // field height in units
export const LAUNCH: Pt = { x: W / 2, y: H - 2.2 };
/** The line bubbles must not cross: bottom edge of row DEAD - 1. */
export const DEAD_Y = 1 + (DEAD - 1) * ROW_H + 1;
/** Bubbles slip through gaps a little narrower than they are, which feels fair. */
const HIT = 1.62;
const MAX_ANGLE = (80 * Math.PI) / 180;

export type Config = {
  colours: number;
  rows: number;
  /** Shots between ceiling drops. */
  drop: number;
  /** Aim line length in units (Infinity = until it hits). */
  aim: number;
  /** Chance a starting bubble copies a neighbour's colour (higher = bigger clumps = easier). */
  clump: number;
  mult: number;
};

export const CONFIG: Record<Mode, Config> = {
  easy: { colours: 4, rows: 6, drop: 10, aim: Infinity, clump: 0.45, mult: 1 },
  medium: { colours: 5, rows: 7, drop: 7, aim: 26, clump: 0.3, mult: 2 },
  hard: { colours: 6, rows: 8, drop: 6, aim: 13, clump: 0.2, mult: 3 },
  daily: { colours: 5, rows: 7, drop: 7, aim: 26, clump: 0.3, mult: 2 },
};

export type State = {
  mode: Mode;
  grid: Grid;
  drops: number;
  shots: number;
  /** Shots left before the ceiling drops. */
  untilDrop: number;
  cur: number;
  next: number;
  score: number;
  start: number; // bubbles at the start, for stars
  over: "won" | "lost" | null;
  seed: number;
};

/* ---------------- random ---------------- */

/** Advance the state's seed and return a number in [0, 1). */
function roll(s: State): number {
  s.seed = (s.seed + 0x6d2b79f5) >>> 0;
  let t = s.seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* ---------------- geometry ---------------- */

export const width = (r: number) => (r % 2 ? COLS - 1 : COLS);

export function centre(r: number, c: number, drops: number): Pt {
  return { x: 1 + 2 * c + (r % 2 ? 1 : 0), y: 1 + (r + drops) * ROW_H };
}

export function neighbours(r: number, c: number): Cell[] {
  const odd = r % 2 === 1;
  const d = odd
    ? [
        [0, -1],
        [0, 1],
        [-1, 0],
        [-1, 1],
        [1, 0],
        [1, 1],
      ]
    : [
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 0],
        [1, -1],
        [1, 0],
      ];
  const out: Cell[] = [];
  for (const [dr, dc] of d) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < width(nr))
      out.push({ r: nr, c: nc });
  }
  return out;
}

export function emptyGrid(): Grid {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(-1));
}

export function count(g: Grid): number {
  let n = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < width(r); c++) if (g[r][c] >= 0) n++;
  return n;
}

export function coloursOnBoard(g: Grid): number[] {
  const set = new Set<number>();
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < width(r); c++) if (g[r][c] >= 0) set.add(g[r][c]);
  return [...set].sort((a, b) => a - b);
}

/* ---------------- level ---------------- */

export function newGame(mode: Mode, seed: number): State {
  const cfg = CONFIG[mode];
  const g = emptyGrid();
  const s: State = {
    mode,
    grid: g,
    drops: 0,
    shots: 0,
    untilDrop: cfg.drop,
    cur: 0,
    next: 0,
    score: 0,
    start: 0,
    over: null,
    seed: seed >>> 0 || 1,
  };
  // clumpy colours: each bubble often copies a neighbour above or to the left,
  // so there are pairs and triples to aim for from the first shot
  for (let r = 0; r < cfg.rows; r++) {
    for (let c = 0; c < width(r); c++) {
      const near = neighbours(r, c)
        .filter((n) => n.r < r || (n.r === r && n.c < c))
        .map((n) => g[n.r][n.c]);
      if (r === 0) {
        // the top row is a mix (no pairs side by side), so it takes real work to cut it loose
        let v = Math.floor(roll(s) * cfg.colours);
        if (c > 0 && v === g[0][c - 1])
          v = (v + 1 + Math.floor(roll(s) * (cfg.colours - 1))) % cfg.colours;
        g[r][c] = v;
      } else
        g[r][c] =
          near.length && roll(s) < cfg.clump
            ? near[Math.floor(roll(s) * near.length)]
            : Math.floor(roll(s) * cfg.colours);
    }
  }
  // every colour appears at least three times so it can always be cleared
  for (let k = 0; k < cfg.colours; k++) {
    let have = 0;
    for (const row of g) for (const v of row) if (v === k) have++;
    for (let tries = 0; have < 3 && tries < 2000; tries++) {
      const r = Math.floor(roll(s) * cfg.rows);
      const c = Math.floor(roll(s) * width(r));
      const v = g[r][c];
      let vc = 0;
      for (const row of g) for (const x of row) if (x === v) vc++;
      if (v !== k && vc > 3) {
        g[r][c] = k;
        have++;
      }
    }
  }
  s.start = count(g);
  s.cur = pickColour(s);
  s.next = pickColour(s);
  return s;
}

/** Shot colours only come from colours still on the board. */
export function pickColour(s: State): number {
  const cols = coloursOnBoard(s.grid);
  if (!cols.length) return 0;
  return cols[Math.floor(roll(s) * cols.length)];
}

/* ---------------- aiming ---------------- */

/** Clamp an aim angle (0 = straight up, negative = left). */
export const clampAngle = (a: number) =>
  Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));

export function angleTo(p: Pt): number {
  return clampAngle(Math.atan2(p.x - LAUNCH.x, LAUNCH.y - p.y));
}

export type Trace = { path: Pt[]; cell: Cell | null; end: Pt };

/** Follow a shot from the launcher, bouncing off the side walls, until it touches a bubble or the ceiling. */
export function trace(g: Grid, drops: number, angle: number): Trace {
  let x = LAUNCH.x;
  let y = LAUNCH.y;
  let dx = Math.sin(angle);
  const dy = -Math.cos(angle);
  const path: Pt[] = [{ x, y }];
  const top = 1 + drops * ROW_H;
  const step = 0.2;
  for (let i = 0; i < 4000; i++) {
    x += dx * step;
    y += dy * step;
    if (x < 1) {
      x = 2 - x;
      dx = -dx;
      path.push({ x: 1, y });
    } else if (x > W - 1) {
      x = 2 * (W - 1) - x;
      dx = -dx;
      path.push({ x: W - 1, y });
    }
    let hit = y <= top;
    if (!hit) {
      const rr = Math.round((y - 1) / ROW_H) - drops;
      for (
        let r = Math.max(0, rr - 1);
        r <= Math.min(ROWS - 1, rr + 1) && !hit;
        r++
      ) {
        for (let c = 0; c < width(r); c++) {
          if (g[r][c] < 0) continue;
          const p = centre(r, c, drops);
          if ((p.x - x) ** 2 + (p.y - y) ** 2 < HIT * HIT) {
            hit = true;
            break;
          }
        }
      }
    }
    if (hit) {
      const end = { x, y: Math.max(y, top) };
      path.push(end);
      return { path, cell: snap(g, drops, end), end };
    }
  }
  return { path, cell: null, end: { x, y } };
}

/** The free cell nearest to where a shot stopped (attached to the ceiling or another bubble). */
export function snap(g: Grid, drops: number, p: Pt, wide = false): Cell | null {
  const rr = Math.round((p.y - 1) / ROW_H) - drops;
  let best: Cell | null = null;
  let bd = Infinity;
  for (
    let r = wide ? 0 : Math.max(0, rr - 1);
    r <= (wide ? ROWS - 1 : Math.min(ROWS - 1, rr + 1));
    r++
  ) {
    for (let c = 0; c < width(r); c++) {
      if (g[r][c] >= 0) continue;
      if (r > 0 && !neighbours(r, c).some((n) => g[n.r][n.c] >= 0)) continue;
      const q = centre(r, c, drops);
      const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (d < bd) {
        bd = d;
        best = { r, c };
      }
    }
  }
  return best ?? (wide ? null : snap(g, drops, p, true));
}

/** Points along the aim line, spaced for dots, cut after one wall bounce or at the mode's length. */
export function aimDots(t: Trace, maxLen: number, gap = 1.15): Pt[] {
  const dots: Pt[] = [];
  let left = maxLen;
  let carry = gap * 0.6;
  // path[0] = launcher; bounce points sit between; last = end
  const lastSeg = Math.min(t.path.length - 1, 2); // launcher→bounce→next: one bounce shown
  for (let i = 0; i < lastSeg && left > 0; i++) {
    const a = t.path[i];
    const b = t.path[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    let d = carry;
    while (d <= len && left > 0) {
      const k = d / len;
      dots.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      d += gap;
      left -= gap;
    }
    carry = d - len;
  }
  return dots;
}

/* ---------------- resolving a shot ---------------- */

export type Result = {
  cell: Cell;
  popped: (Cell & { v: number })[];
  dropped: (Cell & { v: number })[];
  gained: number;
  ceiling: boolean;
};

function connected(g: Grid, from: Cell, same: boolean): Cell[] {
  const v = g[from.r][from.c];
  const seen = new Set<string>([`${from.r},${from.c}`]);
  const q = [from];
  const out: Cell[] = [];
  while (q.length) {
    const cur = q.pop()!;
    out.push(cur);
    for (const n of neighbours(cur.r, cur.c)) {
      const k = `${n.r},${n.c}`;
      if (seen.has(k)) continue;
      const nv = g[n.r][n.c];
      if (nv < 0 || (same && nv !== v)) continue;
      seen.add(k);
      q.push(n);
    }
  }
  return out;
}

/** Bubbles no longer hanging from the ceiling. */
export function floating(g: Grid): Cell[] {
  const held = new Set<string>();
  for (let c = 0; c < width(0); c++)
    if (g[0][c] >= 0 && !held.has(`0,${c}`))
      for (const n of connected(g, { r: 0, c }, false))
        held.add(`${n.r},${n.c}`);
  const out: Cell[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < width(r); c++)
      if (g[r][c] >= 0 && !held.has(`${r},${c}`)) out.push({ r, c });
  return out;
}

/** Place the current bubble, pop, drop, count the shot and load the next bubbles. Mutates and returns s. */
export function shoot(s: State, cell: Cell): Result {
  const cfg = CONFIG[s.mode];
  const g = s.grid;
  g[cell.r][cell.c] = s.cur;
  let popped: Result["popped"] = [];
  let dropped: Result["dropped"] = [];
  const group = connected(g, cell, true);
  if (group.length >= 3) {
    popped = group.map((p) => ({ ...p, v: g[p.r][p.c] }));
    for (const p of group) g[p.r][p.c] = -1;
    dropped = floating(g).map((p) => ({ ...p, v: g[p.r][p.c] }));
    for (const p of dropped) g[p.r][p.c] = -1;
  }
  let gained =
    popped.length * 10 +
    dropped.length * 20 +
    (dropped.length >= 6 ? dropped.length * 10 : 0);
  s.shots++;
  s.untilDrop--;
  let ceiling = false;
  if (s.untilDrop <= 0 && count(g) > 0) {
    s.drops++;
    s.untilDrop = cfg.drop;
    ceiling = true;
  }
  const left = count(g);
  if (left === 0) {
    s.over = "won";
    gained += 500;
  } else if (lowestRow(g) + s.drops >= DEAD) s.over = "lost";
  s.score += gained * cfg.mult;
  // load: next becomes current; any colour that vanished is re-rolled
  const cols = coloursOnBoard(g);
  s.cur = cols.includes(s.next) || !cols.length ? s.next : pickColour(s);
  s.next = pickColour(s);
  return { cell, popped, dropped, gained: gained * cfg.mult, ceiling };
}

export function lowestRow(g: Grid): number {
  for (let r = ROWS - 1; r >= 0; r--)
    for (let c = 0; c < width(r); c++) if (g[r][c] >= 0) return r;
  return -1;
}

export function swap(s: State) {
  const t = s.cur;
  s.cur = s.next;
  s.next = t;
}

/** Stars for a win: fewer shots per starting bubble = more stars. */
export function stars(s: State): number {
  if (s.over !== "won") return 0;
  const ratio = s.shots / s.start;
  return ratio <= 0.3 ? 3 : ratio <= 0.5 ? 2 : 1;
}
