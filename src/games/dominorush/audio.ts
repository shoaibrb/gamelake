import { hiss, osc } from "../shared/synth";

/**
 * Domino Rush's sound effects (the music is a gameMusic track, set by GameShell). All synthesized: a click for a pack, a quick
 * rattle when you topple, short woody clacks while dominoes land on screen, a sharp double knock when your wave jumps into
 * someone else's line, an alarm when a wave someone else started is in yours, and short tunes for being knocked over or knocking
 * someone over.
 */
export const rushSfx = {
  pack() {
    osc({ f: 880, to: 1320, dur: 0.06, type: "square", vol: 0.025, lp: 2600 });
  },
  topple() {
    for (let i = 0; i < 5; i++) osc({ f: 700 - i * 60, dur: 0.035, type: "triangle", vol: 0.05, delay: i * 0.03, lp: 2400 });
  },
  /** Dominoes landing: a woody click each, a little apart. */
  clack(n: number) {
    for (let i = 0; i < n; i++) {
      hiss({ f: 2200 + Math.random() * 900, dur: 0.025, type: "bandpass", q: 6, vol: 0.05, delay: i * 0.012 });
      osc({ f: 420 + Math.random() * 120, dur: 0.03, type: "triangle", vol: 0.025, delay: i * 0.012, lp: 1800 });
    }
  },
  cross() {
    osc({ f: 523, dur: 0.08, type: "square", vol: 0.04, lp: 2000 });
    osc({ f: 784, dur: 0.12, type: "square", vol: 0.04, delay: 0.08, lp: 2400 });
  },
  warn() {
    osc({ f: 980, to: 700, dur: 0.12, type: "square", vol: 0.04, lp: 2200 });
    osc({ f: 980, to: 700, dur: 0.12, type: "square", vol: 0.04, delay: 0.16, lp: 2200 });
  },
  knocked() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.25, type: "triangle", vol: 0.06, delay: i * 0.06 }));
  },
  out() {
    [523, 440, 349, 262].forEach((f, i) => osc({ f, dur: 0.35, type: "triangle", vol: 0.06, delay: i * 0.09 }));
    hiss({ f: 1500, to: 300, dur: 0.6, type: "bandpass", vol: 0.04 });
  },
  launch() {
    [392, 523, 659].forEach((f, i) => osc({ f, dur: 0.2, type: "square", vol: 0.035, delay: i * 0.07, lp: 2400 }));
  },
};
