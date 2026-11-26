/**
 * Puddle to Sea's own sounds (synthesized, through sfxOut so the Sound switch mutes them): a soft plink per raindrop tap
 * that climbs a pentatonic step as you keep tapping, a wooden knock for a buy, a low roll for the storm, a bright pair of
 * notes for a find and a swell when the water reaches a new stage. Nothing loud: an idle game is played for hours.
 */
import { osc, hiss } from "../shared/synth";

let step = 0, lastTap = 0;
const PENT = [0, 2, 4, 7, 9, 12, 14, 16];
const note = (base: number, semis: number) => base * Math.pow(2, semis / 12);

export const puddleSfx = {
  drop() {
    const now = performance.now();
    step = now - lastTap > 1200 ? 0 : (step + 1) % PENT.length;
    lastTap = now;
    const f = note(880, PENT[step]);
    osc({ type: "sine", f, to: f * 0.72, dur: 0.16, vol: 0.05, attack: 0.002 });
    osc({ type: "triangle", f: f * 2, to: f * 1.3, dur: 0.06, vol: 0.012, attack: 0.001, lp: 4000 });
  },
  buy() {
    osc({ type: "triangle", f: 392, dur: 0.09, vol: 0.05, attack: 0.002, lp: 2400 });
    osc({ type: "triangle", f: 587, dur: 0.12, vol: 0.04, attack: 0.002, delay: 0.07, lp: 2400 });
  },
  nope() {
    osc({ type: "sine", f: 220, to: 196, dur: 0.12, vol: 0.03, attack: 0.004 });
  },
  storm() {
    hiss({ f: 900, to: 500, q: 0.4, dur: 2.4, vol: 0.05, attack: 0.5 });
    osc({ type: "sine", f: 55, to: 42, dur: 1.6, vol: 0.07, attack: 0.08, delay: 0.1 });
  },
  find() {
    osc({ type: "sine", f: 1046.5, dur: 0.18, vol: 0.04, attack: 0.002 });
    osc({ type: "sine", f: 1568, dur: 0.3, vol: 0.035, attack: 0.002, delay: 0.12 });
  },
  grow() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => osc({ type: "sine", f, dur: 0.6, vol: 0.035, attack: 0.02, delay: i * 0.11 }));
    hiss({ f: 2400, q: 0.6, dur: 1.2, vol: 0.02, attack: 0.3 });
  },
};
