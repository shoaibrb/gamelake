import data from "../../../public/footballgrid/players.json";
import { botGuess, makeGrid, matchGuess, newMatch, prepare, type Db, type Match, type Pre } from "../../../src/games/footballgrid/engine";
import type { TurnPlugin } from "./types";

/**
 * Football Grid matches: a 3 × 3 grid of categories; on your turn name a footballer for a free square. The table checks every
 * name against the same player list the pages use (public/footballgrid/players.json), so a page can't claim a square it
 * didn't earn. A wrong name or a timeout passes the turn; three in a row wins, a full grid (or six misses in a row) goes to
 * whoever holds more squares. The first mover swaps every round. A seat Hops (or a filler) plays names a well-known answer
 * most of the time and sometimes can't think of one, like a person.
 */
type M = { cell?: number; p?: number };

let pre: Pre | null = null;
const db = () => (pre ??= prepare(data as unknown as Db));

export const footballgrid: TurnPlugin<Match, M> = {
  kind: "turn",
  init: (_n, rand, round) => newMatch(makeGrid(db(), `fgt-${Math.floor(rand() * 1e9)}`), round % 2 === 1 ? 0 : 1),
  turn: (s) => (s.winner === null ? s.turn : null),
  move(s, seat, m) {
    const cell = Math.floor(Number(m?.cell));
    const p = Math.floor(Number(m?.p));
    if (!Number.isFinite(cell) || !Number.isFinite(p)) return null;
    return matchGuess(db(), s, seat, p < 0 ? -1 : cell, p < 0 ? -1 : p);
  },
  onTimeout: (s, seat) => matchGuess(db(), s, seat, -1, -1),
  bot: (s, seat, rand) => {
    const g = botGuess(db(), s, seat, rand, 0.78);
    return g.cell < 0 ? { cell: -1, p: -1 } : g;
  },
  result: (s) => (s.winner === null ? null : { winner: s.winner }),
  view: (s) => s,
};
