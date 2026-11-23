import { audioCtx, isMusicOn, sfxOut } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";

/** Three-Legged Dash's effects (through the shared output, so the Sound switch mutes them). */
export const dashSfx = {
  /** A step tap: a light skip on the beat, a dull one off it. */
  tap(good: boolean) {
    osc({ f: good ? 880 : 420, to: good ? 1100 : 360, dur: 0.05, type: "triangle", vol: good ? 0.05 : 0.035 });
  },
  stride(combo: number) {
    const f = 520 * Math.pow(2, Math.min(combo, 12) / 24);
    osc({ f, dur: 0.08, type: "sine", vol: 0.04 });
  },
  wobble() {
    osc({ f: 300, to: 250, dur: 0.12, type: "triangle", vol: 0.05 });
  },
  trip() {
    osc({ f: 240, to: 140, dur: 0.18, type: "square", vol: 0.035, lp: 900 });
  },
  tumble() {
    osc({ f: 500, to: 120, dur: 0.45, type: "triangle", vol: 0.08 });
    hiss({ f: 900, to: 300, dur: 0.3, type: "lowpass", vol: 0.1 });
  },
  jump() {
    osc({ f: 330, to: 760, dur: 0.18, type: "sine", vol: 0.07 });
  },
  /** A hurdle knocked over: a soft foam bonk. */
  crash() {
    osc({ f: 180, to: 90, dur: 0.22, type: "sine", vol: 0.12 });
    hiss({ f: 600, dur: 0.15, type: "lowpass", vol: 0.1 });
  },
  count(go: boolean) {
    osc({ f: go ? 784 : 587, dur: go ? 0.25 : 0.12, type: "triangle", vol: 0.05, lp: 2000 });
  },
  /** Over the line: two soft notes. */
  finish() {
    [523, 784].forEach((f, i) => osc({ f, dur: 0.22, type: "sine", vol: 0.06, delay: i * 0.09 }));
  },
  /** Cup won: a short, warm three-note chime (21 Nov 2026, Shoaib: the old high one was harsh and rang on). */
  win() {
    [392, 523, 659].forEach((f, i) => osc({ f, dur: 0.32, type: "sine", vol: 0.07, delay: i * 0.1 }));
  },
};

/**
 * The race's own band, locked to the beat the players step to: kick and bass on TIE beats, a clap and a chord on OUT beats,
 * a hi-hat on every one, and a whistle tune over the top every other bar. Music switch on: the band plays; Sound switch on
 * (and Music off): just a soft click on each beat, so the beat is always there to hear.
 */
const PROG = [
  [0, 4, 7],
  [5, 9, 12],
  [7, 11, 14],
  [0, 4, 7],
  [9, 12, 16],
  [5, 9, 12],
  [7, 11, 14],
  [7, 11, 14],
];
const TUNE = [12, null, 14, 16, 16, null, 14, 12, 9, null, 12, 14, 11, null, 7, null];
let bus: { a: AudioContext; out: GainNode } | null = null;
function band(): { a: AudioContext; out: GainNode } | null {
  const a = audioCtx();
  if (!a) return null;
  if (!bus || bus.a !== a) {
    const out = a.createGain();
    out.gain.value = 0.55;
    out.connect(a.destination);
    bus = { a, out };
  }
  return bus;
}
const hz = (semi: number, base = 261.63) => base * Math.pow(2, semi / 12);

/** Schedule beat k (k < 0: the count-in) to sound `inSec` from now. */
export function beat(k: number, inSec: number, beatSec: number) {
  if (isMusicOn()) {
    const b = band();
    if (!b) return;
    const delay = Math.max(0, inSec);
    if (k < 0) {
      osc({ f: 1568, dur: 0.06, type: "square", vol: 0.05, lp: 3000, delay }, b);
      return;
    }
    const chord = PROG[Math.floor(k / 4) % PROG.length];
    if (k % 2 === 0) {
      osc({ f: 120, to: 48, dur: 0.18, type: "sine", vol: 0.32, delay }, b);
      osc({ f: hz(chord[0], 65.41), dur: beatSec * 0.9, type: "triangle", vol: 0.16, delay, lp: 600 }, b);
    } else {
      hiss({ f: 1800, dur: 0.12, q: 0.8, vol: 0.16, delay }, b);
      chord.forEach((n) => osc({ f: hz(n), dur: beatSec * 0.45, type: "triangle", vol: 0.03, delay, lp: 1400 }, b));
    }
    hiss({ f: 8000, dur: 0.03, type: "highpass", vol: 0.05, delay: delay + beatSec / 2 }, b);
    const note = TUNE[k % TUNE.length];
    if (Math.floor(k / 16) % 2 === 1 && note !== null) osc({ f: hz(note, 523.25), dur: beatSec * 0.8, type: "sine", vol: 0.06, delay, attack: 0.02 }, b);
    return;
  }
  const s = sfxOut();
  if (!s) return;
  osc({ f: k < 0 ? 1568 : k % 2 === 0 ? 880 : 660, dur: 0.04, type: "square", vol: 0.03, lp: 2600, delay: Math.max(0, inSec) }, s);
}
