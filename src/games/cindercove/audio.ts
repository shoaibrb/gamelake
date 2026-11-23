import { hiss, osc } from "../shared/synth";

/** Cinder Cove's own effects (synthesized, through the shared output, so the Sound switch mutes them). */
export const ccSfx = {
  /** A spark: a bright crackle and a rising glint. */
  spark() {
    hiss({ f: 5200, to: 7000, dur: 0.09, q: 3, vol: 0.12 });
    osc({ f: 880, to: 1760, dur: 0.16, type: "triangle", vol: 0.1 });
  },
  /** A pearl: a soft round chime with a drop under it. */
  pearl() {
    osc({ f: 1046, dur: 0.35, type: "sine", vol: 0.12 });
    osc({ f: 1568, dur: 0.28, type: "sine", vol: 0.06, delay: 0.05 });
    osc({ f: 420, to: 760, dur: 0.12, type: "sine", vol: 0.08 });
  },
  jump(k: number) {
    osc({ f: k ? 330 : 260, to: k ? 560 : 470, dur: 0.12, type: "triangle", vol: 0.06, lp: 2400 });
  },
  land() {
    hiss({ f: 260, dur: 0.08, type: "lowpass", vol: 0.12 });
  },
  plate() {
    osc({ f: 196, dur: 0.1, type: "square", vol: 0.04, lp: 900 });
    hiss({ f: 1200, dur: 0.05, q: 2, vol: 0.06 });
  },
  /** Steam starts rising from a vent. */
  steam() {
    hiss({ f: 2600, to: 1400, dur: 0.6, q: 0.7, vol: 0.12, attack: 0.05 });
  },
  /** Wick in the sea: a fizzle. Drip in the lava: a sizzle. */
  fall(k: number) {
    if (k === 0) {
      hiss({ f: 3000, to: 600, dur: 0.5, q: 1.2, vol: 0.2 });
      osc({ f: 300, to: 90, dur: 0.4, type: "sine", vol: 0.1 });
    } else {
      hiss({ f: 6000, to: 2000, dur: 0.45, q: 0.8, vol: 0.18 });
      osc({ f: 520, to: 140, dur: 0.35, type: "triangle", vol: 0.08 });
    }
  },
  /** Both home: a little chord, fire then water. */
  win() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.5, type: i % 2 ? "sine" : "triangle", vol: 0.08, delay: i * 0.08 }));
  },
};
