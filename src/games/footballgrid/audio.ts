import { hiss, osc } from "../shared/synth";

/**
 * Football Grid's own quiet sounds (no music: a thinking game). A soft tap, a warm pair for a right name, a low settling pair
 * for a wrong one (never a pop), a referee's whistle at kick-off. Synthesized through the shared output, so the Sound switch
 * mutes them.
 */
type Kind = "tap" | "right" | "wrong" | "them" | "whistle" | "win" | "end";

export function fgSfx(k: Kind) {
  switch (k) {
    case "tap":
      osc({ f: 660, to: 600, dur: 0.05, type: "triangle", vol: 0.03, lp: 1800 });
      break;
    case "right":
      osc({ f: 587, dur: 0.18, type: "sine", vol: 0.05, lp: 2400 });
      osc({ f: 880, dur: 0.26, type: "sine", vol: 0.045, delay: 0.09, lp: 2400 });
      break;
    case "them":
      osc({ f: 392, dur: 0.16, type: "triangle", vol: 0.035, lp: 1600 });
      osc({ f: 523, dur: 0.2, type: "triangle", vol: 0.03, delay: 0.08, lp: 1600 });
      break;
    case "wrong":
      osc({ f: 294, dur: 0.2, type: "sine", vol: 0.045, lp: 800 });
      osc({ f: 247, dur: 0.3, type: "sine", vol: 0.04, delay: 0.12, lp: 800 });
      break;
    case "whistle":
      osc({ f: 2100, to: 2280, dur: 0.12, type: "sine", vol: 0.02 });
      osc({ f: 2100, to: 2240, dur: 0.34, type: "sine", vol: 0.02, delay: 0.16 });
      break;
    case "win":
      [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.045, delay: i * 0.09, lp: 2400 }));
      hiss({ f: 3000, dur: 0.7, q: 0.5, vol: 0.012, delay: 0.05, type: "highpass" });
      break;
    case "end":
      osc({ f: 392, dur: 0.26, type: "sine", vol: 0.045, lp: 1200 });
      osc({ f: 330, dur: 0.42, type: "sine", vol: 0.04, delay: 0.18, lp: 1200 });
      break;
  }
}
