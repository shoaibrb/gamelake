import type { Locale } from "@/lib/i18n";
import type { DeckGuide } from "./types";
import { GUIDE as fallinloveGuide } from "./decks/fallinlove.guide";
import { GUIDE as deepquestionsGuide } from "./decks/deepquestions.guide";
import { GUIDE as datenightGuide } from "./decks/datenight.guide";
import { GUIDE as firstdateGuide } from "./decks/firstdate.guide";
import { GUIDE as longdistanceGuide } from "./decks/longdistance.guide";
import { GUIDE as flirtyGuide } from "./decks/flirty.guide";
import { GUIDE as memoriesGuide } from "./decks/memories.guide";
import { GUIDE as redgreenGuide } from "./decks/redgreen.guide";
import { GUIDE as wouldyouratherGuide } from "./decks/wouldyourather.guide";
import { GUIDE as knowmeGuide } from "./decks/knowme.guide";
import { GUIDE as neverhaveieverGuide } from "./decks/neverhaveiever.guide";
import { GUIDE as hottakesGuide } from "./decks/hottakes.guide";
import { GUIDE as lovelanguageGuide } from "./decks/lovelanguage.guide";
import { GUIDE as truthordareGuide } from "./decks/truthordare.guide";
import { GUIDE as mostlikelyGuide } from "./decks/mostlikely.guide";
import { GUIDE as compatibilityGuide } from "./decks/compatibility.guide";
import { GUIDE as twentyoneGuide } from "./decks/twentyone.guide";

/** The page guide of every couples game, by language (written by scripts/couples/register.ts). */
export const COUPLE_GUIDES: Record<string, Record<Locale, DeckGuide>> = {
  fallinlove: fallinloveGuide,
  deepquestions: deepquestionsGuide,
  datenight: datenightGuide,
  firstdate: firstdateGuide,
  longdistance: longdistanceGuide,
  flirty: flirtyGuide,
  memories: memoriesGuide,
  redgreen: redgreenGuide,
  wouldyourather: wouldyouratherGuide,
  knowme: knowmeGuide,
  neverhaveiever: neverhaveieverGuide,
  hottakes: hottakesGuide,
  lovelanguage: lovelanguageGuide,
  truthordare: truthordareGuide,
  mostlikely: mostlikelyGuide,
  compatibility: compatibilityGuide,
  twentyone: twentyoneGuide,
};
