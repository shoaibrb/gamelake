/**
 * Grades classic FreeCell deals by how much searching the solver needs.
 * Writes src/games/freecell/deals.json. Run: npx tsx scripts/freecell-deals.ts
 */
import { writeFileSync } from "node:fs";
import { deal, solve } from "../src/games/freecell/engine";

const N = Number(process.argv[2] ?? 600);
const rows: [number, number][] = [];
for (let n = 1; n <= N; n++) {
  if (n === 11982) continue;
  const r = solve(deal(n), 25000);
  rows.push([n, r.solved ? r.nodes : 99999]);
}
rows.sort((a, b) => a[1] - b[1]);
const ids = rows.map((r) => r[0]);
const third = Math.floor(ids.length / 3);
const json = { easy: ids.slice(0, third), medium: ids.slice(third, third * 2), hard: ids.slice(third * 2) };
writeFileSync("src/games/freecell/deals.json", JSON.stringify(json));
console.log(Object.fromEntries(Object.entries(json).map(([k, v]) => [k, v.length])));
