import { LIVE_HZ, liveInit, liveInput, liveSnap, liveView, type CcLive } from "../../../src/games/cindercove/live";
import type { LivePlugin } from "./types";

/**
 * Cinder Cove: two people, one friend each (Wick or Drip), on their own devices (see src/games/cindercove/live.ts). The table
 * relays each friend to the other, joins the gems and calls a level done when both stand in their doors. Nobody wins: the
 * round goes on, level after level, until someone leaves.
 */
export const cindercove: LivePlugin<CcLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, _round, now) => liveInit(now),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: () => false,
  snap: (s) => liveSnap(s),
  result: () => null,
  view: (s) => liveView(s),
};
