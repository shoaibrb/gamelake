/**
 * Lantern Night's own sounds (synthesized, through sfxOut so the Sound switch mutes them): a soft paper "fwump" and a small
 * wind chime for each lantern a chain lights (climbing a pentatonic step down the chain), a wooden knock for a buy, a low
 * taiko-like thump for a lamplighter, a rising breath for a sky lantern and a warm swell when the festival is complete.
 * Quiet throughout: an idle game is played for hours.
 */
import { osc, hiss } from "../shared/synth";

const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const note = (base: number, semis: number) => base * Math.pow(2, semis / 12);
let lastChain = 0, lastLand = 0;

export const lanternSfx = {
  /** a chain: each lantern a warm pluck as it lights, one step up a pentatonic scale per hop (the first 14 hops; a soft hush
   *  carries the rest), and a paper "fwump" at the start */
  chain(depth: number[], gap: number) {
    const now = performance.now();
    if (now - lastChain < 60) return;
    lastChain = now;
    hiss({ f: 900, to: 500, q: 0.6, dur: 0.18, vol: 0.03, attack: 0.004 });
    const hops = depth.length ? depth[depth.length - 1] : 0;
    const plucks = Math.min(hops, 13);
    for (let i = 0; i <= plucks; i++) {
      const f = note(392, PENT[Math.min(i, PENT.length - 1)] + (i >= PENT.length ? 12 : 0));
      osc({ type: "triangle", f, dur: 0.45, vol: 0.024, attack: 0.004, lp: 3200, delay: i * gap });
      osc({ type: "sine", f: f * 2, dur: 0.22, vol: 0.007, attack: 0.003, delay: i * gap + 0.004 });
    }
    if (hops > 13) hiss({ f: 2400, to: 1400, q: 0.8, dur: Math.min(2.4, (hops - 13) * gap + 0.4), vol: 0.012, attack: 0.2, delay: 13 * gap });
    if (depth.length >= 6) [0, 4, 7, 12].forEach((s, i) => osc({ type: "triangle", f: note(262, s), dur: 1.3, vol: 0.012, attack: 0.04, delay: hops * gap + 0.1 + i * 0.03 }));
  },
  /** a tap on a lantern that is still lit: a tiny crackle and a small chime, higher with the combo */
  spark(step = 0) {
    const now = performance.now();
    if (now - lastChain < 45) return;
    lastChain = now;
    hiss({ f: 5200, to: 7000, q: 0.7, dur: 0.06, vol: 0.012, attack: 0.002 });
    osc({ type: "sine", f: note(1046.5, PENT[Math.min(step, 8)]), dur: 0.2, vol: 0.014, attack: 0.003 });
  },
  /** a flame lands in the counter: a soft high tick (at most one every 80 ms) */
  land() {
    const now = performance.now();
    if (now - lastLand < 80) return;
    lastLand = now;
    osc({ type: "sine", f: 1900 + Math.random() * 600, dur: 0.05, vol: 0.008, attack: 0.002 });
  },
  /** a lamplighter strikes a match */
  match() {
    hiss({ f: 3200, to: 1400, q: 0.7, dur: 0.18, vol: 0.022, attack: 0.003 });
  },
  /** a golden firefly appears */
  firefly() {
    osc({ type: "sine", f: 2637, dur: 0.22, vol: 0.01, attack: 0.004 });
    osc({ type: "sine", f: 3136, dur: 0.28, vol: 0.008, attack: 0.004, delay: 0.12 });
  },
  /** caught it: a bright little run */
  catchFly() {
    [0, 4, 7, 12, 16, 19].forEach((s, i) => osc({ type: "triangle", f: note(784, s), dur: 0.5, vol: 0.02, attack: 0.004, lp: 4000, delay: i * 0.05 }));
  },
  /** a firework over the town: a soft low thump and a far crackle */
  boom() {
    osc({ type: "sine", f: 90, to: 40, dur: 0.9, vol: 0.05, attack: 0.004 });
    hiss({ f: 700, to: 140, q: 0.5, dur: 0.7, vol: 0.025, attack: 0.004 });
    for (let i = 0; i < 6; i++) hiss({ f: 4200, to: 5600, q: 0.8, dur: 0.05, vol: 0.008, attack: 0.002, delay: 0.35 + i * 0.07 + Math.random() * 0.04 });
  },
  helper() {
    osc({ type: "sine", f: 98, to: 70, dur: 0.22, vol: 0.035, attack: 0.004 });
  },
  buy() {
    osc({ type: "triangle", f: 330, to: 300, dur: 0.1, vol: 0.045, attack: 0.002, lp: 1600 });
    osc({ type: "sine", f: 660, dur: 0.14, vol: 0.018, attack: 0.003, delay: 0.04 });
  },
  nope() {
    osc({ type: "sine", f: 196, to: 174, dur: 0.12, vol: 0.028, attack: 0.004 });
  },
  sky() {
    hiss({ f: 600, to: 1600, q: 0.5, dur: 1.4, vol: 0.022, attack: 0.3 });
    [587.33, 880].forEach((f, i) => osc({ type: "sine", f, dur: 0.9, vol: 0.018, attack: 0.08, delay: 0.3 + i * 0.25 }));
  },
  find() {
    osc({ type: "sine", f: 987.8, dur: 0.22, vol: 0.03, attack: 0.002 });
    osc({ type: "sine", f: 1318.5, dur: 0.34, vol: 0.026, attack: 0.002, delay: 0.12 });
  },
  festival() {
    osc({ type: "sine", f: 73.4, to: 110, dur: 1.8, vol: 0.05, attack: 0.3 });
    [293.7, 370, 440, 587.3].forEach((f, i) => osc({ type: "sine", f, dur: 1.4, vol: 0.026, attack: 0.06, delay: 0.25 + i * 0.16 }));
  },
};
