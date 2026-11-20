import type { Locale } from "../../../src/lib/i18n";
import { checkStep, closeness, Dict, normalize, type Puzzle, type WordData } from "../../../src/games/wordladder/engine";
import de from "../../../src/games/wordladder/words/de4.json";
import en from "../../../src/games/wordladder/words/en4.json";
import es from "../../../src/games/wordladder/words/es4.json";
import fr from "../../../src/games/wordladder/words/fr4.json";
import it from "../../../src/games/wordladder/words/it4.json";
import pl from "../../../src/games/wordladder/words/pl4.json";
import pt from "../../../src/games/wordladder/words/pt4.json";
import tr from "../../../src/games/wordladder/words/tr4.json";
import nl from "../../../src/games/wordladder/words/nl4.json";
import sv from "../../../src/games/wordladder/words/sv4.json";
import ja from "../../../src/games/wordladder/words/ja4.json";
import ko from "../../../src/games/wordladder/words/ko4.json";
import type { RacePlugin } from "./types";

/** Races use the Medium (4-letter) ladders and words. */
const DATA: Record<Locale, unknown> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
const dicts = new Map<Locale, Dict>();
const dictOf = (l: Locale) => {
  let d = dicts.get(l);
  if (!d) dicts.set(l, (d = new Dict(l, DATA[l] as WordData)));
  return d;
};

/** The words this seat has climbed so far (the start word not included). */
type Mine = string[];

/**
 * Both players get the same start and target word. Every step is checked here (one letter changed, a
 * real word); the first to reach the target wins. A seat may take back its last step.
 */
export const wordladder: RacePlugin<Puzzle, Mine> = {
  kind: "race",
  setup(locale, rand) {
    const d = dictOf(locale);
    const p = d.puzzle(Math.floor(rand() * d.data.puzzles.length));
    return { secret: p, pub: p };
  },
  seat: () => [],
  act(sec, mine, d, locale) {
    const ladder = mine ?? [];
    const prev = ladder[ladder.length - 1] ?? sec.start;
    if (prev === sec.target) return null;
    const m = d as { word?: unknown; undo?: unknown } | null;
    const pct = (l: string[]) => Math.min(99, closeness(l[l.length - 1] ?? sec.start, sec.target));
    if (m?.undo === true) {
      if (!ladder.length) return null;
      const next = ladder.slice(0, -1);
      return { mine: next, reply: { undo: true }, pct: pct(next) };
    }
    if (typeof m?.word !== "string" || m.word.length > 24) return null;
    const word = normalize(m.word, locale);
    if (!word) return { reply: { bad: "word", word: m.word.slice(0, 8) } };
    const why = checkStep(prev, word, dictOf(locale));
    if (why) return { reply: { bad: why, word } };
    const next = [...ladder, word];
    if (word === sec.target) return { mine: next, reply: { ok: word }, done: true, pct: 100 };
    return { mine: next, reply: { ok: word }, pct: pct(next) };
  },
  view: (_sec, mine) => mine,
  reveal: (sec) => ({ par: sec.par }),
};
