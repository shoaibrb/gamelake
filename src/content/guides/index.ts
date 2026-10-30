import type { Locale } from "@/lib/i18n";
import de from "./de";
import en from "./en";
import es from "./es";
import fr from "./fr";
import pt from "./pt";
import tr from "./tr";
import type { GuideSet } from "./types";

/** Guides per language; a language without its own file falls back to English. */
const sets: Partial<Record<Locale, GuideSet>> = { en, es, pt, tr, fr, de };

export function guideSet(locale: Locale): GuideSet {
  return sets[locale] ?? en;
}
