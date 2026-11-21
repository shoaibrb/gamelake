// Release check: the online tables' copy of each couples game's packs and card counts (src/games/couples/tableIds.ts)
// must match the decks' metas. Rerun scripts/couples/register.ts after changing a deck's packs or rounds.
import { DECKS } from "../../src/games/couples/decks";
import { COUPLE_TABLE } from "../../src/games/couples/tableIds";

const bad: string[] = [];
for (const d of DECKS) {
  const t = COUPLE_TABLE[d.id as keyof typeof COUPLE_TABLE];
  const want = JSON.stringify({ packs: d.packs.map((p) => p.id), rounds: d.rounds });
  if (!t || JSON.stringify({ packs: [...t.packs], rounds: [...t.rounds] }) !== want) bad.push(d.id);
}
for (const id of Object.keys(COUPLE_TABLE)) if (!DECKS.some((d) => d.id === id)) bad.push(`${id} (no deck)`);
if (bad.length) {
  console.log(`tableIds.ts is out of date for: ${bad.join(", ")} (run scripts/couples/register.ts)`);
  process.exit(1);
}
