import { LIVE_HZ, levelOf, liveInit, liveInput, liveSnap, liveView, type HsLive } from "../../../src/games/heartstring/live";
import type { LivePlugin } from "./types";

/**
 * Heartstring: two people, one lantern each, on their own devices (see src/games/heartstring/live.ts). The table
 * relays each lantern to the other, joins the stars and calls a level done when both stand in the door. Nobody
 * wins: the round goes on (level after level) until someone leaves.
 */
export const heartstring: LivePlugin<HsLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, _round, now, ctx) => liveInit(now, levelOf(ctx?.options.level)),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: () => false,
  snap: (s) => liveSnap(s),
  result: () => null,
  view: (s) => liveView(s),
};
