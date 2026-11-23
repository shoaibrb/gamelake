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
import type { LegalSet } from "./types";

/** Legal pages per language; a language without its own file falls back to English. */
const sets: Partial<Record<Locale, LegalSet>> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

export function legalSet(locale: Locale): LegalSet {
  return sets[locale] ?? en;
}
