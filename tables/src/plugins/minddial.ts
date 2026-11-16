import { cleanClue, cleanGuess, deal, giverOf, pointsFor, type Deal } from "../../../src/games/minddial/engine";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * Mind Dial online (2–8, invite only). Each card: the clue-giver (taking turns) sees the hidden target and
 * types a short clue; everyone else turns their needle and locks in; then all see the target, every needle
 * and the team's points, and tap Next. The target stays on the server until the reveal (only the
 * clue-giver sees it). Cooperative: the table's result is always a draw.
 */
type S = {
  n: number;
  deals: Deal[];
  i: number;
  phase: "clue" | "guess" | "reveal";
  clue: string | null;
  guesses: (number | null)[];
  ready: boolean[];
  pts: number[];
  done: boolean;
  used: number[];
};
type Move = { clue?: unknown; guess?: unknown; next?: unknown };
type Ctx = TableCtx & { prev: S | null };

export const minddial: TurnPlugin<S, Move> = {
  kind: "turn",
  init(seats, rand: Rand, _round, ctx) {
    const asked = Number((ctx as Ctx)?.options?.cards);
    const len = asked === 6 ? 6 : 10;
    const used = (ctx as Ctx)?.prev?.used ?? [];
    const deals = deal(len, rand, used);
    return {
      n: seats,
      deals,
      i: 0,
      phase: "clue",
      clue: null,
      guesses: new Array(seats).fill(null),
      ready: new Array(seats).fill(false),
      pts: [],
      done: false,
      used: [...deals.map((d) => d.card), ...used].slice(0, 30),
    };
  },
  turn: () => null,
  pending(s) {
    if (s.done) return [];
    const g = giverOf(s.i, s.n);
    if (s.phase === "clue") return [g];
    if (s.phase === "guess") return s.guesses.map((v, k) => (k !== g && v === null ? k : -1)).filter((k) => k >= 0);
    return s.ready.map((r, k) => (r ? -1 : k)).filter((k) => k >= 0);
  },
  move(s, seat, m) {
    if (s.done || seat < 0 || seat >= s.n || !m || typeof m !== "object") return null;
    const g = giverOf(s.i, s.n);
    if (s.phase === "clue") {
      const clue = seat === g ? cleanClue(m.clue) : null;
      return clue ? { ...s, clue, phase: "guess" } : null;
    }
    if (s.phase === "guess") {
      const v = seat !== g ? cleanGuess(m.guess) : null;
      if (v === null || s.guesses[seat] !== null) return null;
      const guesses = s.guesses.slice();
      guesses[seat] = v;
      const all = guesses.every((x, k) => k === g || x !== null);
      if (!all) return { ...s, guesses };
      const t = s.deals[s.i].target;
      const got = guesses.filter((x, k) => k !== g && x !== null).map((x) => pointsFor(t, x as number));
      const p = Math.round(got.reduce((a, b) => a + b, 0) / Math.max(1, got.length));
      return { ...s, guesses, phase: "reveal", pts: [...s.pts, p] };
    }
    if (m.next !== true || s.ready[seat]) return null;
    const ready = s.ready.slice();
    ready[seat] = true;
    if (!ready.every(Boolean)) return { ...s, ready };
    const last = s.i + 1 >= s.deals.length;
    if (last) return { ...s, ready, done: true };
    return { ...s, i: s.i + 1, phase: "clue", clue: null, guesses: new Array(s.n).fill(null), ready: new Array(s.n).fill(false) };
  },
  result: (s) => (s.done ? { winner: "draw" } : null),
  view(s, seat) {
    const g = giverOf(s.i, s.n);
    const open = s.phase === "reveal" || s.done;
    return {
      n: s.n,
      cards: s.deals.map((d) => d.card),
      len: s.deals.length,
      i: s.i,
      phase: s.phase,
      giver: g,
      clue: s.clue,
      target: open || seat === g ? s.deals[s.i].target : null,
      mine: s.guesses[seat],
      guesses: open ? s.guesses : s.guesses.map((v, k) => (k === seat ? v : v === null ? null : -1)),
      ready: s.ready[seat],
      pts: s.pts,
      done: s.done,
    };
  },
  /** Hops: as clue-giver he gives a number (he's no poet); as a guesser he reads minds, roughly. */
  bot(s, seat, rand) {
    if (s.done) return null;
    const g = giverOf(s.i, s.n);
    const t = s.deals[s.i].target;
    if (s.phase === "clue") return seat === g ? { clue: `Hops: ~${Math.round(t / 5) * 5}` } : null;
    if (s.phase === "guess") return seat !== g && s.guesses[seat] === null ? { guess: Math.max(0, Math.min(100, t + Math.round((rand() - 0.5) * 24))) } : null;
    return s.ready[seat] ? null : { next: true };
  },
  onTimeout(s, seat, ctx) {
    const m = minddial.bot?.(s, seat, ctx.rand);
    return m ? minddial.move(s, seat, m, ctx.rand, ctx) : null;
  },
};
