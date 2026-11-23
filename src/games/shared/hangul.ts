/**
 * Korean word games play in Hangul. Word Guess, Word Quad and Hangman use jamo as their letters: every syllable is
 * split into its 24 basic jamo (14 consonants + 10 vowels), so double consonants and compound vowels count as two
 * (ㄲ = ㄱㄱ, ㅘ = ㅗㅏ, ㅐ = ㅏㅣ), like the Korean word-guessing games people know. Word Ladder, the crossword, Word
 * Search, Scramble and Word Hive use whole syllables. This file holds the jamo alphabet, splitting and joining, and
 * the 두벌식 (2-set) keyboard map, so a physical keyboard without a Korean input method types jamo too (r → ㄱ).
 */

const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

/** Compound jamo → the basic jamo they are written with. */
const SPLIT: Record<string, string> = {
  ㄲ: "ㄱㄱ", ㄸ: "ㄷㄷ", ㅃ: "ㅂㅂ", ㅆ: "ㅅㅅ", ㅉ: "ㅈㅈ",
  ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ",
  ㅐ: "ㅏㅣ", ㅒ: "ㅑㅣ", ㅔ: "ㅓㅣ", ㅖ: "ㅕㅣ", ㅘ: "ㅗㅏ", ㅙ: "ㅗㅏㅣ", ㅚ: "ㅗㅣ", ㅝ: "ㅜㅓ", ㅞ: "ㅜㅓㅣ", ㅟ: "ㅜㅣ", ㅢ: "ㅡㅣ",
};
const JOIN: Record<string, string> = Object.fromEntries(Object.entries(SPLIT).map(([a, b]) => [b, a]));

/** The 24 basic jamo, consonants first (the order of the alphabet in Korean dictionaries). */
export const JAMO = "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ";
const VOWELS = "ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ";
export const isVowel = (j: string) => VOWELS.includes(j);

export const isSyllable = (ch: string) => ch >= "가" && ch <= "힣";
export const isHangulWord = (w: string) => w.length > 0 && Array.from(w).every(isSyllable);

/** Any Hangul (syllables or jamo) → basic jamo; other characters are kept as they are. */
export function toJamo(s: string): string {
  let out = "";
  for (const ch of s.normalize("NFC")) {
    const c = ch.charCodeAt(0) - 0xac00;
    const parts = c >= 0 && c < 11172 ? [CHO[Math.floor(c / 588)], JUNG[Math.floor((c % 588) / 28)], JONG[c % 28]] : [ch];
    for (const p of parts) out += SPLIT[p] ?? p;
  }
  return out;
}

/**
 * Basic jamo → syllables (사과 from ㅅㅏㄱㅗㅏ). Greedy, the way an input method joins them: a consonant before a
 * vowel starts a new syllable, two vowels or two final consonants join when they make a compound. Jamo that can't
 * join are left as they are. Used to show a jamo answer as a word.
 */
export function fromJamo(j: string): string {
  const a = Array.from(j);
  let out = "";
  let i = 0;
  const cho = (x: string) => CHO.indexOf(x);
  while (i < a.length) {
    // initial (a double consonant first)
    let ini = a[i];
    let k = i + 1;
    if (a[k] && JOIN[ini + a[k]] && cho(JOIN[ini + a[k]]) >= 0 && a[k + 1] && isVowel(a[k + 1])) {
      ini = JOIN[ini + a[k]];
      k++;
    }
    if (cho(ini) < 0 || !a[k] || !isVowel(a[k])) {
      out += a[i];
      i++;
      continue;
    }
    // vowel, then a compound vowel if the next jamo makes one (ㅗ + ㅏ + ㅣ = ㅙ)
    let v = a[k];
    k++;
    while (a[k] && isVowel(a[k]) && JOIN[(SPLIT[v] ?? v) + a[k]]) {
      v = JOIN[(SPLIT[v] ?? v) + a[k]];
      k++;
    }
    // final: a consonant that is not the start of the next syllable
    let fin = "";
    const startsNext = (p: number) => !!a[p] && !isVowel(a[p]) && !!a[p + 1] && (isVowel(a[p + 1]) || (!!JOIN[a[p] + a[p + 1]] && !!a[p + 2] && isVowel(a[p + 2]) && cho(JOIN[a[p] + a[p + 1]]) >= 0));
    if (a[k] && !isVowel(a[k]) && !startsNext(k)) {
      fin = a[k];
      k++;
      const two = a[k] && !isVowel(a[k]) ? JOIN[fin + a[k]] : undefined;
      if (two && JONG.includes(two) && !startsNext(k)) {
        fin = two;
        k++;
      }
      if (!JONG.includes(fin)) {
        fin = "";
        k--;
      }
    }
    out += String.fromCharCode(0xac00 + cho(ini) * 588 + JUNG.indexOf(v) * 28 + JONG.indexOf(fin));
    i = k;
  }
  return out;
}

/**
 * 두벌식 keyboard: a QWERTY key (letter, any case) → the jamo it types, split into basic jamo. Shift gives the
 * double consonants and ㅒ ㅖ (those split into two jamo). Physical keyboards with the Korean input method send
 * composed text instead: games split that with toJamo.
 */
const DUBEOL: Record<string, string> = {
  q: "ㅂ", w: "ㅈ", e: "ㄷ", r: "ㄱ", t: "ㅅ", y: "ㅛ", u: "ㅕ", i: "ㅑ", o: "ㅐ", p: "ㅔ",
  a: "ㅁ", s: "ㄴ", d: "ㅇ", f: "ㄹ", g: "ㅎ", h: "ㅗ", j: "ㅓ", k: "ㅏ", l: "ㅣ",
  z: "ㅋ", x: "ㅌ", c: "ㅊ", v: "ㅍ", b: "ㅠ", n: "ㅜ", m: "ㅡ",
  Q: "ㅃ", W: "ㅉ", E: "ㄸ", R: "ㄲ", T: "ㅆ", O: "ㅒ", P: "ㅖ",
};
export function keyJamo(key: string): string {
  const j = DUBEOL[key] ?? DUBEOL[key.toLowerCase()];
  return j ? toJamo(j) : "";
}

/** The key code (KeyboardEvent.code) → jamo, for input methods that report "Process" as the key. */
export function codeJamo(code: string, shift: boolean): string {
  const m = /^Key([A-Z])$/.exec(code);
  if (!m) return "";
  return keyJamo(shift ? m[1] : m[1].toLowerCase());
}

/**
 * A physical key press → the jamo it types in a Korean game (one or two: the ㅐ key types ㅏㅣ). Read from the key's
 * position (KeyboardEvent.code) on the 두벌식 layout, so it works with or without the Korean input method (which
 * reports "Process" as the key); "" for keys that type no jamo.
 */
export function keyEventJamo(e: { key: string; code: string; shiftKey: boolean }): string {
  const byCode = codeJamo(e.code, e.shiftKey);
  if (byCode) return byCode;
  if (/^[a-zA-Z]$/.test(e.key)) return keyJamo(e.key);
  const j = toJamo(e.key);
  return Array.from(j).every((c) => JAMO.includes(c)) ? j : "";
}
