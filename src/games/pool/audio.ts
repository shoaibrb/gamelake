/**
 * Pool sounds, synthesized (no files): the click of phenolic balls, the soft thump of a cushion, the cue's knock and
 * the rattle-and-drop of a pocket. Loudness follows the impact speed.
 */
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
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource();
  s.buffer = b;
  return s;
}

/** Ball on ball: a bright, very short click with a ring. */
export function clack(speed: number, delay = 0) {
  const c = ac();
  if (!c || !on || !out) return;
  const t = c.currentTime + delay;
  if (t - lastClick < 0.012) return;
  lastClick = t;
  const vol = Math.min(1, 0.08 + speed * 0.22);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.06);
  g.connect(out);
  for (const f of [2550, 3900, 5600]) {
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f * (0.97 + Math.random() * 0.06), t);
    const og = c.createGain();
    og.gain.value = f === 2550 ? 0.6 : 0.25;
    o.connect(og).connect(g);
    o.start(t);
    o.stop(t + 0.07);
  }
  const n = noise(c, 0.012);
  const bp = c.createBiquadFilter();
  bp.type = "highpass";
  bp.frequency.value = 3000;
  const ng = c.createGain();
  ng.gain.value = 0.5;
  n.connect(bp).connect(ng).connect(g);
  n.start(t);
}

/** Ball into a cushion: a low muffled thump. */
export function thump(speed: number, delay = 0) {
  const c = ac();
  if (!c || !on || !out) return;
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
  const t = c.currentTime + delay;
  for (let i = 0; i < 3; i++) {
    const tt = t + i * 0.045 + Math.random() * 0.01;
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(900 - i * 180, tt);
    const g = c.createGain();
    g.gain.setValueAtTime(0.12 / (i + 1), tt);
    g.gain.exponentialRampToValueAtTime(0.0008, tt + 0.05);
    o.connect(g).connect(out);
    o.start(tt);
    o.stop(tt + 0.06);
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
  const t = c.currentTime;
  const vol = 0.1 + power * 0.5;
  const o = c.createOscillator();
  o.type = "triangle";
  o.frequency.setValueAtTime(700 + power * 500, t);
  o.frequency.exponentialRampToValueAtTime(260, t + 0.05);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.08);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.09);
  const n = noise(c, 0.02);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 2200;
  const ng = c.createGain();
  ng.gain.value = vol * 0.6;
  n.connect(bp).connect(ng).connect(out);
  n.start(t);
}
