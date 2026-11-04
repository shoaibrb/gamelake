import { noise, tone } from "../shared/sfx";

/** Chess sounds: a wooden tick for a move, a heavier knock for a capture, a bright ping for check. */
export const chessSfx = {
  move() {
    noise(0.045, { from: 2600, to: 900, vol: 0.32 });
    tone(190, 0.07, { type: "triangle", vol: 0.12, slide: 0.7 });
  },
  capture() {
    noise(0.08, { from: 1900, to: 420, vol: 0.5 });
    tone(150, 0.11, { type: "triangle", vol: 0.2, slide: 0.55 });
    noise(0.035, { from: 4200, to: 2000, vol: 0.18, delay: 0.035 });
  },
  castle() {
    this.move();
    noise(0.045, { from: 2400, to: 800, vol: 0.28, delay: 0.11 });
    tone(170, 0.07, { type: "triangle", vol: 0.1, slide: 0.7, delay: 0.11 });
  },
  check() {
    this.move();
    tone(880, 0.12, { type: "triangle", vol: 0.1, delay: 0.04 });
    tone(1175, 0.16, { type: "triangle", vol: 0.09, delay: 0.1 });
  },
  promote() {
    this.move();
    [660, 880, 1100].forEach((f, k) => tone(f, 0.12, { type: "triangle", vol: 0.08, delay: 0.05 + k * 0.06 }));
  },
  premove() {
    tone(700, 0.04, { type: "sine", vol: 0.06 });
  },
  illegal() {
    tone(220, 0.09, { type: "square", vol: 0.04, slide: 0.8 });
  },
  lowTime() {
    tone(1320, 0.06, { type: "sine", vol: 0.08 });
    tone(1320, 0.06, { type: "sine", vol: 0.08, delay: 0.14 });
  },
  start() {
    tone(523, 0.1, { type: "triangle", vol: 0.09 });
    tone(784, 0.14, { type: "triangle", vol: 0.09, delay: 0.08 });
  },
};
