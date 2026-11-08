/**
 * Pinball's own sounds and music, synthesized with Web Audio (nothing to download). The effects
 * imitate a real table: solenoid clacks for the flippers, a pop and a metal ring for the bumpers,
 * rubber snaps, target clunks, rollover bells, a ratcheting plunger, a spinner and a rolling ball.
 * The music is an upbeat arcade loop that gets busier and faster in multiball.
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { sfxOut, type MusicTrack } from "../shared/sfx";

/* ---------------- building blocks ---------------- */

type Osc = {
  f: number;
  dur: number;
  type?: OscillatorType;
  vol?: number;
  /** End frequency (exponential glide). */
  to?: number;
  delay?: number;
  /** Lowpass cutoff (Hz). */
  lp?: number;
  attack?: number;
};

function osc(o: Osc, dest?: { a: AudioContext; out: AudioNode } | null) {
  const s = dest ?? sfxOut();
  if (!s) return;
  const { a, out } = s;
  const t = a.currentTime + (o.delay ?? 0);
  const n = a.createOscillator();
  n.type = o.type ?? "sine";
  n.frequency.setValueAtTime(o.f, t);
  if (o.to) n.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + o.dur);
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.15, t + (o.attack ?? 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  let node: AudioNode = n;
  if (o.lp) {
    const f = a.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = o.lp;
    n.connect(f);
    node = f;
  }
  node.connect(g).connect(out);
  n.start(t);
  n.stop(t + o.dur + 0.03);
}

let noiseBuf: AudioBuffer | null = null;
function noiseBuffer(a: AudioContext) {
  if (noiseBuf && noiseBuf.sampleRate === a.sampleRate) return noiseBuf;
  const len = a.sampleRate * 2;
  noiseBuf = a.createBuffer(1, len, a.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuf;
}

type Noise = {
  dur: number;
  /** Filter centre (Hz) at the start and the end. */
  f: number;
  to?: number;
  q?: number;
  type?: BiquadFilterType;
  vol?: number;
  delay?: number;
  attack?: number;
};

function hiss(o: Noise, dest?: { a: AudioContext; out: AudioNode } | null) {
  const s = dest ?? sfxOut();
  if (!s) return;
  const { a, out } = s;
  const t = a.currentTime + (o.delay ?? 0);
  const src = a.createBufferSource();
  src.buffer = noiseBuffer(a);
  const f = a.createBiquadFilter();
  f.type = o.type ?? "bandpass";
  f.frequency.setValueAtTime(o.f, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  f.Q.value = o.q ?? 1;
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.2, t + (o.attack ?? 0.002));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random() * 1.5);
  src.stop(t + o.dur + 0.03);
}

/* ---------------- the table's sounds ---------------- */

const BUMP_PITCH = [1.0, 1.19, 0.84];

