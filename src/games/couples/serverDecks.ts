/**
 * What the table server needs of each couples game: the light meta and the cards. Kept apart from
 * registry.ts, which the browser loads lazily; the Worker bundles these directly.
 * (Written by scripts/couples/register.ts.)
 */
import type { DeckMeta, Item } from "./types";
import { fallinlove } from "./decks/fallinlove.meta";
import { ITEMS as fallinloveItems } from "./decks/fallinlove.items";
import { redgreen } from "./decks/redgreen.meta";
import { ITEMS as redgreenItems } from "./decks/redgreen.items";
import { hottakes } from "./decks/hottakes.meta";
import { ITEMS as hottakesItems } from "./decks/hottakes.items";

export const SERVER_DECKS: { meta: DeckMeta; items: Item[] }[] = [
  { meta: fallinlove, items: fallinloveItems },
  { meta: redgreen, items: redgreenItems },
  { meta: hottakes, items: hottakesItems },
];
