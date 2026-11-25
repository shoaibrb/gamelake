import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Scramble "Fridge Magnets": magnets clicking on a door and sliding. Quiet (Shoaib 25 Nov 2026). */
function click(f = 1900, vol = 0.028, delay = 0) {
  osc({ f, to: f * 0.6, dur: 0.035, type: "triangle", vol, lp: 3000, delay });
}
export const scSfx = {
  /** A magnet picked or put back. */
  tap() {
    click();
  },
  /** A shuffle, someone's emote: a magnet nudged. */
  pop(n = 0) {
    click(pent(1300, n), 0.03);
  },
  /** A hint, a choice: a magnet slid along the door. */
  flag() {
    hiss({ f: 1600, to: 1200, dur: 0.1, q: 0.8, vol: 0.022 });
    click(1500, 0.02, 0.09);
  },
  /** Not a word: magnets sliding back. */
  unflag() {
    hiss({ f: 1000, to: 700, dur: 0.1, q: 0.7, vol: 0.028 });
  },
  /** A word made: a row of magnets clicking into place. */
  cascade(n = 4) {
    const k = Math.min(6, Math.max(3, Math.round(n / 2)));
    for (let i = 0; i < k; i++) click(pent(1050, i), 0.026, i * 0.05);
    osc({ f: pent(523, k), dur: 0.3, type: "sine", vol: 0.03, delay: k * 0.05, lp: 2000 });
  },
  /** Every word: a short bright line. */
  win() {
    [523, 659, 784, 1046].forEach((f, i) => {
      click(f * 2, 0.02, i * 0.08);
      osc({ f, dur: 0.4, type: "sine", vol: 0.035, delay: i * 0.08, lp: 2200 });
    });
  },
};
