import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { alphabet } from "../wordguess/engine";
import { toHiragana } from "../shared/kana";
import { toJamo } from "../shared/hangul";

/**
 * Word Ladder: turn the start word into the target word by changing one letter at a time, and every
 * step has to be a real word (COLD → CORD → CARD → WARD → WARM).
 *
 * Words are written like Word Guess writes them (upper case in each language's own alphabet: es keeps Ñ,
 * de keeps Ä Ö Ü, tr uses the Turkish letters, fr and pt drop accents).
 *
 * The word lists and puzzles are built offline by scripts/wordladder-words.py, one file per language and
 * length: every accepted word (common words first, most used first), how many of them count as common,
 * which may start or end a ladder, and puzzles whose shortest route over all accepted words is exactly
 * their par and can be walked on common words alone.
 */

/** Any typed word in the game's alphabet (like Word Guess's normalizeWord, for any length), or null. */
export function normalize(w: string, locale: Locale): string | null {
  let u: string;
  if (locale === "tr") u = w.toLocaleUpperCase("tr").replace(/Â/g, "A").replace(/Î/g, "İ").replace(/Û/g, "U");
  else if (locale === "pl") u = w.toLocaleUpperCase("pl");
  else if (locale === "de") {
    if (/ß/.test(w)) return null;
    u = w.toUpperCase();
  } else if (locale === "es")
    u = w
      .toUpperCase()
      .replace(/Ñ/g, "\u0001")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\u0001/g, "Ñ");
  else if (locale === "sv")
    u = w
      .toUpperCase()
      .replace(/Å/g, "\u0001")
      .replace(/Ä/g, "\u0002")
      .replace(/Ö/g, "\u0003")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\u0001/g, "Å")
      .replace(/\u0002/g, "Ä")
      .replace(/\u0003/g, "Ö");
  // Japanese plays in hiragana: katakana typed by an IME becomes hiragana
  else if (locale === "ja") u = toHiragana(w.trim());
  // Korean ladders change one jamo a step (사랑 → 사람): words are kept as basic jamo
  else if (locale === "ko") u = toJamo(w.trim());
  else u = w.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  u = u.normalize("NFC");
  const a = Array.from(u);
  return a.length && a.every((c) => alphabet[locale].includes(c)) ? u : null;
}

export type Level = "easy" | "medium" | "hard";
export const LEN_OF: Record<Level, number> = { easy: 3, medium: 4, hard: 5 };

export type WordData = {
  words: string[];
  common: number;
  answers: number[];
  /** [start index, target index, par] */
  puzzles: [number, number, number][];
};

export type Puzzle = { start: string; target: string; par: number };

export const letters = (w: string) => Array.from(w);

/** A language's words of one length, with quick lookups. */
export class Dict {
  readonly words: string[];
  readonly common: number;
  readonly len: number;
  private readonly rank = new Map<string, number>();
  /** Each word's neighbours (indexes of the words one letter away), built the first time they're needed. */
  private adj: number[][] | null = null;
  constructor(
    readonly locale: Locale,
    readonly data: WordData,
  ) {
    this.words = data.words;
    this.common = data.common;
    this.len = letters(data.words[0] ?? "").length;
    data.words.forEach((w, i) => this.rank.set(w, i));
  }
  has(w: string) {
    return this.rank.has(w);
  }
  /** Smaller is more common; words we don't know rank last. */
  rankOf(w: string) {
    return this.rank.get(w) ?? Number.MAX_SAFE_INTEGER;
  }
  isCommon(w: string) {
    return this.rankOf(w) < this.common;
  }
  /** The word with each letter blanked out in turn: COLD → _OLD, C_LD, CO_D, COL_ (every letter we use is one UTF-16 unit). */
  private patterns(w: string): string[] {
    const out: string[] = [];
    for (let i = 0; i < w.length; i++) out.push(w.slice(0, i) + "_" + w.slice(i + 1));
    return out;
  }
  private graph(): number[][] {
    if (this.adj) return this.adj;
    const buckets = new Map<string, number[]>();
    const keys = this.words.map((w) => this.patterns(w));
    keys.forEach((ks, i) => {
      for (const k of ks) {
        const b = buckets.get(k);
        if (b) b.push(i);
        else buckets.set(k, [i]);
      }
    });
    this.adj = keys.map((ks, i) => ks.flatMap((k) => (buckets.get(k) ?? []).filter((j) => j !== i)));
    return this.adj;
  }
  /** Every accepted word one letter away. */
  neighbors(w: string): string[] {
    const i = this.rank.get(w);
    if (i !== undefined) return this.graph()[i].map((j) => this.words[j]);
    // a word we don't know: try every letter in every spot
    const out: string[] = [];
    const a = letters(w);
    for (let p = 0; p < a.length; p++) {
      const was = a[p];
      for (const c of letters(alphabet[this.locale])) {
        if (c === was) continue;
        a[p] = c;
        const v = a.join("");
        if (this.rank.has(v)) out.push(v);
      }
      a[p] = was;
    }
    return out;
  }
  /** Steps from every word to word `t` (by index; -1 = can't get there), over all or only common words. */
  stepsTo(t: number, common = false): Int32Array {
    const g = this.graph();
    const dist = new Int32Array(this.words.length).fill(-1);
    dist[t] = 0;
    let frontier = [t];
    while (frontier.length) {
      const next: number[] = [];
      for (const i of frontier)
        for (const j of g[i])
          if (dist[j] < 0 && (!common || j < this.common)) {
            dist[j] = dist[i] + 1;
            next.push(j);
          }
      frontier = next;
    }
    return dist;
  }
  puzzle(i: number): Puzzle {
    const [s, t, par] = this.data.puzzles[i];
    return { start: this.words[s], target: this.words[t], par };
  }
}

