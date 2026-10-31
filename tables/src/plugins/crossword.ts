import { generate } from "../../../src/games/crossword/engine";
import { mulberry32 } from "../../../src/games/minesweeper/engine";
import type { RacePlugin } from "./types";

/** The grid goes out without its letters; a full grid is checked here. */
export const crossword: RacePlugin<{ solution: (string | null)[] }, null> = {
  kind: "race",
  setup(locale, rand) {
    const p = generate(locale, "medium", mulberry32(Math.floor(rand() * 2 ** 32)));
    return {
      secret: { solution: p.solution },
      pub: {
        rows: p.rows,
        cols: p.cols,
        open: p.solution.map((x) => x !== null),
        entries: p.entries.map(({ num, dir, row, col, clue, cells }) => ({ num, dir, row, col, clue, cells })),
        numbers: p.numbers,
      },
    };
  },
  act(sec, _mine, d, locale) {
    const msg = d as { pct?: number; letters?: unknown[] };
    if (Array.isArray(msg.letters)) {
      if (msg.letters.length !== sec.solution.length) return null;
      const up = (x: unknown) => String(x ?? "").trim().toLocaleUpperCase(locale);
      let wrong = 0;
      sec.solution.forEach((ch, i) => {
        if (ch !== null && up(msg.letters![i]) !== up(ch)) wrong++;
      });
      return wrong ? { reply: { wrong } } : { done: true, pct: 100 };
    }
    if (typeof msg.pct === "number") return { pct: Math.max(0, Math.min(99, Math.round(msg.pct))) };
    return null;
  },
};
