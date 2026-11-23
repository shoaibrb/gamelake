/**
 * Writes src/lib/couplePackNames.ts from scripts/couples/packNamesSource.ts (the online tables' option names out of the
 * couples games' strings and decks):
 *   npx tsx scripts/couples/packnames.ts           write it (after changing a pack, case, song, level or world name)
 *   npx tsx scripts/couples/packnames.ts --check   fail if it is out of date (scripts/release-check.mjs runs this)
 */
import fs from "node:fs";
import path from "node:path";
import { locales } from "../../src/lib/i18n";
import { couplePackNames } from "./packNamesSource";

const file = path.resolve(__dirname, "../../src/lib/couplePackNames.ts");
const data = Object.fromEntries(locales.map((l) => [l, couplePackNames(l)]));
const text = `import type { Locale } from "./i18n";

/**
 * Pack names for the online table's option pills, per language: the couples decks' packs and the options of the couples
 * games with online tables (Escape Room's case, Duet's song, Heartstring's level …). Written by scripts/couples/packnames.ts
 * from scripts/couples/packNamesSource.ts; the release check fails while it's stale. Only the names, so the online-table
 * screens (onlineStrings.ts) don't carry those games' whole text.
 */
const NAMES: Record<Locale, Record<string, string>> = ${JSON.stringify(data)};

export const couplePackNames = (locale: Locale): Record<string, string> => NAMES[locale];
`;
if (process.argv.includes("--check")) {
  if ((fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "") !== text) {
    console.error("src/lib/couplePackNames.ts is out of date: run npx tsx scripts/couples/packnames.ts");
    process.exit(1);
  }
  console.log("couplePackNames.ts up to date");
} else {
  fs.writeFileSync(file, text);
  console.log(`wrote src/lib/couplePackNames.ts (${Object.keys(data.en).length} names a language)`);
}
