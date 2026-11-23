/**
 * Word Chain (끝말잇기 / しりとり) rules. Pure TypeScript, no browser APIs.
 *
 * Each word must start with the end of the word before it: the last syllable in Korean (with 두음법칙: 력 can be followed by
 * 역, 녀 by 여, 라 by 나 …), the last kana in Japanese (a long-vowel mark ー uses the kana before it, a small kana counts as its
 * big one, and a word ending in ん loses), the last letter elsewhere (accents don't matter; a Turkish word ending in ğ uses
 * the letter before it). Words come from the game's dictionary (`words/<locale>.json`, most common first), at least two
 * syllables / kana or three letters, never twice in one chain. On Easy and Normal a word nobody could follow (no word in the
 * dictionary starts with its end) is refused; Hard allows it, so Hops can finish you with one.
 */

import type { Locale } from "@/lib/i18n";
import { romaji, flushRomaji, toHiragana } from "../shared/kana";

export type Level = "easy" | "medium" | "hard";
/** A turn's time on the incense stick. */
export const TURN_MS = 15_000;
/** The Daily: as many words as you can chain alone in this long. */
export const DAILY_MS = 60_000;

const HANGUL0 = 0xac00;
const isSyl = (c: string) => c >= "가" && c <= "힣";
/** 두음법칙: the starts a syllable also allows (ㄹ → ㄴ / ㅇ, ㄴ → ㅇ before i-like vowels). */
export function dueum(ch: string): string | null {
  if (!isSyl(ch)) return null;
  const c = ch.charCodeAt(0) - HANGUL0;
  const cho = Math.floor(c / 588);
  const jung = Math.floor((c % 588) / 28);
  const rest = c % 588;
  // ㅑ ㅕ ㅖ ㅛ ㅠ ㅣ
  const iLike = [2, 6, 7, 12, 17, 20].includes(jung);
  if (cho === 5) return String.fromCharCode(HANGUL0 + (iLike ? 11 : 2) * 588 + rest);
  if (cho === 2 && iLike) return String.fromCharCode(HANGUL0 + 11 * 588 + rest);
  return null;
}

const SMALL: Record<string, string> = { ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お", っ: "つ", ゃ: "や", ゅ: "ゆ", ょ: "よ", ゎ: "わ", ゕ: "か", ゖ: "け" };

/** Plain letters to compare: lower case in the language's own way, accents off (Latin scripts only). */
export function fold(locale: Locale, s: string): string {
  let w = s.trim();
  if (locale === "tr") w = w.replace(/I/g, "ı").replace(/İ/g, "i");
  w = w.toLocaleLowerCase(locale);
  if (locale === "ko") return w.replace(/\s+/g, "");
  if (locale === "ja") return toHiragana(w.replace(/\s+/g, ""));
  return w
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/ł/g, "l");
}

/** What a typed answer becomes: Japanese romaji turned into hiragana, everything else lower case and trimmed. */
export function normalize(locale: Locale, raw: string): string {
  let w = raw.trim().replace(/\s+/g, "");
  if (locale === "ja") {
    w = toHiragana(w.toLowerCase());
    if (/[a-z]/.test(w)) {
      let out = "";
      let buf = "";
      for (const ch of w) {
        if (ch < "a" || ch > "z") {
          out += flushRomaji(buf).join("") + ch;
          buf = "";
          continue;
        }
        const r = romaji(buf, ch);
        out += r.out.join("");
        buf = r.buf;
      }
      w = out + flushRomaji(buf).join("");
    }
    return w;
  }
  if (locale === "tr") w = w.replace(/I/g, "ı").replace(/İ/g, "i");
  return w.toLocaleLowerCase(locale);
}

/** The end of a word the next one must start with (one syllable, kana or letter). */
export function endOf(locale: Locale, word: string): string {
  const chars = Array.from(locale === "ko" || locale === "ja" ? word : fold(locale, word));
  let i = chars.length - 1;
  if (locale === "ja") {
    while (i > 0 && chars[i] === "ー") i--;
    return SMALL[chars[i]] ?? chars[i];
  }
  if (locale === "tr" && chars[i] === "g" && word.endsWith("ğ") && i > 0) i--;
  while (i > 0 && !/\p{L}/u.test(chars[i])) i--;
  return chars[i];
}
/** The start of a word, compared the same way. */
export function startOf(locale: Locale, word: string): string {
  const c = Array.from(locale === "ko" || locale === "ja" ? word : fold(locale, word))[0] ?? "";
  return locale === "ja" ? (SMALL[c] ?? c) : c;
}
/** Starts that may follow this end (Korean adds the 두음법칙 one). */
export function startsFor(locale: Locale, end: string): string[] {
  if (locale !== "ko") return [end];
  const d = dueum(end);
  return d ? [end, d] : [end];
}
export const loses = (locale: Locale, word: string) => locale === "ja" && word.endsWith("ん");
/** Long enough to count: two syllables or kana in Korean and Japanese, three letters elsewhere. */
export const longEnough = (locale: Locale, word: string) => Array.from(word).length >= (locale === "ko" || locale === "ja" ? 2 : 3);

