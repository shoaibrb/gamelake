import type { LivePlugin, Rand, TableCtx } from "./types";

/**
 * Street Football 1v1 (playtest, 28 Nov 2026). The match is a real-time physics game, so the table only relays: seat 0's page
 * runs it ("host") and sends its whole state ~30 times a second (`{k:"s"}`); seat 1's page plays its own player straight from
 * the keys and sends what its keys do (`{k:"i"}`: held left/right and press counters). Each message goes on to the other seat at
 * once (clockless, `hz: 0`) and only the newest one waits, so nothing piles up. The table keeps the score the host reports and
 * ends the round when the host says the match is over, or when a person leaves (the other wins).
 * Trust: the host's page decides goals. Fine for a friend's table (invite only: no quick match, no board for online games).
 */
type S = {
  score: [number, number];
  over: boolean;
  winner: number | "draw" | null;
  toGuest: unknown;
  toHost: unknown;
  dirty: boolean;
  bots: boolean[];
};

const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < 1000 ? v : null);
/** The biggest message the relay passes on (a state is ~600 bytes). */
const MAX_LEN = 4000;

export const streetfootball: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(_n, _rand: Rand, _round, _now, ctx?: TableCtx) {
    return { score: [0, 0], over: false, winner: null, toGuest: null, toHost: null, dirty: false, bots: [0, 1].map((i) => !!ctx?.bots?.[i]) };
  },
  input(s, seat, d) {
    if (s.over || !d || typeof d !== "object") return null;
    const m = d as { k?: unknown; sc?: unknown; ov?: unknown };
    let size = 0;
    try {
      size = JSON.stringify(d).length;
    } catch {
      return null;
    }
    if (size > MAX_LEN) return null;
    if (seat === 0 && m.k === "s") {
      s.toGuest = d;
      const sc = Array.isArray(m.sc) ? m.sc : null;
      const a = sc ? int(sc[0]) : null, b = sc ? int(sc[1]) : null;
      if (a !== null && b !== null && (a !== s.score[0] || b !== s.score[1])) {
        s.score = [a, b];
        s.dirty = true;
      }
      if (m.ov === 1) {
        s.over = true;
        s.winner = s.score[0] > s.score[1] ? 0 : s.score[1] > s.score[0] ? 1 : "draw";
        s.dirty = true;
      }
    } else if (seat === 1 && m.k === "i") s.toHost = d;
    return null;
  },
  tick(s, _now, _rand, ctx) {
    if (ctx?.bots) s.bots = [0, 1].map((i) => !!ctx.bots[i]);
    if (!s.over && (s.bots[0] || s.bots[1])) {
      // a person left: there's nobody to play the match, so the one still here wins
      s.over = true;
      s.winner = s.bots[0] && s.bots[1] ? "draw" : s.bots[0] ? 1 : 0;
      return true;
    }
    const was = s.dirty;
    s.dirty = false;
    return was;
  },
  flushAt() {
    return null;
  },
  snap(s, seat) {
    if (seat === 1 && s.toGuest) {
      const d = s.toGuest;
      s.toGuest = null;
      return d;
    }
    if (seat === 0 && s.toHost) {
      const d = s.toHost;
      s.toHost = null;
      return d;
    }
    return null;
  },
  result(s) {
    return s.over && s.winner !== null ? { winner: s.winner } : null;
  },
  view(s, seat) {
    return { score: s.score, over: s.over, you: seat };
  },
};
