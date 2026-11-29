// The keeper: his clips (set, shuffle, catch, two dives each way, two low saves, the scoop, the leap, the defeat), the aim that
// bends a dive so his gloves meet the point you chose, and his body as capsules read from the skeleton for the ball to hit.
import * as THREE from "three";
import { Actor } from "./actor";
import type { Act, Part, V3 } from "../engine";

export type Move = "catch" | "jump" | "scoop" | "dive" | "low";

/** A clip's moment of full stretch: when (s into the clip), where the gloves are (root space), which way it goes. */
type Reach = { t: number; hands: THREE.Vector3; side: number; dur: number };

const PARTS: [string, string, number, Part["kind"], 0 | 1][] = [
  // radii measured off the skinned mesh (80% of its skin inside each capsule), so the ball never shows inside him
  ["LeftHand", "LeftHandIndex1", 0.095, "hand", 0],
  ["RightHand", "RightHandIndex1", 0.095, "hand", 1],
  ["LeftForeArm", "LeftHand", 0.064, "arm", 0],
  ["RightForeArm", "RightHand", 0.064, "arm", 1],
  ["LeftArm", "LeftForeArm", 0.08, "arm", 0],
  ["RightArm", "RightForeArm", 0.08, "arm", 1],
  ["Head", "HeadTop_End", 0.115, "head", 0],
  ["Hips", "Spine2", 0.19, "body", 0],
  ["Spine2", "Neck", 0.17, "body", 0],
  ["LeftUpLeg", "LeftLeg", 0.135, "leg", 0],
  ["RightUpLeg", "RightLeg", 0.135, "leg", 1],
  ["LeftLeg", "LeftFoot", 0.095, "leg", 0],
  ["RightLeg", "RightFoot", 0.095, "leg", 1],
  ["LeftFoot", "LeftToeBase", 0.065, "leg", 0],
  ["RightFoot", "RightToeBase", 0.065, "leg", 1],
];

export type Plan = {
  move: Move;
  clip: string;
  /** game seconds from the press to full stretch */
  reachIn: number;
  /** clip seconds of full stretch */
  clipReach: number;
  roll: number;
  dx: number;
  dy: number;
  dz: number;
  /** where the gloves will be, world, at full stretch */
  at: THREE.Vector3;
};

export class Keeper {
  a: Actor;
  reach: Record<string, Reach> = {};
  /** where he stands between shots (world) */
  spot = new THREE.Vector3(0, 0, -0.35);
  act: Act = "set";
  plan: Plan | null = null;
  /** game seconds since the move began */
  since = 0;
  holding = false;
  private prev: V3[] = [];
  private cur: V3[] = [];
  private stepping: { from: number; to: number; t: number; dur: number } | null = null;

  constructor(a: Actor) {
    this.a = a;
    a.root.rotation.y = Math.PI; // he faces the pitch (-z)
    // read every move's full stretch once
    for (const name of ["catch", "diveL", "diveR", "lowL", "lowR", "scoop", "miss"]) {
      const clip = a.clips[name];
      if (!clip) continue;
      const dur = clip.duration;
      let best = -Infinity, bt = 0, bh = new THREE.Vector3();
      const [hip0] = a.sample(name, 0, ["Hips"]);
      // the stretch comes before the landing: while the hips are still up (dives in the air, low saves on the way down)
      const minHip = name.startsWith("dive") ? hip0.y * 0.5 : name.startsWith("low") ? hip0.y * 0.28 : -1;
      const until = name === "miss" || name === "catch" ? 0.5 : name === "scoop" ? 0.45 : 0.7;
      for (let t = 0; t < dur * until; t += 1 / 30) {
        const [l, r, hip] = a.sample(name, t, ["LeftHand", "RightHand", "Hips"]);
        if (hip.y < minHip) break;
        const m = l.clone().add(r).multiplyScalar(0.5);
        // dives and low saves: furthest to the side; the leap: highest; the scoop: lowest; the catch: highest early
        const score = name === "miss" ? m.y : name === "scoop" ? -m.y : name === "catch" ? m.y - t * 0.6 + m.z * 0.5 : Math.abs(m.x);
        if (score > best) {
          best = score;
          bt = t;
          bh = m;
        }
      }
      this.reach[name] = { t: bt, hands: bh, side: Math.sign(bh.x) || 1, dur };
    }
    // the shuffle's own sideways travel per loop and the idle stance's hips: the shuffle is played at the speed its feet step
    const sd = a.clips.step?.duration ?? 1;
    const [s0] = a.sample("step", 0, ["Hips"]);
    const [s1] = a.sample("step", sd - 0.001, ["Hips"]);
    this.stepRate = Math.max(0.3, Math.abs(s1.x - s0.x)) / sd;
    this.idleHip = a.sample("idle", 0, ["Hips"])[0].x;
    this.toSpot(this.spot.x, true);
    a.play("idle", { loop: true, fade: 0 });
  }
  /** metres a second the shuffle clip's hips move sideways at speed 1, and the idle stance's hips (root space) */
  private stepRate = 1;
  private idleHip = 0;
  /** after a shuffle, the seconds left while the idle fades in and the travel cancel eases off */
  private settle = 0;

