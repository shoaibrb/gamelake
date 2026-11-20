import type { Locale } from "@/lib/i18n";
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { HIRAGANA, toHiragana } from "../shared/kana";
import { fromJamo, keyJamo, toJamo } from "../shared/hangul";

/**
 * Word Guess: find the hidden 5-letter word in 6 tries.
 * Words are stored in upper case in each language's own alphabet:
 * - pl keeps Ą Ć Ę Ł Ń Ó Ś Ź Ż, es keeps Ñ, de keeps Ä Ö Ü (they are their own letters, ß words are left out),
 *   tr uses all 29 Turkish letters with Turkish casing (i ↔ İ, ı ↔ I);
 * - accents are dropped everywhere else (é → E, ç → C), so French and Portuguese
 *   answers are written without accents.
 */

export const LEN = 5;
export const ROWS = 6;

export type Mark = "correct" | "present" | "absent";
export type Row = { word: string; marks: Mark[] };

export const alphabet: Record<Locale, string> = {
  en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  es: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ",
  pt: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  fr: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  de: "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ",
  it: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  pl: "AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ",
  tr: "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ",
  nl: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  sv: "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ",
  // Japanese: five hiragana (small kana count as kana of their own), typed on the gojūon pad (KanaPad)
  ja: HIRAGANA,
  ko: "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ",
};

/** On-screen keyboard rows, laid out like each country's real keyboard. */
export const keyboards: Record<Locale, string[]> = {
  en: ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  es: ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"],
  pt: ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  fr: ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"],
  de: ["QWERTZUIOPÜ", "ASDFGHJKLÖÄ", "YXCVBNM"],
  it: ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  pl: ["WERTYUIOPÓĘ", "ASDFGHJKLŁĄ", "ZCBNMŃŚĆŹŻ"],
  // Turkish Q layout without Q, W and X, which Turkish words never use
  tr: ["ERTYUIOPĞÜ", "ASDFGHJKLŞİ", "ZCVBNMÖÇ"],
  nl: ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  sv: ["QWERTYUIOPÅ", "ASDFGHJKLÖÄ", "ZXCVBNM"],
  // not a QWERTY layout: Japanese games draw KanaPad instead; this row only lists the kana that can be typed
  ja: [HIRAGANA],
  ko: ["ㅂㅈㄷㄱㅅㅛㅕㅑ", "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ", "ㅋㅌㅊㅍㅠㅜㅡ"],
};

export const letters = (w: string) => Array.from(w);

/** A word as people read it: Korean words are kept as jamo (ㅅㅏㄱㅗㅏ) and shown joined (사과). */
export const wordText = (w: string, locale: Locale) => (locale === "ko" ? fromJamo(w) : w);

/** Bring any typed word into the game's alphabet, or null if it can't be played. */
export function normalizeWord(w: string, locale: Locale): string | null {
  let u: string;
  if (locale === "tr")
    u = w
      .toLocaleUpperCase("tr")
      .replace(/Â/g, "A")
      .replace(/Î/g, "İ")
      .replace(/Û/g, "U");
  else if (locale === "de") {
    if (/ß/.test(w)) return null;
    u = w.toUpperCase();
  } else if (locale === "pl") u = w.toLocaleUpperCase("pl");
  else if (locale === "ja") u = toHiragana(w.trim());
  // Korean plays in basic jamo: 사과 → ㅅㅏㄱㅗㅏ
  else if (locale === "ko") u = toJamo(w.trim());
  else if (locale === "es")
    u = w
      .toUpperCase()
      .replace(/Ñ/g, "\u0001")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\u0001/g, "Ñ");
  else if (locale === "sv")
    // Å, Ä and Ö are letters of their own in Swedish: keep them, drop other accents (é → E)
    u = w
      .toUpperCase()
      .replace(/Å/g, "\u0001")
      .replace(/Ä/g, "\u0002")
      .replace(/Ö/g, "\u0003")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\u0001/g, "Å")
      .replace(/\u0002/g, "Ä")
      .replace(/\u0003/g, "Ö");
  else u = w.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  u = u.normalize("NFC");
  const a = letters(u);
  if (a.length !== LEN || !a.every((c) => alphabet[locale].includes(c)))
    return null;
  return u;
}

