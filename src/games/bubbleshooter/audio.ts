/**
 * Bubble Shooter's own sounds and music (Soft Midnight, Nov 2026), synthesized (nothing to download).
 * Effects: a soft glassy "plip" for each pop that climbs with the combo, a marimba roll as bubbles fall,
 * a bright clink when one lands in a score pocket, and one sound per ability: the fireball's whoosh,
 * the bomb's padded thump, the rainbow's shimmer, the star's chime, ice cracking and a chain snapping.
 * The music is a calm night loop: a warm pad, a slow plucked arpeggio and a soft shaker, with a little
 * bell tune that comes in when a combo builds or the bubbles get close to the line.
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";

// a major pentatonic run for pops (C D E G A, then up)
const PENT = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];

export const bsSfx = {
  /** The launcher fires. */
  shoot() {
    hiss({ dur: 0.12, f: 1800, to: 3600, q: 0.9, vol: 0.05 });
    osc({ f: 420, to: 640, dur: 0.07, type: "sine", vol: 0.05 });
  },
  /** A bubble sticks without popping anything. */
  stick() {
    osc({ f: 240, to: 180, dur: 0.07, type: "sine", vol: 0.09 });
    hiss({ dur: 0.03, f: 1500, q: 2, vol: 0.04 });
  },
  /** Bubbles pop: one plip per bubble, quickly, higher with the combo. */
  pop(n: number, combo: number) {
    const base = Math.min(4, Math.max(0, combo - 1));
    for (let i = 0; i < Math.min(n, 8); i++) {
      const f = PENT[Math.min(PENT.length - 1, base + (i % 5))];
      osc({ f, to: f * 1.02, dur: 0.12, type: "triangle", vol: 0.07, delay: i * 0.035 });
      osc({ f: f * 2, dur: 0.05, type: "sine", vol: 0.025, delay: i * 0.035 });
    }
  },
  /** Loose bubbles fall: a soft marimba roll down. */
  fall(n: number) {
    for (let i = 0; i < Math.min(n, 10); i++) {
      const f = PENT[Math.max(0, 7 - i)] / 2;
      osc({ f, dur: 0.18, type: "sine", vol: 0.06, delay: 0.05 + i * 0.045 });
    }
  },
  /** A bubble lands in a score pocket (bigger pocket, brighter clink). */
  pocket(value: number) {
    const f = value >= 500 ? 1567.98 : value >= 250 ? 1318.51 : 1046.5;
    osc({ f, dur: 0.16, type: "sine", vol: 0.05 });
    osc({ f: f * 1.5, dur: 0.1, type: "sine", vol: 0.02, delay: 0.02 });
  },
  fire() {
    hiss({ dur: 0.55, f: 400, to: 2600, q: 0.7, vol: 0.12, attack: 0.05 });
    osc({ f: 110, to: 70, dur: 0.4, type: "sawtooth", vol: 0.04, lp: 700 });
  },
  burn() {
    hiss({ dur: 0.08, f: 2400, q: 1.4, vol: 0.05 });
  },
  bomb() {
    osc({ f: 120, to: 38, dur: 0.45, type: "sine", vol: 0.28 });
    hiss({ dur: 0.35, f: 900, to: 300, q: 0.6, vol: 0.12 });
  },
  rainbow() {
    [880, 1108.73, 1318.51, 1760].forEach((f, k) => osc({ f, dur: 0.22, type: "sine", vol: 0.04, delay: k * 0.05 }));
    hiss({ dur: 0.4, f: 6000, to: 9000, q: 0.6, type: "highpass", vol: 0.03 });
  },
  star() {
    [1318.51, 1567.98, 2093].forEach((f, k) => osc({ f, dur: 0.35, type: "sine", vol: 0.05, delay: k * 0.07 }));
  },
  ice() {
    hiss({ dur: 0.07, f: 5200, q: 3, vol: 0.08 });
    osc({ f: 2400, to: 1800, dur: 0.06, type: "square", vol: 0.015, lp: 4000 });
  },
  chain() {
    osc({ f: 1900, dur: 0.05, type: "square", vol: 0.02, lp: 3000 });
    osc({ f: 2500, dur: 0.05, type: "square", vol: 0.015, lp: 3000, delay: 0.05 });
  },
  freed() {
    [659.25, 783.99, 1046.5].forEach((f, k) => osc({ f, dur: 0.2, type: "triangle", vol: 0.06, delay: k * 0.07 }));
  },
  /** A booster goes into the launcher. */
  load() {
    osc({ f: 660, to: 990, dur: 0.15, type: "sine", vol: 0.05 });
  },
  swap() {
    osc({ f: 520, to: 700, dur: 0.06, type: "sine", vol: 0.04 });
  },
  ceiling() {
    osc({ f: 160, to: 110, dur: 0.3, type: "triangle", vol: 0.1 });
  },
  combo(n: number) {
    const f = PENT[Math.min(PENT.length - 1, 3 + n)];
    osc({ f, dur: 0.25, type: "sine", vol: 0.05 });
    osc({ f: f * 1.25, dur: 0.25, type: "sine", vol: 0.03, delay: 0.06 });
  },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, k) => {
      osc({ f, dur: 0.3, type: "triangle", vol: 0.07, delay: k * 0.09 });
      osc({ f: f * 2, dur: 0.2, type: "sine", vol: 0.02, delay: k * 0.09 });
    });
  },
  lose() {
    [523.25, 440, 349.23].forEach((f, k) => osc({ f, dur: 0.45, type: "triangle", vol: 0.08, delay: k * 0.24 }));
  },
};

