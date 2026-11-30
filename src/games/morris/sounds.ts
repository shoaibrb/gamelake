import { noise, tone } from "../shared/sfx";

/** Morris sounds: a wooden knock for a piece set down, a soft scrape for a slide, a warm chime for a mill. */
export const morrisSfx = {
  place() {
    noise(0.05, { from: 2200, to: 700, vol: 0.34 });
    tone(170, 0.09, { type: "triangle", vol: 0.16, slide: 0.65 });
  },
  slide() {
    noise(0.12, { from: 900, to: 2400, vol: 0.12 });
    noise(0.045, { from: 2400, to: 800, vol: 0.28, delay: 0.12 });
    tone(190, 0.07, { type: "triangle", vol: 0.1, slide: 0.7, delay: 0.12 });
  },
  mill() {
    [523, 659, 784].forEach((f, k) => tone(f, 0.22, { type: "triangle", vol: 0.075, delay: 0.06 + k * 0.07 }));
  },
  take() {
    noise(0.09, { from: 1600, to: 380, vol: 0.32 });
    tone(140, 0.12, { type: "sine", vol: 0.14, slide: 0.5 });
  },
  /** Someone sat down / your turn after the other side moved: a soft pebble tap. */
  knock() {
    noise(0.03, { from: 2600, to: 1200, vol: 0.18 });
  },
  /** The match ends: a calm rising pair for a win, two settling notes for a loss (never the loud boom). */
  won() {
    [392, 523, 659].forEach((f, k) => tone(f, 0.3, { type: "triangle", vol: 0.07, delay: k * 0.11 }));
  },
  lost() {
    [330, 262].forEach((f, k) => tone(f, 0.34, { type: "sine", vol: 0.06, delay: k * 0.16 }));
  },
  nope() {
    tone(220, 0.09, { type: "square", vol: 0.035, slide: 0.8 });
  },
};
