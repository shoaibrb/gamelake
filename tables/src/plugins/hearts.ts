import type { Card } from "../../../src/games/cards/cards";
import {
  botPass,
  botPlay,
  finishHand,
  handPoints,
  legalPlays,
  newGame,
  pendingPass,
  playCard,
  pointsOf,
  setPass,
  type Game,
  type Hand,
  type Play,
} from "../../../src/games/hearts/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Hearts for 2–4 people. Hearts always needs four hands: table seat i sits at position POS[size][i]
 * (two people sit across from each other), and Hops' pond friends play the positions nobody sits at.
 * Empty seats the host started without are Hops' (the table plays those through `bot`).
 *
 * Moves: `{ pass: [3 cards] }` while passing (everyone at once), `{ card }` on your turn, and
 * `{ next: true }` once you've seen a hand's result. Every pass and play goes through the engine's
 * own checks (three of your own cards; follow suit, hearts broken, no points on the first trick).
 * Nobody sees anyone else's hand: the view has your cards, how many the others hold, and the plays.
 */
export const POS: Record<number, number[]> = {
  2: [0, 2],
  3: [0, 1, 2],
  4: [0, 1, 2, 3],
};

/** Something that happened, for the browser to animate in order. */
export type HeartsEvent =
  | { n: number; k: "play"; pos: number; c: Card }
  | { n: number; k: "trick"; pos: number; pts: number }
  | { n: number; k: "hand"; pts: number[]; moon: number };

type S = {
  g: Game;
  size: number;
  n: number;
  ev: HeartsEvent[];
  /** The hand just finished, shown until every person at the table taps on (or the clock runs out). */
  done: { hand: Hand; pts: number[]; moon: number } | null;
  ready: boolean[];
};
type M = { pass?: Card[]; card?: Card; next?: boolean };

const KEEP = 16;
const seatAt = (s: S, pos: number) => POS[s.size].indexOf(pos);
/** Positions Hops' friends play by themselves (nobody's seat). */
const friends = (s: S) => [0, 1, 2, 3].filter((p) => seatAt(s, p) < 0);

/** An event before it gets its number (Omit spread over each kind, so every kind keeps its own fields). */
type NewEvent = HeartsEvent extends infer E ? (E extends unknown ? Omit<E, "n"> : never) : never;

function push(s: S, e: NewEvent): S {
  const n = s.n + 1;
  return { ...s, n, ev: [...s.ev, { ...e, n } as HeartsEvent].slice(-KEEP) };
}

/** Play one card and note what it led to (a trick taken, the hand over). */
function apply(s0: S, pos: number, c: Card, rand: () => number): S | null {
  const h = playCard(s0.g.hand, pos, c);
  if (!h) return null;
  let s = push({ ...s0, g: { ...s0.g, hand: h } }, { k: "play", pos, c });
  if (h.last && h.trick.length === 0 && h.count === s0.g.hand.count + 1) {
    const pts = h.last.plays.reduce((a, t: Play) => a + pointsOf(t.c), 0);
    s = push(s, { k: "trick", pos: h.last.winner, pts });
  }
  if (h.phase === "done") {
    const { pts, moon } = handPoints(h);
    s = push(s, { k: "hand", pts, moon });
    const g = finishHand(s.g, rand);
    s = {
      ...s,
      g,
      done: { hand: h, pts, moon },
      ready: new Array(s.size).fill(false),
    };
  }
  return s;
}

/** Hops' friends pass and play their positions straight away, until it's a person's turn. */
function runFriends(s0: S, rand: () => number): S {
  let s = s0;
  if (s.done || s.g.over) return s;
  if (s.g.hand.phase === "pass") {
    let h = s.g.hand;
    for (const p of friends(s))
      if (!h.pass[p])
        h = setPass(h, p, botPass(h.hands[p], "medium", rand)) ?? h;
    s = { ...s, g: { ...s.g, hand: h } };
  }
  for (
    let k = 0;
    k < 60 &&
    s.g.hand.phase === "play" &&
    seatAt(s, s.g.hand.turn) < 0 &&
    !s.done;
    k++
  ) {
    const pos = s.g.hand.turn;
    const next = apply(s, pos, botPlay(s.g.hand, pos, "medium", rand), rand);
    if (!next) break;
    s = next;
  }
  return s;
}

export const hearts: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand) {
    const n = POS[size] ? size : 2;
    const s: S = {
      g: newGame(rand),
      size: n,
      n: 0,
      ev: [],
      done: null,
      ready: new Array(n).fill(false),
    };
    return runFriends(s, rand);
  },
  turn(s) {
    if (s.g.over || s.done || s.g.hand.phase !== "play") return null;
    return seatAt(s, s.g.hand.turn);
  },
  pending(s) {
    if (s.g.over) return [];
    if (s.done)
      return s.ready.map((r, i) => (r ? -1 : i)).filter((i) => i >= 0);
    return pendingPass(s.g.hand)
      .map((p) => seatAt(s, p))
      .filter((i) => i >= 0);
  },
  move(s, seat, m, rand) {
    if (s.g.over) return null;
    const pos = POS[s.size]?.[seat];
    if (pos === undefined) return null;
    if (s.done) {
      if (m?.next !== true || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.every(Boolean)) return { ...s, ready };
      return runFriends({ ...s, ready, done: null }, rand);
    }
    const h = s.g.hand;
    if (h.phase === "pass") {
      if (!Array.isArray(m?.pass)) return null;
      const next = setPass(
        h,
        pos,
        m.pass.map((c) => Number(c)),
      );
      if (!next) return null;
      return runFriends({ ...s, g: { ...s.g, hand: next } }, rand);
    }
    if (h.phase !== "play" || h.turn !== pos) return null;
    const c = Number(m?.card);
    if (!Number.isInteger(c)) return null;
    const next = apply(s, pos, c, rand);
    return next ? runFriends(next, rand) : null;
  },
  result(s) {
    if (!s.g.over) return null;
    // the person at the table with the fewest points wins (Hops' pond friends just keep the game going)
    const mine = POS[s.size].map((p) => s.g.scores[p]);
    const low = Math.min(...mine);
    const at = mine.map((v, i) => (v === low ? i : -1)).filter((i) => i >= 0);
    return { winner: at.length === 1 ? at[0] : "draw" };
  },
  view(s, seat) {
    const pos = POS[s.size][seat];
    const h = s.g.hand;
    return {
      pos: POS[s.size],
      me: pos,
      hand: h.hands[pos],
      counts: h.hands.map((cs) => cs.length),
      phase: h.phase,
      dir: h.dir,
      turn: h.turn,
      trick: h.trick,
      count: h.count,
      broken: h.broken,
      /** Points each position has taken this hand (tricks are won face up). */
      taken: h.taken.map((cs) => cs.reduce((a, c) => a + pointsOf(c), 0)),
      passed: !!h.pass[pos],
      got: h.got ? h.got[pos] : null,
      legal: legalPlays(h, pos),
      scores: s.g.scores,
      handNo: s.g.handNo,
      over: s.g.over,
      done: s.done ? { pts: s.done.pts, moon: s.done.moon } : null,
      ready: s.ready,
      n: s.n,
      ev: s.ev,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const pos = POS[s.size][seat];
    if (s.g.over) return null;
    if (s.done) return s.ready[seat] ? null : { next: true };
    const h = s.g.hand;
    if (h.phase === "pass")
      return h.pass[pos]
        ? null
        : { pass: botPass(h.hands[pos], lv, rand) };
    if (h.phase === "play" && h.turn === pos)
      return { card: botPlay(h, pos, lv, rand) };
    return null;
  },
};
