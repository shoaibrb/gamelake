import { LIVE_HZ, liveFlushAt, liveInit, liveInput, liveSnap, liveTick, liveView, type Live } from "../../../src/games/drawtogether/engine";
import type { LivePlugin } from "./types";

/**
 * Draw Together: two people paint one canvas from two devices (see src/games/drawtogether/engine.ts).
 * The table puts finished strokes in one order, relays the strokes still being drawn as previews, and
 * saves the drawing a few seconds after people draw. It has no clock: it only wakes when a stroke arrives. Nobody wins: the round only ends when someone leaves.
 */
export const drawtogether: LivePlugin<Live> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, _rand, _round, now) => liveInit(n, now),
  input: (s, seat, d) => {
    liveInput(s, seat, d);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  flushAt: (s) => liveFlushAt(s),
  snap: (s, seat) => liveSnap(s, seat),
  result: () => null,
  view: (s) => liveView(s),
};
