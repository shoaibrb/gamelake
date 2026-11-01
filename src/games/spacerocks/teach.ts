import { ROCK_R, SAUCER_R, SHIP_R, wrapD, type State } from "./engine";
import type { TipKind } from "./strings";

/** Shot speed in world units per tick (engine SHOT_V), for working out where to aim. */
const SHOT_V = 11;

export type Tip = {
  kind: TipKind;
  /** What to watch: drawn as a ring (world coordinates). */
  target: { x: number; y: number; r: number } | null;
  /** Where to shoot so the shot meets it, relative to the ship (may be off the visible sky). */
  aim: { dx: number; dy: number } | null;
};

/** Where a shot fired now meets something at (px, py) moving (vx, vy) relative to the ship. */
function intercept(
  px: number,
  py: number,
  vx: number,
  vy: number,
): { dx: number; dy: number } {
  const a = vx * vx + vy * vy - SHOT_V * SHOT_V;
  const b = 2 * (px * vx + py * vy);
  const c = px * px + py * py;
  let t = 0;
  if (Math.abs(a) < 1e-6) t = b !== 0 ? -c / b : 0;
  else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const r1 = (-b - Math.sqrt(disc)) / (2 * a);
      const r2 = (-b + Math.sqrt(disc)) / (2 * a);
      t = [r1, r2].filter((x) => x > 0).sort((x, y) => x - y)[0] ?? 0;
    }
  }
  return { dx: px + vx * t, dy: py + vy * t };
}

/**
 * Hop's coaching for the sky as it is now: the rock about to hit you comes first, then a saucer,
 * then flying too fast, then simply the best rock to shoot next.
 */
export function coach(st: State): Tip | null {
  const sh = st.ship;
  if (sh.dead || st.over) return null;
  // the rock that will come closest soonest
  type Cand = {
    t: number;
    x: number;
    y: number;
    r: number;
    px: number;
    py: number;
    vx: number;
    vy: number;
  };
  let threat: Cand | null = null;
  let nearest: Cand | null = null;
  let nearD = Infinity;
  for (const r of st.rocks) {
    const px = wrapD(sh.x, r.x);
    const py = wrapD(sh.y, r.y);
    const vx = r.vx - sh.vx;
    const vy = r.vy - sh.vy;
    const v2 = vx * vx + vy * vy;
    const t = v2 > 0 ? Math.max(0, -(px * vx + py * vy) / v2) : 0;
    const cx = px + vx * t;
    const cy = py + vy * t;
    const R = ROCK_R[r.size] + SHIP_R + 30;
    const c: Cand = { t, x: r.x, y: r.y, r: ROCK_R[r.size], px, py, vx, vy };
    if (cx * cx + cy * cy < R * R && t < 130 && (!threat || t < threat.t))
      threat = c;
    const d = px * px + py * py;
    // the next rock to shoot: close ones first, big ones count as a bit closer
    const score = d / (r.size === 3 ? 1.4 : 1);
    if (score < nearD) {
      nearD = score;
      nearest = c;
    }
  }
  if (threat)
    return {
      kind: "threat",
      target: { x: threat.x, y: threat.y, r: threat.r + 10 },
      aim: intercept(threat.px, threat.py, threat.vx, threat.vy),
    };
  const sc = st.saucer;
  if (sc) {
    const px = wrapD(sh.x, sc.x);
    const py = wrapD(sh.y, sc.y);
    return {
      kind: "saucer",
      target: {
        x: sc.x,
        y: sc.y,
        r: SAUCER_R[sc.small ? "small" : "big"] + 12,
      },
      aim: intercept(px, py, sc.vx - sh.vx, sc.vy - sh.vy),
    };
  }
  if (sh.vx * sh.vx + sh.vy * sh.vy > 5.2 * 5.2)
    return { kind: "slow", target: null, aim: null };
  if (nearest)
    return {
      kind: "aim",
      target: { x: nearest.x, y: nearest.y, r: nearest.r + 10 },
      aim: intercept(nearest.px, nearest.py, nearest.vx, nearest.vy),
    };
  return { kind: "safe", target: null, aim: null };
}
