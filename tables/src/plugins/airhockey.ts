import {
  LIVE_HZ,
  liveInit,
  liveInput,
  liveSnap,
  liveTick,
  type LiveMatch,
} from "../../../src/games/airhockey/live";
import { airhockeyBots } from "./liveBots";
import type { LivePlugin } from "./types";

/** Air Hockey, live: each half's player runs the puck on their half, the table keeps the score (see src/games/airhockey/live.ts). Seat 0 defends the bottom goal. */
export const airhockey: LivePlugin<LiveMatch> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, round, now, ctx) => liveInit(now, round, ctx?.options.to),
  input: (s, seat, d, now) => liveInput(s, seat as 0 | 1, d, now),
  tick: (s, now, rand, ctx) => {
    if (ctx) airhockeyBots(s, now, ctx.bots, rand, ctx.band);
    return liveTick(s, now);
  },
  snap: (s, _seat, now) => liveSnap(s, now),
  result: (s) => (s.win === null ? null : { winner: s.win }),
  view: (s) => ({ score: s.sc, fastest: s.fast, to: s.to ?? 7 }),
};
