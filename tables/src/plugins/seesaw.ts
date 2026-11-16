import { LIVE_HZ, liveInit, liveInput, liveSnap, liveView, worldStart, type SsLive } from "../../../src/games/seesaw/live";
import type { LivePlugin } from "./types";

/**
 * Seesaw: two people, one friend each, on their own devices (see src/games/seesaw/live.ts). The table relays each
 * friend to the other, joins the treats and calls a level done when every treat is in. Nobody wins: the round goes
 * on (level after level) until someone leaves.
 */
export const seesaw: LivePlugin<SsLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, _round, now, ctx) => liveInit(now, worldStart(ctx?.options.world)),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: () => false,
  snap: (s) => liveSnap(s),
  result: () => null,
  view: (s) => liveView(s),
};
