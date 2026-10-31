import { mulberry32 } from "../../../src/games/minesweeper/engine";
import { generate, matchWord, type Placement } from "../../../src/games/wordsearch/engine";
import type { RacePlugin } from "./types";

type Sec = { size: number; words: Placement[] };
/** Indices of the words this seat has found. */
type Mine = number[];

/**
 * Both players get the same grid and word list (the game shows both anyway). Where each word sits
 * stays here: a find is a line of cells, checked against the placements.
 */
export const wordsearch: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    const p = generate(locale, "medium", mulberry32(Math.floor(rand() * 2 ** 32)));
    return {
      secret: { size: p.size, words: p.words },
      pub: { size: p.size, letters: p.letters, words: p.words.map((w) => w.word), theme: p.theme },
    };
  },
  seat: () => [],
  act(sec, mine, d) {
    const cells = (d as { cells?: unknown } | null)?.cells;
    const n = sec.size * sec.size;
    if (!Array.isArray(cells) || cells.length < 2 || cells.length > sec.size) return null;
    if (!cells.every((c) => Number.isInteger(c) && c >= 0 && c < n)) return null;
    const have = mine ?? [];
    const found = sec.words.map((_, k) => have.includes(k));
    const k = matchWord({ size: sec.size, letters: [], words: sec.words, theme: { id: "", name: "" } }, found, cells as number[]);
    if (k < 0) return { reply: { miss: true } };
    const next = [...have, k];
    return {
      mine: next,
      reply: { found: k, cells: sec.words[k].cells },
      pct: Math.round((next.length / sec.words.length) * 100),
      ...(next.length === sec.words.length ? { done: true } : {}),
    };
  },
  /** The seat's own finds, with where they are (only words it has already found). */
  view: (sec, mine) => mine.map((k) => ({ k, cells: sec.words[k].cells })),
};
