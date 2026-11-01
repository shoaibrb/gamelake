import { noise, tone } from "../shared/sfx";

/** Whack-a-Mole sounds, made from the shared synth (so the mute button covers them). */
export const moleSfx = {
  /** A mole popping up: a soft, quick "bloop". Higher holes sound a little higher. */
  pop(hole: number) {
    tone(380 + (hole % 3) * 40, 0.08, { type: "sine", vol: 0.06, slide: 1.9 });
  },
  /** The bonk: a squeaky toy mallet on a mole, rising a little with the combo. */
  bonk(mult: number) {
    noise(0.06, { from: 3800, to: 900, vol: 0.32 });
    tone(720 + mult * 60, 0.13, { type: "triangle", vol: 0.16, slide: 0.45 });
    tone(1450 + mult * 120, 0.06, {
      type: "square",
      vol: 0.03,
      slide: 0.6,
      delay: 0.02,
    });
  },
  /** A golden mole: bonk plus a bright coin arpeggio. */
  gold() {
    noise(0.06, { from: 4200, to: 1200, vol: 0.3 });
    [988, 1319, 1568, 1976].forEach((f, k) =>
      tone(f, 0.14, { type: "triangle", vol: 0.09, delay: 0.03 + k * 0.055 }),
    );
  },
  /** Bonking the turtle: a hollow shell "donk" and a sad slide. */
  turtle() {
    tone(190, 0.18, { type: "square", vol: 0.08, slide: 0.7 });
    noise(0.1, { from: 900, to: 300, vol: 0.25 });
    tone(520, 0.35, { type: "sine", vol: 0.08, slide: 0.5, delay: 0.12 });
  },
  /** The mallet thumping the ground. */
  thud() {
    noise(0.09, { from: 700, to: 160, vol: 0.22 });
    tone(110, 0.08, { type: "sine", vol: 0.1, slide: 0.6 });
  },
  /** A combo level up: three rising notes. */
  comboUp(mult: number) {
    [523, 659, 784].forEach((f, k) =>
      tone(f * (1 + (mult - 2) * 0.12), 0.1, {
        type: "triangle",
        vol: 0.08,
        delay: 0.08 + k * 0.06,
      }),
    );
  },
  /** A mole got away: a cheeky little "nyah". */
  escape() {
    tone(660, 0.08, { type: "sine", vol: 0.04, slide: 0.8 });
    tone(520, 0.1, { type: "sine", vol: 0.04, slide: 0.8, delay: 0.09 });
  },
  /** The last seconds tick by. */
  tick(last: boolean) {
    tone(last ? 1320 : 990, 0.05, { type: "square", vol: 0.035 });
  },
  /** Time's up: a referee's whistle. */
  whistle() {
    tone(2100, 0.22, { type: "sine", vol: 0.1, slide: 1.04 });
    tone(2300, 0.3, { type: "sine", vol: 0.08, delay: 0.24, slide: 0.96 });
  },
};
