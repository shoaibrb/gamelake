import { noise, tone } from "../shared/sfx";

/** Backgammon sounds: dice rattling in the cup, a checker clacking down, a hit, the cube. */
export const bgSfx = {
  rattle() {
    for (let k = 0; k < 6; k++) noise(0.035, { from: 3600 - k * 220, to: 1500, vol: 0.2 - k * 0.02, delay: k * 0.075 });
    tone(240, 0.05, { type: "triangle", vol: 0.08, delay: 0.45 });
  },
  land() {
    noise(0.04, { from: 2800, to: 900, vol: 0.3 });
    tone(210, 0.07, { type: "triangle", vol: 0.12, slide: 0.7 });
  },
  hit() {
    noise(0.09, { from: 1900, to: 380, vol: 0.5 });
    tone(160, 0.12, { type: "triangle", vol: 0.2, slide: 0.5 });
    noise(0.04, { from: 4400, to: 2000, vol: 0.18, delay: 0.04 });
  },
  off() {
    noise(0.04, { from: 3000, to: 1200, vol: 0.22 });
    tone(620, 0.08, { type: "sine", vol: 0.1, slide: 1.5, delay: 0.02 });
  },
  cube() {
    tone(330, 0.09, { type: "triangle", vol: 0.14 });
    tone(495, 0.12, { type: "triangle", vol: 0.12, delay: 0.08 });
  },
};
