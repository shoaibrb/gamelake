/**
 * What the table server needs of each couples game: the light meta and the cards. Kept apart from
 * registry.ts, which the browser loads lazily; the Worker bundles these directly.
 * (Written by scripts/couples/register.ts.)
 */
import type { DeckMeta, Item } from "./types";
import { fallinlove } from "./decks/fallinlove.meta";
import { ITEMS as fallinloveItems } from "./decks/fallinlove.items";
import { flirty } from "./decks/flirty.meta";
import { ITEMS as flirtyItems } from "./decks/flirty.items";
import { memories } from "./decks/memories.meta";
import { ITEMS as memoriesItems } from "./decks/memories.items";
import { redgreen } from "./decks/redgreen.meta";
import { ITEMS as redgreenItems } from "./decks/redgreen.items";
import { hottakes } from "./decks/hottakes.meta";
import { ITEMS as hottakesItems } from "./decks/hottakes.items";
import { mostlikely } from "./decks/mostlikely.meta";
import { ITEMS as mostlikelyItems } from "./decks/mostlikely.items";

export const SERVER_DECKS: { meta: DeckMeta; items: Item[] }[] = [
  { meta: fallinlove, items: fallinloveItems },
  { meta: flirty, items: flirtyItems },
  { meta: memories, items: memoriesItems },
  { meta: redgreen, items: redgreenItems },
  { meta: hottakes, items: hottakesItems },
  { meta: mostlikely, items: mostlikelyItems },
];