/** One typed character → one letter of this language's alphabet, or "". */
export function normalizeKey(ch: string, locale: Locale): string {
  if (letters(ch).length !== 1) return "";
  let u: string;
  if (locale === "tr") {
    u = ch.toLocaleUpperCase("tr");
    u = u === "Â" ? "A" : u === "Î" ? "İ" : u === "Û" ? "U" : u;
  } else if (locale === "pl") u = ch.toLocaleUpperCase("pl");
  else if (locale === "ja") u = toHiragana(ch);
  // Korean: a jamo, or a QWERTY letter read on the 두벌식 layout (r → ㄱ); keys that type two jamo (ㅐ = ㅏㅣ) give ""
  else if (locale === "ko") u = /^[a-zA-Z]$/.test(ch) ? keyJamo(ch) : toJamo(ch);
  else if (locale === "de" && /[äöüÄÖÜ]/.test(ch)) u = ch.toUpperCase();
  else if (locale === "es" && /[ñÑ]/.test(ch)) u = "Ñ";
  else if (locale === "sv" && /[åäöÅÄÖ]/.test(ch)) u = ch.toUpperCase();
  else
    u = ch.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
  return letters(u).length === 1 && alphabet[locale].includes(u) ? u : "";
}

/**
 * Colour a guess against the answer. Right-spot letters are counted first, so a
 * doubled letter is only marked "present" as many times as the answer still has it.
 */
export function score(guess: string, answer: string): Mark[] {
  const g = letters(guess);
  const a = letters(answer);
  const marks: Mark[] = g.map(() => "absent");
  const left = new Map<string, number>();
  g.forEach((ch, i) => {
    if (ch === a[i]) marks[i] = "correct";
    else left.set(a[i], (left.get(a[i]) ?? 0) + 1);
  });
  g.forEach((ch, i) => {
    if (marks[i] === "correct") return;
    const n = left.get(ch) ?? 0;
    if (n > 0) {
      marks[i] = "present";
      left.set(ch, n - 1);
    }
  });
  return marks;
}

export const isWin = (marks: Mark[]) => marks.every((m) => m === "correct");

/** Would this word have given exactly the colours we saw so far? */
export function fits(word: string, rows: Row[]): boolean {
  return rows.every((r) => score(r.word, word).join() === r.marks.join());
}

/** Best colour seen for every letter, for the keyboard. */
export function keyStates(rows: Row[]): Record<string, Mark> {
  const rank: Record<Mark, number> = { absent: 0, present: 1, correct: 2 };
  const out: Record<string, Mark> = {};
  for (const r of rows)
    letters(r.word).forEach((ch, i) => {
      const m = r.marks[i];
      if (!out[ch] || rank[m] > rank[out[ch]]) out[ch] = m;
    });
  return out;
}

export type Knowledge = {
  /** Letter known for each spot, or null. */
  spot: (string | null)[];
  /** Letters in the word whose spot isn't known yet, with the spots they are not in. */
  inWord: { ch: string; notAt: number[] }[];
  /** Letters that are not in the word at all. */
  out: string[];
  /** Letters already tried. */
  tried: Set<string>;
};

export function knowledge(rows: Row[]): Knowledge {
  const spot: (string | null)[] = Array(LEN).fill(null);
  const notAt = new Map<string, Set<number>>();
  const seen = new Set<string>();
  const tried = new Set<string>();
  for (const r of rows)
    letters(r.word).forEach((ch, i) => {
      tried.add(ch);
      if (r.marks[i] === "correct") {
        spot[i] = ch;
        seen.add(ch);
      } else if (r.marks[i] === "present") {
        seen.add(ch);
        if (!notAt.has(ch)) notAt.set(ch, new Set());
        notAt.get(ch)!.add(i);
      }
    });
  const inWord = [...notAt.entries()]
    .filter(([ch]) => !spot.includes(ch))
    .map(([ch, s]) => ({ ch, notAt: [...s].sort() }));
  const out = [...tried].filter((ch) => !seen.has(ch));
  return { spot, inWord, out, tried };
}

