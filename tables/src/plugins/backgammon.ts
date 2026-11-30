import {
  botDoubles,
  botPlay,
  botTakes,
  checkPlay,
  diceOf,
  isWon,
  mayDouble,
  other,
  scoreGame,
  startBoard,
  winKind,
  type Board,
  type Cube,
  type MatchInfo,
  type Side,
} from "../../../src/games/backgammon/engine";
import type { Rand, TurnPlugin, BotLevel } from "./types";

/**
 * Backgammon: one table round is a whole match to MATCH_TO points, with the doubling cube and the
 * Crawford rule. Seat i plays side i. The dice are rolled here, never in the browser: a game starts
 * with each side rolling one die (the higher starts and plays both); after that the seat to move gets
 * its roll at once, unless it may turn the cube, in which case it first sends `{ roll }` or `{ double }`.
 * A turn is sent whole as `{ steps: [[from, to, die], …] }` in the mover's own point numbers and must be
 * one of the plays the rules allow. A double is answered with `{ take }` or `{ drop }`.
 */
export const MATCH_TO = 3;

type Phase = "roll" | "move" | "cube";
/** What happened last, for the browsers to animate and narrate. */
type Ev =
  | { k: "move"; side: Side; steps: number[][] }
  | { k: "double"; side: Side; v: number }
  | { k: "take"; side: Side }
  | { k: "drop"; side: Side }
  | { k: "roll"; side: Side };
type Ended = { winner: Side; pts: number; kind: number; cube: number; drop: boolean };
type S = {
  b: Board;
  turn: Side;
  phase: Phase;
  dice: number[] | null;
  cube: Cube;
  score: [number, number];
  crawford: boolean;
  crawfordDone: boolean;
  /** Game number within the match (1, 2, …). */
  game: number;
  /** This game's opening roll: side 0's die, side 1's die. */
  open: [number, number];
  /** Event counter and the last event. */
  n: number;
  ev: Ev | null;
  /** The game that ended last (shown between games). */
  ended: (Ended & { game: number }) | null;
  over: Side | null;
};
type M = { roll?: unknown; double?: unknown; take?: unknown; drop?: unknown; steps?: unknown };

const roll = (rand: Rand) => 1 + Math.floor(rand() * 6);
const matchOf = (s: S): MatchInfo => ({ to: MATCH_TO, score: s.score, cubeOn: true, crawford: s.crawford });

/** The seat to move gets its dice, unless it may double first. */
function startTurn(s: S, rand: Rand): S {
  if (mayDouble(matchOf(s), s.cube, s.turn)) return { ...s, phase: "roll", dice: null };
  return { ...s, phase: "move", dice: [roll(rand), roll(rand)] };
}

/** A fresh game: the opening roll decides who starts and gives them both dice. */
function newGame(s: S, rand: Rand): S {
  let a = roll(rand);
  let b = roll(rand);
  while (a === b) {
    a = roll(rand);
    b = roll(rand);
  }
  const turn: Side = a > b ? 0 : 1;
  return {
    ...s,
    b: startBoard(),
    turn,
    phase: "move",
    dice: [a, b],
    cube: { v: 1, owner: null },
    game: s.game + 1,
    open: [a, b],
  };
}

/** A game is won: score it, and start the next game or end the match. */
function endGame(s: S, winner: Side, pts: number, kind: number, drop: boolean, rand: Rand): S {
  const r = scoreGame(matchOf(s), winner, pts, s.crawfordDone);
  const ended = { winner, pts, kind, cube: s.cube.v, drop, game: s.game };
  const next: S = { ...s, score: r.score, crawford: r.crawford, crawfordDone: r.crawfordDone, ended };
  if (r.over) return { ...next, over: winner, dice: null, phase: "move" };
  return newGame(next, rand);
}

const steps3 = (x: unknown): { from: number; to: number; die: number }[] | null => {
  if (!Array.isArray(x) || x.length > 4) return null;
  const out: { from: number; to: number; die: number }[] = [];
  for (const st of x) {
    if (!Array.isArray(st) || st.length !== 3 || !st.every((v) => Number.isInteger(v))) return null;
    const [from, to, die] = st as number[];
    if (from < 1 || from > 25 || to < 0 || to > 24 || die < 1 || die > 6) return null;
    out.push({ from, to, die });
  }
  return out;
};

