import { actor, answer, botAnswer, botKnock, botPlay, knock, newMatch, nextHand, play, wash, type Match, type Rules } from "../../../src/games/toepen/engine";
import type { TableOptions } from "../../../src/games/shared/tableProtocol";
import type { TurnPlugin } from "./types";

/**
 * Toepen for 2–4 people (everyone for themselves). Engine seat i is table seat i; engine seats without a table seat are played
 * by Hops right here, straight after whatever came before; at a full table the server's Hops fills empty seats through `bot`.
 * Option `limit`: out at 10 or 15 penalty points. Hands stay private: each seat sees its own cards and how many the others
 * hold. Between hands everyone taps "Next hand" (`pending`).
 */
/** Seconds between hands before the next one is dealt for everyone who hasn't tapped Next hand. */
const NEXT_S = 12;

type S = { m: Match; size: number; ready: boolean[]; n: number };
type M = { card?: number; knock?: boolean; stay?: boolean; wash?: boolean; next?: boolean };

const rulesOf = (o: TableOptions | undefined): Rules => ({ limit: o?.limit === "15" ? 15 : 10, laundry: true });

function step(m: Match, seat: number, mv: M): Match | null {
  if (m.phase === "laundry" && typeof mv.wash === "boolean") return wash(m, seat, mv.wash);
  if (m.phase === "respond" && typeof mv.stay === "boolean") return answer(m, seat, mv.stay);
  if (m.phase === "play" && mv.knock === true) return knock(m, seat);
  if (m.phase === "play" && typeof mv.card === "number") return play(m, seat, mv.card);
  return null;
}

function hopMove(m: Match, seat: number, rand: () => number): M {
  if (m.phase === "laundry") return { wash: true };
  if (m.phase === "respond") return { stay: botAnswer(m, seat, "medium", rand) };
  if (botKnock(m, seat, "medium", rand)) return { knock: true };
  return { card: botPlay(m, seat, "medium", rand).c };
}

function advance(s: S, rand: () => number): S {
  let m = s.m;
  let n = s.n;
  for (let guard = 0; guard < 80; guard++) {
    const a = actor(m);
    if (a === null || a < s.size) break;
    const next = step(m, a, hopMove(m, a, rand));
    if (!next) break;
    m = next;
    n++;
  }
  return { ...s, m, n };
}

export const toepen: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    const m = newMatch(rulesOf(ctx?.options), rand, (round + 1) % 4);
    return advance({ m, size: n, ready: [false, false, false, false], n: 0 }, rand);
  },
  turn: (s) => actor(s.m),
  pending: (s) => (s.m.phase === "between" ? Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]) : []),
  move(s, seat, mv, rand) {
    const m = s.m;
    if (m.phase === "over") return null;
    if (m.phase === "between") {
      if (!mv?.next || s.ready[seat] || seat >= s.size) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (ready.slice(0, s.size).every(Boolean)) return advance({ ...s, m: nextHand(m, rand), ready: [false, false, false, false], n: s.n + 1 }, rand);
      return { ...s, ready, n: s.n + 1 };
    }
    if (actor(m) !== seat || !mv) return null;
    const next = step(m, seat, mv);
    if (!next) return null;
    return advance({ ...s, m: next, n: s.n + 1 }, rand);
  },
  result: (s) => (s.m.phase === "over" && s.m.winner !== null ? { winner: s.m.winner } : null),
  view(s, seat) {
    const { hands, stock, ...pub } = s.m;
    void stock;
    return { ...pub, hand: hands[seat] ?? [], counts: hands.map((h) => h.length), size: s.size, ready: s.ready.slice(0, s.size), n: s.n, act: actor(s.m) };
  },
  // between hands the next one is dealt when everyone taps Next hand, or after NEXT_S: one person who stepped away (or never
  // found the button) used to hold all four for a minute after every hand
  waitS: (s) => (s.m.phase === "between" ? NEXT_S : null),
  onTimeout(s, seat, ctx) {
    if (s.m.phase === "between") return s.ready[seat] || seat >= s.size ? null : toepen.move(s, seat, { next: true }, ctx.rand, ctx);
    // at a bigger table Hops stands in for a person who ran out of time, but never knocks for them: raising the stake
    // in someone's name isn't his call (2-player tables keep the table's own rule)
    if (s.size <= 2 || actor(s.m) !== seat) return null;
    const mv = hopMove(s.m, seat, ctx.rand);
    return toepen.move(s, seat, mv.knock ? { card: botPlay(s.m, seat, "medium", ctx.rand).c } : mv, ctx.rand, ctx);
  },
  bot(s, seat, rand) {
    if (s.m.phase === "between") return s.ready[seat] ? null : { next: true };
    if (actor(s.m) !== seat) return null;
    return hopMove(s.m, seat, rand);
  },
};
