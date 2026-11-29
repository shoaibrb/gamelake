// The shooter: walks back from the ball (the backward jog), waits, runs in and strikes (laces) or passes it (side-foot). Every
// shooter is the same model in a red shirt; his hair changes. Where he stands is worked out backwards from the clips themselves,
// so his foot meets the ball at the moment the ball leaves.
import * as THREE from "three";
import { Actor } from "./actor";
import type { Shot } from "../engine";

/** Hair colours for shooters: black, dark brown, chestnut, auburn, ginger, dirty blond, platinum, grey. */
export const HAIR = [0x0d0b0a, 0x2c1b12, 0x5b3520, 0x6e2a15, 0xa4521f, 0xb08a55, 0xe2d6b8, 0x8c8a88];

type Phase = "back" | "wait" | "run" | "strike" | "after" | "gone";

export class Kicker {
  a: Actor;
  shot: Shot | null = null;
  phase: Phase = "gone";
  t = 0;
  /** seconds into the strike clip when the foot meets the ball */
  hitKick = 0.73;
  hitPass = 0.47;
  private place = { start: new THREE.Vector3(), run: new THREE.Vector3(), strike: new THREE.Vector3(), yaw: 0 };
  private walk: { from: THREE.Vector3; to: THREE.Vector3; t: number; dur: number } | null = null;
  private hips0: number[] | null = null;
  private stutterAt = -1;
  struck = false;

  constructor(a: Actor) {
    this.a = a;
    // the strike: where the striking (right) toe moves fastest; the side-foot pass: where it sweeps lowest past the standing foot
    this.hitKick = this.fastest("kick", 0.4, 0.95);
    this.hitPass = this.fastest("pass", 0.25, 0.7);
    a.root.visible = false;
  }

  private fastest(clip: string, from: number, to: number) {
    let best = 0, bt = from;
    let prev = this.a.sample(clip, from, ["RightToeBase"])[0];
    for (let t = from + 1 / 30; t <= to; t += 1 / 30) {
      const p = this.a.sample(clip, t, ["RightToeBase"])[0];
      const v = p.distanceTo(prev);
      if (v > best) {
        best = v;
        bt = t - 1 / 60;
      }
      prev = p;
    }
    return bt;
  }

  /** Get ready for a shot: hair, and the three places (run-up start, run, strike) worked out from the clips. */
  setup(shot: Shot) {
    this.shot = shot;
    this.a.hair.value.set(HAIR[shot.hair % HAIR.length]);
    const a = this.a;
    const ball = new THREE.Vector3(shot.from.x, 0, shot.from.z);
    // he faces the goal along the shot's line, his hips turned a little the way the run-up tells
    const dir = new THREE.Vector3(shot.aim.x - shot.from.x, 0, -shot.from.z).normalize();
    const tellYaw = shot.tell * 0.16;
    const yaw = Math.atan2(dir.x, dir.z) + tellYaw;
    this.place.yaw = yaw;
    a.root.rotation.set(0, yaw, 0);
    a.aim.position.set(0, 0, 0);
    a.root.position.set(0, 0, 0);
    a.root.updateMatrixWorld(true);
    const strikeClip = shot.foot === "side" ? "pass" : "kick";
    const tHit = shot.foot === "side" ? this.hitPass : this.hitKick;
    const [toe] = a.sample(strikeClip, tHit, ["RightToeBase"]);
    const [hs0] = a.sample(strikeClip, 0, ["Hips"]);
    const runDur = a.clips.run.duration;
    const [hr0] = a.sample("run", 0, ["Hips"]);
    const [hr1] = a.sample("run", runDur - 0.001, ["Hips"]);
    const rot = (v: THREE.Vector3) => v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    // the toe a ball's radius behind the ball's centre, on its line
    const strike = ball.clone().sub(rot(new THREE.Vector3(toe.x, 0, toe.z))).addScaledVector(dir, -0.1);
    const run = strike.clone().add(rot(new THREE.Vector3(hs0.x - hr1.x, 0, hs0.z - hr1.z)));
    const start = run.clone().add(rot(new THREE.Vector3(hr0.x, 0, hr0.z)));
    this.place.strike.copy(strike);
    this.place.run.copy(run);
    this.place.start.copy(start);
    // he walks back to the start from beside the ball
    const from = ball.clone().addScaledVector(dir, -0.6).add(rot(new THREE.Vector3(-0.5, 0, 0)));
    a.root.position.copy(from);
    a.root.visible = true;
    const back = start.clone().addScaledVector(dir, -(shot.back - 3.5));
    this.walk = { from, to: back, t: 0, dur: Math.max(0.8, from.distanceTo(back) / 1.6) };
    this.phase = "back";
    this.t = 0;
    this.struck = false;
    this.stutterAt = shot.stutter ? 0.45 : -1;
    a.play(Math.random() < 0.5 ? "backL" : "backR", { loop: true, fade: 0 });
    this.hips0 = null;
  }

