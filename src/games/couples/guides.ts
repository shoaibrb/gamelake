import type { Locale } from "@/lib/i18n";
import type { DeckGuide } from "./types";
import { GUIDE as fallinloveGuide } from "./decks/fallinlove.guide";
import { GUIDE as flirtyGuide } from "./decks/flirty.guide";
import { GUIDE as memoriesGuide } from "./decks/memories.guide";
import { GUIDE as redgreenGuide } from "./decks/redgreen.guide";
import { GUIDE as hottakesGuide } from "./decks/hottakes.guide";
import { GUIDE as mostlikelyGuide } from "./decks/mostlikely.guide";

/** The page guide of every couples game, by language (written by scripts/couples/register.ts). */
export const COUPLE_GUIDES: Record<string, Record<Locale, DeckGuide>> = {
  fallinlove: fallinloveGuide,
  flirty: flirtyGuide,
  memories: memoriesGuide,
  redgreen: redgreenGuide,
  hottakes: hottakesGuide,
  mostlikely: mostlikelyGuide,
};