/**
 * How many steps every word is from `target` (words that can't reach it are left out). With `common`,
 * only routes over common words count.
 */
export function distancesTo(dict: Dict, target: string, common = false): Map<string, number> {
  const dist = new Map<string, number>();
  const t = dict.has(target) ? dict.rankOf(target) : -1;
  if (t < 0) return dist;
  dict.stepsTo(t, common).forEach((d, i) => {
    if (d >= 0) dist.set(dict.words[i], d);
  });
  return dist;
}

/** Both distance maps a ladder needs: over every word, and over common words only. */
export type Distances = { all: Map<string, number>; common: Map<string, number> };
export const distances = (dict: Dict, target: string): Distances => ({
  all: distancesTo(dict, target),
  common: distancesTo(dict, target, true),
});

/** Where two words of the same length differ. */
export function changed(a: string, b: string): number[] {
  const x = letters(a);
  const y = letters(b);
  const out: number[] = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) out.push(i);
  return out;
}

export type StepError = "short" | "same" | "many" | "word";

/** Can `next` follow `prev`? null if it can, else why not. */
export function checkStep(prev: string, next: string, dict: Dict): StepError | null {
  if (letters(next).length !== letters(prev).length) return "short";
  const d = changed(prev, next);
  if (!d.length) return "same";
  if (d.length > 1) return "many";
  if (!dict.has(next)) return "word";
  return null;
}

/**
 * The next word on a shortest route from `cur` to the target. Hops keeps to common words: he prefers a step
 * from which a route of common words of the same length goes on, then the most common word.
 */
export function nextStep(dict: Dict, dist: Distances, cur: string): string | null {
  const d = dist.all.get(cur);
  if (d === undefined || d === 0) return null;
  let best: string | null = null;
  let bestKey = Infinity;
  for (const v of dict.neighbors(cur)) {
    if (dist.all.get(v) !== d - 1) continue;
    const key = (dist.common.get(v) === d - 1 ? 0 : 1e9) + dict.rankOf(v);
    if (key < bestKey) {
      bestKey = key;
      best = v;
    }
  }
  return best;
}

/** A whole shortest route from `cur` to the target (cur first). */
export function route(dict: Dict, dist: Distances, cur: string): string[] {
  const out = [cur];
  let w: string | null = cur;
  while (w && (dist.all.get(w) ?? 0) > 0) {
    w = nextStep(dict, dist, w);
    if (w) out.push(w);
  }
  return out;
}

/** A practice puzzle, not the one just played. */
export function randomPuzzle(dict: Dict, rand: () => number = Math.random, avoid?: Puzzle | null): Puzzle {
  const n = dict.data.puzzles.length;
  let i = Math.floor(rand() * n);
  let p = dict.puzzle(i);
  if (avoid && n > 1 && p.start === avoid.start && p.target === avoid.target) {
    i = (i + 1) % n;
    p = dict.puzzle(i);
  }
  return p;
}

/** The Daily is a 4-letter (Medium) ladder. */
export const DAILY_LEVEL: Level = "medium";

/**
 * Today's ladder: the language's puzzles in a shuffled order per round, one a day, so a ladder
 * comes back only after every other one has been played. A new list order should start from a
 * future date so today's ladder never changes mid-day.
 */
export function dailyIndex(n: number, locale: Locale, day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  const idx = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 10, 1)) / 86_400_000);
  const round = Math.floor(idx / n);
  const order = (r: number) => {
    const a = Array.from({ length: n }, (_, i) => i);
    const rand = mulberry32(hashSeed(`wordladder-${locale}-round-${r}`));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const cur = order(round);
  // never the same ladder two days running across rounds
  if (n > 1 && cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return cur[((idx % n) + n) % n];
}

/** Stars: par earns 3, up to two extra steps 2, more 1; every revealed step costs one (at least 1 star). */
export function starsFor(steps: number, par: number, reveals: number): number {
  const base = steps <= par ? 3 : steps <= par + 2 ? 2 : 1;
  return Math.max(1, base - reveals);
}

/** Race progress: letters already matching the target, as a share (never 100 until it's reached). */
export function closeness(word: string, target: string): number {
  const a = letters(word);
  const b = letters(target);
  if (!b.length) return 0;
  return Math.round((a.filter((ch, i) => ch === b[i]).length / b.length) * 100);
}
