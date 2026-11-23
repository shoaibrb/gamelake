/**
 * Color by Number: the pictures, the daily walk, painting and Hops' brushwork. Shared by the page and the table
 * (tables/src/plugins/colorbynumber.ts). Pictures are drawn for GameLake as vector scenes and cut into colour grids by
 * a build script kept outside the repo (pics.json: per picture its palette of [hex, colour-name key] and, per size, the palette
 * entries it uses and the grid as one character per cell). Nothing here reads how someone plays: every picture is the
 * same for everyone.
 */

export type Diff = "easy" | "medium" | "hard";
export const DIFFS: Diff[] = ["easy", "medium", "hard"];
export const SIZE: Record<Diff, number> = { easy: 20, medium: 32, hard: 48 };

/** The pictures in pics.json, in their order there (the table and the dailies go by these ids). */
export const PIC_IDS = [
  "balloon", "lighthouse", "sailboat", "cupcake", "fox", "rocket", "teapot", "tulips", "snowman", "whale", "mountain", "icecream",
  "owl", "butterfly", "cactus", "strawberry", "cottage", "kite", "penguin", "watermelon", "castle", "sunflower", "cat", "mushroom", "bee",
] as const;
export type PicId = (typeof PIC_IDS)[number];

export type PicFile = { id: string; pal: [string, string][]; g: Record<string, { p: number[]; g: string }> }[];

export type Board = {
  id: string;
  n: number;
  /** Per cell, its number - 1 (0-based index into `colors`). */
  cells: Uint8Array;
  colors: string[];
  /** Colour-name keys (strings.ts `colors`). */
  names: string[];
  /** Cells of each number. */
  counts: number[];
};

const DIGITS = "0123456789abcdefghij";

export function boardOf(file: PicFile, id: string, d: Diff): Board | null {
  const pic = file.find((p) => p.id === id);
  const n = SIZE[d];
  const g = pic?.g[String(n)];
  if (!pic || !g) return null;
  const cells = new Uint8Array(n * n);
  const counts = new Array<number>(g.p.length).fill(0);
  for (let i = 0; i < n * n; i++) {
    const v = DIGITS.indexOf(g.g[i]);
    cells[i] = v;
    counts[v]++;
  }
  return { id, n, cells, colors: g.p.map((k) => pic.pal[k][0]), names: g.p.map((k) => pic.pal[k][1]), counts };
}

/* ---------- the daily picture: a shuffled walk per lap, so nothing repeats until every picture has had its day ---------- */
export const DAILY_FROM = "2026-11-24";

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffled<T>(list: readonly T[], seed: number): T[] {
  const r = seeded(seed);
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function dailyPic(day: string): PicId {
  const [y, m, d] = day.split("-").map(Number);
  const [fy, fm, fd] = DAILY_FROM.split("-").map(Number);
  const i = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - Date.UTC(fy, fm - 1, fd)) / 86400000));
  const lap = Math.floor(i / PIC_IDS.length);
  return shuffled(PIC_IDS, hash(`cbn-lap-${lap}`))[i % PIC_IDS.length];
}
export const DAILY_DIFF: Diff = "medium";

/* ---------- painted cells: one bit a cell, saved as 6 bits a character ---------- */
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

export function packBits(bits: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bits.length; i += 6) {
    let v = 0;
    for (let k = 0; k < 6; k++) if (bits[i + k]) v |= 1 << k;
    s += B64[v];
  }
  return s;
}

export function unpackBits(s: string, len: number): Uint8Array {
  const out = new Uint8Array(len);
  for (let c = 0; c < s.length; c++) {
    const v = B64.indexOf(s[c]);
    if (v < 0) continue;
    for (let k = 0; k < 6; k++) if (v & (1 << k) && c * 6 + k < len) out[c * 6 + k] = 1;
  }
  return out;
}

/* ---------- hints and Hops ---------- */

