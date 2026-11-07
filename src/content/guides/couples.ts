import type { Locale } from "@/lib/i18n";
import { COUPLE_GUIDES } from "@/games/couples/guides";
import type { Guide } from "./types";

/** The page guides of the couples question games (their text lives with each deck: decks/<id>.guide.ts). */
export function coupleGuides(locale: Locale): Record<string, Guide> {
  return Object.fromEntries(Object.entries(COUPLE_GUIDES).map(([id, g]) => [id, g[locale]]));
}
