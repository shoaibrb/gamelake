/**
 * Hops' air hockey: where his mallet goes each tick.
 *
 * He reads the puck a little late (his reaction time), predicts its path off the rails, and either
 * guards the line between the puck and his goal, meets a puck that's coming at him, or lines up
 * behind a slow puck on his side and drives through it towards a target (straight, or off a rail on
 * Hard). Easy Hops is slow, late and aims loosely, so a young player wins; Hard Hops is quick and sharp.
 *
 * Written for either seat, so the tuning scripts can play Hops against Hops.
 */
import {
  GOAL_W,
  H,
  MALLET_R,
  PUCK_R,
  W,
  predict,
  focusPuck,
  speedOf,
  type Level,
  type Puck,
  type State,
} from "./engine";

export type BotParams = {
  /** Mallet top speed, units/s. */
  speed: number;
  /** Reaction time, seconds (how old the puck he "sees" is). */
  react: number;
  /** Aim error at the goal line, units (random spread). */
  err: number;
  /** How far out from his goal he guards. */
  guard: number;
  /** Strikes slow pucks on his side this eagerly (0–1). */
  attack: number;
  /** Uses rail (bank) shots. */
  banks: boolean;
  /** How hard he follows through, units past the puck. */
  drive: number;
  /** Chance per second that he drifts for a moment (Easy's daydreams). */
  dream: number;
  /** How many rail bounces he can read ahead when blocking (0: only straight lines). */
  reads: number;
  /** How far off his block can be, units (fixed per incoming shot). */
  miss: number;
};

export const BOT: Record<Level, BotParams> = {
  easy: {
    speed: 580,
    react: 0.3,
    err: 160,
    guard: 65,
    attack: 0.55,
    banks: false,
    drive: 40,
    dream: 0.16,
    reads: 0,
    miss: 85,
  },
  medium: {
    speed: 920,
    react: 0.2,
    err: 85,
    guard: 105,
    attack: 0.8,
    banks: false,
    drive: 80,
    dream: 0.05,
    reads: 1,
    miss: 45,
  },
  hard: {
    speed: 1500,
    react: 0.09,
    err: 35,
    guard: 125,
    attack: 1,
    banks: true,
    drive: 120,
    dream: 0,
    reads: 2,
    miss: 20,
  },
};

/** A rival's play by the band of the level on their badge (shared/band.ts): the in-between bands sit halfway. */
export function botForBand(band: number): BotParams {
  const at = (a: BotParams, b: BotParams, k: number): BotParams => ({
    speed: a.speed + (b.speed - a.speed) * k,
    react: a.react + (b.react - a.react) * k,
    err: a.err + (b.err - a.err) * k,
    guard: a.guard + (b.guard - a.guard) * k,
    attack: a.attack + (b.attack - a.attack) * k,
    banks: k < 0.5 ? a.banks : b.banks,
    drive: a.drive + (b.drive - a.drive) * k,
    dream: a.dream + (b.dream - a.dream) * k,
    reads: Math.round(a.reads + (b.reads - a.reads) * k),
    miss: a.miss + (b.miss - a.miss) * k,
  });
  if (band <= 0) return BOT.easy;
  if (band === 1) return at(BOT.easy, BOT.medium, 0.5);
  if (band === 2) return BOT.medium;
  if (band === 3) return at(BOT.medium, BOT.hard, 0.5);
  return BOT.hard;
}

export type Bot = {
  seat: 0 | 1;
  p: BotParams;
  /** Recent puck positions, newest last (his "eyes" lag behind by `react`). */
  seen: Puck[];
  /** The shot he's lining up: a point on the far goal line. */
  target: { x: number; y: number } | null;
  /** Ticks left of a daydream. */
  dreaming: number;
  /** Decided once each time the puck comes over: go for it, or keep guarding until it slows. */
  strike: boolean | null;
  /** Ticks spent lining up the current shot. */
  lining: number;
  /** The block error for the shot coming in (re-rolled for each new shot). */
  missBy: number;
  missFor: number;
  rand: () => number;
};

export function newBot(
  seat: 0 | 1,
  p: BotParams,
  rand: () => number = Math.random,
): Bot {
  return {
    seat,
    p,
    seen: [],
    target: null,
    dreaming: 0,
    strike: null,
    lining: 0,
    missBy: 0,
    missFor: -1,
    rand,
  };
}

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/**
 * Hops' wish for this tick: the point his mallet heads for. Call once per 120 Hz tick; it also sets
 * the mallet's top speed.
 */
