import type { Locale } from "./i18n";

/**
 * The home page's h1 (23 Nov 2026, AdSense prep):
 * the h1 says what the site is in the words people search for (the slogan "Come play by the lake." stays in
 * the hero, the app splash and the mails). The copy under the games lives in src/content/home/.
 */
export const homeIntro: Record<Locale, { h1: string }> = {
  en: {
    h1: "Free online games to play alone or with friends",
  },
  es: {
    h1: "Juegos online gratis para jugar solo o con amigos",
  },
  pt: {
    h1: "Jogos online grátis para jogar sozinho ou com amigos",
  },
  tr: {
    h1: "Tek başına ya da arkadaşlarınla oynayabileceğin ücretsiz online oyunlar",
  },
  fr: {
    h1: "Jeux en ligne gratuits, seul ou entre amis",
  },
  de: {
    h1: "Kostenlose Online-Spiele für dich allein oder mit Freunden",
  },
  pl: {
    h1: "Darmowe gry online do grania w pojedynkę lub ze znajomymi",
  },
  it: {
    h1: "Giochi online gratis da giocare da solo o con gli amici",
  },
  nl: {
    h1: "Gratis online spelletjes om alleen of met vrienden te spelen",
  },
  sv: {
    h1: "Gratis onlinespel att spela själv eller med vänner",
  },
  ja: {
    h1: "ひとりでも友だちとでも遊べる無料オンラインゲーム",
  },
  ko: {
    h1: "혼자서도 친구와도 즐기는 무료 온라인 게임",
  },
};
