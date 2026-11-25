/**
 * Builds a level's track from a list of pieces, left to right. The physics only sees the outline (`segs`);
 * `deco` tells the scene what to draw there (wooden ramps on legs, crates, barrels, logs).
 *
 * Only exact arithmetic here (+ − × ÷, dsin/dcos, polynomials): Math.sin, Math.cos, Math.acos and ** give answers
 * that differ in the last digit between JS engines (and between versions of one engine), and the physics is chaotic
 * enough that one such digit sends a recorded run (Hops' ghost, a Challenge replayed on the table) into a crash.
 */
import type { Deco, Level, Seg } from "./engine";
import { dcos, dsin } from "../minigolf/lake/dmath";

export type Piece =
  | ["flat", number] // length
  | ["bumps", number, number, number] // count, height, width each
  | ["hill", number, number] // length, rise (− = down)
  | ["kicker", number, number] // wooden ramp: length, height; ends in a lip with nothing under it
  | ["gap", number, number?] // pit: width, depth (default 3.5); the ground carries on at the level before the kicker
  | ["landing", number, number] // wooden ramp down from height to the ground: length, height
  | ["table", number, number, number] // tabletop: up length, top length, height (dirt)
  | ["crate", number, number] // box: width, height
  | ["barrel"] // a lying barrel to hop
  | ["log", number] // a log of this radius
  | ["step", number] // straight step up (+) or down (−)
  | ["flag"];

export type LevelSpec = { id: string; world: number; par: [number, number]; pieces: Piece[] };

const RES = 0.5;

