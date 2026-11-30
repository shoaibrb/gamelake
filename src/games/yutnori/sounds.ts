import { noise, tone } from "../shared/sfx";

/** Yut Nori sounds ("Madang mat"): four wooden sticks clattering on the straw mat, a soft wooden tick per step, two knocks for a
 *  catch, a small bell for a piece home. A loss is two settling notes, never the loud boom. */
export const yutSfx = {
  throw() {
    for (let k = 0; k < 4; k++) {
      noise(0.04, { from: 2800 - k * 200, to: 900, vol: 0.22, delay: 0.05 + k * 0.07 + (k % 2) * 0.02 });
      tone(210 + k * 30, 0.06, { type: "triangle", vol: 0.08, slide: 0.7, delay: 0.05 + k * 0.07 });
    }
  },
  land() {
    noise(0.05, { from: 1800, to: 600, vol: 0.2 });
    tone(180, 0.08, { type: "triangle", vol: 0.1, slide: 0.65 });
  },
  step(i: number) {
    tone(520 + (i % 4) * 40, 0.05, { type: "triangle", vol: 0.05 });
    noise(0.02, { from: 2400, to: 1400, vol: 0.08 });
  },
  pick() {
    noise(0.025, { from: 2600, to: 1400, vol: 0.12 });
  },
  again() {
    [440, 587].forEach((f, k) => tone(f, 0.16, { type: "triangle", vol: 0.06, delay: k * 0.08 }));
  },
  caught() {
    [0, 0.12].forEach((d) => noise(0.06, { from: 1500, to: 420, vol: 0.28, delay: d }));
    tone(150, 0.14, { type: "sine", vol: 0.12, slide: 0.55, delay: 0.04 });
  },
  stacked() {
    tone(392, 0.14, { type: "triangle", vol: 0.06 });
    tone(523, 0.18, { type: "triangle", vol: 0.06, delay: 0.07 });
  },
  home() {
    [659, 880].forEach((f, k) => tone(f, 0.35, { type: "sine", vol: 0.06, delay: k * 0.1 }));
  },
  won() {
    [392, 440, 523, 659].forEach((f, k) => tone(f, 0.32, { type: "triangle", vol: 0.07, delay: k * 0.11 }));
  },
  lost() {
    [330, 262].forEach((f, k) => tone(f, 0.34, { type: "sine", vol: 0.06, delay: k * 0.16 }));
  },
  sat() {
    noise(0.03, { from: 2600, to: 1200, vol: 0.16 });
    tone(660, 0.12, { type: "sine", vol: 0.04, delay: 0.03 });
  },
};
