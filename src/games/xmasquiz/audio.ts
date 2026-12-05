import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/**
 * Christmas Quiz sounds (5 Dec 2026 revamp): soft sleigh-bell chimes that climb with the snowball, a quiet pair of notes
 * for a miss, a paper tick for the next card. No music: a quiz (Shoaib, 21 Nov 2026).
 */
export const xqSfx = {
  /** A right answer: a little bell, one step higher for every answer in the snowball. */
  right(mult = 1) {
    const f = pent(784, mult - 1);
    osc({ f, dur: 0.5, type: "sine", vol: 0.05, lp: 4000 });
    osc({ f: f * 2.01, dur: 0.3, type: "sine", vol: 0.016, delay: 0.01 });
    hiss({ f: 7200, to: 6000, dur: 0.12, q: 2, vol: 0.012, delay: 0.02 });
  },
  /** Wrong or out of time: two quiet notes settling. */
  wrong() {
    osc({ f: 330, dur: 0.22, type: "triangle", vol: 0.035, lp: 900 });
    osc({ f: 262, dur: 0.32, type: "triangle", vol: 0.03, delay: 0.13, lp: 900 });
  },
  /** A choice on a screen, the next card. */
  tap() {
    hiss({ f: 2600, to: 2000, dur: 0.035, q: 1.2, vol: 0.022 });
  },
  /** The round is done: a short jingle up the scale. */
  end() {
    [0, 2, 4, 7].forEach((n, i) => osc({ f: pent(523, n), dur: 0.42, type: "sine", vol: 0.04, delay: i * 0.1, lp: 3200 }));
  },
  /** The big screen: someone joined the room. */
  join() {
    osc({ f: 1046, dur: 0.25, type: "sine", vol: 0.03 });
  },
};
