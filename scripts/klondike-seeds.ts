/**
 * Finds Klondike deals that are winnable, sorted by how much searching the
 * solver needed (a rough difficulty). Writes src/games/solitaire/seeds.json.
 * Run: npx tsx scripts/klondike-seeds.ts
 */
import { writeFileSync } from "node:fs";
import { deal, solve } from "../src/games/solitaire/engine";

const want = Number(process.argv[2] ?? 400);
const out: Record<string, [number, number][]> = { d1: [], d3: [] };
const t0 = Date.now();
let tried = 0;
for (let seed = 1; (out.d1.length < want || out.d3.length < want) && seed < 200000; seed++) {
  tried++;
  if (out.d1.length < want) {
    const r = solve(deal(seed, 1), 60000);
    if (r.solved) out.d1.push([seed, r.nodes]);
  }
  if (out.d3.length < want) {
    const r = solve(deal(seed, 3), 60000);
    if (r.solved) out.d3.push([seed, r.nodes]);
  }
}
console.log(`tried ${tried} seeds in ${((Date.now() - t0) / 1000).toFixed(1)}s; d1 ${out.d1.length}, d3 ${out.d3.length}`);
const pick = (a: [number, number][]) => a.sort((x, y) => x[1] - y[1]).map((x) => x[0]);
const d1 = pick(out.d1);
const d3 = pick(out.d3);
const third = (a: number[], k: number) => a.slice(Math.floor((a.length * k) / 3), Math.floor((a.length * (k + 1)) / 3));
// easy: draw 1, the quickest-to-solve two thirds; medium: draw 3, easier half; hard: draw 3, the toughest half; daily: middle draw-1 third
const json = { easy: d1.slice(0, Math.floor((d1.length * 2) / 3)), medium: d3.slice(0, Math.floor(d3.length / 2)), hard: d3.slice(Math.floor(d3.length / 2)), daily: third(d1, 1) };
writeFileSync("src/games/solitaire/seeds.json", JSON.stringify(json));
console.log(Object.fromEntries(Object.entries(json).map(([k, v]) => [k, v.length])));
