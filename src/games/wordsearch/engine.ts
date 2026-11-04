import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32, todayKey } from "../minesweeper/engine";
import { moreThemes } from "./moreThemes";
import { themes, type Theme } from "./words";

/** Every theme: the first six (words.ts) plus moreThemes.ts. */
export const allThemes: Record<Locale, Theme[]> = Object.fromEntries(
  (Object.keys(themes) as Locale[]).map((l) => [l, [...themes[l], ...moreThemes[l]]]),
) as Record<Locale, Theme[]>;

/**
 * easy/medium/hard: the main page. expert: the Hard Word Search page (big grid, decoys).
 * kids1/kids2: the Word Search for Kids page (small grids, short words, across/down only).
 */
export type Difficulty = "easy" | "medium" | "hard" | "expert" | "kids1" | "kids2";

/** Direction as [dRow, dCol]. */
export type Dir = [number, number];
const RIGHT: Dir = [0, 1];
const DOWN: Dir = [1, 0];
const DOWN_RIGHT: Dir = [1, 1];
const UP_RIGHT: Dir = [-1, 1];
const BACKWARDS: Dir[] = [
  [0, -1],
  [-1, 0],
  [-1, -1],
  [1, -1],
];

const ALL: Dir[] = [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT, ...BACKWARDS];

/**
 * `decoys`: how many half-words to plant (the start of a real word, running off somewhere else),
 * so the eye can't just hunt for first letters. `tightFill`: filler letters come only from the
 * puzzle's own words, so the grid is full of near-misses.
 */
export const configs: Record<
  Difficulty,
  { size: number; words: number; dirs: Dir[]; decoys?: number; tightFill?: boolean; minLen?: number }
> = {
  easy: { size: 8, words: 6, dirs: [RIGHT, DOWN] },
  medium: { size: 10, words: 8, dirs: [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT] },
  hard: { size: 12, words: 11, dirs: ALL },
  expert: { size: 14, words: 12, dirs: ALL, decoys: 9, tightFill: true, minLen: 4 },
  kids1: { size: 6, words: 4, dirs: [RIGHT] },
  kids2: { size: 8, words: 6, dirs: [RIGHT, DOWN] },
};

export type Placement = { word: string; cells: number[] };
export type Puzzle = { size: number; letters: string[]; words: Placement[]; theme: { id: string; name: string } };

/** Split into letters (all our letters are single precomposed code points). */
export const lettersOf = (w: string) => Array.from(w);

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function tryPlace(grid: (string | null)[], size: number, word: string, dirs: Dir[], rand: () => number): number[] | null {
  const L = lettersOf(word);
  const spots: { cells: number[]; overlap: number }[] = [];
  for (const [dr, dc] of dirs) {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const er = r + dr * (L.length - 1);
        const ec = c + dc * (L.length - 1);
        if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
        const cells: number[] = [];
        let overlap = 0;
        let ok = true;
        for (let k = 0; k < L.length; k++) {
          const i = (r + dr * k) * size + c + dc * k;
          const g = grid[i];
          if (g !== null && g !== L[k]) {
            ok = false;
            break;
          }
          if (g !== null) overlap++;
          cells.push(i);
        }
        if (ok && overlap < L.length) spots.push({ cells, overlap });
      }
    }
  }
  if (!spots.length) return null;
  // Prefer some crossings for a tighter, nicer-looking grid, but stay random.
  shuffle(spots, rand);
  spots.sort((a, b) => (b.overlap > 0 ? 1 : 0) - (a.overlap > 0 ? 1 : 0) || 0);
  const pickFrom = rand() < 0.4 ? spots : spots.slice(Math.floor(spots.length / 3));
  return pickFrom[Math.floor(rand() * pickFrom.length)].cells;
}