  /** Root-space x of a world x (he faces -z, so his root's +x is the world's -x). */
  private lx(wx: number) {
    return -(wx - this.a.root.position.x);
  }

  /** Shuffle across his line to `x` (the shuffle clip, played backwards to go the other way). */
  toSpot(x: number, now = false) {
    const from = this.a.root.position.x;
    if (now) {
      this.a.root.position.set(x, 0, this.spot.z);
      this.spot.x = x;
      return;
    }
    const d = x - from;
    this.spot.x = x;
    if (Math.abs(d) < 0.08) return;
    // slow and even: a keeper edges across his line, he doesn't dart (the feet step exactly as fast as he moves)
    this.stepping = { from, to: x, t: -this.getUp, dur: Math.min(1.8, 0.55 + Math.abs(d) * 0.5) };
    this.stepDir = d > 0 ? 1 : -1;
    this.hips0 = this.idleHip;
    if (this.stepping.t >= 0) this.startStep();
  }
  private startStep() {
    this.act = "step";
    // the clip moves him to his own right (world +x): forwards for +x, backwards for -x
    this.a.play("step", { loop: true, fade: 0.25, speed: 0.01 * this.stepDir, at: this.stepDir > 0 ? 0 : this.a.clips.step.duration - 0.001 });
  }

  /**
   * Plan a save towards a point on the goal plane (world x, y), from where he stands. Picks the move, how far to bend it and how
   * fast to play it so his gloves get there at full stretch; a point out of reach gets the furthest he can go.
   */
  planFor(tx: number, ty: number): Plan {
    const root = this.a.root.position;
    const dxW = tx - root.x;
    const lateral = Math.abs(dxW);
    let move: Move, clip: string;
    if (lateral < 0.85 && ty > 1.85) (move = "jump"), (clip = "miss");
    else if (lateral < 0.85 && ty < 0.5) (move = "scoop"), (clip = "scoop");
    else if (lateral < 0.85) (move = "catch"), (clip = "catch");
    else {
      // the body-block goes along the ground only so far; a low ball further out takes the full dive, bent down
      move = ty < 0.62 && lateral < 1.9 ? "low" : "dive";
      // the clip whose stretch goes the way he needs (root space: -dxW)
      const want = Math.sign(this.lx(tx)) || 1;
      const pair = move === "low" ? ["lowL", "lowR"] : ["diveL", "diveR"];
      clip = pair.find((c) => this.reach[c]?.side === want) ?? pair[0];
    }
    const r = this.reach[clip];
    const T = new THREE.Vector2(this.lx(tx), ty);
    const P = new THREE.Vector2(r.hands.x, r.hands.y);
    let roll = 0;
    if (move === "dive" || move === "low") {
      roll = Math.atan2(T.y, T.x) - Math.atan2(P.y, P.x);
      if (roll > Math.PI) roll -= Math.PI * 2;
      if (roll < -Math.PI) roll += Math.PI * 2;
      roll = THREE.MathUtils.clamp(roll, -0.5, 0.6);
    }
    const Pr = P.clone().rotateAround(new THREE.Vector2(), roll);
    const lim = move === "dive" || move === "low" ? [0.75, 0.55] : [0.85, 0.55];
    const dx = THREE.MathUtils.clamp(T.x - Pr.x, -lim[0], lim[0]);
    const dy = THREE.MathUtils.clamp(T.y - Pr.y, -Math.min(lim[1], Pr.y - 0.12), lim[1]);
    // keep him near his line: a dive that sets off forwards is pulled back to about half a metre out
    const dz = THREE.MathUtils.clamp(0.45 - r.hands.z, -1.6, 0.2);
    // time to full stretch: further takes longer (a top-corner stretch about 0.6 s)
    const dist = Math.hypot(T.x - (move === "catch" ? 0 : 0.2 * Math.sign(T.x)), T.y - 1.05);
    const reachIn =
      move === "catch" ? 0.22 : move === "jump" ? 0.34 : move === "scoop" ? 0.3 : THREE.MathUtils.clamp(0.18 + 0.065 * dist, 0.24, 0.42);
    const local = new THREE.Vector3(Pr.x + dx, Pr.y + dy, r.hands.z + dz);
    const at = local.clone().applyMatrix4(this.a.root.matrixWorld);
    return { move, clip, reachIn, clipReach: r.t, roll, dx, dy, dz, at };
  }

