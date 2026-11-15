/**
 * Bingo engine, shared by the browser and the online table (tables/src/plugins/bingo.ts): cards,
 * the order the balls come out, and which prizes a card has won. Plain data and math only.
 *
 * Two kinds of game:
 *  - "75": the US game. A 5 × 5 card under B I N G O (B 1–15 … O 61–75), a free space in the middle.
 *    Prizes: a line (row, column or diagonal), then the full card.
 *  - "90": the UK / European game (Tombola, Tombala, Loto). A ticket of 3 rows × 9 columns, 5 numbers a
 *    row (column 1 holds 1–9, column 2 10–19 … column 9 80–90). Prizes: one line, two lines, full house.
 * A card is a flat array; 0 = an empty square (90) or the free space (75).
 */
export type Style = "75" | "90";
export type Prize = "line" | "two" | "full";

export const BALLS: Record<Style, number> = { "75": 75, "90": 90 };
export const PRIZES: Record<Style, Prize[]> = { "75": ["line", "full"], "90": ["line", "two", "full"] };
export const COLS: Record<Style, number> = { "75": 5, "90": 9 };
export const ROWS: Record<Style, number> = { "75": 5, "90": 3 };

export type Rand = () => number;

function shuffle<T>(a: T[], rand: Rand): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** A 75-ball card, row by row (25 numbers, the middle one 0 = free). */
export function card75(rand: Rand): number[] {
  const cols = [0, 1, 2, 3, 4].map((c) => shuffle(range(c * 15 + 1, c * 15 + 15), rand).slice(0, 5));
  const out: number[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) out.push(r === 2 && c === 2 ? 0 : cols[c][r]);
  return out;
}

const colRange = (c: number): [number, number] => (c === 0 ? [1, 9] : c === 8 ? [80, 90] : [c * 10, c * 10 + 9]);

/** A 90-ball ticket, row by row (27 squares, 15 numbers, 0 = empty). Every column has 1–3 numbers. */
export function ticket90(rand: Rand): number[] {
  for (let tries = 0; tries < 200; tries++) {
    // how many numbers each column gets: 1 each, then 6 more, at most 3 a column
    const count = new Array(9).fill(1);
    let extra = 6;
    while (extra > 0) {
      const c = Math.floor(rand() * 9);
      if (count[c] < 3) {
        count[c]++;
        extra--;
      }
    }
    // which rows: fill the fullest columns first, always into the rows with the most room
    const grid: boolean[][] = [0, 1, 2].map(() => new Array(9).fill(false));
    const left = [5, 5, 5];
    const order = shuffle(range(0, 8), rand).sort((a, b) => count[b] - count[a]);
    let ok = true;
    for (const c of order) {
      const rows = [0, 1, 2].filter((r) => left[r] > 0).sort((a, b) => left[b] - left[a] || rand() - 0.5);
      if (rows.length < count[c]) {
        ok = false;
        break;
      }
      for (const r of rows.slice(0, count[c])) {
        grid[r][c] = true;
        left[r]--;
      }
    }
    if (!ok || left.some((x) => x !== 0)) continue;
    const out = new Array(27).fill(0);
    for (let c = 0; c < 9; c++) {
      const [a, b] = colRange(c);
      const nums = shuffle(range(a, b), rand).slice(0, count[c]).sort((x, y) => x - y);
      let k = 0;
      for (let r = 0; r < 3; r++) if (grid[r][c]) out[r * 9 + c] = nums[k++];
    }
    return out;
  }
  // never reached in practice: a fixed valid layout
  return ticket90(() => 0.5);
}

export const newCard = (style: Style, rand: Rand) => (style === "75" ? card75(rand) : ticket90(rand));

/** Every ball in the order it comes out. */
export const drawOrder = (style: Style, rand: Rand) => shuffle(range(1, BALLS[style]), rand);

/** The letter a 75-ball number is called with (B 1–15 … O 61–75). */
export const letterOf = (n: number) => "BINGO"[Math.min(4, Math.floor((n - 1) / 15))];

/** How many full rows/lines a card has with these balls out (75: rows, columns and both diagonals). */
function lines(style: Style, card: number[], has: (n: number) => boolean): number {
  const marked = (i: number) => card[i] === 0 ? style === "75" : has(card[i]);
  if (style === "90") {
    let n = 0;
    for (let r = 0; r < 3; r++) {
      const nums = card.slice(r * 9, r * 9 + 9).filter((x) => x > 0);
      if (nums.every(has)) n++;
    }
    return n;
  }
  let n = 0;
  for (let r = 0; r < 5; r++) if ([0, 1, 2, 3, 4].every((c) => marked(r * 5 + c))) n++;
  for (let c = 0; c < 5; c++) if ([0, 1, 2, 3, 4].every((r) => marked(r * 5 + c))) n++;
  if ([0, 6, 12, 18, 24].every(marked)) n++;
  if ([4, 8, 12, 16, 20].every(marked)) n++;
  return n;
}

/** Does this card win `prize` with the balls called so far? */
export function wins(style: Style, card: number[], called: Iterable<number>, prize: Prize): boolean {
  const set = called instanceof Set ? (called as Set<number>) : new Set(called);
  const has = (n: number) => set.has(n);
  if (prize === "full") return card.every((n) => n === 0 || has(n));
  const l = lines(style, card, has);
  return prize === "two" ? l >= 2 : l >= 1;
}

/** Squares that would complete the current prize soonest (for Teach me): numbers still missing on the best line. */
export function closest(style: Style, card: number[], called: Set<number>, prize: Prize): number[] {
  const need = (cells: number[]) => cells.map((i) => card[i]).filter((n) => n > 0 && !called.has(n));
  if (prize === "full") return need(card.map((_, i) => i));
  const groups: number[][] = [];
  if (style === "90") for (let r = 0; r < 3; r++) groups.push(range(r * 9, r * 9 + 8));
  else {
    for (let r = 0; r < 5; r++) groups.push(range(r * 5, r * 5 + 4));
    for (let c = 0; c < 5; c++) groups.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
    groups.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  }
  const missing = groups.map(need).sort((a, b) => a.length - b.length);
  if (prize === "two" && style === "90") return [...(missing[0] ?? []), ...(missing[1] ?? [])];
  return missing[0] ?? [];
}

/** Seconds between balls at each speed. */
export const PACE: Record<"slow" | "normal" | "fast", number> = { slow: 6, normal: 4, fast: 2.5 };