export function generate(
  locale: Locale,
  d: Difficulty,
  rand: () => number = Math.random,
  themeIndex?: number,
  list: Theme[] = allThemes[locale],
): Puzzle {
  const cfg = configs[d];
  const theme: Theme = list[themeIndex ?? Math.floor(rand() * list.length)];
  const pool = shuffle(
    theme.words.filter((w) => lettersOf(w).length <= cfg.size && lettersOf(w).length >= (cfg.minLen ?? 0)),
    rand,
  );
  // Filler letters drawn from the language's own word lists: natural letter mix.
  const filler = list.flatMap((t) => t.words.flatMap(lettersOf));

  let best: Puzzle | null = null;
  let bestScore = -Infinity;
  // (the main levels keep their 20 tries and fallback, so the daily grids already out never change)
  for (let attempt = 0, tries = cfg.tightFill ? 60 : 20; attempt < tries; attempt++) {
    const grid: (string | null)[] = new Array(cfg.size * cfg.size).fill(null);
    const words: Placement[] = [];
    const chosen = shuffle(pool.slice(), rand)
      .slice(0, cfg.words + 3)
      .sort((a, b) => lettersOf(b).length - lettersOf(a).length);
    for (const w of chosen) {
      if (words.length >= cfg.words) break;
      const cells = tryPlace(grid, cfg.size, w, cfg.dirs, rand);
      if (!cells) continue;
      lettersOf(w).forEach((ch, k) => (grid[cells[k]] = ch));
      words.push({ word: w, cells });
    }
    if (cfg.decoys) plantDecoys(grid, cfg.size, words, cfg.decoys, rand);
    const fill = cfg.tightFill ? words.flatMap((w) => lettersOf(w.word)) : filler;
    const letters = grid.map((g) => g ?? fill[Math.floor(rand() * fill.length)]);
    const p: Puzzle = { size: cfg.size, letters, words, theme: { id: theme.id, name: theme.name } };
    const dup = hasAccidentalDuplicates(p);
    if (words.length === cfg.words && !dup) return p;
    // fall back to the fullest grid, but never one where a word can be found twice
    const sc = words.length - (cfg.tightFill && dup ? 100 : 0);
    if (sc > bestScore) {
      best = p;
      bestScore = sc;
    }
  }
  return best!;
}

/**
 * Decoys: the first letters of a real word (all but its last one or two), laid in another
 * direction on empty cells only. If the filler happens to finish one into a whole word, the
 * duplicate check throws that grid away.
 */
function plantDecoys(grid: (string | null)[], size: number, words: Placement[], n: number, rand: () => number) {
  const long = words.filter((w) => lettersOf(w.word).length >= 5);
  for (let i = 0, tries = 0; i < n && tries < n * 6 && long.length; tries++) {
    const L = lettersOf(long[Math.floor(rand() * long.length)].word);
    const frag = L.slice(0, Math.max(3, L.length - 1 - Math.floor(rand() * 2)));
    const cells = tryPlace(grid, size, frag.join(""), ALL, rand);
    if (!cells) continue;
    frag.forEach((ch, k) => (grid[cells[k]] = ch));
    i++;
  }
}

/** A target word showing up twice (e.g. filler spelling it again) would confuse players. */
function hasAccidentalDuplicates(p: Puzzle): boolean {
  const all: Dir[] = [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT, ...BACKWARDS];
  for (const pl of p.words) {
    const L = lettersOf(pl.word);
    let count = 0;
    for (const [dr, dc] of all) {
      for (let r = 0; r < p.size; r++) {
        for (let c = 0; c < p.size; c++) {
          let ok = true;
          for (let k = 0; k < L.length && ok; k++) {
            const rr = r + dr * k;
            const cc = c + dc * k;
            if (rr < 0 || rr >= p.size || cc < 0 || cc >= p.size || p.letters[rr * p.size + cc] !== L[k]) ok = false;
          }
          if (ok) count++;
        }
      }
    }
    // palindromes match twice from the same cells; anything more is a real duplicate
    const pal = L.join("") === [...L].reverse().join("");
    if (count > (pal ? 2 : 1)) return true;
  }
  return false;
}

/** First day of the rotating daily themes; earlier days keep the puzzles players already saw. */
const ROTATION_FROM = "2026-11-06";

/**
 * Today's word search. Themes come in a shuffled order that changes every round, so each theme
 * turns up once per round (22 days) and never two days running; the words picked and the grid
 * still change every day.
 */
export function dailyPuzzle(locale: Locale, key = todayKey()): Puzzle {
  const rand = mulberry32(hashSeed(`gamelake-ws-${locale}-${key}`));
  if (key < ROTATION_FROM) return generate(locale, "medium", rand, undefined, themes[locale]);
  const list = allThemes[locale];
  const n = list.length;
  const [y, m, dd] = key.split("-").map(Number);
  const day = Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(2026, 0, 1)) / 86_400_000);
  const round = Math.floor(day / n);
  const order = (r: number) => shuffle(list.map((_, i) => i), mulberry32(hashSeed(`gamelake-ws-${locale}-round-${r}`)));
  const cur = order(round);
  // a new round never starts with the theme that ended the last one
  const prevLast = order(round - 1)[n - 1];
  if (cur[0] === prevLast) [cur[0], cur[1]] = [cur[1], cur[0]];
  return generate(locale, "medium", rand, cur[((day % n) + n) % n]);
}

