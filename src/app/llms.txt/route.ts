import {
  articlePath,
  articlesForGame,
  gamesWithGuides,
  guidesPath,
} from "@/content/articles";
import { guideStrings } from "@/lib/guideStrings";
import { guideLocales, guidesIndexPath, localizedArticles } from "@/lib/guides";
import { localeNames, locales } from "@/lib/i18n";
import { CATEGORIES, categoryCopy, categoryPath, gamesIn } from "@/lib/categories";
import { gameAlternates } from "@/components/GameView";
import { guideSet } from "@/content/guides";
import { games } from "@/lib/games";
import { parentOf, variantAlternates, variants } from "@/lib/variants";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * /llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for
 * language models, built at export time from the same data as the pages.
 */
export function GET() {
  const en = guideSet("en");
  const lines = [
    "# GameLake",
    "",
    "> GameLake (gamelake.com) is a free browser games portal with classic puzzle, word, card and board games, built for phones and computers. No account needed; play in the browser or save games for offline play. The site is available in English, Spanish, Portuguese, Turkish, French, German, Polish and Italian.",
    "",
    `Hops the turtle is the site's mascot and the computer opponent in the board games. Every Solitaire deal and Mahjong board on GameLake can be won, Minesweeper boards can always be solved without guessing (with a Teach me button that explains the next move), and ${games.filter((g) => g.daily).length} games, including Crossword, Sudoku, Solitaire, Mahjong, 2048 and Minesweeper, have a daily puzzle shared by all players. The strategy guides explain rules, setup and how to win, with diagrams.`,
    "",
    "## Categories",
    "",
    ...CATEGORIES.map(
      (c) =>
        `- [${categoryCopy("en", c).h1}](${siteUrl}${categoryPath("en", c)}): ${gamesIn(c).length} games: ${gamesIn(c).map((g) => g.name.en).join(", ")}. Also in ${locales.filter((l) => l !== "en").map((l) => `${localeNames[l]} (${siteUrl}${categoryPath(l, c)})`).join(", ")}.`,
    ),
    "",
    "## Games",
    "",
    ...games.map(
      (g) =>
        `- [${g.name.en}](${siteUrl}${gameAlternates(g).en}): ${en.games[g.id]?.intro ?? g.blurb.en}`,
    ),
    "",
    "### Variations",
    "",
    ...variants.map(
      (v) =>
        `- [${v.name.en}](${siteUrl}${variantAlternates(v).en}): ${parentOf(v).name.en} on one setting. ${en.games[v.id]?.intro ?? v.blurb.en}`,
    ),
    "",
    "## Guides",
    "",
    `- [All guides](${siteUrl}${guidesPath}): index of strategy guides, grouped by game.`,
    ...gamesWithGuides().flatMap((g) =>
      articlesForGame(g.id).map(
        (a) => `- [${a.title}](${siteUrl}${articlePath(a)}): ${a.description}`,
      ),
    ),
    ...guideLocales()
      .filter((l) => l !== "en")
      .map(
        (l) =>
          `- [${guideStrings[l].indexH1} (${localeNames[l]})](${siteUrl}${guidesIndexPath(l)}): ${localizedArticles(l).length} of the guides above, translated (lang=${l}).`,
      ),
    "",
    "## Optional",
    "",
    `- [About GameLake](${siteUrl}/about/)`,
    `- [For developers](${siteUrl}/developers/): embed any GameLake game on another site for free (iframe with a GameLake bar), or submit an HTML5 game for review.`,
    `- [Contribute](${siteUrl}/contribute/): fix a translation, report a bug, suggest a game or share an idea.`,
    `- [Privacy policy](${siteUrl}/privacy/)`,
    `- [Terms of use](${siteUrl}/terms/)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
