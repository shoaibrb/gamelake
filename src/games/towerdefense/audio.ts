// Tower Defense sounds, synthesized (no files), through the shared sound output so they follow the one Sound switch.
import { hiss, osc } from "../shared/synth";

let last: Record<string, number> = {};
/** At most one of a kind every `gap` ms, so twenty archers don't turn into a buzz. */
const once = (k: string, gap: number) => {
  const now = performance.now();
  if (now - (last[k] ?? 0) < gap) return false;
  last[k] = now;
  return true;
};

export const tdSound = {
  arrow() {
    if (once("arrow", 70)) hiss({ dur: 0.09, f: 2600, to: 900, q: 1.2, vol: 0.05 });
  },
  catapult() {
    if (!once("cat", 120)) return;
    osc({ f: 120, to: 60, dur: 0.18, type: "triangle", vol: 0.12 });
    hiss({ dur: 0.12, f: 700, to: 300, vol: 0.06 });
  },
  boom() {
    if (!once("boom", 90)) return;
    hiss({ dur: 0.35, f: 400, to: 90, q: 0.7, type: "lowpass", vol: 0.16 });
    osc({ f: 70, to: 40, dur: 0.3, vol: 0.12 });
  },
  magic() {
    if (!once("magic", 110)) return;
    osc({ f: 880, to: 1320, dur: 0.16, type: "sine", vol: 0.05 });
    osc({ f: 1320, to: 1760, dur: 0.14, type: "triangle", vol: 0.03, delay: 0.03 });
  },
  clash() {
    if (once("clash", 160)) hiss({ dur: 0.07, f: 3800, q: 6, vol: 0.06 });
  },
  bones() {
    if (!once("bones", 60)) return;
    for (let i = 0; i < 3; i++) osc({ f: 900 + i * 260, dur: 0.05, type: "square", vol: 0.025, delay: i * 0.035, lp: 2400 });
  },
  coin() {
    if (!once("coin", 50)) return;
    osc({ f: 1568, dur: 0.07, type: "triangle", vol: 0.05 });
    osc({ f: 2093, dur: 0.12, type: "triangle", vol: 0.05, delay: 0.06 });
  },
  build() {
    osc({ f: 220, to: 330, dur: 0.12, type: "triangle", vol: 0.12 });
    hiss({ dur: 0.18, f: 500, to: 200, vol: 0.08, delay: 0.04 });
  },
  upgrade() {
    [523, 659, 784].forEach((f, i) => osc({ f, dur: 0.16, type: "triangle", vol: 0.08, delay: i * 0.07 }));
  },
  sell() {
    osc({ f: 660, to: 440, dur: 0.18, type: "triangle", vol: 0.08 });
  },
  leak() {
    osc({ f: 196, to: 98, dur: 0.4, type: "sawtooth", vol: 0.06, lp: 900 });
  },
  raise() {
    osc({ f: 110, to: 220, dur: 0.6, type: "sawtooth", vol: 0.05, lp: 600 });
  },
  horn() {
    osc({ f: 147, dur: 0.7, type: "sawtooth", vol: 0.07, lp: 800, attack: 0.05 });
    osc({ f: 220, dur: 0.7, type: "sawtooth", vol: 0.05, lp: 800, attack: 0.05, delay: 0.25 });
  },
  reset() {
    last = {};
  },
};
