import { hiss, osc } from "../shared/synth";

/**
 * Sea Battle's own sounds for the Chart Room: a soft report and whistle when you fire, a water plop for a miss, a low muffled
 * thud for a hit (never the loud pop), a deeper groan when a boat goes down, wood knocks while you lay out the fleet, a
 * ship's bell when both fleets are ready, and quiet notes at the end. Through the shared output, so the Sound switch mutes them.
 */
export const bsSfx = {
  /** You fire: a short low report and the shell's whistle. */
  fire() {
    osc({ f: 120, to: 60, dur: 0.12, type: "sine", vol: 0.05, lp: 500 });
    hiss({ dur: 0.22, f: 2400, to: 900, q: 1.6, vol: 0.025, delay: 0.03, attack: 0.02 });
  },
  /** A miss: water closing over it. */
  splash() {
    hiss({ dur: 0.32, f: 900, to: 400, q: 0.7, vol: 0.045, delay: 0.18, attack: 0.01 });
    osc({ f: 520, to: 260, dur: 0.14, type: "sine", vol: 0.02, delay: 0.2, lp: 900 });
  },
  /** A hit: a muffled thud and a little crackle. */
  hit() {
    osc({ f: 90, to: 45, dur: 0.35, type: "sine", vol: 0.07, delay: 0.16, lp: 400 });
    hiss({ dur: 0.25, f: 1600, to: 600, q: 0.8, vol: 0.035, delay: 0.18, attack: 0.005 });
  },
  /** A boat goes down: a deeper thud, then a low groan. */
  sunk() {
    osc({ f: 70, to: 38, dur: 0.5, type: "sine", vol: 0.08, delay: 0.16, lp: 350 });
    osc({ f: 160, to: 95, dur: 0.9, type: "triangle", vol: 0.025, delay: 0.38, lp: 500 });
    hiss({ dur: 0.7, f: 700, to: 250, q: 0.6, vol: 0.03, delay: 0.4, attack: 0.1 });
  },
  /** Your waters are hit: the same thud, further away. */
  struck() {
    osc({ f: 80, to: 42, dur: 0.4, type: "sine", vol: 0.055, lp: 320 });
    hiss({ dur: 0.2, f: 1100, to: 500, q: 0.8, vol: 0.02, delay: 0.02 });
  },
  /** A boat set down or turned while laying out the fleet: a wood knock. */
  knock() {
    osc({ f: 330, to: 260, dur: 0.07, type: "triangle", vol: 0.04, lp: 1400 });
  },
  /** Can't go there: a dull bump. */
  bump() {
    osc({ f: 150, to: 120, dur: 0.12, type: "sine", vol: 0.035, lp: 600 });
  },
  /** Fleet locked / both ready: a ship's bell. */
  bell() {
    osc({ f: 880, dur: 1.1, type: "sine", vol: 0.035, lp: 3000 });
    osc({ f: 1320, dur: 0.8, type: "sine", vol: 0.012, lp: 3000 });
  },
  /** Your turn comes round: a tick. */
  turn() {
    hiss({ dur: 0.04, f: 3200, q: 2, vol: 0.03, attack: 0.003 });
  },
  won() {
    [523, 659, 784, 1047].forEach((f, i) => osc({ f, dur: 0.6, type: "sine", vol: 0.04, delay: 0.1 + i * 0.12, lp: 2400 }));
  },
  /** Lost: two quiet notes settling down (never a loud sound at a loss). */
  lost() {
    osc({ f: 392, dur: 0.45, type: "sine", vol: 0.035, delay: 0.1, lp: 1200 });
    osc({ f: 330, dur: 0.7, type: "sine", vol: 0.03, delay: 0.36, lp: 1200 });
  },
  draw() {
    osc({ f: 440, dur: 0.4, type: "sine", vol: 0.03, delay: 0.1, lp: 1400 });
  },
  /** Their emote. */
  ping() {
    osc({ f: 660, dur: 0.15, type: "sine", vol: 0.025, lp: 1600 });
  },
};
