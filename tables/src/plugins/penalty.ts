import { botKeeper, botShooter, clampDive, clampShot, emptyHist, fly, goalsOf, newMatch, pushHist, shooterOf, winnerOf, type Dive, type Hist, type Kick, type Match, type RunUp, type Shot } from "../../../src/games/penalty/engine";
import type { LivePlugin, Rand, TableCtx } from "./types";
import { levelOfBand, seatBand } from "./botLevel";

/**
 * Penalty Shootout 1v1, played live (Shoaib, 23 Nov 2026: "both see the updates in real time"). Seat i is side i; seat 0 kicks
 * first in odd rounds. Each kick:
 * 1. aim: the shooter swipes a shot (`{ shot }`) before `AIM_MS`; the keeper watches. Nobody else sees the shot.
 * 2. run: the table sets the strike `RUN_MS` ahead (`strikeAt`, table time) so both screens play the same run-up and the foot meets
 *    the ball at the same moment. The shot goes to the keeper's page only `REVEAL_MS` before the strike (it shows it at the strike).
 *    The keeper dives whenever they like: `{ dive: {x, y}, e }`, `e` = ms from the strike on THEIR screen (negative = early). The
 *    table keeps `e`, clamped so it is never later than when the dive arrived nor more than `MAX_LAG_MS` before it, so a slow
 *    connection doesn't cost a save made in time, and passes the dive straight on to the shooter's page.
 * 3. after: once the ball has reached the line (plus `MAX_LAG_MS` for a dive still on its way) the table judges with the game's
 *    engine and sends the kick; `AFTER_MS` later the next kick starts by itself, or the match ends.
 * Hops (Normal) plays a seat with nobody in it, or one whose person left. Clockless: the table wakes for each step.
 */
/** The engine's easy / normal / hard for this seat's bot (fillers by band). */
function pkLevel(s: S, seat: number): "easy" | "normal" | "hard" {
  const l = levelOfBand(s.band?.[seat], () => r01(s));
  return l === "medium" ? "normal" : l;
}

type S = {
  m: Match;
  /** Each seat's bot strength (botLevel.ts seatBand), copied from the table on every tick. */
  band?: number[];
  phase: "aim" | "run" | "after";
  /** Table time the current step ends: aim's clock, the judging moment, or the next kick. */
  until: number;
  strikeAt: number;
  revealAt: number;
  revealed: boolean;
  shot: Shot | null;
  run: RunUp;
  dive: Dive | null;
  botShotAt: number;
  bots: boolean[];
  /** Messages waiting for each seat (sent with the next step). */
  out: [unknown[], unknown[]];
  n: number;
  over: boolean;
  rng: number;
  /** A message changed the state (the table saves and sends it on the next step). */
  dirty: boolean;
};

const AIM_MS = 15000;
const RUN_MS = 1700;
const REVEAL_MS = 400;
const MAX_LAG_MS = 450;
const AFTER_MS = 3800;
const START_MS = 1500;
/** A person's run-up: straight, one pace, so it tells the keeper nothing (Hops' run-ups have his tells, as offline). */
const HUMAN_RUN: RunUp = { side: 0, pace: 0.6 };
const STILL: Dive = { x: 0, y: 1, at: 700 };

const num = (v: unknown) => typeof v === "number" && Number.isFinite(v);
const okShot = (v: unknown): v is Shot => !!v && typeof v === "object" && num((v as Shot).x) && num((v as Shot).y) && num((v as Shot).power) && num((v as Shot).curl);

const shooterSeat = (s: S) => shooterOf(s.m, s.m.kicks.length);
const keeperSeat = (s: S) => (1 - shooterSeat(s)) as 0 | 1;

function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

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

/** Ms from the strike until the ball reaches the goal line. */
const lineMs = (shot: Shot) => Math.round(fly(shot, STILL, 0).res.tb * 1000);

function startAim(s: S, now: number) {
  s.phase = "aim";
  s.until = now + AIM_MS;
  s.shot = null;
  s.dive = null;
  s.strikeAt = 0;
  s.revealAt = 0;
  s.revealed = false;
  s.run = { side: 0, pace: 0.6 };
  s.botShotAt = s.bots[shooterSeat(s)] ? now + 1400 + r01(s) * 1200 : 0;
  s.n++;
}

/** The shot is in: the run-up starts on the table's clock. */
function takeShot(s: S, shot: Shot, run: RunUp, now: number) {
  s.shot = clampShot(shot);
  s.run = run;
  s.phase = "run";
  s.strikeAt = now + RUN_MS;
  s.revealAt = s.strikeAt - REVEAL_MS;
  s.until = s.strikeAt + lineMs(s.shot) + MAX_LAG_MS;
  s.n++;
  // Hops in goal reads the shot like the offline Normal keeper, and his dive goes to the shooter at once
  const k = keeperSeat(s);
  if (s.bots[k]) {
    const r = () => r01(s);
    s.dive = clampDive(botKeeper(pkLevel(s, k), s.shot, shotHist(s.m, shooterSeat(s)), r));
    s.out[shooterSeat(s)].push({ k: "dive", i: s.m.kicks.length, x: s.dive.x, y: s.dive.y, at: s.dive.at });
  }
}

