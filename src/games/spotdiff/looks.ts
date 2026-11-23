/**
 * Spot the Difference's three looks, worn like any other reward (src/lib/rewards.ts `SPOT_LOOKS`): Funny Pages (everyone),
 * Watercolour Atelier (level 10) and Clay Diorama (level 20). The picture is drawn by art/render.ts; here are each look's
 * music and its little sounds (a found difference, a wrong tap).
 */
import { romanceTrack, type RomanceSpec } from "../shared/velvet/romance";
import type { MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import type { Look } from "./art/types";

export const LOOKS: Look[] = ["ink", "wash", "clay"];
export const isLook = (v: unknown): v is Look => v === "ink" || v === "wash" || v === "clay";

const MUSIC: Record<Look, RomanceSpec> = {
  // Funny Pages: a bouncy Sunday-paper piano with a whistle and a rim click
  ink: { key: 55, prog: [[0, "6"], [9, "m7"], [2, "m7"], [7, "7"]], bpm: 104, comp: "piano", lead: "whistle", groove: "rim", upright: true, seed: 71 },
  // Watercolour Atelier: nylon guitar and a soft flute, slow and airy
  wash: { key: 50, prog: [[0, "maj9"], [5, "maj7"], [9, "m9"], [7, "sus"]], bpm: 72, comp: "nylon", pad: true, lead: "flute", groove: "none", seed: 82 },
  // Clay Diorama: a toy-box of bells and a shaker
  clay: { key: 57, prog: [[0, "add9"], [7, "sus"], [9, "m7"], [5, "6"]], bpm: 92, comp: "box", lead: "bell", groove: "shaker", seed: 93 },
};
const tracks: Partial<Record<Look, MusicTrack>> = {};
export function musicFor(look: Look): MusicTrack {
  return (tracks[look] ??= romanceTrack(MUSIC[look]));
}

/** A difference found: a pen scribble (Funny Pages), a brush stroke (Watercolour) or a squishy pop (Clay), then a chime. */
export function foundSound(look: Look, k: number) {
  if (look === "ink") {
    hiss({ dur: 0.14, f: 2600, to: 4200, type: "bandpass", q: 2, vol: 0.05 });
    osc({ f: 660 + k * 40, dur: 0.16, type: "triangle", vol: 0.1, delay: 0.06 });
    osc({ f: 990 + k * 60, dur: 0.22, type: "sine", vol: 0.07, delay: 0.12 });
  } else if (look === "wash") {
    hiss({ dur: 0.24, f: 900, to: 1800, type: "bandpass", q: 0.8, vol: 0.04 });
    osc({ f: 523 + k * 30, dur: 0.5, type: "sine", vol: 0.08, delay: 0.05, attack: 0.02 });
    osc({ f: 784 + k * 45, dur: 0.6, type: "sine", vol: 0.05, delay: 0.1, attack: 0.02 });
  } else {
    osc({ f: 240, to: 520, dur: 0.1, type: "sine", vol: 0.14 });
    osc({ f: 880 + k * 50, dur: 0.3, type: "triangle", vol: 0.07, delay: 0.08 });
  }
}

/** A wrong tap: a soft low bump, never a buzzer. */
export function missSound(look: Look) {
  osc({ f: look === "clay" ? 200 : 170, to: 110, dur: 0.16, type: "sine", vol: 0.12 });
  if (look === "ink") hiss({ dur: 0.06, f: 600, type: "lowpass", vol: 0.04 });
}

/** The last difference: a little run up. */
export function winSound(look: Look) {
  const base = look === "wash" ? 523 : look === "clay" ? 587 : 659;
  [0, 4, 7, 12].forEach((s, i) => osc({ f: base * Math.pow(2, s / 12), dur: 0.35, type: look === "clay" ? "triangle" : "sine", vol: 0.08, delay: i * 0.09 }));
}
