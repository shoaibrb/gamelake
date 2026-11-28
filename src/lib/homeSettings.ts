/**
 * Admin › Home spotlight: which ids the admin may pin. Imports the full games list, so it stays out of the home page's browser
 * code: only functions/api and the admin use it.
 */
import { games } from "./games";

/** Any game on the site: what the admin may pin on the home wall. */
export const anyGame = (id: string) => games.some((x) => x.id === id);
