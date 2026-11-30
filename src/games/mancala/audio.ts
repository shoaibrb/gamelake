import { hiss, osc } from "../shared/synth";

/**
 * Mancala's own sounds: glass stones clicking into wooden bowls (a little higher stone by stone), a deeper knock into a
 * store, a soft rattle when stones are taken, two warm notes for a free turn, and quiet notes at the end (never a loud
 * sound at a loss). Through the shared output, so the Sound switch mutes them.
 */
export const mcSfx = {
  /** The stones leave the pit: a short wooden scoop. */
  lift() {
    hiss({ dur: 0.08, f: 1800, to: 900, q: 1.2, vol: 0.025, attack: 0.005 });
  },
  /** Stone k drops into a pit. */
  drop(k: number) {
    const f = 1500 + Math.min(k, 14) * 70;
    osc({ f, to: f * 0.92, dur: 0.05, type: "sine", vol: 0.035, lp: 4200 });
    osc({ f: 260, to: 200, dur: 0.06, type: "triangle", vol: 0.025, lp: 900 });
  },
  /** A stone drops into a store: a deeper knock. */
  store() {
    osc({ f: 900, to: 820, dur: 0.06, type: "sine", vol: 0.03, lp: 3000 });
    osc({ f: 180, to: 140, dur: 0.1, type: "triangle", vol: 0.04, lp: 700 });
  },
  /** Stones taken across: a soft rattle into the store. */
  take(n: number) {
    for (let k = 0; k < Math.min(n, 8); k++) {
      const f = 1300 + ((k * 37) % 5) * 110;
      osc({ f, to: f * 0.9, dur: 0.04, type: "sine", vol: 0.025, delay: k * 0.045, lp: 4000 });
    }
    osc({ f: 160, to: 120, dur: 0.16, type: "triangle", vol: 0.035, delay: 0.05, lp: 600 });
  },
  /** A free turn: two warm notes going up. */
  free() {
    osc({ f: 587, dur: 0.3, type: "sine", vol: 0.03, lp: 2400 });
    osc({ f: 880, dur: 0.45, type: "sine", vol: 0.03, delay: 0.11, lp: 2400 });
  },
  /** Pointing at a pit / the first tap on a phone. */
  tick() {
    hiss({ dur: 0.03, f: 3000, q: 2, vol: 0.02, attack: 0.003 });
  },
  /** Your turn comes round, or the opponent sits down: a wood knock. */
  knock() {
    osc({ f: 330, to: 260, dur: 0.07, type: "triangle", vol: 0.04, lp: 1400 });
  },
  won() {
    [523, 659, 784, 1047].forEach((f, i) => osc({ f, dur: 0.6, type: "sine", vol: 0.04, delay: 0.1 + i * 0.12, lp: 2400 }));
  },
  /** Lost: two quiet notes settling down. */
  lost() {
    osc({ f: 392, dur: 0.45, type: "sine", vol: 0.035, delay: 0.1, lp: 1200 });
    osc({ f: 330, dur: 0.7, type: "sine", vol: 0.03, delay: 0.36, lp: 1200 });
  },
  draw() {
    osc({ f: 440, dur: 0.4, type: "sine", vol: 0.03, delay: 0.1, lp: 1400 });
  },
  ping() {
    osc({ f: 660, dur: 0.15, type: "sine", vol: 0.025, lp: 1600 });
  },
};
