import { hiss, osc } from "../shared/synth";

/**
 * Arrow Words' own sounds: a pencil on paper, quiet and soft (Shoaib, 25 Nov 2026: word games get subtle sounds of
 * their own, never the shared sharp ones). Synthesized, through the shared output, so the Sound switch mutes them.
 */
export const awSfx = {
  /** A letter written: a short pencil stroke. */
  letter() {
    hiss({ f: 3800, to: 2600, dur: 0.05, q: 0.9, vol: 0.035, type: "bandpass" });
  },
  /** A letter rubbed out: a softer, lower stroke. */
  erase() {
    hiss({ f: 1600, to: 1100, dur: 0.08, q: 0.7, vol: 0.03 });
  },
  /** Picking a word or a square: a light paper touch. */
  pick() {
    hiss({ f: 2200, dur: 0.025, q: 1.2, vol: 0.025 });
  },
  /** A word filled in: two soft marimba notes. */
  word() {
    osc({ f: 659, dur: 0.22, type: "sine", vol: 0.05, lp: 1800 });
    osc({ f: 880, dur: 0.26, type: "sine", vol: 0.04, delay: 0.07, lp: 1800 });
  },
  /** Wrong letters in a full grid: a low, gentle pair going down (never a pop). */
  wrong() {
    osc({ f: 294, dur: 0.18, type: "sine", vol: 0.05, lp: 900 });
    osc({ f: 247, dur: 0.24, type: "sine", vol: 0.045, delay: 0.12, lp: 900 });
  },
  /** Check found nothing wrong, a hint, the race starting: a small soft bell. */
  bell() {
    osc({ f: 1175, dur: 0.4, type: "sine", vol: 0.035 });
    osc({ f: 1760, dur: 0.3, type: "sine", vol: 0.015, delay: 0.02 });
  },
  /** Someone else's emote. */
  nudge() {
    osc({ f: 523, dur: 0.14, type: "triangle", vol: 0.03, lp: 1400 });
  },
  /** The grid solved: a short warm rising line. */
  solved() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.045, delay: i * 0.09, lp: 2400 }));
  },
};
