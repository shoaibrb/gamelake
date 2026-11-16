import type { Locale } from "./i18n";

/**
 * Which leaderboard tabs each game really has (17 Nov 2026, Shoaib: boards for modes a game doesn't have). A board is
 * the second half of the difficulty a game records (`<game>-<mode>`). Games not listed here get Easy / Medium / Hard,
 * plus Daily when the game has a Daily (`DAILY_BITS`) and Online when it has online tables. A tab with its own label
 * carries it here in all ten languages (the game's own words for that mode); the rest use the shared Easy/Medium/Hard/
 * Daily/Online names.
 */
type L = Record<Locale, string>;
export type BoardTab = { id: string; label?: L };

const same = (s: string): L => ({ en: s, es: s, pt: s, tr: s, fr: s, de: s, pl: s, it: s, nl: s, sv: s });
const SOLO: L = { en: "Solo", es: "Solo", pt: "Sozinho", tr: "Tek kişi", fr: "Solo", de: "Allein", pl: "Solo", it: "Da solo", nl: "Solo", sv: "Ensam" };
const PARTY: L = { en: "Party", es: "Fiesta", pt: "Festa", tr: "Parti", fr: "Soirée", de: "Party", pl: "Impreza", it: "Festa", nl: "Feest", sv: "Party" };
const WORDS4: L = { en: "4 words", es: "4 palabras", pt: "4 palavras", tr: "4 kelime", fr: "4 mots", de: "4 Wörter", pl: "4 słowa", it: "4 parole", nl: "4 woorden", sv: "4 ord" };
const WORDS8: L = { en: "8 words", es: "8 palabras", pt: "8 palavras", tr: "8 kelime", fr: "8 mots", de: "8 Wörter", pl: "8 słów", it: "8 parole", nl: "8 woorden", sv: "8 ord" };
const SLOW: L = { en: "Slow", es: "Lenta", pt: "Lenta", tr: "Yavaş", fr: "Lente", de: "Langsam", pl: "Wolno", it: "Lenta", nl: "Langzaam", sv: "Långsamt" };
const NORMAL: L = { en: "Normal", es: "Normal", pt: "Normal", tr: "Normal", fr: "Normale", de: "Normal", pl: "Normalnie", it: "Normale", nl: "Normaal", sv: "Normalt" };
const FAST: L = { en: "Fast", es: "Rápida", pt: "Rápida", tr: "Hızlı", fr: "Rapide", de: "Schnell", pl: "Szybko", it: "Veloce", nl: "Snel", sv: "Snabbt" };
const EMH: BoardTab[] = [{ id: "easy" }, { id: "medium" }, { id: "hard" }];

export const BOARD_TABS: Record<string, BoardTab[]> = {
  // Rooftop Scramble records its races by field size (2–4, 6 or 8 runners), not by a difficulty
  rooftop: [{ id: "easy", label: same("🏃 2–4") }, { id: "medium", label: same("🏃 6") }, { id: "hard", label: same("🏃 8") }],
  // Word Quad: 4 words is recorded as medium, 8 words as hard
  wordquad: [{ id: "medium", label: WORDS4 }, { id: "hard", label: WORDS8 }, { id: "daily" }],
  // Bingo's paces
  bingo: [{ id: "easy", label: SLOW }, { id: "medium", label: NORMAL }, { id: "hard", label: FAST }],
  // the Christmas Quiz: solo, a same-device party and the Daily
  xmasquiz: [{ id: "solo", label: SOLO }, { id: "party", label: PARTY }, { id: "daily" }],
  // versus games that also have a solo game and a Daily
  memory: [...EMH, { id: "solo", label: SOLO }, { id: "daily" }],
  shutthebox: [...EMH, { id: "solo", label: SOLO }, { id: "daily" }],
  // Mini Golf: the three difficulties, the party with Hops and the Daily
  minigolf: [...EMH, { id: "party", label: PARTY }, { id: "daily" }],
  // Hopsketch has no bots: only the online board
  hopsketch: [],
};
