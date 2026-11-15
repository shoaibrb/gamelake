import { answerOrder, ALL_COUNT as ITEM_COUNT, pickQuestions, type PackChoice } from "../../../src/games/xmasquiz/packs";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * Christmas Quiz for 2–8 people. Everyone gets the same question (and the same order of answers) at
 * once; answers stay on the server until everyone has answered or the clock runs out, then everyone
 * sees the reveal and taps Next. A right answer scores 100, plus 50/30/20/10 for the first four right
 * answers in. The texts live in the browser (src/games/xmasquiz/q/<locale>.ts): the table only knows
 * item numbers, and the right answer is always option 0 of an item.
 */
type S = {
  qs: number[];
  orders: number[][];
  i: number;
  phase: "ask" | "reveal";
  /** answers[seat][question]: the item option picked (0 = right), -1 = none (time ran out), null = not yet */
  answers: (number | null)[][];
  /** order the seats' answers came in for the current question */
  inOrder: number[];
  score: number[];
  gained: number[][];
  ready: boolean[];
  done: boolean;
  pack: PackChoice;
  used: number[];
};
type M = { a?: unknown; next?: unknown };

const PACKS = new Set(["mix", "general", "movies", "songs", "riddles", "emoji", "newyear"]);
const BONUS = [50, 30, 20, 10];

function closeQuestion(s: S): S {
  const n = s.answers.length;
  const answers = s.answers.map((a) => a.slice());
  for (let p = 0; p < n; p++) if (answers[p][s.i] === null) answers[p][s.i] = -1;
  const gained = s.gained.map((g) => g.slice());
  const score = s.score.slice();
  let rank = 0;
  for (const p of s.inOrder) {
    if (answers[p][s.i] === 0) {
      const pts = 100 + (BONUS[rank] ?? 0);
      rank++;
      gained[p][s.i] = pts;
      score[p] += pts;
    }
  }
  return { ...s, answers, gained, score, phase: "reveal", ready: new Array(n).fill(false) };
}

export const xmasquiz: TurnPlugin<S, M> = {
  kind: "turn",
  init(seats, rand: Rand, _round, ctx: TableCtx & { prev: S | null }) {
    const raw = ctx?.options?.pack;
    const pack = (PACKS.has(raw) ? raw : "mix") as PackChoice;
    const count = ["10", "15", "20"].includes(ctx?.options?.rounds as string) ? Number(ctx.options.rounds) : 10;
    const used = Array.isArray(ctx?.prev?.used) ? ctx.prev.used : [];
    const qs = pickQuestions(pack, count, rand, used);
    return {
      qs,
      orders: qs.map(() => answerOrder(rand)),
      i: 0,
      phase: "ask",
      answers: Array.from({ length: seats }, () => qs.map(() => null)),
      inOrder: [],
      score: new Array(seats).fill(0),
      gained: Array.from({ length: seats }, () => qs.map(() => 0)),
      ready: new Array(seats).fill(false),
      done: false,
      pack,
      used: [...qs.slice().reverse(), ...used].slice(0, Math.max(0, ITEM_COUNT - 20)),
    };
  },
  turn: () => null,
  pending(s) {
    if (s.done) return [];
    const seats = s.answers.map((_, p) => p);
    if (s.phase === "reveal") return seats.filter((p) => !s.ready[p]);
    return seats.filter((p) => s.answers[p][s.i] === null);
  },
  move(s, seat, m) {
    if (s.done || seat < 0 || seat >= s.answers.length || !m || typeof m !== "object") return null;
    if (s.phase === "ask") {
      const a = m.a;
      if (typeof a !== "number" || !Number.isInteger(a) || a < 0 || a > 3 || s.answers[seat][s.i] !== null) return null;
      const answers = s.answers.map((x) => x.slice());
      answers[seat][s.i] = a;
      const next = { ...s, answers, inOrder: [...s.inOrder, seat] };
      return answers.every((x) => x[s.i] !== null) ? closeQuestion(next) : next;
    }
    if (m.next !== true || s.ready[seat]) return null;
    const ready = s.ready.slice();
    ready[seat] = true;
    if (!ready.every(Boolean)) return { ...s, ready };
    const last = s.i + 1 >= s.qs.length;
    if (last) return { ...s, ready, done: true };
    return { ...s, i: s.i + 1, phase: "ask", inOrder: [], ready: new Array(s.answers.length).fill(false) };
  },
  result(s) {
    if (!s.done) return null;
    const best = Math.max(...s.score);
    const top = s.score.map((v, p) => (v === best ? p : -1)).filter((p) => p >= 0);
    return { winner: top.length === 1 ? top[0] : "draw" };
  },
  points: (s) => s.score.slice(),
  view(s, seat) {
    const shown = (j: number) => j < s.i || s.done || (j === s.i && s.phase === "reveal");
    return {
      qs: s.qs,
      orders: s.orders,
      i: s.i,
      phase: s.phase,
      pack: s.pack,
      mine: s.answers[seat] ?? [],
      // the others' answers only once the question is revealed; until then just who has answered
      all: s.answers.map((a) => a.map((v, j) => (shown(j) ? v : null))),
      answered: s.answers.map((a) => a[s.i] !== null),
      score: s.score,
      gained: s.gained.map((g) => g.map((v, j) => (shown(j) ? v : 0))),
      ready: s.ready,
      done: s.done,
    };
  },
  bot(s, _seat, rand) {
    if (s.done) return null;
    if (s.phase === "reveal") return { next: true };
    // Hops knows about two thirds of his Christmas trivia
    return { a: rand() < 0.65 ? 0 : 1 + Math.floor(rand() * 3) };
  },
  /** Running out of time is no answer (no points), never a lost game. */
  onTimeout(s, seat) {
    if (s.done) return null;
    if (s.phase === "reveal") {
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.every(Boolean)) return { ...s, ready };
      const last = s.i + 1 >= s.qs.length;
      if (last) return { ...s, ready, done: true };
      return { ...s, i: s.i + 1, phase: "ask", inOrder: [], ready: new Array(s.answers.length).fill(false) };
    }
    if (s.answers[seat][s.i] !== null) return s;
    const answers = s.answers.map((x) => x.slice());
    answers[seat][s.i] = -1;
    const next = { ...s, answers };
    return answers.every((x) => x[s.i] !== null) ? closeQuestion(next) : next;
  },
};
