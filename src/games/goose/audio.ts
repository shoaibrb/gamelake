import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/**
 * Goose Road's own sounds: wooden dice on a felt board, soft footsteps up the scale, a goose's honk. Synthesized through
 * the shared output, so the Sound switch mutes them. A setback is a quiet pair going down, never a pop.
 */
export const gooseSfx = {
  /** A die knocking on the board. */
  clack() {
    hiss({ f: 1900 + Math.random() * 600, dur: 0.035, q: 2.2, vol: 0.05, type: "bandpass" });
    osc({ f: 260 + Math.random() * 80, dur: 0.05, type: "triangle", vol: 0.025, lp: 900 });
  },
  /** A pawn hops onto the next square: up a pentatonic step each hop. */
  hop(i: number) {
    osc({ f: pent(440, i), dur: 0.11, type: "sine", vol: 0.04, lp: 2400 });
  },
  /** The goose: two short nasal honks. */
  honk() {
    osc({ f: 330, to: 270, dur: 0.16, type: "sawtooth", vol: 0.03, lp: 1300 });
    osc({ f: 310, to: 240, dur: 0.2, type: "sawtooth", vol: 0.03, lp: 1200, delay: 0.19 });
  },
  /** Wings beating while the goose flies. */
  flap() {
    hiss({ f: 700, to: 420, dur: 0.12, q: 0.8, vol: 0.02 });
  },
  /** A jump along the road (bridge, lucky roll). */
  whoosh() {
    hiss({ f: 900, to: 2200, dur: 0.35, q: 0.7, vol: 0.025 });
  },
  /** A setback (inn, well, maze, tower, storm, bumped). */
  setback() {
    osc({ f: 330, dur: 0.18, type: "sine", vol: 0.045, lp: 900 });
    osc({ f: 247, dur: 0.28, type: "sine", vol: 0.04, delay: 0.16, lp: 900 });
  },
  /** Your turn. */
  turn() {
    osc({ f: 784, dur: 0.18, type: "sine", vol: 0.03 });
  },
  /** Someone else's emote. */
  nudge() {
    osc({ f: 523, dur: 0.14, type: "triangle", vol: 0.03, lp: 1400 });
  },
  /** Reaching 63. */
  win() {
    [0, 2, 4, 7].forEach((s, i) => osc({ f: pent(523, s), dur: 0.3, type: "triangle", vol: 0.045, delay: i * 0.12, lp: 3000 }));
  },
  /** Someone else reached 63. */
  lose() {
    osc({ f: 392, dur: 0.22, type: "sine", vol: 0.045, lp: 900 });
    osc({ f: 294, dur: 0.34, type: "sine", vol: 0.04, delay: 0.2, lp: 900 });
  },
};
