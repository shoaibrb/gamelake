import { hiss, osc } from "../shared/synth";

/** Huddle Up's own effects (synthesized, through the shared output, so the Sound switch mutes them): soft and round, like clay. */
export const huSfx = {
  jump(k: number) {
    const f = 300 + (k % 4) * 40;
    osc({ f, to: f * 1.8, dur: 0.12, type: "sine", vol: 0.07 });
  },
  land() {
    osc({ f: 140, to: 80, dur: 0.08, type: "sine", vol: 0.08 });
  },
  bonk() {
    osc({ f: 520, to: 380, dur: 0.07, type: "triangle", vol: 0.06 });
  },
  /** A crate starts sliding: a low wooden scrape. */
  push() {
    hiss({ f: 380, dur: 0.22, type: "lowpass", vol: 0.12 });
    osc({ f: 92, dur: 0.18, type: "triangle", vol: 0.06 });
  },
  thud() {
    osc({ f: 90, to: 50, dur: 0.22, type: "sine", vol: 0.16 });
    hiss({ f: 300, dur: 0.12, type: "lowpass", vol: 0.12 });
  },
  plate() {
    osc({ f: 330, dur: 0.08, type: "square", vol: 0.04, lp: 1200 });
    osc({ f: 495, dur: 0.12, type: "sine", vol: 0.05, delay: 0.06 });
  },
  key() {
    [988, 1319, 1760].forEach((f, i) => osc({ f, dur: 0.22, type: "triangle", vol: 0.07, delay: i * 0.06 }));
  },
  /** The key turns and the door swings open. */
  open() {
    osc({ f: 220, to: 160, dur: 0.35, type: "sawtooth", vol: 0.04, lp: 700 });
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.4, type: "sine", vol: 0.07, delay: 0.2 + i * 0.08 }));
  },
  /** Someone steps through the door: a soft pop. */
  in(k: number) {
    osc({ f: 660 + (k % 4) * 60, to: 1100, dur: 0.1, type: "sine", vol: 0.08 });
  },
  ouch() {
    osc({ f: 440, to: 180, dur: 0.3, type: "triangle", vol: 0.09 });
    hiss({ f: 1800, to: 600, dur: 0.25, q: 1, vol: 0.08 });
  },
  win() {
    [523, 659, 784, 1046, 1319].forEach((f, i) => osc({ f, dur: 0.5, type: i % 2 ? "sine" : "triangle", vol: 0.08, delay: i * 0.07 }));
  },
};
