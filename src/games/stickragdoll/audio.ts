import { hiss, osc } from "../shared/synth";
import type { Ev } from "./engine";

/** Stickman Ragdoll's own cartoon effects (synthesized, nothing to download; respects mute). */
export function play(e: Ev) {
  switch (e) {
    case "punch":
      osc({ f: 160, to: 70, dur: 0.12, type: "triangle", vol: 0.3 });
      hiss({ f: 1800, to: 400, dur: 0.08, vol: 0.18 });
      break;
    case "kick":
      osc({ f: 120, to: 50, dur: 0.18, type: "triangle", vol: 0.35 });
      hiss({ f: 1200, to: 300, dur: 0.14, vol: 0.22 });
      break;
    case "bonk":
      osc({ f: 520, to: 260, dur: 0.16, type: "square", vol: 0.12, lp: 2200 });
      osc({ f: 140, to: 80, dur: 0.12, type: "triangle", vol: 0.25 });
      break;
    case "squeak":
      osc({ f: 900, to: 1700, dur: 0.12, type: "sawtooth", vol: 0.08, lp: 3000 });
      osc({ f: 1700, to: 1100, dur: 0.14, type: "sawtooth", vol: 0.07, lp: 3000, delay: 0.11 });
      break;
    case "clang":
      for (const f of [820, 1240, 1980]) osc({ f, to: f * 0.97, dur: 0.6, type: "triangle", vol: 0.08 });
      osc({ f: 110, to: 60, dur: 0.15, type: "triangle", vol: 0.3 });
      break;
    case "slap":
      hiss({ f: 2600, to: 900, dur: 0.1, vol: 0.4, q: 0.6 });
      osc({ f: 220, to: 120, dur: 0.08, type: "triangle", vol: 0.2 });
      break;
    case "boing":
      osc({ f: 180, to: 520, dur: 0.25, type: "sine", vol: 0.25 });
      break;
    case "whoosh":
      hiss({ f: 500, to: 1800, dur: 0.12, vol: 0.06, q: 0.8 });
      break;
    case "jump":
      osc({ f: 260, to: 560, dur: 0.14, type: "sine", vol: 0.14 });
      break;
    case "land":
      osc({ f: 90, to: 50, dur: 0.08, type: "triangle", vol: 0.15 });
      break;
    case "splash":
      hiss({ f: 1400, to: 300, dur: 0.6, vol: 0.3, type: "lowpass", q: 0.7 });
      hiss({ f: 3000, to: 1200, dur: 0.3, vol: 0.12, delay: 0.05 });
      break;
    case "grab":
    case "throw":
      osc({ f: 300, to: 120, dur: 0.3, type: "sawtooth", vol: 0.08, lp: 1200 });
      hiss({ f: 400, to: 2400, dur: 0.3, vol: 0.12 });
      break;
    case "pickup":
      osc({ f: 660, dur: 0.08, type: "square", vol: 0.08, lp: 3000 });
      osc({ f: 990, dur: 0.12, type: "square", vol: 0.08, lp: 3000, delay: 0.07 });
      break;
    case "break":
      hiss({ f: 2000, to: 600, dur: 0.25, vol: 0.2 });
      break;
    case "tilt":
      osc({ f: 140, to: 90, dur: 0.6, type: "sawtooth", vol: 0.1, lp: 600 });
      break;
    case "dunk":
      for (const [i, f] of [392, 330, 262].entries()) osc({ f, dur: 0.2, type: "square", vol: 0.07, lp: 2000, delay: 0.25 + i * 0.13 });
      break;
    case "win":
      for (const [i, f] of [523, 659, 784, 1047].entries()) osc({ f, dur: 0.22, type: "square", vol: 0.08, lp: 2600, delay: i * 0.12 });
      break;
  }
}
