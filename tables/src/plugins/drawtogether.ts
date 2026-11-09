import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, liveView, type Live } from "../../../src/games/drawtogether/engine";
import type { LivePlugin } from "./types";

/**
 * Draw Together: two people paint one canvas from two devices (see src/games/drawtogether/engine.ts).
 * The table puts finished strokes in one order, relays the strokes still being drawn as previews, and
 * saves the painting every few seconds while people paint. Nobody wins: the round only ends when someone leaves.
 */
export const drawtogether: LivePlugin<Live> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, _rand, _round, now, ctx) => liveInit(n, now, ctx?.options?.shape),
  input: (s, seat, d) => {
    liveInput(s, seat, d);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  snap: (s, seat) => liveSnap(s, seat),
  result: () => null,
  view: (s) => liveView(s),
};
