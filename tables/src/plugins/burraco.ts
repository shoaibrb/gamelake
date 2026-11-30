import {
  botTurn,
  clone,
  discardCard,
  drawStock,
  meldAttach,
  meldNew,
  newMatch,
  nextHand,
  takeDiscard,
  endStuck,
  type Match,
} from "../../../src/games/burraco/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/** Points to win an online game (the quick game of 1005: a table plays in about twenty minutes). */
export const BURRACO_ONLINE_TARGET = 1005;

/**
 * Burraco for 2 people, or 4 in partners (seats 0 + 2 against 1 + 3). Engine seat i is table seat i,
 * so every engine seat has a table seat: seats nobody took are filled by the table's own Hops and
 * players who leave are handed to him, through `bot`.
 *
 * A turn is several moves, all checked by the engine: `draw` the stock or `take` the whole discard
 * pile (which must be melded at once), any number of `meld` (a new set or run) and `attach` (cards
 * added to a meld of the team), then one `discard`, which ends the turn, or the hand when it is
 * the last card of a team that may close. Melds are shared by partners. Between hands everyone taps
 * on (`pending`). Hands stay private: each seat sees its own cards and how many the others hold;
 * the melds, the discard pile and the pozzetti count are public.
 */
type S = {
  m: Match;
  size: 2 | 4;
  ready: boolean[];
  /** What the last turn did, for the browser to show: seat, events. */
  last: { seat: number; events: string[] } | null;
  /** Changes with every event, so the browser can tell one state from the next. */
  n: number;
};
type M = {
  draw?: boolean;
  take?: boolean;
  meld?: number[];
  attach?: { idx: number; cards: number[] };
  discard?: number;
  next?: boolean;
  /** Hops plays the rest of this turn (used by the table for empty seats and timeouts). */
  auto?: boolean;
};

const NONE = [false, false, false, false];
const acting = (m: Match) => m.phase === "draw" || m.phase === "play";
const ints = (a: unknown): number[] | null =>
  Array.isArray(a) && a.length > 0 && a.length <= 60 && a.every((x) => Number.isInteger(x)) ? (a as number[]) : null;

export const burraco: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n: 2 | 4 = size >= 4 ? 4 : 2;
    const seed = Math.floor(rand() * 2147483647) + 1;
    // the deal moves round the table from one game to the next
    const m = newMatch(seed, BURRACO_ONLINE_TARGET, (round + n - 1) % n, n);
    return { m, size: n, ready: NONE.slice(), last: null, n: 0 };
  },
  turn: (s) => (acting(s.m) ? s.m.turn : null),
  pending: (s) => (s.m.phase === "handEnd" ? Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]) : []),
  midTurn: (s) => s.m.phase === "play",
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase === "over") return null;
    if (m0.phase === "handEnd") {
      if (!mv.next || s.ready[seat] || seat >= s.size) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.slice(0, s.size).every(Boolean)) return { ...s, ready, n: s.n + 1 };
      return { ...s, m: nextHand(m0), ready: NONE.slice(), last: null, n: s.n + 1 };
    }
    if (seat !== m0.turn) return null;
    const m = clone(m0);
    const ev: string[] = [];
    if (mv.auto) {
      ev.push(...botTurn(m, seatLevel(ctx, seat, rand)).events);
    } else if (mv.draw) {
      if (m.phase !== "draw" || !drawStock(m)) {
        // an empty stock with nothing to take ends the hand
        if (m.phase === "draw") endStuck(m);
        if (m.phase === "draw") return null;
      } else ev.push("draw");
    } else if (mv.take) {
      if (m.phase !== "draw" || !takeDiscard(m)) return null;
      ev.push("takeDiscard");
    } else if (mv.meld !== undefined) {
      const cards = ints(mv.meld);
      if (!cards || !meldNew(m, cards).ok) return null;
      ev.push("meld");
    } else if (mv.attach !== undefined) {
      const cards = ints(mv.attach?.cards);
      if (!cards || !Number.isInteger(mv.attach.idx) || !meldAttach(m, mv.attach.idx, cards).ok) return null;
      ev.push("attach");
    } else if (mv.discard !== undefined) {
      if (!Number.isInteger(mv.discard) || !discardCard(m, mv.discard).ok) return null;
      ev.push("discard");
    } else return null;
    return { ...s, m, last: { seat, events: ev }, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    const w = m.result.winner;
    // a team won: name its first seat (partners win together); a tie of the final scores is a draw
    return w === null ? { winner: "draw" } : { winner: w };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      teams: m.teams,
      pozzetti: m.pozzetti.length,
      discard: m.discard,
      stock: m.stock.length,
      mustUse: m.turn === seat ? m.mustUse : null,
      turn: acting(m) ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      score: m.score,
      target: m.target,
      result: m.result,
      ready: s.ready.slice(0, s.size),
      last: s.last,
      n: s.n,
    };
  },
  bot(s, seat) {
    const m = s.m;
    if (m.phase === "handEnd") return s.ready[seat] ? null : { next: true };
    if (!acting(m) || m.turn !== seat) return null;
    return { auto: true };
  },
};
