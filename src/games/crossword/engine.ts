import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32, todayKey } from "../minesweeper/engine";
import { clues, core } from "./clues";

export type Difficulty = "easy" | "medium" | "hard";
export type Dir = "across" | "down";
export type Entry = {
  num: number;
  dir: Dir;
  row: number;
  col: number;
  answer: string[];
  clue: string;
  cells: number[];
};
export type Puzzle = {
  rows: number;
  cols: number;
  solution: (string | null)[];
  entries: Entry[];
  numbers: Record<number, number>;
};

const CFG: Record<Difficulty, { size: number; words: number }> = {
  easy: { size: 7, words: 5 },
  medium: { size: 9, words: 8 },
  hard: { size: 11, words: 12 },
};

const letters = (w: string) => Array.from(w);

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Placed = {
  word: string;
  clue: string;
  row: number;
  col: number;
  dir: Dir;
};

function attempt(
  pool: [string, string][],
  S: number,
  target: number,
  rand: () => number,
): Placed[] {
  const grid: (string | null)[][] = Array.from({ length: S }, () =>
    Array(S).fill(null),
  );
  const dirAt: (Dir | "both" | null)[][] = Array.from({ length: S }, () =>
    Array(S).fill(null),
  );
  const placed: Placed[] = [];
  const words = shuffle(pool.slice(), rand).filter(
    ([w]) => letters(w).length <= S,
  );
  // seed: a longish word across the middle
  const seedIdx = words.findIndex(
    ([w]) => letters(w).length >= Math.min(S - 1, 5),
  );
  const [first] = words.splice(Math.max(0, seedIdx), 1);
  const L0 = letters(first[0]);
  const r0 = Math.floor(S / 2);
  const c0 = Math.floor((S - L0.length) / 2);
  L0.forEach((ch, k) => {
    grid[r0][c0 + k] = ch;
    dirAt[r0][c0 + k] = "across";
  });
  placed.push({
    word: first[0],
    clue: first[1],
    row: r0,
    col: c0,
    dir: "across",
  });

  const fits = (L: string[], r: number, c: number, d: Dir): number => {
    const dr = d === "down" ? 1 : 0;
    const dc = d === "across" ? 1 : 0;
    const er = r + dr * (L.length - 1);
    const ec = c + dc * (L.length - 1);
    if (r < 0 || c < 0 || er >= S || ec >= S) return -1;
    // the cells just before and after the word must be empty
    const br = r - dr;
    const bc = c - dc;
    if (br >= 0 && bc >= 0 && grid[br][bc]) return -1;
    const ar = er + dr;
    const ac = ec + dc;
    if (ar < S && ac < S && grid[ar]?.[ac]) return -1;
    let cross = 0;
    for (let k = 0; k < L.length; k++) {
      const rr = r + dr * k;
      const cc = c + dc * k;
      const g = grid[rr][cc];
      if (g) {
        if (g !== L[k] || dirAt[rr][cc] === d || dirAt[rr][cc] === "both")
          return -1;
        cross++;
      } else {
        // no side-by-side neighbours for new letters
        const n1 = d === "across" ? grid[rr - 1]?.[cc] : grid[rr]?.[cc - 1];
        const n2 = d === "across" ? grid[rr + 1]?.[cc] : grid[rr]?.[cc + 1];
        if (n1 || n2) return -1;
      }
    }
    return cross;
  };

  for (let pass = 0; pass < 3 && placed.length < target; pass++) {
    for (const [w, clue] of words) {
      if (placed.length >= target) break;
      if (placed.some((p) => p.word === w)) continue;
      const L = letters(w);
      const options: { r: number; c: number; d: Dir; cross: number }[] = [];
      for (let r = 0; r < S; r++)
        for (let c = 0; c < S; c++) {
          const g = grid[r][c];
          if (!g) continue;
          L.forEach((ch, k) => {
            if (ch !== g) return;
            for (const d of ["across", "down"] as Dir[]) {
              const sr = d === "down" ? r - k : r;
              const sc = d === "across" ? c - k : c;
              const x = fits(L, sr, sc, d);
              if (x > 0) options.push({ r: sr, c: sc, d, cross: x });
            }
          });
        }
      if (!options.length) continue;
      options.sort((a, b) => b.cross - a.cross || rand() - 0.5);
      const o = options[Math.floor(rand() * Math.min(3, options.length))];
      L.forEach((ch, k) => {
        const rr = o.r + (o.d === "down" ? k : 0);
        const cc = o.c + (o.d === "across" ? k : 0);
        if (grid[rr][cc]) dirAt[rr][cc] = "both";
        else dirAt[rr][cc] = o.d;
        grid[rr][cc] = ch;
      });
      placed.push({ word: w, clue, row: o.r, col: o.c, dir: o.d });
    }
  }
  return placed;
}

