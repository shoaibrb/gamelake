/**
 * Apple Game (사과게임) rules, shared by the browser and the table server (tables/src/plugins/applegame.ts).
 * Pure TypeScript: no React, no browser APIs.
 *
 * A crate of COLS × ROWS apples, each with a number 1–9, dealt from a seed (so the Daily and an online
 * Challenge give everyone the same crate). Drawing a box over apples whose numbers add up to exactly 10
 * picks them: each apple is a point (a golden one two). A box is stored as four base-36 characters
 * (first column, first row, last column, last row) in the crate's own columns and rows; phones held
 * upright show the crate turned a quarter, which changes the drawing only.
 */

export const COLS = 17;
export const ROWS = 10;
export const CELLS = COLS * ROWS;
/** A Classic round (and an online Challenge). */
export const ROUND_MS = 120_000;
export const TARGET = 10;

export type Box = { c0: number; r0: number; c1: number; r1: number };
/** `v[i]` is the apple in cell i (row-major), 0 once picked; `gold[i]` marks the golden ones (the Daily's). */
export type State = { v: number[]; gold: boolean[]; score: number; picked: number; boxes: number };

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

/**
 * A new crate. The numbers lean a little to the small ones (as in the game players know: more 1–5 than 6–9, so
 * there are plenty of tens to find) and the whole crate adds up to a multiple of 10. `golden` deals 8 golden apples.
 */
export function deal(seed: number, golden = false): State {
  const rand = mulberry32(seed);
  const W = [0, 13, 13, 12, 12, 11, 11, 10, 9, 9];
  const total = W.reduce((a, b) => a + b, 0);
  const v: number[] = [];
  for (let i = 0; i < CELLS; i++) {
    let x = rand() * total;
    let n = 1;
    while (n < 9 && x >= W[n]) x -= W[n++];
    v.push(n);
  }
  // the whole crate adds up to a multiple of 10: nudge the last apples (staying within 1–9)
  let rest = v.reduce((a, b) => a + b, 0) % TARGET;
  for (let i = CELLS - 1; rest > 0 && i >= 0; i--) {
    const take = Math.min(rest, v[i] - 1);
    v[i] -= take;
    rest -= take;
  }
  const gold = new Array<boolean>(CELLS).fill(false);
  if (golden) {
    let n = 0;
    while (n < 8) {
      const i = Math.floor(rand() * CELLS);
      if (!gold[i]) {
        gold[i] = true;
        n++;
      }
    }
  }
  return { v, gold, score: 0, picked: 0, boxes: 0 };
}

export const norm = (b: Box): Box => ({
  c0: Math.max(0, Math.min(b.c0, b.c1)),
  c1: Math.min(COLS - 1, Math.max(b.c0, b.c1)),
  r0: Math.max(0, Math.min(b.r0, b.r1)),
  r1: Math.min(ROWS - 1, Math.max(b.r0, b.r1)),
});

/** What a box holds: the sum of its apples and how many there are. */
export function sumOf(st: State, b: Box): { sum: number; n: number } {
  const { c0, c1, r0, r1 } = norm(b);
  let sum = 0;
  let n = 0;
  for (let r = r0; r <= r1; r++)
    for (let c = c0; c <= c1; c++) {
      const x = st.v[r * COLS + c];
      if (x) {
        sum += x;
        n++;
      }
    }
  return { sum, n };
}

/** Picks a box if it adds up to 10. Returns the points it made (0 = not a ten, nothing changes). */
export function pick(st: State, b0: Box): number {
  const b = norm(b0);
  if (sumOf(st, b).sum !== TARGET) return 0;
  let pts = 0;
  for (let r = b.r0; r <= b.r1; r++)
    for (let c = b.c0; c <= b.c1; c++) {
      const i = r * COLS + c;
      if (!st.v[i]) continue;
      st.v[i] = 0;
      st.picked++;
      pts += st.gold[i] ? 2 : 1;
    }
  st.score += pts;
  st.boxes++;
  return pts;
}

/**
 * The tightest box that makes 10, if there is one (Teach me, and the end of a Relax game). Every box is checked
 * with a summed-area table: 17 × 10 has under 8,500 boxes.
 */
export function findTen(st: State): Box | null {
  const W = COLS + 1;
  const S = new Array<number>(W * (ROWS + 1)).fill(0);
  const N = new Array<number>(W * (ROWS + 1)).fill(0);
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const x = st.v[r * COLS + c];
      const k = (r + 1) * W + c + 1;
      S[k] = x + S[k - 1] + S[k - W] - S[k - W - 1];
      N[k] = (x ? 1 : 0) + N[k - 1] + N[k - W] - N[k - W - 1];
    }
  const box = (a: number[], c0: number, r0: number, c1: number, r1: number) =>
    a[(r1 + 1) * W + c1 + 1] - a[r0 * W + c1 + 1] - a[(r1 + 1) * W + c0] + a[r0 * W + c0];
  let best: Box | null = null;
  let bestArea = Infinity;
  for (let r0 = 0; r0 < ROWS; r0++)
    for (let r1 = r0; r1 < ROWS; r1++)
      for (let c0 = 0; c0 < COLS; c0++)
        for (let c1 = c0; c1 < COLS; c1++) {
          const s = box(S, c0, r0, c1, r1);
          if (s > TARGET) break;
          if (s !== TARGET) continue;
          // the box must hug its apples (no empty edge), so the hint points at exactly what to take
          if (box(N, c0, r0, c0, r1) === 0 || box(N, c1, r0, c1, r1) === 0 || box(N, c0, r0, c1, r0) === 0 || box(N, c0, r1, c1, r1) === 0) continue;
          const area = (c1 - c0 + 1) * (r1 - r0 + 1);
          if (area < bestArea) {
            best = { c0, r0, c1, r1 };
            bestArea = area;
          }
        }
  return best;
}

export const encodeBox = (b: Box) => [b.c0, b.r0, b.c1, b.r1].map((x) => x.toString(36)).join("");
/** A list of boxes as sent to the table (4 characters each); null if anything in it is out of the crate. */
export function decodeBoxes(s: string): Box[] | null {
  if (s.length % 4 || !/^[0-9a-z]*$/.test(s)) return null;
  const out: Box[] = [];
  for (let k = 0; k < s.length; k += 4) {
    const [c0, r0, c1, r1] = [...s.slice(k, k + 4)].map((ch) => parseInt(ch, 36));
    if (c0 >= COLS || c1 >= COLS || r0 >= ROWS || r1 >= ROWS) return null;
    out.push({ c0, r0, c1, r1 });
  }
  return out;
}

/** Replays a list of boxes from the seed; null if one of them wasn't a ten (it would never have been sent). */
export function replay(seed: number, boxes: string, golden = false): State | null {
  const st = deal(seed, golden);
  const list = decodeBoxes(boxes);
  if (!list) return null;
  for (const b of list) if (!pick(st, b)) return null;
  return st;
}

/** Stars for a Classic round: 60, 90 and 120 apples. */
export const starsFor = (score: number) => (score >= 120 ? 3 : score >= 90 ? 2 : score >= 60 ? 1 : 0);
