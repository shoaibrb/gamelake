import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, liveView, type DashLive } from "../../../src/games/threelegged/live";
import type { LivePlugin } from "./types";

/**
 * Three-Legged Dash: 2–8 people, two to a pair, on their own devices (see src/games/threelegged/live.ts). The table runs
 * the cup on its own clock and judges every beat from the taps people send; Hops plays the empty seats. Nobody wins alone:
 * the cup goes on, cup after cup, until people leave.
 */
export const threelegged: LivePlugin<DashLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now) => liveInit(n, now, Math.floor(rand() * 2 ** 31)),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots ?? []),
  snap: (s, _seat, now) => liveSnap(s, now),
  result: () => null,
  view: (s) => liveView(s),
};
