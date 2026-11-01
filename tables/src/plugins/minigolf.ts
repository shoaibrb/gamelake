import {
  HZ,
  mixCourse,
  newCard,
  playShot,
  raceScore,
  validShot,
  type Card,
  type Shot,
} from "../../../src/games/minigolf/engine";
import type { RacePlugin } from "./types";

/** The ball's roll time so far may run ahead of the clock by this much (lag, a shot sent as it stops). */
const SLACK_MS = 3000;

/** This seat's card, and how long its rolls have taken in total (a roll can't finish before it's played). */
type Mine = { card: Card; rolled: number };

/**
 * Mini Golf stroke race: everyone plays the same nine holes (a seeded mix of easy, medium and hard).
 * The browser sends each putt (aim, power, and the hole's tick when it was taken, which places the logs
 * and sails); the table rolls it with the same physics and keeps the card, so strokes can't be made up.
 * Score = 100 per finished hole minus its strokes: more holes beats fewer, then fewer strokes wins.
 */
export const minigolf: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ card: newCard(mixCourse(sec.seed)), rolled: 0 }),
  act(_sec, mine, d, _locale, ms) {
    const s = d as Partial<Shot> | null;
    if (!mine || !s || mine.card.hole >= mine.card.ids.length) return null;
    const shot = { a: s.a, p: s.p, t: s.t } as Shot;
    if (!validShot(shot)) return null;
    // a putt can't start before the previous one has stopped rolling
    if (mine.rolled > ms + SLACK_MS) return null;
    const res = playShot(mine.card, shot);
    const card = res.card;
    const done = card.hole >= card.ids.length;
    return {
      mine: { card, rolled: mine.rolled + (res.roll.ticks * 1000) / HZ },
      score: raceScore(card.strokes),
      pct: done ? 100 : Math.round((card.hole / card.ids.length) * 100),
      reply: {
        hole: card.hole,
        cur: card.cur,
        x: card.x,
        y: card.y,
        strokes: card.strokes,
      },
      ...(done ? { done: true } : {}),
    };
  },
  /** Enough to carry on after a reconnect: the card as the table has it. */
  view: (_sec, mine) => ({
    hole: mine.card.hole,
    cur: mine.card.cur,
    x: mine.card.x,
    y: mine.card.y,
    strokes: mine.card.strokes,
  }),
};