export function buildLevel(spec: LevelSpec): Level {
  const segs: Seg[] = [];
  const deco: Deco[] = [];
  const flags: number[] = [];
  let x = -12;
  let y = 0;
  let base = 0; // ground level the next gap returns to
  /** The dirt the scene draws (ramps, crates and barrels stand on it; pits cut into it). */
  const dirt: [number, number][] = [[-12, 0]];
  /** Wooden surfaces (ramps, planks), each a run of points. */
  const wood: [number, number][][] = [];
  let run: [number, number][] | null = null;
  /** dy: where the dirt is under this point (ramps); undefined = the point itself is dirt */
  const line = (x2: number, y2: number, k = 0, dy?: number) => {
    segs.push({ ax: x, ay: y, bx: x2, by: y2, k });
    if (k === 1) {
      if (!run) wood.push((run = [[x, y]]));
      run.push([x2, y2]);
    } else run = null;
    if (k !== 2) dirt.push([x2, dy ?? y2]);
    x = x2;
    y = y2;
  };
  // a wall at the left edge so nobody rides off the start backwards
  segs.push({ ax: x, ay: y + 8, bx: x, by: y, k: 0 });
  line(0, 0);
  for (const p of spec.pieces) {
    switch (p[0]) {
      case "flat":
        line(x + p[1], y);
        base = y;
        break;
      case "bumps": {
        const [, n, h, w] = p;
        for (let i = 0; i < n; i++) {
          const x0 = x;
          const y0 = y;
          const steps = Math.max(4, Math.round(w / RES));
          for (let j = 1; j <= steps; j++) {
            const t = j / steps;
            // rounded humps with rounded dips between them (a sine to a power met in sharp notches narrower than a
            // wheel: the bike hung over a saw blade)
            line(x0 + w * t, y0 + h * (0.5 - 0.5 * dcos(2 * Math.PI * t)));
          }
        }
        base = y;
        break;
      }
      case "hill": {
        const [, len, rise] = p;
        const x0 = x;
        const y0 = y;
        const steps = Math.max(4, Math.round(len / RES));
        for (let j = 1; j <= steps; j++) {
          const t = j / steps;
          line(x0 + len * t, y0 + rise * (0.5 - 0.5 * dcos(Math.PI * t)));
        }
        base = y;
        break;
      }
      case "kicker": {
        const [, len, h] = p;
        const x0 = x;
        const y0 = y;
        base = y0;
        const steps = Math.max(4, Math.round(len / RES));
        for (let j = 1; j <= steps; j++) {
          const t = j / steps;
          // flat at the foot, steepest at the lip (slope 1.7 × h / len)
          line(x0 + len * t, y0 + h * t * t * (1.3 - 0.3 * t), 1, y0);
        }
        deco.push({ kind: "kicker", x: x0, y: y0, w: len, h });
        break;
      }
      case "gap": {
        const [, w, depth = 3.5] = p;
        const floor = base - depth;
        // the pit's floor is k 5: a wheel down there ends the try (back to the flag), as nobody can ride out of it
        line(x, floor);
        line(x + w, floor, 5);
        line(x, base);
        break;
      }
      case "landing": {
        const [, len, h] = p;
        const x0 = x;
        const y0 = base;
        line(x, y0 + h, 0, y0);
        // a short level deck on top: a bike that only just makes it rests its back wheel there and rides on,
        // instead of hanging on the ramp's top corner
        const lip = 0.9;
        line(x0 + lip, y0 + h, 1, y0);
        const steps = Math.max(4, Math.round((len - lip) / RES));
        for (let j = 1; j <= steps; j++) {
          const t = j / steps;
          const u = 1 - t;
          // steepest at the top (slope 1.25 × h / its length), easing out flat onto the ground
          line(x0 + lip + (len - lip) * t, y0 + h * u * u * (1.75 - 0.75 * u), 1, y0);
        }
        deco.push({ kind: "landing", x: x0, y: y0, w: len, h });
        base = y;
        break;
      }
      case "table": {
        const [, up, top, h] = p;
        const x0 = x;
        const y0 = y;
        let steps = Math.round(up / RES);
        for (let j = 1; j <= steps; j++) line(x0 + (up * j) / steps, y0 + h * (0.5 - 0.5 * dcos((Math.PI * j) / steps)));
        line(x + top, y);
        const x1 = x;
        const down = up * 1.6;
        steps = Math.round(down / RES);
        for (let j = 1; j <= steps; j++) line(x1 + (down * j) / steps, y0 + h - h * (0.5 - 0.5 * dcos((Math.PI * j) / steps)));
        base = y;
        break;
      }
      case "crate": {
        // a crate stack with a plank leaning on it: ride up the plank, drop off the far side
        const [, w, h] = p;
        const y0 = y;
        const ramp = h * 2.4;
        const x0 = x;
        line(x0 + ramp, y0 + h, 1, y0);
        line(x + w, y, 2);
        const x1 = x;
        segs.push({ ax: x1, ay: y0 + h, bx: x1, by: y0, k: 2 });
        dirt.push([x1, y0]);
        x = x1;
        y = y0;
        deco.push({ kind: "crate", x: x0 + ramp, y: y0, w, h });
        deco.push({ kind: "bridge", x: x0, y: y0, w: ramp, h });
        line(x + 0.4, y0);
        break;
      }
      case "barrel":
      case "log": {
        // a lying barrel or log, a quarter sunk into the dirt: an arc above the ground
        const r = p[0] === "barrel" ? 0.42 : p[1];
        const y0 = y;
        const sink = 0.25;
        const half = 1.8234765819369754; // acos(−sink), angle from the top to where the arc meets the ground (written out: acos isn't exact everywhere)
        const cx = x + 0.8 + r * dsin(half);
        const cy = y0 - r * -sink;
        line(cx - r * dsin(half), y0);
        const n = 12;
        for (let j = 0; j < n; j++) {
          const a0 = Math.PI / 2 + half - (2 * half * j) / n;
          const a1 = Math.PI / 2 + half - (2 * half * (j + 1)) / n;
          segs.push({
            ax: cx + r * dcos(a0),
            ay: cy + r * dsin(a0),
            bx: cx + r * dcos(a1),
            by: cy + r * dsin(a1),
            k: p[0] === "barrel" ? 3 : 4,
          });
        }
        x = cx + r * dsin(half);
        deco.push({ kind: p[0], x: cx - r, y: cy - r, w: 2 * r, h: 2 * r });
        line(x + 0.8, y0);
        break;
      }
      case "step": {
        // a step up is a short steep bank, not a wall: a wheel at a standstill (after a flag) can still climb it
        line(p[1] > 0 ? x + 0.55 : x, y + p[1]);
        line(x + 0.4, y);
        base = y;
        break;
      }
      case "flag":
        flags.push(x);
        break;
    }
  }
  line(x + 14, y);
  const finish = x - 8;
  segs.push({ ax: x, ay: y, bx: x, by: y + 8, k: 0 });
  return { id: spec.id, world: spec.world, segs, start: 0.5, flags, finish, par: spec.par, deco, dirt, wood };
}
