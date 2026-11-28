import { locales, type Locale } from "./i18n";
import { GAME_CATS, GAME_ROWS } from "./gameIndex";
import type { Category } from "./gameCovers";

/**
 * A game's name and category without games.ts: browser code imports these from here (games.ts re-exports them for
 * server code), so a game page doesn't load every game's slugs and blurbs in twelve languages.
 */
type Row = { c: Category; n: string[] };
let index: Map<string, Row> | null = null;
function rows(): Map<string, Row> {
  if (!index) {
    index = new Map();
    for (const r of GAME_ROWS) {
      const [id, c, ...n] = r.split("\t");
      index.set(id, { c: GAME_CATS[+c], n });
    }
  }
  return index;
}

export function gameName(id: string, locale: Locale): string {
  const n = rows().get(id)?.n;
  return n ? n[locales.indexOf(locale)] || n[0] : id;
}

/** Every name of a game, by language (for code that keeps a Game-shaped `name`). */
export function gameNames(id: string): Record<Locale, string> | undefined {
  const g = rows().get(id);
  return g && (Object.fromEntries(locales.map((l, i) => [l, g.n[i] || g.n[0]])) as Record<Locale, string>);
}

export const categoryOf = (id: string): Category | undefined => rows().get(id)?.c;

/** Every game's id, in games.ts order. */
export const gameIds = (): string[] => [...rows().keys()];
