import { optionCount, pickMatch, pickRounds, type Round } from "../../../src/games/couples/engine";
import { SERVER_DECKS } from "../../../src/games/couples/serverDecks";
import type { CoupleId } from "../../../src/games/couples/decks";
import type { DeckMeta, Item } from "../../../src/games/couples/types";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * The couples question games at an online table (two people, invited by link). Two kinds:
 *  - guess: every round both answer, then both guess the other's answer, then both see the reveal and
 *    tap Next. Nothing is scored against anyone. An answer or guess stays on the server until the reveal.
 *  - talk: one card at a time, either of you moves on.
 */
type Choice = number | null;
type GuessState = {
  rounds: Round[];
  i: number;
  phase: "pick" | "guess" | "reveal";
  picks: Choice[][];
  guesses: Choice[][];
  ready: boolean[];
  done: boolean;
  pack: string;
  /** Cards this table has had lately, so a rematch gets new ones. */
  used: number[];
};
type GuessMove = { pick?: unknown; guess?: unknown; next?: unknown };
type Ctx = TableCtx & { prev: { used?: number[] } | null };

const blank = (n: number): Choice[] => new Array(n).fill(null);

/** The pack and number of rounds a table asked for, checked against the deck. */
function setup(meta: DeckMeta, items: Item[], ctx: Ctx) {
  const raw = ctx?.options?.pack;
  const pack = raw && (raw === "mix" || meta.packs.some((p) => p.id === raw)) ? raw : "mix";
  const asked = Number(ctx?.options?.rounds);
  const n = meta.rounds.includes(asked) ? asked : meta.rounds[0];
  const used = Array.isArray(ctx?.prev?.used) ? (ctx.prev!.used as number[]) : [];
  return { pack, n, used };
  void items;
}

function guessPlugin(meta: DeckMeta, items: Item[]): TurnPlugin<GuessState, GuessMove> {
  const plugin: TurnPlugin<GuessState, GuessMove> = {
    kind: "turn",
    init(_seats, rand: Rand, _round, ctx) {
      const { pack, n, used } = setup(meta, items, ctx as Ctx);
      const rounds = pickRounds(items, !!meta.fixed, pack, n, rand, used);
      const len = rounds.length;
      return {
        rounds,
        i: 0,
        phase: "pick",
        picks: [blank(len), blank(len)],
        guesses: [blank(len), blank(len)],
        ready: [false, false],
        done: false,
        pack,
        used: [...rounds.map((r) => r.id).reverse(), ...used].slice(0, 120),
      };
    },
    turn: () => null,
    pending(s) {
      if (s.done) return [];
      if (s.phase === "reveal") return [0, 1].filter((p) => !s.ready[p]);
      const mine = s.phase === "pick" ? s.picks : s.guesses;
      return [0, 1].filter((p) => mine[p][s.i] === null);
    },
    move(s, seat, m) {
      if (s.done || (seat !== 0 && seat !== 1) || !m || typeof m !== "object") return null;
      const opts = optionCount(meta, items[s.rounds[s.i].id]);
      const side = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < opts ? v : null);
      if (s.phase === "pick") {
        const v = side(m.pick);
        if (v === null || s.picks[seat][s.i] !== null) return null;
        const picks = s.picks.map((a) => a.slice());
        picks[seat][s.i] = v;
        return { ...s, picks, phase: picks.every((a) => a[s.i] !== null) ? "guess" : "pick" };
      }
      if (s.phase === "guess") {
        const v = side(m.guess);
        if (v === null || s.guesses[seat][s.i] !== null) return null;
        const guesses = s.guesses.map((a) => a.slice());
        guesses[seat][s.i] = v;
        return { ...s, guesses, phase: guesses.every((a) => a[s.i] !== null) ? "reveal" : "guess" };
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
        theirs: s.picks[other].map((v, j) => (shown(j) ? v : null)),
        theirGuess: s.guesses[other].map((v, j) => (shown(j) ? v : null)),
        theyPicked: s.picks[other][s.i] !== null,
        theyGuessed: s.guesses[other][s.i] !== null,
        theyReady: s.ready[other],
        ready: s.ready[seat],
        done: s.done,
      };
    },
    bot(s, _seat, rand) {
      if (s.done) return null;
      if (s.phase === "reveal") return { next: true };
      const k = Math.floor(rand() * optionCount(meta, items[s.rounds[s.i].id]));
      return s.phase === "pick" ? { pick: k } : { guess: k };
    },
    /** Nobody loses on time: Hops answers for whoever ran out. */
    onTimeout(s, seat, ctx) {
      const m = plugin.bot?.(s, seat, ctx.rand);
      return m ? plugin.move(s, seat, m, ctx.rand, ctx) : null;
    },
  };
  return plugin;
}

