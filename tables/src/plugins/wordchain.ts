import de from "../../../src/games/wordchain/words/de.json";
import en from "../../../src/games/wordchain/words/en.json";
import es from "../../../src/games/wordchain/words/es.json";
import fr from "../../../src/games/wordchain/words/fr.json";
import it from "../../../src/games/wordchain/words/it.json";
import ja from "../../../src/games/wordchain/words/ja.json";
import ko from "../../../src/games/wordchain/words/ko.json";
import nl from "../../../src/games/wordchain/words/nl.json";
import pl from "../../../src/games/wordchain/words/pl.json";
import pt from "../../../src/games/wordchain/words/pt.json";
import sv from "../../../src/games/wordchain/words/sv.json";
import tr from "../../../src/games/wordchain/words/tr.json";
import { hopsWord, judge, loses, makeDict, normalize, wordKey, type Dict } from "../../../src/games/wordchain/engine";
import type { Locale } from "../../../src/lib/i18n";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Word Chain (끝말잇기 / しりとり) for 2–4 people. The table judges every word with the game's own dictionary in the table's
 * language (Normal rules: no repeats, no word nobody could follow), so a page can't slip in a made-up word. A move is
 * `{ word }` or `{ give: true }`. Running out of time (15 s, `turnS`), giving up or saying a Japanese word that ends in ん puts
 * that person out; the chain carries on with the others and the last one standing wins. Hops fills empty seats at Normal.
 * Nothing is hidden.
 */
const LISTS: Record<Locale, string[]> = { de, en, es, fr, it, ja, ko, nl, pl, pt, sv, tr } as Record<Locale, string[]>;
const dicts = new Map<Locale, Dict>();
function dictOf(locale: Locale): Dict {
  let d = dicts.get(locale);
  if (!d) {
    d = makeDict(locale, LISTS[locale] ?? LISTS.en);
    dicts.set(locale, d);
  }
  return d;
}

export type WcLink = { w: string; by: number };
export type WcWhy = "give" | "time" | "n";
export type WcState = {
  n: number;
  locale: Locale;
  chain: WcLink[];
  turn: number;
  out: boolean[];
  /** The last person to go out, and why (a ん word shows as `w`). */
  last: { seat: number; why: WcWhy; w?: string } | null;
  winner: number | null;
};
type M = { word?: unknown; give?: unknown };

const usedOf = (s: WcState) => new Set(s.chain.map((l) => wordKey(s.locale, l.w)));
const prevOf = (s: WcState) => (s.chain.length ? s.chain[s.chain.length - 1].w : null);
const nextAlive = (s: WcState, from: number) => {
  for (let k = 1; k <= s.n; k++) {
    const i = (from + k) % s.n;
    if (!s.out[i]) return i;
  }
  return from;
};

/** `seat` is out; with one person left, they win. */
function knockOut(s: WcState, seat: number, why: WcWhy, w?: string): WcState {
  const out = s.out.slice();
  out[seat] = true;
  const alive = out.map((o, i) => (o ? -1 : i)).filter((i) => i >= 0);
  const st: WcState = { ...s, out, last: { seat, why, ...(w ? { w } : {}) } };
  if (alive.length <= 1) return { ...st, winner: alive[0] ?? null };
  return { ...st, turn: nextAlive(st, seat) };
}

export const wordchain: TurnPlugin<WcState, M> = {
  kind: "turn",
  init(size, _rand, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    return { n, locale: ctx.locale, chain: [], turn: (round - 1) % n, out: Array(n).fill(false), last: null, winner: null };
  },
  turn: (s) => (s.winner === null ? s.turn : null),
  move(s, seat, m) {
    if (s.winner !== null || seat !== s.turn || !m) return null;
    if (m.give === true) return knockOut(s, seat, "give");
    if (typeof m.word !== "string" || m.word.length > 40) return null;
    const w = normalize(s.locale, m.word);
    if (judge(s.locale, dictOf(s.locale), usedOf(s), prevOf(s), w, "medium") !== "ok") return null;
    if (loses(s.locale, w)) return knockOut(s, seat, "n", w);
    const st: WcState = { ...s, chain: [...s.chain, { w, by: seat }] };
    return { ...st, turn: nextAlive(st, seat) };
  },
  onTimeout: (s, seat) => (s.winner === null && seat === s.turn ? knockOut(s, seat, "time") : null),
  result: (s) => (s.winner !== null ? { winner: s.winner } : null),
  view: (s) => s,
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.winner !== null || seat !== s.turn) return null;
    const w = hopsWord(s.locale, dictOf(s.locale), usedOf(s), prevOf(s), lv, rand);
    return w ? { word: w } : { give: true };
  },
};
