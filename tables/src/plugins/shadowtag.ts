import { LIVE_HZ, liveInit, liveInput, liveSeated, liveSnap, liveTick, liveView, type TagLive } from "../../../src/games/shadowtag/live";
import type { LivePlugin } from "./types";

/**
 * Shadow Tag: a schoolyard of 16 players (see src/games/shadowtag/live.ts). The table runs the room, the sun and every shadow,
 * Hops plays every seat without a person, and the room goes on until everyone has left.
 */
export const shadowtag: LivePlugin<TagLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, rand, _round, now, ctx) => liveInit(n, rand, now, (ctx?.names ?? []).map((m, i) => (ctx?.bots[i] ? "" : m))),
  input: (s, seat, d) => {
    liveInput(s, seat, d);
    return null;
  },
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots ?? []),
  snap: (s, seat) => liveSnap(s, seat),
  seated: (s, seat) => liveSeated(s, seat),
  result: () => null,
  view: (s) => liveView(s),
};
