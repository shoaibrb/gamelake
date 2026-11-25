import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Chain "Hanji Scroll": a brush on mulberry paper and a wooden clapper. Quiet (Shoaib 25 Nov 2026). */
function clapper(f: number, vol = 0.04, delay = 0) {
  osc({ f, to: f * 0.85, dur: 0.14, type: "sine", vol, delay });
  osc({ f: f * 2.7, dur: 0.05, type: "sine", vol: vol * 0.3, delay });
}
export const wcSfx = {
  /** A key, a choice: a brush stroke. */
  tap() {
    hiss({ f: 1700, to: 1200, dur: 0.06, q: 0.7, vol: 0.025 });
  },
  /** A word on the scroll (longer words a little higher), someone's emote. */
  pop(n = 0) {
    clapper(pent(330, n));
  },
  /** A hint whispered. */
  flag() {
    hiss({ f: 2200, to: 1500, dur: 0.12, q: 0.5, vol: 0.02 });
    osc({ f: 784, dur: 0.25, type: "sine", vol: 0.02, delay: 0.05 });
  },
  /** The chain won. */
  win() {
    [0, 2, 4, 5].forEach((n, i) => clapper(pent(392, n), 0.035, i * 0.11));
    osc({ f: 196, dur: 1.2, type: "sine", vol: 0.03, delay: 0.45, attack: 0.02 });
  },
  /** Out: two low notes settling. */
  lose() {
    osc({ f: 262, dur: 0.24, type: "sine", vol: 0.045, lp: 800 });
    osc({ f: 196, dur: 0.38, type: "sine", vol: 0.04, delay: 0.16, lp: 800 });
  },
};
