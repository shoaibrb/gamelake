/**
 * "Teach me" for Pinball: which shot to go for next, and where on which flipper the ball should be
 * when you flip to make it. The shots are traced with the game's own engine (a ball resting on a
 * flipper at a given spot, flipped), so the line Hops draws is where the ball really goes.
 */
import {
  DROP_Y,
  DROPS,
  FLIP,
  HOP_X,
  HOPS,
  HZ,
  LANES,
  LANE_Y,
  PIVOTS,
  R,
  SAUCER,
  cos,
  newGame,
  sin,
  step,
  type Game,
} from "./engine";

export type Goal = "mb" | "jackpot" | "orbit" | "hop" | "lanes" | "drops";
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
      g.balls = [
        {
          x: spot.x,
          y: spot.y,
          vx: 0,
          vy: 0,
          held: 0,
          noCap: 0,
          auto: -1,
          still: 0,
          over: 0,
        },
      ];
      const path: [number, number][] = [[spot.x, spot.y]];
      for (let k = 1; k <= HZ * 0.9 && g.balls.length; k++) {
        step(g, f ? 2 : 1, 0);
        g.ev.length = 0;
        const b = g.balls[0];
        if (b && k % 6 === 0) path.push([b.x, b.y]);
        if (b?.held) break;
      }
      out.push({ f, u, spot, path });
    }
  }
  return out;
}

/** The next thing worth shooting for, from what's lit on the table. */
export function goalOf(g: Game): {
  goal: Goal;
  targets: { x: number; y: number }[];
} {
  if (g.multiball && g.jackpotLit)
    return { goal: "jackpot", targets: [SAUCER] };
  if (g.multiball)
    return {
      goal: "orbit",
      targets: [
        { x: 31, y: 330 },
        { x: 337, y: 340 },
      ],
    };
  if (g.mbLit) return { goal: "mb", targets: [SAUCER] };
  const hops = HOPS.map((y, i) =>
    g.hop[i] ? null : { x: HOP_X + 10, y },
  ).filter((p): p is { x: number; y: number } => !!p);
  const drops = DROPS.map((x, i) =>
    g.drops[i] ? null : { x, y: DROP_Y + 10 },
  ).filter((p): p is { x: number; y: number } => !!p);
  // the kickbacks first when they're out (they save balls), then the multiplier, then multiball
  if (!g.kick[0] && !g.kick[1] && drops.length)
    return { goal: "drops", targets: drops };
  if (g.mult < 3 && !g.lanes.every(Boolean))
    return {
      goal: "lanes",
      targets: LANES.map((x, i) =>
        g.lanes[i] ? null : { x, y: LANE_Y + 30 },
      ).filter((p): p is { x: number; y: number } => !!p),
    };
  if (hops.length) return { goal: "hop", targets: hops };
  if (drops.length) return { goal: "drops", targets: drops };
  return { goal: "lanes", targets: LANES.map((x) => ({ x, y: LANE_Y + 30 })) };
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
      (b.x - aim.spot.x) ** 2 + (b.y - aim.spot.y) ** 2 < 16 * 16 &&
      b.vy > -150,
  );
}
