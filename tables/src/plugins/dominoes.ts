import { botMove, deal, draw, legal, mustDraw, pass, play, type Move, type Result, type State } from "../../../src/games/dominoes/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Points to win the match (the single-player Medium / Hard target). */
export const DOMINO_TARGET = 100;

/**
 * Dominoes with draw rules (the single-player default), a match of several deals up to DOMINO_TARGET,
 * scored like the single-player game: whoever goes out (or holds the lighter hand when it's blocked) scores
 * the pips left in the other hand. Engine player i is seat i. Seats take turns leading each deal: the leader
 * opens with the best tile in their own hand. Between deals both seats tap "Next round" (turn is null and
 * `pending` lists who hasn't yet; the clock taps it for them).
 */
type S = {
  g: State;
  score: [number, number];
  deal: number;
  leader: 0 | 1;
  phase: "play" | "between";
  ready: [boolean, boolean];
  /** The latest tile put down. */
  last: { t: number; by: 0 | 1 } | null;
  /** Seats the referee passed for since the last tile (nothing fit, nothing to draw). */
  passed: number[];
  /** How the deal that just ended went, with both hands shown. */
  recap: { r: Result; hands: [number[], number[]] } | null;
  over: 0 | 1 | null;
};
type M = { play?: Move; draw?: boolean; pass?: boolean; next?: boolean };

/** Nothing fits and nothing's left to draw: pass for whoever is to move (twice in a row blocks the deal). */
function autoPass(s: S): S {
  let g = s.g;
  const passed = s.passed.slice();
  while (!g.over && g.center !== null && !legal(g).length && !mustDraw(g)) {
    passed.push(g.turn);
    g = pass(g);
  }
  return { ...s, g, passed };
}

/** A deal just ended: add its points, and see if the match is won. */
function settle(s: S): S {
  const r = s.g.over;
  if (!r) return s;
  const score = s.score.slice() as [number, number];
  if (r.winner !== -1) score[r.winner] += r.pts;
  return {
    ...s,
    score,
    phase: "between",
    ready: [false, false],
    recap: { r, hands: [s.g.hands[0].slice(), s.g.hands[1].slice()] },
    over: score[0] >= DOMINO_TARGET ? 0 : score[1] >= DOMINO_TARGET ? 1 : null,
  };
}

const newDeal = (s: S, leader: 0 | 1, rand: () => number): S => ({
  ...s,
  g: deal(false, rand, leader),
  deal: s.deal + 1,
  leader,
  phase: "play",
  ready: [false, false],
  last: null,
  passed: [],
  recap: null,
});

export const dominoes: TurnPlugin<S, M> = {
  kind: "turn",
  init(_n, rand, round) {
    // across rematches the other seat leads the first deal
    const leader = round % 2 === 1 ? 0 : 1;
    const g = deal(false, rand, leader);
    return { g, score: [0, 0], deal: 1, leader, phase: "play", ready: [false, false], last: null, passed: [], recap: null, over: null };
  },
  turn: (s) => (s.phase === "between" ? null : s.g.turn),
  pending: (s) => (s.phase === "between" && s.over === null ? [0, 1].filter((i) => !s.ready[i]) : []),
  move(s, seat, m, rand) {
    if (s.over !== null) return null;
    if (s.phase === "between") {
      if (!m?.next || s.ready[seat]) return null;
      const ready = s.ready.slice() as [boolean, boolean];
      ready[seat] = true;
      if (ready[0] && ready[1]) return newDeal(s, (1 - s.leader) as 0 | 1, rand);
      return { ...s, ready };
    }
    if (seat !== s.g.turn || s.g.over) return null;
    const moves = legal(s.g, seat as 0 | 1);
    let g: State;
    let last = s.last;
    let passed = s.passed;
    if (m?.play) {
      const t = Number(m.play.t);
      const ok = moves.find((x) => x.t === t && x.side === m.play!.side);
      if (!ok) return null;
      g = play(s.g, ok);
      last = { t: ok.t, by: seat as 0 | 1 };
      passed = [];
    } else if (m?.draw) {
      // only when nothing fits, one tile at a time
      if (moves.length || !mustDraw(s.g)) return null;
      g = draw(s.g);
    } else if (m?.pass) {
      if (moves.length || mustDraw(s.g)) return null;
      g = pass(s.g);
      passed = [...passed, seat];
    } else return null;
    return settle(autoPass({ ...s, g, last, passed }));
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view(s, seat) {
    const g = s.g;
    const mine = g.hands[seat];
    return {
      hand: mine,
      // the other hand and the boneyard only as counts, never which tiles
      opp: g.hands[1 - seat].length,
      bone: g.bone.length,
      center: g.center,
      cl: g.cl,
      cr: g.cr,
      L: g.L,
      R: g.R,
      turn: g.turn,
      opening: g.center !== null || mine.includes(g.opening) ? g.opening : null,
      drew: g.drew,
      score: s.score,
      deal: s.deal,
      target: DOMINO_TARGET,
      phase: s.phase,
      ready: s.ready,
      last: s.last,
      passed: s.passed,
      // both hands are shown once the deal is over, like the single-player round card
      recap: s.phase === "between" ? s.recap : null,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.phase === "between") return s.ready[seat] ? null : { next: true };
    if (s.g.turn !== seat) return null;
    const m = botMove(s.g, lv, rand);
    if (m) return { play: m };
    return mustDraw(s.g) ? { draw: true } : { pass: true };
  },
};
