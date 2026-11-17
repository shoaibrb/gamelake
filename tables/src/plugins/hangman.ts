import {
  cleanClue,
  isSolved,
  letterOrder,
  letters,
  missesOf,
  normalizeKey,
  PARTY,
  pattern,
  RACE_LEVEL,
  randomPick,
  suggest,
  typedWord,
  type Level,
  guessKey,
} from "../../../src/games/hangman/engine";
import { themeCategories } from "../../../src/games/hangman/words";
import type { Locale } from "../../../src/lib/i18n";
import type { Rand, TableCtx, TurnPlugin } from "./types";

/**
 * Hangman at an online table, for 2 to 6 people.
 *
 * At a private table ("Play a friend", option words = "host") one person sets the word: they type it
 * (letters of the table's language, 2 to 14 of them) and an optional clue, or let the game pick one.
 * The role starts with the host and moves to the next person round the table every round; the host or
 * the setter can hand it to someone else while the word is being chosen. Hops never sets a word: when
 * the setter leaves or runs out of time, the role moves on, and with nobody left to set one, the game
 * picks it. At quick-match tables (words = "table") the game picks every word, so strangers never type
 * anything to each other, and everyone guesses.
 *
 * Everyone else takes turns guessing letters on one shared drawing. The word stays on the server: a
 * guesser's view has only the letters found so far, until the round ends. Points: see PARTY.
 */
type Phase = "set" | "guess" | "end";
type S = {
  n: number;
  locale: Locale;
  words: "host" | "table";
  phase: Phase;
  /** The seat setting the word (it sits out the guessing), or null when the game picked it for everyone. */
  setter: number | null;
  /** When the setter's time to choose started (ms). */
  since: number;
  /** "" while it's being chosen. */
  word: string;
  /** The clue the setter typed, or the category of a picked word. */
  cat: string | null;
  /** Category of a picked word, for Hops' guesses. */
  catId: string | null;
  /** Letters tried, oldest first, and who tried each. */
  g: string[];
  by: number[];
  /** The guesser to play. */
  turn: number;
  /** This round's points per seat. */
  pts: number[];
  last: { seat: number; l: string; hit: number; auto?: boolean } | null;
  /** Who found the last letter, once the word is found. */
  solver: number | null;
  /** Words the game picked lately at this table, so they don't come back soon. */
  used: string[];
};
type M = { word?: unknown; clue?: unknown; random?: unknown; pass?: unknown; letter?: unknown };

const LEVELS: Level[] = ["easy", "medium", "hard"];
const dicts = new Map<Locale, { words: string[]; order: string[] }>();
/** Every word the game knows in a language, and its letters by how many words have them. */
function dictOf(locale: Locale) {
  let d = dicts.get(locale);
  if (!d) {
    const words = [...new Set(LEVELS.flatMap((lv) => themeCategories(locale, lv).flatMap((c) => c.words)))];
    d = { words, order: letterOrder(words, locale) };
    dicts.set(locale, d);
  }
  return d;
}

/** The next seat after `from` (round the table, `from` itself last) that passes `ok`, or null. */
function nextSeat(n: number, from: number, ok: (i: number) => boolean, self = true): number | null {
  for (let k = 1; k <= n; k++) {
    const i = (((from + k) % n) + n) % n;
    if (i === from && !self) break;
    if (ok(i)) return i;
  }
  return null;
}
const nextGuesser = (s: S, from: number) => nextSeat(s.n, from, (i) => i !== s.setter) ?? from;

/** The game picks the word (quick match, "pick one for me", or nobody left to set one). */
function picked(s: S, rand: Rand, setter: number | null): S {
  const p = randomPick(themeCategories(s.locale, RACE_LEVEL), rand, s.used);
  const st: S = { ...s, setter, word: p.word, cat: p.cat, catId: p.catId, used: [p.word, ...s.used].slice(0, 40), phase: "guess" };
  return { ...st, turn: nextGuesser(st, setter ?? s.turn - 1) };
}

/** A typed word: the guessing starts with the seat after the setter. */
function typed(s: S, word: string, clue: string): S {
  return { ...s, word, cat: clue || null, catId: null, phase: "guess", turn: nextGuesser(s, s.setter ?? 0) };
}

/** The setter role moves on from `from` to the next person (never Hops); with nobody, the game picks. */
function passOn(s: S, from: number, ctx: TableCtx, rand: Rand): S {
  const to = nextSeat(s.n, from, (i) => i !== from && !ctx.bots[i], false);
  return to === null ? picked(s, rand, null) : { ...s, setter: to, since: Date.now() };
}

/** `seat` tries `ch`. `scored`: false when Hops guessed for someone who ran out of time. */
function tryLetter(s: S, seat: number, ch: string, scored: boolean): S {
  const hit = letters(s.word).filter((x) => x === ch).length;
  const g = [...s.g, ch];
  const pts = s.pts.slice();
  if (scored) pts[seat] += hit;
  const st: S = { ...s, g, by: [...s.by, seat], pts, last: { seat, l: ch, hit, ...(scored ? {} : { auto: true }) } };
  if (isSolved(s.word, g)) {
    if (scored) pts[seat] += PARTY.bonus;
    return { ...st, phase: "end", solver: seat };
  }
  if (missesOf(s.word, g) >= PARTY.misses) {
    if (s.setter !== null) pts[s.setter] += PARTY.setterWin;
    return { ...st, phase: "end" };
  }
  return { ...st, turn: nextGuesser(st, seat) };
}

