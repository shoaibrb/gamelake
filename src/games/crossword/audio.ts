import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Crossword "Morning Paper": a pencil on newsprint, a page rustle, a teaspoon on a cup. Quiet on purpose (Shoaib 25 Nov 2026). */
export const cwSfx = {
  /** A letter written: a pencil stroke. */
  tap() {
    hiss({ f: 3300, to: 2400, dur: 0.045, q: 1, vol: 0.03, type: "bandpass" });
  },
  /** Someone's emote. */
  pop(n = 0) {
    osc({ f: pent(440, n), dur: 0.18, type: "sine", vol: 0.035, lp: 1600 });
  },
  /** Picking a clue or square, a hint: a pencil tick. */
  flag() {
    hiss({ f: 2600, dur: 0.02, q: 1.6, vol: 0.025 });
    osc({ f: 880, dur: 0.08, type: "sine", vol: 0.015 });
  },
  /** Rubbing out, a wrong letter: an eraser. */
  unflag() {
    hiss({ f: 1200, to: 900, dur: 0.09, q: 0.6, vol: 0.03 });
  },
  /** A word filled in: the page rustles, notes climbing with its length. */
  cascade(n = 3) {
    hiss({ f: 1800, to: 3200, dur: 0.18, q: 0.5, vol: 0.02 });
    const k = Math.min(4, Math.max(2, Math.round(n / 3)));
    for (let i = 0; i < k; i++) osc({ f: pent(523, i), dur: 0.22, type: "sine", vol: 0.03, delay: 0.05 + i * 0.06, lp: 2000 });
  },
  /** The grid solved: a teaspoon on the cup and a warm line. */
  win() {
    osc({ f: 2349, dur: 0.6, type: "sine", vol: 0.018 });
    [392, 523, 659, 784].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.04, delay: 0.1 + i * 0.1, lp: 2200 }));
  },
};
