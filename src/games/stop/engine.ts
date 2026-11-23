/**
 * Stop! (the categories game: Stadt Land Fluss, Petit Bac, Nomi Cose Città, İsim Şehir, Stop / Adedonha, Państwa Miasta).
 * Pure TypeScript, shared by the page and the online table (tables/src/plugins/stop.ts).
 *
 * A round draws a letter and 8 of the 10 categories. Everyone writes one answer per category that starts with the letter;
 * the first to fill all 8 calls STOP and the others get `PENS_MS` to finish their word. A good answer scores 10, an answer
 * someone else also gave scores 5, an empty or wrong one 0. Letters: Latin scripts compare the first letter with accents
 * folded, except the letters that are letters of their own (Swedish å ä ö, Turkish ç ğ ı ö ş ü, Polish ą ć ę ł ń ó ś ź ż);
 * Japanese plays in kana (the first kana, が counting as か); Korean by the first syllable's initial consonant (ㄲ as ㄱ).
 *
 * The word banks (`banks/<locale>.json`, built by scripts/stop/build.mjs) are what Hops answers from and what counts as
 * "known". An answer we don't know isn't wrong: on the page the player may count it themselves (the run becomes practice);
 * online the other people at the table can strike it.
 */

import type { Locale } from "@/lib/i18n";
import { baseKana, flushRomaji, romaji, toHiragana } from "../shared/kana";

export const CATS = ["country", "city", "animal", "fruitveg", "name", "job", "food", "clothing", "home", "colour"] as const;
export type Cat = (typeof CATS)[number];
export type Level = "easy" | "medium" | "hard";

/** Categories in a round. */
export const PER_ROUND = 8;
/** Writing time for one letter. */
export const WRITE_MS = 90_000;
/** After someone calls STOP, the others have this long to finish their word. */
export const PENS_MS = 3_000;
/** Letters in a game against Hops. */
export const ROUNDS = 5;
/** Points: a good answer, a shared one. */
export const PTS_ONE = 10;
export const PTS_SHARED = 5;

