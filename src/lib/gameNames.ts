import { locales, type Locale } from "./i18n";
import { GAME_INDEX } from "./gameIndex";
import type { Category } from "./gameCovers";

/**
 * A game's name and category without games.ts: browser code imports these from here (games.ts re-exports them for
 * server code), so a game page doesn't load every game's slugs and blurbs in twelve languages.
 */
export function gameName(id: string, locale: Locale): string {
  const n = GAME_INDEX[id]?.n;
  return n ? n[locales.indexOf(locale)] || (n[0] as string) : id;
}

/** Every name of a game, by language (for code that keeps a Game-shaped `name`). */
export function gameNames(id: string): Record<Locale, string> | undefined {
  const g = GAME_INDEX[id];
  return g && (Object.fromEntries(locales.map((l, i) => [l, g.n[i] || g.n[0]])) as Record<Locale, string>);
}

export const categoryOf = (id: string): Category | undefined => GAME_INDEX[id]?.c;

/** Every game's id, in games.ts order. */
export const gameIds = (): string[] => Object.keys(GAME_INDEX);