  /** Seconds until the run starts (the page shows the shooter card meanwhile). */
  update(dt: number) {
    const a = this.a;
    const shot = this.shot;
    this.t += dt;
    if (this.walk) {
      const w = this.walk;
      w.t += dt;
      const k = Math.min(1, w.t / w.dur);
      a.root.position.lerpVectors(w.from, w.to, k);
      if (k >= 1) {
        this.walk = null;
        // a short stroll forward to the start mark, then he waits
        if (this.phase === "back") {
          this.walk = { from: a.root.position.clone(), to: this.place.start.clone(), t: 0, dur: Math.max(0.25, a.root.position.distanceTo(this.place.start) / 1.4) };
          this.phase = "wait";
          a.play("idle", { loop: true, fade: 0.25 });
          this.t = 0;
        }
      }
    }
    if (this.phase === "wait" && shot && !this.walk && this.t > shot.wait) {
      this.phase = "run";
      this.t = 0;
      a.root.position.copy(this.place.run);
      a.play("run", { fade: 0.2, speed: shot.kind === "power" ? 1.15 : shot.kind === "place" ? 0.92 : 1 });
    }
    if (this.phase === "run" && shot) {
      const act = a.actions.run;
      // the stutter: he checks his stride half way
      if (this.stutterAt > 0 && act.time > act.getClip().duration * this.stutterAt) {
        act.timeScale = 0.12;
        this.stutterAt = -2;
        this.t = 0;
      }
      if (this.stutterAt === -2 && this.t > 0.42) {
        act.timeScale = 1.2;
        this.stutterAt = -1;
      }
      if (act.time >= act.getClip().duration - 0.02) {
        this.phase = "strike";
        this.t = 0;
        a.root.position.copy(this.place.strike);
        a.play(shot.foot === "side" ? "pass" : "kick", { fade: 0.08 });
      }
    }
    if (this.phase === "strike" && shot) {
      const act = a.actions[shot.foot === "side" ? "pass" : "kick"];
      if (!this.struck && act.time >= (shot.foot === "side" ? this.hitPass : this.hitKick)) this.struck = true;
      if (act.time >= act.getClip().duration - 0.03) {
        this.phase = "after";
        this.t = 0;
        // keep him where the clip left him
        a.update(0);
        const hips = a.boneWorld("Hips", new THREE.Vector3());
        a.root.position.x = hips.x;
        a.root.position.z = hips.z;
        a.play("idle", { loop: true, fade: 0.3 });
      }
    }
    a.update(dt);
    a.root.updateMatrixWorld(true);
    // the backward jog and the idle stand in place while the root slides: cancel the jog's own travel
    if (this.phase === "back" || (this.phase === "wait" && this.walk)) {
      const inv = new THREE.Matrix4().copy(a.root.matrixWorld).invert();
      const h = a.boneWorld("Hips", new THREE.Vector3()).applyMatrix4(inv);
      const hx = h.x - a.aim.position.x, hz = h.z - a.aim.position.z;
      if (!this.hips0) this.hips0 = [hx, hz];
      a.aim.position.x = -(hx - this.hips0[0]);
      a.aim.position.z = -(hz - this.hips0[1]);
      a.root.updateMatrixWorld(true);
    } else if (this.hips0) {
      this.hips0 = null;
      a.aim.position.set(0, 0, 0);
    }
  }

  /** True from the run's start until the strike: the keeper may move. */
  get running() {
    return this.phase === "run" || (this.phase === "strike" && !this.struck);
  }

  hide() {
    this.phase = "gone";
    this.a.root.visible = false;
  }
}
