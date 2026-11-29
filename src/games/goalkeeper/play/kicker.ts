// The shooter: jogs back from the ball (the backward jog), stands at his mark, then runs in and strikes. Every move is the clip's
// own motion: the backward jog moves the root at exactly the speed its feet step (no sliding), and the strike clip carries its own
// run-up, placed so his foot meets the ball at the moment it leaves. Clips: "jogstrike" = two strides and a laces strike,
// "penalty" = a longer run-up and a side-foot shot. Every shooter is the same model in a red shirt; his hair changes.
import * as THREE from "three";
import { Actor } from "./actor";
import type { Shot } from "../engine";

/** Hair colours for shooters: black, dark brown, chestnut, auburn, ginger, dirty blond, platinum, grey. */
export const HAIR = [0x0d0b0a, 0x2c1b12, 0x5b3520, 0x6e2a15, 0xa4521f, 0xb08a55, 0xe2d6b8, 0x8c8a88];

type Phase = "back" | "turn" | "wait" | "run" | "after" | "gone";
type StrikeClip = "jogstrike" | "penalty";

const UP = new THREE.Vector3(0, 1, 0);
const rot = (v: THREE.Vector3, yaw: number) => v.clone().applyAxisAngle(UP, yaw);
const ease = (k: number) => k * k * (3 - 2 * k);

export class Kicker {
  a: Actor;
  shot: Shot | null = null;
  phase: Phase = "gone";
  t = 0;
  struck = false;
  /** seconds into each strike clip when the foot meets the ball (the striking toe's fastest moment) */
  private hit: Record<StrikeClip, number> = { jogstrike: 0.47, penalty: 0.77 };
  /** each backward jog's travel per loop, in the root's own space, and its loop length */
  private jog: Record<"backL" | "backR", { d: THREE.Vector3; dur: number }> = {} as never;
  private clip: StrikeClip = "jogstrike";
  /** root for the strike; the body stands `wait` offset from it until the run starts (the strike clip's first frame) */
  private strikeRoot = new THREE.Vector3();
  private yaw = 0;
  private standOff = new THREE.Vector3();
  private walk: { from: THREE.Vector3; to: THREE.Vector3; dur: number; t: number; clip: "backL" | "backR"; yaw: number } | null = null;
  private turn: { from: number; to: number; t: number } | null = null;
  private blend = 0;
  private hips0: THREE.Vector3 | null = null;
  private slowAt = -1;
  /** a world offset on the root that eases away: wherever a phase change would make his body jump, it glides instead */
  private fix = new THREE.Vector3();
  private applied = new THREE.Vector3();
  /** at the start of the jog back, the body turns from where it faced to the jog's way */
  private yawIn: { from: number; t: number } | null = null;
  private idleHi = new THREE.Vector3();
  private hipsW() {
    const v = this.a.boneWorld("Hips", new THREE.Vector3());
    v.y = 0;
    return v;
  }

  constructor(a: Actor) {
    this.a = a;
    for (const c of ["jogstrike", "penalty"] as StrikeClip[]) if (a.clips[c]) this.hit[c] = this.fastest(c, 0.25, Math.min(1.1, a.clips[c].duration));
    for (const c of ["backL", "backR"] as const) {
      const dur = a.clips[c].duration;
      const [h0] = a.sample(c, 0, ["Hips"]);
      const [h1] = a.sample(c, dur - 0.001, ["Hips"]);
      this.jog[c] = { d: new THREE.Vector3(h1.x - h0.x, 0, h1.z - h0.z), dur };
    }
    a.root.visible = false;
  }

  /** The striking (right) toe's fastest moment: the foot meets the ball. */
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

