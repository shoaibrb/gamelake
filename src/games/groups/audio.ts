import { hiss, osc } from "../shared/synth";

/** Word Groups "Corkboard": index cards lifted, pushpins into cork, cards stacking. Quiet (Shoaib 25 Nov 2026). */
function pin(vol = 0.035, delay = 0) {
  osc({ f: 230, to: 150, dur: 0.07, type: "sine", vol, delay });
  hiss({ f: 1800, dur: 0.02, q: 1.5, vol: vol * 0.5, delay });
}
export const grSfx = {
  /** A card picked or put down: paper. */
  tap() {
    hiss({ f: 2600, to: 1900, dur: 0.04, q: 0.9, vol: 0.025 });
  },
  /** Someone's emote. */
  pop(_n = 0) {
    pin(0.03);
  },
  /** A choice, a hint, shuffling: a pushpin. */
  flag() {
    pin();
  },
  /** A wrong group: a dull tap and a short low note. */
  unflag() {
    osc({ f: 220, dur: 0.2, type: "sine", vol: 0.04, lp: 700 });
  },
  /** A group found: four cards stacking, then a pin and a note (higher for harder groups). */
  cascade(n = 8) {
    for (let i = 0; i < 4; i++) hiss({ f: 2200 - i * 150, dur: 0.035, q: 0.9, vol: 0.022, delay: i * 0.06 });
    pin(0.035, 0.26);
    osc({ f: 440 * Math.pow(2, Math.max(0, n - 8) / 12), dur: 0.35, type: "sine", vol: 0.03, delay: 0.28, lp: 2000 });
  },
  /** All four: a small bell over the board. */
  win() {
    [659, 784, 988, 1319].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.032, delay: i * 0.09 }));
  },
};