export function generate(
  locale: Locale,
  d: Difficulty,
  rand: () => number = Math.random,
  pool: [string, string][] = clues[locale],
): Puzzle {
  const { size, words } = CFG[d];
  let best: Placed[] = [];
  for (let k = 0; k < 40 && best.length < words; k++) {
    const p = attempt(pool, size, words, rand);
    if (p.length > best.length) best = p;
  }
  // crop to the used area
  let minR = size,
    minC = size,
    maxR = 0,
    maxC = 0;
  for (const p of best) {
    const L = letters(p.word).length;
    minR = Math.min(minR, p.row);
    minC = Math.min(minC, p.col);
    maxR = Math.max(maxR, p.dir === "down" ? p.row + L - 1 : p.row);
    maxC = Math.max(maxC, p.dir === "across" ? p.col + L - 1 : p.col);
  }
  const rows = maxR - minR + 1;
  const cols = maxC - minC + 1;
  const solution: (string | null)[] = Array(rows * cols).fill(null);
  const ents = best.map((p) => {
    const L = letters(p.word);
    const cells = L.map((ch, k) => {
      const r = p.row - minR + (p.dir === "down" ? k : 0);
      const c = p.col - minC + (p.dir === "across" ? k : 0);
      solution[r * cols + c] = ch;
      return r * cols + c;
    });
    return {
      dir: p.dir,
      row: p.row - minR,
      col: p.col - minC,
      answer: L,
      clue: p.clue,
      cells,
    };
  });
  // number the starts in reading order
  const starts = [...new Set(ents.map((e) => e.cells[0]))].sort(
    (a, b) => a - b,
  );
  const numbers: Record<number, number> = {};
  starts.forEach((cell, k) => (numbers[cell] = k + 1));
  const entries: Entry[] = ents
    .map((e) => ({ ...e, num: numbers[e.cells[0]] }))
    .sort((a, b) =>
      a.dir === b.dir ? a.num - b.num : a.dir === "across" ? -1 : 1,
    );
  return { rows, cols, solution, entries, numbers };
}

/** Words drawn per daily: the day's slice of the word list (see dailyPuzzle). */
const DAILY_BLOCK = 30;
/** First day of the rotating daily word list; earlier days keep the puzzles players already saw. */
const ROTATION_FROM = "2026-11-06";

/** Whole days from 1 Jan 2026 to a "YYYY-MM-DD" key. */
export function dayIndex(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86_400_000);
}

/**
 * Today's crossword. The language's word list is shuffled once per cycle and cut into slices of
 * DAILY_BLOCK words; each day takes the next slice. So every word turns up at most once a cycle
 * (about a week at ~200 words), most only every few weeks, and no two days share a word within a cycle.
 */
export function dailyPuzzle(locale: Locale, key = todayKey()): Puzzle {
  const rand = mulberry32(hashSeed(`gamelake-cw-${locale}-${key}`));
  if (key < ROTATION_FROM) return generate(locale, "medium", rand, core[locale]);
  if (key >= MIXED_FROM) return mixedDaily(locale, key, rand);
  const all = clues[locale];
  const blocks = Math.max(1, Math.floor(all.length / DAILY_BLOCK));
  const day = dayIndex(key);
  const cycle = Math.floor(day / blocks);
  const raw = (c: number) => shuffle(all.slice(), mulberry32(hashSeed(`gamelake-cw-${locale}-cycle-${c}`)));
  // Each cycle's order, worked forward from the first: words from the last two days of the previous
  // cycle move to the middle of this one, so nothing comes straight back across the change of cycle.
  const first = Math.floor(dayIndex(ROTATION_FROM) / blocks);
  let order = raw(Math.min(first, cycle));
  for (let c = first + 1; c <= cycle; c++) {
    const tail = new Set(order.slice((blocks - 2) * DAILY_BLOCK, blocks * DAILY_BLOCK).map(([w]) => w));
    const next = raw(c);
    const keep = next.filter(([w]) => !tail.has(w));
    const mid = Math.floor(blocks / 2) * DAILY_BLOCK - DAILY_BLOCK;
    order = [...keep.slice(0, Math.max(DAILY_BLOCK * 2, mid)), ...next.filter(([w]) => tail.has(w)), ...keep.slice(Math.max(DAILY_BLOCK * 2, mid))];
  }
  const b = ((day % blocks) + blocks) % blocks;
  const slice = order.slice(b * DAILY_BLOCK, (b + 1) * DAILY_BLOCK);
  let p = generate(locale, "medium", rand, slice);
  for (let k = 0; k < 4 && p.entries.length < CFG.medium.words; k++) p = generate(locale, "medium", rand, slice);
  // still short: add the spare words at the end of the cycle (never another day's slice)
  return p.entries.length >= CFG.medium.words
    ? p
    : generate(locale, "medium", rand, [...slice, ...order.slice(blocks * DAILY_BLOCK)]);
}

