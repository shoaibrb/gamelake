/**
 * Finds TriPeaks deals the solver can clear under each level's rule, then grades
 * them by how often a casual player (any card that fits, else a new stock card)
 * clears them. Easy: Kings and Aces are neighbours, the friendliest deals.
 * Medium (and the Daily): the same rule, middling deals. Hard: no K–A wrap, the
 * deals a casual player rarely clears.
 * Writes src/games/tripeaks/deals.json. Run: npx tsx scripts/tripeaks-deals.ts [seeds]
 */
import { writeFileSync } from "node:fs";
import { mulberry32 } from "../src/games/cards/cards";
import { casualPlay, clears, deal, type Level } from "../src/games/tripeaks/engine";

const N = Number(process.argv[2] ?? 1500);
const RUNS = 32;
const rows: Record<Level, [number, number][]> = { easy: [], medium: [], hard: [] };
const t0 = Date.now();
for (let seed = 1; seed <= N; seed++) {
  for (const lv of ["easy", "medium", "hard"] as Level[]) {
    // Easy and Medium share the rule: solve once
    if (lv === "medium") {
      const e = rows.easy.find((r) => r[0] === seed);
      if (!e) continue;
    } else if (!clears(deal(seed, lv), 500_000).ok) continue;
    const rnd = mulberry32(seed * 31 + lv.length);
    let w = 0;
    for (let k = 0; k < RUNS; k++) if (casualPlay(deal(seed, lv), rnd)) w++;
    rows[lv].push([seed, w / RUNS]);
  }
  if (seed % 250 === 0) console.log(seed, ((Date.now() - t0) / 1000).toFixed(0) + "s", Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.length])));
}
const by = (a: [number, number][], f: (r: number) => boolean) => a.filter((x) => f(x[1])).map((x) => x[0]);
const easy = by(rows.easy, (r) => r >= 0.5);
const medium = by(rows.medium, (r) => r >= 0.12 && r < 0.5);
const hard = by(rows.hard, (r) => r < 0.25);
// the Daily plays by the medium rules; keep its own list so the order never shifts with tuning
const daily = by(rows.medium, (r) => r >= 0.15 && r < 0.65);
writeFileSync("src/games/tripeaks/deals.json", JSON.stringify({ easy, medium, hard, daily }));
const avg = (lv: Level, ids: number[]) => {
  const m = new Map(rows[lv]);
  return (ids.reduce((a, id) => a + (m.get(id) ?? 0), 0) / Math.max(1, ids.length)).toFixed(2);
};
console.log({
  easy: [easy.length, avg("easy", easy)],
  medium: [medium.length, avg("medium", medium)],
  hard: [hard.length, avg("hard", hard)],
  daily: [daily.length, avg("medium", daily)],
  clearable: Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, `${v.length}/${N}`])),
});
