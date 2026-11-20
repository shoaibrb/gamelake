// Word Hive: seven letters, the first is the centre. Words of MIN letters or more (three kana in Japanese), using only
// the hive's letters and always the centre; letters may repeat. Lists in words/<locale>.json (scripts/wordhive-words.py).
import type { Locale } from "@/lib/i18n";
import { normalizeKey } from "../wordguess/engine";
import { toJamo } from "../shared/hangul";

export type HiveData = { words: string[]; puzzles: [string, number[]][] };
export type Hive = { letters: string[]; centre: string; answers: string[]; total: number };

export const minLen = (l: Locale) => (l === "ja" ? 3 : 4);
const SMALL: Record<string, string> = { ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お", っ: "つ", ゃ: "や", ゅ: "ゆ", ょ: "よ", ゎ: "わ" };

/** A typed word in the hive's own spelling (upper case, accents folded as in Word Guess; small kana as big ones). */
export function norm(w: string, locale: Locale): string | null {
  // letter by letter: normalizeWord only takes 5-letter words (Word Guess), and the hive's words are any length
  let u = "";
  // Korean hives are seven jamo: a typed syllable is split first (선택 → ㅅㅓㄴㅌㅐㄱ → ㅅㅓㄴㅌㅏㅣㄱ)
  for (const ch of locale === "ko" ? toJamo(w) : w) {
    const k = normalizeKey(ch, locale);
    if (!k) return null;
    u += locale === "ja" ? (SMALL[k] ?? k) : k;
  }
  return u || null;
}

export function hiveOf(d: HiveData, i: number): Hive {
  const [ls, idx] = d.puzzles[i];
  const letters = [...ls];
  const answers = idx.map((k) => d.words[k]);
  const h = { letters, centre: letters[0], answers, total: 0 };
  h.total = answers.reduce((s, w) => s + points(h, w), 0);
  return h;
}

export const isPangram = (h: Hive, w: string) => h.letters.every((ch) => w.includes(ch));
export function points(h: Hive, w: string): number {
  const len = [...w].length;
  // the shortest words (4 letters, 3 kana) are worth one point, longer ones a point a letter
  const min = /[\u3040-\u309f]/.test(h.centre) ? 3 : 4;
  const base = len <= min ? 1 : len;
  return base + (isPangram(h, w) ? 7 : 0);
}

export type Verdict = "ok" | "short" | "centre" | "letters" | "unknown" | "found";
export function judge(h: Hive, w: string, found: string[], locale: Locale): Verdict {
  const chars = [...w];
  if (chars.length < minLen(locale)) return "short";
  if (chars.some((ch) => !h.letters.includes(ch))) return "letters";
  if (!chars.includes(h.centre)) return "centre";
  if (found.includes(w)) return "found";
  return h.answers.includes(w) ? "ok" : "unknown";
}

/** Rank thresholds as a share of all the points (the last one is every word). */
export const RANKS = [0, 0.05, 0.12, 0.22, 0.35, 0.5, 0.7, 1];
export const DONE_RANK = 5; // reaching this rank finishes the round for the boards (you can play on)
export function rankOf(h: Hive, score: number): number {
  let r = 0;
  for (let k = 0; k < RANKS.length; k++) if (score >= Math.ceil(RANKS[k] * h.total)) r = k;
  return r;
}
export const pointsFor = (h: Hive, rank: number) => Math.ceil(RANKS[rank] * h.total);

/** Teach me: a word still to find, with how it starts (longest first on Hard, shortest first otherwise). */
export function hint(h: Hive, found: string[]): { word: string; start: string; len: number } | null {
  const left = h.answers.filter((w) => !found.includes(w));
  if (!left.length) return null;
  left.sort((a, b) => [...a].length - [...b].length);
  const w = left[Math.floor(left.length * 0.25)];
  const chars = [...w];
  return { word: w, start: chars.slice(0, 2).join(""), len: chars.length };
}

/** The daily hive: every puzzle once per round, shuffled per round. */
export function dailyIndex(key: string, n: number, from: string): number {
  const [y, mo, d] = key.split("-").map(Number);
  const [y0, m0, d0] = from.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y0, m0 - 1, d0)) / 86_400_000));
  const round = Math.floor(day / n);
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = (round * 2654435761 + 97) >>> 0;
  for (let i = n - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[day % n];
}
