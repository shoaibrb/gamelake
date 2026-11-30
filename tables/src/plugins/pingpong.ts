import type { Side } from "../../../src/games/pingpong/engine";
import {
  LIVE_HZ,
  liveInit,
  liveInput,
  liveSnap,
  liveTick,
  type LiveMatch,
} from "../../../src/games/pingpong/live";
import { pingpongBots } from "./liveBots";
import type { LivePlugin } from "./types";

/** Ping Pong, live: the table referees the ball (see src/games/pingpong/live.ts). Seat 0 plays from the bottom. */
export const pingpong: LivePlugin<LiveMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, rand, round, now) => liveInit(now, round, rand),
  input: (s, seat, d, now) => liveInput(s, seat as Side, d, now),
  tick: (s, now, rand, ctx) => {
    if (ctx) pingpongBots(s, now, ctx.bots, rand, ctx.band);
    return liveTick(s, now, rand);
  },
  snap: (s, _seat, now) => liveSnap(s, now),
  result: (s) => (s.win === null ? null : { winner: s.win }),
  view: (s) => ({ score: s.score, longest: s.longest }),
};
