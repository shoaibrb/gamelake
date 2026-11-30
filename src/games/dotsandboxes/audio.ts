import { hiss, osc } from "../shared/synth";

/**
 * Dots and Boxes' own sounds: pen on paper, a soft tick for a box, and a few quiet notes for the end (Shoaib, 30 Nov 2026: no
 * confetti at wins, no sharp pop at a loss). Synthesized through the shared output, so the Sound switch mutes them.
 */
export const dbSfx = {
  /** A line: a short pen stroke. */
  line() {
    hiss({ dur: 0.09, f: 4200, to: 3200, q: 2.4, vol: 0.06, attack: 0.008 });
  },
  /** A box closed: a soft tick that climbs with each box in the same turn. */
  box(k: number) {
    const f = [659, 740, 831, 988, 1109, 1245][Math.min(5, Math.max(0, k - 1))];
    osc({ f, dur: 0.22, type: "sine", vol: 0.035, delay: 0.04, lp: 2600 });
  },
  /** A page turned: a new game. */
  page() {
    hiss({ dur: 0.38, f: 1400, to: 700, q: 0.7, vol: 0.03, attack: 0.06 });
  },
  /** A setup choice ticked. */
  tick() {
    hiss({ dur: 0.05, f: 3000, q: 2, vol: 0.04, attack: 0.004 });
  },
  /** Undo: the last line rubbed out. */
  undo() {
    hiss({ dur: 0.16, f: 1200, to: 800, q: 0.8, vol: 0.035, attack: 0.03 });
  },
  /** Won: warm notes climbing. */
  won() {
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.04, delay: 0.1 + i * 0.11, lp: 2200 }));
  },
  /** Lost: two quiet notes settling down. */
  lost() {
    osc({ f: 392, dur: 0.4, type: "sine", vol: 0.035, delay: 0.1, lp: 1200 });
    osc({ f: 330, dur: 0.6, type: "sine", vol: 0.03, delay: 0.32, lp: 1200 });
  },
  draw() {
    osc({ f: 440, dur: 0.4, type: "sine", vol: 0.03, delay: 0.1, lp: 1400 });
  },
  /** Their emote: a quiet knock. */
  knock() {
    osc({ f: 330, dur: 0.12, type: "sine", vol: 0.028, lp: 1200 });
  },
};
