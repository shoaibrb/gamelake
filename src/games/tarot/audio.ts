import { hiss, osc } from "../shared/synth";

/**
 * Tarot's own sounds: big cardboard cards on a baize table in a café, kept soft. Synthesized through the shared output, so the
 * Sound switch mutes them.
 */
export const trSfx = {
  /** A card laid on the baize: a soft papery slap. */
  card() {
    hiss({ f: 1400, to: 700, dur: 0.07, q: 0.8, vol: 0.06, type: "bandpass" });
    osc({ f: 180, to: 140, dur: 0.06, type: "sine", vol: 0.025 });
  },
  /** A card you picked (discards): a light flick. */
  pick() {
    hiss({ f: 2600, dur: 0.035, q: 1.1, vol: 0.035, type: "bandpass" });
  },
  /** A trick swept to its winner. */
  sweep() {
    hiss({ f: 1100, to: 500, dur: 0.22, q: 0.5, vol: 0.04, attack: 0.03 });
  },
  /** A bid said: a small low bell; a pass is a softer knock. */
  bid(pass: boolean) {
    if (pass) osc({ f: 262, dur: 0.12, type: "sine", vol: 0.03, lp: 900 });
    else osc({ f: 659, dur: 0.32, type: "sine", vol: 0.04, lp: 2400 });
  },
  /** Cards dealt round the table. */
  deal() {
    for (let i = 0; i < 6; i++) hiss({ f: 1800, to: 900, dur: 0.05, q: 0.9, vol: 0.03, delay: i * 0.06, type: "bandpass" });
  },
  /** A handful shown, the partner found: two warm notes. */
  show() {
    osc({ f: 523, dur: 0.3, type: "sine", vol: 0.04, lp: 2000 });
    osc({ f: 784, dur: 0.35, type: "sine", vol: 0.035, delay: 0.08, lp: 2000 });
  },
  /** Hops' hint. */
  bell() {
    osc({ f: 1175, dur: 0.4, type: "sine", vol: 0.035 });
  },
  /** Your side made the contract (or the deal went your way). */
  made() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.045, delay: i * 0.09, lp: 2400 }));
  },
  /** It went against you: two quiet notes settling down. */
  down() {
    osc({ f: 392, dur: 0.35, type: "sine", vol: 0.04, lp: 1200 });
    osc({ f: 330, dur: 0.5, type: "sine", vol: 0.035, delay: 0.18, lp: 1200 });
  },
};
