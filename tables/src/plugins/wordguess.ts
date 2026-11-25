import type { Locale } from "../../../src/lib/i18n";
import { isWin, LEN, letters, normalizeWord, ROWS, score, type Row } from "../../../src/games/wordguess/engine";
import deA from "../../../src/games/wordguess/words/de.answers.json";
import deV from "../../../src/games/wordguess/words/de.valid.json";
import enA from "../../../src/games/wordguess/words/en.answers.json";
import enV from "../../../src/games/wordguess/words/en.valid.json";
import esA from "../../../src/games/wordguess/words/es.answers.json";
import esV from "../../../src/games/wordguess/words/es.valid.json";
import frA from "../../../src/games/wordguess/words/fr.answers.json";
import frV from "../../../src/games/wordguess/words/fr.valid.json";
import itA from "../../../src/games/wordguess/words/it.answers.json";
import itV from "../../../src/games/wordguess/words/it.valid.json";
import plA from "../../../src/games/wordguess/words/pl.answers.json";
import plV from "../../../src/games/wordguess/words/pl.valid.json";
import ptA from "../../../src/games/wordguess/words/pt.answers.json";
import ptV from "../../../src/games/wordguess/words/pt.valid.json";
import trA from "../../../src/games/wordguess/words/tr.answers.json";
import trV from "../../../src/games/wordguess/words/tr.valid.json";
import nlA from "../../../src/games/wordguess/words/nl.answers.json";
import nlV from "../../../src/games/wordguess/words/nl.valid.json";
import svA from "../../../src/games/wordguess/words/sv.answers.json";
import svV from "../../../src/games/wordguess/words/sv.valid.json";
import jaA from "../../../src/games/wordguess/words/ja.answers.json";
import jaV from "../../../src/games/wordguess/words/ja.valid.json";
import koA from "../../../src/games/wordguess/words/ko.answers.json";
import koV from "../../../src/games/wordguess/words/ko.valid.json";
import type { RacePlugin } from "./types";

/** The game's own lists: answers (most common first) and every word it accepts as a guess. */
export const ANSWERS: Record<Locale, string[]> = { en: enA, es: esA, pt: ptA, tr: trA, fr: frA, de: deA, it: itA, pl: plA, nl: nlA, sv: svA, ja: jaA, ko: koA };
const VALID: Record<Locale, string[]> = { en: enV, es: esV, pt: ptV, tr: trV, fr: frV, de: deV, it: itV, pl: plV, nl: nlV, sv: svV, ja: jaV, ko: koV };
const validSets = new Map<Locale, Set<string>>();
export const validSet = (l: Locale) => {
  let v = validSets.get(l);
  if (!v) validSets.set(l, (v = new Set([...VALID[l], ...ANSWERS[l]])));
  return v;
};

/** The guesses a seat has made, oldest first. Their colours are worked out again from the answer. */
type Mine = string[];
type Sec = { answer: string };

const rowsOf = (sec: Sec, mine: Mine): Row[] => mine.map((w) => ({ word: w, marks: score(w, sec.answer) }));
/** Progress: the most letters in the right spot in any one row so far. */
const pctOf = (rows: Row[]) =>
  Math.max(0, ...rows.map((r) => r.marks.filter((m) => m === "correct").length)) * (100 / LEN);

/**
 * Both players chase the same hidden word, which never leaves the server until the round is over.
 * Every guess is checked here against the game's word list and coloured here.
 */
export const wordguess: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    // the more common half of the list, like a Medium game: fair for a race
    const list = ANSWERS[locale];
    const pool = list.slice(0, Math.max(150, Math.floor(list.length / 2)));
    return { secret: { answer: pool[Math.floor(rand() * pool.length)] }, pub: { len: LEN, rows: ROWS } };
  },
  seat: () => [],
  act(sec, mine, d, locale) {
    const rows = mine ?? [];
    if (rows.length >= ROWS) return null;
    const raw = (d as { guess?: unknown } | null)?.guess;
    if (typeof raw !== "string" || raw.length > 40) return null;
    const word = normalizeWord(raw, locale);
    if (!word || letters(word).length !== LEN) return { reply: { bad: "short" } };
    if (!validSet(locale).has(word)) return { reply: { bad: "list", word } };
    const next = [...rows, word];
    const marks = score(word, sec.answer);
    if (isWin(marks)) return { mine: next, reply: { row: { word, marks } }, done: true, pct: 100 };
    return {
      mine: next,
      reply: { row: { word, marks } },
      pct: Math.min(99, pctOf(rowsOf(sec, next))),
      ...(next.length >= ROWS ? { out: true } : {}),
    };
  },
  view: (sec, mine) => rowsOf(sec, mine),
  reveal: (sec) => ({ answer: sec.answer }),
};