/** Hops' letter: mostly the one in the most words that still fit, sometimes just a common letter. */
function hopsLetter(s: S, rand: Rand): string {
  const d = dictOf(s.locale);
  const open = d.order.filter((ch) => !s.g.includes(ch));
  if (rand() < 0.35) return open[Math.floor(rand() * Math.min(6, open.length))];
  const cat = s.catId ? (themeCategories(s.locale, RACE_LEVEL).find((c) => c.id === s.catId)?.words ?? []) : [];
  return suggest(pattern(s.word, s.g), s.g, cat, d.words, d.order)?.letter ?? open[0];
}

export const hangman: TurnPlugin<S, M> = {
  kind: "turn",
  init(n, rand, round, ctx) {
    const prev = ctx?.prev ?? null;
    const base: S = {
      n,
      locale: ctx?.locale ?? "en",
      words: ctx?.options?.words === "host" ? "host" : "table",
      phase: "set",
      setter: null,
      since: Date.now(),
      word: "",
      cat: null,
      catId: null,
      g: [],
      by: [],
      turn: 0,
      pts: new Array(n).fill(0),
      last: null,
      solver: null,
      used: Array.isArray(prev?.used) ? prev.used.slice(0, 40) : [],
    };
    const bots = ctx?.bots ?? [];
    const person = (i: number) => !bots[i];
    if (base.words === "host") {
      // the host sets the first word; after that the role moves to the next person each round
      const after = prev && prev.words === "host" && prev.setter !== null ? prev.setter : null;
      const setter =
        after !== null ? nextSeat(n, after, person) : ctx && ctx.host >= 0 && person(ctx.host) ? ctx.host : nextSeat(n, -1, person);
      if (setter !== null) return { ...base, setter };
    }
    // the game picks; the first guess moves round the table from round to round
    return picked({ ...base, turn: (round - 1) % n }, rand, null);
  },
  turn: (s) => (s.phase === "set" ? s.setter : s.phase === "guess" ? s.turn : null),
  move(s, seat, m, rand, ctx) {
    if (!m || typeof m !== "object") return null;
    if (s.phase === "set") {
      if (seat !== s.setter) return null;
      if (m.random === true) return picked(s, rand, seat);
      if (m.pass === true) {
        // a person passes only to another person; Hops (a setter who left) always passes
        if (!ctx?.bots[seat] && nextSeat(s.n, seat, (i) => i !== seat && !ctx?.bots[i], false) === null) return null;
        return passOn(s, seat, ctx, rand);
      }
      if (typeof m.word !== "string") return null;
      const w = typedWord(m.word, s.locale);
      if (!w) return null;
      return typed(s, w, typeof m.clue === "string" ? cleanClue(m.clue) : "");
    }
    if (s.phase !== "guess" || seat !== s.turn || typeof m.letter !== "string" || m.letter.length > 4) return null;
    const ch = guessKey(normalizeKey(m.letter, s.locale));
    if (!ch || s.g.includes(ch)) return null;
    return tryLetter(s, seat, ch, true);
  },
  /** While the word is being chosen, the host or the setter can hand the job to another person: `{ setter: seat }`. */
  act(s, seat, d, ctx) {
    if (s.phase !== "set" || !d || typeof d !== "object") return null;
    const to = Math.floor(Number((d as { setter?: unknown }).setter));
    if (seat !== ctx.host && seat !== s.setter) return null;
    if (!(to >= 0 && to < s.n) || to === s.setter || ctx.bots[to]) return null;
    return { ...s, setter: to, since: Date.now() };
  },
  /** The setter ran out of time: the role moves on. A guesser did: Hops tries a letter for them, for no points. */
  onTimeout(s, seat, ctx) {
    if (s.phase === "set" && seat === s.setter) return passOn(s, seat, ctx, ctx.rand);
    if (s.phase === "guess" && seat === s.turn) return tryLetter(s, seat, hopsLetter(s, ctx.rand), false);
    return null;
  },
  result(s) {
    if (s.phase !== "end") return null;
    if (s.solver === null) return { winner: s.setter ?? "draw" };
    // the word was found: the guesser with the most points this round (the finder wins a tie)
    const guessers = s.pts.map((_, i) => i).filter((i) => i !== s.setter);
    const best = Math.max(...guessers.map((i) => s.pts[i]));
    const top = guessers.filter((i) => s.pts[i] === best);
    return { winner: top.includes(s.solver) ? s.solver : top.length === 1 ? top[0] : "draw" };
  },
  points: (s) => s.pts,
  deadline: (s) => (s.phase === "set" ? s.since + PARTY.setS * 1000 : null),
  view(s, seat) {
    const set = s.phase === "set";
    return {
      phase: s.phase,
      words: s.words,
      setter: s.setter,
      turn: s.phase === "guess" ? s.turn : null,
      len: set ? 0 : letters(s.word).length,
      p: set ? [] : pattern(s.word, s.g),
      g: s.g,
      by: s.by,
      m: set ? 0 : missesOf(s.word, s.g),
      max: PARTY.misses,
      cat: s.cat,
      pts: s.pts,
      last: s.last,
      solver: s.solver,
      // the word reaches a browser only once the round is over, or the setter's own
      ...(s.phase === "end" || (seat === s.setter && !set) ? { word: s.word } : {}),
    };
  },
  bot(s, seat, rand) {
    if (s.phase === "set" && seat === s.setter) return { pass: true };
    if (s.phase === "guess" && seat === s.turn) return { letter: hopsLetter(s, rand) };
    return null;
  },
};
