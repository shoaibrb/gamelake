import { cleanTale, hopsTale, scoreTale, type Tale } from "../../../src/games/twotruths/engine";
import { checkChat } from "../../../server/chatFilter";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * Two Truths and a Lie online (2–8, invite only). Each lap everyone writes their three statements at the same
 * time on their own phone and marks the lie; then the tales come up one by one (seat order): everyone else picks
 * the lie, the reveal shows who caught it, and all tap Next. The lie stays on the server until the reveal (only
 * its teller sees it). Option `tells` = laps (1–3), `pack` = the idea pack (only the pages use it).
 */
type Turn = { teller: number; lie: number; guesses: (number | null)[] };
type S = {
  n: number;
  laps: number;
  lap: number;
  phase: "write" | "guess" | "reveal";
  tales: (Tale | null)[];
  t: number;
  guesses: (number | null)[];
  ready: boolean[];
  score: number[];
  turns: Turn[];
  done: boolean;
  /** Per seat: the statement (0–2) the chat filter stopped in their last tale, so they rewrite it. */
  stop?: (number | null)[];
};
type Move = { tale?: unknown; guess?: unknown; next?: unknown };

const fresh = (n: number) => ({ guesses: new Array(n).fill(null) as (number | null)[], ready: new Array(n).fill(false) as boolean[] });

export const twotruths: TurnPlugin<S, Move> = {
  kind: "turn",
  init(seats, _rand: Rand, _round, ctx) {
    const asked = Number((ctx as TableCtx | undefined)?.options?.tells);
    const laps = asked === 1 || asked === 3 ? asked : 2;
    return { n: seats, laps, lap: 0, phase: "write", tales: new Array(seats).fill(null), t: 0, ...fresh(seats), score: new Array(seats).fill(0), turns: [], done: false };
  },
  turn: () => null,
  pending(s) {
    if (s.done) return [];
    if (s.phase === "write") return s.tales.map((v, k) => (v ? -1 : k)).filter((k) => k >= 0);
    if (s.phase === "guess") return s.guesses.map((v, k) => (k !== s.t && v === null ? k : -1)).filter((k) => k >= 0);
    return s.ready.map((r, k) => (r ? -1 : k)).filter((k) => k >= 0);
  },
  move(s, seat, m, _rand, ctx) {
    if (s.done || seat < 0 || seat >= s.n || !m || typeof m !== "object") return null;
    if (s.phase === "write") {
      const tale = s.tales[seat] ? null : cleanTale(m.tale);
      if (!tale) return null;
      // everyone at the table reads these lines, so they pass the same filter as table chat
      const bad = tale.lines.findIndex((l) => typeof l === "string" && !checkChat(l, (ctx as TableCtx | undefined)?.locale ?? "en").ok);
      if (bad >= 0) {
        const stop = s.stop?.slice() ?? new Array(s.n).fill(null);
        stop[seat] = bad;
        return { ...s, stop };
      }
      const stop = s.stop?.[seat] != null ? s.stop.map((v, k) => (k === seat ? null : v)) : s.stop;
      const tales = s.tales.slice();
      tales[seat] = tale;
      if (!tales.every(Boolean)) return { ...s, tales, stop };
      return { ...s, tales, stop: undefined, phase: "guess", t: 0, ...fresh(s.n) };
    }
    if (s.phase === "guess") {
      const g = m.guess;
      if (seat === s.t || s.guesses[seat] !== null || (g !== 0 && g !== 1 && g !== 2)) return null;
      const guesses = s.guesses.slice();
      guesses[seat] = g;
      if (!guesses.every((v, k) => k === s.t || v !== null)) return { ...s, guesses };
      const lie = (s.tales[s.t] as Tale).lie;
      const gain = scoreTale(lie, s.t, guesses);
      return { ...s, guesses, phase: "reveal", score: s.score.map((v, k) => v + gain[k]), turns: [...s.turns, { teller: s.t, lie, guesses }] };
    }
    if (m.next !== true || s.ready[seat]) return null;
    const ready = s.ready.slice();
    ready[seat] = true;
    if (!ready.every(Boolean)) return { ...s, ready };
    if (s.t + 1 < s.n) return { ...s, phase: "guess", t: s.t + 1, ...fresh(s.n) };
    if (s.lap + 1 < s.laps) return { ...s, lap: s.lap + 1, phase: "write", tales: new Array(s.n).fill(null), t: 0, ...fresh(s.n) };
    return { ...s, ready, done: true };
  },
  result(s) {
    if (!s.done) return null;
    const best = Math.max(...s.score);
    const top = s.score.map((v, k) => (v === best ? k : -1)).filter((k) => k >= 0);
    return top.length === 1 ? { winner: top[0] } : { winner: "draw" };
  },
  view(s, seat) {
    const tale = s.phase === "write" ? null : s.tales[s.t];
    const open = s.phase === "reveal" || s.done;
    return {
      n: s.n,
      laps: s.laps,
      lap: s.lap,
      phase: s.phase,
      t: s.t,
      wrote: s.tales.map(Boolean),
      mine: s.tales[seat],
      stop: s.phase === "write" ? (s.stop?.[seat] ?? null) : null,
      lines: tale ? tale.lines : null,
      lie: tale && (open || seat === s.t) ? tale.lie : null,
      myGuess: s.guesses[seat],
      guesses: open ? s.guesses : s.guesses.map((v, k) => (k === seat ? v : v === null ? null : -1)),
      ready: s.ready[seat],
      score: s.score,
      turns: s.turns,
      done: s.done,
    };
  },
  /** Hops writes three of his own lines and guesses at random. */
  bot(s, seat, rand) {
    if (s.done) return null;
    if (s.phase === "write") return s.tales[seat] ? null : { tale: hopsTale(rand) };
    if (s.phase === "guess") return seat !== s.t && s.guesses[seat] === null ? { guess: Math.floor(rand() * 3) } : null;
    return s.ready[seat] ? null : { next: true };
  },
  onTimeout(s, seat, ctx) {
    const m = twotruths.bot?.(s, seat, ctx.rand);
    return m ? twotruths.move(s, seat, m, ctx.rand, ctx) : null;
  },
};
