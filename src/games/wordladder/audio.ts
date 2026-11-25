import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Ladder "Library Ladder": soft wooden rungs climbing, pages turning, a reading-room bell. Quiet (Shoaib 25 Nov 2026). */
function rung(f: number, vol = 0.04, delay = 0) {
  osc({ f, to: f * 0.8, dur: 0.12, type: "triangle", vol, lp: 1100, delay });
}
export const wlSfx = {
  /** A key: a soft book-spine tap. */
  tap() {
    hiss({ f: 1500, dur: 0.03, q: 1.2, vol: 0.025 });
  },
  /** A new rung on the ladder: each step a little higher. */
  pop(n = 0) {
    rung(pent(294, n));
  },
  /** A hint, a choice: a page turning. */
  flag() {
    hiss({ f: 1400, to: 2600, dur: 0.14, q: 0.6, vol: 0.022 });
  },
  /** Not a word, a step back: a dull thump. */
  unflag() {
    rung(180, 0.035);
  },
  /** The target reached: the reading-room bell over a short climb. */
  win() {
    [0, 1, 2, 3].forEach((i) => rung(pent(294, i * 2), 0.035, i * 0.07));
    osc({ f: 1568, dur: 0.8, type: "sine", vol: 0.025, delay: 0.32 });
    osc({ f: 2352, dur: 0.6, type: "sine", vol: 0.01, delay: 0.33 });
  },
};
