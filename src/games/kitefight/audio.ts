import { hiss, osc } from "../shared/synth";

/** Kite Fight's own effects (synthesized, through the shared output, so the Sound switch mutes them): airy and bright. */
export const kiteSfx = {
  /** A spool reeled in: a small rising pluck. */
  reel() {
    osc({ f: 880 + Math.random() * 160, to: 1320, dur: 0.09, type: "triangle", vol: 0.045 });
  },
  /** You cut a kite loose: a sharp snip, then a high ring as it sails away. */
  cut() {
    hiss({ f: 4200, dur: 0.07, type: "highpass", vol: 0.12 });
    osc({ f: 1560, to: 1980, dur: 0.22, type: "sine", vol: 0.07, delay: 0.04 });
    osc({ f: 2340, dur: 0.3, type: "sine", vol: 0.04, delay: 0.09 });
  },
  /** A string chopped further back. */
  chop() {
    hiss({ f: 3400, dur: 0.05, type: "highpass", vol: 0.08 });
    osc({ f: 1100, to: 700, dur: 0.1, type: "triangle", vol: 0.05 });
  },
  /** Your own kite cut: the line twangs and the kite tumbles off. */
  lost() {
    osc({ f: 420, to: 120, dur: 0.6, type: "triangle", vol: 0.12 });
    hiss({ f: 900, to: 200, dur: 0.7, type: "bandpass", vol: 0.07 });
  },
  /** Pull: a gust of wind. */
  gust() {
    hiss({ f: 500, to: 1400, dur: 0.35, type: "bandpass", vol: 0.06 });
  },
  launch() {
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.18, type: "sine", vol: 0.06, delay: i * 0.06 }));
  },
};
