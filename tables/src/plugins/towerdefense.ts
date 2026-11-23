import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, type TdLive } from "../../../src/games/towerdefense/live";
import type { LivePlugin } from "./types";

/**
 * Tower Defense, Defend together: two people, one castle, shared gold. The table runs the game (src/games/towerdefense/live.ts)
 * and sends each browser the actions and the step it reached; both replay it. Nobody wins: the round goes on map after map.
 */
export const towerdefense: LivePlugin<TdLive> = {
  kind: "live",
  hz: LIVE_HZ,
  instant: 60,
  init: (_n, _rand, _round, now) => liveInit(now),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  snap: (s, seat) => liveSnap(s, seat),
  result: () => null,
  view: (s) => ({ g: s.gen, map: s.st?.map ?? null, diff: s.st?.diff ?? null }),
};
