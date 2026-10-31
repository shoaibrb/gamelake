import { isDone, isWon, levelSpec, makeLevel, pourAmount, replayPours, type Move, type Tubes } from "../../../src/games/watersort/engine";
import type { RacePlugin } from "./types";

/** The Medium rules of the single-player game: 3 undos, and the extra jar once. */
export const RACE_UNDOS = 3;
/** Far more pours than any real solve needs; keeps a seat's stored move list small. */
const MAX_POURS = 500;

type Sec = { tubes: Tubes };
/** This seat's pours so far, whether it has taken the extra jar, and its undos left. */
export type Mine = { moves: Move[]; extra: boolean; undos: number };

/** The seat's jars now: the deal (plus the extra jar, which starts empty) with its pours replayed. */
const replay = (start: Tubes, mine: Mine) => replayPours(start, mine.moves, mine.extra);

const pctOf = (ts: Tubes, colours: number) => Math.round((ts.filter((t) => t.length && isDone(t)).length / colours) * 100);
const sync = (m: Mine) => ({ sync: m });

/**
 * Both players get the same Medium level (nothing to hide: every layer is on show anyway). Each pour,
 * undo, restart and the extra jar is sent here; the table replays the seat's pours with the game's
 * engine and the race is won when its replay is sorted. A pour that doesn't fit gets the table's
 * state back so the browser can line up again.
 */
export const watersort: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const L = makeLevel(levelSpec("medium", 1), Math.floor(rand() * 2 ** 31));
    return { secret: { tubes: L.tubes }, pub: { tubes: L.tubes, par: L.par, colours: L.colours } };
  },
  seat: () => ({ moves: [], extra: false, undos: RACE_UNDOS }),
  act(sec, mine, d) {
    if (!mine) return null;
    const msg = d as { pour?: unknown; undo?: unknown; extra?: unknown; restart?: unknown } | null;
    const colours = sec.tubes.filter((t) => t.length).length;
    let next: Mine;
    if (Array.isArray(msg?.pour)) {
      const [a, b] = msg.pour;
      const cur = replay(sec.tubes, mine);
      if (!cur || !Number.isInteger(a) || !Number.isInteger(b) || mine.moves.length >= MAX_POURS) return { reply: sync(mine) };
      if (!pourAmount(cur, a as number, b as number)) return { reply: sync(mine) };
      next = { ...mine, moves: [...mine.moves, [a as number, b as number]] };
    } else if (msg?.undo === true) {
      if (!mine.moves.length || mine.undos <= 0) return { reply: sync(mine) };
      next = { ...mine, moves: mine.moves.slice(0, -1), undos: mine.undos - 1 };
    } else if (msg?.extra === true) {
      if (mine.extra) return { reply: sync(mine) };
      next = { ...mine, extra: true };
    } else if (msg?.restart === true) {
      // like the single-player Restart: back to the deal with the undos refilled (the extra jar stays)
      next = { ...mine, moves: [], undos: RACE_UNDOS };
    } else return null;
    const ts = replay(sec.tubes, next);
    if (!ts) return { reply: sync(mine) };
    const won = isWon(ts);
    return { mine: next, pct: won ? 100 : Math.min(99, pctOf(ts, colours)), ...(won ? { done: true } : {}) };
  },
};