/* ---------------- the music ---------------- */

// A calm loop in F: Fmaj7, Am7, Dm7, Bbmaj7, one chord a bar.
const PROG = [
  [87.31, [174.61, 220, 261.63, 329.63]],
  [110, [220, 261.63, 329.63, 392]],
  [73.42, [146.83, 174.61, 220, 261.63]],
  [58.27, [116.54, 146.83, 174.61, 220]],
] as const;
const BELL = [698.46, 880, 1046.5, 880, 783.99, 659.25, 698.46, 587.33];

export const bubbleMusic: MusicTrack = {
  gain: 0.45,
  play(a, t, out, bar, intensity) {
    const bpm = 84 + intensity * 8;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    // warm pad
    for (const f of chord) osc({ f, dur: len * 1.05, type: "sine", vol: 0.018, delay: at(0), attack: 0.6 }, d);
    // soft sub on beats 1 and 3
    osc({ f: root, dur: beat * 1.6, type: "sine", vol: 0.07, delay: at(0), attack: 0.03 }, d);
    osc({ f: root, dur: beat * 1.4, type: "sine", vol: 0.05, delay: at(2), attack: 0.03 }, d);
    // plucked arpeggio in eighths
    for (let k = 0; k < 8; k++) {
      const f = chord[[0, 1, 2, 3, 2, 1, 2, 3][k]] * 2;
      osc({ f, dur: beat * 0.45, type: "triangle", vol: 0.022, lp: 2400, delay: at(k / 2) }, d);
    }
    // a soft shaker on the offbeats
    for (let k = 0; k < 4; k++) hiss({ dur: 0.05, f: 8000, q: 1, type: "highpass", vol: 0.012 + intensity * 0.01, delay: at(k + 0.5) }, d);
    // the bell tune: when it's busy, and every other phrase
    if (intensity > 0.4 || bar % 8 >= 6)
      for (let k = 0; k < 4; k++) {
        const f = BELL[(bar * 4 + k) % BELL.length];
        osc({ f, dur: beat * 0.9, type: "sine", vol: 0.02 + intensity * 0.01, delay: at(k) }, d);
      }
    return len;
  },
};