export function botTarget(bot: Bot, st: State): { x: number; y: number } {
  const seat = bot.seat;
  const me = st.m[seat];
  me.speed = bot.p.speed;
  bot.seen.push({ ...focusPuck(st, seat) });
  const lag = Math.max(1, Math.round(bot.p.react * 120));
  if (bot.seen.length > lag + 1) bot.seen.splice(0, bot.seen.length - lag - 1);
  const raw = bot.seen[0];
  // what he sees is old: carry it forward by the lag he knows he has (better players read ahead better)
  const ahead = lag / 120;
  const seenP = predict(raw, Math.min(ahead, 0.3)).at(-1) ?? raw;
  const p: Puck = { spin: raw.spin, power: 0, ...seenP };

  // y measured from Hops' own goal line, so the logic is the same for either seat
  const fromGoal = (y: number) => (seat === 1 ? y : H - y);
  const toY = (d: number) => (seat === 1 ? d : H - d);
  const goalX = W / 2;
  const home = { x: goalX, y: toY(bot.p.guard) };

  if (st.rest > 0) {
    bot.target = null;
    bot.lining = 0;
    return home;
  }
  if (bot.dreaming > 0) {
    bot.dreaming--;
    return { x: me.x, y: me.y };
  }
  if (bot.p.dream && bot.rand() < bot.p.dream / 120)
    bot.dreaming = Math.round(30 + bot.rand() * 40);

  // just hit it: line up afresh next time
  if (st.last === seat && st.idle < 2) {
    bot.lining = 0;
    bot.target = null;
  }
  const myHalf = fromGoal(p.y) < H / 2;
  // velocity towards my goal (positive = coming at me)
  const toward = seat === 1 ? -p.vy : p.vy;
  const speed = speedOf(p);

  // 1) a puck racing towards my goal: get in its way on my guard line
  if (toward > 120) {
    // he reads the path only as far as he can: Easy Hops can't follow a bank shot
    const path = predict(p, 1.2, 1 / 60, bot.p.reads);
    const lineY = bot.p.guard;
    const cross = path.find((q) => fromGoal(q.y) <= lineY + PUCK_R);
    const shot = st.hits[0] + st.hits[1] + st.score[0] + st.score[1];
    if (bot.missFor !== shot) {
      bot.missFor = shot;
      bot.missBy = (bot.rand() * 2 - 1) * bot.p.miss;
    }
    if (cross && Math.abs(cross.x - goalX) < GOAL_W / 2 + 120) {
      bot.target = null;
      // stand a touch in front, between the crossing and the middle of the goal
      const x = cross.x * 0.8 + goalX * 0.2 + bot.missBy;
      return { x, y: toY(lineY) };
    }
  } else bot.missFor = -1;

  // 2) a slow or leaving puck on my side: strike it
  const meFromGoal = fromGoal(me.y);
  const pFromGoal = fromGoal(p.y);
  if (!myHalf) bot.strike = null;
  else if (bot.strike === null) bot.strike = bot.rand() < bot.p.attack;
  if (myHalf && (speed < 300 || bot.strike)) {
    if (!bot.target) bot.target = chooseShot(bot, st, p);
    const t = bot.target;
    // a puck between me and my own goal: go round it first (never knock it in yourself)
    if (pFromGoal < meFromGoal + 4) {
      const side = p.x > W / 2 ? -1 : 1;
      return {
        x: p.x + side * (MALLET_R + PUCK_R + 10),
        y: toY(Math.max(MALLET_R, pFromGoal - MALLET_R - PUCK_R)),
      };
    }
    const dx = t.x - p.x;
    const dy = t.y - p.y;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    // the spot behind the puck, kept on my half (a puck by the rail or the centre line can't be
    // reached square on, so he settles for the nearest spot)
    const bx = clamp(
      p.x - ux * (MALLET_R + PUCK_R + 14),
      MALLET_R,
      W - MALLET_R,
    );
    const by = toY(
      clamp(
        fromGoal(p.y - uy * (MALLET_R + PUCK_R + 14)),
        MALLET_R,
        H / 2 - MALLET_R,
      ),
    );
    const off = Math.hypot(bx - me.x, by - me.y);
    bot.lining++;
    if (off > 26 && bot.lining < 120 * 1.2) return { x: bx, y: by };
    // lined up (or tired of waiting): drive through the puck
    if (off <= 26 || bot.lining >= 120 * 1.2)
      bot.lining = Math.max(bot.lining, 120 * 1.2);
    const tx = p.x - me.x;
    const ty = p.y - me.y;
    const td = Math.hypot(tx, ty) || 1;
    return {
      x: p.x + (tx / td) * bot.p.drive,
      y: p.y + (ty / td) * bot.p.drive,
    };
  }

  bot.lining = 0;
  // 3) otherwise guard the line between the puck and the middle of my goal
  bot.target = null;
  const gx = goalX;
  const gy = toY(0);
  const dx = p.x - gx;
  const dy = p.y - gy;
  const d = Math.hypot(dx, dy) || 1;
  const r = bot.p.guard;
  return {
    x: clamp(gx + (dx / d) * r, MALLET_R, W - MALLET_R),
    y: gy + (dy / d) * r,
  };
}

/** Pick a point to shoot at: the open side of the opponent's goal, straight or off a rail. */
function chooseShot(bot: Bot, st: State, p: Puck): { x: number; y: number } {
  const opp = st.m[bot.seat === 0 ? 1 : 0];
  const goalY = bot.seat === 1 ? H : 0;
  const err = (bot.rand() * 2 - 1) * bot.p.err;
  // aim away from where the defender stands
  const open = opp.x < W / 2 ? W / 2 + GOAL_W * 0.28 : W / 2 - GOAL_W * 0.28;
  const straight = { x: open + err, y: goalY };
  if (!bot.p.banks) return straight;
  // a bank off the rail on the far side from the defender, if the straight line is blocked
  const blocked = distToSegment(opp, p, straight) < MALLET_R + PUCK_R + 6;
  if (!blocked && bot.rand() < 0.6) return straight;
  const wallX = opp.x < W / 2 ? W - PUCK_R : PUCK_R;
  // mirror the goal across the rail: aiming at the mirror makes the puck bounce into the goal
  return { x: 2 * wallX - (W / 2 + err * 0.4), y: goalY };
}

export function distToSegment(
  c: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number },
) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const l2 = abx * abx + aby * aby || 1;
  const t = clamp(((c.x - a.x) * abx + (c.y - a.y) * aby) / l2, 0, 1);
  return Math.hypot(a.x + abx * t - c.x, a.y + aby * t - c.y);
}
