/**
 * Japanese word games play in hiragana: one kana is one "letter". This file holds the alphabet, the gojūon
 * keyboard layout, the ゛ ゜ / small-kana modifiers and a romaji reader for physical keyboards (ka → か),
 * so Word Guess, Hangman, Word Ladder and the crossword can share one way of typing Japanese.
 */

/** Gojūon grid by column (あ か さ … わ), top to bottom あ い う え お; "" = an empty cell. */
export const GOJUON: string[][] = [
  ["あ", "い", "う", "え", "お"],
  ["か", "き", "く", "け", "こ"],
  ["さ", "し", "す", "せ", "そ"],
  ["た", "ち", "つ", "て", "と"],
  ["な", "に", "ぬ", "ね", "の"],
  ["は", "ひ", "ふ", "へ", "ほ"],
  ["ま", "み", "む", "め", "も"],
  ["や", "", "ゆ", "", "よ"],
  ["ら", "り", "る", "れ", "ろ"],
  ["わ", "", "を", "", "ん"],
];

const DAKU: Record<string, string> = {
  か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご",
  さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
  た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど",
  は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ",
};
const HANDAKU: Record<string, string> = { は: "ぱ", ひ: "ぴ", ふ: "ぷ", へ: "ぺ", ほ: "ぽ" };
const SMALL: Record<string, string> = { あ: "ぁ", い: "ぃ", う: "ぅ", え: "ぇ", お: "ぉ", つ: "っ", や: "ゃ", ゆ: "ゅ", よ: "ょ" };

const invert = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([a, b]) => [b, a]));
const BASE_OF: Record<string, string> = { ...invert(DAKU), ...invert(HANDAKU), ...invert(SMALL) };

/** Every kana a Japanese word game can use (no を: game words never need it). */
export const HIRAGANA: string =
  GOJUON.flat().filter((c) => c && c !== "を").join("") +
  Object.values(DAKU).join("") +
  Object.values(HANDAKU).join("") +
  Object.values(SMALL).join("");

/** The plain kana a modified one is made from (が → か, ぱ → は, ゃ → や); itself otherwise. */
export const baseKana = (ch: string): string => BASE_OF[ch] ?? ch;

/** ゛ key: か → が → か; ぱ → ば. */
export function toggleDaku(ch: string): string {
  const b = baseKana(ch);
  if (DAKU[b] === undefined) return ch;
  return ch === DAKU[b] ? b : DAKU[b];
}
/** ゜ key: は → ぱ → は; ば → ぱ. */
export function toggleHandaku(ch: string): string {
  const b = baseKana(ch);
  if (HANDAKU[b] === undefined) return ch;
  return ch === HANDAKU[b] ? b : HANDAKU[b];
}
/** 小 key: つ → っ → つ, や → ゃ. */
export function toggleSmall(ch: string): string {
  const b = baseKana(ch);
  if (SMALL[b] === undefined) return ch;
  return ch === SMALL[b] ? b : SMALL[b];
}

