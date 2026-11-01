import {
  HZ,
  newGame,
  newTape,
  runTape,
  type Game,
  type Tape,
} from "../../../src/games/pinball/engine";
import type { RacePlugin } from "./types";

/** The longest input tape a 3-minute race can need (each flipper press is two short tokens). */
const MAX_LOG = 40000;
/** A browser can be a little ahead of the table's clock (lag, a late start of the countdown). */
const SLACK_TICKS = 2 * HZ;
/** One message never asks the table to replay more than a whole race (about 0.2 s of work after a long reconnect). */
const MAX_STEP_TICKS = 200 * HZ;

/** The game as replayed here, the tape so far and where the replay stopped in it. */
type Mine = { g: Game; log: string; tape: Tape };

/**
 * Pinball race: both players get the same table seed (same skill-shot lanes, same luck in the saucer).
 * The browser sends its whole input tape so far (when each flipper went up or down, when the plunger
 * was let go) and the tick it has reached. The table replays the new part with the same deterministic
 * engine the browser runs, so the score here is the real one: a tampered score can't get in, and a tape
 * that runs ahead of the race clock is refused.
 */
export const pinball: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ g: newGame("medium", sec.seed), log: "", tape: newTape() }),
  act(_sec, mine, d, _locale, ms) {
    const msg = d as { log?: unknown; t?: unknown } | null;
    const log = msg?.log;
    const t = msg?.t;
    if (!mine || mine.g.over || typeof log !== "string" || !Number.isInteger(t))
      return null;
    if (
      log.length > MAX_LOG ||
      !/^[0-9a-zA-Z]*$/.test(log) ||
      !log.startsWith(mine.log)
    )
      return null;
    const until = t as number;
    if (
      until < mine.g.tick ||
      until > (ms / 1000) * HZ + SLACK_TICKS ||
      until - mine.g.tick > MAX_STEP_TICKS
    )
      return null;
    const g = structuredClone(mine.g);
    const tape = { ...mine.tape };
    if (!runTape(g, tape, log, until)) return null;
    g.ev = [];
    return {
      mine: { g, log, tape },
      score: g.score,
      ...(g.over ? { done: true } : {}),
    };
  },
  /** Enough to rebuild the game after a reconnect: replay the tape to the tick the table reached. */
  view: (_sec, mine) => ({ log: mine.log, t: mine.g.tick }),
};
