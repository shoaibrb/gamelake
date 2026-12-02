import { LIVE_HZ, liveInit, liveInput, liveSeated, liveSnap, liveTick, liveView, type ChoirLive } from "../../../src/games/fireflychoir/live";
import type { LivePlugin } from "./types";

/**
 * Firefly Choir: a garden of 16 choirs (see src/games/fireflychoir/live.ts). The table runs the room and judges every blink
 * on the beat, Hops sings every seat without a person, and the room goes on until everyone has left.
 */
export const fireflychoir: LivePlugin<ChoirLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now, ctx) => liveInit(n, rand, now, (ctx?.names ?? []).map((m, i) => (ctx?.bots[i] ? "" : m)), ctx?.absent),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots ?? [], ctx?.absent),
  snap: (s, seat) => liveSnap(s, seat),
  seated: (s, seat) => liveSeated(s, seat),
  result: () => null,
  view: (s) => liveView(s),
};
