/**
 * Finds Golf deals the solver can clear under each level's King rule, then
 * grades them. Easy: ranks wrap round, leaving out the deals a casual player
 * (any card that fits, else a new stock card) does worst on. Medium (and the
 * Daily): no wrap, every clearable deal. Hard: nothing on a King, leaving out the
 * deals a steady player (who looks two cards ahead) nearly clears. Each deal gets
 * a par of 3, 4 or 5 from the steady player's score, like the holes of a real
 * course.
 * Writes src/games/golf/deals.json as { level: [[seed, par], …] }.
 * Run: npx tsx scripts/golf-deals.ts [seeds]
 */
import { writeFileSync } from "node:fs";
import { mulberry32 } from "../src/games/cards/cards";
import { apply, casualPlay, clears, deal, holeScore, over, plays, type Level, type State } from "../src/games/golf/engine";

/** A steady player: plays the card that keeps the run going longest (two cards ahead), else draws. */
function steadyPlay(start: State): number {
  let s = start;
  while (!over(s)) {
    const p = plays(s);
    if (!p.length) {
      s = apply(s, { k: "draw" });
      continue;
    }
    let best = p[0];
    let bv = -1;
    for (const c of p) {
      const n = apply(s, { k: "play", col: c });
      let v = 0;
      for (const c2 of plays(n)) v = Math.max(v, 1 + plays(apply(n, { k: "play", col: c2 })).length * 0.1);
      v = v * 10 + s.cols[c].length;
      if (v > bv) {
        bv = v;
        best = c;
      }
    }
    s = apply(s, { k: "play", col: best });
  }
  return holeScore(s);
}

const N = Number(process.argv[2] ?? 1200);
const RUNS = 32;
type Row = { seed: number; avg: number; steady: number };
const rows: Record<Level, Row[]> = { easy: [], medium: [], hard: [] };
const t0 = Date.now();
for (let seed = 1; seed <= N; seed++) {
  for (const lv of ["easy", "medium", "hard"] as Level[]) {
    if (!clears(deal(seed, lv), 600_000).ok) continue;
    const rnd = mulberry32(seed * 31 + lv.length);
    let sum = 0;
    for (let k = 0; k < RUNS; k++) sum += casualPlay(deal(seed, lv), rnd);
    rows[lv].push({ seed, avg: sum / RUNS, steady: steadyPlay(deal(seed, lv)) });
  }
  if (seed % 100 === 0) console.log(seed, ((Date.now() - t0) / 1000).toFixed(0) + "s", Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.length])));
}
/** Par from the steady player's score: the easier the hole, the lower its par. */
const par = (r: Row) => (r.steady <= 2 ? 3 : r.steady <= 5 ? 4 : 5);
const pick = (lv: Level, f: (r: Row) => boolean) => rows[lv].filter(f).map((r) => [r.seed, par(r)] as [number, number]);
const easy = pick("easy", (r) => r.avg < 6);
const medium = pick("medium", () => true);
const hard = pick("hard", (r) => r.steady >= 3);
// the Daily plays by the medium rules; keep its own list so the order never shifts with tuning
const daily = pick("medium", () => true);
writeFileSync("src/games/golf/deals.json", JSON.stringify({ easy, medium, hard, daily }));
const pars = (a: [number, number][]) => [3, 4, 5].map((p) => a.filter((x) => x[1] === p).length).join("/");
console.log({
  easy: [easy.length, pars(easy)],
  medium: [medium.length, pars(medium)],
  hard: [hard.length, pars(hard)],
  daily: [daily.length, pars(daily)],
  clearable: Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, `${v.length}/${N}`])),
});
