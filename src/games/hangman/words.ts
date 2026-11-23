import type { Locale } from "@/lib/i18n";
import { kidsThemes } from "../wordsearch/kidsThemes";
import { moreThemes } from "../wordsearch/moreThemes";
import { themes } from "../wordsearch/words";
import { DAILY_LEVEL, letters, toWord, type Level, type WordPick } from "./engine";

/**
 * Hangman's words come from Word Search's themes (the category is the hint) and, for Medium, from Word
 * Guess's everyday five-letter words. All are brought into the game's alphabet with `toWord`.
 */
export type Category = { id: string; name: string; words: string[] };

/** The category name for Word Guess's everyday words. */
export const EVERYDAY: Record<Locale, string> = {
  en: "Everyday words",
  es: "Palabras de cada día",
  pt: "Palavras do dia a dia",
  tr: "Gündelik kelimeler",
  fr: "Mots de tous les jours",
  de: "Alltagswörter",
  it: "Parole di tutti i giorni",
  pl: "Słowa na co dzień",
  nl: "Alledaagse woorden",
  sv: "Vardagsord",
  ja: "身近な言葉",
  ko: "일상 단어",
};
export const EVERYDAY_ID = "everyday";

const clean = (ws: readonly string[], l: Locale) => [...new Set(ws.map((w) => toWord(w, l)).filter((w): w is string => !!w))];
const len = (w: string) => letters(w).length;

/** Same-named themes (e.g. Fruit in both lists) become one category. */
function merge(list: Category[]): Category[] {
  const out: Category[] = [];
  for (const c of list) {
    const same = out.find((x) => x.name === c.name);
    if (same) same.words = [...new Set([...same.words, ...c.words])];
    else out.push({ ...c, words: [...c.words] });
  }
  return out;
}

const cache = new Map<string, Category[]>();

/** Rare letters for a language: the eight found in the fewest theme words. */
function rareLetters(l: Locale): Set<string> {
  const n = new Map<string, number>();
  for (const t of [...themes[l], ...moreThemes[l]]) for (const w of clean(t.words, l)) for (const ch of new Set(letters(w))) n.set(ch, (n.get(ch) ?? 0) + 1);
  return new Set([...n.entries()].sort((a, b) => a[1] - b[1]).slice(0, 8).map(([ch]) => ch));
}

/**
 * The categories for a level (theme words only, so the Daily and online races never depend on a list
 * loaded later):
 * - Easy: short, common words (4 to 6 letters), the children's themes first;
 * - Medium: 5 to 9 letters;
 * - Hard: long words (7 letters or more), or 5 and 6 letters with a rare letter in them.
 */
export function themeCategories(l: Locale, level: Level): Category[] {
  const key = `${l}-${level}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const main = [...themes[l], ...moreThemes[l]].map((t) => ({ id: t.id, name: t.name, words: clean(t.words, l) }));
  let cats: Category[];
  if (level === "easy") {
    const kids = kidsThemes[l].map((t) => ({ id: `k-${t.id}`, name: t.name, words: clean(t.words, l).filter((w) => len(w) >= 4) }));
    const short = main.map((c) => ({ ...c, words: c.words.filter((w) => len(w) >= 4 && len(w) <= 6) }));
    cats = merge([...kids, ...short]).filter((c) => c.words.length >= 4);
  } else if (level === "medium") {
    cats = main.map((c) => ({ ...c, words: c.words.filter((w) => len(w) >= 5 && len(w) <= 9) })).filter((c) => c.words.length >= 4);
  } else {
    const rare = rareLetters(l);
    cats = main
      .map((c) => ({ ...c, words: c.words.filter((w) => len(w) >= 7 || (len(w) >= 5 && letters(w).some((ch) => rare.has(ch)))) }))
      .filter((c) => c.words.length >= 4);
  }
  cache.set(key, cats);
  return cats;
}

/** Categories to play at a level; Medium also gets the everyday words (the more common half of Word Guess's list). */
export function playCategories(l: Locale, level: Level, everyday: readonly string[] | null): Category[] {
  const cats = themeCategories(l, level);
  if (level !== "medium" || !everyday?.length) return cats;
  const words = clean(everyday.slice(0, Math.max(150, Math.floor(everyday.length / 2))), l);
  return [...cats, { id: EVERYDAY_ID, name: EVERYDAY[l], words }];
}

/** The Daily list: every Medium theme word once, in list order. */
export function dailyList(l: Locale): WordPick[] {
  const seen = new Set<string>();
  const out: WordPick[] = [];
  for (const c of themeCategories(l, DAILY_LEVEL))
    for (const w of c.words) {
      if (seen.has(w)) continue;
      seen.add(w);
      out.push({ catId: c.id, cat: c.name, word: w });
    }
  return out;
}

/** Every word the game knows in a language (for "Teach me" when the category doesn't help). */
export function allWords(l: Locale, everyday: readonly string[] | null): string[] {
  const ws = [...themes[l], ...moreThemes[l], ...kidsThemes[l]].flatMap((t) => clean(t.words, l));
  return [...new Set([...ws, ...clean(everyday ?? [], l)])];
}

/** Every word of a category at any level, so "Teach me" knows the whole category. */
export function categoryWords(l: Locale, catId: string, everyday: readonly string[] | null): string[] {
  if (catId === EVERYDAY_ID) return clean(everyday ?? [], l);
  const out = new Set<string>();
  for (const lv of ["easy", "medium", "hard"] as const) {
    const cat = themeCategories(l, lv).find((c) => c.id === catId);
    if (!cat) continue;
    // an Easy category may merge a kids' theme with a main one of the same name
    for (const c of themeCategories(l, lv).filter((x) => x.name === cat.name)) c.words.forEach((w) => out.add(w));
  }
  // the full theme as well (words of other lengths than this level's)
  const raw = [...themes[l], ...moreThemes[l]].find((t) => t.id === catId) ?? kidsThemes[l].find((t) => `k-${t.id}` === catId);
  if (raw) clean(raw.words, l).forEach((w) => out.add(w));
  return [...out];
}
