/**
 * "Teach me": Hops looks at the table from seat 0's side and suggests one thing to do now: where to
 * stand to defend, or which shot to take (straight past him, or a bank off a rail when he's blocking
 * the middle). The page draws the spot (a faint lily pad) and the puck's path; `kind` picks the
 * one-line reason.
 */
import { distToSegment } from "./ai";
import {
  GOAL_W,
  H,
  MALLET_R,
  PUCK_R,
  W,
  predict,
  speedOf,
  type State,
} from "./engine";

export type TipKind =
  "defend" | "block" | "straight" | "bank" | "around" | "reach";
export type Tip = {
  kind: TipKind;
  /** Where to put your lily pad (a ring on the table). */
  spot: { x: number; y: number };
  /** The pearl's path for a shot: from the pearl, via a rail for a bank, into the goal. */
  path: { x: number; y: number }[] | null;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
/** Where seat 0 may stand. */
const Y0 = H / 2 + MALLET_R;
const Y1 = H - MALLET_R;
const GUARD = 115;

export function coach(st: State): Tip | null {
  if (st.rest > 0 || st.winner !== null) return null;
  const p = st.puck;
  const me = st.m[0];
  const v = speedOf(p);
  const goal = { x: W / 2, y: H };

  // coming at you: block where it crosses your guard line
  if (p.vy > 220) {
    const path = predict(p, 1.5);
    const cross = path.find((q) => q.y >= H - GUARD - PUCK_R);
    if (cross && Math.abs(cross.x - W / 2) < GOAL_W / 2 + 110) {
      return {
        kind: "block",
        spot: {
          x: clamp(cross.x * 0.8 + (W / 2) * 0.2, MALLET_R, W - MALLET_R),
          y: H - GUARD,
        },
        path: null,
      };
    }
  }

  // on Hops' side (or flying away): guard the line between the pearl and your goal
  if (p.y < H / 2 + PUCK_R || p.vy < -250) {
    const dx = p.x - goal.x;
    const dy = p.y - goal.y;
    const d = Math.hypot(dx, dy) || 1;
    return {
      kind: "defend",
      spot: {
        x: clamp(goal.x + (dx / d) * GUARD, MALLET_R, W - MALLET_R),
        y: clamp(goal.y + (dy / d) * GUARD, Y0, Y1),
      },
      path: null,
    };
  }

  // the pearl is between you and your own goal: go round it
  if (p.y > me.y + 6 && v < 500) {
    const side = p.x > W / 2 ? -1 : 1;
    return {
      kind: "around",
      spot: {
        x: clamp(p.x + side * (MALLET_R + PUCK_R + 12), MALLET_R, W - MALLET_R),
        y: clamp(p.y + MALLET_R + PUCK_R, Y0, Y1),
      },
      path: null,
    };
  }

  // your side and slow enough to hit: pick a shot
  const shot = bestShot(st);
  const dir = { x: shot.path[1].x - p.x, y: shot.path[1].y - p.y };
  const dl = Math.hypot(dir.x, dir.y) || 1;
  const back = MALLET_R + PUCK_R + 26;
  const spot = {
    x: clamp(p.x - (dir.x / dl) * back, MALLET_R, W - MALLET_R),
    y: clamp(p.y - (dir.y / dl) * back, Y0, Y1),
  };
  // already lined up behind it: the advice is how to hit, not where to stand
  const lined = Math.hypot(spot.x - me.x, spot.y - me.y) < 30;
  return {
    kind: lined && shot.kind === "straight" ? "reach" : shot.kind,
    spot,
    path: shot.path,
  };
}

/** The clearest shot from the pearl: straight at either side of the goal, or off either rail. */
export function bestShot(st: State): {
  kind: "straight" | "bank";
  path: { x: number; y: number }[];
} {
  const p = st.puck;
  const hop = st.m[1];
  const options: {
    kind: "straight" | "bank";
    path: { x: number; y: number }[];
    clear: number;
  }[] = [];
  for (const gx of [W / 2 - GOAL_W * 0.28, W / 2, W / 2 + GOAL_W * 0.28]) {
    const g = { x: gx, y: 0 };
    options.push({
      kind: "straight",
      path: [{ x: p.x, y: p.y }, g],
      clear: distToSegment(hop, p, g),
    });
  }
  for (const wallX of [PUCK_R, W - PUCK_R]) {
    // aim at the goal's mirror image behind the rail: the bounce lands in the real goal
    const g = { x: W / 2, y: 0 };
    const mx = 2 * wallX - g.x;
    const t = (wallX - p.x) / (mx - p.x);
    if (!(t > 0.05 && t < 0.95)) continue;
    const bounce = { x: wallX, y: p.y + (g.y - p.y) * t };
    if (bounce.y < 40) continue;
    const clear = Math.min(
      distToSegment(hop, p, bounce),
      distToSegment(hop, bounce, g),
    );
    options.push({
      kind: "bank",
      path: [{ x: p.x, y: p.y }, bounce, g],
      clear,
    });
  }
  // prefer straight when it's open enough; a bank only when it's clearly better
  options.sort(
    (a, b) =>
      b.clear +
      (b.kind === "straight" ? 30 : 0) -
      (a.clear + (a.kind === "straight" ? 30 : 0)),
  );
  const best = options[0];
  return { kind: best.kind, path: best.path };
}
