import type { Locale } from "./i18n";
import type { Game, GameArt } from "./games";
import { DECKS, type CoupleId } from "@/games/couples/decks";

/**
 * The couples question games (src/games/couples/decks) as entries for the site's registries, so adding a
 * game there lists it everywhere: the game list, scenes, quick-start card, genre and the online table.
 */
export const coupleGames: Game[] = DECKS.map((d) => ({
  id: d.id,
  art: d.id as GameArt,
  category: "couples",
  original: true,
  name: d.name,
  slug: d.slug,
  blurb: d.blurb,
}));

export const coupleIds = DECKS.map((d) => d.id as CoupleId);

export const coupleQuick: Record<string, Record<Locale, readonly [string, string, string]>> = Object.fromEntries(DECKS.map((d) => [d.id, d.quickstart]));
