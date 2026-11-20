import { deal, decodeBoxes, findTen, pick, ROUND_MS, type State } from "../../../src/games/applegame/engine";
import type { RacePlugin } from "./types";

/** A box takes a drag; 200 ms each (plus a few to spare for lag) is quicker than any person. */
const MIN_MS_PER_BOX = 200;
/** The most boxes a round can hold (a crate of 170 apples has fewer). */
const MAX_BOXES = 170;
/** The browser's clock may run a little ahead of the table's: a second and a half of slack after the 2 minutes. */
const SLACK_MS = 1500;

/** The boxes so far (4 characters each) and the crate they leave. */
type Mine = { boxes: string; st: State };

/**
 * Apple Game Challenge: both players get the same crate from the same seed. The browser sends every box picked since the
 * start; the table replays the new ones with the engine, and a box that doesn't add up to 10 makes the whole message
 * void (the page never sends one). The replayed apple count is the score; the round lasts 2 minutes.
 */
export const applegame: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ boxes: "", st: deal(sec.seed) }),
  act(_sec, mine, d, _locale, ms) {
    const boxes = (d as { boxes?: unknown } | null)?.boxes;
    if (!mine || typeof boxes !== "string" || ms > ROUND_MS + SLACK_MS) return null;
    // the list always starts with what the table already has; only the new boxes are replayed
    if (!boxes.startsWith(mine.boxes) || boxes.length === mine.boxes.length || boxes.length > MAX_BOXES * 4) return null;
    if (boxes.length / 4 > 3 + ms / MIN_MS_PER_BOX) return null;
    const add = decodeBoxes(boxes.slice(mine.boxes.length));
    if (!add) return null;
    const st: State = { ...mine.st, v: mine.st.v.slice() };
    for (const b of add) if (!pick(st, b)) return null;
    return { mine: { boxes, st }, score: st.score, ...(findTen(st) ? {} : { done: true }) };
  },
  /** Enough to rebuild the crate after a reconnect. */
  view: (_sec, mine) => ({ boxes: mine.boxes }),
};
