/**
 * Registers every deck found in src/games/couples/decks (a <id>.meta.ts, <id>.items.ts and <id>.guide.ts):
 *   npx tsx scripts/couples/register.ts
 * Writes src/games/couples/decks.ts (the light metas), serverDecks.ts (metas + cards for the table Worker) and
 * guides.ts (page guides). Run it after adding a deck; the order follows ORDER below, then the rest.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "../../src/games/couples");
const dir = path.join(root, "decks");
const ORDER = ["fallinlove", "deepquestions", "datenight", "firstdate", "longdistance", "flirty", "memories", "redgreen", "wouldyourather", "knowme", "neverhaveiever", "hottakes", "lovelanguage", "truthordare", "mostlikely"];
const found = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".meta.ts"))
  .map((f) => f.replace(".meta.ts", ""))
  .filter((id) => fs.existsSync(path.join(dir, `${id}.items.ts`)) && fs.existsSync(path.join(dir, `${id}.guide.ts`)));
const ids = [...ORDER.filter((i) => found.includes(i)), ...found.filter((i) => !ORDER.includes(i)).sort()];
const all = JSON.stringify(ids.length ? ORDER.concat(found.filter((i) => !ORDER.includes(i))) : ORDER);

fs.writeFileSync(
  path.join(root, "decks.ts"),
  `import type { DeckMeta } from "./types";
${ids.map((i) => `import { ${i} } from "./decks/${i}.meta";`).join("\n")}

/** The couples games, planned and live. A game is live once its meta is in DECKS below (scripts/couples/register.ts writes this file). */
export const COUPLE_IDS = ${all.replace(/","/g, '", "').replace("[", "[").replace(/\]$/, "]")} as const;
export type CoupleId = (typeof COUPLE_IDS)[number];

/** Every couples question game (light: names, packs, scene). The cards load separately (registry.ts). */
export const DECKS: DeckMeta[] = [${ids.join(", ")}];
`,
);
fs.writeFileSync(
  path.join(root, "serverDecks.ts"),
  `/**
 * What the table server needs of each couples game: the light meta and the cards. Kept apart from
 * registry.ts, which the browser loads lazily; the Worker bundles these directly.
 * (Written by scripts/couples/register.ts.)
 */
import type { DeckMeta, Item } from "./types";
${ids.map((i) => `import { ${i} } from "./decks/${i}.meta";\nimport { ITEMS as ${i}Items } from "./decks/${i}.items";`).join("\n")}

export const SERVER_DECKS: { meta: DeckMeta; items: Item[] }[] = [
${ids.map((i) => `  { meta: ${i}, items: ${i}Items },`).join("\n")}
];
`,
);
fs.writeFileSync(
  path.join(root, "guides.ts"),
  `import type { Locale } from "@/lib/i18n";
import type { DeckGuide } from "./types";
${ids.map((i) => `import { GUIDE as ${i}Guide } from "./decks/${i}.guide";`).join("\n")}

/** The page guide of every couples game, by language (written by scripts/couples/register.ts). */
export const COUPLE_GUIDES: Record<string, Record<Locale, DeckGuide>> = {
${ids.map((i) => `  ${i}: ${i}Guide,`).join("\n")}
};
`,
);
console.log(`registered ${ids.length}: ${ids.join(", ")}`);
