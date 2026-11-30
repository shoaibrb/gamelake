import type { Card } from "../../../src/games/cards/cards";
import {
  botDiscard,
  botPeg,
  discard,
  newGame,
  nextHand,
  playCard,
  viewOf,
  type Game,
  type Seat,
} from "../../../src/games/cribbage/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Cribbage for two people, a game to 121 per round. The deck is shuffled here and nobody's cards leave
 * the server until they're played or counted in the show: each seat sees its own hand, how many cards the
 * other holds, and the starter once it's cut. The deal alternates between rounds.
 *
 * Moves: `{ discard: [c1, c2] }` while both pick their crib cards (at the same time), `{ card }` on your
 * pegging turn (Go and the 1 for it are automatic), and `{ next: true }` once you've seen the show.
 */
type S = {
  g: Game;
  /** After the show: who has tapped on to the next deal. */
  ready: boolean[];
};
type M = { discard?: unknown; card?: unknown; next?: unknown };

const cardsOf = (x: unknown): Card[] | null =>
  Array.isArray(x) && x.length === 2 && x.every((c) => Number.isInteger(c) && c >= 0 && c < 52) ? (x as Card[]) : null;

export const cribbage: TurnPlugin<S, M> = {
  kind: "turn",
  init(_size, rand, round) {
    // the first deal alternates from one round to the next
    const dealer: Seat = round % 2 === 1 ? 0 : 1;
    return { g: newGame(rand, dealer), ready: [false, false] };
  },
  turn(s) {
    if (s.g.over || s.g.hand.phase !== "peg") return null;
    return s.g.hand.turn;
  },
  pending(s) {
    if (s.g.over) return [];
    const h = s.g.hand;
    if (h.phase === "discard") return [0, 1].filter((p) => !h.thrown[p]);
    if (h.phase === "done") return [0, 1].filter((p) => !s.ready[p]);
    return [];
  },
  move(s, seat, m, rand) {
    if (s.g.over || (seat !== 0 && seat !== 1)) return null;
    const p = seat as Seat;
    const h = s.g.hand;
    if (h.phase === "discard") {
      const cards = cardsOf(m?.discard);
      if (!cards) return null;
      const g = discard(s.g, p, cards);
      return g ? { ...s, g } : null;
    }
    if (h.phase === "peg") {
      const c = Number(m?.card);
      if (!Number.isInteger(c)) return null;
      const g = playCard(s.g, p, c);
      return g ? { ...s, g } : null;
    }
    // the show is over: deal again once both have seen it
    if (m?.next !== true || s.ready[p]) return null;
    const ready = s.ready.slice();
    ready[p] = true;
    if (!ready.every(Boolean)) return { ...s, ready };
    return { g: nextHand(s.g, rand), ready: [false, false] };
  },
  result(s) {
    return s.g.over && s.g.winner !== null ? { winner: s.g.winner } : null;
  },
  view(s, seat) {
    return { ...viewOf(s.g, (seat === 1 ? 1 : 0) as Seat), ready: s.ready };
  },
  // Hops plays an empty seat (or a seat whose time ran out) like the Medium bot
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.g.over) return null;
    const p = seat as Seat;
    const h = s.g.hand;
    if (h.phase === "discard") return h.thrown[p] ? null : { discard: botDiscard(h.hands[p], h.dealer === p, lv, rand) };
    if (h.phase === "peg") return h.turn === p ? { card: botPeg(h, p, lv, rand) } : null;
    return s.ready[p] ? null : { next: true };
  },
};
