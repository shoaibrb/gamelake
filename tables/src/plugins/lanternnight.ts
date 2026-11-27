import { RACE_S, MAX_TAPS_PER_S, apply, clone, decodeLog, validLog } from "../../../src/games/lanternnight/race";
import { newState, step, type State } from "../../../src/games/lanternnight/engine";
import type { RacePlugin } from "./types";

/** The page's clock may run a little ahead of the table's. */
const SLACK_MS = 1500;

type Mine = { log: string; taps: number; last: number; st: State };

/**
 * Lantern Night Challenge: the same new Riverside Quay (same seed, so the same lamplighters) for both. The page sends its whole log of actions
 * (race.ts encodes it); the table replays only the new part with the engine. Taps faster than a person can keep up, or actions
 * timed ahead of the table's clock, make the message void. The score is the light gathered so far on the table's clock.
 */
export const lanternnight: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ log: "", taps: 0, last: 0, st: newState(sec.seed) }),
  act(_sec, mine, d, _locale, ms) {
    const log = (d as { log?: unknown } | null)?.log;
    if (!mine || ms > RACE_S * 1000 + SLACK_MS || typeof log !== "string" || log.length > 19000 || !log.startsWith(mine.log)) return null;
    const add = decodeLog(log.slice(mine.log.length), mine.last);
    if (!add || !validLog(add, mine.last)) return null;
    const lastT = add.length ? add[add.length - 1][0] : mine.last;
    if (lastT * 100 > ms + SLACK_MS) return null;
    let taps = mine.taps;
    for (const a of add) if (a[1] === 0) taps++;
    if (taps > 20 + (ms / 1000) * MAX_TAPS_PER_S) return null;
    const st = clone(mine.st);
    for (const a of add) apply(st, a);
    const show = clone(st);
    const now = Math.min(RACE_S, ms / 1000);
    if (now > show.t) step(show, now - show.t);
    return { mine: { log, taps, last: lastT, st }, score: Math.floor(show.total) };
  },
  view: (_sec, mine) => ({ log: mine.log }),
};
