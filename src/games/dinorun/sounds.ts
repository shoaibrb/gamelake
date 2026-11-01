import { noise, tone } from "../shared/sfx";

/**
 * Dino Run sounds, made from the shared synth (so the mute button covers them). The Classic look
 * swaps them for plain square-wave beeps, like an old offline game.
 */
export const runSfx = {
  jump(classic: boolean) {
    if (classic) tone(560, 0.07, { type: "square", vol: 0.035 });
    else tone(420, 0.12, { type: "triangle", vol: 0.09, slide: 1.9 });
  },
  /** Holding the jump to the top: a little extra lift. */
  high(classic: boolean) {
    if (!classic) tone(760, 0.08, { type: "sine", vol: 0.05, slide: 1.4 });
  },
  land(classic: boolean, drop: number) {
    if (classic) return;
    noise(0.07, {
      from: 900,
      to: 200,
      vol: Math.min(0.16, 0.04 + drop * 0.008),
    });
  },
  duck(classic: boolean) {
    if (classic) tone(300, 0.05, { type: "square", vol: 0.03 });
    else noise(0.1, { from: 2400, to: 700, vol: 0.06 });
  },
  /** A berry: the chime climbs while you keep picking them in a row. */
  berry(classic: boolean, n: number) {
    const f = 660 * Math.pow(2, Math.min(12, n - 1) / 12);
    if (classic) tone(f * 1.5, 0.05, { type: "square", vol: 0.03 });
    else {
      tone(f, 0.09, { type: "triangle", vol: 0.08 });
      tone(f * 1.5, 0.09, { type: "sine", vol: 0.05, delay: 0.05 });
    }
  },
  milestone(classic: boolean) {
    if (classic) {
      tone(880, 0.06, { type: "square", vol: 0.035 });
      tone(880, 0.06, { type: "square", vol: 0.035, delay: 0.1 });
    } else
      [523, 659, 784].forEach((f, k) =>
        tone(f, 0.13, { type: "triangle", vol: 0.08, delay: k * 0.07 }),
      );
  },
  /** A forgiven bump (Easy). */
  bump(classic: boolean) {
    if (classic) tone(180, 0.15, { type: "square", vol: 0.05 });
    else {
      noise(0.18, { from: 1200, to: 200, vol: 0.2 });
      tone(200, 0.2, { type: "sine", vol: 0.12, slide: 0.5 });
    }
  },
  crash(classic: boolean) {
    if (classic) {
      tone(220, 0.12, { type: "square", vol: 0.05 });
      tone(150, 0.2, { type: "square", vol: 0.05, delay: 0.12 });
    } else {
      noise(0.4, { from: 1600, to: 150, vol: 0.32 });
      tone(240, 0.45, { type: "triangle", vol: 0.14, slide: 0.35 });
    }
  },
};
