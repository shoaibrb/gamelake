import type { Locale } from "@/lib/i18n";
import type { DeckGuide } from "./types";
import { GUIDE as fallinloveGuide } from "./decks/fallinlove.guide";
import { GUIDE as redgreenGuide } from "./decks/redgreen.guide";
import { GUIDE as hottakesGuide } from "./decks/hottakes.guide";

/** The page guide of every couples game, by language (written by scripts/couples/register.ts). */
export const COUPLE_GUIDES: Record<string, Record<Locale, DeckGuide>> = {
  fallinlove: fallinloveGuide,
  redgreen: redgreenGuide,
  hottakes: hottakesGuide,
};
