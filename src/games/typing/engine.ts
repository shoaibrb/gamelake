/**
 * Typing Practice (타자연습): the rules shared by the page and the online table. Text is typed into a real text box through
 * the player's own keyboard and input method, so Korean goes through the Korean IME and Japanese is typed as romaji (or kana
 * from a phone) against the sentence's reading. Speed is keystrokes a minute, the way Korean typing tests count 타수: a Hangul
 * syllable is the keys that type it on 두벌식, a Japanese kana the romaji letters, any other character one key. Latin
 * languages show it as words a minute (5 keystrokes = 1 word).
 */
import type { Locale } from "@/lib/i18n";
import { mulberry32, hashSeed } from "../minesweeper/engine";
import { toHiragana, romaji } from "../shared/kana";

export type Kind = "keys" | "words" | "short" | "long";
export const KINDS: Kind[] = ["keys", "words", "short", "long"];
/** A line to type: what is shown, and for Japanese the reading that is typed. */
export type Item = { t: string; r?: string };
export type Texts = { short: Item[]; long: Item[] };

/** Sentences in a Short run, a Daily and a Challenge. */
export const SHORT_RUN = 10;
export const DAILY_RUN = 5;
export const RACE_RUN = 3;
/** The Daily counts for the board only at this accuracy or better. */
export const BOARD_ACC = 0.95;
/** Faster than any typist on record (Korean 타수 included): pasted or scripted text, never on a board. Same number in the API. */
export const MAX_KPM = 1800;

// ---- keystrokes -------------------------------------------------------------------------------------------------------

const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
/** Keys a jamo takes on 두벌식: shifted doubles (ㄲ ㅆ ㅒ ㅖ) are one key, compound vowels and finals two. */
const TWO = "ㅘㅙㅚㅝㅞㅟㅢㄳㄵㄶㄺㄻㄼㄽㄾㄿㅀㅄ";
const jamoKeys = (j: string) => (j ? (TWO.includes(j) ? 2 : 1) : 0);

/** The 두벌식 keys of a Hangul syllable, in order: [jamo, shift] for the keyboard guide and the key count. */
export function hangulKeys(ch: string): string[] {
  const c = ch.charCodeAt(0) - 0xac00;
  if (c < 0 || c >= 11172) return [ch];
  const out: string[] = [];
  for (const j of [CHO[Math.floor(c / 588)], JUNG[Math.floor((c % 588) / 28)], JONG[c % 28]]) {
    if (!j) continue;
    out.push(...(TWO.includes(j) ? Array.from(SPLIT2[j]) : [j]));
  }
  return out;
}
const SPLIT2: Record<string, string> = {
  ㅘ: "ㅗㅏ", ㅙ: "ㅗㅐ", ㅚ: "ㅗㅣ", ㅝ: "ㅜㅓ", ㅞ: "ㅜㅔ", ㅟ: "ㅜㅣ", ㅢ: "ㅡㅣ",
  ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ",
};

// kana → the usual romaji (for the key count and the next-key guide; any spelling the romaji typer knows is accepted)
const KANA_ROWS: [string, string[]][] = [
  ["あいうえお", ["a", "i", "u", "e", "o"]], ["かきくけこ", ["ka", "ki", "ku", "ke", "ko"]], ["さしすせそ", ["sa", "shi", "su", "se", "so"]],
  ["たちつてと", ["ta", "chi", "tsu", "te", "to"]], ["なにぬねの", ["na", "ni", "nu", "ne", "no"]], ["はひふへほ", ["ha", "hi", "fu", "he", "ho"]],
  ["まみむめも", ["ma", "mi", "mu", "me", "mo"]], ["やゆよ", ["ya", "yu", "yo"]], ["らりるれろ", ["ra", "ri", "ru", "re", "ro"]], ["わを", ["wa", "wo"]],
  ["がぎぐげご", ["ga", "gi", "gu", "ge", "go"]], ["ざじずぜぞ", ["za", "ji", "zu", "ze", "zo"]], ["だぢづでど", ["da", "di", "du", "de", "do"]],
  ["ばびぶべぼ", ["ba", "bi", "bu", "be", "bo"]], ["ぱぴぷぺぽ", ["pa", "pi", "pu", "pe", "po"]], ["ぁぃぅぇぉ", ["xa", "xi", "xu", "xe", "xo"]],
  ["ゃゅょ", ["xya", "xyu", "xyo"]], ["ー", ["-"]],
];
const KANA: Record<string, string> = {};
for (const [k, r] of KANA_ROWS) Array.from(k).forEach((ch, i) => (KANA[ch] = r[i]));
const YOON: Record<string, string> = { ゃ: "a", ゅ: "u", ょ: "o" };

