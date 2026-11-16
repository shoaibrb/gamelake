/**
 * What the table server needs of each couples game: the light meta and the cards. Kept apart from
 * registry.ts, which the browser loads lazily; the Worker bundles these directly.
 * (Written by scripts/couples/register.ts.)
 */
import type { DeckMeta, Item } from "./types";
import { fallinlove } from "./decks/fallinlove.meta";
import { ITEMS as fallinloveItems } from "./decks/fallinlove.items";
import { deepquestions } from "./decks/deepquestions.meta";
import { ITEMS as deepquestionsItems } from "./decks/deepquestions.items";
import { datenight } from "./decks/datenight.meta";
import { ITEMS as datenightItems } from "./decks/datenight.items";
import { firstdate } from "./decks/firstdate.meta";
import { ITEMS as firstdateItems } from "./decks/firstdate.items";
import { longdistance } from "./decks/longdistance.meta";
import { ITEMS as longdistanceItems } from "./decks/longdistance.items";
import { flirty } from "./decks/flirty.meta";
import { ITEMS as flirtyItems } from "./decks/flirty.items";
import { memories } from "./decks/memories.meta";
import { ITEMS as memoriesItems } from "./decks/memories.items";
import { redgreen } from "./decks/redgreen.meta";
import { ITEMS as redgreenItems } from "./decks/redgreen.items";
import { wouldyourather } from "./decks/wouldyourather.meta";
import { ITEMS as wouldyouratherItems } from "./decks/wouldyourather.items";
import { knowme } from "./decks/knowme.meta";
import { ITEMS as knowmeItems } from "./decks/knowme.items";
import { neverhaveiever } from "./decks/neverhaveiever.meta";
import { ITEMS as neverhaveieverItems } from "./decks/neverhaveiever.items";
import { hottakes } from "./decks/hottakes.meta";
import { ITEMS as hottakesItems } from "./decks/hottakes.items";
import { lovelanguage } from "./decks/lovelanguage.meta";
import { ITEMS as lovelanguageItems } from "./decks/lovelanguage.items";
import { truthordare } from "./decks/truthordare.meta";
import { ITEMS as truthordareItems } from "./decks/truthordare.items";
import { mostlikely } from "./decks/mostlikely.meta";
import { ITEMS as mostlikelyItems } from "./decks/mostlikely.items";
import { compatibility } from "./decks/compatibility.meta";
import { ITEMS as compatibilityItems } from "./decks/compatibility.items";
import { twentyone } from "./decks/twentyone.meta";
import { ITEMS as twentyoneItems } from "./decks/twentyone.items";

export const SERVER_DECKS: { meta: DeckMeta; items: Item[] }[] = [
  { meta: fallinlove, items: fallinloveItems },
  { meta: deepquestions, items: deepquestionsItems },
  { meta: datenight, items: datenightItems },
  { meta: firstdate, items: firstdateItems },
  { meta: longdistance, items: longdistanceItems },
  { meta: flirty, items: flirtyItems },
  { meta: memories, items: memoriesItems },
  { meta: redgreen, items: redgreenItems },
  { meta: wouldyourather, items: wouldyouratherItems },
  { meta: knowme, items: knowmeItems },
  { meta: neverhaveiever, items: neverhaveieverItems },
  { meta: hottakes, items: hottakesItems },
  { meta: lovelanguage, items: lovelanguageItems },
  { meta: truthordare, items: truthordareItems },
  { meta: mostlikely, items: mostlikelyItems },
  { meta: compatibility, items: compatibilityItems },
  { meta: twentyone, items: twentyoneItems },
];
