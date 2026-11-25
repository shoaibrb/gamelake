import { hiss, osc } from "../shared/synth";

/** Word Hive at night: waxy cells, a drop of honey, a soft warm hum. Quiet (Shoaib 25 Nov 2026). */
export const whSfx = {
  /** A letter tapped: a waxy cell. */
  tap() {
    osc({ f: 700, to: 560, dur: 0.05, type: "sine", vol: 0.03 });
  },
  /** A word found: a drop of honey. */
  pop() {
    osc({ f: 880, to: 520, dur: 0.18, type: "sine", vol: 0.045 });
    osc({ f: 1320, dur: 0.25, type: "sine", vol: 0.015, delay: 0.1 });
  },
  /** Shuffling the letters. */
  snap() {
    hiss({ f: 1400, to: 2000, dur: 0.12, q: 0.7, vol: 0.02 });
  },
  /** Not a word: a short low hum. */
  unflag() {
    osc({ f: 150, dur: 0.18, type: "sawtooth", vol: 0.02, lp: 400 });
  },
  /** A pangram or a new rank: a warm chord. */
  win() {
    [392, 494, 587].forEach((f) => osc({ f, dur: 0.9, type: "sine", vol: 0.03, attack: 0.04 }));
    osc({ f: 784, dur: 0.6, type: "sine", vol: 0.02, delay: 0.15 });
  },
};
