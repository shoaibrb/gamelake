import { hiss, osc } from "../shared/synth";

/**
 * The Hardest Game's own sounds: glassy, short and quiet, so a hundred fails in a row never grate. Synthesized, through
 * the shared output, so the Sound switch mutes them. A fail is a soft falling pair, never a pop.
 */
export const hgSfx = {
  /** Touched an orb: a soft glass knock going down. */
  fail() {
    osc({ f: 392, dur: 0.16, type: "sine", vol: 0.06, lp: 1400 });
    osc({ f: 262, dur: 0.26, type: "triangle", vol: 0.045, delay: 0.08, lp: 900 });
    hiss({ f: 1800, to: 600, dur: 0.12, q: 0.8, vol: 0.025 });
  },
  /** Back on the pad. */
  respawn() {
    osc({ f: 523, dur: 0.12, type: "sine", vol: 0.025, lp: 2000 });
  },
  /** A coin: two bright bell notes, a little higher for each coin taken. */
  coin(k: number) {
    const base = 880 * Math.pow(2, Math.min(k, 6) / 12);
    osc({ f: base, dur: 0.18, type: "sine", vol: 0.05 });
    osc({ f: base * 1.5, dur: 0.22, type: "sine", vol: 0.03, delay: 0.06 });
  },
  /** Reached a checkpoint: a warm chord. */
  check() {
    [440, 554, 659].forEach((f, i) => osc({ f, dur: 0.35, type: "sine", vol: 0.035, delay: i * 0.04, lp: 2200 }));
  },
  /** The finish without every coin. */
  needCoins() {
    osc({ f: 330, dur: 0.14, type: "triangle", vol: 0.04, lp: 1200 });
    osc({ f: 330, dur: 0.14, type: "triangle", vol: 0.035, delay: 0.16, lp: 1200 });
  },
  /** Level cleared: a rising run. */
  win() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.045, delay: i * 0.08, lp: 3000 }));
  },
  /** A tap on the menu. */
  tap() {
    hiss({ f: 2600, dur: 0.03, q: 1.2, vol: 0.02 });
  },
};
