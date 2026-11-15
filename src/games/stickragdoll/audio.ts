import { hiss, osc } from "../shared/synth";
import type { Ev } from "./engine";

/** The fighter's own effects: thuds, cracks, taiko and gongs (synthesized; respects mute). */
export function play(e: Ev) {
  switch (e) {
    case "light":
      osc({ f: 180, to: 70, dur: 0.1, type: "triangle", vol: 0.32 });
      hiss({ f: 2200, to: 500, dur: 0.06, vol: 0.2 });
      break;
    case "kick":
      osc({ f: 130, to: 55, dur: 0.14, type: "triangle", vol: 0.38 });
      hiss({ f: 1500, to: 350, dur: 0.1, vol: 0.24 });
      break;
    case "heavy":
      osc({ f: 110, to: 38, dur: 0.28, type: "sine", vol: 0.55 });
      osc({ f: 240, to: 80, dur: 0.12, type: "square", vol: 0.1, lp: 1400 });
      hiss({ f: 3200, to: 400, dur: 0.18, vol: 0.32, q: 0.7 });
      break;
    case "whoosh":
      hiss({ f: 600, to: 2400, dur: 0.11, vol: 0.05, q: 0.9 });
      break;
    case "block":
      osc({ f: 620, to: 420, dur: 0.07, type: "square", vol: 0.07, lp: 2400 });
      hiss({ f: 1800, dur: 0.05, vol: 0.12 });
      break;
    case "parry":
      for (const f of [1320, 1980, 2640]) osc({ f, to: f * 0.99, dur: 0.7, type: "triangle", vol: 0.07 });
      hiss({ f: 5000, to: 2000, dur: 0.2, vol: 0.1 });
      break;
    case "launch":
      hiss({ f: 300, to: 3000, dur: 0.3, vol: 0.12, q: 1.2 });
      break;
    case "bounce":
    case "land":
      osc({ f: 90, to: 40, dur: 0.16, type: "sine", vol: 0.35 });
      hiss({ f: 500, to: 150, dur: 0.15, vol: 0.12, type: "lowpass" });
      break;
    case "zap":
      hiss({ f: 6000, to: 800, dur: 0.35, vol: 0.3, q: 0.5 });
      osc({ f: 90, to: 40, dur: 0.4, type: "sawtooth", vol: 0.18, lp: 900 });
      break;
    case "grab":
      osc({ f: 160, to: 90, dur: 0.12, type: "triangle", vol: 0.3 });
      hiss({ f: 900, to: 300, dur: 0.12, vol: 0.12 });
      break;
    case "tech":
      osc({ f: 880, to: 1320, dur: 0.18, type: "triangle", vol: 0.12 });
      hiss({ f: 3000, to: 1200, dur: 0.15, vol: 0.12 });
      break;
    case "roll":
      hiss({ f: 400, to: 900, dur: 0.3, vol: 0.08, type: "lowpass" });
      break;
    case "throw":
      hiss({ f: 400, to: 2000, dur: 0.3, vol: 0.12 });
      osc({ f: 100, to: 45, dur: 0.25, type: "sine", vol: 0.4, delay: 0.3 });
      break;
    case "ko":
      osc({ f: 70, to: 28, dur: 1.2, type: "sine", vol: 0.6 });
      for (const f of [98, 147, 196]) osc({ f, to: f * 0.98, dur: 2.2, type: "triangle", vol: 0.08, delay: 0.05 });
      hiss({ f: 2000, to: 200, dur: 0.6, vol: 0.3 });
      break;
    case "round":
      for (const f of [220, 330, 440]) osc({ f, to: f * 0.99, dur: 1.4, type: "triangle", vol: 0.06 });
      break;
    case "fight":
      for (const d of [0, 0.14, 0.28]) {
        osc({ f: 85, to: 45, dur: 0.3, type: "sine", vol: 0.5, delay: d });
        hiss({ f: 800, to: 200, dur: 0.12, vol: 0.12, delay: d, type: "lowpass" });
      }
      break;
    case "special":
      for (const [i, f] of [220, 277, 330, 440].entries()) osc({ f, to: f * 2, dur: 0.3, type: "sawtooth", vol: 0.035, lp: 2400, delay: i * 0.03 });
      hiss({ f: 400, to: 4000, dur: 0.35, vol: 0.1 });
      break;
    case "slam":
      osc({ f: 60, to: 25, dur: 0.8, type: "sine", vol: 0.65 });
      hiss({ f: 900, to: 100, dur: 0.7, vol: 0.35, type: "lowpass" });
      break;
    case "orb":
      osc({ f: 300, to: 900, dur: 0.25, type: "sawtooth", vol: 0.06, lp: 2000 });
      hiss({ f: 2500, dur: 0.25, vol: 0.06 });
      break;
    case "jump":
      hiss({ f: 900, to: 1600, dur: 0.08, vol: 0.05 });
      break;
    case "win":
    case "perfect":
      for (const f of [110, 165, 220]) osc({ f, to: f * 0.99, dur: 2.4, type: "triangle", vol: 0.08 });
      for (const [i, f] of [440, 554, 659, 880].entries()) osc({ f, dur: 0.5, type: "square", vol: 0.04, lp: 2200, delay: 0.3 + i * 0.12 });
      break;
  }
}