/** A kana reading → its usual romaji ("きょう" → "kyou", "がっこう" → "gakkou", "ほんや" → "hon'ya" typed as "nn"). */
export function toRomaji(reading: string): string {
  const a = Array.from(toHiragana(reading));
  let out = "";
  for (let i = 0; i < a.length; i++) {
    const ch = a[i];
    const next = a[i + 1];
    if (ch === "っ") {
      // the next kana's first consonant, doubled
      const r = next ? syl(next, a[i + 2]) : "";
      out += r && !"aiueo".includes(r[0]) ? r[0] : "xtu";
      continue;
    }
    if (ch === "ん") {
      const r = next ? syl(next, a[i + 2]) : "";
      out += !r || "aiueony".includes(r[0]) ? "nn" : "n";
      continue;
    }
    const r = syl(ch, next);
    out += r;
    if (next && YOON[next] && "きしちにひみりぎじぢびぴ".includes(ch)) i++;
  }
  return out;
}
/** One kana (with a following small ゃゅょ joined: きょ → kyo, しゃ → sha, じゅ → ju). */
function syl(ch: string, next?: string): string {
  const base = KANA[ch];
  if (base === undefined) return ch;
  if (next && YOON[next] && "きしちにひみりぎじぢびぴ".includes(ch)) {
    const v = YOON[next];
    if (ch === "し") return "sh" + v;
    if (ch === "ち") return "ch" + v;
    if (ch === "じ") return "j" + v;
    return base.slice(0, -1) + "y" + v;
  }
  return base;
}

/** Keys it takes to type a string in this language. */
export function keystrokes(locale: Locale, s: string): number {
  if (locale === "ja") return toRomaji(s).length;
  let n = 0;
  for (const ch of s) {
    if (locale === "ko" && ch >= "가" && ch <= "힣") n += hangulKeys(ch).length;
    else n += locale === "ko" && JUNG.includes(ch) ? jamoKeys(ch) : 1;
  }
  return n;
}

// ---- what the player typed ---------------------------------------------------------------------------------------------

/**
 * Japanese: whatever was typed (romaji, kana, katakana) → hiragana, plus the romaji still waiting to become a kana
 * ("ky" while typing きょ). Punctuation is not part of a reading, so it is dropped. Other languages pass through.
 */
export function normalize(locale: Locale, value: string, kind: Kind): { text: string; pending: string } {
  // phones' keyboards turn ' and " into curly quotes
  value = value.replace(/[‘’ʼ]/g, "'").replace(/[“”„«»]/g, '"').replace(/\u00a0/g, " ");
  if (locale !== "ja" || kind === "keys") return { text: value, pending: "" };
  let text = "";
  let buf = "";
  for (const ch of value) {
    if (ch === "-" || ch === "ー") {
      if (buf === "n") text += "ん";
      buf = "";
      text += "ー";
    } else if (/^[a-zA-Z]$/.test(ch)) {
      const r = romaji(buf, ch);
      text += r.out.join("");
      buf = r.buf;
    } else {
      if (buf === "n") text += "ん";
      buf = "";
      if (/[\s、。，．,.!?！？「」]/.test(ch)) continue;
      text += toHiragana(ch);
    }
  }
  return { text, pending: buf };
}

/** The line a player types against: Japanese types the reading, everything else the text itself. */
export const typedTarget = (locale: Locale, it: Item, kind: Kind) => (locale === "ja" && kind !== "keys" ? (it.r ?? it.t).replace(/\s+/g, "") : it.t);
/** Japanese words lines are typed without spaces (a space would start the input method's kanji conversion); these are
 *  the places in the typed target where a word starts, so the paper can still show the gaps. */
export function wordStarts(locale: Locale, it: Item, kind: Kind): Set<number> {
  const out = new Set<number>();
  if (locale !== "ja" || kind === "keys") return out;
  let i = 0;
  for (const w of (it.r ?? it.t).trim().split(/\s+/)) {
    if (i) out.add(i);
    i += Array.from(w).length;
  }
  return out;
}