  /** Get ready for a shot: hair, where he strikes from, and the jog back to his mark. */
  setup(shot: Shot) {
    this.shot = shot;
    this.a.hair.value.set(HAIR[shot.hair % HAIR.length]);
    const a = this.a;
    this.clip = shot.foot === "side" ? "penalty" : "jogstrike";
    const ball = new THREE.Vector3(shot.from.x, 0, shot.from.z);
    // he runs in along the shot's line, his hips turned a little the way the run-up tells
    const dir = new THREE.Vector3(shot.aim.x - shot.from.x, 0, -shot.from.z).normalize();
    this.yaw = Math.atan2(dir.x, dir.z) + shot.tell * 0.16;
    // where the root must be so the toe, at the strike, is just behind the ball on its line
    const tHit = this.hit[this.clip];
    const [toe] = a.sample(this.clip, tHit, ["RightToeBase"]);
    const [hs0] = a.sample(this.clip, 0, ["Hips"]);
    const [hi] = a.sample("idle", 0, ["Hips"]);
    this.idleHi.set(hi.x, 0, hi.z);
    this.strikeRoot.copy(ball).sub(rot(new THREE.Vector3(toe.x, 0, toe.z), this.yaw)).addScaledVector(dir, -0.1);
    // standing at his mark, his body is where the strike clip's first frame has it
    this.standOff.set(hs0.x - hi.x, 0, hs0.z - hi.z);
    const mark = this.strikeRoot.clone().add(rot(this.standOff, this.yaw));
    // the jog back: from beside the ball to the mark, whichever backward jog keeps him facing the ball most
    let from = ball.clone().addScaledVector(dir, -0.5).add(rot(new THREE.Vector3(-0.45, 0, 0), this.yaw));
    // already on the pitch after the last shot: he jogs back from where he is (never pops to a new spot)
    const was = a.root.visible && this.phase !== "gone" ? this.hipsW() : null;
    const wasYaw = a.root.rotation.y;
    if (was && was.distanceTo(from) < 9) from = was.clone();
    const want = mark.clone().sub(from);
    want.y = 0;
    let best: { clip: "backL" | "backR"; yaw: number; err: number } | null = null;
    for (const c of ["backL", "backR"] as const) {
      const d = this.jog[c].d;
      // body yaw that sends this clip's travel along `want`
      const y = Math.atan2(want.x, want.z) - Math.atan2(d.x, d.z);
      const err = Math.abs(Math.atan2(Math.sin(y - this.yaw), Math.cos(y - this.yaw)));
      if (!best || err < best.err) best = { clip: c, yaw: y, err };
    }
    const b = best!;
    const speed = this.jog[b.clip].d.length() / this.jog[b.clip].dur;
    a.root.position.sub(this.applied);
    this.applied.set(0, 0, 0);
    a.aim.position.set(0, 0, 0);
    a.root.position.copy(from);
    a.root.rotation.set(0, b.yaw, 0);
    this.yawIn = was ? { from: wasYaw, t: 0 } : null;
    if (was) a.root.rotation.y = wasYaw;
    a.root.visible = true;
    this.walk = { from, to: from.clone().add(want), dur: Math.max(0.3, want.length() / Math.max(0.3, speed)), t: 0, clip: b.clip, yaw: b.yaw };
    this.turn = null;
    this.hips0 = null;
    this.phase = "back";
    this.t = 0;
    this.struck = false;
    this.slowAt = shot.stutter ? tHit * 0.45 : -1;
    a.play(b.clip, { loop: true, fade: was ? 0.3 : 0 });
    a.update(0);
    a.root.updateMatrixWorld(true);
    // carry on from where his body was: the jump between them glides away
    this.fix.set(0, 0, 0);
    if (was) this.fix.copy(was).sub(this.hipsW()).setY(0);
  }