/** Cells on the straight line from a to b, or null if not a straight 8-way line. */
export function lineCells(size: number, a: number, b: number): number[] | null {
  const ar = Math.floor(a / size);
  const ac = a % size;
  const br = Math.floor(b / size);
  const bc = b % size;
  const dr = Math.sign(br - ar);
  const dc = Math.sign(bc - ac);
  const n = Math.max(Math.abs(br - ar), Math.abs(bc - ac));
  if (!(ar === br || ac === bc || Math.abs(br - ar) === Math.abs(bc - ac))) return null;
  return Array.from({ length: n + 1 }, (_, k) => (ar + dr * k) * size + ac + dc * k);
}

/** Snap a drag (start cell + fractional pointer position in cells) to the nearest 8-way line. */
export function snapLine(size: number, start: number, row: number, col: number): number[] {
  const sr = Math.floor(start / size);
  const sc = start % size;
  const dy = row - (sr + 0.5);
  const dx = col - (sc + 0.5);
  if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return [start];
  const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
  const dirs: Dir[] = [
    [0, 1],
    [1, 1],
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, -1],
    [-1, 0],
    [-1, 1],
  ];
  const [ddr, ddc] = dirs[(ang + 8) % 8];
  const dist = Math.round(ddr && ddc ? (Math.abs(dx) + Math.abs(dy)) / 2 : Math.max(Math.abs(dx), Math.abs(dy)));
  const out = [start];
  for (let k = 1; k <= dist; k++) {
    const r = sr + ddr * k;
    const c = sc + ddc * k;
    if (r < 0 || r >= size || c < 0 || c >= size) break;
    out.push(r * size + c);
  }
  return out;
}

/** Index of the unfound word whose cells match the selection (either direction), or -1. */
export function matchWord(p: Puzzle, found: boolean[], sel: number[]): number {
  if (sel.length < 2) return -1;
  const fwd = sel.join(",");
  const rev = [...sel].reverse().join(",");
  return p.words.findIndex((w, k) => !found[k] && (w.cells.join(",") === fwd || w.cells.join(",") === rev));
}

/* ---------------- Teach me ---------------- */

/** rare: hunt its rarest letter; first: its first letter is the rare one; double: look for its double letter; dir: which way it runs. */
export type LessonKind = "rare" | "first" | "double" | "dir";
export type DirFamily = "across" | "down" | "diagonal";
export type Lesson = {
  kind: LessonKind;
  /** index into puzzle.words */
  k: number;
  word: string;
  /** the letter to hunt for, and how many times it shows up in the whole grid */
  letter: string;
  count: number;
  first: string;
  start: number;
  family: DirFamily;
};

/**
 * Pure: which unfound word is easiest to spot, and how. The word with the rarest letter in the grid
 * comes first (fewest copies to check). Asking again on the same word (`again`) names its direction family.
 */
export function teach(p: Puzzle, found: boolean[], again?: number): Lesson | null {
  const tally = new Map<string, number>();
  for (const ch of p.letters) tally.set(ch, (tally.get(ch) ?? 0) + 1);
  const describe = (k: number): Lesson => {
    const w = p.words[k];
    const L = lettersOf(w.word);
    let letter = L[0];
    for (const ch of L) if ((tally.get(ch) ?? 0) < (tally.get(letter) ?? 0)) letter = ch;
    const count = tally.get(letter) ?? 0;
    const [a, b] = w.cells;
    const dr = Math.sign(Math.floor(b / p.size) - Math.floor(a / p.size));
    const dc = Math.sign((b % p.size) - (a % p.size));
    const family: DirFamily = dr === 0 ? "across" : dc === 0 ? "down" : "diagonal";
    const dbl = L.findIndex((ch, i) => i > 0 && ch === L[i - 1]);
    const kind: LessonKind =
      letter === L[0] ? "first" : count > 3 && dbl > 0 ? "double" : "rare";
    return {
      kind,
      k,
      word: w.word,
      letter: kind === "double" ? L[dbl] : letter,
      count: kind === "double" ? tally.get(L[dbl]) ?? 0 : count,
      first: L[0],
      start: w.cells[0],
      family,
    };
  };
  if (again !== undefined && again >= 0 && !found[again] && p.words[again]?.cells.length) {
    return { ...describe(again), kind: "dir" };
  }
  const left = p.words.map((_, k) => k).filter((k) => !found[k] && p.words[k].cells.length > 1);
  if (!left.length) return null;
  const all = left.map(describe);
  all.sort((x, y) => x.count - y.count || lettersOf(y.word).length - lettersOf(x.word).length);
  return all[0];
}

export { todayKey };
