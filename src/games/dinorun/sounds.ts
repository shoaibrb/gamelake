import { noise, tone } from "../shared/sfx";

/**
 * Dino Run sounds, made from the shared synth (so the mute button covers them).
 */
export const runSfx = {
  jump() {
    tone(420, 0.12, { type: "triangle", vol: 0.09, slide: 1.9 });
  },
  /** Holding the jump to the top: a little extra lift. */
  high() {
    tone(760, 0.08, { type: "sine", vol: 0.05, slide: 1.4 });
  },
  land(drop: number) {
    noise(0.07, {
      from: 900,
      to: 200,
      vol: Math.min(0.16, 0.04 + drop * 0.008),
    });
  },
  duck() {
    noise(0.1, { from: 2400, to: 700, vol: 0.06 });
  },
  /** A berry: the chime climbs while you keep picking them in a row. */
  berry(n: number) {
    const f = 660 * Math.pow(2, Math.min(12, n - 1) / 12);
    tone(f, 0.09, { type: "triangle", vol: 0.08 });
    tone(f * 1.5, 0.09, { type: "sine", vol: 0.05, delay: 0.05 });
  },
  milestone() {
    [523, 659, 784].forEach((f, k) =>
      tone(f, 0.13, { type: "triangle", vol: 0.08, delay: k * 0.07 }),
    );
  },
  /** A forgiven bump (Easy). */
  bump() {
    noise(0.18, { from: 1200, to: 200, vol: 0.2 });
    tone(200, 0.2, { type: "sine", vol: 0.12, slide: 0.5 });
  },
  crash() {
    noise(0.4, { from: 1600, to: 150, vol: 0.32 });
    tone(240, 0.45, { type: "triangle", vol: 0.14, slide: 0.35 });
  },
};
