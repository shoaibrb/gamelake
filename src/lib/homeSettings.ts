/**
 * Admin › Home spotlight: which ids the admin may pin. Imports the full games list, so it stays out of the home page's browser
 * code: only functions/api and the admin use it.
 */
import { LISTED_CATEGORIES } from "./categories";
import type { Category } from "./gameCovers";
import { games } from "./games";

/** Any game on the site: what the admin may pin on the home wall. */
export const anyGame = (id: string) => games.some((x) => x.id === id);

/** The home page's rows: "new" or a kind of game. */
export const isRow = (key: string) => key === "new" || LISTED_CATEGORIES.includes(key as Category);
/** May this game go in this row: any game in "New on GameLake", only that kind's games in a kind's row. */
export const fitsRow = (row: string, id: string) => {
  const g = games.find((x) => x.id === id);
  return !!g && (row === "new" || g.category === row);
};
