import { aim, allSunk, boatAt, fire, isSunk, N, randomFleet, validFleet, type Board } from "../../../src/games/battleship/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Sea Battle. Both seats hide their fleet at the same time (turn is null, `pending` lists who hasn't
 * confirmed), then they take turns firing; a hit or a sink earns another shot, as in the single-player game.
 * `boards[i]` is seat i's own lake: its boats and the shots the other seat fired at it.
 */
type S = {
  boards: [Board | null, Board | null];
  phase: "place" | "fire";
  turn: 0 | 1;
  /** Who fires first once both fleets are down (seats take turns across rematches). */
  first: 0 | 1;
  /** The latest shot: who fired, where, and what it did. */
  last: { by: 0 | 1; cell: number; result: "miss" | "hit" | "sunk" } | null;
  over: 0 | 1 | null;
};
type M = { boats?: unknown; cell?: unknown };

export const battleship: TurnPlugin<S, M> = {
  kind: "turn",
  init: (_n, _r, round) => {
    const first = round % 2 === 1 ? 0 : 1;
    return { boards: [null, null], phase: "place", turn: first, first, last: null, over: null };
  },
  turn: (s) => (s.phase === "place" ? null : s.turn),
  pending: (s) => (s.phase === "place" ? [0, 1].filter((i) => !s.boards[i]) : []),
  move(s, seat, m) {
    if (s.over !== null) return null;
    if (s.phase === "place") {
      if (s.boards[seat]) return null;
      // the engine's own rules: one boat of each length, inside the lake, no overlaps, no touching
      const boats = validFleet(m?.boats);
      if (!boats) return null;
      const boards = s.boards.slice() as S["boards"];
      boards[seat] = { boats, shots: [] };
      return { ...s, boards, phase: boards[0] && boards[1] ? "fire" : "place", turn: s.first };
    }
    if (seat !== s.turn) return null;
    const cell = Number(m?.cell);
    const target = s.boards[1 - seat];
    if (!target || !Number.isInteger(cell) || cell < 0 || cell >= N * N || target.shots.includes(cell)) return null;
    const r = fire(target, cell);
    const boards = s.boards.slice() as S["boards"];
    boards[1 - seat] = r.board;
    return {
      ...s,
      boards,
      // a hit (or a sink) fires again; a miss hands the turn over
      turn: r.result === "miss" ? ((1 - seat) as 0 | 1) : s.turn,
      last: { by: seat as 0 | 1, cell, result: r.result },
      over: allSunk(r.board) ? (seat as 0 | 1) : null,
    };
  },
  /** At any time once both fleets are down: `{ resign: true }` ends it, the other seat wins. */
  act(s, seat, d) {
    if (s.over !== null || s.phase !== "fire" || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, over: (1 - seat) as 0 | 1 };
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view(s, seat) {
    const mine = s.boards[seat];
    // `k` tells the two boats of three apart (the first is the rowboat, the second the sailboat), so pages draw the right one
    const tag = (b: Board) => b.boats.map((x, i) => ({ ...x, k: b.boats.slice(0, i).filter((o) => o.len === x.len).length, i }));
    const other = s.boards[1 - seat];
    const shots = other?.shots ?? [];
    return {
      phase: s.phase,
      placed: [!!s.boards[0], !!s.boards[1]],
      mine,
      // only what this seat has learned by firing: never a boat that's still afloat
      theirs: other
        ? {
            shots,
            hits: shots.filter((x) => boatAt(other, x) >= 0),
            sunk: tag(other).filter((x) => isSunk(other, x.i)),
            afloat: other.boats.filter((_, i) => !isSunk(other, i)).length,
            // once the match is over, the boats that were never found are shown where they hid
            ...(s.over !== null ? { left: tag(other).filter((x) => !isSunk(other, x.i)) } : {}),
          }
        : { shots: [], hits: [], sunk: [], afloat: 5 },
      last: s.phase === "fire" ? s.last : null,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    // a placement that ran out of time gets a random fleet
    if (s.phase === "place") return s.boards[seat] ? null : { boats: randomFleet(rand) };
    const target = s.boards[1 - seat];
    return target ? { cell: aim(target, lv, rand) } : null;
  },
};
