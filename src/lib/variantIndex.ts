import type { Locale } from "./i18n";
import type { VariantId } from "./variants";

/**
 * Which languages of each variation page ask Google to index them (Shoaib, 28 Nov 2026: "we shouldn't be duping").
 *
 * Every variation exists in all 12 languages for players, but a copy that answers no search in its market is a thin
 * translation, the kind Google's November 2026 core update punished. Decided from Search Console (last 90 days to 28 Nov
 * 2026, every variation URL) and the Ahrefs notes beside each variation in variants.ts. A language is kept when:
 * - its page had 5+ impressions in those 90 days (the difficulty pages rank: es "solitario spider 1 palo" sat at
 *   position 10.8 with 1,253 impressions, more than the main Spider page), or
 * - it is the variation's own market (a country map pack in that country's language; the market named in the Ahrefs note).
 * The other languages say noindex (still followed), leave the sitemap and drop out of hreflang. Players keep every page.
 * Japanese, Korean, Dutch and Swedish pages are also held by the index plan's language steps until those are released.
 *
 * `null` = every language (the seasonal pages: they went up in mid-November and earn their searches in December, so
 * there is no data yet; look again in mid-January with the season's Search Console numbers).
 * A new variation must get an entry here (the build checks it).
 */
export const VARIANT_INDEX: Record<VariantId, Locale[] | null> = {
  "solitaire-turn-3": ["en", "es", "pt", "tr", "fr", "pl", "it"],
  "spider-4-suits": ["en", "es", "fr", "pl"],
  "spider-1-suit": ["en", "es", "pt", "tr", "fr", "de", "pl"],
  "wordsearch-hard": ["en"],
  "wordsearch-kids": ["en", "it"],
  "mapquiz-europe": ["en", "fr", "de", "it"],
  "mapquiz-africa": ["en", "fr", "de", "pl", "it"],
  "mapquiz-asia": ["en", "pl"],
  "mapquiz-middle-east": ["en"],
  "mapquiz-north-america": ["en"],
  "mapquiz-central-america": ["en"],
  "mapquiz-south-america": ["en", "pt", "tr"],
  "mapquiz-oceania": ["en"],
  "mapquiz-us-states": ["en", "es", "de", "pl", "it"],
  "mapquiz-es-provinces": ["es", "pt", "pl", "it"],
  "mapquiz-tr-provinces": ["tr"],
  "mapquiz-br-states": ["pt", "es", "it"],
  "mapquiz-fr-departments": ["fr", "es"],
  "mapquiz-de-states": ["de", "it"],
  "mapquiz-it-regions": ["it", "en", "de"],
  "mapquiz-pl-voivodeships": ["pl"],
  "mapquiz-nl-provinces": ["nl"],
  "mapquiz-se-counties": ["sv"],
  "mapquiz-jp-prefectures": ["ja"],
  "mapquiz-kr-provinces": ["ko"],
  "flags-capitals": ["en", "es", "fr"],
  "flags-capitals-europe": ["en", "es", "fr", "pl", "it"],
  // bingo caller / number drawer is its own tool, searched in the big bingo markets (no Search Console data yet)
  "bingo-caller": ["en", "es", "pt", "fr", "de", "it"],
  "klaverjassen-amsterdam": ["nl"],
  "shogi-tsume": ["ja"],
  "spotdiff-hard": ["ja", "pt"],
  "colorbynumber-math": ["en", "fr"],
  "wordsearch-christmas": null,
  "xmasquiz-movies": null,
  "xmasquiz-riddles": null,
  "xmasquiz-emoji": null,
  "bingo-christmas": null,
  "scramble-christmas": null,
  "hopsketch-christmas": null,
  "solitaire-christmas": null,
  "mahjong-christmas": null,
  "jigsaw-christmas": null,
  "crossword-christmas": null,
  "wordsearch-newyear": null,
  "bingo-newyear": null,
  "xmasquiz-newyear": null,
  "wordsearch-valentine": null,
  "crossword-valentine": null,
};

/** The languages a variation is indexed in, or undefined for all of them. */
export function variantIndexIn(id: VariantId): Locale[] | undefined {
  return VARIANT_INDEX[id] ?? undefined;
}
