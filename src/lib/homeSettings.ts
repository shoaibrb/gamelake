/**
 * Admin › Home spotlight: which ids the admin may pin. Imports the full games list, so it stays out of the home page's browser
 * code: only functions/api and the admin use it.
 */
import { LISTED_CATEGORIES } from "./categories";
import type { Category } from "./gameCovers";
import { games } from "./games";
import { HUBS, type HubId } from "./hubs/defs";

/** Any game on the site: what the admin may pin on the home wall. */
export const anyGame = (id: string) => games.some((x) => x.id === id);

/** A hub page's wall ("hub:quiz" …): pinned like a home row. */
const hubOf = (key: string): HubId | null => (key.startsWith("hub:") && key.slice(4) in HUBS ? (key.slice(4) as HubId) : null);

/** The home page's rows: "new" or a kind of game; and the hub pages' walls ("hub:<id>"). */
export const isRow = (key: string) => key === "new" || LISTED_CATEGORIES.includes(key as Category) || !!hubOf(key);
/** May this game go in this row: any game in "New on GameLake", only that kind's games in a kind's row. */
export const fitsRow = (row: string, id: string) => {
  const g = games.find((x) => x.id === id);
  const hub = hubOf(row);
  if (hub) return !!g && HUBS[hub].games.includes(id);
  return !!g && (row === "new" || g.category === row);
};
