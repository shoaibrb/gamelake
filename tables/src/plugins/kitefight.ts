import { LIVE_HZ, liveInit, liveInput, liveSeated, liveSnap, liveTick, liveView, type KiteLive } from "../../../src/games/kitefight/live";
import type { LivePlugin } from "./types";

/**
 * Kite Fight: a sky of 16 kites in 8 squads of two (see src/games/kitefight/live.ts). The table runs the room, Hops steers
 * every seat without a person, and the room goes on until everyone has left.
 */
export const kitefight: LivePlugin<KiteLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now, ctx) => liveInit(n, rand, now, (ctx?.names ?? []).map((m, i) => (ctx?.bots[i] ? "" : m)), ctx?.absent),
  input: (s, seat, d) => {
    liveInput(s, seat, d);
    return null;
  },
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots ?? [], ctx?.absent),
  snap: (s, seat) => liveSnap(s, seat),
  seated: (s, seat) => liveSeated(s, seat),
  result: () => null,
  view: (s) => liveView(s),
};
