/**
 * Words to draw, per language: easy (e), medium (m) and hard (h). Family-friendly things people can draw,
 * no brands, no people's names. The table picks one of each for the artist. One file per language in words/.
 */
import type { Locale } from "@/lib/i18n";
import { de } from "./words/de";
import { en } from "./words/en";
import { es } from "./words/es";
import { fr } from "./words/fr";
import { it } from "./words/it";
import { nl } from "./words/nl";
import { sv } from "./words/sv";
import { ja } from "./words/ja";
import { ko } from "./words/ko";
import { pl } from "./words/pl";
import { pt } from "./words/pt";
import { tr } from "./words/tr";

export type WordList = { e: string[]; m: string[]; h: string[] };
export const WORDS: Record<Locale, WordList> = { en, es, pt, tr, fr, de, it, pl, nl, sv, ja, ko };
