import { drawOrder, newCard, PACE, PRIZES, wins, type Prize, type Style } from "../../../src/games/bingo/engine";
import type { LivePlugin, Rand, TableCtx } from "./types";

/**
 * Bingo for 2–8 people. The table holds the balls and every card, calls a ball every few seconds, and
 * checks each claim against the balls called so far. Prizes go in order (75: line, full card;
 * 90: one line, two lines, full house); the first good claim takes each one. Hops' seats claim a moment
 * after their card wins, so a quick human gets the first chance. Clockless: the table wakes for the
 * next ball or Hops' claim, so an idle table costs nothing.
 */
type S = {
  style: Style;
  cards: number[][];
  order: number[];
  k: number;
  nextAt: number;
  paceMs: number;
  prize: number;
  winners: { p: Prize; s: number; k: number }[];
  /** when a Hops seat will claim the current prize (0 = none waiting) */
  botAt: number;
  botSeat: number;
  bots: boolean[];
  done: boolean;
  dirty: boolean;
};

const BOT_DELAY = 1600;
const START_DELAY = 2500;

function award(s: S, seat: number) {
  const list = PRIZES[s.style];
  s.winners.push({ p: list[s.prize], s: seat, k: s.k });
  s.prize++;
  s.botAt = 0;
  s.botSeat = -1;
  if (s.prize >= list.length) s.done = true;
  s.dirty = true;
}

function botCheck(s: S, now: number) {
  if (s.done || s.botAt) return;
  const p = PRIZES[s.style][s.prize];
  const called = new Set(s.order.slice(0, s.k));
  for (let i = 0; i < s.cards.length; i++)
    if (s.bots[i] && wins(s.style, s.cards[i], called, p)) {
      s.botAt = now + BOT_DELAY;
      s.botSeat = i;
      return;
    }
}

export const bingo: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(n, rand: Rand, _round, now, ctx?: TableCtx) {
    const style = (ctx?.options?.style === "75" ? "75" : "90") as Style;
    const pace = ctx?.options?.pace === "fast" ? "fast" : ctx?.options?.pace === "slow" ? "slow" : "normal";
    return {
      style,
      cards: Array.from({ length: n }, () => newCard(style, rand)),
      order: drawOrder(style, rand),
      k: 0,
      nextAt: now + START_DELAY,
      paceMs: PACE[pace] * 1000,
      prize: 0,
      winners: [],
      botAt: 0,
      botSeat: -1,
      bots: (ctx?.bots ?? []).slice(0, n).map(Boolean),
      done: false,
      dirty: true,
    };
  },
  input(s, seat, d) {
    if (s.done || !d || typeof d !== "object" || seat < 0 || seat >= s.cards.length) return null;
    if ((d as { claim?: unknown }).claim !== true) return null;
    const p = PRIZES[s.style][s.prize];
    if (wins(s.style, s.cards[seat], s.order.slice(0, s.k), p)) {
      award(s, seat);
      return { ok: 1 };
    }
    return { bad: 1 };
  },
  tick(s, now, _rand, ctx) {
    if (ctx?.bots) s.bots = s.cards.map((_, i) => !!ctx.bots[i]);
    if (!s.done && s.botAt && now >= s.botAt && s.botSeat >= 0) award(s, s.botSeat);
    while (!s.done && now >= s.nextAt && s.k < s.order.length) {
      s.k++;
      s.nextAt += s.paceMs;
      s.dirty = true;
      botCheck(s, now);
    }
    // every ball out and nobody claimed: the game is over
    if (!s.done && s.k >= s.order.length && !s.botAt) s.done = true;
    botCheck(s, now);
    const changed = s.dirty;
    s.dirty = false;
    return changed;
  },
  flushAt(s) {
    if (s.done) return null;
    return s.botAt ? Math.min(s.botAt, s.nextAt) : s.nextAt;
  },
  snap: () => null,
  result(s) {
    if (!s.done) return null;
    const full = s.winners.find((w) => w.p === "full");
    return { winner: full ? full.s : "draw" };
  },
  view(s, seat) {
    return {
      style: s.style,
      card: s.cards[seat] ?? [],
      called: s.order.slice(0, s.k),
      nextAt: s.nextAt,
      pace: s.paceMs,
      prize: s.prize,
      winners: s.winners,
      done: s.done,
    };
  },
};
