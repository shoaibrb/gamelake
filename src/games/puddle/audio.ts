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
  /** a drop landing on the water: a tiny, quiet plink (rate-limited by the caller) */
  land() {
    const f = 1500 + Math.random() * 700;
    osc({ type: "sine", f, to: f * 1.5, dur: 0.06, vol: 0.016, attack: 0.002 });
  },
  /** a fish leaping out, and back in */
  splash() {
    hiss({ f: 2600, to: 700, q: 0.7, dur: 0.32, vol: 0.03, attack: 0.01 });
    osc({ type: "sine", f: 240, to: 480, dur: 0.18, vol: 0.025, attack: 0.004 });
  },
  /** a fish caught: a round bubble going up */
  bloop() {
    osc({ type: "sine", f: 330, to: 880, dur: 0.18, vol: 0.06, attack: 0.004 });
    osc({ type: "sine", f: 990, to: 1320, dur: 0.24, vol: 0.03, attack: 0.004, delay: 0.09 });
  },
  /** the golden raindrop: a bright run up the scale */
  golden() {
    [0, 4, 7, 11, 14, 19].forEach((s2, i) => osc({ type: "sine", f: note(784, s2), dur: 0.5, vol: 0.035, attack: 0.004, delay: i * 0.06 }));
  },
  /** a level bought: a small shimmer over the buy's knock */
  level() {
    osc({ type: "sine", f: 1318.5, dur: 0.25, vol: 0.022, attack: 0.003, delay: 0.1 });
    osc({ type: "sine", f: 1760, dur: 0.3, vol: 0.018, attack: 0.003, delay: 0.16 });
  },
  /** far thunder: the storm is charged (quiet), or lightning while it pours */
  thunder(loud = false) {
    hiss({ f: 320, to: 80, q: 0.5, dur: loud ? 2 : 1.4, vol: loud ? 0.07 : 0.035, attack: 0.04 });
    osc({ type: "sine", f: 52, to: 38, dur: loud ? 1.5 : 1, vol: loud ? 0.07 : 0.035, attack: 0.05 });
  },
  grow() {
    // a harp run up two octaves over a low note
    [0, 4, 7, 12, 16, 19, 24].forEach((s2, i) => osc({ type: "triangle", f: note(392, s2), dur: 1.1, vol: 0.035, attack: 0.004, delay: i * 0.085, lp: 3200 }));
    osc({ type: "sine", f: 98, dur: 1.8, vol: 0.05, attack: 0.05 });
    hiss({ f: 2400, q: 0.6, dur: 1.2, vol: 0.02, attack: 0.3 });
  },
};