  update(dt: number) {
    const a = this.a;
    const shot = this.shot;
    this.t += dt;
    const ph0 = this.phase;
    // where his body showed last frame (with the gliding offset)
    const before = ph0 !== "gone" ? this.hipsW() : null;
    a.root.position.sub(this.applied);
    this.applied.set(0, 0, 0);
    if (this.yawIn && this.walk) {
      const y = this.yawIn;
      y.t += dt;
      const k = ease(Math.min(1, y.t / 0.4));
      const d = Math.atan2(Math.sin(this.walk.yaw - y.from), Math.cos(this.walk.yaw - y.from));
      a.root.rotation.y = y.from + d * k;
      if (k >= 1) this.yawIn = null;
    }
    if (this.phase === "back" && this.walk) {
      const w = this.walk;
      w.t += dt;
      const k = Math.min(1, w.t / w.dur);
      a.root.position.lerpVectors(w.from, w.to, k);
      if (k >= 1) {
        // at his mark: settle into his stance and turn to face his run-up
        this.walk = null;
        this.phase = "turn";
        this.turn = { from: w.yaw, to: this.yaw, t: 0 };
        // the jog's legs stop where they are while the stance fades in (a loop restarting mid-fade would kick his hips about)
        const jog = a.actions[w.clip];
        if (jog) jog.timeScale = 0;
        a.play("idle", { loop: true, fade: 0.3 });
        this.t = 0;
      }
    }
    if (this.phase === "turn" && this.turn) {
      const tr = this.turn;
      tr.t += dt;
      const k = ease(Math.min(1, tr.t / 0.5));
      const d = Math.atan2(Math.sin(tr.to - tr.from), Math.cos(tr.to - tr.from));
      a.root.rotation.y = tr.from + d * k;
      if (k >= 1) {
        this.turn = null;
        this.phase = "wait";
        this.t = 0;
      }
    }
    if (this.phase === "wait" && shot && this.t > shot.wait) {
      // the run: the strike clip from its first frame, its own steps carrying him to the ball
      this.phase = "run";
      this.t = 0;
      this.blend = 0;
      a.root.rotation.y = this.yaw;
      a.play(this.clip, { fade: 0.15 });
    }
    if (this.phase === "run" && shot) {
      const act = a.actions[this.clip];
      // a stutter: he checks his stride for a moment part way in
      if (this.slowAt > 0 && act.time >= this.slowAt) {
        act.timeScale = 0.45;
        this.slowAt = -2;
        this.t = 0;
      } else if (this.slowAt === -2 && this.t > 0.3) {
        act.timeScale = 1;
        this.slowAt = -1;
      }
      if (!this.struck && act.time >= this.hit[this.clip]) this.struck = true;
      if (act.time >= act.getClip().duration - 0.03) {
        this.phase = "after";
        this.t = 0;
        a.update(0);
        // he stands where the follow-through left him: the root goes under his hips as the idle will have them, and while the
        // idle fades in the clip's own hip travel is cancelled (below), so he doesn't slide back over the ball
        const hips = this.hipsW();
        a.root.position.copy(hips).sub(rot(this.idleHi, a.root.rotation.y));
        a.root.position.y = 0;
        a.play("idle", { loop: true, fade: 0.3 });
        this.hips0 = this.idleHi.clone();
        a.update(0);
        this.cancelTo(this.idleHi, new THREE.Vector3(), 1);
      }
    }
    // standing at the mark the root is the strike's root and the body stands at the clip's first frame; as the run starts the
    // offset eases out while the crossfade brings the clip's own hips in
    if (this.phase === "turn" || this.phase === "wait") {
      a.root.position.copy(this.strikeRoot).add(rot(this.standOff, this.yaw)).sub(rot(this.standOff, a.root.rotation.y));
      a.aim.position.copy(this.standOff);
    } else if (this.phase === "run") {
      this.blend = Math.min(1, this.blend + dt / 0.15);
      a.root.position.copy(this.strikeRoot);
      a.aim.position.copy(this.standOff).multiplyScalar(1 - this.blend);
    }
    // a phase change this frame: wherever the root/offset snapped, keep the body where it was and let the gap glide away
    if (before && this.phase !== ph0) {
      a.update(0);
      if (this.phase === "turn") this.cancelTo(this.idleHi, this.standOff, 1);
      a.root.updateMatrixWorld(true);
      this.fix.copy(before).sub(this.hipsW()).setY(0);
    }
    this.fix.multiplyScalar(Math.exp(-dt * 7));
    a.root.position.add(this.fix);
    this.applied.copy(this.fix);
    a.update(dt);
    a.root.updateMatrixWorld(true);
    // the backward jog moves the root at the clip's own speed: cancel the clip's travel within the loop so the hips follow the root
    if (this.phase === "back" || (this.phase === "after" && this.t < 0.45)) {
      const inv = new THREE.Matrix4().copy(a.root.matrixWorld).invert();
      const h = a.boneWorld("Hips", new THREE.Vector3()).applyMatrix4(inv).sub(a.aim.position);
      h.y = 0;
      if (!this.hips0) this.hips0 = h.clone();
      a.aim.position.set(-(h.x - this.hips0.x), 0, -(h.z - this.hips0.z));
      a.root.updateMatrixWorld(true);
    } else if (this.phase === "turn" || this.phase === "wait") {
      // standing at his mark: whatever the fading clips do with his hips, his body stays put (eases off once he's settled)
      const f = this.phase === "turn" ? 1 : Math.max(0, 1 - this.t / 0.3);
      if (f > 0) this.cancelTo(this.idleHi, this.standOff, f);
      this.hips0 = null;
    } else {
      if (this.phase === "after" && this.hips0) a.aim.position.set(0, 0, 0);
      this.hips0 = null;
    }
  }
  /** set the offset so the clip's hips show at `want` (root space), on top of `base`, by `f` */
  private cancelTo(want: THREE.Vector3, base: THREE.Vector3, f: number) {
    const a = this.a;
    a.root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(a.root.matrixWorld).invert();
    const h = a.boneWorld("Hips", new THREE.Vector3()).applyMatrix4(inv).sub(a.aim.position);
    a.aim.position.set(base.x + (want.x - h.x) * f, 0, base.z + (want.z - h.z) * f);
    a.root.updateMatrixWorld(true);
  }

  /** True from the run's start until the strike: the keeper may move. */
  get running() {
    return this.phase === "run" && !this.struck;
  }

  hide() {
    this.phase = "gone";
    this.a.root.visible = false;
  }
}
