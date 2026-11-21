import { botKeeper, botShooter, clampDive, clampShot, emptyHist, judgeKick, newMatch, pushHist, shooterOf, winnerOf, goalsOf, type Dive, type Hist, type Kick, type Match, type Shot } from "../../../src/games/penalty/engine";
import type { TurnPlugin } from "./types";

/**
 * Penalty Shootout 1v1 (Shoaib, 21 Nov 2026). Seat i is side i; seat 0 kicks first in odd rounds, seat 1 in even ones. Each kick both
 * seats choose AT ONCE (the shooter's `{ shot }`, the keeper's `{ dive }`) before a shot clock (~10 s), then the table judges with the
 * game's own engine (src/games/penalty/engine.ts) and both pages replay the same flight. After the replay each seat sends
 * `{ next: true }` (Hops at once); the match ends after the last replay. Nobody sees the other's choice until it is judged.
 * A human keeper's dive time is fixed (`HUMAN_AT`): choosing at once leaves nothing to read, so an "early dive" would only be a bonus.
 */
type S = {
  m: Match;
  /** This kick's choices so far (hidden from the other seat). */
  shot: Shot | null;
  dive: Dive | null;
  phase: "choose" | "replay";
  ready: [boolean, boolean];
  n: number;
  over: boolean;
};
type M = { shot?: Shot; dive?: Dive; next?: boolean };

const HUMAN_AT = 110;
const num = (v: unknown) => typeof v === "number" && Number.isFinite(v);
const okShot = (v: unknown): v is Shot => !!v && typeof v === "object" && num((v as Shot).x) && num((v as Shot).y) && num((v as Shot).power) && num((v as Shot).curl);
const okDive = (v: unknown): v is Dive => !!v && typeof v === "object" && num((v as Dive).x) && num((v as Dive).y);

const shooterSeat = (s: S) => shooterOf(s.m, s.m.kicks.length);
const keeperSeat = (s: S) => (1 - shooterSeat(s)) as 0 | 1;

/** Sides a seat's opponent has dived to when that seat shot (what a bot shooter remembers of the keeper). */
function keeperSides(m: Match, shooter: 0 | 1): number[] {
  const out: number[] = [];
  m.kicks.forEach((k, i) => {
    if (shooterOf(m, i) === shooter) out.push(k.dive.x < -1.2 ? -1 : k.dive.x > 1.2 ? 1 : 0);
  });
  return out.slice(-8);
}
function shotHist(m: Match, shooter: 0 | 1): Hist {
  let h = emptyHist();
  m.kicks.forEach((k, i) => {
    if (shooterOf(m, i) === shooter) h = pushHist(h, k.shot);
  });
  return h;
}

/** Judge once both choices are in. */
function settle(s: S): S {
  if (!s.shot || !s.dive) return s;
  const shot = clampShot(s.shot);
  const dive = clampDive({ ...s.dive, at: HUMAN_AT });
  const res = judgeKick(shot, dive, 0);
  const kick: Kick = { shot, dive, wind: 0, res };
  return { ...s, m: { ...s.m, kicks: [...s.m.kicks, kick] }, shot: null, dive: null, phase: "replay", ready: [false, false], n: s.n + 1 };
}

export const penalty: TurnPlugin<S, M> = {
  kind: "turn",
  init(_size, _rand, round) {
    return { m: newMatch(((round - 1) % 2) as 0 | 1), shot: null, dive: null, phase: "choose", ready: [false, false], n: 0, over: false };
  },
  turn: () => null,
  pending(s) {
    if (s.over) return [];
    if (s.phase === "replay") return ([0, 1] as const).filter((i) => !s.ready[i]);
    const out: number[] = [];
    if (!s.shot) out.push(shooterSeat(s));
    if (!s.dive) out.push(keeperSeat(s));
    return out;
  },
  move(s, seat, m) {
    if (s.over || !m || (seat !== 0 && seat !== 1)) return null;
    if (s.phase === "replay") {
      if (!m.next || s.ready[seat]) return null;
      const ready = [...s.ready] as [boolean, boolean];
      ready[seat] = true;
      if (!(ready[0] && ready[1])) return { ...s, ready, n: s.n + 1 };
      if (winnerOf(s.m) !== null) return { ...s, ready, over: true, n: s.n + 1 };
      return { ...s, phase: "choose", ready: [false, false], n: s.n + 1 };
    }
    if (seat === shooterSeat(s)) {
      if (s.shot || !okShot(m.shot)) return null;
      return settle({ ...s, shot: clampShot(m.shot), n: s.n + 1 });
    }
    if (s.dive || !okDive(m.dive)) return null;
    return settle({ ...s, dive: clampDive({ ...m.dive, at: HUMAN_AT }), n: s.n + 1 });
  },
  result(s) {
    if (!s.over) return null;
    const w = winnerOf(s.m);
    return { winner: w === null ? "draw" : w };
  },
  points: (s) => (s.over ? [...goalsOf(s.m)] : [0, 0]),
  view(s, seat) {
    return {
      first: s.m.first,
      kicks: s.m.kicks,
      phase: s.phase,
      you: seat,
      // a seat sees only THAT the other has chosen, never what
      mine: s.phase === "choose" ? (seat === shooterSeat(s) ? !!s.shot : !!s.dive) : true,
      theirs: s.phase === "choose" ? (seat === shooterSeat(s) ? !!s.dive : !!s.shot) : true,
      ready: s.ready,
      over: s.over,
      n: s.n,
    };
  },
  // Hops: Normal. As shooter he picks like the offline bot; as keeper he reads the shot only if it is already in (a human who shot first)
  bot(s, seat, rand) {
    if (s.over) return null;
    if (s.phase === "replay") return s.ready[seat] ? null : { next: true };
    if (seat === shooterSeat(s)) {
      if (s.shot) return null;
      const b = botShooter("normal", keeperSides(s.m, seat as 0 | 1), rand);
      return { shot: b.shot };
    }
    if (s.dive) return null;
    const shot = s.shot ?? { x: 0, y: 1, power: 0.7, curl: 0, chip: false };
    // no shot yet = a pure guess (Easy-style); a shot already in = Normal's read
    return { dive: botKeeper(s.shot ? "normal" : "easy", shot, shotHist(s.m, shooterSeat(s)), rand) };
  },
  // the clock ran out: that seat's choice is made for them (no penalty), or they are marked ready after the replay
  onTimeout(s, seat, ctx) {
    if (s.over) return null;
    const rand = ctx.rand;
    if (s.phase === "replay") return s.ready[seat] ? s : penalty.move(s, seat, { next: true }, rand, ctx) ?? s;
    const m = penalty.bot?.(s, seat, rand);
    if (!m) return s;
    return penalty.move(s, seat, m, rand, ctx) ?? s;
  },
};
