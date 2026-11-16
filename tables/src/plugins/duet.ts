import { LIVE_HZ, diffOpt, liveInit, liveInput, liveSnap, liveTick, liveView, songOpt, type DuLive } from "../../../src/games/duet/live";
import type { LivePlugin } from "./types";

/**
 * Duet Rhythm: two people, one part each, on their own devices (see src/games/duet/live.ts). The table sets the
 * start time, relays each player's judged notes and score to the other and calls the song over when both reach
 * its end. Nobody wins: song after song until someone leaves.
 */
export const duet: LivePlugin<DuLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (_n, _rand, _round, now, ctx) => liveInit(now, songOpt(ctx?.options.song), diffOpt(ctx?.options.diff)),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  snap: (s) => liveSnap(s),
  result: () => null,
  view: (s) => liveView(s),
};
