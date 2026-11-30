import { BOXES, canRoll, decide, newGame, randomDice, roll, score, type Box, type State } from "../../../src/games/yatzy/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Yatzy for 2–4 seats (classic sheet). Table seat i is engine player i. The dice are rolled here, never
 * in the browser: `{ act: "roll", held }` keeps the dice marked true and rolls the others (nothing is
 * kept on the turn's first roll), `{ act: "score", box }` scores the dice on the table. Nothing is
 * hidden: everyone sees every roll and every sheet.
 */
type Ev = {
  /** Event number, so the browser can tell one move from the next. */
  n: number;
  seat: number;
  /** A roll: the dice after it, and which were kept. */
  roll: number[] | null;
  held: boolean[] | null;
  /** A score: the box and its points, an extra Yatzy (+100), the upper bonus reached. */
  box: Box | null;
  pts: number;
  extra: boolean;
  bonus: boolean;
};
type S = { g: State; n: number; last: Ev | null };
type M = { act?: "roll" | "score"; held?: boolean[]; box?: string };

export const yatzy: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round) {
    const n = size >= 2 && size <= 4 ? size : 2;
    // seats take turns going first, round by round
    return { g: newGame(n, { rules: "classic", first: (round - 1) % n }), n: 0, last: null };
  },
  turn: (s) => (s.g.over ? null : s.g.cur),
  move(s, seat, m, rand) {
    const g = s.g;
    if (g.over || seat !== g.cur || !m) return null;
    const n = s.n + 1;
    if (m.act === "roll") {
      const held = Array.isArray(m.held) && m.held.length === 5 ? m.held.map((h) => h === true) : [false, false, false, false, false];
      const k = canRoll(g, held);
      if (!k) return null;
      const next = roll(g, held, randomDice(k, rand));
      if (!next) return null;
      return { g: next, n, last: { n, seat, roll: next.dice, held: next.held, box: null, pts: 0, extra: false, bonus: false } };
    }
    if (m.act === "score") {
      const box = BOXES[g.rules].find((b) => b === m.box);
      if (!box) return null;
      const r = score(g, box);
      if (!r) return null;
      return { g: r.state, n, last: { n, seat, roll: null, held: null, box, pts: r.pts, extra: r.extra, bonus: r.bonus } };
    }
    return null;
  },
  result: (s) => (s.g.over ? { winner: s.g.winner ?? "draw" } : null),
  view: (s) => ({
    rules: s.g.rules,
    sheets: s.g.sheets,
    extra: s.g.extra,
    cur: s.g.cur,
    dice: s.g.dice,
    held: s.g.held,
    rolls: s.g.rolls,
    turnNo: s.g.turnNo,
    yatzys: s.g.yatzys,
    n: s.n,
    last: s.last,
  }),
  // a turn is up to three rolls and a score
  midTurn: (s) => !s.g.over && s.g.rolls > 0,
  // Hops plays like the Medium bot: rolls, keeps by expected value, then scores
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const g = s.g;
    if (g.over || seat !== g.cur) return null;
    if (g.rolls === 0) return { act: "roll", held: [false, false, false, false, false] };
    const d = decide(g, lv, rand);
    if (!d) return null;
    return d.kind === "roll" ? { act: "roll", held: d.held } : { act: "score", box: d.box };
  },
};
