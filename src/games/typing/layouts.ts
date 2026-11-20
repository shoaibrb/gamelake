/**
 * The keyboard each language types on, for the on-screen guide (the next key lights up, a coloured edge shows the finger)
 * and the key-position drill. Korean is 두벌식, French AZERTY, German QWERTZ, Turkish the Q layout, the rest QWERTY
 * (Japanese types romaji on it). Only the letter rows: the guide is a map of where the fingers go, not a key to press.
 */
import type { Locale } from "@/lib/i18n";
import { hangulKeys, toRomaji } from "./engine";

export type Layout = { rows: string[][]; shift?: Record<string, string> };

const QWERTY = [Array.from("qwertyuiop"), Array.from("asdfghjkl;"), Array.from("zxcvbnm,.")];
export const LAYOUTS: Record<Locale, Layout> = {
  en: { rows: QWERTY },
  ja: { rows: QWERTY },
  it: { rows: QWERTY },
  pt: { rows: [Array.from("qwertyuiop"), Array.from("asdfghjklç"), Array.from("zxcvbnm,.")] },
  es: { rows: [Array.from("qwertyuiop"), Array.from("asdfghjklñ"), Array.from("zxcvbnm,.")] },
  nl: { rows: QWERTY },
  pl: { rows: QWERTY },
  sv: { rows: [Array.from("qwertyuiopå"), Array.from("asdfghjklöä"), Array.from("zxcvbnm,.")] },
  de: { rows: [Array.from("qwertzuiopü"), Array.from("asdfghjklöä"), Array.from("yxcvbnm,.")] },
  fr: { rows: [Array.from("azertyuiop"), Array.from("qsdfghjklm"), Array.from("wxcvbn,;:")] },
  tr: { rows: [Array.from("qwertyuıopğü"), Array.from("asdfghjklşi"), Array.from("zxcvbnmöç.")] },
  ko: {
    rows: [Array.from("ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ"), Array.from("ㅁㄴㅇㄹㅎㅗㅓㅏㅣ"), Array.from("ㅋㅌㅊㅍㅠㅜㅡ")],
    // shifted keys type the doubles
    shift: { ㅃ: "ㅂ", ㅉ: "ㅈ", ㄸ: "ㄷ", ㄲ: "ㄱ", ㅆ: "ㅅ", ㅒ: "ㅐ", ㅖ: "ㅔ" },
  },
};

/** Which finger a key in row r, column c is for: 1 little … 4 index, on each hand (the board's edge colour). */
export function fingerOf(row: string[], c: number): 1 | 2 | 3 | 4 {
  const n = row.length;
  // the two index columns on each side, then middle, ring, little outwards
  const left = [1, 2, 3, 4, 4] as const;
  if (c < 5) return left[c];
  // keys past the tenth column (å, ü, ğ …) are the little finger's too
  const fromRight = Math.max(0, n - 1 - c - Math.max(0, n - 10));
  return fromRight >= 3 ? 4 : ([1, 2, 3] as const)[fromRight];
}

/**
 * The next key to press for what is left to type: [key on the board, shift held]. For Korean the next jamo of the
 * next syllable (`done` = jamo of it already typed), for Japanese the next romaji letter.
 */
export function nextKey(locale: Locale, rest: string, done = 0): [string, boolean] | null {
  if (!rest) return null;
  const lay = LAYOUTS[locale];
  if (locale === "ko") {
    const ks = hangulKeys(rest[0]);
    const k = ks[Math.min(done, ks.length - 1)];
    if (!k) return null;
    if (lay.shift?.[k]) return [lay.shift[k], true];
    return [k, false];
  }
  if (locale === "ja") {
    const r = toRomaji(rest);
    return r ? [r[0], false] : null;
  }
  const ch = rest[0];
  if (ch === " ") return [" ", false];
  const low = ch.toLocaleLowerCase(locale);
  return [low, low !== ch];
}
