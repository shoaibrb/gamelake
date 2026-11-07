import { pickRounds, ROUNDS, type PackChoice, type Round } from "../../../src/games/thisorthat/engine";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * This or That for two people. Every round both pick a card (A or B of the question as written, never
 * flipped: the flip is only how the browser lays the cards out), then both guess the other's pick, then
 * both see the reveal and tap Next. Nothing is scored against anyone: the table just counts how often
 * you read each other right. A pick or guess stays on the server until the reveal.
 */
type Choice = 0 | 1 | null;
type S = {
  rounds: Round[];
  i: number;
  phase: "pick" | "guess" | "reveal";
  picks: Choice[][];
  guesses: Choice[][];
  ready: boolean[];
  done: boolean;
  pack: PackChoice;
  /** Questions this table has had lately, so a rematch gets new ones. */
  used: number[];
};
type M = { pick?: unknown; guess?: unknown; next?: unknown };

const PACKS = new Set(["everyday", "date", "travel", "food", "dreams", "mix"]);
const blank = (n: number): Choice[] => new Array(n).fill(null);

export const thisorthat: TurnPlugin<S, M> = {
  kind: "turn",
  init(seats, rand: Rand, _round, ctx: TableCtx & { prev: S | null }) {
    const raw = ctx?.options?.pack;
    const pack = (PACKS.has(raw) ? raw : "mix") as PackChoice;
    const n = ROUNDS.includes(ctx?.options?.rounds as "8" | "12") ? Number(ctx.options.rounds) : 8;
    const used = Array.isArray(ctx?.prev?.used) ? ctx.prev.used : [];
    const rounds = pickRounds(pack, n, rand, used);
    return {
      rounds,
      i: 0,
      phase: "pick",
      picks: [blank(n), blank(n)],
      guesses: [blank(n), blank(n)],
      ready: [false, false],
      done: false,
      pack,
      used: [...rounds.map((r) => r.id).reverse(), ...used].slice(0, 70),
    };
  },
  turn: () => null,
  pending(s) {
    if (s.done) return [];
    const mine = s.phase === "pick" ? s.picks : s.guesses;
    if (s.phase === "reveal") return [0, 1].filter((p) => !s.ready[p]);
    return [0, 1].filter((p) => mine[p][s.i] === null);
  },
  move(s, seat, m) {
    if (s.done || (seat !== 0 && seat !== 1) || !m || typeof m !== "object") return null;
    const side = (v: unknown): 0 | 1 | null => (v === 0 || v === 1 ? v : null);
    if (s.phase === "pick") {
      const v = side(m.pick);
      if (v === null || s.picks[seat][s.i] !== null) return null;
      const picks = s.picks.map((a) => a.slice());
      picks[seat][s.i] = v;
      const all = picks.every((a) => a[s.i] !== null);
      return { ...s, picks, phase: all ? "guess" : "pick" };
    }
    if (s.phase === "guess") {
      const v = side(m.guess);
      if (v === null || s.guesses[seat][s.i] !== null) return null;
      const guesses = s.guesses.map((a) => a.slice());
      guesses[seat][s.i] = v;
      const all = guesses.every((a) => a[s.i] !== null);
      return { ...s, guesses, phase: all ? "reveal" : "guess" };
    }
    if (m.next !== true || s.ready[seat]) return null;
    const ready = s.ready.slice();
    ready[seat] = true;
    if (!ready.every(Boolean)) return { ...s, ready };
    const last = s.i + 1 >= s.rounds.length;
    return { ...s, ready: [false, false], i: last ? s.i : s.i + 1, phase: last ? "reveal" : "pick", done: last };
  },
  result: (s) => (s.done ? { winner: "draw" } : null),
  view(s, seat) {
    const other = seat === 0 ? 1 : 0;
    const shown = (j: number) => j < s.i || s.done || (j === s.i && s.phase === "reveal");
    return {
      rounds: s.rounds,
      i: s.i,
      phase: s.phase,
      pack: s.pack,
      mine: s.picks[seat],
      myGuess: s.guesses[seat],
      // the other person's picks and guesses only once that round is revealed
      theirs: s.picks[other].map((v, j) => (shown(j) ? v : null)),
      theirGuess: s.guesses[other].map((v, j) => (shown(j) ? v : null)),
      theyPicked: s.picks[other][s.i] !== null,
      theyGuessed: s.guesses[other][s.i] !== null,
      theyReady: s.ready[other],
      ready: s.ready[seat],
      done: s.done,
    };
  },
  bot(s, seat, rand) {
    if (s.done) return null;
    if (s.phase === "reveal") return { next: true };
    return s.phase === "pick" ? { pick: rand() < 0.5 ? 0 : 1 } : { guess: rand() < 0.5 ? 0 : 1 };
  },
  /** Nobody loses on time: Hops answers for whoever ran out. */
  onTimeout(s, seat, ctx) {
    const m = thisorthat.bot?.(s, seat, ctx.rand);
    return m ? thisorthat.move(s, seat, m, ctx.rand, ctx) : null;
  },
};
