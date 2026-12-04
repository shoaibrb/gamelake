import type { Locale } from "@/lib/i18n";
import { homeCopyEn } from "./en";
import { homeCopyEs } from "./es";
import { homeCopyPt } from "./pt";
import { homeCopyTr } from "./tr";
import { homeCopyFr } from "./fr";
import { homeCopyDe } from "./de";
import { homeCopyIt } from "./it";
import { homeCopyPl } from "./pl";
import { homeCopyNl } from "./nl";
import { homeCopySv } from "./sv";
import { homeCopyJa } from "./ja";
import { homeCopyKo } from "./ko";

/** The home page's long copy, one per language (each written for its own market, 1,000+ words). */
export const homeCopy: Record<Locale, string> = { en: homeCopyEn, es: homeCopyEs, pt: homeCopyPt, tr: homeCopyTr, fr: homeCopyFr, de: homeCopyDe, it: homeCopyIt, pl: homeCopyPl, nl: homeCopyNl, sv: homeCopySv, ja: homeCopyJa, ko: homeCopyKo };
