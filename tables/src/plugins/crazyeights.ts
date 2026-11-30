import type { Card } from "../../../src/games/cards/cards";
import {
  RULE_IDS,
  apply,
  choose,
  legalPlays,
  newHand,
  options,
  top,
  type Ev,
  type Hand,
  type Move,
  type RuleId,
} from "../../../src/games/crazyeights/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Crazy Eights (and Mau Mau, Makao, Action rules) for 2–4 people. The game always has four hands:
 * table seat i sits at position POS[size][i], and Hops' friends play the positions nobody sits at
 * (empty seats the host started without are Hops', played through `bot`). The rules come from the
 * table's `rules` option. Every move goes through the engine's own checks; nobody sees another hand.
 */
export const POS: Record<number, number[]> = {
  2: [0, 2],
  3: [0, 1, 2],
  4: [0, 1, 2, 3],
};

/** What happened, numbered, so each browser shows it in order. */
export type C8Event = Ev & { n: number };

type S = { h: Hand; size: number; n: number; ev: C8Event[] };

const KEEP = 24;
const seatAt = (s: S, pos: number) => POS[s.size].indexOf(pos);

function record(s: S, h: Hand): S {
  let n = s.n;
  const ev = [...s.ev];
  for (const e of h.ev) ev.push({ ...e, n: ++n } as C8Event);
  return { ...s, h, n, ev: ev.slice(-KEEP) };
}

/** Hops' friends take their turns straight away, until it's a person's turn (or the hand is over). */
function runFriends(s0: S, rand: () => number): S {
  let s = s0;
  for (let k = 0; k < 80 && s.h.winner < 0 && seatAt(s, s.h.turn) < 0; k++) {
    const p = s.h.turn;
    const next = apply(s.h, p, choose(s.h, p, "medium", rand).m);
    if (!next) break;
    s = record(s, next);
  }
  return s;
}

const asRule = (v: string | undefined): RuleId => (RULE_IDS.includes(v as RuleId) ? (v as RuleId) : "classic");

function parse(m: unknown): Move | null {
  if (!m || typeof m !== "object") return null;
  const o = m as Record<string, unknown>;
  if (o.k === "draw" || o.k === "take" || o.k === "keep") return { k: o.k };
  if (o.k !== "play") return null;
  const c = Number(o.c);
  if (!Number.isInteger(c) || c < 0 || c > 51) return null;
  const mv: Move = { k: "play", c, call: o.call === true };
  if (o.suit !== undefined) mv.suit = Number(o.suit);
  if (o.ask !== undefined) mv.ask = Number(o.ask);
  return mv;
}

export const crazyeights: TurnPlugin<S, unknown> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = POS[size] ? size : 2;
    // seats take turns going first, round by round
    const first = POS[n][(Math.max(1, round) - 1) % n];
    const s: S = { h: newHand(asRule(ctx.options.rules), rand, first), size: n, n: 0, ev: [] };
    return runFriends(s, rand);
  },
  turn(s) {
    if (s.h.winner >= 0) return null;
    const seat = seatAt(s, s.h.turn);
    return seat >= 0 ? seat : null;
  },
  pending() {
    return [];
  },
  move(s, seat, raw, rand) {
    const pos = POS[s.size]?.[seat];
    if (pos === undefined || s.h.winner >= 0 || s.h.turn !== pos) return null;
    const m = parse(raw);
    if (!m) return null;
    const next = apply(s.h, pos, m);
    if (!next) return null;
    return runFriends(record(s, next), rand);
  },
  midTurn(s) {
    // drew a card that can be played: the same player still decides (play it or keep it)
    return s.h.winner < 0 && s.h.drawn !== null;
  },
  result(s) {
    if (s.h.winner < 0) return null;
    const seat = seatAt(s, s.h.winner);
    if (seat >= 0) return { winner: seat };
    // one of Hops' friends went out: the person at the table with the fewest cards takes the round
    const mine = POS[s.size].map((p) => s.h.hands[p].length);
    const low = Math.min(...mine);
    const at = mine.map((v, i) => (v === low ? i : -1)).filter((i) => i >= 0);
    return { winner: at.length === 1 ? at[0] : "draw" };
  },
  view(s, seat) {
    const pos = POS[s.size][seat];
    const h = s.h;
    const mine = h.turn === pos && h.winner < 0;
    return {
      pos: POS[s.size],
      me: pos,
      rules: h.rules,
      hand: h.hands[pos],
      counts: h.hands.map((cs) => cs.length),
      stock: h.stock.length,
      top: top(h),
      under: h.pile.slice(-4, -1),
      suit: h.suit,
      turn: h.turn,
      dir: h.dir,
      draw: h.draw,
      wait: h.wait,
      sit: h.sit,
      ask: h.ask,
      drawn: mine ? h.drawn : null,
      called: h.called,
      winner: h.winner,
      legal: mine ? legalPlays(h, pos) : ([] as Card[]),
      opts: mine ? options(h) : { draw: false, take: false, keep: false },
      /** Everyone's cards once the hand is over. */
      reveal: h.winner >= 0 ? h.hands : null,
      n: s.n,
      ev: s.ev,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const pos = POS[s.size][seat];
    if (s.h.winner >= 0 || s.h.turn !== pos) return null;
    return choose(s.h, pos, lv, rand).m;
  },
};
