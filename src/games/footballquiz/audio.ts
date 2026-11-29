import { hiss, osc } from "../shared/synth";

/**
 * Football Quiz's own sounds (no music: a quiz, the crowd is the music). The thump of a boot on the ball, the swish of
 * the net for a goal, a glove's slap for a save, a quick crowd swell, a referee's whistle. Quiet, through the shared
 * output, so the Sound switch mutes them.
 */
type Kind = "kick" | "net" | "save" | "whistle" | "tick" | "win" | "lost" | "pick";

export function fqSfx(k: Kind) {
  switch (k) {
    case "kick":
      osc({ f: 140, to: 60, dur: 0.12, type: "sine", vol: 0.07 });
      hiss({ f: 900, dur: 0.05, q: 0.7, vol: 0.03, type: "lowpass" });
      break;
    case "net":
      hiss({ f: 3200, to: 1200, dur: 0.34, q: 0.5, vol: 0.03, type: "bandpass", delay: 0.18 });
      hiss({ f: 700, to: 1400, dur: 0.9, q: 0.4, vol: 0.025, type: "bandpass", delay: 0.24, attack: 0.2 });
      break;
    case "save":
      hiss({ f: 1600, dur: 0.07, q: 1.2, vol: 0.06, type: "bandpass", delay: 0.18 });
      osc({ f: 240, to: 180, dur: 0.18, type: "triangle", vol: 0.03, lp: 1000, delay: 0.2 });
      break;
    case "whistle":
      osc({ f: 2100, to: 2280, dur: 0.12, type: "sine", vol: 0.02 });
      osc({ f: 2100, to: 2240, dur: 0.34, type: "sine", vol: 0.02, delay: 0.16 });
      break;
    case "tick":
      osc({ f: 1180, dur: 0.035, type: "square", vol: 0.01, lp: 3000 });
      break;
    case "pick":
      osc({ f: 660, dur: 0.06, type: "triangle", vol: 0.02, lp: 2400 });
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
