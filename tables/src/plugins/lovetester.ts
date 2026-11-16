import { beatTimes, cleanTaps, hopsTaps, TRACK_IDS, type Taps, type TrackId } from "../../../src/games/lovetester/engine";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * Love Tester online: two people on their own phones tap to the same beat. Both press Ready, the table
 * sets one start time (a few seconds ahead, so both phones count in together), then each phone plays
 * the round and sends its taps. When both have sent them, both see the result. Nobody wins.
 */
type S = {
  track: TrackId;
  phase: "ready" | "play" | "done";
  ready: boolean[];
  startAt: number;
  taps: (Taps | null)[];
};
type Move = { ready?: unknown; taps?: unknown };

/** Time from both pressing Ready to the first count-in beat, so the start message reaches both phones. */
const START_MS = 3500;

export const lovetester: TurnPlugin<S, Move> = {
  kind: "turn",
  init(_seats, _rand: Rand, _round, ctx) {
    const raw = (ctx as TableCtx | undefined)?.options?.track;
    const track = TRACK_IDS.includes(raw as TrackId) ? (raw as TrackId) : "slow";
    return { track, phase: "ready", ready: [false, false], startAt: 0, taps: [null, null] };
  },
  turn: () => null,
  pending(s) {
    if (s.phase === "done") return [];
    if (s.phase === "ready") return [0, 1].filter((p) => !s.ready[p]);
    return [0, 1].filter((p) => s.taps[p] === null);
  },
  move(s, seat, m) {
    if ((seat !== 0 && seat !== 1) || !m || typeof m !== "object") return null;
    if (s.phase === "ready") {
      if (m.ready !== true || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      return ready.every(Boolean) ? { ...s, ready, phase: "play", startAt: Date.now() + START_MS } : { ...s, ready };
    }
    if (s.phase !== "play" || s.taps[seat] !== null) return null;
    const t = cleanTaps(m.taps, beatTimes(s.track).length);
    if (!t) return null;
    const taps = s.taps.slice();
    taps[seat] = t;
    return { ...s, taps, phase: taps.every((x) => x !== null) ? "done" : "play" };
  },
  result: (s) => (s.phase === "done" ? { winner: "draw" } : null),
  view(s, seat) {
    const other = seat === 0 ? 1 : 0;
    return {
      track: s.track,
      phase: s.phase,
      ready: s.ready[seat],
      theyReady: s.ready[other],
      startAt: s.startAt,
      sent: s.taps[seat] !== null,
      mine: s.taps[seat],
      theirs: s.phase === "done" ? s.taps[other] : null,
    };
  },
  /** Hops fills in for a partner who left: ready at once, then taps with a little wobble. */
  bot(s, seat, rand) {
    if (s.phase === "ready" && !s.ready[seat]) return { ready: true };
    if (s.phase === "play" && s.taps[seat] === null) return { taps: hopsTaps(beatTimes(s.track), rand) };
    return null;
  },
  /** Nobody loses on time: Hops plays the seat that went quiet. */
  onTimeout(s, seat, ctx) {
    if (s.phase === "ready") return lovetester.move(s, seat, { ready: true }, ctx.rand, ctx);
    if (s.phase === "play") return lovetester.move(s, seat, { taps: hopsTaps(beatTimes(s.track), ctx.rand) }, ctx.rand, ctx);
    return null;
  },
};
