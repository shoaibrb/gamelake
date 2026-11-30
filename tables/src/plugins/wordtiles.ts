import de from "../../../src/games/wordtiles/dict/de.json";
import en from "../../../src/games/wordtiles/dict/en.json";
import es from "../../../src/games/wordtiles/dict/es.json";
import fr from "../../../src/games/wordtiles/dict/fr.json";
import it from "../../../src/games/wordtiles/dict/it.json";
import nl from "../../../src/games/wordtiles/dict/nl.json";
import pl from "../../../src/games/wordtiles/dict/pl.json";
import pt from "../../../src/games/wordtiles/dict/pt.json";
import sv from "../../../src/games/wordtiles/dict/sv.json";
import tr from "../../../src/games/wordtiles/dict/tr.json";
import { apply, newGame, resign, winners, type DictLocale, type Move, type State } from "../../../src/games/wordtiles/engine";
import { hopsMove, makeLexicon, type Lexicon } from "../../../src/games/wordtiles/movegen";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Word Tiles for 2–4 people. The table holds the bag and every rack: each seat sees only its own tiles (the others as
 * blanks, the bag as a count), and every word is checked with the game's dictionary in the table's language. Running out
 * of time passes the turn. Hops (Normal) fills empty seats.
 */
type Lists = { words: string[]; common: number };
const LISTS: Record<DictLocale, Lists> = { de, en, es, fr, it, nl, pl, pt, sv, tr } as Record<DictLocale, Lists>;
const lexes = new Map<DictLocale, Lexicon>();
function lexOf(l: DictLocale): Lexicon {
  let x = lexes.get(l);
  if (!x) {
    const d = LISTS[l] ?? LISTS.en;
    x = makeLexicon(d.words, d.common);
    lexes.set(l, x);
  }
  return x;
}

export type WtView = Omit<State, "bag" | "racks"> & { racks: string[][]; bagN: number };

const validMove = (m: unknown): m is Move => {
  if (!m || typeof m !== "object") return false;
  const k = (m as { kind?: unknown }).kind;
  if (k === "pass") return true;
  if (k === "swap") {
    const t = (m as { tiles?: unknown }).tiles;
    return Array.isArray(t) && t.length > 0 && t.length <= 7 && t.every((x) => typeof x === "string" && x.length <= 2);
  }
  if (k === "play") {
    const t = (m as { tiles?: unknown }).tiles;
    return (
      Array.isArray(t) &&
      t.length > 0 &&
      t.length <= 7 &&
      t.every((x) => x && typeof x === "object" && Number.isInteger((x as { i: unknown }).i) && typeof (x as { l: unknown }).l === "string" && (x as { l: string }).l.length <= 2)
    );
  }
  return false;
};

export const wordtiles: TurnPlugin<State, Move> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    return newGame(ctx.locale, n, Math.floor(rand() * 2 ** 31), (round - 1) % n);
  },
  turn: (s) => (s.over ? null : s.turn),
  move(s, seat, m) {
    if (!validMove(m)) return null;
    const clean: Move =
      m.kind === "play" ? { kind: "play", tiles: m.tiles.map((t) => (t.b ? { i: t.i, l: t.l, b: 1 as const } : { i: t.i, l: t.l })) } : m.kind === "swap" ? { kind: "swap", tiles: m.tiles.slice() } : { kind: "pass" };
    return apply(s, seat, clean, lexOf(s.locale).dict);
  },
  /** At any time: `{ resign: true }`. With two seats the other wins; with more, that seat's turns are skipped. */
  act(s, seat, d) {
    if ((d as { resign?: unknown } | null)?.resign !== true) return null;
    return resign(s, seat);
  },
  onTimeout: (s, seat) => (s.over || seat !== s.turn ? null : apply(s, seat, { kind: "pass" }, null)),
  result: (s) => {
    if (!s.over) return null;
    const w = winners(s);
    return { winner: w.length === 1 ? w[0] : "draw" };
  },
  view: (s, seat): WtView => {
    const { bag, racks, ...rest } = s;
    return { ...rest, racks: racks.map((r, i) => (i === seat ? r : r.map(() => ""))), bagN: bag.length };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.over || seat !== s.turn) return null;
    return hopsMove(s, seat, lexOf(s.locale), lv, rand);
  },
};
