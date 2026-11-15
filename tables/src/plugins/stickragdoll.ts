import { isLiveStage, LIVE_HZ, liveInit, liveInput, liveResult, liveSnap, liveTick, type LiveMatch } from "../../../src/games/stickragdoll/live";
import type { LivePlugin } from "./types";

/** Ragdoll Ruckus, live: 1v1; the table runs the fight from both players' buttons (src/games/stickragdoll/live.ts). */
export const stickragdoll: LivePlugin<LiveMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  instant: 6,
  init: (_n, rand, _round, now, ctx) =>
    liveInit(now, Math.floor(rand() * 2147483646) + 1, isLiveStage(ctx?.options.stage) ? ctx.options.stage : "street", ctx?.options.weapons !== "off"),
  input: (s, seat, d) => liveInput(s, seat, d),
  tick: (s, now, _rand, ctx) => liveTick(s, now, ctx?.bots),
  snap: (s, _seat, now) => liveSnap(s, now),
  result: (s) => liveResult(s),
  view: (s) => ({ score: s.wins, picks: s.picks }),
};
