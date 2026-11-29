import { Q_MS, ROUND, gkScore, points, rightOf, seededRound, type Q } from "../../../src/games/gkquiz/engine";
import type { RacePlugin } from "./types";

/** A person needs longer than this to read a question and pick an answer; faster is a script. */
const MIN_MS = 600;
const LATE_SLACK_MS = 1200;
/** The reveal shown between two questions on the page (the next clock starts after it). */
const SHOW_MS = 3000;

type Sec = { q: Q[] };
type Res = { pick: number; right: number; ok: boolean; pts: number };
type Mine = { res: Res[]; at: number; pts: number };

/**
 * General Knowledge Quiz with a friend (score race): the same ten questions for both, read from each page's own bank
 * (same index in every language). The table times every answer itself (from when that question's clock started on the
 * table), judges it and scores 100 for a right answer plus up to 50 for speed; more points win, then the quicker run.
 * A pick of -1 = too slow, only once that question's clock has run out. A seat is done after its tenth answer.
 */
export const gkquiz: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const q = seededRound(Math.floor(rand() * 2 ** 31), ROUND);
    return { secret: { q }, pub: { q } };
  },
  seat: () => ({ res: [], at: 0, pts: 0 }),
  act(sec, mine, d, _locale, ms) {
    const m = mine ?? { res: [], at: 0, pts: 0 };
    const x = d as { i?: unknown; pick?: unknown } | null;
    const i = x?.i, pick = x?.pick;
    if (typeof i !== "number" || typeof pick !== "number" || i !== m.res.length || i >= sec.q.length) return null;
    if (!Number.isInteger(pick) || pick < -1 || pick > 3) return null;
    const took = ms - m.at;
    if (pick >= 0 && took < MIN_MS) return null;
    if (pick < 0 && took < Q_MS - LATE_SLACK_MS) return null;
    const right = rightOf(sec.q[i]);
    const ok = pick === right;
    const pts = points(ok, Math.max(0, took));
    const res = [...m.res, { pick, right, ok, pts }];
    const total = m.pts + pts;
    return {
      mine: { res, at: ms + SHOW_MS, pts: total },
      score: gkScore(total, ms),
      pct: Math.round((res.length / sec.q.length) * 100),
      ...(res.length >= sec.q.length ? { done: true } : {}),
    };
  },
  view: (_sec, mine) => ({ n: mine.res.length, res: mine.res, pts: mine.pts }),
};
