import type { Locale } from "../../../src/lib/i18n";
import { RACE_DIFF, build, correctCount, parseBank, type Grid } from "../../../src/games/arrowwords/engine";
import en from "../../../src/games/arrowwords/bank/en";
import fr from "../../../src/games/arrowwords/bank/fr";
import de from "../../../src/games/arrowwords/bank/de";
import tr from "../../../src/games/arrowwords/bank/tr";
import nl from "../../../src/games/arrowwords/bank/nl";
import es from "../../../src/games/arrowwords/bank/es";
import pt from "../../../src/games/arrowwords/bank/pt";
import xen from "../../../src/games/crossword/bank/en";
import xes from "../../../src/games/crossword/bank/es";
import xpt from "../../../src/games/crossword/bank/pt";
import xtr from "../../../src/games/crossword/bank/tr";
import xfr from "../../../src/games/crossword/bank/fr";
import xde from "../../../src/games/crossword/bank/de";
import xit from "../../../src/games/crossword/bank/it";
import xpl from "../../../src/games/crossword/bank/pl";
import xnl from "../../../src/games/crossword/bank/nl";
import xsv from "../../../src/games/crossword/bank/sv";
import xja from "../../../src/games/crossword/bank/ja";
import xko from "../../../src/games/crossword/bank/ko";
import type { RacePlugin } from "./types";

/** The same words the page loads (pool.ts): the game's own bank first, then the crossword's. */
const TEXT: Record<Locale, string> = {
  en: `${en}\n${xen}`,
  es: `${es}\n${xes}`,
  pt: `${pt}\n${xpt}`,
  tr: `${tr}\n${xtr}`,
  fr: `${fr}\n${xfr}`,
  de: `${de}\n${xde}`,
  it: xit,
  pl: xpl,
  nl: `${nl}\n${xnl}`,
  sv: xsv,
  ja: xja,
  ko: xko,
};
const pools = new Map<string, ReturnType<typeof parseBank>>();
const grids = new Map<string, Grid>();
function gridOf(locale: string, seed: number): Grid {
  const key = `${locale}:${seed}`;
  let g = grids.get(key);
  if (!g) {
    if (grids.size > 200) grids.clear();
    const l = (locale in TEXT ? locale : "en") as Locale;
    let p = pools.get(l);
    if (!p) pools.set(l, (p = parseBank(TEXT[l])));
    g = build(p, RACE_DIFF, seed);
    grids.set(key, g);
  }
  return g;
}

/** Nobody fills a grid faster than this per letter (typing and thinking), so a quicker "done" is refused. */
const MIN_MS_PER_LETTER = 250;

type Mine = { f: string[]; ok: number };

/**
 * Arrow Words Challenge: both players get the same Easy grid (built from the table's seed in the table's language). The
 * browser sends its whole grid of letters after each change; the table counts the right ones, and the first to fill every
 * square correctly wins. Sending the whole grid every time means a lost report never breaks the next.
 */
export const arrowwords: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ f: [], ok: 0 }),
  act(sec, _mine, d, locale, ms) {
    const f = (d as { f?: unknown } | null)?.f;
    const g = gridOf(locale, sec.seed);
    if (!Array.isArray(f) || f.length !== g.cells.length) return null;
    const clean = f.map((x) => (typeof x === "string" ? x.slice(0, 4) : ""));
    const [ok, n] = correctCount(g, clean);
    if (n === 0) return null;
    // a finish quicker than the floor counts as 99% for now; the page sends the grid again every second
    const done = ok === n && ms >= n * MIN_MS_PER_LETTER;
    return { mine: { f: clean, ok }, pct: done ? 100 : Math.min(99, (ok / n) * 100), ...(done ? { done: true } : {}) };
  },
  /** Enough to put the letters back after a reconnect. */
  view: (_sec, mine) => ({ f: mine.f }),
};
