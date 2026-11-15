import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32, todayKey } from "../minesweeper/engine";
import { allThemes, lettersOf } from "../wordsearch/engine";
import { kidsThemes } from "../wordsearch/kidsThemes";
import { xmasThemes } from "../wordsearch/xmasThemes";
import type { Theme } from "../wordsearch/words";

/**
 * Word Scramble: eight words from one theme, each with its letters shuffled. Put the letters back in
 * order. The words are the Word Search themes (already written for every language: uppercase, ES keeps
 * Ñ, PT keeps Ç, TR and DE keep their letters), so the theme is a real clue.
 *
 * Any real word from our lists that uses exactly the same letters counts too (LEMON / MELON), so a
 * correct answer is never refused.
 */
export type Difficulty = "easy" | "medium" | "hard";

/** Word lengths per level; easy also shows the first letter. */
export const configs: Record<Difficulty, { min: number; max: number; count: number; first: boolean }> = {
  easy: { min: 3, max: 6, count: 6, first: true },
  medium: { min: 4, max: 8, count: 8, first: false },
  hard: { min: 6, max: 10, count: 8, first: false },
};

export type Puzzle = {
  theme: { id: string; name: string };
  /** The words to find, easiest (shortest) first. */
  words: string[];
  /** Each word's letters in the order they're dealt. */
  scrambles: string[][];
  /** Easy: the first letter is already in place. */
  first: boolean;
};

const dicts = new Map<Locale, Set<string>>();
/** Every word we know in a language (all Word Search themes, kids' themes included). */
export function dictionary(locale: Locale): Set<string> {
  let d = dicts.get(locale);
  if (!d) {
    d = new Set([...allThemes[locale], ...kidsThemes[locale], ...xmasThemes[locale]].flatMap((t) => t.words));
    dicts.set(locale, d);
  }
  return d;
}

const sorted = (w: string) => lettersOf(w).sort().join("");

/** Is `attempt` (letters in order) a right answer for `word`: the word itself, or another real word with the same letters. */
export function isAnswer(word: string, attempt: string[], dict: Set<string>): boolean {
  const a = attempt.join("");
  if (a === word) return true;
  return attempt.length === lettersOf(word).length && sorted(a) === sorted(word) && dict.has(a);
}

function shuffle<T>(a: T[], rand: () => number): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/**
 * Shuffle a word's letters so it reads as nothing: not the word, not another real word, and with no
 * more than a third of the letters left where they were.
 */
export function scramble(word: string, rand: () => number, dict: Set<string>): string[] {
  const L = lettersOf(word);
  const keepMax = Math.floor(L.length / 3);
  let best = L.slice().reverse();
  let bestKept = 99;
  for (let tries = 0; tries < 60; tries++) {
    const s = shuffle(L, rand);
    const kept = s.filter((ch, i) => ch === L[i]).length;
    const joined = s.join("");
    if (joined === word || dict.has(joined)) continue;
    if (kept <= keepMax) return s;
    if (kept < bestKept) {
      best = s;
      bestKept = kept;
    }
  }
  // all letters the same, or very short: the reverse is the best we can do
  return best;
}

/** The words of `theme` that suit a level, `count` of them, shortest first. */
function pickWords(theme: Theme, d: Difficulty, rand: () => number): string[] {
  const cfg = configs[d];
  const len = (w: string) => lettersOf(w).length;
  const fits = shuffle(theme.words.filter((w) => len(w) >= cfg.min && len(w) <= cfg.max), rand);
  let out = fits.slice(0, cfg.count);
  if (out.length < cfg.count) {
    // not enough in range: top up with the nearest lengths
    const rest = theme.words
      .filter((w) => !out.includes(w) && len(w) <= cfg.max && len(w) >= 3)
      .sort((a, b) => Math.abs(len(a) - cfg.min) - Math.abs(len(b) - cfg.min));
    out = [...out, ...rest.slice(0, cfg.count - out.length)];
  }
  return out.sort((a, b) => len(a) - len(b) || a.localeCompare(b));
}

/** Themes that have enough words for a level (the Christmas page uses the Christmas Word Search lists). */
function themesFor(locale: Locale, d: Difficulty, pool: Theme[] = allThemes[locale]): Theme[] {
  const cfg = configs[d];
  return pool.filter(
    (t) => t.words.filter((w) => lettersOf(w).length >= cfg.min && lettersOf(w).length <= cfg.max).length >= cfg.count - 2,
  );
}

export function generate(locale: Locale, d: Difficulty, rand: () => number = Math.random, theme?: Theme, xmas = false): Puzzle {
  const list = themesFor(locale, d, xmas ? xmasThemes[locale] : undefined);
  const th = theme ?? list[Math.floor(rand() * list.length)];
  const words = pickWords(th, d, rand);
  const dict = dictionary(locale);
  return {
    theme: { id: th.id, name: th.name },
    words,
    scrambles: words.map((w) => scramble(w, rand, dict)),
    first: configs[d].first,
  };
}

/**
 * Today's Word Scramble (Medium). Themes come in a shuffled order that changes every round, so a theme
 * comes back only once all the others have had their day, and never two days running.
 */
export function dailyPuzzle(locale: Locale, key = todayKey()): Puzzle {
  const rand = mulberry32(hashSeed(`gamelake-scramble-${locale}-${key}`));
  const list = themesFor(locale, "medium");
  const n = list.length;
  const [y, m, dd] = key.split("-").map(Number);
  const day = Math.round((Date.UTC(y, m - 1, dd) - Date.UTC(2026, 0, 1)) / 86_400_000);
  const round = Math.floor(day / n);
  const order = (r: number) => shuffle(list.map((_, i) => i), mulberry32(hashSeed(`gamelake-scramble-${locale}-round-${r}`)));
  const cur = order(round);
  const prevLast = order(round - 1)[n - 1];
  if (cur[0] === prevLast) [cur[0], cur[1]] = [cur[1], cur[0]];
  return generate(locale, "medium", rand, list[cur[((day % n) + n) % n]]);
}

/* ---------------- Teach me ---------------- */

/**
 * first: which letter starts the word. next: the next letter after the ones already right.
 * pair: two letters that sit side by side in the word (said when the first letter is already in place
 * and the word is long enough for a pair to help).
 */
export type Lesson = { kind: "first" | "next" | "pair"; letter: string; pos: number; pair?: string };

/** What to tell the player about word `word` given the letters placed so far (null = empty slot). */
export function teach(word: string, placed: (string | null)[]): Lesson {
  const L = lettersOf(word);
  let pos = 0;
  while (pos < L.length && placed[pos] === L[pos]) pos++;
  if (pos === 0) return { kind: "first", letter: L[0], pos: 0 };
  if (pos === 1 && L.length >= 6) return { kind: "pair", letter: L[1], pos: 1, pair: L[1] + L[2] };
  return { kind: "next", letter: L[Math.min(pos, L.length - 1)], pos: Math.min(pos, L.length - 1) };
}

export { todayKey };