/**
 * Hard mode: green letters must stay put and every orange/teal clue must be reused.
 * Returns what the guess is missing, or null if it is allowed.
 */
export function hardModeMiss(
  guess: string,
  rows: Row[],
):
  | { kind: "spot"; ch: string; pos: number }
  | { kind: "use"; ch: string }
  | null {
  const g = letters(guess);
  for (const r of rows) {
    const w = letters(r.word);
    for (let i = 0; i < LEN; i++)
      if (r.marks[i] === "correct" && g[i] !== w[i])
        return { kind: "spot", ch: w[i], pos: i };
  }
  for (const r of rows) {
    const w = letters(r.word);
    const need = new Map<string, number>();
    w.forEach((ch, i) => {
      if (r.marks[i] !== "absent") need.set(ch, (need.get(ch) ?? 0) + 1);
    });
    for (const [ch, n] of need)
      if (g.filter((x) => x === ch).length < n) return { kind: "use", ch };
  }
  return null;
}

/** Answer for a given day: a fixed shuffle per language, walked one word per day, so no repeats for a long time. */
export function dailyAnswer(
  answers: string[],
  locale: Locale,
  dayNumber: number,
): string {
  const order = answers.map((_, i) => i);
  const rand = mulberry32(hashSeed(`wordguess-${locale}`));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const n = ((dayNumber % order.length) + order.length) % order.length;
  return answers[order[n]];
}

export function randomAnswer(answers: string[], easy: boolean, avoid?: string) {
  // easy games use the most common third of the list (it's stored most common first)
  const pool = easy
    ? answers.slice(0, Math.max(150, Math.floor(answers.length / 3)))
    : answers;
  let w = pool[Math.floor(Math.random() * pool.length)];
  if (w === avoid && pool.length > 1)
    w = pool[(pool.indexOf(w) + 1) % pool.length];
  return w;
}

export type Suggestion = {
  word: string;
  /** Letters this word tries for the first time. */
  fresh: string[];
  /** How many common words still fit every clue. */
  left: number;
};

/**
 * "Teach me": pick a next guess that fits every clue so far and, among those,
 * tries the most common untested letters (common in the words still possible).
 */
export function suggest(
  rows: Row[],
  answers: string[],
  /** Letters already shown by Easy's "Reveal a letter": spot → letter. */
  revealed: Map<number, string> = new Map(),
): Suggestion | null {
  const k = knowledge(rows);
  for (const ch of revealed.values()) k.tried.add(ch);
  const pool = answers.filter(
    (w) =>
      fits(w, rows) && [...revealed].every(([i, ch]) => letters(w)[i] === ch),
  );
  if (!pool.length) return null;
  const freq = new Map<string, number>();
  for (const w of pool)
    for (const ch of new Set(letters(w))) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  let best = pool[0];
  let bestScore = -1;
  pool.forEach((w, rank) => {
    const fresh = [...new Set(letters(w))].filter((ch) => !k.tried.has(ch));
    // fresh letters that split the remaining words best (closest to half)
    let sc = 0;
    for (const ch of fresh) {
      const f = (freq.get(ch) ?? 0) / pool.length;
      sc += f * (1 - f) * 4 + f;
    }
    sc += new Set(letters(w)).size * 0.05 - rank * 0.0004;
    if (sc > bestScore) {
      bestScore = sc;
      best = w;
    }
  });
  const fresh = [...new Set(letters(best))].filter((ch) => !k.tried.has(ch));
  return { word: best, fresh, left: pool.length };
}