export const pinSfx = {
  /** Flipper up: a solenoid clack with a low thump. */
  flipper() {
    hiss({ dur: 0.05, f: 2600, q: 1.4, vol: 0.32 });
    osc({ f: 150, to: 70, dur: 0.07, type: "triangle", vol: 0.22 });
  },
  /** Flipper back down: a softer click. */
  flipperDown() {
    hiss({ dur: 0.03, f: 1800, q: 2, vol: 0.1 });
  },
  /** Big bumper: a pop and a short metallic ring, a different pitch for each one. */
  bumper(i: number) {
    const p = BUMP_PITCH[i % 3];
    hiss({ dur: 0.04, f: 3200, q: 0.9, vol: 0.34 });
    osc({ f: 190 * p, to: 95 * p, dur: 0.09, type: "triangle", vol: 0.24 });
    osc({ f: 1046 * p, dur: 0.32, type: "square", vol: 0.035, lp: 3000, delay: 0.005 });
    osc({ f: 1046 * p * 1.505, dur: 0.24, type: "sine", vol: 0.05, delay: 0.005 });
  },
  /** Reed Bay's small bumpers: higher and quicker. */
  bayBumper(i: number) {
    hiss({ dur: 0.03, f: 4200, q: 1.2, vol: 0.22 });
    osc({ f: 1568 + i * 140, dur: 0.16, type: "triangle", vol: 0.07 });
  },
  /** Slingshot: a rubber snap. */
  sling() {
    hiss({ dur: 0.06, f: 1500, to: 600, q: 0.8, vol: 0.32 });
    osc({ f: 240, to: 110, dur: 0.08, type: "square", vol: 0.06, lp: 900 });
  },
  /** A drop target falling: a wooden clunk. */
  drop() {
    osc({ f: 170, to: 80, dur: 0.14, type: "sine", vol: 0.3 });
    hiss({ dur: 0.07, f: 900, q: 1.5, vol: 0.2 });
  },
  /** All three drop targets down / back up. */
  dropsUp() {
    [0, 0.05, 0.1].forEach((d) => hiss({ dur: 0.05, f: 1200, q: 2, vol: 0.14, delay: d }));
  },
  /** A stand-up target: a hollow thwack. */
  target() {
    osc({ f: 420, to: 300, dur: 0.09, type: "triangle", vol: 0.18 });
    hiss({ dur: 0.04, f: 2400, q: 1.5, vol: 0.16 });
  },
  /** A top-lane rollover: a little bell. */
  rollover(i: number) {
    const f = [1319, 1568, 1760, 2093][i % 4];
    osc({ f, dur: 0.5, vol: 0.1 });
    osc({ f: f * 2.76, dur: 0.18, vol: 0.025 });
  },
  /** The spinner: a quick run of ticks that slows down. */
  spinner(n: number) {
    const s = sfxOut();
    if (!s) return;
    const ticks = Math.min(24, 4 + n * 2);
    let t = 0;
    for (let k = 0; k < ticks; k++) {
      osc({ f: 2400, dur: 0.012, type: "square", vol: 0.012, delay: t }, s);
      hiss({ dur: 0.012, f: 5200, q: 3, vol: 0.12, delay: t }, s);
      t += 0.018 + k * 0.004;
    }
  },
  /** The Whirlpool takes the ball: a swirl going down. */
  whirlIn() {
    hiss({ dur: 0.9, f: 2400, to: 220, q: 6, vol: 0.18, attack: 0.05 });
    osc({ f: 330, to: 110, dur: 0.8, type: "sine", vol: 0.12, attack: 0.05 });
  },
  /** …and kicks it out: a thump and a whoosh. */
  kickOut() {
    osc({ f: 120, to: 55, dur: 0.12, type: "sine", vol: 0.35 });
    hiss({ dur: 0.25, f: 600, to: 2400, q: 1, vol: 0.14, delay: 0.02 });
  },
  /** A lane made (orbit, Lighthouse lane, Reed Bay): a rising run. */
  shot(kind: number) {
    const base = [440, 523.25, 392][kind % 3];
    [1, 1.25, 1.5, 2].forEach((m, k) =>
      osc({ f: base * m, dur: 0.18, type: "sawtooth", vol: 0.05, lp: 2400, delay: k * 0.06 }),
    );
    hiss({ dur: 0.35, f: 500, to: 3000, q: 0.7, vol: 0.08 });
  },
  /** Plunger being pulled: a ratchet tick (call as the pull grows). */
  ratchet(pull: number) {
    hiss({ dur: 0.015, f: 2000 + pull * 2500, q: 4, vol: 0.12 });
  },
  /** Plunger let go: a spring and the ball flying off. */
  launch(p: number) {
    osc({ f: 90, to: 260, dur: 0.12, type: "triangle", vol: 0.24 });
    hiss({ dur: 0.3 + p * 0.2, f: 400, to: 2600, q: 0.8, vol: 0.12 + p * 0.06, delay: 0.03 });
  },
  /** Ball lost down the drain: a falling "wah" and a splash. */
  drain() {
    osc({ f: 330, to: 90, dur: 0.9, type: "sawtooth", vol: 0.1, lp: 900, attack: 0.03 });
    osc({ f: 247, to: 70, dur: 1.0, type: "sawtooth", vol: 0.06, lp: 700, delay: 0.12, attack: 0.03 });
    hiss({ dur: 0.7, f: 1200, to: 200, q: 0.7, vol: 0.2, delay: 0.25 });
  },
  /** A lost ball handed back (ball save) or a new ball in the lane. */
  saved() {
    [784, 988, 1175].forEach((f, k) => osc({ f, dur: 0.22, type: "triangle", vol: 0.1, delay: k * 0.07 }));
  },
  kickback() {
    osc({ f: 110, to: 60, dur: 0.15, type: "sine", vol: 0.35 });
    osc({ f: 200, to: 700, dur: 0.18, type: "triangle", vol: 0.1, delay: 0.03 });
  },
  /** Multiplier up / skill shot / combo: short bright stingers. */
  stinger(steps = 3) {
    const notes = [659, 784, 988, 1175, 1319];
    for (let k = 0; k < steps; k++) osc({ f: notes[k], dur: 0.16, type: "square", vol: 0.05, lp: 3200, delay: k * 0.07 });
  },
  /** Multiball: a two-tone siren and a drum roll. */
  multiball() {
    for (let k = 0; k < 6; k++) osc({ f: k % 2 ? 880 : 660, dur: 0.16, type: "square", vol: 0.06, lp: 2600, delay: k * 0.16 });
    for (let k = 0; k < 10; k++) hiss({ dur: 0.06, f: 1800, q: 0.7, vol: 0.12 + k * 0.01, delay: k * 0.09 });
  },
  /** Jackpot and mission complete: a brassy fanfare with a cymbal. */
  fanfare(big = true) {
    const seq = big ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5] : [659.25, 783.99, 1046.5];
    seq.forEach((f, k) => {
      osc({ f, dur: 0.26, type: "sawtooth", vol: 0.07, lp: 2600, delay: k * 0.11 });
      osc({ f: f / 2, dur: 0.26, type: "square", vol: 0.03, lp: 1200, delay: k * 0.11 });
    });
    hiss({ dur: 1.2, f: 7000, to: 4000, q: 0.5, type: "highpass", vol: 0.1, delay: seq.length * 0.11 - 0.1 });
  },
  /** Game over: three slow falling notes. */
  over() {
    [523.25, 415.3, 329.63].forEach((f, k) => osc({ f, dur: 0.5, type: "triangle", vol: 0.12, delay: k * 0.28 }));
  },
};

