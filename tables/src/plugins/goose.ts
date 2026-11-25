import { newGame, roll, throwDice, type State, type Step } from "../../../src/games/goose/engine";
import type { TurnPlugin } from "./types";

/**
 * Goose Road for 2–4 seats (table seat i = engine player i). The dice are thrown here, never in the browser: the only move
 * is `{ roll: true }` from the seat whose turn it is. Each roll sends the steps it caused (`ev.steps`), which every page
 * animates; skipped turns (inn, well, tower) are already played out inside them. Everything is public.
 * A seat that runs out of time has its dice rolled for it (the game can't wait on someone who left).
 */
type S = { g: State; n: number; ev: { seat: number; steps: Step[]; n: number } | null };

function doRoll(s: S, rand: () => number): S {
  const seat = s.g.turn;
  const r = roll(s.g, throwDice(rand));
  const n = s.n + 1;
  return { g: r.g, n, ev: { seat, steps: r.steps, n } };
}

export const goose: TurnPlugin<S, { roll?: boolean }> = {
  kind: "turn",
  init(size, _r, round) {
    const n = Math.max(2, Math.min(4, size));
    // seats take turns going first, round by round
    return { g: newGame(n, (round - 1) % n), n: 0, ev: null };
  },
  turn: (s) => (s.g.winner === null ? s.g.turn : null),
  move(s, seat, m, rand) {
    if (s.g.winner !== null || seat !== s.g.turn || m?.roll !== true) return null;
    return doRoll(s, rand);
  },
  result: (s) => (s.g.winner === null ? null : { winner: s.g.winner }),
  view: (s) => ({ g: s.g, n: s.n, ev: s.ev }),
  bot: (s, seat) => (s.g.winner === null && seat === s.g.turn ? { roll: true } : null),
  onTimeout(s, seat, ctx) {
    if (s.g.winner !== null || seat !== s.g.turn) return null;
    return doRoll(s, ctx.rand);
  },
};
