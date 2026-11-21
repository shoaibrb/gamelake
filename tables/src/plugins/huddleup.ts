import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, liveView, type HuLive } from "../../../src/games/huddleup/live";
import type { LivePlugin } from "./types";

/**
 * Huddle Up: 2–8 people, one friend each, on their own devices (see src/games/huddleup/live.ts). The table relays each
 * friend to the others and owns what they share: the crates, plates, the key and the door. A level is done when everyone
 * still here is through the door. Nobody wins: the round goes on, level after level, until people leave.
 */
export const huddleup: LivePlugin<HuLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, _rand, _round, now) => liveInit(n, now),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots ?? []),
  snap: (s) => liveSnap(s),
  result: () => null,
  view: (s) => liveView(s),
};