type TalkState = { rounds: Round[]; i: number; done: boolean; pack: string; used: number[] };
type TalkMove = { next?: unknown };

function talkPlugin(meta: DeckMeta, items: Item[]): TurnPlugin<TalkState, TalkMove> {
  const plugin: TurnPlugin<TalkState, TalkMove> = {
    kind: "turn",
    init(_seats, rand: Rand, _round, ctx) {
      const { pack, n, used } = setup(meta, items, ctx as Ctx);
      const rounds = pickRounds(items, !!meta.fixed, pack, meta.fixed ? 999 : n, rand, used);
      return { rounds, i: 0, done: false, pack, used: [...rounds.map((r) => r.id).reverse(), ...used].slice(0, 120) };
    },
    turn: () => null,
    pending: (s) => (s.done ? [] : [0, 1]),
    move(s, seat, m) {
      if (s.done || (seat !== 0 && seat !== 1) || !m || m.next !== true) return null;
      const last = s.i + 1 >= s.rounds.length;
      return { ...s, i: last ? s.i : s.i + 1, done: last };
    },
    result: (s) => (s.done ? { winner: "draw" } : null),
    view: (s) => ({ rounds: s.rounds, i: s.i, pack: s.pack, done: s.done }),
    /** Hops doesn't read cards: if your partner leaves, the talk ends. */
    bot: () => null,
    /** Nobody loses on time: if you're both quiet, the card just stays. */
    onTimeout: (s) => s,
  };
  return plugin;
}

/**
 * match decks (Compatibility Test): both answer, then both answers show and both tap Next. No guessing.
 * An answer stays on the server until the other has answered too.
 */
type MatchState = { rounds: Round[]; i: number; phase: "pick" | "reveal"; picks: Choice[][]; ready: boolean[]; done: boolean; pack: string; used: number[] };
type MatchMove = { pick?: unknown; next?: unknown };

function matchPlugin(meta: DeckMeta, items: Item[]): TurnPlugin<MatchState, MatchMove> {
  const plugin: TurnPlugin<MatchState, MatchMove> = {
    kind: "turn",
    init(_seats, rand: Rand, _round, ctx) {
      const { pack, n, used } = setup(meta, items, ctx as Ctx);
      const rounds = pickMatch(items, meta.packs.map((p) => p.id), pack, n, rand, used);
      return {
        rounds,
        i: 0,
        phase: "pick",
        picks: [blank(rounds.length), blank(rounds.length)],
        ready: [false, false],
        done: false,
        pack,
        used: [...rounds.map((r) => r.id).reverse(), ...used].slice(0, 120),
      };
    },
    turn: () => null,
    pending(s) {
      if (s.done) return [];
      if (s.phase === "reveal") return [0, 1].filter((p) => !s.ready[p]);
      return [0, 1].filter((p) => s.picks[p][s.i] === null);
    },
    move(s, seat, m) {
      if (s.done || (seat !== 0 && seat !== 1) || !m || typeof m !== "object") return null;
      if (s.phase === "pick") {
        const opts = optionCount(meta, items[s.rounds[s.i].id]);
        const v = typeof m.pick === "number" && Number.isInteger(m.pick) && m.pick >= 0 && m.pick < opts ? m.pick : null;
        if (v === null || s.picks[seat][s.i] !== null) return null;
        const picks = s.picks.map((a) => a.slice());
        picks[seat][s.i] = v;
        return { ...s, picks, phase: picks.every((a) => a[s.i] !== null) ? "reveal" : "pick" };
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
        theirs: s.picks[other].map((v, j) => (shown(j) ? v : null)),
        theyPicked: s.picks[other][s.i] !== null,
        theyReady: s.ready[other],
        ready: s.ready[seat],
        done: s.done,
      };
    },
    bot(s, _seat, rand) {
      if (s.done) return null;
      if (s.phase === "reveal") return { next: true };
      return { pick: Math.floor(rand() * optionCount(meta, items[s.rounds[s.i].id])) };
    },
    onTimeout(s, seat, ctx) {
      const m = plugin.bot?.(s, seat, ctx.rand);
      return m ? plugin.move(s, seat, m, ctx.rand, ctx) : null;
    },
  };
  return plugin;
}

/** One plugin per couples game, keyed by game id. */
export const couplePlugins = Object.fromEntries(
  SERVER_DECKS.map(({ meta, items }) => [
    meta.id,
    meta.kind === "guess" ? guessPlugin(meta, items) : meta.kind === "match" ? matchPlugin(meta, items) : talkPlugin(meta, items),
  ]),
) as unknown as Record<CoupleId, TurnPlugin<any, any>>;
