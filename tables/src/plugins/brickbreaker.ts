import {
  CLEAR_BONUS,
  TUNE,
  parseLevel,
  pointsFor,
  raceCourse,
  type Brick,
} from "../../../src/games/brickbreaker/engine";
import type { RacePlugin } from "./types";

/**
 * What the browser reports, in order: a brick broken ([0, brick index, combo]), a lost life ([1]),
 * and moving on to the next level once every breakable brick is gone ([2]).
 */
export type BrickEv = [0, number, number] | [1] | [2];
/** Bricks can break fast with several balls or the laser turtle, but not faster than this on average. */
export const MIN_MS_PER_BRICK = 80;
const BURST = 12;
const MAX_EVENTS = 200;

type Sec = { seed: number };
/** This seat's run: the level it's on, the bricks broken there, lives, score, last combo, events seen. */
export type Mine = {
  lv: number;
  broken: number[];
  lives: number;
  score: number;
  combo: number;
  n: number;
  total: number;
};

const LIVES = TUNE.medium.lives;
const levelOf = (seed: number, lv: number): Brick[] =>
  parseLevel(raceCourse(seed)[lv]);
const need = (bricks: Brick[]) =>
  bricks.filter((b) => b.kind !== "rock").length;
const sync = (m: Mine) => ({ sync: m });

/**
 * Replay a batch of events onto a seat's run: the new run, "bad" if any of them couldn't have happened,
 * or "slow" if bricks are breaking faster than a ball can break them (the browser sends them again later).
 */
export function apply(
  sec: Sec,
  mine: Mine,
  evs: BrickEv[],
  ms: number,
): Mine | "bad" | "slow" {
  const course = raceCourse(sec.seed);
  let m: Mine = { ...mine, broken: [...mine.broken] };
  let bricks = levelOf(sec.seed, m.lv);
  for (const ev of evs) {
    if (!Array.isArray(ev) || m.lives <= 0 || m.lv >= course.length)
      return "bad";
    if (ev[0] === 0) {
      const [, i, combo] = ev;
      const br = Number.isInteger(i) ? bricks[i] : undefined;
      if (!br || br.kind === "rock" || m.broken.includes(i)) return "bad";
      // the combo counts up by one per brick, or starts again at 1 after the paddle touched the ball
      if (!Number.isInteger(combo) || (combo !== 1 && combo !== m.combo + 1))
        return "bad";
      m.broken.push(i);
      m.combo = combo;
      m.total++;
      m.score += pointsFor(br.kind, combo);
      if (m.total > BURST + ms / MIN_MS_PER_BRICK) return "slow";
    } else if (ev[0] === 1) {
      m.lives--;
      m.combo = 0;
    } else if (ev[0] === 2) {
      if (m.broken.length < need(bricks)) return "bad";
      m.score += CLEAR_BONUS;
      if (m.lives < TUNE.medium.bonusLife) m.lives++;
      m = { ...m, lv: m.lv + 1, broken: [], combo: 0 };
      if (m.lv < course.length) bricks = levelOf(sec.seed, m.lv);
    } else return "bad";
  }
  return m;
}

/**
 * Brick Breaker score race: everyone plays the same course of Medium then Hard levels from one seed,
 * so the same bricks drop the same power-ups. The browser plays the physics and reports each brick it
 * breaks (with its combo), each lost life and each level it clears; the table checks every brick exists
 * and isn't already broken, that combos count up properly, that a level is really cleared before the
 * next, and that bricks don't break faster than a ball can break them. It keeps the score itself.
 * Out of lives (or out of levels) ends that player's game; the best score when the clock stops wins.
 */
export const brickbreaker: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({
    lv: 0,
    broken: [],
    lives: LIVES,
    score: 0,
    combo: 0,
    n: 0,
    total: 0,
  }),
  act(sec, mine, d, _locale, ms) {
    if (!mine) return null;
    const msg = d as { n?: unknown; e?: unknown } | null;
    if (
      !msg ||
      !Number.isInteger(msg.n) ||
      !Array.isArray(msg.e) ||
      msg.e.length === 0 ||
      msg.e.length > MAX_EVENTS
    )
      return null;
    // events are numbered; a batch that doesn't follow on from what the table has gets the table's state back
    if (msg.n !== mine.n) return { reply: sync(mine) };
    const next = apply(sec, mine, msg.e as BrickEv[], ms);
    if (next === "slow") return { reply: { wait: 1000 } };
    if (next === "bad") return { reply: sync(mine) };
    next.n = mine.n + msg.e.length;
    const done = next.lives <= 0 || next.lv >= raceCourse(sec.seed).length;
    return { mine: next, score: next.score, ...(done ? { done: true } : {}) };
  },
  /** Enough to rebuild the run after a reconnect. */
  view: (_sec, mine) => mine,
};
