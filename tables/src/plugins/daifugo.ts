import { botMove, deal, giveBack, pass, placePoints, play, playFrom, weakest, type Game, type Seat } from "../../../src/games/daifugo/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Daifugō / President for 2–4 people. The engine always has four seats: engine seat i is table seat i, and engine seats without a
 * table seat are played by Hops right here (Medium). A match is `length` games (3 / 5, option); from the second game the ranks
 * swap cards (the strong give back their choice: the `give` phase, every owing person at once). Moves: `{ cards }` (a play, as the
 * cards chosen), `{ pass: true }`, `{ give: cards }`, and `{ next: true }` between games. Each seat sees the game turned so its
 * own seat is 0, and only its own hand (other hands are −1s).
 */
type S = { g: Game; size: number; game: number; total: number; pts: number[]; ranks: Seat[] | null; ready: boolean[]; n: number; over: boolean; settled: number };
type M = { cards?: number[]; pass?: boolean; give?: number[]; next?: boolean };

const seed = (rand: () => number) => Math.floor(rand() * 2 ** 31);
const isCards = (v: unknown): v is number[] => Array.isArray(v) && v.length > 0 && v.length <= 13 && v.every((x) => Number.isInteger(x) && x >= 0 && x <= 52);

/** Let Hops play the engine seats nobody sits in, until a person has to act. */
function advance(s: S, rand: () => number): S {
  let g = s.g;
  for (let guard = 0; guard < 200; guard++) {
    if (g.phase === "give") {
      const o = g.owe.find((x) => x.from >= s.size);
      if (!o) break;
      g = giveBack(g, o.from, weakest(g.hands[o.from], o.n));
      continue;
    }
    if (g.phase !== "play" || g.turn < s.size) break;
    const p = botMove(g, "medium", rand);
    g = p ? play(g, p) : pass(g);
  }
  return settle({ ...s, g });
}

/** A game ends: points by finishing place (once). */
function settle(s: S): S {
  if (s.g.phase !== "done" || s.settled === s.game) return s;
  const pts = s.pts.slice();
  s.g.out.forEach((seat, i) => (pts[seat] += placePoints(i)));
  return { ...s, pts, ranks: [...s.g.out], settled: s.game };
}

export const daifugo: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, _round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    const s: S = { g: deal(seed(rand), null), size: n, game: 1, total: ctx?.options?.length === "3" ? 3 : 5, pts: [0, 0, 0, 0], ranks: null, ready: [false, false, false, false], n: 0, over: false, settled: 0 };
    return advance(s, rand);
  },
  turn: (s) => (!s.over && s.g.phase === "play" ? s.g.turn : null),
  pending(s) {
    if (s.over) return [];
    if (s.g.phase === "give") return s.g.owe.filter((o) => o.from < s.size).map((o) => o.from);
    if (s.g.phase === "done") return Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]);
    return [];
  },
  move(s, seat, m, rand) {
    if (s.over || !m || seat >= s.size) return null;
    const g = s.g;
    if (g.phase === "done") {
      if (!m.next || s.ready[seat]) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.slice(0, s.size).every(Boolean)) return { ...s, ready, n: s.n + 1 };
      if (s.game >= s.total) return { ...s, ready, over: true, n: s.n + 1 };
      return advance({ ...s, g: deal(seed(rand), s.ranks), game: s.game + 1, ready: [false, false, false, false], n: s.n + 1 }, rand);
    }
    if (g.phase === "give") {
      if (!isCards(m.give)) return null;
      const next = giveBack(g, seat as Seat, m.give);
      return next === g ? null : advance({ ...s, g: next, n: s.n + 1 }, rand);
    }
    if (seat !== g.turn) return null;
    if (m.pass === true) {
      const next = pass(g);
      return next === g ? null : advance({ ...s, g: next, n: s.n + 1 }, rand);
    }
    if (!isCards(m.cards)) return null;
    const p = playFrom(m.cards, g);
    return p ? advance({ ...s, g: play(g, p), n: s.n + 1 }, rand) : null;
  },
  result(s) {
    if (!s.over) return null;
    // the winner is decided between the people at the table (Hops' seats only make up the four)
    const people = s.pts.slice(0, s.size);
    const top = Math.max(...people);
    const leaders = people.map((p, i) => (p === top ? i : -1)).filter((i) => i >= 0);
    return leaders.length === 1 ? { winner: leaders[0] } : { winner: "draw" };
  },
  points: (s) => (s.over ? s.pts.slice(0, s.size) : new Array(s.size).fill(0)),
  view(s, seat) {
    // turn the table so this seat is 0 (engine seat e shows as (e − seat) mod 4)
    const v = (e: number) => (((e - seat) % 4) + 4) % 4;
    const at = <T,>(a: T[]) => [0, 1, 2, 3].map((k) => a[(k + seat) % 4]);
    const g = s.g;
    const view: Game = {
      ...g,
      hands: at(g.hands).map((h, k) => (k === 0 ? h : h.map(() => -1))),
      turn: v(g.turn) as Seat,
      by: g.by === null ? null : (v(g.by) as Seat),
      passed: at(g.passed),
      out: g.out.map((e) => v(e) as Seat),
      last: g.last ? { ...g.last, seat: v(g.last.seat) as Seat } : null,
      owe: g.owe.map((o) => ({ ...o, from: v(o.from) as Seat, to: v(o.to) as Seat })),
    };
    return {
      g: view,
      seat,
      size: s.size,
      game: s.game,
      total: s.total,
      pts: at(s.pts),
      ranks: s.ranks ? s.ranks.map((e) => v(e) as Seat) : null,
      ready: at(s.ready),
      over: s.over,
      n: s.n,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const g = s.g;
    if (s.over) return null;
    if (g.phase === "done") return s.ready[seat] ? null : { next: true };
    if (g.phase === "give") {
      const o = g.owe.find((x) => x.from === seat);
      return o ? { give: weakest(g.hands[seat], o.n) } : null;
    }
    if (g.turn !== seat) return null;
    const p = botMove(g, lv, rand);
    return p ? { cards: p.cards } : { pass: true };
  },
};
