// Rift Patrol's own sounds, synthesized (nothing to download): a light-gun pop, rift hums, imp squeals, the King's slam.
// Everything goes through sfxOut, so the Sound switch mutes it. A loss is a quiet pair of notes, never a boom.
import { hiss, osc } from "../shared/synth";

export type RpSound =
  | "shot" | "empty" | "reload" | "hit" | "head" | "pop" | "crack" | "cracks" | "seal" | "spawn" | "cast" | "slam"
  | "hurt" | "civ" | "saved" | "taken" | "rush" | "boss" | "win" | "lose";

export function rpSfx(k: RpSound) {
  switch (k) {
    case "shot":
      hiss({ f: 2400, to: 700, dur: 0.09, q: 0.7, vol: 0.09, type: "bandpass" });
      osc({ f: 180, to: 70, dur: 0.1, type: "triangle", vol: 0.09 });
      break;
    case "empty":
      osc({ f: 1400, dur: 0.03, type: "square", vol: 0.03, lp: 3000 });
      break;
    case "reload":
      hiss({ f: 1800, dur: 0.05, q: 2, vol: 0.05 });
      osc({ f: 620, dur: 0.05, type: "square", vol: 0.03, lp: 2000, delay: 0.22 });
      hiss({ f: 2600, dur: 0.04, q: 3, vol: 0.05, delay: 0.5 });
      break;
    case "hit":
      osc({ f: 240, to: 120, dur: 0.12, type: "sawtooth", vol: 0.05, lp: 900 });
      break;
    case "head":
      osc({ f: 880, to: 1320, dur: 0.12, type: "square", vol: 0.04, lp: 3000 });
      osc({ f: 300, to: 110, dur: 0.14, type: "sawtooth", vol: 0.05, lp: 800 });
      break;
    case "pop":
      osc({ f: 500, to: 1400, dur: 0.12, type: "triangle", vol: 0.06 });
      hiss({ f: 900, to: 300, dur: 0.2, q: 0.6, vol: 0.06, type: "lowpass" });
      break;
    case "crack":
      [1320, 1760, 2640].forEach((f, i) => osc({ f, dur: 0.35 - i * 0.08, type: "sine", vol: 0.04 / (i + 1), delay: i * 0.02 }));
      hiss({ f: 4000, dur: 0.05, q: 2, vol: 0.04 });
      break;
    case "cracks":
      osc({ f: 220, to: 330, dur: 0.5, type: "triangle", vol: 0.05, attack: 0.08 });
      osc({ f: 330, to: 495, dur: 0.5, type: "triangle", vol: 0.04, attack: 0.08, delay: 0.12 });
      break;
    case "seal":
      [523, 659, 784, 1047].forEach((f, i) => osc({ f, dur: 0.5, type: "triangle", vol: 0.05, delay: i * 0.08 }));
      hiss({ f: 500, to: 3000, dur: 0.6, q: 0.5, vol: 0.04 });
      break;
    case "spawn":
      hiss({ f: 300, to: 1200, dur: 0.3, q: 1.5, vol: 0.03, attack: 0.05 });
      break;
    case "cast":
      hiss({ f: 600, to: 200, dur: 0.4, q: 0.8, vol: 0.06, type: "lowpass" });
      osc({ f: 160, to: 90, dur: 0.35, type: "sawtooth", vol: 0.03, lp: 600 });
      break;
    case "slam":
      osc({ f: 90, to: 38, dur: 0.45, type: "sine", vol: 0.16 });
      hiss({ f: 400, to: 120, dur: 0.4, q: 0.6, vol: 0.09, type: "lowpass" });
      break;
    case "hurt":
      osc({ f: 200, to: 120, dur: 0.25, type: "square", vol: 0.04, lp: 700 });
      break;
    case "civ":
      osc({ f: 660, to: 440, dur: 0.18, type: "square", vol: 0.035, lp: 1800 });
      osc({ f: 440, to: 330, dur: 0.2, type: "square", vol: 0.03, lp: 1800, delay: 0.16 });
      break;
    case "saved":
      [784, 988, 1175].forEach((f, i) => osc({ f, dur: 0.22, type: "triangle", vol: 0.05, delay: i * 0.07 }));
      break;
    case "taken":
      osc({ f: 392, dur: 0.3, type: "sine", vol: 0.04, lp: 1200 });
      osc({ f: 311, dur: 0.45, type: "sine", vol: 0.035, lp: 1200, delay: 0.24 });
      break;
    case "rush":
      osc({ f: 200, to: 800, dur: 0.4, type: "sawtooth", vol: 0.03, lp: 2000, attack: 0.05 });
      break;
    case "boss":
      osc({ f: 70, to: 55, dur: 1.4, type: "sawtooth", vol: 0.06, lp: 300, attack: 0.2 });
      hiss({ f: 200, to: 80, dur: 1.2, q: 0.7, vol: 0.05, type: "lowpass", attack: 0.2 });
      break;
    case "win":
      [523, 659, 784, 1047, 1319].forEach((f, i) => osc({ f, dur: 0.45, type: "triangle", vol: 0.05, delay: i * 0.1 }));
      break;
    case "lose":
      osc({ f: 330, dur: 0.4, type: "sine", vol: 0.04, lp: 1200 });
      osc({ f: 247, dur: 0.6, type: "sine", vol: 0.035, lp: 1200, delay: 0.3 });
      break;
  }
}
