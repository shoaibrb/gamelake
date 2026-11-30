import type { Side } from "../../../src/games/tabletennis/engine";
import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, type LiveMatch } from "../../../src/games/tabletennis/live";
import { tabletennisBots } from "./liveBots";
import type { LivePlugin } from "./types";

/** Table Tennis 3D, live: the table referees shot by shot (see src/games/tabletennis/live.ts). Seat 0 plays the near end. */
export const tabletennis: LivePlugin<LiveMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, round, now) => liveInit(now, round),
  input: (s, seat, d, now) => liveInput(s, seat as Side, d, now),
  tick: (s, now, rand, ctx) => {
    if (ctx) tabletennisBots(s, now, ctx.bots, rand, ctx.band);
    return liveTick(s, now);
  },
  snap: (s, _seat, now) => liveSnap(s, now),
  result: (s) => (s.win === null ? null : { winner: s.win }),
  view: (s) => ({ score: s.sc, longest: s.best }),
};
