/**
 * Finds Pyramid deals the solver can win under each level's redeal rule, then
 * grades them by how often a casual player (any pair it sees, else draw) wins.
 * Easy: unlimited redeals, the friendliest deals. Medium (and the Daily): two
 * redeals, middling deals. Hard: one redeal, the deals a casual player rarely wins.
 * Writes src/games/pyramid/deals.json. Run: npx tsx scripts/pyramid-deals.ts [seeds]
 */
import { writeFileSync } from "node:fs";
import { mulberry32 } from "../src/games/cards/cards";
import { casualPlay, deal, solve, type Level } from "../src/games/pyramid/engine";

const N = Number(process.argv[2] ?? 1500);
const RUNS = 24;
const rows: Record<Level, [number, number][]> = { easy: [], medium: [], hard: [] };
const t0 = Date.now();
for (let seed = 1; seed <= N; seed++) {
  for (const lv of ["easy", "medium", "hard"] as Level[]) {
    if (!solve(deal(seed, lv), 400_000).solved) continue;
    const rnd = mulberry32(seed * 31 + lv.length);
    let w = 0;
    for (let k = 0; k < RUNS; k++) if (casualPlay(deal(seed, lv), rnd)) w++;
    rows[lv].push([seed, w / RUNS]);
  }
  if (seed % 250 === 0) console.log(seed, ((Date.now() - t0) / 1000).toFixed(0) + "s", Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.length])));
}
const by = (a: [number, number][], f: (r: number) => boolean) => a.filter((x) => f(x[1])).map((x) => x[0]);
const easy = by(rows.easy, (r) => r >= 0.6);
const medium = by(rows.medium, (r) => r >= 0.2 && r < 0.75);
const hard = by(rows.hard, (r) => r < 0.3);
// the Daily plays by the medium rules; keep its own list so the order never shifts with tuning
const daily = by(rows.medium, (r) => r >= 0.25 && r < 0.8);
const json = { easy, medium, hard, daily };
writeFileSync("src/games/pyramid/deals.json", JSON.stringify(json));
const avg = (lv: Level, ids: number[]) => {
  const m = new Map(rows[lv]);
  return (ids.reduce((a, id) => a + (m.get(id) ?? 0), 0) / Math.max(1, ids.length)).toFixed(2);
};
console.log({
  easy: [easy.length, avg("easy", easy)],
  medium: [medium.length, avg("medium", medium)],
  hard: [hard.length, avg("hard", hard)],
  daily: [daily.length, avg("medium", daily)],
  solvable: Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, `${v.length}/${N}`])),
});
