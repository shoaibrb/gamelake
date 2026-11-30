import { noise, tone } from "../shared/sfx";

/** Chinese Checkers sounds: glass on birch. A soft click for a step, a rising glass tick for each hop of a chain. */
export const ccSfx = {
  pick() {
    tone(1320, 0.05, { type: "sine", vol: 0.05 });
  },
  step() {
    noise(0.03, { from: 3200, to: 1500, vol: 0.14 });
    tone(880, 0.07, { type: "sine", vol: 0.06, slide: 0.85 });
  },
  /** One hop of a chain: k counts up, so a long chain climbs a little scale. */
  hop(k: number) {
    const f = [660, 740, 880, 990, 1110, 1320, 1480, 1760][Math.min(7, k)];
    noise(0.025, { from: 3600, to: 1800, vol: 0.12 });
    tone(f, 0.09, { type: "sine", vol: 0.055 });
  },
  land() {
    noise(0.04, { from: 2400, to: 900, vol: 0.16 });
    tone(523, 0.12, { type: "triangle", vol: 0.05, slide: 0.9 });
  },
  /** Someone sat down / your turn came round. */
  knock() {
    tone(1046, 0.08, { type: "sine", vol: 0.045 });
    tone(1568, 0.1, { type: "sine", vol: 0.035, delay: 0.06 });
  },
  won() {
    [523, 659, 784].forEach((f, k) => tone(f, 0.3, { type: "triangle", vol: 0.065, delay: k * 0.11 }));
  },
  lost() {
    [392, 330].forEach((f, k) => tone(f, 0.34, { type: "sine", vol: 0.055, delay: k * 0.16 }));
  },
  nope() {
    tone(240, 0.08, { type: "square", vol: 0.03, slide: 0.8 });
  },
};
