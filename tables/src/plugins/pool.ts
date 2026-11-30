/**
 * Pool (8-ball) online: the table owns the match. A move is one shot (aim, speed, spin, the called pocket for the 8 and where a
 * ball in hand was put); the table plays it with the same deterministic engine the browsers use and judges it. Every browser
 * replays the shot from `last.before` with the same numbers, so both screens see the same roll, then takes `m` as the truth.
 */
import { MAX_SPEED, MAX_TIP, clone, simulate, strike, type Ball } from "../../../src/games/pool/engine";
import { apply, judge, newMatch, placeOk, type Match } from "../../../src/games/pool/rules";
import { decide } from "../../../src/games/pool/ai";
import type { TurnPlugin, BotLevel } from "./types";

export type PoolShot = { dx: number; dy: number; v: number; side: number; top: number; call: number; place?: { x: number; y: number }; at?: number };
type S = { m: Match; seq: number; last: null | { seat: number; shot: PoolShot; before: Match } };

const num = (v: unknown, lo: number, hi: number): number | null => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : null;
};

/** Play `shot` on `m`: the new match, or null if the shot isn't allowed. Shared with the browser (pool/online.ts). */
export function playShot(m: Match, shot: PoolShot): Match | null {
  const before: Match = { ...m, balls: clone(m.balls) };
  const cue = before.balls.find((b: Ball) => b.id === 0)!;
  if (before.inHand && shot.place) {
    if (!placeOk(before, shot.place.x, shot.place.y)) return null;
    cue.x = shot.place.x;
    cue.y = shot.place.y;
    cue.pocket = -1;
  }
  const balls = clone(before.balls);
  const c = balls.find((b) => b.id === 0)!;
  strike(c, { dx: shot.dx, dy: shot.dy, v: shot.v, side: shot.side, top: shot.top });
  const res = simulate(balls, 40000);
  const o = judge(before, balls, res.events, shot.call);
  return apply(before, balls, o);
}

function clean(m: unknown): PoolShot | null {
  const x = m as Partial<PoolShot> | null;
  if (!x) return null;
  let dx = num(x.dx, -1, 1);
  let dy = num(x.dy, -1, 1);
  const v = num(x.v, 0.05, MAX_SPEED);
  const side = num(x.side, -MAX_TIP, MAX_TIP);
  const top = num(x.top, -MAX_TIP, MAX_TIP);
  const call = Math.floor(num(x.call, -1, 5) ?? -1);
  if (dx === null || dy === null || v === null || side === null || top === null) return null;
  const l = Math.hypot(dx, dy);
  if (l < 0.5 || l > 1.5) return null;
  // the browser sends the unit vector it struck with: keep it exactly when it is one, so both sides strike the same
  if (Math.abs(l - 1) > 1e-9) {
    dx /= l;
    dy /= l;
  }
  const place = x.place && Number.isFinite(Number(x.place.x)) && Number.isFinite(Number(x.place.y)) ? { x: Number(x.place.x), y: Number(x.place.y) } : undefined;
  const at = Number.isInteger(x.at) ? (x.at as number) : undefined;
  return { dx, dy, v, side, top, call, place, ...(at !== undefined ? { at } : {}) };
}

export const pool: TurnPlugin<S, PoolShot> = {
  kind: "turn",
  init: (_n, rand, round) => ({ m: newMatch(Math.floor(rand() * 1e9), (round % 2 === 1 ? 0 : 1) as 0 | 1), seq: 0, last: null }),
  turn: (s) => (s.m.over ? null : s.m.turn),
  move(s, seat, mv) {
    if (s.m.over || seat !== s.m.turn) return null;
    const shot = clean(mv);
    if (!shot) return null;
    // played from an older table (the turn ran out and the table played it meanwhile): ignore it
    if (shot.at !== undefined && shot.at !== s.seq) return null;
    const m = playShot(s.m, shot);
    if (!m) return null;
    return { m, seq: s.seq + 1, last: { seat, shot, before: s.m } };
  },
  result: (s) => (s.m.over ? { winner: s.m.over.winner } : null),
  view: (s) => s,
  bot(s, seat, rand, lv: BotLevel = "medium") {
    if (s.m.over || seat !== s.m.turn) return null;
    const d = decide(s.m, lv, Math.floor(rand() * 1e9), 250);
    return { dx: d.strike.dx, dy: d.strike.dy, v: d.strike.v, side: d.strike.side, top: d.strike.top, call: d.call, place: d.place };
  },
};
