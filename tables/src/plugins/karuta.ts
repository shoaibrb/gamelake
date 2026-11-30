import { AFTER_MS, close, current, deal, decidedAt, hopsAt, next, onTable, poems, readLength, touch, type Game, type Who } from "../../../src/games/karuta/engine";
import type { LivePlugin, Rand, TableCtx } from "./types";
import { levelOfBand, seatBand } from "./botLevel";

/**
 * Hyakunin Isshu karuta for two people (engine in src/games/karuta/engine.ts; seat 0 = side 0). The table deals, reads
 * the poems on its own clock (`readAt` = when the current poem started) and judges every touch. Each browser shows the
 * reading from `readAt` (converted to its own clock) and sends a touch with `e`, the ms into the read it saw on its
 * screen, so a player on a slower connection isn't beaten by their own lag. A wrong card is a fault at once; the first
 * right claim opens a short window (`WINDOW_MS`) and the earliest claim in it takes the card. A claim can't be earlier
 * than the read itself nor more than `MAX_LAG_MS` before the table got it. Hops (Normal) plays an empty or left seat.
 * Clockless: the table wakes for the next poem, the end of a read, Hops' grab or the end of a window.
 */
type Claim = { seat: number; card: number; e: number };
type S = {
  g: Game;
  /** Each seat's bot strength (botLevel.ts seatBand), copied from the table on every tick. */
  band?: number[];
  /** Table time the current poem's reading started; when closed, when the next one starts. */
  readAt: number;
  nextAt: number;
  claims: Claim[];
  decideAt: number;
  botAt: number;
  bots: boolean[];
  rng: number;
};

const START_MS = 3500;
const WINDOW_MS = 600;
const MAX_LAG_MS = 900;

function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function startRead(s: S, now: number) {
  s.g = next(s.g);
  s.readAt = now;
  s.claims = [];
  s.decideAt = 0;
  s.botAt = 0;
  if (s.g.done) return;
  const poem = current(s.g);
  const p = poems[poem];
  // Hops grabs in an empty seat at Normal speed
  const bot = s.bots.findIndex(Boolean);
  if (bot >= 0 && onTable(s.g, poem)) s.botAt = now + hopsAt(p, levelOfBand(s.band?.[bot], () => r01(s)), r01(s));
}

function closed(s: S, now: number) {
  s.nextAt = now + AFTER_MS;
  s.claims = [];
  s.decideAt = 0;
  s.botAt = 0;
}

export const karuta: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(_n, rand: Rand, _round, now, ctx?: TableCtx) {
    const g = deal(Math.floor(rand() * 2 ** 31), "medium");
    return {
      g,
      readAt: 0,
      nextAt: now + START_MS,
      claims: [],
      decideAt: 0,
      botAt: 0,
      bots: [0, 1].map((i) => !!ctx?.bots?.[i]),
      rng: Math.floor(rand() * 2 ** 31),
    };
  },
  input(s, seat, d, now) {
    const g = s.g;
    if (g.done || g.closed || seat < 0 || seat > 1 || !d || typeof d !== "object") return null;
    const m = d as { card?: unknown; e?: unknown; at?: unknown };
    if (m.at !== g.at || typeof m.card !== "number" || !Number.isInteger(m.card) || typeof m.e !== "number" || !Number.isFinite(m.e)) return null;
    if (g.locked[seat] || !onTable(g, m.card)) return null;
    const since = now - s.readAt;
    const e = Math.max(0, Math.min(since, Math.max(m.e, since - MAX_LAG_MS)));
    if (m.card !== current(g)) {
      // a wrong card: a fault straight away (and a claim of this seat already waiting is dropped)
      s.claims = s.claims.filter((c) => c.seat !== seat);
      s.g = touch(g, seat as Who, m.card, 0, e)[0];
      if (s.g.done) closed(s, now);
      return { fault: 1 };
    }
    if (s.claims.some((c) => c.seat === seat)) return null;
    s.claims.push({ seat, card: m.card, e });
    if (!s.decideAt) s.decideAt = now + WINDOW_MS;
    return null;
  },
  tick(s, now, _rand, ctx) {
    if (ctx?.bots) s.bots = [0, 1].map((i) => !!ctx.bots[i]);
    if (ctx?.bots) s.band = [0, 1].map((i) => seatBand(ctx, i));
    let changed = false;
    const g = s.g;
    if (g.done) return false;
    if (g.closed) {
      if (now >= s.nextAt) {
        startRead(s, now);
        changed = true;
      }
      return changed;
    }
    // Hops' grab counts as a claim at its moment
    if (s.botAt && now >= s.botAt) {
      const seat = s.bots.findIndex(Boolean);
      if (seat >= 0 && !g.locked[seat] && !s.claims.some((c) => c.seat === seat)) {
        s.claims.push({ seat, card: current(g), e: s.botAt - s.readAt });
        if (!s.decideAt) s.decideAt = now + WINDOW_MS;
      }
      s.botAt = 0;
    }
    if (s.decideAt && now >= s.decideAt) {
      const best = s.claims.filter((c) => !s.g.locked[c.seat]).sort((a, b) => a.e - b.e)[0];
      if (best) {
        s.g = touch(s.g, best.seat as Who, best.card, Math.max(0, best.e - decidedAt(poems[best.card])), best.e)[0];
        closed(s, now);
        return true;
      }
      s.claims = [];
      s.decideAt = 0;
    }
    // nobody took it: the read ends a little after its last mora
    const p = poems[current(s.g)];
    if (!s.g.closed && p && now >= s.readAt + readLength(p) + 900 && !s.decideAt) {
      s.g = close(s.g);
      closed(s, now);
      return true;
    }
    return changed;
  },
  flushAt(s) {
    const g = s.g;
    if (g.done) return null;
    if (g.closed) return s.nextAt;
    const p = poems[current(g)];
    const ends = p ? s.readAt + readLength(p) + 900 : s.readAt;
    return Math.min(ends, s.decideAt || Infinity, s.botAt || Infinity);
  },
  snap: () => null,
  result(s) {
    if (!s.g.done) return null;
    return { winner: s.g.winner === null ? "draw" : s.g.winner };
  },
  view(s) {
    const g = s.g;
    // the reading order stays on the table: only the poem being read goes out
    return {
      sides: g.sides,
      at: g.at,
      n: g.reads.length,
      poem: g.at >= 0 && !g.done ? current(g) : -1,
      closed: g.closed,
      locked: g.locked,
      faults: g.faults,
      takes: g.takes,
      last: g.last,
      done: g.done,
      winner: g.winner,
      readAt: s.readAt,
      nextAt: s.nextAt,
      seq: g.seq,
    };
  },
};