export type Mark = "ok" | "bad" | "pend" | "todo";
/**
 * Each target character's state. `typed` is normalized text; characters from `compFrom` on are still in the input
 * method's composition, so they are never shown as wrong (an unfinished Hangul syllable is not a mistake yet).
 */
export function marks(target: string, typed: string, compFrom: number): Mark[] {
  const t = Array.from(target);
  const y = Array.from(typed);
  return t.map((ch, i) => (i >= y.length ? "todo" : y[i] === ch ? "ok" : i >= compFrom ? "pend" : "bad"));
}

/** Speed in keystrokes a minute. */
export const kpm = (keys: number, ms: number) => (ms < 1000 ? 0 : Math.round((keys * 60000) / ms));
/** What a speed reads as: 타수 for Korean, 打/分 for Japanese, words a minute elsewhere. */
export const shown = (locale: Locale, k: number) => (locale === "ko" || locale === "ja" ? k : Math.round(k / 5));
/** Stars from the speed (keystrokes a minute; Korean counts more keys per word than the rest). */
export function starsOf(locale: Locale, k: number, acc: number): number {
  const steps = locale === "ko" ? [200, 300, 400] : locale === "ja" ? [120, 200, 280] : [150, 225, 300];
  if (acc < 0.9) return Math.min(1, steps.filter((s) => k >= s).length);
  return steps.filter((s) => k >= s).length;
}

// ---- what to type ------------------------------------------------------------------------------------------------------

/** n different indices from 0…len-1. */
export function pickN(len: number, n: number, rand: () => number): number[] {
  const all = Array.from({ length: len }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, Math.min(n, len));
}

/** The Daily's sentences: a fresh mix every day, the same for everyone reading that language. */
export const dailyPicks = (locale: Locale, day: string, len: number) => pickN(len, DAILY_RUN, mulberry32(hashSeed(`typing-${locale}-${day}`)));

/** Words → lines of about `width` characters. */
export function wordLines(words: string[], rand: () => number, lines: number, width: number): Item[] {
  const out: Item[] = [];
  for (let l = 0; l < lines; l++) {
    let line = "";
    for (let guard = 0; guard < 40; guard++) {
      const w = words[Math.floor(rand() * words.length)];
      if (line.split(" ").includes(w)) continue;
      const next = line ? `${line} ${w}` : w;
      if (next.length > width && line) break;
      line = next;
    }
    out.push({ t: line });
  }
  return out;
}

/** A long passage → lines that break at spaces (Japanese at the reading's natural pause: the passage is pre-split). */
export function passageLines(it: Item, width: number): Item[] {
  if (it.r !== undefined) {
    // Japanese passages are written as sentence pairs "表示|よみ" joined with "\n"
    const shownLines = it.t.split("\n");
    const readLines = it.r.split("\n");
    return shownLines.map((t, i) => ({ t, r: readLines[i] ?? "" }));
  }
  const out: Item[] = [];
  let line = "";
  for (const w of it.t.split(/\s+/)) {
    const next = line ? `${line} ${w}` : w;
    if (next.length > width && line) {
      out.push({ t: line });
      line = w;
    } else line = next;
  }
  if (line) out.push({ t: line });
  return out;
}

/** The key-position drill: rows of the layout, one line each, then a mixed line. Keys are separated by spaces so a
 *  Korean input method types each jamo on its own instead of joining them into syllables. */
export function keyLines(rows: string[][], rand: () => number, korean: boolean): Item[] {
  const home = rows[1];
  const make = (pool: string[], n: number) => {
    const ks: string[] = [];
    for (let i = 0; i < n; i++) ks.push(pool[Math.floor(rand() * pool.length)]);
    if (korean) return ks.join(" ");
    // letters in little groups of 2–4, like a typing lesson
    let s = "";
    let g = 0;
    for (const k of ks) {
      s += k;
      g++;
      if (g >= 2 + Math.floor(rand() * 3)) {
        s += " ";
        g = 0;
      }
    }
    return s.trim();
  };
  const n = korean ? 14 : 20;
  return [
    { t: make(home, n) },
    { t: make([...home, ...rows[0]], n) },
    { t: make([...home, ...rows[2]], n) },
    { t: make(rows[0], n) },
    { t: make(rows.flat(), n) },
  ];
}
