import { apply, botStep, leaders, newMatch, nextHand, step, type Match, type Move, type Tile } from "../../../src/games/okey101/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * 101 Okey for 2–4 people. The game always has four racks: table seat i sits at position posOf(...)[i] and
 * Hops' friends play the positions nobody sits at, straight away (empty seats at a table of four are Hops',
 * played through `bot`). Options: `rules` solo / teams (partners: positions 0 + 2 against 1 + 3; two people
 * sit next to each other so they play against each other), `length` 3 / 5 / 11 hands.
 *
 * Moves (engine `Move`): `{ draw: "stack" | "pile" }`, `{ untake: true }`, `{ lay: Tile[][] }`,
 * `{ add, ts }`, `{ discard }`, and `{ next: true }` once you've seen a hand's result. Every move goes through
 * the engine's own checks. Nobody sees another rack, or which tile came off the middle.
 */
const SOLO: Record<number, number[]> = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 1, 2, 3] };
const TEAMS: Record<number, number[]> = { 2: [0, 1], 3: [0, 1, 2], 4: [0, 1, 2, 3] };

export type Okey101Event =
  | { n: number; k: "draw"; pos: number; from: "stack" | "pile"; t?: Tile }
  | { n: number; k: "untake"; pos: number; t: Tile }
  | { n: number; k: "lay"; pos: number; ts: Tile[]; open: boolean }
  | { n: number; k: "add"; pos: number; ts: Tile[]; mi: number }
  | { n: number; k: "discard"; pos: number; t: Tile; cost: number };

type S = { m: Match; size: number; pos: number[]; n: number; ev: Okey101Event[]; ready: boolean[]; acted: boolean };
type M = Move | { next: true };

const KEEP = 30;
const seatAt = (s: S, pos: number) => s.pos.indexOf(pos);
type NewEvent = Okey101Event extends infer E ? (E extends unknown ? Omit<E, "n"> : never) : never;
function push(s: S, e: NewEvent): S {
  const n = s.n + 1;
  return { ...s, n, ev: [...s.ev, { ...e, n } as Okey101Event].slice(-KEEP) };
}

function clean(mv: unknown): Move | null {
  if (!mv || typeof mv !== "object") return null;
  const o = mv as Record<string, unknown>;
  const tiles = (a: unknown) => (Array.isArray(a) && a.length <= 22 && a.every((t) => Number.isInteger(t) && (t as number) >= 0 && (t as number) < 106) ? (a as number[]) : null);
  if (o.draw === "stack" || o.draw === "pile") return { draw: o.draw };
  if (o.untake === true) return { untake: true };
  if (Array.isArray(o.lay) && o.lay.length <= 11) {
    const ms = o.lay.map(tiles);
    return ms.every(Boolean) ? { lay: ms as Tile[][] } : null;
  }
  if (Number.isInteger(o.add)) {
    const ts = tiles(o.ts);
    return ts ? { add: o.add as number, ts } : null;
  }
  if (Number.isInteger(o.discard)) return { discard: o.discard as number };
  return null;
}

function act(s: S, mv: Move): S | null {
  const h = s.m.hand;
  const pos = h.turn;
  const nh = apply(h, mv);
  const m = nh ? step(s.m, nh) : null;
  if (!m) return null;
  const ready = m.hand.over ? new Array(s.size).fill(false) : s.ready;
  const base = { ...s, m, ready, acted: !("discard" in mv) && !m.hand.over };
  if ("draw" in mv && mv.draw) {
    const r = m.hand.racks[pos];
    return push(base, { k: "draw", pos, from: mv.draw, t: r[r.length - 1] });
  }
  if ("untake" in mv) return push({ ...base, acted: false }, { k: "untake", pos, t: h.must! });
  if ("lay" in mv) return push(base, { k: "lay", pos, ts: mv.lay.flat(), open: !h.opened[pos] });
  if ("add" in mv) return push(base, { k: "add", pos, ts: mv.ts, mi: mv.add });
  if ("discard" in mv) return push(base, { k: "discard", pos, t: mv.discard, cost: m.hand.pen[pos] - h.pen[pos] });
  return null;
}

/** Hops' friends play their positions straight away, until it's a person's turn or the hand is over. */
function runFriends(s0: S, rand: () => number): S {
  let s = s0;
  for (let k = 0; k < 400 && !s.m.over && s.m.hand.phase !== "over" && seatAt(s, s.m.hand.turn) < 0; k++) {
    const b = botStep(s.m.hand, s.m.hand.turn, "medium", rand);
    const nx = b ? act(s, b) : null;
    if (!nx) break;
    s = nx;
  }
  return s;
}

export const okey101: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = SOLO[size] ? size : 2;
    const teams = ctx?.options?.rules === "teams";
    const len = Number(ctx?.options?.length);
    const m = newMatch([3, 5, 11].includes(len) ? len : 5, teams, rand, (round + 3) % 4);
    const pos = (teams ? TEAMS : SOLO)[n];
    return runFriends({ m, size: n, pos, n: 0, ev: [], ready: new Array(n).fill(false), acted: false }, rand);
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
  move(s, seat, raw, rand) {
    if (s.m.over || !raw || typeof raw !== "object") return null;
    const pos = s.pos[seat];
    if (pos === undefined) return null;
    if (s.m.hand.phase === "over") {
      if ((raw as { next?: unknown }).next !== true || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.every(Boolean)) return { ...s, ready, n: s.n + 1 };
      return runFriends({ ...s, m: nextHand(s.m, rand), ready: new Array(s.size).fill(false), acted: false, n: s.n + 1 }, rand);
    }
    if (s.m.hand.turn !== pos) return null;
    const mv = clean(raw);
    const nx = mv ? act(s, mv) : null;
    return nx ? runFriends(nx, rand) : null;
  },
  result(s) {
    if (!s.m.over) return null;
    // lowest total wins; with partners, the team (a person on each team wins with it)
    if (s.m.teams) {
      const top = leaders(s.m);
      if (top.length !== 1) return { winner: "draw" };
      const seat = s.pos.findIndex((p) => p % 2 === top[0]);
      return { winner: seat >= 0 ? seat : "draw" };
    }
    const top = leaders(s.m, s.pos);
    return { winner: top.length === 1 ? s.pos.indexOf(top[0]) : "draw" };
  },
  view(s, seat) {
    const pos = s.pos[seat];
    const h = s.m.hand;
    return {
      pos: s.pos,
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
      opened: h.opened,
      pen: h.pen,
      table: h.table,
      must: h.turn === pos ? h.must : null,
      back: h.turn === pos ? h.back : null,
      laid: h.laid,
      fresh: h.fresh,
      scores: s.m.scores,
      length: s.m.length,
      teams: s.m.teams,
      handNo: s.m.handNo,
      over: s.m.over,
      done: h.over,
      ready: s.ready,
      n: s.n,
      ev: s.ev.map((e) => (e.k === "draw" && e.from === "stack" && e.pos !== pos ? { n: e.n, k: e.k, pos: e.pos, from: e.from } : e)),
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.m.over) return null;
    const pos = s.pos[seat];
    if (s.m.hand.phase === "over") return s.ready[seat] ? null : { next: true };
    if (s.m.hand.turn !== pos) return null;
    return botStep(s.m.hand, pos, lv, rand);
  },
};
