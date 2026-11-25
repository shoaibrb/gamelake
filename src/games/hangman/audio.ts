import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Hangman's gallows at dusk: a soft wooden pluck, the rope's creak, never a bang. Quiet (Shoaib 25 Nov 2026). */
export const hmSfx = {
  /** A key: a soft wooden tap. */
  tap() {
    osc({ f: 440, to: 360, dur: 0.05, type: "triangle", vol: 0.025, lp: 1200 });
  },
  /** A letter found (each place a little higher), someone's emote. */
  pop(n = 0) {
    osc({ f: pent(330, n), dur: 0.3, type: "triangle", vol: 0.04, lp: 1400 });
  },
  /** A choice, a hint, a word turned over. */
  flag() {
    osc({ f: 523, dur: 0.18, type: "sine", vol: 0.03, lp: 1600 });
  },
  /** A miss: the rope creaks a little. */
  unflag() {
    hiss({ f: 500, to: 340, dur: 0.22, q: 6, vol: 0.03, type: "bandpass" });
  },
  /** He's saved: the rope gives and a small hopeful line. */
  win() {
    [392, 494, 587, 784].forEach((f, i) => osc({ f, dur: 0.45, type: "triangle", vol: 0.035, delay: i * 0.09, lp: 2000 }));
  },
  /** Out of rope: a long creak and two low notes settling. */
  lose() {
    hiss({ f: 600, to: 260, dur: 0.45, q: 6, vol: 0.03, type: "bandpass", delay: 0.4 });
    osc({ f: 196, dur: 0.3, type: "sine", vol: 0.045, delay: 0.75, lp: 700 });
    osc({ f: 147, dur: 0.45, type: "sine", vol: 0.04, delay: 0.92, lp: 700 });
  },
};
