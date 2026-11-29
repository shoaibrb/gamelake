import { hiss, osc } from "../shared/synth";

/**
 * General Knowledge Quiz's own sounds: paper and a pencil, a soft bell for a right answer, a low pair of notes for a
 * wrong one. Quiet (a quiz; no music), through the shared output, so the Sound switch mutes them.
 */
type Kind = "turn" | "pick" | "right" | "wrong" | "tick" | "hint" | "win" | "lost";

export function gkSfx(k: Kind) {
  switch (k) {
    case "turn":
      hiss({ f: 2600, to: 1200, dur: 0.18, q: 0.6, vol: 0.02, type: "bandpass" });
      break;
    case "pick":
      hiss({ f: 3400, dur: 0.04, q: 1.4, vol: 0.025, type: "bandpass" });
      osc({ f: 520, dur: 0.05, type: "triangle", vol: 0.015, lp: 1800 });
      break;
    case "right":
      osc({ f: 784, dur: 0.32, type: "sine", vol: 0.035, lp: 2600 });
      osc({ f: 1175, dur: 0.42, type: "sine", vol: 0.025, delay: 0.08, lp: 2600 });
      break;
    case "wrong":
      osc({ f: 294, dur: 0.22, type: "sine", vol: 0.035, lp: 900 });
      osc({ f: 247, dur: 0.32, type: "sine", vol: 0.03, delay: 0.14, lp: 900 });
      break;
    case "tick":
      osc({ f: 1320, dur: 0.03, type: "triangle", vol: 0.012, lp: 2600 });
      break;
    case "hint":
      hiss({ f: 1800, to: 3200, dur: 0.22, q: 0.8, vol: 0.02, type: "bandpass" });
      hiss({ f: 1800, to: 3200, dur: 0.22, q: 0.8, vol: 0.02, type: "bandpass", delay: 0.16 });
      break;
    case "win":
      [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.4, type: "sine", vol: 0.035, delay: i * 0.09, lp: 2400 }));
      break;
    case "lost":
      osc({ f: 330, dur: 0.26, type: "sine", vol: 0.035, lp: 1100 });
      osc({ f: 262, dur: 0.42, type: "sine", vol: 0.03, delay: 0.18, lp: 1100 });
      break;
  }
}
