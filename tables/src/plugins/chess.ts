import { botMove, fromFEN, inCheck, key, legal, make, outcome, START, type Move, type State } from "../../../src/games/chess/engine";
import type { TurnPlugin } from "./types";

type Reason = "checkmate" | "stalemate" | "fifty" | "material" | "repetition";
/**
 * Seat `white` plays white; seats swap each round.
 * `hist` holds the positions since the last pawn move or capture (the only ones a repetition can
 * involve), so the stored state stays small however long the game runs.
 */
type S = {
  s: State;
  hist: string[];
  white: 0 | 1;
  last: Move | null;
  ply: number;
  end: { winner: number | "draw"; reason: Reason } | null;
};

const seatOf = (st: S, c: "w" | "b") => (c === "w" ? st.white : st.white === 0 ? 1 : 0);
const square = (x: unknown) => (Number.isInteger(x) && (x as number) >= 0 && (x as number) < 64 ? (x as number) : -1);

export const chess: TurnPlugin<S, { from: number; to: number; promo?: string }> = {
  kind: "turn",
  init: (_n, _r, round) => {
    const s = fromFEN(START);
    return { s, hist: [key(s)], white: round % 2 === 1 ? 0 : 1, last: null, ply: 0, end: null };
  },
  turn: (st) => (st.end ? null : seatOf(st, st.s.turn)),
  move(st, seat, m) {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const from = square(m?.from);
    const to = square(m?.to);
    const promo = typeof m?.promo === "string" ? m.promo.toLowerCase() : undefined;
    if (from < 0 || to < 0) return null;
    // a promotion must name its piece; any other move must not
    const mv = legal(st.s).find((x) => x.from === from && x.to === to && (x.promo ? x.promo.toLowerCase() === promo : promo === undefined));
    if (!mv) return null;
    const s = make(st.s, mv);
    const hist = s.half === 0 ? [key(s)] : [...st.hist, key(s)];
    const o = outcome(s, hist);
    return {
      s,
      hist,
      white: st.white,
      last: mv,
      ply: st.ply + 1,
      end: o.over ? { winner: o.result === "draw" ? "draw" : seatOf(st, o.result), reason: o.reason } : null,
    };
  },
  result: (st) => (st.end ? { winner: st.end.winner } : null),
  view: (st, seat) => ({
    s: st.s,
    color: seat === st.white ? "w" : "b",
    last: st.last,
    check: inCheck(st.s),
    ply: st.ply,
    end: st.end?.reason ?? null,
  }),
  bot: (st, seat) => {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const mv = botMove(st.s, "medium");
    return { from: mv.from, to: mv.to, promo: mv.promo };
  },
};
