/**
 * Three-Legged Dash online: 2–8 people on their own devices, two to a pair (seat = lane × 2 + 0 near / 1 far). Plain
 * TypeScript (runs in the tables Worker and the browser). Seats fill the front lane first (`laneOf`), so the first pair runs
 * nearest the camera.
 *
 * The table runs the cup (cup.ts) on its own clock and judges every beat: each browser plays its own runner, times its
 * taps and jumps on the race clock (table time − the race's start) and sends them as they happen. Beats are judged
 * `GRACE_MS` after their window closes, so taps still on their way count. Hops plays the empty seats: a whole pair, or the
 * partner of someone who came alone, and anyone who leaves. The browsers draw the race from the table's snapshots (moved
 * on by each pair's speed) and show their own taps at once. Nobody wins alone: the pair does.
 */
import { LANES, RUNNERS, jump, tap, type Pair } from "./engine";
import { cupStep, newCup, setBots, type Cup } from "./cup";

export const LIVE_HZ = 15;
export const GRACE_MS = 320;
/** The first race starts this long after the table does (everyone sees the count-in). */
export const LEAD_MS = 2500;

export type DashIn = { k: "tap" | "jump"; gen: number; t: number } | { k: "go"; gen: number };
/** A pair as sent: x, v, air, down, combo, best, good, total, hurdle, knocked, fin, fx, fx age (ms), last beats. */
export type PairSnap = [number, number, number, number, number, number, number, number, number, number, number, string, number, [number, number | null, number | null, string][]];
export type DashSnap = {
  k: "s";
  gen: number;
  n: number;
  /** Race index, its race clock (ms) when this snapshot was taken, and the table's time then. */
  ri: number;
  t: number;
  now: number;
  /** Table time when the race clock was 0 (the browser turns its own taps into race times with it). */
  t0: number;
  rest: number;
  pairs: PairSnap[];
  bots: number[];
  pts: number[];
  results: number[][];
  done: boolean;
  cup: boolean;
};

export type DashLive = { gen: number; n: number; cup: Cup; t0: number; at: number; leftBots: number };

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/** The lane a seat runs in (pair 0 in the front lane), and its runner in the race (lane × 2 + 0 near / 1 far). */
export const laneOf = (seat: number) => LANES - 1 - Math.floor(seat / 2);
export const runnerOf = (seat: number) => laneOf(seat) * 2 + (seat % 2);
export const seatOf = (lane: number, who: number) => (LANES - 1 - lane) * 2 + who;

/** Hops plays every seat that has nobody in it (or whose person left). */
function botsFor(n: number, gone: number): number[] {
  return Array.from({ length: LANES }, (_, lane) => {
    let b = 0;
    for (const who of [0, 1]) {
      const seat = seatOf(lane, who);
      if (seat >= n || gone & (1 << seat)) b |= 1 << who;
    }
    return b;
  });
}

function fresh(n: number, now: number, gen: number, seed: number): DashLive {
  const cup = newCup("medium", botsFor(n, 0), seed, GRACE_MS);
  return { gen, n, cup, t0: now + LEAD_MS, at: now + LEAD_MS, leftBots: 0 };
}

export function liveInit(n: number, now: number, seed: number): DashLive {
  return fresh(Math.max(2, Math.min(RUNNERS, n)), now, 1, seed);
}

/** Race clock of the current race at table time `now`. */
const raceNow = (m: DashLive, now: number) => now - m.t0;

export function liveInput(m: DashLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<DashIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || seat < 0 || seat >= m.n || msg.gen !== m.gen) return;
  if (msg.k === "go") {
    // a new cup (only once this one is over)
    if (m.cup.done) Object.assign(m, fresh(m.n, now, m.gen + 1, (m.cup.seed * 31 + 17) >>> 0));
    return;
  }
  if ((msg.k !== "tap" && msg.k !== "jump") || !fin(msg.t) || m.cup.rest > 0 || m.cup.done) return;
  const rt = raceNow(m, now);
  // a press can't be from the future, nor older than the beats still waiting to be judged
  const t = Math.max(rt - GRACE_MS - 400, Math.min(rt + 60, msg.t as number));
  if (msg.k === "tap") tap(m.cup.race, runnerOf(seat), t);
  else jump(m.cup.race, runnerOf(seat), t);
}

/** Step the cup to `now`. `left` = seats whose people have left (Hops takes over their runner). */
export function liveTick(m: DashLive, now: number, left: boolean[]): boolean {
  let gone = 0;
  left.forEach((b, k) => {
    if (b && k < m.n) gone |= 1 << k;
  });
  if (gone !== m.leftBots) {
    m.leftBots = gone;
    setBots(m.cup, botsFor(m.n, gone));
  }
  if (m.cup.done || now < m.at) return false;
  let ended = false;
  for (let i = 0; i < 40 && m.at + 1000 / 60 <= now; i++) {
    m.at += 1000 / 60;
    const r = cupStep(m.cup);
    if (r === "next") m.t0 = m.at;
    if (r === "cup") ended = true;
  }
  // far behind (the table slept): catch up without stepping every frame
  if (now - m.at > 2000) m.at = now;
  return ended;
}

const r1 = (v: number) => Math.round(v * 1000) / 1000;
function pairSnap(p: Pair, t: number): PairSnap {
  return [r1(p.x), r1(p.v), Math.round(p.air), Math.round(p.down), p.combo, p.best, p.good, p.total, p.hurdle, p.knocked, Math.round(p.fin), p.fx, Math.round(t - p.fxAt), p.hist.slice(-4).map((h) => [h.k, h.e[0] === null ? null : Math.round(h.e[0]), h.e[1] === null ? null : Math.round(h.e[1]), h.res])];
}

export function liveSnap(m: DashLive, now: number): DashSnap {
  const c = m.cup;
  return {
    k: "s",
    gen: m.gen,
    n: m.n,
    ri: c.idx,
    t: Math.round(c.race.t),
    now,
    t0: Math.round(m.t0),
    rest: Math.round(c.rest),
    pairs: c.race.pairs.map((p) => pairSnap(p, c.race.t)),
    bots: c.bots,
    pts: c.pts,
    results: c.results,
    done: c.race.done,
    cup: c.done,
  };
}

export const liveView = (m: DashLive) => ({ gen: m.gen, ri: m.cup.idx, cup: m.cup.done });
