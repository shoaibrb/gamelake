import { HAND_SIZE, actor, bid, botBid, botCall, botDiscard, botPlay, botStep, callCard, deal, discard, playCard, type Game } from "../../../src/games/tarot/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * French Tarot for 2–5 people: the table's seats are the engine's (a table of two plays the three-player game, Hops in the third
 * seat, played right here at Normal). A match is `deals` deals (3 / 5 / 10).
 * Moves: `{ bid }` (0 pass, 1–4), `{ call }` (the King the taker calls), `{ discard }` (the taker's écart), `{ card, show }` (a card,
 * `show` = show a handful with your first card) and `{ next: true }` between deals. Every seat sees its own hand only; the dog only
 * once it is turned over, the écart only at the end, the hidden partner only once the called King is played.
 */
type Row = { taker: number; contract: number; made: boolean; scores: number[] };
type S = { g: Game; size: number; n: number; deal: number; total: number; dealer: number; scores: number[]; hist: Row[]; ready: boolean[]; over: boolean; settled: number; k: number };
type M = { bid?: number; call?: number; discard?: number[]; card?: number; show?: boolean; next?: boolean };

const seed = (rand: () => number) => Math.floor(rand() * 2 ** 31);
const isCard = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 77;

/** Let Hops act for the engine seats nobody sits in, until a person has to act. */
function advance(s: S, rand: () => number): S {
  let g = s.g;
  for (let guard = 0; guard < 400; guard++) {
    const a = actor(g);
    if (a < 0 || a < s.size) break;
    const next = botStep(g, "medium", rand);
    if (next === g) break;
    g = next;
  }
  return settle({ ...s, g });
}

/** A deal ends: its scores go on the sheet (once). */
function settle(s: S): S {
  if (s.g.phase !== "done" || !s.g.result || s.settled === s.deal) return s;
  const r = s.g.result;
  return {
    ...s,
    scores: s.scores.map((v, i) => v + r.scores[i]),
    hist: [...s.hist, { taker: s.g.taker, contract: s.g.contract, made: r.made, scores: r.scores.slice() }],
    settled: s.deal,
  };
}

export const tarot: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = Math.max(3, Math.min(5, size));
    const total = ctx?.options?.deals === "3" ? 3 : ctx?.options?.deals === "10" ? 10 : 5;
    const dealer = (round + n - 1) % n;
    const s: S = { g: deal(n, seed(rand), dealer), size: Math.min(size, n), n, deal: 1, total, dealer, scores: new Array(n).fill(0), hist: [], ready: new Array(n).fill(false), over: false, settled: 0, k: 0 };
    return advance(s, rand);
  },
  turn(s) {
    if (s.over) return null;
    const a = actor(s.g);
    return a >= 0 && a < s.size ? a : null;
  },
  pending(s) {
    if (s.over || s.g.phase !== "done") return [];
    return Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]);
  },
  move(s, seat, m, rand) {
    if (s.over || !m || seat >= s.size) return null;
    const g = s.g;
    if (g.phase === "done") {
      if (!m.next || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.slice(0, s.size).every(Boolean)) return { ...s, ready, k: s.k + 1 };
      if (s.deal >= s.total) return { ...s, ready, over: true, k: s.k + 1 };
      const dealer = (s.dealer + 1) % s.n;
      return advance({ ...s, g: deal(s.n, seed(rand), dealer), dealer, deal: s.deal + 1, ready: new Array(s.n).fill(false), k: s.k + 1 }, rand);
    }
    if (actor(g) !== seat) return null;
    let next = g;
    if (g.phase === "bid" && Number.isInteger(m.bid)) next = bid(g, seat, m.bid as number);
    else if (g.phase === "call" && isCard(m.call)) next = callCard(g, seat, m.call);
    else if (g.phase === "dog" && Array.isArray(m.discard) && m.discard.length <= 6 && m.discard.every(isCard)) next = discard(g, seat, m.discard);
    else if (g.phase === "play" && isCard(m.card)) next = playCard(g, seat, m.card, m.show === true);
    if (next === g) return null;
    // a redeal (everyone passed) moves the deal to the next dealer
    return advance({ ...s, g: next, dealer: next.dealer, k: s.k + 1 }, rand);
  },
  result(s) {
    if (!s.over) return null;
    // the winner is decided between the people at the table (Hops' seats only make up the numbers)
    const people = s.scores.slice(0, s.size);
    const top = Math.max(...people);
    const leaders = people.map((p, i) => (p === top ? i : -1)).filter((i) => i >= 0);
    return leaders.length === 1 ? { winner: leaders[0] } : { winner: "draw" };
  },
  points: (s) => (s.over ? s.scores.slice(0, s.size) : new Array(s.size).fill(0)),
  view(s, seat) {
    const g = s.g;
    const done = g.phase === "done";
    const hide = (h: number[]) => h.map(() => -1);
    const knowsPartner = g.revealed || done || seat === g.partner;
    const view: Game = {
      ...g,
      seed: 0,
      hands: g.hands.map((h, i) => (i === seat || done ? h : hide(h))),
      // the dog: face up only when it was turned over (Petite, Garde), or at the end
      dog: g.dogShown || done ? g.dog : hide(g.dog),
      // the écart: only the taker sees it before the end
      ecart: done || seat === g.taker ? g.ecart : hide(g.ecart),
      partner: knowsPartner ? g.partner : -1,
    };
    return { g: view, seat, size: s.size, n: s.n, deal: s.deal, total: s.total, scores: s.scores, hist: s.hist, ready: s.ready, over: s.over, k: s.k, hand: HAND_SIZE[s.n] };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over) return null;
    const g = s.g;
    if (g.phase === "done") return s.ready[seat] ? null : { next: true };
    if (actor(g) !== seat) return null;
    if (g.phase === "bid") return { bid: botBid(g, seat, lv, rand) };
    if (g.phase === "call") return { call: botCall(g) };
    if (g.phase === "dog") return { discard: botDiscard(g) };
    const p = botPlay(g, seat, lv, rand);
    return { card: p.c, show: p.show };
  },
};
