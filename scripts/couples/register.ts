/**
 * Registers every deck found in src/games/couples/decks (a <id>.meta.ts, <id>.items.ts and <id>.guide.ts):
 *   npx tsx scripts/couples/register.ts
 * Writes src/games/couples/ids.ts, decks.ts (the light metas), tableIds.ts (packs for the online tables), serverDecks.ts (metas + cards for the table Worker) and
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
  path.join(root, "ids.ts"),
  `/** The couples games, planned and live (decks.ts keeps the live ones' metas). Its own file so code that only needs the
 * ids (covers, the online tables' list) doesn't load every deck's names and steps in twelve languages. */
export const COUPLE_IDS = ${all.replace(/","/g, '", "').replace("[", "[").replace(/\]$/, "]")} as const;
export type CoupleId = (typeof COUPLE_IDS)[number];
`,
);
fs.writeFileSync(
  path.join(root, "decks.ts"),
  `import type { DeckMeta } from "./types";
${ids.map((i) => `import { ${i} } from "./decks/${i}.meta";`).join("\n")}

/** The couples games, planned and live (ids.ts). A game is live once its meta is in DECKS below (scripts/couples/register.ts writes this file). */
export { COUPLE_IDS, type CoupleId } from "./ids";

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
// the online tables' copy of each deck's packs and card counts (tableIds.ts; scripts/couples/check-table.ts checks it)
void (async () => {
const table: Record<string, { packs: string[]; rounds: number[] }> = {};
const scenes: Record<string, unknown> = {};
for (const i of ids) {
  const meta = (await import(path.join(dir, `${i}.meta.ts`)))[i] as { packs: { id: string }[]; rounds: number[]; scene: unknown };
  table[i] = { packs: meta.packs.map((p) => p.id), rounds: meta.rounds };
  scenes[i] = meta.scene;
}
// each deck's backdrop, for the shared scene list (games/shared/scenes.ts): every game page loads that list, and it used to
// pull every deck's meta (names, steps, quick start in twelve languages) with it
fs.writeFileSync(
  path.join(root, "scenes.ts"),
  `/** Each couples game's backdrop (its meta's \`scene\`), for games/shared/scenes.ts. Written by scripts/couples/register.ts;
 * the release check (scripts/couples/check-table.ts) fails if it no longer matches the metas. */
export const COUPLE_SCENES: Record<string, { c: readonly [string, string, string]; glow?: string; mark: string }> = ${JSON.stringify(scenes)};
`,
);
fs.writeFileSync(
  path.join(root, "tableIds.ts"),
  `import type { CoupleId } from "./ids";

/**
 * Each couples game's pack ids and card counts, for the online tables (tableMeta.ts). Written by scripts/couples/register.ts;
 * the release check (scripts/couples/check-table.ts) fails if it no longer matches the decks' metas. Kept apart from the metas
 * so the list of online games (loaded on every page) doesn't carry every deck's text in twelve languages.
 */
export const COUPLE_TABLE: Record<CoupleId, { packs: readonly string[]; rounds: readonly number[] }> = ${JSON.stringify(table)};
`,
);
console.log(`registered ${ids.length}: ${ids.join(", ")}`);
})();
