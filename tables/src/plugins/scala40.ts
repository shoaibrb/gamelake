import {
  botTurn,
  clone,
  discardCard,
  drawStock,
  endStuck,
  meldAttach,
  meldNew,
  newMatch,
  nextHand,
  open,
  swapJoker,
  takeDiscard,
  type Match,
} from "../../../src/games/scala40/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/**
 * Scala 40 for 2–4 people. Engine seat i is table seat i; seats nobody took are filled by the table's own Hops, who
 * also plays for players who leave or run out of time, through `bot` (one whole turn per call, `auto`).
 *
 * A turn is several moves, all checked by the engine: `draw` the stock or `take` the top discard (which must be used
 * at once), then `open` (the first lay-down, worth 40 or more), `meld`, `attach` to any meld on the table, `swap` a
 * joker, and finally one `discard`, which ends the turn (or the hand when it is the last card). A player at 101 is out
 * and sits the rest of the game; the last one standing wins. Between hands everyone still in taps on (`pending`).
 * Hands stay private: each seat sees its own cards and how many the others hold.
 */
type S = {
  m: Match;
  size: number;
  ready: boolean[];
  last: { seat: number; events: string[] } | null;
  n: number;
};
type M = {
  draw?: boolean;
  take?: boolean;
  open?: number[][];
  meld?: number[];
  attach?: { idx: number; cards: number[] };
  swap?: { idx: number; card: number };
  discard?: number;
  next?: boolean;
  auto?: boolean;
};

const acting = (m: Match) => m.phase === "draw" || m.phase === "play";
const ints = (a: unknown): number[] | null =>
  Array.isArray(a) && a.length > 0 && a.length <= 60 && a.every((x) => Number.isInteger(x)) ? (a as number[]) : null;

export const scala40: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = Math.max(2, Math.min(4, size));
    const seed = Math.floor(rand() * 2147483647) + 1;
    const m = newMatch(seed, n, (round + n - 1) % n);
    return { m, size: n, ready: Array(n).fill(false), last: null, n: 0 };
  },
  turn: (s) => (acting(s.m) ? s.m.turn : null),
  pending: (s) => (s.m.phase === "handEnd" ? Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.m.out[i] && !s.ready[i]) : []),
  midTurn: (s) => s.m.phase === "play",
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase === "over") return null;
    if (m0.phase === "handEnd") {
      if (!mv.next || s.ready[seat] || seat >= s.size || m0.out[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      const waiting = ready.some((r, i) => !r && !m0.out[i]);
      if (waiting) return { ...s, ready, n: s.n + 1 };
      return { ...s, m: nextHand(m0), ready: Array(s.size).fill(false), last: null, n: s.n + 1 };
    }
    if (seat !== m0.turn) return null;
    const m = clone(m0);
    const ev: string[] = [];
    if (mv.auto) {
      ev.push(...botTurn(m, seatLevel(ctx, seat, rand)).events);
    } else if (mv.draw) {
      if (m.phase !== "draw" || !drawStock(m)) {
        if (m.phase === "draw") endStuck(m);
        if (m.phase === "draw") return null;
      } else ev.push("draw");
    } else if (mv.take) {
      if (m.phase !== "draw" || !takeDiscard(m)) return null;
      ev.push("takeDiscard");
    } else if (mv.open !== undefined) {
      if (!Array.isArray(mv.open) || mv.open.length > 8) return null;
      const groups = mv.open.map(ints);
      if (groups.some((g) => !g) || !open(m, groups as number[][]).ok) return null;
      ev.push("open");
    } else if (mv.meld !== undefined) {
      const cards = ints(mv.meld);
      if (!cards || !meldNew(m, cards).ok) return null;
      ev.push("meld");
    } else if (mv.attach !== undefined) {
      const cards = ints(mv.attach?.cards);
      if (!cards || !Number.isInteger(mv.attach.idx) || !meldAttach(m, mv.attach.idx, cards).ok) return null;
      ev.push("attach");
    } else if (mv.swap !== undefined) {
      if (!Number.isInteger(mv.swap?.idx) || !Number.isInteger(mv.swap?.card) || !swapJoker(m, mv.swap.idx, mv.swap.card).ok) return null;
      ev.push("swap");
    } else if (mv.discard !== undefined) {
      if (!Number.isInteger(mv.discard) || !discardCard(m, mv.discard).ok) return null;
      ev.push("discard");
    } else return null;
    return { ...s, m, last: { seat, events: ev }, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    return m.result.winner === null ? { winner: "draw" } : { winner: m.result.winner };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      melds: m.melds,
      opened: m.opened,
      out: m.out,
      total: m.total,
      discard: m.discard,
      stock: m.stock.length,
      mustUse: m.turn === seat ? m.mustUse : null,
      turn: acting(m) ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      result: m.result,
      ready: s.ready.slice(0, s.size),
      last: s.last,
      n: s.n,
    };
  },
  bot(s, seat) {
    const m = s.m;
    if (m.phase === "handEnd") return s.ready[seat] || m.out[seat] ? null : { next: true };
    if (!acting(m) || m.turn !== seat) return null;
    return { auto: true };
  },
};
