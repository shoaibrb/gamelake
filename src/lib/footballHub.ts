import { localePath, locales, type Locale } from "./i18n";

/**
 * The football games hub (29 Nov 2026, Shoaib approved the canvas "GameLake football games hub"): every football game on one page in
 * each market's own words. Kept free of games.ts so game pages can link here cheaply (their breadcrumb's middle step).
 * Ahrefs (29 Nov 2026): US soccer games 91K KD 62, UK football games 56K KD 76, BR jogo de futebol 60K KD 31 + jogos de futebol 28K
 * KD 24, JP サッカーゲーム 40K KD 1, TR futbol oyunları 15K KD 0, ES juegos de futbol 9.7K KD 22, FR jeux de foot 5.2K KD 12, DE
 * fußball spiele 4.5K KD 33, IT giochi di calcio 4.3K KD 3, NL voetbal spelletjes 1.4K KD 18, SE fotbollsspel 1.1K KD 0, KR 축구게임
 * 1.1K KD 3, PL gry piłkarskie 900 KD 0. Every market passes 900, so all 12 are indexed. Street Football's titles led with these
 * terms until the hub shipped; they lead with its own name now, so the two pages don't compete.
 * A new football game goes in FOOTBALL_IDS (and its two words in footballPage.ts).
 */
export const FOOTBALL_IDS = ["penalty", "goalkeeper", "streetfootball", "footballgrid", "guessfootballer", "footballbingo", "footballquiz"] as const;
export type FootballId = (typeof FOOTBALL_IDS)[number];
export const isFootball = (id: string): id is FootballId => (FOOTBALL_IDS as readonly string[]).includes(id);
/** the games you play on the pitch; the rest are trivia */
export const PITCH_IDS: readonly FootballId[] = ["penalty", "goalkeeper", "streetfootball"];

export const footballSegment: Record<Locale, string> = {
  en: "football-games",
  es: "juegos-de-futbol",
  pt: "jogos-de-futebol",
  tr: "futbol-oyunlari",
  fr: "jeux-de-foot",
  de: "fussball-spiele",
  it: "giochi-di-calcio",
  pl: "gry-pilkarskie",
  nl: "voetbalspelletjes",
  sv: "fotbollsspel",
  ja: "soccer-game",
  ko: "soccer-game",
};
export const footballPath = (l: Locale) => localePath(l, `${footballSegment[l]}/`);
export const footballAlternates = Object.fromEntries(locales.map((l) => [l, footballPath(l)])) as Record<Locale, string>;

/** The hub's name in menus and breadcrumbs. */
export const footballNav: Record<Locale, string> = {
  en: "Football games",
  es: "Juegos de fútbol",
  pt: "Jogos de futebol",
  tr: "Futbol oyunları",
  fr: "Jeux de foot",
  de: "Fußballspiele",
  it: "Giochi di calcio",
  pl: "Gry piłkarskie",
  nl: "Voetbalspelletjes",
  sv: "Fotbollsspel",
  ja: "サッカーゲーム",
  ko: "축구게임",
};

/**
 * How many covers are big: the wall is 3, 4 or 6 columns wide (football.module.css) and a big cover takes 4 cells, so pick the count
 * that ends every row full at all three widths (cells a multiple of 12), else the one that leaves the fewest gaps at 6 columns.
 * The big ones sit at places 0, 3, 9, 12 … so the dense grid can pack them side by side.
 */
export function bigFor(n: number): number[] {
  let best = 0;
  let gap = Infinity;
  for (let b = 0; b <= Math.floor(n / 3); b++) {
    const cells = n + 3 * b;
    const g = (12 - (cells % 12)) % 12;
    const g6 = (6 - (cells % 6)) % 6;
    const score = g === 0 ? -b : 100 + g6 * 10 - b;
    if (score < gap) {
      gap = score;
      best = b;
    }
  }
  const at: number[] = [];
  for (let i = 0; at.length < best; i += at.length % 2 ? 3 : 6) at.push(i);
  return at;
}