/** The letters a round can draw: common starts only, so every category has answers. */
export const LETTERS: Record<Locale, string[]> = {
  en: "ABCDEFGHIJKLMNOPRSTW".split(""),
  es: "ABCDEFGHIJLMNOPRSTV".split(""),
  pt: "ABCDEFGHIJLMNOPRSTV".split(""),
  tr: ["A", "B", "C", "D", "E", "F", "G", "H", "İ", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U", "Y", "Z"],
  fr: "ABCDEFGHIJLMNOPRSTV".split(""),
  de: "ABDEFGHIKLMNOPRSTWZ".split(""),
  it: "ABCDEFGLMNOPRSTV".split(""),
  pl: "ABCDGJKLMOPRSTWZ".split(""),
  nl: "ABDEFGHKLMNOPRSTVWZ".split(""),
  sv: "ABDEFGHKLMNOPRSTV".split(""),
  ja: Array.from("あいうえおかきくこさしすせたちつてとなにはひふほまみもやゆらりわ"),
  ko: Array.from("ㄱㄴㄷㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"),
};

/** Letters with their own place in the alphabet (never folded into a plain one). */
const OWN: Partial<Record<Locale, string>> = { sv: "åäö", tr: "çğıöşü", pl: "ąćęłńóśźż" };

/** Answer text as typed → what we compare: lower case the language's way, spaces and dashes gone, accents folded (Latin),
 *  romaji and katakana → hiragana (Japanese). */
export function fold(locale: Locale, raw: string): string {
  let w = raw.normalize("NFC").trim();
  if (locale === "ja") return kana(w);
  if (locale === "ko") return w.replace(/[\s-]+/g, "");
  if (locale === "tr") w = w.replace(/I/g, "ı").replace(/İ/g, "i");
  w = w.toLocaleLowerCase(locale).replace(/[\s'’.-]+/g, "");
  const own = OWN[locale] ?? "";
  let out = "";
  for (const ch of w) {
    if (own.includes(ch)) out += ch;
    else out += ch === "ß" ? "ss" : ch.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  return out;
}

/** Japanese: romaji → kana, katakana → hiragana, spaces off. */
function kana(raw: string): string {
  const w = toHiragana(raw.toLowerCase().replace(/[\s・]+/g, ""));
  if (!/[a-z]/.test(w)) return w;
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
  return out + flushRomaji(buf).join("");
}

const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const DOUBLE: Record<string, string> = { ㄲ: "ㄱ", ㄸ: "ㄷ", ㅃ: "ㅂ", ㅆ: "ㅅ", ㅉ: "ㅈ" };

/** The letter an answer starts with, in the round's terms. */
export function headOf(locale: Locale, answer: string): string {
  const w = fold(locale, answer);
  const first = Array.from(w)[0] ?? "";
  if (locale === "ko") {
    const c = first.charCodeAt(0) - 0xac00;
    if (c < 0 || c >= 11172) return DOUBLE[first] ?? first;
    const ch = CHO[Math.floor(c / 588)];
    return DOUBLE[ch] ?? ch;
  }
  if (locale === "ja") return baseKana(first);
  return first;
}

/** The round's letter in the same terms as `headOf`. */
export const letterKey = (locale: Locale, letter: string) => (locale === "ko" || locale === "ja" ? letter : fold(locale, letter));

/** Long enough and starts with the letter. Says nothing about whether the answer fits its category. */
export function startsOk(locale: Locale, letter: string, answer: string): boolean {
  const w = fold(locale, answer);
  if (Array.from(w).length < 2 || Array.from(w).length > 40) return false;
  return headOf(locale, answer) === letterKey(locale, letter);
}

// ---- word banks -------------------------------------------------------------------------------

/** A bank file: what Hops says (`w`) and anything else that counts as known (`x`, other spellings and names). */
export type BankFile = { w: Record<Cat, string[]>; x?: Partial<Record<Cat, string[]>> };
export type Bank = { locale: Locale; words: Record<Cat, string[]>; known: Record<Cat, Set<string>>; byHead: Record<Cat, Map<string, string[]>> };

export function makeBank(locale: Locale, f: BankFile): Bank {
  const known = {} as Record<Cat, Set<string>>;
  const byHead = {} as Record<Cat, Map<string, string[]>>;
  for (const c of CATS) {
    const ws = f.w[c] ?? [];
    known[c] = new Set([...ws, ...(f.x?.[c] ?? [])].map((w) => fold(locale, w)));
    const m = new Map<string, string[]>();
    for (const w of ws) {
      const h = headOf(locale, w);
      const arr = m.get(h);
      if (arr) arr.push(w);
      else m.set(h, [w]);
    }
    byHead[c] = m;
  }
  return { locale, words: f.w, known, byHead };
}

export const isKnown = (bank: Bank, cat: Cat, answer: string) => bank.known[cat].has(fold(bank.locale, answer));

// ---- rounds -------------------------------------------------------------------------------

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Round = { letter: string; cats: Cat[] };

/** `n` rounds from a seed: different letters, 8 of the 10 categories each, in a fresh order. */
export function planRounds(locale: Locale, seed: number, n: number): Round[] {
  const r = rng(seed);
  const letters = shuffle(LETTERS[locale].slice(), r);
  return Array.from({ length: n }, (_, i) => ({ letter: letters[i % letters.length], cats: shuffle(CATS.slice(), r).slice(0, PER_ROUND) }));
}

function shuffle<T>(a: T[], r: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---- scoring -------------------------------------------------------------------------------

/** ok = good and nobody else had it, shared = someone else had the same, bad = wrong letter / struck / not counted. */
export type Mark = "ok" | "shared" | "bad" | "empty";

/**
 * One round's points. `answers[seat][i]` is the answer for `cats[i]`; `good(seat, i)` says whether an answer that starts with
 * the letter counts (known, counted by the player, or not struck at the table).
 */
export function scoreRound(
  locale: Locale,
  letter: string,
  answers: string[][],
  good: (seat: number, i: number) => boolean,
): { marks: Mark[][]; pts: number[][]; total: number[] } {
  const n = answers.length;
  const k = answers[0]?.length ?? 0;
  const marks: Mark[][] = Array.from({ length: n }, () => new Array<Mark>(k).fill("empty"));
  const pts: number[][] = Array.from({ length: n }, () => new Array<number>(k).fill(0));
  for (let i = 0; i < k; i++) {
    const keys: (string | null)[] = answers.map((a, seat) => {
      const v = (a[i] ?? "").trim();
      if (!v) return null;
      if (!startsOk(locale, letter, v) || !good(seat, i)) {
        marks[seat][i] = "bad";
        return null;
      }
      return fold(locale, v);
    });
    keys.forEach((key, seat) => {
      if (key === null) return;
      const shared = keys.some((o, s2) => s2 !== seat && o === key);
      marks[seat][i] = shared ? "shared" : "ok";
      pts[seat][i] = shared ? PTS_SHARED : PTS_ONE;
    });
  }
  return { marks, pts, total: pts.map((p) => p.reduce((a, b) => a + b, 0)) };
}

/** Online: does seat's answer i count? Known answers always do; others unless at least half of the other people struck them. */
export function counts(s: { known: boolean[][]; strikes: number[][][]; bots: boolean[] }, seat: number, i: number): boolean {
  if (s.known[seat]?.[i]) return true;
  const people = s.bots.filter((b, k) => !b && k !== seat).length;
  if (!people) return true;
  return (s.strikes[seat]?.[i]?.length ?? 0) * 2 < people;
}

// ---- Hops -------------------------------------------------------------------------------

/** How often Hops knows an answer, and when he writes it (ms after the start). */
const HOPS: Record<Level, { know: number; from: number; span: number; stops: number }> = {
  easy: { know: 0.45, from: 16_000, span: 66_000, stops: 0 },
  medium: { know: 0.72, from: 11_000, span: 56_000, stops: 0.5 },
  hard: { know: 0.92, from: 6_000, span: 40_000, stops: 1 },
};

export type HopsPlan = { fills: { at: number; i: number; word: string }[]; stopAt: number | null };

/** What Hops writes this round and when; he calls STOP only when he has all of them (Normal sometimes, Hard always). */
export function hopsPlan(bank: Bank, round: Round, level: Level, r: () => number): HopsPlan {
  const h = HOPS[level];
  const key = letterKey(bank.locale, round.letter);
  const fills: HopsPlan["fills"] = [];
  round.cats.forEach((c, i) => {
    const pool = bank.byHead[c].get(key);
    if (!pool?.length || r() > h.know) return;
    fills.push({ at: Math.round(h.from + r() * h.span), i, word: pool[Math.floor(r() * pool.length)] });
  });
  fills.sort((a, b) => a.at - b.at);
  const all = fills.length === round.cats.length;
  const stopAt = all && r() < h.stops ? Math.min(WRITE_MS - 1000, fills[fills.length - 1].at + 1500 + Math.round(r() * 2500)) : null;
  return { fills, stopAt };
}

/** A word Hops would give for one category (Teach me), or null. */
export function hint(bank: Bank, cat: Cat, letter: string, r: () => number): string | null {
  const pool = bank.byHead[cat].get(letterKey(bank.locale, letter));
  return pool?.length ? pool[Math.floor(r() * pool.length)] : null;
}
