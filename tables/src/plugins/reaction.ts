import { clampMs, EARLY, MAX_MS, MIN_MS, plan, signalAt, totalPoints, TRIES } from "../../../src/games/reaction/engine";
import type { RacePlugin } from "./types";

/** The browser's clock may run a little behind or ahead of the table's. */
const SLACK_MS = 1500;

type Mine = { tries: number[] };

/**
 * Reaction Time Challenge: both players get the same five signals at the same moments (seeded waits, `signalAt`). The
 * browser measures each reaction itself (a round trip to the table would add its lag to the time) and sends the list so
 * far; the table only accepts a try after its signal has come, keeps times between 100 and 1500 ms, and scores
 * 500 minus each time (a too-soon try scores 0), so a faster average always wins.
 */
export const reaction: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ tries: [] }),
  act(sec, mine, d, _locale, ms) {
    const tries = (d as { tries?: unknown } | null)?.tries;
    if (!mine || !Array.isArray(tries) || tries.length > TRIES || tries.length <= mine.tries.length) return null;
    if (!mine.tries.every((t, i) => tries[i] === t)) return null;
    const { waits } = plan(sec.seed);
    const out = mine.tries.slice();
    for (let i = mine.tries.length; i < tries.length; i++) {
      const t = tries[i];
      if (typeof t !== "number" || !Number.isFinite(t)) return null;
      // a try can't arrive before its signal (a too-soon one can arrive any time during its wait)
      if (t !== EARLY && ms + SLACK_MS < signalAt(waits, i) + MIN_MS) return null;
      out.push(t === EARLY ? EARLY : clampMs(Math.min(t, MAX_MS)));
    }
    return { mine: { tries: out }, score: totalPoints(out), ...(out.length === TRIES ? { done: true } : {}) };
  },
  view: (_sec, mine) => ({ tries: mine.tries }),
};
