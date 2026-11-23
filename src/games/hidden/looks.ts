/**
 * Hidden Objects' looks, worn like any other reward (src/lib/rewards.ts `HIDDEN_LOOKS`): each has its own music, type and sounds.
 */
import { romanceTrack, type RomanceSpec } from "../shared/velvet/romance";
import type { MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import type { HLook } from "./render";

const MUSIC: Record<HLook, RomanceSpec> = {
  // Sticker Market: a sunny market stall, ukulele-ish strum, a whistle and a shaker
  sticker: { key: 60, prog: [[0, "6"], [5, "maj7"], [9, "m7"], [7, "7"]], bpm: 108, comp: "piano", lead: "whistle", groove: "shaker", upright: true, seed: 211 },
  // Curio Shop: lamplight, a slow nylon guitar, a soft pad and a low flute
  curio: { key: 50, prog: [[0, "m9"], [5, "m7"], [10, "maj7"], [7, "sus"]], bpm: 66, comp: "nylon", pad: true, lead: "flute", groove: "none", seed: 223 },
  // Pencil Pictures: a music box and a gentle rim, like doodling in a quiet classroom
  pencil: { key: 62, prog: [[0, "add9"], [9, "m7"], [5, "maj7"], [7, "sus"]], bpm: 88, comp: "box", lead: "bell", groove: "rim", seed: 239 },
};
const tracks: Partial<Record<HLook, MusicTrack>> = {};
export function musicFor(look: HLook): MusicTrack {
  return (tracks[look] ??= romanceTrack(MUSIC[look]));
}

/** A thing found: a sticker peel (Sticker), a soft bell (Curio), a pencil scratch (Pencil), then a chime that climbs. */
export function foundSound(look: HLook, k: number) {
  if (look === "sticker") {
    hiss({ dur: 0.08, f: 3000, to: 5200, type: "bandpass", q: 2, vol: 0.05 });
    osc({ f: 700 + k * 40, dur: 0.16, type: "triangle", vol: 0.1, delay: 0.04 });
  } else if (look === "curio") {
    osc({ f: 440 + k * 25, dur: 0.7, type: "sine", vol: 0.09, attack: 0.01 });
    osc({ f: 880 + k * 50, dur: 0.5, type: "sine", vol: 0.04, delay: 0.03 });
  } else {
    hiss({ dur: 0.18, f: 1800, to: 2600, type: "bandpass", q: 1.4, vol: 0.045 });
    osc({ f: 620 + k * 35, dur: 0.22, type: "triangle", vol: 0.08, delay: 0.1 });
  }
}

/** A wrong tap: a soft low bump, never a buzzer. */
export function missSound(look: HLook) {
  osc({ f: look === "curio" ? 150 : 180, to: 110, dur: 0.16, type: "sine", vol: 0.12 });
}

/** The last one: a little run up. */
export function winSound(look: HLook) {
  const base = look === "curio" ? 440 : look === "pencil" ? 587 : 659;
  [0, 4, 7, 12].forEach((s, i) => osc({ f: base * Math.pow(2, s / 12), dur: 0.35, type: look === "pencil" ? "triangle" : "sine", vol: 0.08, delay: i * 0.09 }));
}
