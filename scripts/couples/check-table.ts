// Release check: the online tables' copy (and the backdrops' copy, scenes.ts) of each couples game's packs and card counts (src/games/couples/tableIds.ts)
// must match the decks' metas. Rerun scripts/couples/register.ts after changing a deck's packs or rounds.
import { DECKS } from "../../src/games/couples/decks";
import { COUPLE_TABLE } from "../../src/games/couples/tableIds";
import { COUPLE_SCENES } from "../../src/games/couples/scenes";

const bad: string[] = [];
for (const d of DECKS) {
  const t = COUPLE_TABLE[d.id as keyof typeof COUPLE_TABLE];
  const want = JSON.stringify({ packs: d.packs.map((p) => p.id), rounds: d.rounds });
  if (!t || JSON.stringify({ packs: [...t.packs], rounds: [...t.rounds] }) !== want) bad.push(d.id);
  if (JSON.stringify(COUPLE_SCENES[d.id]) !== JSON.stringify(d.scene)) bad.push(`${d.id} (scene)`);
}
for (const id of [...Object.keys(COUPLE_TABLE), ...Object.keys(COUPLE_SCENES)]) if (!DECKS.some((d) => d.id === id)) bad.push(`${id} (no deck)`);
if (bad.length) {
  console.log(`tableIds.ts / scenes.ts are out of date for: ${bad.join(", ")} (run scripts/couples/register.ts)`);
  process.exit(1);
}
