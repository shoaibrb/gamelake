import { hiss, osc } from "../shared/synth";

/**
 * Football Bingo's own sounds (no music: a reflex game, the clock is the tension). A sticker peeling off its backing, a
 * soft slap when it lands on the page, a short paper tear for a wrong slot, a tick as the last seconds run out, a
 * referee's whistle at kick-off. Quiet, through the shared output, so the Sound switch mutes them.
 */
type Kind = "peel" | "stick" | "tear" | "tick" | "back" | "whistle" | "win" | "lost" | "them";

export function fbSfx(k: Kind, n = 0) {
  switch (k) {
    case "peel":
      hiss({ f: 3800, to: 1800, dur: 0.12, q: 0.6, vol: 0.018, type: "bandpass" });
      break;
    case "stick":
      hiss({ f: 420, dur: 0.07, q: 0.8, vol: 0.05, type: "lowpass" });
      osc({ f: 523 * Math.pow(2, Math.min(n, 8) / 12), dur: 0.16, type: "sine", vol: 0.035, lp: 2400, delay: 0.03 });
      break;
    case "tear":
      hiss({ f: 2400, to: 900, dur: 0.22, q: 1.4, vol: 0.04, type: "bandpass" });
      osc({ f: 220, to: 180, dur: 0.24, type: "triangle", vol: 0.03, lp: 900 });
      break;
    case "tick":
      osc({ f: 1320, dur: 0.035, type: "square", vol: 0.012, lp: 3000 });
      break;
    case "back":
      hiss({ f: 900, to: 500, dur: 0.16, q: 0.7, vol: 0.025, type: "bandpass" });
      break;
    case "them":
      osc({ f: 392, dur: 0.07, type: "triangle", vol: 0.018, lp: 1400 });
      break;
    case "whistle":
      osc({ f: 2100, to: 2280, dur: 0.12, type: "sine", vol: 0.02 });
      osc({ f: 2100, to: 2240, dur: 0.34, type: "sine", vol: 0.02, delay: 0.16 });
      break;
    case "win":
      [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.42, type: "sine", vol: 0.04, delay: i * 0.09, lp: 2400 }));
      break;
    case "lost":
      osc({ f: 330, dur: 0.26, type: "sine", vol: 0.04, lp: 1100 });
      osc({ f: 262, dur: 0.42, type: "sine", vol: 0.035, delay: 0.18, lp: 1100 });
      break;
  }
}
