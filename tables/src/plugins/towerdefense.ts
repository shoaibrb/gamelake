import { LIVE_HZ, liveInit, liveInput, liveSnap, liveTick, type TdLive } from "../../../src/games/towerdefense/live";
import type { LivePlugin } from "./types";

/**
 * Tower Defense online (src/games/towerdefense/live.ts). Defend together (option mode "together"): two people, one castle, shared
 * gold; nobody wins, the round goes on map after map. Race (mode "race"): each defends their own castle against the same endless
 * waves; the one who holds more waves wins. The table runs the games and sends each browser the actions and the step reached.
 */
export const towerdefense: LivePlugin<TdLive> = {
  kind: "live",
  hz: LIVE_HZ,
  instant: 60,
  init: (_n, _rand, _round, now, ctx) => liveInit(now, ctx?.options?.mode === "race"),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  snap: (s, seat) => liveSnap(s, seat),
  result: (s) => (s.race && s.winner !== null ? { winner: s.winner } : null),
  view: (s) => ({ g: s.gen, map: s.games?.[0]?.map ?? null, diff: s.games?.[0]?.diff ?? null, race: s.race || undefined }),
};
