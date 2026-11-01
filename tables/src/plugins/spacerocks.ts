import {
  decodeInputs,
  newGame,
  run,
  TPS,
  type State,
} from "../../../src/games/spacerocks/engine";
import type { RacePlugin } from "./types";

/** Longest chunk of play one message may carry (the browser sends about once a second). */
const MAX_CHUNK_TICKS = TPS * 15;
/** The browser may be a little ahead of the table's clock (lag, a fast frame clock): 2.5 s of slack. */
const SLACK_TICKS = 150;
const MAX_LOG = 80_000;

/** The inputs so far (run-length code), how many ticks they cover, and the game they lead to. */
type Mine = { log: string; ticks: number; st: State };

/**
 * Space Rocks race: everyone flies the same Medium game from the same seed, so the same rocks and
 * saucers come for the same play. The browser sends its inputs tick by tick (run-length coded) in
 * chunks; the table replays each new chunk with the engine and the replayed score is the score.
 * A chunk must follow on exactly from the last one and can't run ahead of the race clock.
 * Losing the last ship ends that player's game; their score stands.
 */
export const spacerocks: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ log: "", ticks: 0, st: newGame("medium", sec.seed) }),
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
      score: st.score,
      ...(st.over ? { done: true } : {}),
    };
  },
  /** Enough to rebuild the game after a reload: replay the log from the seed. */
  view: (_sec, mine) => ({ log: mine.log, ticks: mine.ticks }),
};