/** Katakana → hiragana (ア → あ); everything else unchanged. ー and ヴ have no hiragana and stay. */
export function toHiragana(s: string): string {
  return s.normalize("NFC").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

/** Hiragana → katakana (Word Search grids are katakana). */
export function toKatakana(s: string): string {
  return s.normalize("NFC").replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

export const isHiragana = (ch: string) => HIRAGANA.includes(ch);

// Romaji (wāpuro style) for physical keyboards.
const VOWELS: Record<string, number> = { a: 0, i: 1, u: 2, e: 3, o: 4 };
const ROWS: Record<string, string> = {
  "": "あいうえお", k: "かきくけこ", s: "さしすせそ", t: "たちつてと", n: "なにぬねの", h: "はひふへほ", m: "まみむめも",
  y: "や\0ゆ\0よ", r: "らりるれろ", w: "わ\0\0\0を", g: "がぎぐげご", z: "ざじずぜぞ", d: "だぢづでど", b: "ばびぶべぼ",
  p: "ぱぴぷぺぽ", f: "\0\0ふ\0\0", j: "\0じ\0\0\0", c: "\0ち\0\0\0",
};
const COMBO: Record<string, [string, string]> = {
  ky: ["き", "y"], sh: ["し", "y"], sy: ["し", "y"], ch: ["ち", "y"], ty: ["ち", "y"], cy: ["ち", "y"], ny: ["に", "y"],
  hy: ["ひ", "y"], my: ["み", "y"], ry: ["り", "y"], gy: ["ぎ", "y"], j: ["じ", "y"], jy: ["じ", "y"], zy: ["じ", "y"],
  by: ["び", "y"], py: ["ぴ", "y"], dy: ["ぢ", "y"],
};
const SPECIAL: Record<string, string> = { shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ", si: "し", ti: "ち", tu: "つ", hu: "ふ", zi: "じ", di: "ぢ", du: "づ" };
const SMALL_Y = ["ゃ", "", "ゅ", "", "ょ"];

/**
 * Feed one key into the romaji buffer. Returns the kana it completes (zero, one or two of them) and the new buffer.
 * "kya" → きゃ, "kka" → っか, "nn" or "n" + consonant → ん, "xtu"/"ltu" → っ.
 */
export function romaji(buf: string, key: string): { out: string[]; buf: string } {
  const k = key.toLowerCase();
  if (!/^[a-z-]$/.test(k)) return { out: [], buf: "" };
  let b = buf + k;
  const out: string[] = [];
  // n before a consonant (not y) or a second n is ん
  if (b.length >= 2 && b[0] === "n" && !VOWELS.hasOwnProperty(b[1]) && b[1] !== "y") {
    out.push("ん");
    b = b[1] === "n" ? "" : b.slice(1);
  }
  // doubled consonant → っ
  if (b.length >= 2 && b[0] === b[1] && !VOWELS.hasOwnProperty(b[0]) && b[0] !== "n") {
    out.push("っ");
    b = b.slice(1);
  }
  if (/^[xl](tu|tsu)$/.test(b)) return { out: [...out, "っ"], buf: "" };
  const sm = /^[xl]([aiueo]|y[auo])$/.exec(b);
  if (sm) {
    const v = sm[1];
    const ch = v.length === 1 ? SMALL[ROWS[""][VOWELS[v]]] : SMALL_Y[VOWELS[v[1]]];
    return { out: [...out, ch], buf: "" };
  }
  if (SPECIAL[b]) return { out: [...out, SPECIAL[b]], buf: "" };
  const last = b[b.length - 1];
  if (VOWELS.hasOwnProperty(last)) {
    const head = b.slice(0, -1);
    const v = VOWELS[last];
    // shi / chi / tsu style heads with a vowel other than the special one: sha → しゃ, cha → ちゃ, ja → じゃ
    const combo = COMBO[head];
    if (combo && SMALL_Y[v]) return { out: [...out, combo[0], SMALL_Y[v]], buf: "" };
    if (head === "sh" || head === "ch" || head === "j") {
      if (v === 1) return { out: [...out, head === "j" ? "じ" : head === "sh" ? "し" : "ち"], buf: "" };
      if (v === 3) return { out: [...out, head === "j" ? "じ" : head === "sh" ? "し" : "ち", "ぇ"], buf: "" };
    }
    const row = ROWS[head];
    if (row !== undefined && row[v] && row[v] !== "\0") return { out: [...out, row[v]], buf: "" };
    return { out, buf: "" };
  }
  // keep waiting while the buffer can still become something
  if (b.length > 3) return { out, buf: "" };
  return { out, buf: b };
}

/** What a half-typed romaji buffer means when the player presses Enter or a modifier: a lone "n" is ん. */
export const flushRomaji = (buf: string): string[] => (buf === "n" ? ["ん"] : []);