/** From this day on the dailies use mixedDaily: smaller word slices that keep re-mixing, so words come back less often. */
const MIXED_FROM = "2026-11-08";
/** Words offered per day in mixedDaily (8 are used). */
const MIX_BLOCK = 20;
/** Days whose words are mixed together for the next round. */
const MIX_GROUP = 2;

/**
 * The language's word list in the order used during one round. Round 0 is a plain shuffle; each later round
 * shuffles the words only within runs of MIX_GROUP days (the runs shift every round, so words drift through
 * the whole list over time). A word therefore comes back close to one round after it was offered, never days
 * later, while each day still meets new company.
 */
function mixedOrder(locale: Locale, round: number): [string, string][] {
  const all = clues[locale];
  let order = shuffle(all.slice(), mulberry32(hashSeed(`gamelake-cw2-${locale}-0`)));
  const run = MIX_BLOCK * MIX_GROUP;
  for (let c = 1; c <= round; c++) {
    const rand = mulberry32(hashSeed(`gamelake-cw2-${locale}-${c}`));
    const off = (c % MIX_GROUP) * MIX_BLOCK;
    const next: [string, string][] = [];
    const cuts = [0, ...Array.from({ length: Math.ceil(all.length / run) + 1 }, (_, j) => off + j * run).filter((x) => x > 0 && x < all.length), all.length];
    for (let j = 0; j + 1 < cuts.length; j++) next.push(...shuffle(order.slice(cuts[j], cuts[j + 1]), rand));
    order = next;
  }
  return order;
}

function mixedDaily(locale: Locale, key: string, rand: () => number): Puzzle {
  const days = Math.floor(clues[locale].length / MIX_BLOCK);
  const n = dayIndex(key) - dayIndex(MIXED_FROM);
  const order = mixedOrder(locale, Math.floor(n / days));
  const b = n % days;
  const slice = order.slice(b * MIX_BLOCK, (b + 1) * MIX_BLOCK);
  let p = generate(locale, "medium", rand, slice);
  for (let k = 0; k < 6 && p.entries.length < CFG.medium.words; k++) {
    const q = generate(locale, "medium", rand, slice);
    if (q.entries.length > p.entries.length) p = q;
  }
  return p;
}

/* ---------------- Teach me ---------------- */

export type LessonKind = "recheck" | "oneLeft" | "pattern" | "blank" | "short";
/**
 * Hops' pick of the clue to work on next and the technique that fits it.
 * `pattern` is the word as the grid shows it now, "_" for an empty square (e.g. "_A_E_").
 */
export type Lesson = {
  kind: LessonKind;
  entry: Entry;
  pattern: string;
  have: number;
  len: number;
  crosses: number;
};

/**
 * Pure: which clue helps most right now. A filled-in word that's wrong comes first, then the open word
 * with the biggest share of its letters already given by crossing words (shortest wins a tie),
 * then a fill-in-the-blank clue, then the shortest word that crosses the most others.
 */
export function teach(p: Puzzle, input: string[]): Lesson | null {
  const shared = new Map<number, number>();
  for (const e of p.entries) for (const i of e.cells) shared.set(i, (shared.get(i) ?? 0) + 1);
  const make = (kind: LessonKind, e: Entry): Lesson => ({
    kind,
    entry: e,
    pattern: e.cells.map((i) => input[i] || "_").join(""),
    have: e.cells.filter((i) => input[i]).length,
    len: e.cells.length,
    crosses: e.cells.filter((i) => (shared.get(i) ?? 0) > 1).length,
  });
  const full = (e: Entry) => e.cells.every((i) => input[i]);
  const wrong = p.entries.find((e) => full(e) && e.cells.some((i, k) => input[i] !== e.answer[k]));
  if (wrong) return make("recheck", wrong);
  const open = p.entries.filter((e) => !full(e));
  if (!open.length) return null;
  const given = open
    .map((e) => make("pattern", e))
    .filter((l) => l.have > 0)
    .sort((a, b) => b.have / b.len - a.have / a.len || a.len - b.len);
  if (given.length) {
    const l = given[0];
    return l.len - l.have === 1 ? { ...l, kind: "oneLeft" } : l;
  }
  const blank = open.filter((e) => e.clue.includes("_")).sort((a, b) => a.cells.length - b.cells.length)[0];
  if (blank) return make("blank", blank);
  const short = open
    .map((e) => make("short", e))
    .sort((a, b) => a.len - b.len || b.crosses - a.crosses)[0];
  return short;
}

export { todayKey };