/** A language's dictionary, indexed by start for Hops and by spelling for checking. */
export type Dict = { lang: Locale; words: string[]; has: Set<string>; byStart: Map<string, number[]> };
export function makeDict(locale: Locale, words: string[]): Dict {
  const has = new Set<string>();
  const byStart = new Map<string, number[]>();
  words.forEach((w, i) => {
    has.add(locale === "ko" || locale === "ja" ? w : fold(locale, w));
    const s = startOf(locale, w);
    const list = byStart.get(s);
    if (list) list.push(i);
    else byStart.set(s, [i]);
  });
  return { lang: locale, words, has, byStart };
}
/** How a word is kept in the used set (folded, so "Café" and "cafe" are the same word). */
export const wordKey = (locale: Locale, w: string) => (locale === "ko" || locale === "ja" ? w : fold(locale, w));
const key = wordKey;

export type Verdict = "ok" | "short" | "start" | "used" | "unknown" | "dead";

/** Is `word` a good next word after `prev` (null = the first word)? */
export function judge(locale: Locale, dict: Dict, used: Set<string>, prev: string | null, word: string, level: Level): Verdict {
  if (!longEnough(locale, word)) return "short";
  if (prev && !startsFor(locale, endOf(locale, prev)).includes(startOf(locale, word))) return "start";
  if (used.has(key(locale, word))) return "used";
  if (!dict.has.has(key(locale, word))) return "unknown";
  // a word nobody could follow ends the game at once: only Hard allows that (Japanese ん words lose for the one who plays them)
  if (level !== "hard" && !loses(locale, word) && !canFollow(locale, dict, used, word)) return "dead";
  return "ok";
}

/** Is there any word left to follow `word`? */
export function canFollow(locale: Locale, dict: Dict, used: Set<string>, word: string): boolean {
  for (const s of startsFor(locale, endOf(locale, word)))
    for (const i of dict.byStart.get(s) ?? []) {
      const w = dict.words[i];
      if (w !== word && !used.has(key(locale, w)) && longEnough(locale, w) && !loses(locale, w)) return true;
    }
  return false;
}

/**
 * Hops' word: from the most common part of the dictionary (Easy 2,500 words, Normal 8,000, Hard all), never a short function
 * word, never one ending in ん. Easy and Normal sometimes miss even when a word exists (Hops "can't think of one"); Hard picks
 * the word whose end leaves you the fewest answers.
 */
export function hopsWord(locale: Locale, dict: Dict, used: Set<string>, prev: string | null, level: Level, rand: () => number): string | null {
  const reach = level === "easy" ? 2500 : level === "medium" ? 8000 : dict.words.length;
  const minLen = locale === "ko" || locale === "ja" ? 2 : 4;
  const options: string[] = [];
  const starts = prev ? startsFor(locale, endOf(locale, prev)) : null;
  const pool = starts ? starts.flatMap((s) => dict.byStart.get(s) ?? []) : Array.from({ length: Math.min(reach, 400) }, (_, i) => i);
  for (const i of pool) {
    if (i >= reach || i < 60) continue;
    const w = dict.words[i];
    if (Array.from(w).length < minLen || used.has(key(locale, w)) || loses(locale, w)) continue;
    if (level !== "hard" && !canFollow(locale, dict, new Set([...used, key(locale, w)]), w)) continue;
    options.push(w);
  }
  if (!options.length) return null;
  const forget = level === "easy" ? 0.07 : level === "medium" ? 0.025 : 0;
  if (prev && rand() < forget) return null;
  if (level === "hard") {
    // the fewest follow-ups for the player (counted over a sample, to stay quick)
    let best = options[0];
    let fewest = Infinity;
    for (let k = 0; k < Math.min(40, options.length); k++) {
      const w = options[Math.floor(rand() * options.length)];
      const n = startsFor(locale, endOf(locale, w)).reduce((a, s) => a + (dict.byStart.get(s)?.length ?? 0), 0);
      if (n < fewest) {
        fewest = n;
        best = w;
      }
    }
    return best;
  }
  return options[Math.floor(rand() * Math.min(options.length, level === "easy" ? 30 : 80))];
}

/** Points for a word: its length, a little more for long ones (the seal gets bigger). */
export const pointsOf = (word: string) => {
  const n = Array.from(word).length;
  return n * 10 + Math.max(0, n - 5) * 10;
};

/** A seeded start word for the Daily (the same for everyone in a language): a common word that's easy to follow. */
export function dailyStart(locale: Locale, dict: Dict, seed: number): string {
  let s = seed >>> 0;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let tries = 0; tries < 400; tries++) {
    const i = 60 + Math.floor(rand() * Math.min(2000, dict.words.length - 60));
    const w = dict.words[i];
    if (Array.from(w).length >= (locale === "ko" || locale === "ja" ? 2 : 4) && !loses(locale, w) && canFollow(locale, dict, new Set(), w)) return w;
  }
  return dict.words[100];
}
