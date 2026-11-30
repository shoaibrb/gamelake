/**
 * Starseed's own sounds (synthesized, through sfxOut so the Sound switch mutes them): a soft glassy chime per tap that climbs a
 * pentatonic step while you keep tapping, a low knock for a buy, a shimmer for a comet, a bright swell for an alignment flare,
 * a deep bloom when the star grows and a long roar for the supernova. Quiet throughout: an idle game is played for hours.
 */
import { osc, hiss } from "../shared/synth";

let step = 0, lastTap = 0, landStep = 0, lastLand = 0;
const PENT = [0, 2, 4, 7, 9, 12, 14, 16];
const note = (base: number, semis: number) => base * Math.pow(2, semis / 12);

export const starSfx = {
  tap() {
    const now = performance.now();
    step = now - lastTap > 1200 ? 0 : (step + 1) % PENT.length;
    lastTap = now;
    const f = note(660, PENT[step]);
    osc({ type: "sine", f, dur: 0.22, vol: 0.04, attack: 0.003 });
    osc({ type: "sine", f: f * 2.01, dur: 0.12, vol: 0.012, attack: 0.002 });
  },
  buy() {
    osc({ type: "triangle", f: 220, to: 196, dur: 0.14, vol: 0.05, attack: 0.003, lp: 1400 });
    osc({ type: "sine", f: 440, dur: 0.16, vol: 0.025, attack: 0.004, delay: 0.05 });
  },
  nope() {
    osc({ type: "sine", f: 196, to: 174, dur: 0.12, vol: 0.03, attack: 0.004 });
  },
  tune() {
    [392, 587.33, 783.99].forEach((f, i) => osc({ type: "sine", f, dur: 0.5, vol: 0.03, attack: 0.01, delay: i * 0.07 }));
  },
  comet() {
    hiss({ f: 5200, to: 2600, q: 1.2, dur: 0.6, vol: 0.025, attack: 0.02 });
    osc({ type: "sine", f: 1318.5, dur: 0.3, vol: 0.03, attack: 0.002, delay: 0.05 });
    osc({ type: "sine", f: 1975.5, dur: 0.4, vol: 0.025, attack: 0.002, delay: 0.14 });
  },
  boost() {
    [784, 988, 1175, 1568].forEach((f, i) => osc({ type: "sine", f, dur: 0.35, vol: 0.025, attack: 0.004, delay: i * 0.06 }));
  },
  flare(perfect: boolean) {
    hiss({ f: 1800, to: 600, q: 0.5, dur: 1.4, vol: 0.035, attack: 0.05 });
    const base = perfect ? 523.25 : 392;
    [0, 4, 7, 12].forEach((s, i) => osc({ type: "sine", f: note(base, s), dur: 1.2, vol: 0.03, attack: 0.02, delay: i * 0.05 }));
  },
  grow() {
    osc({ type: "sine", f: 65.4, to: 98, dur: 1.6, vol: 0.06, attack: 0.3 });
    [261.6, 329.6, 392, 523.25].forEach((f, i) => osc({ type: "sine", f, dur: 0.9, vol: 0.03, attack: 0.05, delay: 0.2 + i * 0.12 }));
  },
  find() {
    osc({ type: "sine", f: 987.8, dur: 0.2, vol: 0.035, attack: 0.002 });
    osc({ type: "sine", f: 1480, dur: 0.32, vol: 0.03, attack: 0.002, delay: 0.12 });
  },
  nova() {
    hiss({ f: 400, to: 120, q: 0.3, dur: 4, vol: 0.08, attack: 0.05 });
    osc({ type: "sine", f: 41, to: 30, dur: 3.5, vol: 0.1, attack: 0.02 });
    [130.8, 196, 261.6].forEach((f, i) => osc({ type: "sine", f, dur: 3, vol: 0.03, attack: 1.2, delay: 1.2 + i * 0.2 }));
  },
  /** a sparkle of stardust lands in the counter: a tiny glass tick, a little higher each time in a run */
  land() {
    const now = performance.now();
    if (now - lastLand < 90) return;
    landStep = now - lastLand > 900 ? 0 : (landStep + 1) % PENT.length;
    lastLand = now;
    osc({ type: "sine", f: note(1318.5, PENT[landStep]), dur: 0.07, vol: 0.012, attack: 0.002 });
  },
  /** a shooting star crosses the sky */
  shoot() {
    hiss({ f: 3800, to: 7000, q: 1.6, dur: 0.9, vol: 0.016, attack: 0.25 });
    osc({ type: "sine", f: 1760, to: 2093, dur: 0.5, vol: 0.012, attack: 0.08, delay: 0.1 });
  },
  /** caught it: a quick bright run */
  catchStar() {
    [0, 4, 7, 12, 16].forEach((s, i) => osc({ type: "sine", f: note(880, s), dur: 0.28, vol: 0.026, attack: 0.002, delay: i * 0.045 }));
    hiss({ f: 6000, to: 3000, q: 1, dur: 0.35, vol: 0.012, attack: 0.01 });
  },
  /** the last seconds before an alignment */
  tick(last: boolean) {
    osc({ type: "sine", f: last ? 1046.5 : 784, dur: 0.09, vol: 0.03, attack: 0.002 });
  },
  /** a perfect alignment: a low swell under the flare chord */
  perfect() {
    osc({ type: "sine", f: 110, to: 55, dur: 1.8, vol: 0.06, attack: 0.02 });
    [0, 7, 12, 16, 19, 24].forEach((s, i) => osc({ type: "triangle", f: note(523.25, s), dur: 1.4, vol: 0.022, attack: 0.01, delay: 0.08 + i * 0.07, lp: 3200 }));
  },
  /** a level bought: a bell above the knock */
  level() {
    osc({ type: "sine", f: 1046.5, dur: 0.35, vol: 0.022, attack: 0.002, delay: 0.06 });
    osc({ type: "sine", f: 1568, dur: 0.4, vol: 0.016, attack: 0.002, delay: 0.12 });
  },
};
