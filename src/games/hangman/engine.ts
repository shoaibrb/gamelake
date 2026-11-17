import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { alphabet, letters, normalizeKey } from "../wordguess/engine";
import { baseKana } from "../shared/kana";

/**
 * Hangman: guess the hidden word letter by letter before the chalk figure is finished.
 * Words are written in each language's own alphabet, as in Word Guess: es keeps Ñ, de keeps Ä Ö Ü
 * (ß is written SS), tr uses the 29 Turkish letters, and fr / pt drop their accents (É → E, Ç → C).
 */

export type Level = "easy" | "medium" | "hard";

/** Misses allowed: the last one sends the little chalk figure into the lake. */
export const MISSES: Record<Level, number> = { easy: 8, medium: 7, hard: 6 };
/** Strokes of the whole drawing: post, plank, head, body, two arms, two legs. */
export const PARTS = 8;
/** The Daily and the words the game picks at online tables are Medium. */
export const DAILY_LEVEL: Level = "medium";
export const RACE_LEVEL: Level = "medium";

export { alphabet, letters, normalizeKey };

/**
 * Typed words (2 players on one device, and online tables where people set the words): length limits,
 * the optional clue, and the online rules. Online, the word-setter sits out; the others take turns on
 * one shared drawing. A right letter scores a point for every slot it fills, the letter that completes
 * the word scores `bonus` more, and if the drawing is finished first the setter scores `setterWin`.
 */
export const TYPED = { min: 2, max: 14, clue: 32 } as const;
export const PARTY = { misses: MISSES.medium, bonus: 2, setterWin: 5, setS: 90 } as const;

/** A clue or category typed by a player: plain text, one line, at most TYPED.clue characters. */
export function cleanClue(raw: string): string {
  // control and invisible formatting characters become spaces
  const bad = (c: number) => c < 0x20 || (c >= 0x7f && c <= 0x9f) || (c >= 0x200b && c <= 0x200f) || (c >= 0x2028 && c <= 0x202e) || (c >= 0x2066 && c <= 0x2069);
  const plain = Array.from(raw.slice(0, 200), (ch) => (bad(ch.codePointAt(0) ?? 0) ? " " : ch)).join("");
  return Array.from(plain.replace(/\s+/g, " ").trim())
    .slice(0, TYPED.clue)
    .join("")
    .trim();
}

/** A typed word in the game's alphabet and within the length limits, or null. */
export function typedWord(raw: string, locale: Locale): string | null {
  const w = raw.length <= 40 ? toWord(raw.replace(/\s+$/, ""), locale) : null;
  const n = w ? letters(w).length : 0;
  return w && n >= TYPED.min && n <= TYPED.max ? w : null;
}

/** Bring a word into the game's alphabet (upper case, accents handled per language), or null. */
export function toWord(raw: string, locale: Locale): string | null {
  const src = (locale === "de" ? raw.replace(/ß/g, "SS").replace(/ẞ/g, "SS") : raw).normalize("NFC").trim();
  const out: string[] = [];
  for (const ch of letters(src)) {
    const k = normalizeKey(ch, locale);
    if (!k) return null;
    out.push(k);
  }
  return out.length ? out.join("") : null;
}

/**
 * The key a letter is guessed with. Japanese is played in hiragana on the gojūon keyboard without ゛ ゜ or small
 * kana: guessing か finds か and が, つ finds つ, っ and づ. Every other alphabet is unchanged.
 */
export const guessKey = (ch: string): string => baseKana(ch);

/** The word as the guesser sees it: a letter where it has been found, null where it is still hidden. */
export function pattern(word: string, guessed: readonly string[]): (string | null)[] {
  return letters(word).map((ch) => (guessed.includes(guessKey(ch)) ? ch : null));
}

export function missesOf(word: string, guessed: readonly string[]): number {
  const w = new Set(letters(word).map(guessKey));
  return guessed.filter((ch) => !w.has(ch)).length;
}

export function isSolved(word: string, guessed: readonly string[]): boolean {
  return letters(word).every((ch) => guessed.includes(guessKey(ch)));
}

/** How many strokes of the drawing show: harder levels start with the post (and plank) already drawn. */
export function strokesShown(misses: number, max: number): number {
  return Math.max(0, Math.min(PARTS, PARTS - max + misses));
}

/** Stars by misses: none or one = 3, up to half the allowance = 2, more = 1. */
export function starsFor(misses: number, max: number): number {
  return misses <= 1 ? 3 : misses <= Math.floor(max / 2) ? 2 : 1;
}

