/**
 * Table tennis's own sounds and music (Neon Club, Nov 2026), synthesized. A wooden "pock" for each hit
 * (crisper and louder for a smash), a light "tick" when the ball bounces on the table, a soft thud into
 * the net, a crowd roar that grows with long rallies, and point / game / match stings. The music is a
 * club loop: four-on-the-floor kick, offbeat hats, a pumping bass and bright stabs that get busier as the
 * rally goes on. Mute and the music switch are the shared ones (../../shared/sfx).
 */
import { type MusicTrack } from "../../shared/sfx";
import { hiss, osc } from "../../shared/synth";

export const ttSfx = {
  /** A paddle hit: power 0 … 1. */
  hit(power: number, smash: boolean) {
    const v = 0.08 + power * 0.06;
    osc({ f: 1400 + power * 500, to: 700, dur: 0.05, type: "triangle", vol: v });
    hiss({ dur: 0.03, f: 3200, q: 1.5, vol: v * 0.6 });
    if (smash) {
      hiss({ dur: 0.3, f: 800, to: 4000, q: 0.8, vol: 0.1 });
      osc({ f: 160, to: 60, dur: 0.25, type: "sine", vol: 0.18 });
    }
  },
  bounce() {
    osc({ f: 2400, to: 1700, dur: 0.035, type: "sine", vol: 0.06 });
    hiss({ dur: 0.02, f: 5000, q: 2, vol: 0.03 });
  },
  net() {
    osc({ f: 220, to: 140, dur: 0.12, type: "triangle", vol: 0.08 });
    hiss({ dur: 0.1, f: 1200, q: 0.8, vol: 0.05 });
  },
  /** The crowd: a noise swell (n = how excited, 0 … 1). */
  crowd(n: number) {
    hiss({ dur: 0.6 + n * 0.8, f: 900, to: 1400, q: 0.5, vol: 0.03 + n * 0.06, attack: 0.15 });
  },
  pointWon() {
    [659.25, 987.77].forEach((f, k) => osc({ f, dur: 0.16, type: "square", vol: 0.03, lp: 3000, delay: k * 0.08 }));
  },
  pointLost() {
    [392, 311.13].forEach((f, k) => osc({ f, dur: 0.18, type: "square", vol: 0.03, lp: 2000, delay: k * 0.1 }));
  },
  game() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => osc({ f, dur: 0.2, type: "square", vol: 0.035, lp: 3500, delay: k * 0.07 }));
  },
  armed() {
    osc({ f: 300, to: 1200, dur: 0.25, type: "sawtooth", vol: 0.04, lp: 3000 });
  },
  serve() {
    osc({ f: 900, to: 1100, dur: 0.05, type: "sine", vol: 0.04 });
  },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, k) => {
      osc({ f, dur: 0.25, type: "square", vol: 0.035, lp: 3500, delay: k * 0.09 });
      osc({ f: f / 2, dur: 0.25, type: "sine", vol: 0.04, delay: k * 0.09 });
    });
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, k) => osc({ f, dur: 0.35, type: "square", vol: 0.035, lp: 1800, delay: k * 0.2 }));
  },
};

// F minor club progression: Fm – Db – Ab – Eb
const PROG = [
  [87.31, [349.23, 415.3, 523.25]],
  [69.3, [277.18, 349.23, 415.3]],
  [103.83, [415.3, 523.25, 622.25]],
  [77.78, [311.13, 392, 466.16]],
] as const;

export const clubMusic: MusicTrack = {
  gain: 0.4,
  play(a, t, out, bar, intensity) {
    const bpm = 122 + intensity * 6;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    // four-on-the-floor kick
    for (let k = 0; k < 4; k++) osc({ f: 130, to: 42, dur: 0.18, type: "sine", vol: 0.14, delay: at(k) }, d);
    // offbeat open hats, busier with the rally
    for (let k = 0; k < 4; k++) hiss({ dur: 0.07, f: 8500, q: 0.9, type: "highpass", vol: 0.02 + intensity * 0.012, delay: at(k + 0.5) }, d);
    if (intensity > 0.4) for (let k = 0; k < 8; k++) hiss({ dur: 0.025, f: 10000, q: 1, type: "highpass", vol: 0.01, delay: at(k / 2 + 0.25) }, d);
    // clap on 2 and 4
    for (const k of [1, 3]) hiss({ dur: 0.1, f: 1600, q: 0.7, vol: 0.045, delay: at(k) }, d);
    // pumping bass on the offbeats
    for (let k = 0; k < 4; k++) osc({ f: root, dur: beat * 0.4, type: "sawtooth", vol: 0.05, lp: 380, delay: at(k + 0.5) }, d);
    // chord stabs
    const stabs = intensity > 0.5 ? [0.75, 1.5, 2.75, 3.5] : [1.5, 3.5];
    for (const k of stabs) for (const f of chord) osc({ f, dur: beat * 0.22, type: "sawtooth", vol: 0.011, lp: 2600, delay: at(k) }, d);
    // a soft pad underneath
    for (const f of chord) osc({ f: f / 2, dur: len, type: "triangle", vol: 0.012, lp: 900, delay: at(0), attack: 0.4 }, d);
    return len;
  },
};
