import { noise, tone } from "../shared/sfx";

/** Space Rocks sounds, made from the shared synth (so the mute button covers them). */
export const rockSfx = {
  /** Your shot: a soft "pew" that drops in pitch. */
  pew() {
    tone(880, 0.07, { type: "triangle", vol: 0.05, slide: 0.45 });
  },
  /** A saucer's shot: a higher, wobbly blip. */
  blip() {
    tone(1300, 0.06, { type: "sine", vol: 0.04, slide: 0.7 });
  },
  /** A rock breaking: bigger rocks crunch lower and longer. */
  crunch(size: number) {
    const d = 0.12 + size * 0.07;
    noise(d, { from: 2600 - size * 600, to: 220, vol: 0.18 + size * 0.06 });
    tone(220 - size * 40, d, { type: "sine", vol: 0.08, slide: 0.5 });
  },
  /** A saucer popping: a little rising sparkle. */
  saucerPop() {
    noise(0.25, { from: 4000, to: 900, vol: 0.2 });
    [660, 880, 1175].forEach((f, k) =>
      tone(f, 0.12, { type: "triangle", vol: 0.07, delay: k * 0.05 }),
    );
  },
  /** A saucer arriving: two soft hoots. */
  saucerIn(small: boolean) {
    const f = small ? 740 : 520;
    tone(f, 0.16, { type: "sine", vol: 0.06, slide: 1.2 });
    tone(f, 0.16, { type: "sine", vol: 0.06, slide: 1.2, delay: 0.22 });
  },
  /** A new ship / extra ship: a bright chime. */
  chime() {
    [784, 1047, 1319].forEach((f, k) =>
      tone(f, 0.16, { type: "triangle", vol: 0.08, delay: k * 0.07 }),
    );
  },
  /** The rumble of the engine, played in short puffs while flying. */
  puff() {
    noise(0.09, { from: 500, to: 160, vol: 0.07 });
  },
};