export const backgammon: TurnPlugin<S, M> = {
  kind: "turn",
  init(_n, rand) {
    const s: S = {
      b: startBoard(),
      turn: 0,
      phase: "move",
      dice: null,
      cube: { v: 1, owner: null },
      score: [0, 0],
      crawford: false,
      crawfordDone: false,
      game: 0,
      open: [1, 1],
      n: 0,
      ev: null,
      ended: null,
      over: null,
    };
    return newGame(s, rand);
  },
  turn: (s) => (s.over !== null ? null : s.phase === "cube" ? other(s.turn) : s.turn),
  move(s, seat, m, rand) {
    if (s.over !== null) return null;
    const n = s.n + 1;
    if (s.phase === "cube") {
      if (seat !== other(s.turn)) return null;
      // the taker owns the cube now, so the doubler gets the dice at once
      if (m?.take === true) return startTurn({ ...s, cube: { v: s.cube.v * 2, owner: seat as Side }, n, ev: { k: "take", side: seat as Side } }, rand);
      if (m?.drop === true) return endGame({ ...s, n, ev: { k: "drop", side: seat as Side } }, s.turn, s.cube.v, 1, true, rand);
      return null;
    }
    if (seat !== s.turn) return null;
    if (s.phase === "roll") {
      if (m?.double === true) return { ...s, phase: "cube", n, ev: { k: "double", side: s.turn, v: s.cube.v * 2 } };
      if (m?.roll === true) return { ...s, phase: "move", dice: [roll(rand), roll(rand)], n, ev: { k: "roll", side: s.turn } };
      return null;
    }
    if (!s.dice) return null;
    const list = steps3(m?.steps);
    if (!list) return null;
    const me = s.b[s.turn];
    const op = s.b[other(s.turn)];
    const r = checkPlay(me, op, diceOf(s.dice[0], s.dice[1]), list);
    if (!r) return null;
    const b: Board = s.turn === 0 ? [r.me, r.op] : [r.op, r.me];
    const ev: Ev = { k: "move", side: s.turn, steps: r.steps.map((x) => [x.from, x.to, x.die, x.hit ? 1 : 0]) };
    const after: S = { ...s, b, n, ev };
    if (isWon(r.me)) {
      const kind = winKind(r.op);
      return endGame(after, s.turn, kind * s.cube.v, kind, false, rand);
    }
    return startTurn({ ...after, turn: other(s.turn) }, rand);
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  // nothing is hidden: everyone sees the board and every roll. Each seat sees it from its own side.
  view(s, seat) {
    const me = (seat === 1 ? 1 : 0) as Side;
    const rel = (x: Side | null) => (x === null ? null : x === me ? "me" : "them");
    const ev = s.ev ? { ...s.ev, side: rel(s.ev.side) } : null;
    return {
      b: [s.b[me], s.b[other(me)]],
      turn: rel(s.turn),
      phase: s.phase,
      dice: s.dice,
      cube: { v: s.cube.v, owner: rel(s.cube.owner) },
      score: [s.score[me], s.score[other(me)]],
      to: MATCH_TO,
      crawford: s.crawford,
      game: s.game,
      open: me === 0 ? s.open : [s.open[1], s.open[0]],
      n: s.n,
      ev,
      ended: s.ended ? { ...s.ended, winner: rel(s.ended.winner) } : null,
      over: rel(s.over),
    };
  },
  // Hops plays like the Medium bot, cube and all
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over !== null) return null;
    const side = seat as Side;
    const me = s.b[side];
    const op = s.b[other(side)];
    if (s.phase === "cube") return seat === other(s.turn) ? (botTakes(me, op, matchOf(s), s.cube, side, lv) ? { take: true } : { drop: true }) : null;
    if (seat !== s.turn) return null;
    if (s.phase === "roll") return botDoubles(me, op, matchOf(s), s.cube, side, lv) ? { double: true } : { roll: true };
    if (!s.dice) return null;
    const steps = botPlay(me, op, diceOf(s.dice[0], s.dice[1]), lv, rand);
    return { steps: steps.map((x) => [x.from, x.to, x.die]) };
  },
};
