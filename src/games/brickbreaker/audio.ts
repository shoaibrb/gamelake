/**
 * Brick Breaker's own sounds ("Corner Café", 22 Nov 2026), synthesized (nothing to download) and soft on purpose:
 * rounded triangle/sine tones instead of square-wave blips. A ping per brick that climbs with the combo, a clink for the
 * sugar cubes, a glassy crack for rock candy, a puff for the fizz tiles, a coin ding, a happy trill for a freed kitten, a
 * rising sweep for a good capsule and a sour wobble for a bad one, the fireball's whoosh, the shield's chime and the
 * boss's grumble. The music is the café trio from ../shared/gameMusic (`brickbreaker`).
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { hiss, osc } from "../shared/synth";

// A minor pentatonic for brick pings (A C D E G, climbing)
const PENT = [440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];

export const bbSfx = {
  paddle() {
    osc({ f: 330, to: 260, dur: 0.08, type: "triangle", vol: 0.04, lp: 1800 });
    osc({ f: 165, dur: 0.07, type: "sine", vol: 0.08 });
  },
  wall() {
    osc({ f: 900, to: 760, dur: 0.03, type: "triangle", vol: 0.015, lp: 2500 });
  },
  /** A brick breaks: a bright ping, higher with the combo. */
  brick(combo: number) {
    const f = PENT[Math.min(PENT.length - 1, Math.max(0, combo - 1))];
    osc({ f, dur: 0.12, type: "triangle", vol: 0.035, lp: 3200 });
    osc({ f: f * 2, dur: 0.06, type: "sine", vol: 0.03 });
  },
  /** A tough brick takes a hit without breaking. */
  dent() {
    osc({ f: 620, to: 540, dur: 0.06, type: "triangle", vol: 0.06 });
    hiss({ dur: 0.04, f: 3000, q: 2, vol: 0.03 });
  },
  steel() {
    osc({ f: 1250, dur: 0.12, type: "triangle", vol: 0.02, lp: 4000 });
    osc({ f: 1873, dur: 0.1, type: "sine", vol: 0.025 });
    hiss({ dur: 0.05, f: 5000, q: 3, vol: 0.03 });
  },
  crystal() {
    hiss({ dur: 0.09, f: 6200, q: 3, vol: 0.07 });
    [1760, 2349, 2637].forEach((f, k) => osc({ f, dur: 0.18, type: "sine", vol: 0.02, delay: k * 0.03 }));
  },
  rock() {
    osc({ f: 160, to: 120, dur: 0.07, type: "triangle", vol: 0.07 });
  },
  boom() {
    osc({ f: 110, to: 32, dur: 0.6, type: "sine", vol: 0.3 });
    hiss({ dur: 0.5, f: 1400, to: 200, q: 0.6, vol: 0.16 });
    osc({ f: 70, to: 40, dur: 0.4, type: "triangle", vol: 0.05, lp: 500 });
  },
  coin() {
    osc({ f: 1318.51, dur: 0.08, type: "triangle", vol: 0.03, lp: 5000 });
    osc({ f: 1975.53, dur: 0.22, type: "triangle", vol: 0.03, lp: 5000, delay: 0.07 });
  },
  freed() {
    [783.99, 987.77, 1174.66, 1567.98].forEach((f, k) => osc({ f, dur: 0.14, type: "triangle", vol: 0.05, delay: k * 0.06 }));
  },
  good() {
    osc({ f: 440, to: 1320, dur: 0.22, type: "triangle", vol: 0.03, lp: 3000 });
    osc({ f: 880, to: 1760, dur: 0.2, type: "sine", vol: 0.03, delay: 0.04 });
  },
  bad() {
    osc({ f: 300, to: 140, dur: 0.35, type: "triangle", vol: 0.05, lp: 1200 });
    osc({ f: 310, to: 150, dur: 0.35, type: "triangle", vol: 0.04, lp: 1200 });
  },
  laser() {
    osc({ f: 1800, to: 500, dur: 0.07, type: "triangle", vol: 0.015, lp: 4000 });
  },
  fire() {
    hiss({ dur: 0.5, f: 500, to: 3000, q: 0.7, vol: 0.1, attack: 0.04 });
  },
  burn() {
    hiss({ dur: 0.07, f: 2600, q: 1.4, vol: 0.05 });
  },
  shield() {
    [1046.5, 1567.98, 2093].forEach((f, k) => osc({ f, dur: 0.25, type: "sine", vol: 0.05, delay: k * 0.05 }));
  },
  launch() {
    osc({ f: 520, to: 880, dur: 0.09, type: "triangle", vol: 0.025, lp: 2600 });
  },
  boss() {
    osc({ f: 92, to: 70, dur: 0.18, type: "triangle", vol: 0.07, lp: 600 });
    osc({ f: 520, dur: 0.05, type: "triangle", vol: 0.02, lp: 2000 });
  },
  attack() {
    osc({ f: 140, to: 90, dur: 0.4, type: "triangle", vol: 0.06, lp: 700 });
    osc({ f: 147, to: 95, dur: 0.4, type: "triangle", vol: 0.05, lp: 700 });
  },
  combo(n: number) {
    const f = PENT[Math.min(PENT.length - 1, 4 + n)];
    osc({ f, dur: 0.2, type: "triangle", vol: 0.03, lp: 3500 });
    osc({ f: f * 1.5, dur: 0.22, type: "triangle", vol: 0.02, lp: 3500, delay: 0.06 });
  },
  lost() {
    osc({ f: 440, to: 110, dur: 0.6, type: "triangle", vol: 0.05, lp: 1500 });
    osc({ f: 220, to: 55, dur: 0.6, type: "sine", vol: 0.08 });
  },
  clear() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, k) => {
      osc({ f, dur: 0.22, type: "triangle", vol: 0.035, lp: 3500, delay: k * 0.08 });
      osc({ f: f / 2, dur: 0.22, type: "sine", vol: 0.04, delay: k * 0.08 });
    });
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, k) => osc({ f, dur: 0.4, type: "triangle", vol: 0.04, lp: 1600, delay: k * 0.22 }));
  },
};

/* ---------------- the music ---------------- */

// Am – F – C – G, one chord a bar