  /** Go for it. */
  go(plan: Plan) {
    this.stepping = null;
    this.plan = plan;
    this.reachHip = null;
    this.since = 0;
    this.act = plan.move;
    // a quick reach plays the wind-up faster; a long wind-up is also entered part way, so the stretch lands on time
    const rate = THREE.MathUtils.clamp(plan.clipReach / plan.reachIn, 0.7, 2.6);
    const at = Math.max(0, plan.clipReach - rate * plan.reachIn);
    this.a.play(plan.clip, { fade: at > 0 ? 0.1 : 0.06, speed: rate, at });
  }

  /** Back to the set position for the next shot (snaps the dive's travel back to his spot). */
  reset() {
    const a = this.a;
    // where his body is now (after a dive he may be lying by the post): he gets up there and shuffles back, never pops to his spot
    a.root.updateMatrixWorld(true);
    const hips = a.boneWorld("Hips", new THREE.Vector3());
    const wasDown = !!this.plan || this.act === "down";
    this.plan = null;
    this.holding = false;
    this.grip0 = null;
    this.act = "set";
    this.stepping = null;
    this.settle = 0;
    this.hips0 = null;
    a.aim.position.set(0, 0, 0);
    a.aim.rotation.set(0, 0, 0);
    // he faces -z: his root's +x is the world's -x
    const x = wasDown && Number.isFinite(hips.x) ? THREE.MathUtils.clamp(hips.x + this.idleHip, -3.6, 3.6) : this.spot.x;
    a.root.position.set(x, 0, this.spot.z);
    a.play("idle", { loop: true, fade: wasDown ? 0.5 : 0 });
    this.getUp = wasDown ? 0.55 : 0;
    // while he gets up the idle fades in from the dive: the cancel keeps his hips where they were
    if (wasDown) {
      this.hips0 = this.idleHip;
      this.settle = 0.7;
    }
  }
  /** seconds he still needs to get up before he can shuffle */
  private getUp = 0;

  /** A reaction clip (beaten, or the defeat at the end). */
  react(name: "miss" | "defeat") {
    this.plan = null;
    this.act = "down";
    this.a.play(name, { fade: 0.2 });
  }

