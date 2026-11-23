import { HZ, newRun, progressOf, step, type Inputs } from "../../../src/games/dirtflip/engine";
import { levelAt, PER_WORLD } from "../../../src/games/dirtflip/levels";
import type { RacePlugin } from "./types";

type Mine = { t: number; pct: number };

/**
 * Dirt Flip Challenge: both riders get the same level of Pine Ridge. The browser sends every key change of its run so far
 * ([step, keys] pairs, 240 steps a second); the table replays the run with the same engine and takes its own progress, so
 * nobody can claim a time they didn't ride. A run can't be ahead of the clock (steps ≤ time gone, with a little slack), and
 * the first across the finish wins.
 */
export const dirtflip: RacePlugin<{ level: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const level = Math.floor(rand() * PER_WORLD);
    return { secret: { level }, pub: { level } };
  },
  seat: () => ({ t: 0, pct: 0 }),
  act(sec, mine, d, _locale, ms) {
    const inp = (d as { i?: unknown } | null)?.i;
    const upTo = (d as { t?: unknown } | null)?.t;
    if (!Array.isArray(inp) || inp.length > 4000 || typeof upTo !== "number" || !Number.isInteger(upTo) || upTo < 0) return null;
    // steps can't run ahead of the race clock (0.6 s slack for the countdown edge and the network)
    if (upTo > (ms / 1000 + 0.6) * HZ) return null;
    if (mine && upTo <= mine.t) return null;
    const run: Inputs = [];
    let prev = -1;
    for (const e of inp) {
      if (!Array.isArray(e) || e.length !== 2) return null;
      const [t, k] = e as [unknown, unknown];
      if (typeof t !== "number" || typeof k !== "number" || !Number.isInteger(t) || !Number.isInteger(k) || t < prev || t > upTo || k < 0 || k > 15) return null;
      prev = t;
      run.push([t, k]);
    }
    const s = newRun(levelAt(sec.level));
    let i = 0;
    let keys = 0;
    while (!s.done && s.t < upTo) {
      while (i < run.length && run[i][0] <= s.t) keys = run[i++][1];
      step(s, keys);
    }
    const pct = Math.round(progressOf(s) * 100);
    return { mine: { t: s.t, pct }, pct, ...(s.done ? { done: true } : {}) };
  },
  view: (_sec, mine) => mine,
};
