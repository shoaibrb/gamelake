import { localePath, type Locale } from "./i18n";

/** The games folder in each language's addresses (/es/juegos/…). Apart from games.ts so a link needs no game list. */
export const gamesSegment: Record<Locale, string> = {
  en: "games",
  es: "juegos",
  pt: "jogos",
  tr: "oyunlar",
  fr: "jeux",
  de: "spiele",
  it: "giochi",
  pl: "gry",
  nl: "spelletjes",
  sv: "spel",
  ja: "games",
  ko: "games",
};

/** A game's page: needs only its slugs (a Game from games.ts fits). */
export function gameHref(locale: Locale, game: { slug: Record<Locale, string> }) {
  return localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`);
}
