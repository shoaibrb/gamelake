import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/**
 * Endless Lingle's own sounds: soft plastic tiles turning over on a dark table. Quiet on purpose (word games get subtle
 * sounds of their own, Shoaib 25 Nov 2026). Synthesized through the shared output, so the Sound switch mutes them.
 */
export const lgSfx = {
  /** A key pressed. */
  tap() {
    hiss({ f: 2600, dur: 0.03, q: 1.2, vol: 0.025 });
  },
  /** A tile turning over: right spot climbs with n, elsewhere a muted middle note, out a soft knock. */
  flip(mark: "correct" | "present" | "absent", n: number) {
    if (mark === "correct") osc({ f: pent(440, n), dur: 0.2, type: "sine", vol: 0.04, lp: 1800 });
    else if (mark === "present") osc({ f: 349, dur: 0.14, type: "triangle", vol: 0.03, lp: 1000 });
    else hiss({ f: 900, dur: 0.04, q: 1.4, vol: 0.03 });
  },
  /** Not a word / not enough letters: a soft low brush (never a pop). */
  nope() {
    osc({ f: 196, dur: 0.14, type: "sine", vol: 0.04, lp: 700 });
  },
  /** A word solved: three warm notes. */
  solved() {
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.36, type: "sine", vol: 0.04, delay: i * 0.08, lp: 2200 }));
  },
  /** Spare guesses carried over: a small rising chime. */
  bonus() {
    osc({ f: 880, to: 1320, dur: 0.3, type: "sine", vol: 0.03, delay: 0.3 });
  },
  /** The run is over: two low notes settling. */
  over() {
    osc({ f: 294, dur: 0.26, type: "sine", vol: 0.04, lp: 800 });
    osc({ f: 220, dur: 0.36, type: "sine", vol: 0.035, delay: 0.16, lp: 800 });
  },
  /** Someone's emote or Hops' hint: a small soft bell. */
  bell() {
    osc({ f: 1175, dur: 0.35, type: "sine", vol: 0.03 });
  },
};
