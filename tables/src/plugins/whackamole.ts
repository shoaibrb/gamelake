import {
  advance,
  decodeHits,
  newGame,
  ROUND_MS,
  whack,
} from "../../../src/games/whackamole/engine";
import type { RacePlugin } from "./types";

/** The browser's clock may run a little ahead of the table's (lag, clock skew): 1.5 s of slack. */
const SLACK_MS = 1500;
/** Most hits one message may carry (the browser sends about every 0.4 s), and in a whole round. */
const MAX_CHUNK = 60;
const MAX_HITS = 400;

/** The hits so far ("hole.ms" pairs), how many, and the score they add up to. */
type Mine = { hits: string; n: number; score: number };

/**
 * Whack-a-Mole race: both players get the same Medium round from the same seed, so the same moles
 * pop up in the same holes at the same moments. The browser sends each hit as (hole, ms since the
 * start); the table replays every hit against the seeded schedule with the game's own engine, so a
 * tap only scores if a mole really was up in that hole at that moment, and a hit can't be sent
 * ahead of the race clock. Moles that got away (which reset the combo) follow from the schedule,
 * so the table's score is the score. The player's round ends at 60 seconds.
 */
export const whackamole: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ hits: "", n: 0, score: 0 }),
  act(sec, mine, d, _locale, ms) {
    const msg = d as { from?: unknown; hits?: unknown; end?: unknown } | null;
    if (!mine || typeof msg?.hits !== "string" || msg.from !== mine.n)
      return null;
    const add = decodeHits(msg.hits, MAX_CHUNK);
    if (!add || mine.n + add.length > MAX_HITS) return null;
    // no hit from the future, and hits in time order
    let prev = -1;
    for (const [, t] of add) {
      if (t > ms + SLACK_MS || t > ROUND_MS || t < prev) return null;
      prev = t;
    }
    const all = add.length
      ? mine.hits
        ? `${mine.hits},${msg.hits}`
        : msg.hits
      : mine.hits;
    const st = newGame("medium", sec.seed);
    const hits = decodeHits(all, MAX_HITS) ?? [];
    for (let k = 0; k < hits.length; k++) {
      if (k && hits[k][1] < hits[k - 1][1]) return null;
      // every hit must land on something that was up: a tap on an empty hole is never sent
      if (whack(st, hits[k][0], hits[k][1]) < 0) return null;
    }
    const done = msg.end === true && ms >= ROUND_MS - 5000;
    if (done) advance(st, ROUND_MS);
    return {
      mine: { hits: all, n: mine.n + add.length, score: st.score },
      score: st.score,
      ...(done ? { done: true } : {}),
    };
  },
  /** Enough to rebuild the round after a reload: replay the hits from the seed. */
  view: (_sec, mine) => ({ hits: mine.hits }),
};
