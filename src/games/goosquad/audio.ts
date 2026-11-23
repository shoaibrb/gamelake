import { hiss, osc } from "../shared/synth";

/** Goo Squad's own effects (synthesized, through the shared output, so the Sound switch mutes them): wet and bouncy. */
export const gooSfx = {
  /** A claim: a bigger claim glorps lower and longer. `k` 0–1. */
  glorp(k: number) {
    k = Math.max(0, Math.min(1, k));
    osc({ f: 320 - k * 120, to: 90, dur: 0.32 + k * 0.2, type: "sine", vol: 0.13 });
    osc({ f: 180, to: 60, dur: 0.25, type: "triangle", vol: 0.06, delay: 0.05 });
    hiss({ f: 700, dur: 0.18, type: "lowpass", vol: 0.05 });
  },
  splat() {
    osc({ f: 260, to: 50, dur: 0.4, type: "sine", vol: 0.16 });
    hiss({ f: 900, to: 200, dur: 0.3, type: "lowpass", vol: 0.12 });
  },
  hit() {
    osc({ f: 520, to: 160, dur: 0.18, type: "triangle", vol: 0.1 });
    hiss({ f: 1600, dur: 0.12, type: "bandpass", vol: 0.06 });
  },
  stitch() {
    [660, 880, 1100].forEach((f, i) => osc({ f, dur: 0.16, type: "triangle", vol: 0.07, delay: i * 0.05 }));
  },
  revive() {
    [392, 523, 659, 784].forEach((f, i) => osc({ f, dur: 0.3, type: "sine", vol: 0.08, delay: i * 0.06 }));
  },
  pop() {
    osc({ f: 900, to: 300, dur: 0.12, type: "sine", vol: 0.09 });
  },
};
