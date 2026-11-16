import { landPlank, type Game } from "./engine";
import type { Pose } from "./live";

/**
 * Online: plays the partner (body k) on this device from their latest report. Their plank landings are replayed
 * here (same plank, same spot, same speed), so a landing that throws you is worked out on your own device with no
 * guessing; otherwise the partner is eased to where the report says they are now (a big gap snaps).
 * Returns the landing count seen so far.
 */
export function followPartner(g: Game, k: number, rep: Pose, age: number, seen: number): number {
  const them = g.p[k];
  them.face = rep.f;
  them.out = 0;
  if (rep.ln > seen) {
    if (rep.pl >= 0 && rep.pl < g.planks.length) {
      them.vy = -rep.lv;
      them.slam = false;
      landPlank(g, them, rep.pl, rep.ps);
    }
    return rep.ln;
  }
  if (rep.pl >= 0 && them.on?.k === "plank" && them.on.i === rep.pl) {
    them.on.s += (rep.ps - them.on.s) * 0.3;
    return seen;
  }
  const tx = rep.x + rep.vx * age;
  const ty = rep.y + (rep.g ? 0 : rep.vy * age);
  const gap = Math.hypot(tx - them.x, ty - them.y);
  if (them.on?.k === "plat" && rep.g && rep.pl < 0 && gap < 1.5) {
    them.x += (tx - them.x) * 0.3;
    return seen;
  }
  if (them.on && (gap > 0.5 || (them.on.k === "plank" && rep.pl < 0))) them.on = null;
  if (!them.on) {
    const e = gap > 3 ? 1 : 0.3;
    them.x += (tx - them.x) * e;
    them.y += (ty - them.y) * e;
    them.vx = rep.vx;
    them.vy = rep.vy;
  }
  return seen;
}
