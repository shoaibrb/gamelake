import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Typing Practice "Study Desk": quiet key clicks and a soft carriage bell. Quiet (Shoaib 25 Nov 2026). */
export const tySfx = {
  /** A key or a choice: a soft click. */
  tap() {
    hiss({ f: 3600, dur: 0.018, q: 1.5, vol: 0.02 });
  },
  /** A line done, someone's emote. */
  pop(n = 0) {
    osc({ f: pent(988, n), dur: 0.35, type: "sine", vol: 0.03 });
  },
  /** A hint / a choice: a pencil tick. */
  flag() {
    hiss({ f: 2500, dur: 0.025, q: 1.4, vol: 0.022 });
    osc({ f: 660, dur: 0.1, type: "sine", vol: 0.018 });
  },
  /** The whole run: a carriage bell and a short line. */
  win() {
    osc({ f: 1975, dur: 0.7, type: "sine", vol: 0.022 });
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.035, delay: 0.12 + i * 0.09, lp: 2200 }));
  },
};