/* ---------------- the rolling ball ---------------- */

let roll: { a: AudioContext; src: AudioBufferSourceNode; g: GainNode; f: BiquadFilterNode } | null = null;

/** A low rumble that follows the fastest ball's speed (0 = silent). Call every frame while playing. */
export function rolling(speed: number) {
  const s = sfxOut();
  if (!s) {
    stopRolling();
    return;
  }
  if (!roll || roll.a !== s.a) {
    stopRolling();
    const src = s.a.createBufferSource();
    src.buffer = noiseBuffer(s.a);
    src.loop = true;
    const f = s.a.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 300;
    const g = s.a.createGain();
    g.gain.value = 0;
    src.connect(f).connect(g).connect(s.out);
    src.start();
    roll = { a: s.a, src, g, f };
  }
  const v = Math.max(0, Math.min(1, speed / 2400));
  const t = roll.a.currentTime;
  roll.g.gain.setTargetAtTime(v * 0.09, t, 0.06);
  roll.f.frequency.setTargetAtTime(160 + v * 500, t, 0.08);
}

export function stopRolling() {
  if (!roll) return;
  try {
    roll.src.stop();
    roll.src.disconnect();
  } catch {
    /* already stopped */
  }
  roll = null;
}

/* ---------------- the music ---------------- */

// A minor, F, C, G: two bars each; a driving arcade groove.
const PROG = [
  [110, [220, 261.63, 329.63]],
  [87.31, [174.61, 220, 261.63]],
  [130.81, [261.63, 329.63, 392]],
  [98, [196, 246.94, 293.66]],
] as const;
const LEAD = [659.25, 783.99, 880, 987.77, 1046.5, 880, 783.99, 659.25];

function drum(a: AudioContext, out: AudioNode, t: number, kind: "kick" | "snare" | "hat", vol = 1) {
  const d = { a, out };
  const dl = t - a.currentTime;
  if (kind === "kick") osc({ f: 140, to: 45, dur: 0.18, type: "sine", vol: 0.32 * vol, delay: dl }, d);
  else if (kind === "snare") hiss({ dur: 0.14, f: 1800, q: 0.6, vol: 0.13 * vol, delay: dl }, d);
  else hiss({ dur: 0.035, f: 8000, q: 1, type: "highpass", vol: 0.05 * vol, delay: dl }, d);
}

export const pinballMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const bpm = 124 + intensity * 16;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[Math.floor(bar / 2) % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    // drums: kick on every beat, snare on 2 and 4 (from the start in multiball), offbeat hats
    for (let k = 0; k < 4; k++) {
      drum(a, out, t + k * beat, "kick", k % 2 ? 0.8 : 1);
      if ((k === 1 || k === 3) && (bar % 8 >= 2 || intensity > 0)) drum(a, out, t + k * beat, "snare");
      drum(a, out, t + (k + 0.5) * beat, "hat", 0.8 + intensity * 0.6);
      if (intensity > 0) drum(a, out, t + (k + 0.25) * beat, "hat", 0.5);
    }
    // bass: driving eighths on the root, with an octave jump at the end of the bar
    for (let k = 0; k < 8; k++) {
      const f = k === 7 ? root * 2 : k === 6 ? root * 1.5 : root;
      osc({ f, dur: beat * 0.45, type: "sawtooth", vol: 0.09, lp: 520 + intensity * 300, delay: at(k / 2) }, d);
    }
    // arpeggio over the chord (sixteenths), soft
    for (let k = 0; k < 16; k++) {
      const f = chord[k % 3] * (k % 6 < 3 ? 2 : 4);
      osc({ f, dur: beat * 0.22, type: "square", vol: 0.018, lp: 2400, delay: at(k / 4) }, d);
    }
    // a lead tune every other phrase, and always in multiball
    if (bar % 8 >= 4 || intensity > 0) {
      for (let k = 0; k < 4; k++) {
        const f = LEAD[(bar * 4 + k) % LEAD.length];
        osc({ f, dur: beat * 0.8, type: "triangle", vol: 0.05, delay: at(k), attack: 0.01 }, d);
      }
    }
    // a pad holding the chord
    for (const f of chord)
      osc({ f, dur: len, type: "sine", vol: 0.025, delay: at(0), attack: 0.2 }, d);
    return len;
  },
};
