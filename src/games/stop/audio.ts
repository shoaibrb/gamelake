import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Stop! "Plum Stop": a pen on paper, a desk bell for "pens down". Quiet (Shoaib 25 Nov 2026). */
export const stSfx = {
  /** A box, a choice: a pen tap. */
  tap() {
    hiss({ f: 2800, to: 2200, dur: 0.03, q: 1.2, vol: 0.025 });
  },
  /** Someone's emote. */
  pop(n = 0) {
    osc({ f: pent(523, n), dur: 0.2, type: "sine", vol: 0.035, lp: 1800 });
  },
  /** A strike, a hint, a choice. */
  flag() {
    hiss({ f: 1900, to: 1300, dur: 0.08, q: 0.8, vol: 0.025 });
  },
  /** STOP called: pens down, a desk bell. */
  pens() {
    osc({ f: 1568, dur: 0.9, type: "sine", vol: 0.035 });
    osc({ f: 3920, dur: 0.4, type: "sine", vol: 0.01 });
  },
  /** You won the game. */
  win() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.04, delay: i * 0.09, lp: 2200 }));
  },
  /** Hops won: two low notes settling. */
  lose() {
    osc({ f: 294, dur: 0.24, type: "sine", vol: 0.045, lp: 800 });
    osc({ f: 220, dur: 0.34, type: "sine", vol: 0.04, delay: 0.15, lp: 800 });
  },
};
