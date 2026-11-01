import {
  decodeInputs,
  metres,
  newGame,
  run,
  TPS,
  type State,
} from "../../../src/games/dinorun/engine";
import type { RacePlugin } from "./types";

/** Longest chunk of running one message may carry (the browser sends about once a second). */
const MAX_CHUNK_TICKS = TPS * 15;
/** The browser may be a little ahead of the table's clock (lag, a fast frame clock): 2.5 s of slack. */
const SLACK_TICKS = 150;
/** 3 minutes of inputs, run-length coded, fit easily (a jump or duck is a few characters). */
const MAX_LOG = 60_000;

/** The inputs so far (run-length code), how many ticks they cover, and the run they lead to. */
type Mine = { log: string; ticks: number; st: State };

/**
 * Dino Run race: both players run the same course from the same seed at the same speed (the course
 * and the speed depend only on the seed and the clock). The browser sends its jump/duck inputs tick
 * by tick (run-length coded) in chunks; the table replays each chunk with the engine, so the
 * distance is the one the inputs really reach, never a number the browser claims. A chunk must
 * follow on exactly from the last one and can't run ahead of the race clock. Crashing ends that
 * player's run; the best distance wins.
 */
export const dinorun: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ log: "", ticks: 0, st: newGame("race", sec.seed) }),
  act(_sec, mine, d, _locale, ms) {
    const msg = d as { from?: unknown; log?: unknown } | null;
    if (
      !mine ||
      mine.st.over ||
      typeof msg?.log !== "string" ||
      msg.from !== mine.ticks
    )
      return null;
    if (mine.log.length + msg.log.length > MAX_LOG) return null;
    const inputs = decodeInputs(msg.log, MAX_CHUNK_TICKS);
    if (!inputs || !inputs.length) return null;
    if (mine.ticks + inputs.length > (ms / 1000) * TPS + SLACK_TICKS)
      return null;
    const st = run(mine.st, inputs);
    return {
      mine: { log: mine.log + msg.log, ticks: mine.ticks + inputs.length, st },
      score: metres(st),
      ...(st.over ? { done: true } : {}),
    };
  },
  /** Enough to rebuild the run after a reload: replay the log from the seed. */
  view: (_sec, mine) => ({ log: mine.log, ticks: mine.ticks }),
};
