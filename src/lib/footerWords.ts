import type { Locale } from "./i18n";

/** Column headings of the site footer (29 Nov 2026). */
export const footerWords: Record<Locale, { ways: string; season: string }> = {
  en: { ways: "Ways to play", season: "This season" },
  es: { ways: "Formas de jugar", season: "Esta temporada" },
  pt: { ways: "Jeitos de jogar", season: "Nesta temporada" },
  tr: { ways: "Oynama yolları", season: "Bu sezon" },
  fr: { ways: "Façons de jouer", season: "En ce moment" },
  de: { ways: "So wird gespielt", season: "Zur Saison" },
  pl: { ways: "Jak grać", season: "W tym sezonie" },
  it: { ways: "Modi di giocare", season: "Di stagione" },
  nl: { ways: "Manieren om te spelen", season: "Dit seizoen" },
  sv: { ways: "Sätt att spela", season: "Den här säsongen" },
  ja: { ways: "遊び方いろいろ", season: "季節のゲーム" },
  ko: { ways: "플레이 방법", season: "이번 시즌" },
};
