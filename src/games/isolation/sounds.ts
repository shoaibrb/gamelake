import { noise, tone } from "../shared/sfx";

/** Isolation's own quiet sounds: a glazed piece clinks onto a tile, a clay plug thunks into place. No music (a thinking game). */
export const isoSfx = {
  step() {
    tone(1320, 0.07, { type: "sine", vol: 0.05 });
    tone(1760, 0.05, { type: "sine", vol: 0.03, delay: 0.015 });
    noise(0.03, { from: 3200, to: 1800, vol: 0.08 });
  },
  block() {
    noise(0.07, { from: 1400, to: 420, vol: 0.26 });
    tone(150, 0.11, { type: "triangle", vol: 0.12, slide: 0.6 });
  },
  /** The other side sat down, or it's your turn again: a soft tap on glaze. */
  knock() {
    tone(980, 0.05, { type: "sine", vol: 0.035 });
  },
  set() {
    [523, 659].forEach((f, k) => tone(f, 0.22, { type: "triangle", vol: 0.06, delay: k * 0.1 }));
  },
  /** The match ends: a calm rising three for a win, two settling notes for a loss (never the loud boom). */
  won() {
    [392, 523, 659].forEach((f, k) => tone(f, 0.3, { type: "triangle", vol: 0.065, delay: k * 0.11 }));
  },
  lost() {
    [330, 262].forEach((f, k) => tone(f, 0.34, { type: "sine", vol: 0.055, delay: k * 0.16 }));
  },
  nope() {
    tone(220, 0.08, { type: "square", vol: 0.03, slide: 0.8 });
  },
};
