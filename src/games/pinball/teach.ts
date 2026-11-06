/**
 * "Teach me" for Pinball: which shot to go for next, and where on which flipper the ball should be
 * when you flip to make it. The shots are traced with the game's own engine (a ball resting on a
 * flipper at a given spot, flipped), so the line Hops draws is where the ball really goes.
 */
import {
  DROP_Y,
  DROPS,
  FLIP,
  HZ,
  LANES,
  LANE_Y,
  MOON_X,
  MOONS,
  PIVOTS,
  R,
  RAMPS,
  WHIRL,
  cos,
  missionOf,
  newBall,
  newGame,
  sin,
  step,
  whirlOpen,
  type Game,
} from "./engine";

export type Goal =
  | "jackpot"
  | "relight"
  | "lock"
  | "drops"
  | "bay"
  | "light"
  | "moon"
  | "orbit"
  | "lanes"
  | "final";
export type Aim = {
  goal: Goal;
  /** What to hit. */
  target: { x: number; y: number };
  /** Which flipper, and the spot on it (table units) where the ball should be when you flip. */
  f: 0 | 1;
  spot: { x: number; y: number };
  /** The shot's path up to where it reaches the target. */
  path: [number, number][];
};

type Shot = {
  f: 0 | 1;
  u: number;
  spot: { x: number; y: number };
  path: [number, number][];
};
let shots: Shot[] | null = null;

/** Where a ball rests on top of the resting flipper f at fraction u of its length. */
function spotOn(f: number, u: number) {
  const pv = PIVOTS[f];
  const a = f ? Math.PI - FLIP.rest : FLIP.rest;
  const d = u * FLIP.L;
  const rad = FLIP.r1 + (FLIP.r2 - FLIP.r1) * u + R + 0.3;
  // the side of the flipper that faces up
  const nx = f ? -sin(a) : sin(a);
  const ny = f ? cos(a) : -cos(a);
  return { x: pv.x + cos(a) * d + nx * rad, y: pv.y + sin(a) * d + ny * rad };
}

function trace(): Shot[] {
  const out: Shot[] = [];
  for (const f of [0, 1] as const) {
    for (let u = 0.12; u <= 0.95; u += 0.06) {
      const g = newGame("medium", 7);
      const spot = spotOn(f, u);
      // the Whirlpool open, so shots into it are traced to the hole
      g.drops = [true, true, true];
      g.balls = [newBall(spot.x, spot.y)];
      const path: [number, number][] = [[spot.x, spot.y]];
      for (let k = 1; k <= HZ * 1.1 && g.balls.length; k++) {
        step(g, f ? 2 : 1, 0);
        g.ev.length = 0;
        const b = g.balls[0];
        if (b && k % 6 === 0) path.push([b.x, b.y]);
        if (b?.held || (b && b.ramp >= 0 && b.rs > 60)) break;
      }
      out.push({ f, u, spot, path });
    }
  }
  return out;
}

/** The mouths of the ramps, the right orbit and the Whirlpool: what the shots aim at. */
const BAY = { x: (RAMPS[0].mouth.x0 + RAMPS[0].mouth.x1) / 2, y: RAMPS[0].mouth.y - 6 };
const LIGHT = { x: (RAMPS[1].mouth.x0 + RAMPS[1].mouth.x1) / 2, y: RAMPS[1].mouth.y - 6 };
const ORBIT = { x: 476, y: 520 };
type P = { x: number; y: number };
const some = (l: (P | null)[]) => l.filter((p): p is P => !!p);

/** The next thing worth shooting for, from what's lit on the table and the current mission. */
export function goalOf(g: Game): { goal: Goal; targets: P[] } {
  if (g.multiball && g.jackpotLit) return { goal: "jackpot", targets: [WHIRL] };
  if (g.multiball) return { goal: "relight", targets: [LIGHT, BAY] };
  const drops = some(DROPS.map((x, i) => (g.drops[i] ? null : { x, y: DROP_Y + 12 })));
  const moons = some(MOONS.map((y, i) => (g.moon[i] ? null : { x: MOON_X - 12, y })));
  switch (missionOf(g)) {
    case "lanes":
      return {
        goal: "lanes",
        targets: some(LANES.map((x, i) => (g.lanes[i] ? null : { x, y: LANE_Y + 40 }))),
      };
    case "bay":
      return { goal: "bay", targets: [BAY] };
    case "lock":
      return whirlOpen(g) ? { goal: "lock", targets: [WHIRL] } : { goal: "drops", targets: drops };
    case "light":
      return { goal: "light", targets: [LIGHT] };
    case "moon":
      return { goal: "moon", targets: moons.length ? moons : [{ x: MOON_X - 12, y: MOONS[0] }] };
    default:
      return { goal: "final", targets: [BAY, LIGHT, ORBIT, ...(whirlOpen(g) ? [WHIRL] : [])] };
  }
}

/** The best shot for the next goal: the flipper spot whose traced path passes closest to a target. */
export function coach(g: Game): Aim | null {
  shots ??= trace();
  const { goal, targets } = goalOf(g);
  let best: {
    d: number;
    s: Shot;
    t: { x: number; y: number };
    upto: number;
  } | null = null;
  for (const s of shots)
    for (const t of targets)
      s.path.forEach(([x, y], i) => {
        const d = (x - t.x) ** 2 + (y - t.y) ** 2;
        if (!best || d < best.d) best = { d, s, t, upto: i };
      });
  if (!best) return null;
  const b = best as {
    d: number;
    s: Shot;
    t: { x: number; y: number };
    upto: number;
  };
  return {
    goal,
    target: b.t,
    f: b.s.f,
    spot: b.s.spot,
    path: b.s.path.slice(0, b.upto + 1),
  };
}

/** A ball is at (or rolling through) the flipper spot: flip now. */
export function flipNow(g: Game, aim: Aim): boolean {
  return g.balls.some(
    (b) =>
      !b.held &&
      b.ramp < 0 &&
      (b.x - aim.spot.x) ** 2 + (b.y - aim.spot.y) ** 2 < 22 * 22 &&
      b.vy > -210,
  );
}
