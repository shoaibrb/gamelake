import data from "../../../public/guessfootballer/players.json";
import feats from "../../../public/footballbingo/feats.json";
import { DAILY_KICKS, SHOT_MS, prepare, questions, type Db, type Feats, type Pre, type Q } from "../../../src/games/footballquiz/engine";
import type { RacePlugin } from "./types";

/** A person needs longer than this to read a question and pick a corner; faster is a script. */
const MIN_MS_PER_ANSWER = 500;
const LATE_SLACK_MS = 1200;

let pre: Pre | null = null;
const P = () => (pre ??= prepare(data as Db, feats as Feats));

/** The questions with their answers stay on the table. */
type Sec = { q: Q[] };
type Res = { pick: number; right: number; ok: boolean };
type Mine = { res: Res[]; at: number };

/** More goals win, then the quicker shootout. */
export const fqScore = (goals: number, ms: number) => goals * 10000 + Math.max(0, 9999 - Math.floor(ms / 100));

/**
 * Football Quiz with a friend (score race): the same ten penalties for both, one question each. The table holds the
 * answers and judges every pick (a pick of -1 = too slow, only once that kick's clock has run out); more goals win, then
 * the quicker one. A seat is done after its tenth kick.
 */
export const footballquiz: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const q = questions(P(), Math.floor(rand() * 2 ** 31), DAILY_KICKS);
    return { secret: { q }, pub: { q: q.map((x) => ({ k: x.k, s: x.s, opts: x.opts })) } };
  },
  seat: () => ({ res: [], at: 0 }),
  act(sec, mine, d, _locale, ms) {
    const m = mine ?? { res: [], at: 0 };
    const x = d as { i?: unknown; pick?: unknown } | null;
    const i = x?.i, pick = x?.pick;
    if (typeof i !== "number" || typeof pick !== "number" || i !== m.res.length || i >= sec.q.length) return null;
    if (!Number.isInteger(pick) || pick < -1 || pick > 3) return null;
    if (pick >= 0 && ms - m.at < MIN_MS_PER_ANSWER) return null;
    if (pick < 0 && ms - m.at < SHOT_MS - LATE_SLACK_MS) return null;
    const right = sec.q[i].right;
    const res = [...m.res, { pick, right, ok: pick === right }];
    const goals = res.filter((r) => r.ok).length;
    // the next kick's clock starts when this one's result has been shown
    const next: Mine = { res, at: ms + 1700 };
    return {
      mine: next,
      score: fqScore(goals, ms),
      pct: Math.round((res.length / sec.q.length) * 100),
      ...(res.length >= sec.q.length ? { done: true } : {}),
    };
  },
  view: (_sec, mine) => ({ n: mine.res.length, res: mine.res }),
};
