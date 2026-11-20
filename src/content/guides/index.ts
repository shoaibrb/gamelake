import type { Locale } from "@/lib/i18n";
import de from "./de";
import en from "./en";
import es from "./es";
import fr from "./fr";
import it from "./it";
import nl from "./nl";
import sv from "./sv";
import ja from "./ja";
import ko from "./ko";
import pl from "./pl";
import pt from "./pt";
import tr from "./tr";
import type { GuideSet } from "./types";
import { coupleGuides } from "./couples";
import { variantGuides } from "./variantGuides";

/** Guides per language; a language without its own file falls back to English. */
const base: Partial<Record<Locale, GuideSet>> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

/** Each language's guides plus the guides of the variation pages (keyed by variation id). */
const sets = Object.fromEntries(
  Object.entries(base).map(([l, g]) => [l, { ...g, games: { ...g.games, ...variantGuides[l as Locale], ...coupleGuides(l as Locale) } }]),
) as Partial<Record<Locale, GuideSet>>;

export function guideSet(locale: Locale): GuideSet {
  return sets[locale] ?? sets.en!;
}
