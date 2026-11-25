import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Guess "Letterpress Café": felt keys, paper tiles and a cup's clink. Quiet on purpose (word games, Shoaib 25 Nov 2026). */
export const wgSfx = {
  /** A key pressed / a tile turning grey: a felt touch on paper. */
  tap() {
    hiss({ f: 2100, dur: 0.035, q: 1, vol: 0.03 });
  },
  /** A letter in the word (right spot climbs with n); someone's emote uses it too. */
  pop(n = 0) {
    osc({ f: pent(392, n), dur: 0.24, type: "sine", vol: 0.045, lp: 1600 });
    hiss({ f: 1500, dur: 0.03, q: 1.4, vol: 0.015 });
  },
  /** A letter elsewhere, a hint, a choice: a muted wooden note. */
  flag() {
    osc({ f: 330, dur: 0.16, type: "triangle", vol: 0.035, lp: 900 });
  },
  /** Backspace, not a word: a soft brush back. */
  unflag() {
    hiss({ f: 1300, to: 800, dur: 0.07, q: 0.7, vol: 0.03 });
  },
  /** Solved: a cup's clink and a small warm line. */
  win() {
    osc({ f: 2093, dur: 0.5, type: "sine", vol: 0.02 });
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.04, delay: 0.08 + i * 0.09, lp: 2200 }));
  },
  /** Out of rows: two low notes settling (never a pop). */
  lose() {
    osc({ f: 294, dur: 0.24, type: "sine", vol: 0.045, lp: 800 });
    osc({ f: 220, dur: 0.34, type: "sine", vol: 0.04, delay: 0.15, lp: 800 });
  },
};