  update(dt: number) {
    const a = this.a;
    if (this.stepping) {
      const s = this.stepping;
      const t0 = s.t;
      s.t += dt;
      if (t0 < 0 && s.t >= 0) this.startStep();
      const k = Math.max(0, Math.min(1, s.t / s.dur));
      a.root.position.x = s.from + (s.to - s.from) * (k * k * (3 - 2 * k));
      // the root's speed right now (smoothstep's slope) sets how fast the feet step
      const v = (Math.abs(s.to - s.from) / s.dur) * 6 * k * (1 - k);
      const act = a.actions.step;
      if (act) act.timeScale = this.stepDir * Math.max(0.12, v / this.stepRate);
      if (k >= 1) {
        this.stepping = null;
        this.act = "set";
        this.settle = 0.35;
        a.play("idle", { loop: true, fade: 0.3 });
      }
    }
    if (this.plan) {
      const p = this.plan;
      this.since += dt;
      const act = a.actions[p.clip];
      // after full stretch the clip plays at its own pace (the landing)
      if (act && act.time >= p.clipReach && act.timeScale > 1.0001) act.timeScale = Math.max(1, act.timeScale - dt * 6);
      const u = Math.min(1, this.since / p.reachIn);
      const w = u * u * (3 - 2 * u);
      // after the stretch the roll and the lift ease off as he comes down; the sideways shift stays
      const after = Math.max(0, this.since - p.reachIn);
      const down = Math.max(0, 1 - after / 0.45);
      a.aim.rotation.z = p.roll * w * down;
      a.aim.position.set(p.dx * w, p.dy * w * down, p.dz * w);
    }
    a.update(dt);
    a.root.updateMatrixWorld(true);
    // after full stretch a dive's clip keeps sliding sideways a long way (the clip's own landing roll): hold him to about 0.5 m
    // past where he met the ball, so he lands by the ball, not two metres beyond it
    if (this.plan && (this.plan.move === "dive" || this.plan.move === "low")) {
      const act = a.actions[this.plan.clip];
      const inv = new THREE.Matrix4().copy(a.root.matrixWorld).invert();
      const hx = a.boneWorld("Hips", new THREE.Vector3()).applyMatrix4(inv).x - a.aim.position.x;
      if (act && act.time >= this.plan.clipReach) {
        if (this.reachHip === null) this.reachHip = hx;
        const side = this.reach[this.plan.clip].side;
        const over = (hx - this.reachHip) * side - 0.25;
        if (over > 0) {
          a.aim.position.x -= over * side;
          a.root.updateMatrixWorld(true);
        }
      }
    } else this.reachHip = null;
    // the shuffle clip carries its own sideways travel while the root slides too: cancel the clip's so the hips follow the root
    if (this.settle > 0 && !(this.stepping && this.stepping.t >= 0)) this.settle = this.plan ? 0 : Math.max(0, this.settle - dt);
    if (this.stepping || this.act === "step" || this.settle > 0) {
      const inv = new THREE.Matrix4().copy(a.root.matrixWorld).invert();
      const hx = a.boneWorld("Hips", new THREE.Vector3()).applyMatrix4(inv).x - a.aim.position.x;
      if (this.hips0 === null) this.hips0 = hx;
      // while the idle fades back in the cancel eases off with it, so nothing jumps when it stops
      const f = this.stepping ? 1 : Math.min(1, this.settle / 0.35);
      a.aim.position.x = -(hx - this.hips0) * f;
      a.root.updateMatrixWorld(true);
    } else if (this.hips0 !== null) {
      this.hips0 = null;
      if (!this.plan) a.aim.position.x = 0;
    }
  }
  private hips0: number | null = null;
  private stepDir = 1;
  private reachHip: number | null = null;

