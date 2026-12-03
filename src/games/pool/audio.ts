/**
 * Pool sounds: real recordings (CC0 "Pool And Billiards SFX" by Suraj Kispotta, trimmed in /pool/sfx/) for the ball
 * clack, cushion, cue and pocket, picked at random among the takes with a little pitch wobble so repeats never
 * sound copied; loudness follows the impact speed. Until the files have loaded the synthesized sounds below stand in.
 */
import { channel } from "../shared/channel";

const TAKES: Record<string, string[]> = {
  ball: ["ball1", "ball2", "ball3", "ball4", "ball5", "ball6"],
  cush: ["cush1", "cush2", "cush3"],
  cue: ["cue1", "cue2", "cue3", "cue4"],
  pocket: ["pocket"],
};
const bufs: Record<string, AudioBuffer[]> = {};
let loading = false;
function loadTakes(c: AudioContext) {
  if (loading) return;
  loading = true;
  for (const [k, names] of Object.entries(TAKES)) {
    bufs[k] = [];
    for (const n of names) {
      fetch(`/pool/sfx/${n}.mp3`)
        .then((r) => r.arrayBuffer())
        .then((a) => c.decodeAudioData(a))
        .then((b) => bufs[k].push(b))
        .catch(() => {});
    }
  }
}
/** Play a recorded take; false when none has loaded yet. */
function take(kind: string, vol: number, delay = 0, rate = 1): boolean {
  const c = ac();
  const list = bufs[kind];
  if (!c || !out || !list || !list.length) return false;
  const t = c.currentTime + delay;
  const src = c.createBufferSource();
  src.buffer = list[Math.floor(Math.random() * list.length)];
  src.playbackRate.value = rate * (0.94 + Math.random() * 0.12);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(g).connect(out);
  src.start(t);
  return true;
}
let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let on = true;
let lastClick = 0;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    out = ctx.createGain();
    out.gain.value = 0.7;
    out.connect(ctx.destination);
    loadTakes(ctx);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function poolSound(v: boolean) {
  on = v;
}
export function unlockAudio() {
  ac();
}

function noise(c: AudioContext, dur: number): AudioBufferSourceNode {
  const b = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
  const d = channel(b, 0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource();
  s.buffer = b;
  return s;
}

/**
 * Ball on ball: real phenolic balls make a short, dry "tock", not a ringing tone. A few milliseconds of noise
 * shaped around 1.5–3 kHz carries the click, and a very short low knock gives it weight; nothing rings on.
 */
export function clack(speed: number, delay = 0) {
  const c = ac();
  if (!c || !on || !out) return;
  const t = c.currentTime + delay;
  if (t - lastClick < 0.012) return;
  lastClick = t;
  // soft touches are quieter and a shade lower; a break rings out at full voice
  if (take("ball", Math.min(1, 0.12 + speed * 0.3), delay, 0.92 + Math.min(speed, 4) * 0.03)) return;
  const vol = Math.min(1, 0.06 + speed * 0.26);
  const n = noise(c, 0.03);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 1700 + Math.min(speed, 4) * 250 + Math.random() * 200;
  bp.Q.value = 1.4;
  const ng = c.createGain();
  ng.gain.setValueAtTime(vol, t);
  ng.gain.exponentialRampToValueAtTime(0.0006, t + 0.018 + speed * 0.002);
  n.connect(bp).connect(ng).connect(out);
  n.start(t);
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(950 + Math.random() * 80, t);
  o.frequency.exponentialRampToValueAtTime(520, t + 0.012);
  const og = c.createGain();
  og.gain.setValueAtTime(vol * 0.55, t);
  og.gain.exponentialRampToValueAtTime(0.0006, t + 0.014);
  o.connect(og).connect(out);
  o.start(t);
  o.stop(t + 0.02);
}

/** Ball into a cushion: a low muffled thump. */
export function thump(speed: number, delay = 0) {
  const c = ac();
  if (!c || !on || !out) return;
  if (take("cush", Math.min(0.9, 0.08 + speed * 0.22), delay)) return;
  const t = c.currentTime + delay;
  const vol = Math.min(0.7, 0.04 + speed * 0.14);
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(170, t);
  o.frequency.exponentialRampToValueAtTime(70, t + 0.09);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.12);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.13);
  const n = noise(c, 0.04);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  const ng = c.createGain();
  ng.gain.setValueAtTime(vol * 0.5, t);
  ng.gain.exponentialRampToValueAtTime(0.0008, t + 0.05);
  n.connect(lp).connect(ng).connect(out);
  n.start(t);
}

/** Into the pocket: a knock on the jaw, a rattle and a soft drop into leather. */
export function pocketDrop(delay = 0) {
  const c = ac();
  if (!c || !on || !out) return;
  if (take("pocket", 0.8, delay)) return;
  const t = c.currentTime + delay;
  for (let i = 0; i < 3; i++) {
    const tt = t + i * 0.05 + Math.random() * 0.012;
    const n = noise(c, 0.02);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 900 - i * 200;
    bp.Q.value = 1.2;
    const g = c.createGain();
    g.gain.setValueAtTime(0.22 / (i + 1), tt);
    g.gain.exponentialRampToValueAtTime(0.0008, tt + 0.03);
    n.connect(bp).connect(g).connect(out);
    n.start(tt);
  }
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(110, t + 0.16);
  o.frequency.exponentialRampToValueAtTime(55, t + 0.3);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.setValueAtTime(0.35, t + 0.16);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.34);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.36);
}

/** The cue hitting the cue ball: a woody knock (harder hits are louder and brighter). */
export function cueHit(power: number) {
  const c = ac();
  if (!c || !on || !out) return;
  if (take("cue", Math.min(1, 0.2 + power * 0.8))) return;
  const t = c.currentTime;
  const vol = 0.1 + power * 0.5;
  const o = c.createOscillator();
  o.type = "triangle";
  o.frequency.setValueAtTime(520 + power * 260, t);
  o.frequency.exponentialRampToValueAtTime(220, t + 0.025);
  const g = c.createGain();
  g.gain.setValueAtTime(vol * 0.7, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.035);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.04);
  const n = noise(c, 0.02);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 1300;
  bp.Q.value = 0.9;
  const ng = c.createGain();
  ng.gain.setValueAtTime(vol * 0.6, t);
  ng.gain.exponentialRampToValueAtTime(0.0008, t + 0.02);
  n.connect(bp).connect(ng).connect(out);
  n.start(t);
}
