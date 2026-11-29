import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import type { Difficulty, Entry, Puzzle } from "./engine";

/**
 * The full-grid crossword (29 Nov 2026, Shoaib's approved "Highlighter" canvas): every puzzle is a 9 × 9 grid with
 * rotationally symmetric black squares where every white square sits in an Across AND a Down word. Easy, Medium and
 * Hard use the same size; only the words (and so the clues) get harder. Grids are filled offline
 * (an offline filler kept outside the repo) and shipped per language as `lib/<locale>.json`, loaded with import():
 * `{ easy: string[], medium: string[], hard: string[], clues: Record<word, clue> }`, a grid being 81 squares read
 * row by row ("#" = black; one character a square: katakana in ja, a Hangul syllable in ko).
 */
export const SIZE = 9;

export type Library = Record<Difficulty, string[]> & { clues: Record<string, string> };

const cache = new Map<Locale, Promise<Library>>();

/** The language's grids and clues (one small chunk per language). */
export function loadLibrary(locale: Locale): Promise<Library> {
  let p = cache.get(locale);
  if (!p) {
    p = import(`./lib/${locale}.json`).then((m) => (m.default ?? m) as Library);
    cache.set(locale, p);
  }
  return p;
}

/** One grid with its clues, as the rest of the crossword code expects it. */
export function puzzleOf(code: string, clues: Record<string, string>): Puzzle {
  const sq = Array.from(code);
  const N = SIZE;
  const solution: (string | null)[] = sq.map((c) => (c === "#" ? null : c));
  const at = (r: number, c: number) => (r < 0 || c < 0 || r >= N || c >= N ? null : solution[r * N + c]);
  const entries: Entry[] = [];
  const numbers: Record<number, number> = {};
  let n = 0;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      if (at(r, c) === null) continue;
      const across = at(r, c - 1) === null && at(r, c + 1) !== null;
      const down = at(r - 1, c) === null && at(r + 1, c) !== null;
      if (!across && !down) continue;
      numbers[r * N + c] = ++n;
      for (const dir of ["across", "down"] as const) {
        if (dir === "across" ? !across : !down) continue;
        const cells: number[] = [];
        let y = r;
        let x = c;
        while (at(y, x) !== null) {
          cells.push(y * N + x);
          if (dir === "across") x++;
          else y++;
        }
        const answer = cells.map((i) => solution[i]!);
        entries.push({ num: n, dir, row: r, col: c, answer, cells, clue: clues[answer.join("")] ?? "" });
      }
    }
  entries.sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir === "across" ? -1 : 1));
  return { rows: N, cols: N, solution, entries, numbers };
}

/** First day of the full-grid daily walk. */
export const DAILY_FROM = "2026-12-01";

function dayNo(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86_400_000);
}

/**
 * The order grids come in for a language and difficulty: a fresh shuffle every lap through the list, so a grid never
 * comes back before every other one has had its turn (the lap's first grid is never the last one's last).
 */
export function orderFor(locale: Locale, d: Difficulty, count: number, lap: number): number[] {
  const shuf = (k: number) => {
    const a = Array.from({ length: count }, (_, i) => i);
    const rand = mulberry32(hashSeed(`gl-cw9-${locale}-${d}-${k}`));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const a = shuf(lap);
  if (lap > 0 && count > 1 && a[0] === shuf(lap - 1)[count - 1]) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

/** Today's grid (index into the library list) for a difficulty: everyone playing that language gets the same one. */
export function todayIndex(locale: Locale, d: Difficulty, count: number, key: string): number {
  const n = Math.max(0, dayNo(key) - dayNo(DAILY_FROM));
  return orderFor(locale, d, count, Math.floor(n / count))[n % count];
}

/**
 * The next grid after today's, for "Next puzzle": walks on through the same order from today, skipping the ones
 * already solved (`solved` = library indexes). Falls back to today's when every grid is solved.
 */
export function nextIndex(locale: Locale, d: Difficulty, count: number, key: string, solved: Set<number>): number {
  const n = Math.max(0, dayNo(key) - dayNo(DAILY_FROM));
  for (let k = 0; k < count * 2; k++) {
    const m = n + k;
    const i = orderFor(locale, d, count, Math.floor(m / count))[m % count];
    if (!solved.has(i)) return i;
  }
  return todayIndex(locale, d, count, key);
}

/** A grid's id for saves and the solved list: difficulty letter + index ("m12"). */
export const gridId = (d: Difficulty, i: number) => `${d[0]}${i}`;