  /** Read the body from the skeleton: call once a frame after update; `parts(f)` mixes last frame's and this frame's. */
  capture(dt: number) {
    const a = this.a;
    const v = new THREE.Vector3();
    const pts: V3[] = [];
    for (const [b0, b1, , , ] of PARTS) {
      a.boneWorld(b0, v);
      pts.push({ x: v.x, y: v.y, z: v.z });
      a.boneWorld(b1, v);
      pts.push({ x: v.x, y: v.y, z: v.z });
    }
    // gloves: the hand bone to well past the knuckles (index and ring knuckles' middle): the glove and its fingers
    for (const i of [0, 1]) {
      const h = pts[i * 2];
      const side = i === 0 ? "Left" : "Right";
      const a1 = a.boneWorld(`${side}HandIndex1`, new THREE.Vector3()), r1 = a.boneWorld(`${side}HandRing1`, new THREE.Vector3());
      const k = a1.add(r1).multiplyScalar(0.5);
      pts[i * 2 + 1] = { x: h.x + (k.x - h.x) * 2.0, y: h.y + (k.y - h.y) * 2.0, z: h.z + (k.z - h.z) * 2.0 };
    }
    // the head capsule needs a top: the head bone and 18 cm up its own axis if the rig has no top bone
    this.prev = this.cur.length ? this.cur : pts;
    this.cur = pts;
    this.dt = dt;
  }
  private dt = 1 / 60;

  /** The body at fraction `f` (0 = last frame, 1 = this frame) of this frame, with each part's speed. */
  parts(f: number): Part[] {
    const out: Part[] = [];
    const lerp = (a: V3, b: V3): V3 => ({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f });
    for (let i = 0; i < PARTS.length; i++) {
      const [, , r, kind, side] = PARTS[i];
      const pa = this.prev[i * 2], pb = this.prev[i * 2 + 1], ca = this.cur[i * 2], cb = this.cur[i * 2 + 1];
      if (!pa || !ca) continue;
      const k = 1 / Math.max(1e-3, this.dt);
      out.push({
        a: lerp(pa, ca),
        b: lerp(pb, cb),
        r,
        kind,
        side,
        v: { x: ((ca.x + cb.x - pa.x - pb.x) / 2) * k, y: ((ca.y + cb.y - pa.y - pb.y) / 2) * k, z: ((ca.z + cb.z - pa.z - pb.z) / 2) * k },
      });
    }
    return out;
  }

  /** The glove (or both) holding the ball, and where the ball sits in that glove's own frame: set by `grip` on the catch. */
  private grip0: { bones: string[]; off: THREE.Vector3 } | null = null;
  /** Take the ball where it is now: it stays at that spot in the glove(s) that took it, through the landing. */
  grip(at: THREE.Vector3, side: 0 | 1 | undefined, both: boolean) {
    const a = this.a;
    const bones = both || side === undefined ? ["LeftHand", "RightHand"] : [side === 0 ? "LeftHand" : "RightHand"];
    const m = this.gripMatrix(bones);
    // sit snugly in the glove: never further from the wrist(s) than the palm reaches
    const wrist = new THREE.Vector3().setFromMatrixPosition(m);
    const d = at.clone().sub(wrist);
    if (d.length() > 0.24) d.setLength(0.24);
    this.grip0 = { bones, off: wrist.add(d).applyMatrix4(m.invert()) };
    void a;
  }
  private gripMatrix(bones: string[]) {
    const a = this.a;
    if (bones.length === 1) {
      const b = a.bones[bones[0]];
      b?.updateWorldMatrix(true, false);
      return (b ?? a.body).matrixWorld.clone();
    }
    // both gloves: a frame at their middle, turned with the body
    const l = a.boneWorld("LeftHand", new THREE.Vector3()), r = a.boneWorld("RightHand", new THREE.Vector3());
    const q = a.body.getWorldQuaternion(new THREE.Quaternion());
    return new THREE.Matrix4().compose(l.add(r).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  }

  /** Where the ball sits in his gloves (world). */
  hold(v: THREE.Vector3) {
    const a = this.a;
    if (this.grip0) return v.copy(this.grip0.off).applyMatrix4(this.gripMatrix(this.grip0.bones));
    const l = a.boneWorld("LeftHandIndex1", new THREE.Vector3());
    const r = a.boneWorld("RightHandIndex1", new THREE.Vector3());
    v.copy(l).add(r).multiplyScalar(0.5);
    // a little in front of the palms, towards the pitch
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(a.body.getWorldQuaternion(new THREE.Quaternion()));
    return v.addScaledVector(fwd, 0.08);
  }
}
