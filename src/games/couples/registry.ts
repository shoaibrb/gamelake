import type { DeckMeta, Item } from "./types";

/**
 * Every couples question game. One entry per game; the files live in decks/:
 *   <id>.meta.ts   light: names, slugs, packs, scene, how-to lines (listed everywhere on the site)
 *   <id>.items.ts  the cards in all six languages (loaded when the game opens; the table server bundles them via serverDecks.ts)
 *   <id>.guide.ts  the text under the game page (read by src/content/guides/couples.ts) (intro, how to play, tips, FAQ) in all six languages
 * To add a game: add the three files, add the id here, give it a cover and an article (see CLAUDE.md).
 */
import { DECKS } from "./decks";

export { DECKS };

export const DECK_IDS = DECKS.map((d) => d.id);
export const deckById = (id: string): DeckMeta | undefined => DECKS.find((d) => d.id === id);
export const isDeck = (id: string) => DECKS.some((d) => d.id === id);

/** The cards of a deck (dynamic: only the open game pays for them). */
export const loadItems = (id: string): Promise<Item[]> => import(`./decks/${id}.items`).then((m) => m.ITEMS as Item[]);
