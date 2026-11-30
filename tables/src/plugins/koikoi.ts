import { botKoi, botMove, botPick, deal, decide, pick, play, yakuOf, type Round, type Side } from "../../../src/games/koikoi/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Koi-Koi 1v1. Engine side i is table seat i. A match is `length` months (3 / 6 / 12, option); the winner of a month deals the
 * next. Moves: `{ card, choice }` (play a hand card; `choice` = the field card when two match), `{ pick }` (choose the field card
 * for a held or drawn card), `{ koi }` (こいこい true / 勝負 false), and `{ next: true }` between months (both seats ready, Hops
 * at once). Each seat sees the round from its own side (its cards are side 0): the other hand and the pile are hidden (−1s).
 */
type S = { r: Round; month: number; total: number; score: [number, number]; won: [number, number]; ready: [boolean, boolean]; n: number; over: boolean; settled: number };
type M = { card?: number; choice?: number | null; pick?: number; koi?: boolean; next?: boolean };

const totalOf = (v: unknown) => (v === "3" ? 3 : v === "12" ? 12 : 6);
const seed = (rand: () => number) => Math.floor(rand() * 2 ** 31);

/** End of a month: add the points (once). */
function settle(s: S): S {
  if (s.r.step !== "done" || s.settled === s.month) return s;
  const score = [...s.score] as [number, number];
  const won = [...s.won] as [number, number];
  if (s.r.winner !== null) {
    score[s.r.winner] += s.r.score;
    won[s.r.winner]++;
  }
  return { ...s, score, won, settled: s.month };
}

export const koikoi: TurnPlugin<S, M> = {
  kind: "turn",
  init(_size, rand, round, ctx) {
    return { r: deal(seed(rand), ((round - 1) % 2) as Side), month: 1, total: totalOf(ctx?.options?.length), score: [0, 0], won: [0, 0], ready: [false, false], n: 0, over: false, settled: 0 };
  },
  turn: (s) => (s.over || s.r.step === "done" ? null : s.r.turn),
  pending: (s) => (!s.over && s.r.step === "done" ? ([0, 1] as const).filter((i) => !s.ready[i]) : []),
  move(s, seat, m, rand) {
    if (s.over || !m) return null;
    const r = s.r;
    if (r.step === "done") {
      if (!m.next || s.ready[seat]) return null;
      const ready = [...s.ready] as [boolean, boolean];
      ready[seat] = true;
      if (!(ready[0] && ready[1])) return { ...s, ready, n: s.n + 1 };
      if (s.month >= s.total) return { ...s, ready, over: true, n: s.n + 1 };
      const dealer = (r.winner ?? r.dealer) as Side;
      return { ...s, r: deal(seed(rand), dealer), month: s.month + 1, ready: [false, false], n: s.n + 1 };
    }
    if (seat !== r.turn) return null;
    let next: Round = r;
    if (r.step === "play" && typeof m.card === "number") next = play(r, m.card, typeof m.choice === "number" ? m.choice : null);
    else if ((r.step === "pickHand" || r.step === "pickDraw") && typeof m.pick === "number") next = pick(r, m.pick);
    else if (r.step === "decide" && typeof m.koi === "boolean") next = decide(r, m.koi);
    // a hand card with two matches and no choice only marks it held: refuse it, the client always sends the choice
    if (next === r || next.step === "pickHand") return null;
    return settle({ ...s, r: next, n: s.n + 1 });
  },
  result(s) {
    if (!s.over) return null;
    return { winner: s.score[0] === s.score[1] ? "draw" : s.score[0] > s.score[1] ? 0 : 1 };
  },
  points: (s) => (s.over ? [...s.score] : [0, 0]),
  view(s, seat) {
    const me = seat as Side;
    const ot = (1 - me) as Side;
    const r = s.r;
    const flip = <T,>(pair: [T, T]): [T, T] => [pair[me], pair[ot]];
    const side = (x: Side | null) => (x === null ? null : x === me ? 0 : 1);
    // the round from this seat's side: its own cards are side 0, the other hand and the pile are hidden
    const mine: Round = {
      ...r,
      hands: [r.hands[me], r.hands[ot].map(() => -1)],
      pile: r.pile.map(() => -1),
      caps: flip(r.caps),
      offered: flip(r.offered),
      koi: flip(r.koi),
      turn: side(r.turn) as Side,
      dealer: side(r.dealer) as Side,
      winner: side(r.winner),
      holding: r.turn === me ? r.holding : null,
      log: r.log.map((l) => ({ ...l, side: side(l.side) as Side })),
    };
    return { r: mine, month: s.month, total: s.total, score: flip(s.score), won: flip(s.won), ready: flip(s.ready), over: s.over, n: s.n, yaku: [yakuOf(r.caps[me]).length, yakuOf(r.caps[ot]).length] };
  },
  // Hops plays like Medium
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const r = s.r;
    if (s.over) return null;
    if (r.step === "done") return s.ready[seat] ? null : { next: true };
    if (r.turn !== seat) return null;
    if (r.step === "play") {
      const b = botMove(r, lv, rand);
      return { card: b.card, choice: b.choice };
    }
    if (r.step === "pickHand" || r.step === "pickDraw") return { pick: botPick(r) };
    if (r.step === "decide") return { koi: botKoi(r, lv, rand) };
    return null;
  },
  midTurn: (s) => !s.over && (s.r.step === "pickDraw" || s.r.step === "decide"),
};
