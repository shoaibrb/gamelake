import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Search "Botanical Field Notes": a pencil, a watercolour wash across the word, leaves, a garden chime. Quiet (Shoaib 25 Nov 2026). */
export const wsSfx = {
  /** Starting a drag, a letter: a pencil dot. */
  tap() {
    hiss({ f: 3000, dur: 0.025, q: 1.4, vol: 0.022 });
  },
  /** Someone's emote. */
  pop(n = 0) {
    osc({ f: pent(523, n), dur: 0.2, type: "sine", vol: 0.035, lp: 1800 });
  },
  /** A hint, a choice: leaves brushing. */
  flag() {
    hiss({ f: 2400, to: 1600, dur: 0.12, q: 0.5, vol: 0.02 });
  },
  /** A drag that isn't a word: a soft brush back. */
  unflag() {
    hiss({ f: 1100, to: 800, dur: 0.08, q: 0.6, vol: 0.028 });
  },
  /** A word found: a wash of colour across it and a few soft notes. */
  cascade(n = 3) {
    hiss({ f: 900, to: 2200, dur: 0.22, q: 0.5, vol: 0.02 });
    const k = Math.min(4, Math.max(2, Math.round(n / 3)));
    for (let i = 0; i < k; i++) osc({ f: pent(587, i), dur: 0.3, type: "sine", vol: 0.03, delay: 0.06 + i * 0.07, lp: 2400 });
  },
  /** Every word found: a garden wind chime. */
  win() {
    [1047, 1319, 1568, 1760, 2093].forEach((f, i) => osc({ f, dur: 0.9, type: "sine", vol: 0.02, delay: i * 0.11 + (i % 2) * 0.03 }));
  },
};
