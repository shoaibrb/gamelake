import { mulberry32 } from "../../../src/games/minesweeper/engine";
import { dictionary, generate, isAnswer } from "../../../src/games/scramble/engine";
import type { RacePlugin } from "./types";

type Sec = { words: string[] };
/** The words this seat has unscrambled: which one, and how they spelled it (another real word with the same letters counts). */
type Mine = { k: number; word: string }[];

/**
 * Both players get the same theme and the same scrambled letters. The words stay on the server; a
 * player sends a word they spelled and the table says whether it's right.
 */
export const scramble: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    const p = generate(locale, "medium", mulberry32(Math.floor(rand() * 2 ** 32)));
    return { secret: { words: p.words }, pub: { theme: p.theme, scrambles: p.scrambles } };
  },
  seat: () => [],
  act(sec, mine, d, locale) {
    const m = d as { k?: unknown; word?: unknown } | null;
    const k = m?.k;
    const word = m?.word;
    if (typeof k !== "number" || !Number.isInteger(k) || k < 0 || k >= sec.words.length) return null;
    if (typeof word !== "string" || word.length > 24) return null;
    const have = mine ?? [];
    if (have.some((f) => f.k === k)) return null;
    if (!isAnswer(sec.words[k], Array.from(word), dictionary(locale))) return { reply: { miss: k } };
    const next = [...have, { k, word }];
    return {
      mine: next,
      reply: { ok: k, word },
      pct: Math.round((next.length / sec.words.length) * 100),
      ...(next.length === sec.words.length ? { done: true } : {}),
    };
  },
  view: (_sec, mine) => mine,
  reveal: (sec) => ({ words: sec.words }),
};
