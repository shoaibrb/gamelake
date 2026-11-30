import {
  botStep,
  discard,
  draw,
  finish,
  leaders,
  newMatch,
  nextHand,
  show,
  showable,
  step,
  type Finish,
  type From,
  type Match,
  type Tile,
} from "../../../src/games/okey/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Points everyone starts an online game with (the short game, so a table plays in about a quarter of an hour). */
export const OKEY_ONLINE_POINTS = 10;

/**
 * Okey for 2–4 people. Okey always needs four racks: table seat i sits at position POS[size][i] (two people sit
 * across from each other), and Hops' pond friends play the positions nobody sits at, straight away. Empty seats
 * at a table of four are Hops' (the table plays those through `bot`).
 *
 * Moves: `{ show: true }` (the indicator's twin, on your first turn), `{ draw: "stack" | "pile" }`, then
 * `{ discard }` or `{ finish }` with a tile from your rack, and `{ next: true }` once you've seen a hand's
 * result. Every move goes through the engine's own checks; a finish must leave 14 tiles that make sets or
 * seven pairs. Nobody sees another rack, or which tile someone drew from the middle; thrown tiles are public.
 */
export const POS: Record<number, number[]> = {
  2: [0, 2],
  3: [0, 1, 2],
  4: [0, 1, 2, 3],
};

/** Something that happened, for the browser to animate in order. */
export type OkeyEvent =
  | { n: number; k: "draw"; pos: number; from: From; t?: Tile }
  | { n: number; k: "discard"; pos: number; t: Tile }
  | { n: number; k: "show"; pos: number; t: Tile }
  | { n: number; k: "finish"; pos: number; t: Tile; kind: Finish };

type S = {
  m: Match;
  size: number;
  n: number;
  ev: OkeyEvent[];
  ready: boolean[];
  /** The seat to move has already shown or drawn this turn. */
  acted: boolean;
};
type M = { show?: boolean; draw?: From; discard?: Tile; finish?: Tile; next?: boolean };

const KEEP = 24;
const seatAt = (s: S, pos: number) => POS[s.size].indexOf(pos);

type NewEvent = OkeyEvent extends infer E ? (E extends unknown ? Omit<E, "n"> : never) : never;

function push(s: S, e: NewEvent): S {
  const n = s.n + 1;
  return { ...s, n, ev: [...s.ev, { ...e, n } as OkeyEvent].slice(-KEEP) };
}

/** One step for the position to move. Null if it isn't legal. */
function apply(s: S, mv: M): S | null {
  const h = s.m.hand;
  const pos = h.turn;
  if (h.phase === "over") return null;
  if (mv.show) {
    const t = showable(h, pos);
    const m = step(s.m, show(h, pos));
    if (!m || t === null) return null;
    return push({ ...s, m, acted: true }, { k: "show", pos, t });
  }
  if (mv.draw === "stack" || mv.draw === "pile") {
    const from = mv.draw;
    const m = step(s.m, draw(h, from));
    if (!m) return null;
    const rack = m.hand.racks[pos];
    return push({ ...s, m, acted: true }, { k: "draw", pos, from, t: rack[rack.length - 1] });
  }
  if (mv.finish !== undefined) {
    const t = Number(mv.finish);
    const m = step(s.m, finish(h, t));
    if (!m || !m.hand.over || m.hand.over.kind === "stack") return null;
    const kind = m.hand.over.kind;
    return push({ ...s, m, acted: false, ready: new Array(s.size).fill(false) }, { k: "finish", pos, t, kind });
  }
  if (mv.discard !== undefined) {
    const t = Number(mv.discard);
    const m = step(s.m, discard(h, t));
    if (!m) return null;
    const out = push({ ...s, m, acted: false }, { k: "discard", pos, t });
    return m.hand.over ? { ...out, ready: new Array(s.size).fill(false) } : out;
  }
  return null;
}

/** Hops' friends play their positions straight away, until it's a person's turn or the hand is over. */
function runFriends(s0: S, rand: () => number): S {
  let s = s0;
  for (let k = 0; k < 200 && !s.m.over && s.m.hand.phase !== "over" && seatAt(s, s.m.hand.turn) < 0; k++) {
    const b = botStep(s.m.hand, s.m.hand.turn, "medium", rand);
    const next = b ? apply(s, b) : null;
    if (!next) break;
    s = next;
  }
  return s;
}

export const okey: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = POS[size] ? size : 2;
    // the first hand's starter moves round the table from one game to the next
    const m = newMatch(OKEY_ONLINE_POINTS, rand, (round + 3) % 4);
    return runFriends({ m, size: n, n: 0, ev: [], ready: new Array(n).fill(false), acted: false }, rand);
  },
  turn(s) {
    if (s.m.over || s.m.hand.phase === "over") return null;
    const seat = seatAt(s, s.m.hand.turn);
    return seat >= 0 ? seat : null;
  },
  pending(s) {
    if (s.m.over || s.m.hand.phase !== "over") return [];
    return s.ready.map((r, i) => (r ? -1 : i)).filter((i) => i >= 0);
  },
  midTurn: (s) => s.acted,
  move(s, seat, mv, rand) {
    if (s.m.over || !mv || typeof mv !== "object") return null;
    const pos = POS[s.size]?.[seat];
    if (pos === undefined) return null;
    if (s.m.hand.phase === "over") {
      if (mv.next !== true || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.every(Boolean)) return { ...s, ready, n: s.n + 1 };
      return runFriends({ ...s, m: nextHand(s.m, rand), ready: new Array(s.size).fill(false), acted: false, n: s.n + 1 }, rand);
    }
    if (s.m.hand.turn !== pos) return null;
    const next = apply(s, mv);
    return next ? runFriends(next, rand) : null;
  },
  result(s) {
    if (!s.m.over) return null;
    // the person at the table with the most points wins (Hops' pond friends just keep the game going)
    const top = leaders(s.m.scores, POS[s.size]);
    return { winner: top.length === 1 ? POS[s.size].indexOf(top[0]) : "draw" };
  },
  view(s, seat) {
    const pos = POS[s.size][seat];
    const h = s.m.hand;
    return {
      pos: POS[s.size],
      me: pos,
      rack: h.racks[pos],
      counts: h.racks.map((r) => r.length),
      stack: h.stack.length,
      piles: h.piles,
      indicator: h.indicator,
      okey: h.okey,
      turn: h.turn,
      phase: h.phase,
      starter: h.starter,
      first: h.turns[pos] === 0,
      shown: h.shown,
      took: h.took,
      scores: s.m.scores,
      start: s.m.start,
      handNo: s.m.handNo,
      over: s.m.over,
      done: h.over,
      ready: s.ready,
      n: s.n,
      // nobody else sees which tile came off the middle
      ev: s.ev.map((e) => (e.k === "draw" && e.from === "stack" && e.pos !== pos ? { n: e.n, k: e.k, pos: e.pos, from: e.from } : e)),
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.m.over) return null;
    const pos = POS[s.size][seat];
    if (s.m.hand.phase === "over") return s.ready[seat] ? null : { next: true };
    if (s.m.hand.turn !== pos) return null;
    return botStep(s.m.hand, pos, lv, rand);
  },
};
