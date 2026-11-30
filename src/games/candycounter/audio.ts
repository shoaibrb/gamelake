/**
 * Candy Counter's own sounds (synthesized, through sfxOut so the Sound switch mutes them): a soft sugar "tink" per tap that
 * climbs a pentatonic step while you keep tapping, a wooden knock for a buy, a little slide when a machine moves along the
 * counter, a music-box run for a new mix, a shop bell for a served order and a soft fanfare when the shop grows. Quiet
 * throughout: an idle game is played for hours.
 */
import { osc, hiss } from "../shared/synth";

let step = 0, lastTap = 0;
const PENT = [0, 2, 4, 7, 9, 12, 14, 16];
const note = (base: number, semis: number) => base * Math.pow(2, semis / 12);

export const candySfx = {
  tap() {
    const now = performance.now();
    step = now - lastTap > 1200 ? 0 : (step + 1) % PENT.length;
    lastTap = now;
    const f = note(784, PENT[step]);
    osc({ type: "triangle", f, dur: 0.12, vol: 0.03, attack: 0.002, lp: 3200 });
    osc({ type: "sine", f: f * 3, dur: 0.06, vol: 0.008, attack: 0.001 });
  },
  buy() {
    osc({ type: "triangle", f: 330, to: 294, dur: 0.12, vol: 0.05, attack: 0.002, lp: 1600 });
    osc({ type: "sine", f: 660, dur: 0.18, vol: 0.022, attack: 0.004, delay: 0.06 });
  },
  nope() {
    osc({ type: "sine", f: 220, to: 196, dur: 0.12, vol: 0.028, attack: 0.004 });
  },
  slide() {
    hiss({ f: 900, to: 500, q: 0.8, dur: 0.18, vol: 0.02, attack: 0.02 });
    osc({ type: "triangle", f: 392, dur: 0.1, vol: 0.025, attack: 0.002, delay: 0.12, lp: 1400 });
  },
  mix() {
    [0, 4, 7, 12, 16].forEach((s, i) => osc({ type: "sine", f: note(1046.5, s), dur: 0.35, vol: 0.022, attack: 0.002, delay: i * 0.07 }));
  },
  serve() {
    osc({ type: "sine", f: 1567, dur: 0.6, vol: 0.03, attack: 0.002 });
    osc({ type: "sine", f: 2093, dur: 0.5, vol: 0.018, attack: 0.002, delay: 0.02 });
    osc({ type: "sine", f: 1318.5, dur: 0.5, vol: 0.02, attack: 0.002, delay: 0.16 });
  },
  order() {
    osc({ type: "sine", f: 1175, dur: 0.18, vol: 0.022, attack: 0.002 });
    osc({ type: "sine", f: 1568, dur: 0.24, vol: 0.02, attack: 0.002, delay: 0.1 });
  },
  rush() {
    [523.25, 659.25, 784, 1046.5].forEach((f, i) => osc({ type: "triangle", f, dur: 0.3, vol: 0.03, attack: 0.004, delay: i * 0.06, lp: 3000 }));
    hiss({ f: 2400, to: 1200, q: 0.6, dur: 0.8, vol: 0.015, attack: 0.05 });
  },
  grow() {
    [261.6, 329.6, 392, 523.25].forEach((f, i) => osc({ type: "triangle", f, dur: 0.9, vol: 0.03, attack: 0.03, delay: i * 0.11, lp: 2400 }));
    osc({ type: "sine", f: 130.8, dur: 1.2, vol: 0.04, attack: 0.1 });
  },
  /** a candy landing in the jar: a tiny glassy tick, a little higher now and then */
  land() {
    const f = 2200 + Math.random() * 700;
    osc({ type: "sine", f, dur: 0.05, vol: 0.012, attack: 0.001 });
  },
  /** a burst of sweets from a tapped machine: a soft sugary rattle under the tap note */
  burst() {
    hiss({ f: 5200, to: 3600, q: 1.2, dur: 0.12, vol: 0.012, attack: 0.002 });
  },
  /** the golden candy: a glittering run up the scale */
  golden() {
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => osc({ type: "sine", f: note(1046.5, s), dur: 0.4, vol: 0.022, attack: 0.002, delay: i * 0.05 }));
    hiss({ f: 6000, to: 9000, q: 0.7, dur: 0.6, vol: 0.01, attack: 0.05 });
  },
  /** a level up: two bright notes and a sparkle */
  levelUp() {
    osc({ type: "triangle", f: 659.25, dur: 0.14, vol: 0.035, attack: 0.003, lp: 3000 });
    osc({ type: "triangle", f: 987.8, dur: 0.24, vol: 0.035, attack: 0.003, delay: 0.08, lp: 3200 });
    osc({ type: "sine", f: 1975.5, dur: 0.3, vol: 0.012, attack: 0.002, delay: 0.16 });
  },
  /** the till after an order: a bell, then coins */
  till() {
    osc({ type: "sine", f: 2637, dur: 0.5, vol: 0.02, attack: 0.001, delay: 0.05 });
    [0, 0.07, 0.13, 0.2].forEach((d, i) => osc({ type: "triangle", f: 1800 + i * 260, dur: 0.08, vol: 0.016, attack: 0.001, delay: 0.22 + d }));
  },
  /** a new machine on the counter: a little fanfare */
  fanfare() {
    [[523.25, 0], [659.25, 0.12], [784, 0.24], [1046.5, 0.38], [784, 0.62], [1046.5, 0.74]].forEach(([f, d]) => {
      osc({ type: "triangle", f, dur: 0.45, vol: 0.032, attack: 0.006, delay: d, lp: 3200 });
      osc({ type: "sine", f: f / 2, dur: 0.45, vol: 0.02, attack: 0.01, delay: d });
    });
  },
  move() {
    hiss({ f: 600, to: 2400, q: 0.4, dur: 1.4, vol: 0.03, attack: 0.1 });
    [392, 523.25, 659.25, 784, 1046.5].forEach((f, i) => osc({ type: "sine", f, dur: 1, vol: 0.025, attack: 0.02, delay: 0.3 + i * 0.12 }));
  },
};
