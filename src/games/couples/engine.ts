import type { Locale } from "@/lib/i18n";
import type { DeckMeta, Item } from "./types";

/** A card in a game: which item, and whether the two options swap sides (guess decks with two options). */
export type Round = { id: number; flip: boolean };

/** The texts of an item in `locale` (English when a line is missing). */
export function textsOf(item: Item, locale: Locale): string[] {
  const l = item.t[locale];
  return l && l.length === item.t.en.length ? l : item.t.en;
}

/** The prompt of a card. */
export const promptOf = (item: Item, locale: Locale) => textsOf(item, locale)[0];

/** The answers of a guess card in `locale`: the deck's own labels, or the lines after the prompt. */
export function labelsOf(meta: DeckMeta, item: Item, locale: Locale): string[] {
  return meta.opts ? meta.opts[locale] : textsOf(item, locale).slice(1);
}

/** Number of answers of a guess card. */
export const optionCount = (meta: DeckMeta, item: Item) => (meta.opts ? meta.opts.en.length : item.t.en.length - 1);

export type Opt = { text: string; pic: string | null; side: number };

/** The answers of a guess card as shown, left to right, with their pictures. */
export function optionsOf(meta: DeckMeta, item: Item, locale: Locale, flip: boolean): Opt[] {
  const labels = labelsOf(meta, item, locale);
  const out: Opt[] = labels.map((text, k) => ({ text, pic: item.pic?.[k] ?? meta.optPics?.[k] ?? null, side: k }));
  return flip && out.length === 2 ? [out[1], out[0]] : out;
}

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * `n` cards for a game: from one pack (or all for "mix"), never twice, unseen ones first (`avoid` is
 * the most recent first). Fixed decks keep the order of the file.
 */
export function pickRounds(items: Item[], fixed: boolean, pack: string, n: number, rand: () => number, avoid: number[] = []): Round[] {
  const pool = items.map((_, i) => i).filter((i) => pack === "mix" || items[i].p === pack);
  if (fixed) return pool.slice(0, n).map((id) => ({ id, flip: false }));
  const rank = (i: number) => {
    const k = avoid.indexOf(i);
    return k < 0 ? Infinity : k;
  };
  const fresh = shuffle(pool.filter((i) => rank(i) === Infinity), rand);
  const old = pool.filter((i) => rank(i) !== Infinity).sort((a, b) => rank(b) - rank(a));
  const ids = shuffle([...fresh, ...old].slice(0, n), rand);
  return ids.map((id) => ({ id, flip: rand() < 0.5 }));
}

/* ---- scoring (guess decks): each player scores a point for guessing the other's answer ---- */
export type Band = "top" | "good" | "mid" | "low";
export function bandOf(correct: number, total: number): Band {
  const r = total ? correct / total : 0;
  return r >= 0.8 ? "top" : r >= 0.6 ? "good" : r >= 0.35 ? "mid" : "low";
}

/** Pick a line from a pool, one that wasn't just used (`seen` holds recent indexes). */
export function pickLine<T>(pool: T[], rand: () => number, seen: number[]): { line: T; i: number } {
  const free = pool.map((_, i) => i).filter((i) => !seen.includes(i));
  const from = free.length ? free : pool.map((_, i) => i);
  const i = from[Math.floor(rand() * from.length)];
  return { line: pool[i], i };
}

/** A card where the answers differed and both guessed wrong: worth talking about. */
export function talkAbout(picks: [number[], number[]], guesses: [number[], number[]]): number | null {
  const n = picks[0].length;
  for (let i = 0; i < n; i++) if (picks[0][i] !== picks[1][i] && guesses[0][i] !== picks[1][i] && guesses[1][i] !== picks[0][i]) return i;
  for (let i = 0; i < n; i++) if (picks[0][i] !== picks[1][i]) return i;
  return null;
}

/** The pack where the two of you matched most (or null if none matched), for the end card. */
export function bestPack(items: Item[], rounds: Round[], same: boolean[]): { pack: string; all: boolean } | null {
  const by = new Map<string, { n: number; k: number }>();
  rounds.forEach((r, i) => {
    const p = items[r.id].p;
    const e = by.get(p) ?? { n: 0, k: 0 };
    e.n++;
    if (same[i]) e.k++;
    by.set(p, e);
  });
  let best: { pack: string; k: number; n: number } | null = null;
  for (const [pack, e] of by) if (e.k > 0 && (!best || e.k / e.n > best.k / best.n || (e.k / e.n === best.k / best.n && e.k > best.k))) best = { pack, ...e };
  return best ? { pack: best.pack, all: best.k === best.n && best.n > 1 } : null;
}
