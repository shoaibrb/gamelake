import type { DeckMeta } from "./types";
import { fallinlove } from "./decks/fallinlove.meta";
import { deepquestions } from "./decks/deepquestions.meta";
import { datenight } from "./decks/datenight.meta";
import { firstdate } from "./decks/firstdate.meta";
import { longdistance } from "./decks/longdistance.meta";
import { flirty } from "./decks/flirty.meta";
import { memories } from "./decks/memories.meta";
import { redgreen } from "./decks/redgreen.meta";
import { wouldyourather } from "./decks/wouldyourather.meta";
import { knowme } from "./decks/knowme.meta";
import { neverhaveiever } from "./decks/neverhaveiever.meta";
import { hottakes } from "./decks/hottakes.meta";
import { lovelanguage } from "./decks/lovelanguage.meta";
import { truthordare } from "./decks/truthordare.meta";
import { mostlikely } from "./decks/mostlikely.meta";
import { compatibility } from "./decks/compatibility.meta";
import { twentyone } from "./decks/twentyone.meta";

/** The couples games, planned and live. A game is live once its meta is in DECKS below (scripts/couples/register.ts writes this file). */
export const COUPLE_IDS = ["fallinlove", "deepquestions", "datenight", "firstdate", "longdistance", "flirty", "memories", "redgreen", "wouldyourather", "knowme", "neverhaveiever", "hottakes", "lovelanguage", "truthordare", "mostlikely", "compatibility", "twentyone"] as const;
export type CoupleId = (typeof COUPLE_IDS)[number];

/** Every couples question game (light: names, packs, scene). The cards load separately (registry.ts). */
export const DECKS: DeckMeta[] = [fallinlove, deepquestions, datenight, firstdate, longdistance, flirty, memories, redgreen, wouldyourather, knowme, neverhaveiever, hottakes, lovelanguage, truthordare, mostlikely, compatibility, twentyone];
