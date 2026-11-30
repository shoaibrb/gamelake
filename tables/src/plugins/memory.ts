import {
  ALL_PICS,
  SIZES,
  botPick,
  canFlip,
  deal,
  flip,
  isOver,
  leaders,
  newGame,
  newMind,
  observe,
  type Game,
  type Mind,
  type SizeId,
} from "../../../src/games/memory/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Memory Match for 2–4 seats. Table seat i is player i. The layout never leaves the server: a seat
 * sees a card's picture only while it's face up (turned this turn, or taken as a pair), and the two
 * cards of a miss in the event that turned them back. A turn is one `{ flip }` move per card; a pair
 * keeps the turn, a miss passes it on. Hops plays empty seats and timed-out turns with a medium memory.
 */

/** Something that happened, so every browser can show it (a flip, a pair, a miss) in order. */
export type MemoryEvent = {
  n: number;
  seat: number;
  kind: "first" | "match" | "miss";
  /** The card just turned and its picture. */
  at: number;
  pic: number;
  /** For a pair or a miss: the turn's first card and its picture. */
  other: number;
  otherPic: number;
};

type S = {
  g: Game;
  size: SizeId;
  n: number;
  last: MemoryEvent | null;
  /** What Hops remembers, for the seats he plays (never sent to anyone). */
  mind: Mind;
};
type M = { flip?: number };

/** Two people play 6×4 (12 pairs); three or four get the big 6×6 board (18 pairs). */
export const sizeFor = (seats: number): SizeId => (seats > 2 ? "6x6" : "6x4");

export const memory: TurnPlugin<S, M> = {
  kind: "turn",
  init(seats, rand, round) {
    const n = seats >= 2 && seats <= 4 ? seats : 2;
    const size = sizeFor(n);
    const layout = deal(SIZES[size].pairs, ALL_PICS, rand);
    // seats take turns going first, round by round
    const g = newGame(layout, n, (round - 1) % n);
    return { g, size, n: 0, last: null, mind: newMind(layout.length) };
  },
  turn: (s) => (isOver(s.g) ? null : s.g.cur),
  move(s, seat, m, rand) {
    if (isOver(s.g) || seat !== s.g.cur) return null;
    const i = Number(m?.flip);
    if (!canFlip(s.g, i)) return null;
    const f = flip(s.g, i);
    if (!f) return null;
    const n = s.n + 1;
    const last: MemoryEvent = {
      n,
      seat,
      kind: f.kind,
      at: i,
      pic: f.g.layout[i],
      other: f.other,
      otherPic: f.other >= 0 ? f.g.layout[f.other] : -1,
    };
    // Hops watches every card that turns up, whoever turns it
    const mind = observe(s.mind, f.g, i, "medium", rand);
    return { ...s, g: f.g, n, last, mind };
  },
  result(s) {
    if (!isOver(s.g)) return null;
    const top = leaders(s.g);
    return { winner: top.length === 1 ? top[0] : "draw" };
  },
  view(s) {
    const g = s.g;
    const { a, b } = SIZES[s.size];
    return {
      a,
      b,
      // a picture only while its card is face up
      pics: g.layout.map((p, i) => (g.owner[i] >= 0 || g.open.includes(i) ? p : -1)),
      owner: g.owner,
      open: g.open,
      cur: g.cur,
      scores: g.scores,
      turns: g.turns,
      flips: g.flips,
      n: s.n,
      last: s.last,
    };
  },
  // the first card is up: the turn isn't finished until the second one is turned
  midTurn: (s) => s.g.open.length === 1 && !isOver(s.g),
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (isOver(s.g) || seat !== s.g.cur) return null;
    return { flip: botPick(s.g, s.mind, lv, rand) };
  },
};