/** A guess applied to a game: the new letter list, or null if it is not a new letter of this alphabet. */
export function guess(guessed: readonly string[], ch: string, locale: Locale): string[] | null {
  const k = guessKey(normalizeKey(ch, locale));
  if (!k || guessed.includes(k)) return null;
  return [...guessed, k];
}

/** Could `cand` be the hidden word, given the letters shown and every letter already tried? */
export function fits(cand: string, pat: readonly (string | null)[], guessed: ReadonlySet<string>): boolean {
  const c = letters(cand);
  if (c.length !== pat.length) return false;
  for (let i = 0; i < c.length; i++) {
    const p = pat[i];
    if (p ? c[i] !== p : guessed.has(guessKey(c[i]))) return false;
  }
  return true;
}

export type Suggestion = {
  letter: string;
  /** Words that still fit and contain the letter. */
  have: number;
  /** Words that still fit. */
  fit: number;
  /** "cat": counted among the category's words; "dict": among all the language's words; "freq": just a common letter. */
  from: "cat" | "dict" | "freq";
};

/** Letter frequency (share of words containing it) for a list, most common first. */
export function letterOrder(words: readonly string[], locale: Locale): string[] {
  const n = new Map<string, number>();
  for (const w of words) for (const ch of new Set(letters(w).map(guessKey))) n.set(ch, (n.get(ch) ?? 0) + 1);
  const keys = [...new Set(Array.from(alphabet[locale]).map(guessKey))];
  return keys.sort((a, b) => (n.get(b) ?? 0) - (n.get(a) ?? 0));
}

/**
 * "Teach me": the letter found in the most words that still fit the pattern and the misses. Words of the
 * shown category count first; if none fits (a word typed by a friend), every word of the language; if still
 * none, the most common letter not tried yet.
 */
export function suggest(
  pat: readonly (string | null)[],
  guessed: readonly string[],
  catWords: readonly string[],
  dict: readonly string[],
  order: readonly string[],
): Suggestion | null {
  const g = new Set(guessed);
  const open = order.filter((ch) => !g.has(ch));
  if (!open.length || pat.every(Boolean)) return null;
  const rank = new Map(order.map((ch, i) => [ch, i]));
  const tryList = (list: readonly string[], from: "cat" | "dict"): Suggestion | null => {
    const pool = [...new Set(list)].filter((w) => fits(w, pat, g));
    if (!pool.length) return null;
    let best: Suggestion | null = null;
    for (const ch of open) {
      const have = pool.filter((w) => letters(w).some((c) => guessKey(c) === ch)).length;
      if (!have) continue;
      if (!best || have > best.have || (have === best.have && (rank.get(ch) ?? 99) < (rank.get(best.letter) ?? 99)))
        best = { letter: ch, have, fit: pool.length, from };
    }
    return best;
  };
  return tryList(catWords, "cat") ?? tryList(dict, "dict") ?? { letter: open[0], have: 0, fit: 0, from: "freq" };
}

export type WordPick = { catId: string; cat: string; word: string };

/** Fisher–Yates with a seeded generator. */
export function shuffled<T>(xs: readonly T[], rand: () => number): T[] {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** First day of the daily order. A new order (changed lists) must start from a later date, never today. */
const DAILY_FROM = Date.UTC(2026, 10, 6);

/**
 * Today's word: every word of the Daily list in a shuffled order per round, one a day, so a word comes
 * back only after all the others have been played (and never two days running across rounds).
 */
export function dailyIndex(n: number, locale: Locale, day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  const idx = Math.round((Date.UTC(y, m - 1, d) - DAILY_FROM) / 86_400_000);
  const round = Math.floor(idx / n);
  const order = (r: number) => shuffled(Array.from({ length: n }, (_, i) => i), mulberry32(hashSeed(`hangman-${locale}-round-${r}`)));
  const cur = order(round);
  if (n > 1 && cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return cur[((idx % n) + n) % n];
}

/** A random word: a category first (so big categories don't crowd out small ones), then a word in it. */
export function randomPick(
  cats: readonly { id: string; name: string; words: readonly string[] }[],
  rand: () => number,
  avoid: readonly string[] = [],
): WordPick {
  const skip = new Set(avoid);
  for (let tries = 0; tries < 40; tries++) {
    const c = cats[Math.floor(rand() * cats.length)];
    const fresh = c.words.filter((w) => !skip.has(w));
    if (!fresh.length) continue;
    return { catId: c.id, cat: c.name, word: fresh[Math.floor(rand() * fresh.length)] };
  }
  const c = cats[Math.floor(rand() * cats.length)];
  return { catId: c.id, cat: c.name, word: c.words[Math.floor(rand() * c.words.length)] };
}
