/**
 * Writes src/lib/gameIndex.ts: each game's category and name in every language, and nothing else, so code in the
 * browser that only needs a game's name (labels, titles, end cards, the profile) doesn't load games.ts (every game's
 * slugs and blurbs in twelve languages, ~75 KB gzip) on every game page.
 *   npx tsx scripts/games/index.ts           write it (run after changing a game's name or category in games.ts)
 *   npx tsx scripts/games/index.ts --check   fail if it is out of date (scripts/release-check.mjs runs this)
 */
import fs from "node:fs";
import path from "node:path";
import { games } from "../../src/lib/games";
import { locales } from "../../src/lib/i18n";

const file = path.resolve(__dirname, "../../src/lib/gameIndex.ts");
// a name the same as the English one is written as 0 (gameNames.ts reads it as the English name): fewer bytes on every page
const rows = games.map((g) => `  ${JSON.stringify(g.id)}: { c: ${JSON.stringify(g.category)}, n: ${JSON.stringify(locales.map((l, i) => (i && g.name[l] === g.name.en ? 0 : g.name[l])))} },`);
const text = `import type { Category } from "./gameCovers";

/**
 * Each game's category and its name in every language, in the order of \`locales\` (src/lib/i18n.ts; 0 = the same as English). Written by
 * scripts/games/index.ts from games.ts: change games.ts and run it again (the release check fails while it's stale).
 * Read it through src/lib/gameNames.ts.
 */
export const GAME_INDEX: Record<string, { c: Category; n: readonly (string | 0)[] }> = {
${rows.join("\n")}
};
`;

if (process.argv.includes("--check")) {
  const now = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (now !== text) {
    console.error("src/lib/gameIndex.ts is out of date: run npx tsx scripts/games/index.ts");
    process.exit(1);
  }
  console.log(`gameIndex.ts up to date (${games.length} games)`);
} else {
  fs.writeFileSync(file, text);
  console.log(`wrote src/lib/gameIndex.ts (${games.length} games)`);
}
