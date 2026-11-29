import { hiss, osc } from "../shared/synth";

/**
 * Guess the Footballer's own quiet sounds (no music: a thinking game). Paper and ink: a pencil tick for a guess, the soft
 * thud of a rubber stamp for a found player, a low settling pair for a closed file, a referee's whistle at kick-off.
 * Synthesized through the shared output, so the Sound switch mutes them.
 */
type Kind = "pick" | "hint" | "solved" | "lost" | "them" | "theyWon" | "whistle" | "win";

export function gfSfx(k: Kind) {
  switch (k) {
    case "pick":
      hiss({ f: 2600, dur: 0.06, q: 0.8, vol: 0.02, type: "bandpass" });
      osc({ f: 520, to: 470, dur: 0.07, type: "triangle", vol: 0.025, lp: 1600, delay: 0.03 });
      break;
    case "hint":
      osc({ f: 659, dur: 0.14, type: "sine", vol: 0.035, lp: 2200 });
      osc({ f: 784, dur: 0.2, type: "sine", vol: 0.03, delay: 0.08, lp: 2200 });
      break;
    case "solved":
      hiss({ f: 300, dur: 0.12, q: 0.7, vol: 0.05, type: "lowpass", delay: 0.38 });
      [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.32, type: "sine", vol: 0.04, delay: 0.5 + i * 0.08, lp: 2400 }));
      break;
    case "lost":
      osc({ f: 330, dur: 0.26, type: "sine", vol: 0.04, lp: 1100 });
      osc({ f: 262, dur: 0.42, type: "sine", vol: 0.035, delay: 0.18, lp: 1100 });
      break;
    case "them":
      osc({ f: 392, dur: 0.08, type: "triangle", vol: 0.02, lp: 1400 });
      break;
    case "theyWon":
      osc({ f: 440, dur: 0.18, type: "triangle", vol: 0.03, lp: 1400 });
      osc({ f: 349, dur: 0.3, type: "triangle", vol: 0.028, delay: 0.12, lp: 1400 });
      break;
    case "whistle":
      osc({ f: 2100, to: 2280, dur: 0.12, type: "sine", vol: 0.02 });
      osc({ f: 2100, to: 2240, dur: 0.34, type: "sine", vol: 0.02, delay: 0.16 });
      break;
    case "win":
      [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.42, type: "sine", vol: 0.04, delay: i * 0.09, lp: 2400 }));
      break;
  }
}