/** The unpainted cell of number k nearest to (x, y) in cells; any number when k has none left. -1 when the picture is done. */
export function nearestOpen(b: Board, painted: Uint8Array, k: number, x: number, y: number): number {
  let best = -1;
  let bestD = Infinity;
  for (const want of [k, -1]) {
    for (let i = 0; i < b.cells.length; i++) {
      if (painted[i] || (want >= 0 && b.cells[i] !== want)) continue;
      const dx = (i % b.n) + 0.5 - x;
      const dy = Math.floor(i / b.n) + 0.5 - y;
      const d = dx * dx + dy * dy;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (best >= 0) return best;
  }
  return -1;
}

/** Hops paints like a person: the nearest open patch of one colour, a few cells at a time along it. */
export function hopsStroke(b: Board, painted: Uint8Array, from: number, max: number): number[] {
  const start = nearestOpen(b, painted, from >= 0 ? b.cells[from] : -1, from >= 0 ? (from % b.n) + 0.5 : b.n / 2, from >= 0 ? Math.floor(from / b.n) + 0.5 : b.n / 2);
  if (start < 0) return [];
  const k = b.cells[start];
  const out: number[] = [];
  const seen = new Set<number>([start]);
  const q = [start];
  while (q.length && out.length < max) {
    const i = q.shift()!;
    out.push(i);
    const x = i % b.n;
    for (const j of [i - b.n, i + b.n, x > 0 ? i - 1 : -1, x < b.n - 1 ? i + 1 : -1]) {
      if (j < 0 || j >= b.cells.length || seen.has(j) || painted[j] || b.cells[j] !== k) continue;
      seen.add(j);
      q.push(j);
    }
  }
  return out;
}

/** Cells on the straight line between two cells (a drag that skipped a few between pointer events). */
export function lineCells(n: number, a: number, b: number): number[] {
  const ax = a % n, ay = Math.floor(a / n), bx = b % n, by = Math.floor(b / n);
  const steps = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
  const out: number[] = [];
  for (let s = 1; s <= steps; s++) {
    const x = Math.round(ax + ((bx - ax) * s) / steps);
    const y = Math.round(ay + ((by - ay) * s) / steps);
    out.push(y * n + x);
  }
  return out;
}

/* ---------- maths pictures (the "math color by number" page): every square shows a sum whose answer is its number ---------- */
export type Sums = "plus" | "minus" | "times";
export const SUMS: Sums[] = ["plus", "minus", "times"];

/** The sum shown on square i of a picture, answer n (1-10). At most 4 characters ("81÷9", "17−8"), so it fits a square. Seeded by the picture, size and square: the same for everyone. */
export function sumLabel(n: number, kind: Sums, seed: number, i: number): string {
  const r = seeded(seed ^ Math.imul(i + 1, 0x9e3779b1))();
  const pick = (lo: number, hi: number, x: number) => lo + Math.floor(x * (hi - lo + 1));
  if (kind === "times") {
    const pairs: [number, number][] = [];
    for (let a = 2; a <= n / 2; a++) if (n % a === 0) pairs.push([a, n / a]);
    if (pairs.length && r < 0.5) {
      const [a, b] = pairs[Math.floor((r / 0.5) * pairs.length)];
      return `${a}×${b}`;
    }
    const b = pick(2, 9, r < 0.5 ? r / 0.5 : (r - 0.5) / 0.5);
    return `${n * b}÷${b}`;
  }
  if (kind === "minus" && r < 0.5) {
    const b = pick(1, 9, r / 0.5);
    return `${n + b}−${b}`;
  }
  const x = kind === "minus" ? (r - 0.5) / 0.5 : r;
  if (n === 1) return x < 0.5 ? "1+0" : "0+1";
  const a = pick(1, n - 1, x);
  return `${a}+${n - a}`;
}

/** Checks a label's arithmetic (the build's self-test and the sims). */
export function sumValue(label: string): number {
  const m = /^(\d+)([+−×÷])(\d+)$/.exec(label);
  if (!m) return NaN;
  const a = Number(m[1]), b = Number(m[3]);
  return m[2] === "+" ? a + b : m[2] === "−" ? a - b : m[2] === "×" ? a * b : a / b;
}
