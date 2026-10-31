import { canMatch, deal, LAYOUTS, moves, remaining, remove, shuffle, type State } from "../../../src/games/mahjong/engine";
import type { RacePlugin } from "./types";

type Kinds = (number | null)[];
type Sec = { kinds: Kinds };
/** This seat's board (null once a tile is gone) and how many times the table shuffled it. */
type Mine = { kinds: Kinds; shuffles: number };

const slots = LAYOUTS.medium;
const stateOf = (kinds: Kinds): State => ({ slots, kinds });
const pctOf = (kinds: Kinds) => Math.round(((slots.length - remaining(stateOf(kinds))) / slots.length) * 100);

/**
 * Both players get the same Medium layout and deal (every tile is face up, so there is nothing to
 * hide). Each matched pair comes here and is checked against that seat's own board with the game's
 * engine: both tiles free and matching. A seat with no pairs left can ask for a shuffle, which the
 * table does with the engine (it re-deals the tiles left so the board can still be cleared).
 */
export const mahjong: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const d = deal("medium", Math.floor(rand() * 2 ** 31));
    return { secret: { kinds: d.kinds }, pub: { kinds: d.kinds } };
  },
  seat: (sec) => ({ kinds: sec.kinds, shuffles: 0 }),
  act(_sec, mine, d) {
    if (!mine) return null;
    const msg = d as { pair?: unknown; shuffle?: unknown } | null;
    const s = stateOf(mine.kinds);
    if (Array.isArray(msg?.pair)) {
      const [a, b] = msg.pair;
      if (!Number.isInteger(a) || !Number.isInteger(b) || !canMatch(s, a as number, b as number))
        return { reply: { sync: mine } };
      const kinds = remove(s, a as number, b as number).kinds;
      const done = remaining(stateOf(kinds)) === 0;
      return { mine: { ...mine, kinds }, pct: done ? 100 : Math.min(99, pctOf(kinds)), ...(done ? { done: true } : {}) };
    }
    if (msg?.shuffle === true) {
      // only when stuck: no free pair left on this seat's board
      if (!remaining(s) || moves(s).length) return { reply: { sync: mine } };
      for (let k = 0; k < 8; k++) {
        const next = shuffle(s, Math.floor(Math.random() * 2 ** 31));
        if (next !== s && moves(next).length) {
          const m = { kinds: next.kinds, shuffles: mine.shuffles + 1 };
          return { mine: m, reply: { shuffled: m } };
        }
      }
      return { reply: { noShuffle: true } };
    }
    return null;
  },
};