function judge(s: S, now: number) {
  const shot = s.shot!;
  const dive = s.dive ?? STILL;
  const res = fly(shot, dive, 0).res;
  const kick: Kick = { shot, dive, wind: 0, res };
  s.m = { ...s.m, kicks: [...s.m.kicks, kick] };
  s.phase = "after";
  s.until = now + AFTER_MS;
  s.n++;
}

export const penalty: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(_n, rand: Rand, round, now, ctx?: TableCtx) {
    const s: S = {
      m: newMatch(((round - 1) % 2) as 0 | 1),
      phase: "after",
      until: now + START_MS,
      strikeAt: 0,
      revealAt: 0,
      revealed: false,
      shot: null,
      run: { side: 0, pace: 0.6 },
      dive: null,
      botShotAt: 0,
      bots: [0, 1].map((i) => !!ctx?.bots?.[i]),
      out: [[], []],
      n: 0,
      over: false,
      rng: Math.floor(rand() * 2 ** 31),
      dirty: false,
    };
    return s;
  },
  input(s, seat, d, now) {
    if (s.over || (seat !== 0 && seat !== 1) || !d || typeof d !== "object") return null;
    const m = d as { shot?: unknown; dive?: { x?: unknown; y?: unknown }; e?: unknown; n?: unknown };
    if (m.n !== s.n) return null;
    if (s.phase === "aim" && seat === shooterSeat(s) && okShot(m.shot)) {
      // a person's run-up gives nothing away: straight, at the pace of the shot
      takeShot(s, m.shot, HUMAN_RUN, now);
      s.dirty = true;
      return null;
    }
    if (s.phase === "run" && seat === keeperSeat(s) && !s.dive && m.dive && num(m.dive.x) && num(m.dive.y) && num(m.e)) {
      const since = now - s.strikeAt;
      const e = Math.round(Math.min(since, Math.max(m.e as number, since - MAX_LAG_MS)));
      s.dive = clampDive({ x: m.dive.x as number, y: m.dive.y as number, at: e });
      s.out[shooterSeat(s)].push({ k: "dive", i: s.m.kicks.length, x: s.dive.x, y: s.dive.y, at: s.dive.at });
      return null;
    }
    return null;
  },
  tick(s, now, _rand, ctx) {
    if (ctx?.bots) s.bots = [0, 1].map((i) => !!ctx.bots[i]);
    if (ctx?.bots) s.band = [0, 1].map((i) => seatBand(ctx, i));
    if (s.over) return false;
    const was = s.dirty;
    s.dirty = false;
    if (s.phase === "aim") {
      const shooter = shooterSeat(s);
      if (s.bots[shooter] && !s.botShotAt) s.botShotAt = now + 1200;
      if ((s.botShotAt && now >= s.botShotAt) || now >= s.until) {
        // Hops' shot, or the clock ran out: Hops shoots for that seat
        const b = botShooter(pkLevel(s, shooter), keeperSides(s.m, shooter), () => r01(s));
        takeShot(s, b.shot, s.bots[shooter] ? b.run : HUMAN_RUN, now);
        return true;
      }
      return was;
    }
    if (s.phase === "run") {
      if (!s.revealed && now >= s.revealAt) {
        s.revealed = true;
        s.out[keeperSeat(s)].push({ k: "shot", i: s.m.kicks.length, shot: s.shot });
      }
      if (now >= s.until) {
        judge(s, now);
        return true;
      }
      return was;
    }
    // after a kick (or before the first): the next one, or the end
    if (now >= s.until) {
      if (s.m.kicks.length && winnerOf(s.m) !== null) {
        s.over = true;
        s.n++;
        return true;
      }
      startAim(s, now);
      return true;
    }
    return was;
  },
  flushAt(s) {
    if (s.over) return null;
    if (s.phase === "aim") return Math.min(s.until, s.botShotAt || Infinity);
    if (s.phase === "run") return s.revealed ? s.until : s.revealAt;
    return s.until;
  },
  snap(s, seat, now) {
    const q = s.out[seat as 0 | 1];
    // with the table's clock, so the page can tell how far its own is off (the quickest message tells it best)
    return q && q.length ? { ...(q.shift() as object), now } : null;
  },
  result(s) {
    if (!s.over) return null;
    const w = winnerOf(s.m);
    return { winner: w === null ? "draw" : w };
  },
  view(s, seat) {
    const shooting = s.phase !== "after" && shooterSeat(s) === seat;
    return {
      first: s.m.first,
      kicks: s.m.kicks,
      phase: s.phase,
      you: seat,
      n: s.n,
      until: s.until,
      strikeAt: s.strikeAt,
      run: s.run,
      // the shooter's own shot; the keeper gets it only just before the strike (a `{ k: "shot" }` message)
      shot: shooting && s.phase === "run" ? s.shot : null,
      over: s.over,
      goals: goalsOf(s.m),
    };
  },
};
