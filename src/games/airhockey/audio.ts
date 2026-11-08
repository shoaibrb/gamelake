/**
 * Air Hockey's own sounds and music, synthesized (nothing to download). The effects imitate a real
 * air table: the hard plastic clack of the puck off a mallet (higher and sharper the harder the hit),
 * a hollow knock off the rails, a ping off the goal posts, the puck dropping into the goal slot, the
 * table's air hiss at the serve, and the arena horn after a goal. Party mode adds a shimmer for a
 * power-up and a force-field zap when a shield stops a shot.
 * The music is a driving night-arena groove: steady four-on-the-floor, a pulsing bass and a bright
 * synth riff that comes in on match point and in party mode.
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import type { PowerKind } from "./engine";

export const ahSfx = {
  /** Puck off a mallet: a plastic clack, brighter and louder the harder the hit (power 0–1). */
  hit(power: number, big: boolean) {
    const p = Math.max(0, Math.min(1, power));
    hiss({ dur: 0.035 + p * 0.02, f: 2200 + p * 2600, q: 1.6, vol: 0.18 + p * 0.22 });
    osc({ f: 320 + p * 380, to: 160 + p * 120, dur: 0.06, type: "triangle", vol: 0.12 + p * 0.12 });
    if (big) {
      // a power shot: a whip-crack and a rising whoosh
      hiss({ dur: 0.05, f: 6000, q: 0.8, vol: 0.22 });
      hiss({ dur: 0.3, f: 500, to: 3500, q: 0.9, vol: 0.12, delay: 0.02 });
    }
  },
  /** Off a side or end rail: a hollow knock. */
  wall(power: number) {
    const p = Math.max(0, Math.min(1, power));
    osc({ f: 150 + p * 60, to: 90, dur: 0.08, type: "sine", vol: 0.12 + p * 0.14 });
    hiss({ dur: 0.04, f: 900, q: 2, vol: 0.06 + p * 0.08 });
  },
  /** Off a goal post: a metallic ping. */
  post() {
    osc({ f: 1760, dur: 0.22, type: "sine", vol: 0.08 });
    osc({ f: 2640, dur: 0.12, type: "sine", vol: 0.03 });
    hiss({ dur: 0.03, f: 4000, q: 2, vol: 0.1 });
  },
  /** The puck drops into the goal slot, then the arena horn (or a glum note when Hops scores). */
  goal(cheer: boolean) {
    osc({ f: 200, to: 60, dur: 0.18, type: "sine", vol: 0.3 });
    hiss({ dur: 0.12, f: 700, q: 1.2, vol: 0.18 });
    if (cheer) {
      // the horn: two detuned saws, then a crowd-like noise swell
      osc({ f: 233, dur: 0.9, type: "sawtooth", vol: 0.07, lp: 1400, delay: 0.12, attack: 0.03 });
      osc({ f: 235.5, dur: 0.9, type: "sawtooth", vol: 0.07, lp: 1400, delay: 0.12, attack: 0.03 });
      osc({ f: 349, dur: 0.75, type: "sawtooth", vol: 0.05, lp: 1600, delay: 0.27, attack: 0.03 });
      hiss({ dur: 1.4, f: 1400, q: 0.5, vol: 0.09, delay: 0.15, attack: 0.25 });
    } else {
      osc({ f: 330, to: 165, dur: 0.5, type: "triangle", vol: 0.09, delay: 0.1 });
      osc({ f: 247, to: 123, dur: 0.6, type: "triangle", vol: 0.07, delay: 0.24 });
    }
  },
  /** The serve: the table's air coming on, and a short beep. */
  serve() {
    hiss({ dur: 0.5, f: 3000, to: 5000, q: 0.6, type: "highpass", vol: 0.05, attack: 0.08 });
    osc({ f: 880, dur: 0.08, type: "square", vol: 0.03, lp: 2400, delay: 0.05 });
  },
  /** A power-up appears on the table. */
  token() {
    [1568, 2093].forEach((f, k) => osc({ f, dur: 0.18, type: "sine", vol: 0.04, delay: k * 0.06 }));
  },
  /** A power-up picked up: a shimmer, its shape depending on the kind. */
  power(kind: PowerKind) {
    const notes = kind === "multi" ? [784, 988, 1175, 1568] : kind === "wide" ? [523, 659, 784, 1047] : [659, 880, 1319];
    notes.forEach((f, k) => osc({ f, dur: 0.2, type: "triangle", vol: 0.07, delay: k * 0.05 }));
    hiss({ dur: 0.5, f: 6000, to: 3000, q: 0.7, type: "highpass", vol: 0.05 });
  },
  /** A shield stops a shot: a force-field zap. */
  block() {
    osc({ f: 900, to: 220, dur: 0.25, type: "sawtooth", vol: 0.07, lp: 2600 });
    hiss({ dur: 0.2, f: 2500, q: 3, vol: 0.12 });
  },
  /** A power-up runs out. */
  fade() {
    osc({ f: 660, to: 330, dur: 0.25, type: "sine", vol: 0.05 });
  },
  /** Match won: a short fanfare; lost: three falling notes. */
  end(won: boolean) {
    if (won)
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, k) => {
        osc({ f, dur: 0.24, type: "sawtooth", vol: 0.06, lp: 2600, delay: k * 0.1 });
        osc({ f: f / 2, dur: 0.24, type: "square", vol: 0.025, lp: 1200, delay: k * 0.1 });
      });
    else [523.25, 415.3, 329.63].forEach((f, k) => osc({ f, dur: 0.45, type: "triangle", vol: 0.1, delay: k * 0.26 }));
  },
};

/* ---------------- the music ---------------- */

// E minor, C, G, D: a driving arena loop, one chord per bar.
const PROG = [
  [82.41, [164.81, 196, 246.94]],
  [65.41, [130.81, 164.81, 196]],
  [98, [196, 246.94, 293.66]],
  [73.42, [146.83, 185, 220]],
] as const;
const RIFF = [659.25, 587.33, 493.88, 587.33, 659.25, 783.99, 739.99, 587.33];

export const airMusic: MusicTrack = {
  gain: 0.5,
  play(a, t, out, bar, intensity) {
    const bpm = 118 + intensity * 14;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    for (let k = 0; k < 4; k++) {
      // kick on every beat, clap on 2 and 4, open hat on the offbeat
      osc({ f: 130, to: 42, dur: 0.2, type: "sine", vol: 0.3, delay: at(k) }, d);
      if (k % 2 === 1) hiss({ dur: 0.12, f: 1500, q: 0.7, vol: 0.1, delay: at(k) }, d);
      hiss({ dur: 0.06, f: 9000, q: 1, type: "highpass", vol: 0.035 + intensity * 0.02, delay: at(k + 0.5) }, d);
    }
    // pulsing octave bass in eighths
    for (let k = 0; k < 8; k++)
      osc({ f: k % 2 ? root * 2 : root, dur: beat * 0.42, type: "sawtooth", vol: 0.08, lp: 480 + intensity * 260, delay: at(k / 2) }, d);
    // a soft pad
    for (const f of chord) osc({ f, dur: len, type: "sine", vol: 0.022, delay: at(0), attack: 0.25 }, d);
    // the riff: from bar 4 on, every other phrase, and always when it's tense
    if (intensity > 0.5 || bar % 8 >= 4)
      for (let k = 0; k < 8; k++) {
        const f = RIFF[(bar * 8 + k) % RIFF.length];
        osc({ f, dur: beat * 0.4, type: "square", vol: 0.026, lp: 2800, delay: at(k / 2) }, d);
      }
    return len;
  },
};
