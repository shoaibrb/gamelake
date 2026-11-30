import { hiss, osc } from "../shared/synth";

/**
 * Tic-Tac-Toe's own sounds: chalk on slate, and a few quiet notes for a round or a match (Shoaib, 30 Nov 2026: no confetti at
 * wins, no sharp pop at a loss). Synthesized through the shared output, so the Sound switch mutes them.
 */
export const tttSfx = {
  /** A mark: two short dry strokes for an X, one longer sweep for an O. */
  mark(who: "X" | "O") {
    if (who === "X") {
      hiss({ dur: 0.11, f: 3400, to: 2500, q: 2.2, vol: 0.09, attack: 0.012 });
      hiss({ dur: 0.11, f: 3100, to: 2300, q: 2.2, vol: 0.08, attack: 0.012, delay: 0.12 });
    } else hiss({ dur: 0.24, f: 2500, to: 3600, q: 2, vol: 0.08, attack: 0.02 });
  },
  /** The winning line chalked through. */
  line() {
    hiss({ dur: 0.32, f: 2200, to: 3800, q: 1.8, vol: 0.07, attack: 0.03, delay: 0.05 });
  },
  /** The board wiped for the next round. */
  wipe() {
    hiss({ dur: 0.5, f: 900, to: 600, q: 0.6, vol: 0.03, attack: 0.08 });
  },
  /** Undo: the last mark rubbed out. */
  undo() {
    hiss({ dur: 0.18, f: 1200, to: 800, q: 0.8, vol: 0.035, attack: 0.03 });
  },
  /** Hops' hint: a small soft bell. */
  bell() {
    osc({ f: 1046, dur: 0.45, type: "sine", vol: 0.03, lp: 2400 });
  },
  /** A round or a match won: warm notes climbing. */
  won() {
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.04, delay: 0.1 + i * 0.11, lp: 2200 }));
  },
  /** Lost: two quiet notes settling down, nothing loud. */
  lost() {
    osc({ f: 392, dur: 0.4, type: "sine", vol: 0.035, delay: 0.1, lp: 1200 });
    osc({ f: 330, dur: 0.6, type: "sine", vol: 0.03, delay: 0.32, lp: 1200 });
  },
  /** A full board with no line. */
  draw() {
    osc({ f: 440, dur: 0.4, type: "sine", vol: 0.03, delay: 0.1, lp: 1400 });
  },
  /** Their emote or their arrival: a quiet knock. */
  knock() {
    osc({ f: 330, dur: 0.12, type: "sine", vol: 0.028, lp: 1200 });
  },
};
