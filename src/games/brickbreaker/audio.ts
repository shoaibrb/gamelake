/**
 * Brick Breaker's own sounds and music (Sunset Arcade, Nov 2026), synthesized (nothing to download).
 * Effects are arcade blips: a bright ping per brick that climbs with the combo, a metal clank for steel,
 * a glassy crack for crystal, a deep boom for TNT, a coin ding, a happy trill for a freed turtle, a
 * rising sweep for a good capsule and a sour wobble for a bad one, laser zaps, the fireball's whoosh,
 * the shield's chime and the boss's growl. The music is a synthwave loop: a warm saw pad, a pulsing
 * bass, a plucked arpeggio and a drum machine that gets busier with the action.
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";

// A minor pentatonic for brick pings (A C D E G, climbing)
const PENT = [440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];

export const bbSfx = {
  paddle() {
    osc({ f: 330, to: 260, dur: 0.08, type: "square", vol: 0.04, lp: 1800 });
    osc({ f: 165, dur: 0.07, type: "sine", vol: 0.08 });
  },
  wall() {
    osc({ f: 900, to: 760, dur: 0.03, type: "square", vol: 0.015, lp: 2500 });
  },
  /** A brick breaks: a bright ping, higher with the combo. */
  brick(combo: number) {
    const f = PENT[Math.min(PENT.length - 1, Math.max(0, combo - 1))];
    osc({ f, dur: 0.12, type: "square", vol: 0.035, lp: 3200 });
    osc({ f: f * 2, dur: 0.06, type: "sine", vol: 0.03 });
  },
  /** A tough brick takes a hit without breaking. */
  dent() {
    osc({ f: 620, to: 540, dur: 0.06, type: "triangle", vol: 0.06 });
    hiss({ dur: 0.04, f: 3000, q: 2, vol: 0.03 });
  },
  steel() {
    osc({ f: 1250, dur: 0.12, type: "square", vol: 0.02, lp: 4000 });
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
    osc({ f: 70, to: 40, dur: 0.4, type: "sawtooth", vol: 0.05, lp: 500 });
  },
  coin() {
    osc({ f: 1318.51, dur: 0.08, type: "square", vol: 0.03, lp: 5000 });
    osc({ f: 1975.53, dur: 0.22, type: "square", vol: 0.03, lp: 5000, delay: 0.07 });
  },
  freed() {
    [783.99, 987.77, 1174.66, 1567.98].forEach((f, k) => osc({ f, dur: 0.14, type: "triangle", vol: 0.05, delay: k * 0.06 }));
  },
  good() {
    osc({ f: 440, to: 1320, dur: 0.22, type: "square", vol: 0.03, lp: 3000 });
    osc({ f: 880, to: 1760, dur: 0.2, type: "sine", vol: 0.03, delay: 0.04 });
  },
  bad() {
    osc({ f: 300, to: 140, dur: 0.35, type: "sawtooth", vol: 0.05, lp: 1200 });
    osc({ f: 310, to: 150, dur: 0.35, type: "sawtooth", vol: 0.04, lp: 1200 });
  },
  laser() {
    osc({ f: 1800, to: 500, dur: 0.07, type: "square", vol: 0.015, lp: 4000 });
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
    osc({ f: 520, to: 880, dur: 0.09, type: "square", vol: 0.025, lp: 2600 });
  },
  boss() {
    osc({ f: 92, to: 70, dur: 0.18, type: "sawtooth", vol: 0.07, lp: 600 });
    osc({ f: 520, dur: 0.05, type: "square", vol: 0.02, lp: 2000 });
  },
  attack() {
    osc({ f: 140, to: 90, dur: 0.4, type: "sawtooth", vol: 0.06, lp: 700 });
    osc({ f: 147, to: 95, dur: 0.4, type: "sawtooth", vol: 0.05, lp: 700 });
  },
  combo(n: number) {
    const f = PENT[Math.min(PENT.length - 1, 4 + n)];
    osc({ f, dur: 0.2, type: "square", vol: 0.03, lp: 3500 });
    osc({ f: f * 1.5, dur: 0.22, type: "square", vol: 0.02, lp: 3500, delay: 0.06 });
  },
  lost() {
    osc({ f: 440, to: 110, dur: 0.6, type: "square", vol: 0.05, lp: 1500 });
    osc({ f: 220, to: 55, dur: 0.6, type: "sine", vol: 0.08 });
  },
  clear() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, k) => {
      osc({ f, dur: 0.22, type: "square", vol: 0.035, lp: 3500, delay: k * 0.08 });
      osc({ f: f / 2, dur: 0.22, type: "sine", vol: 0.04, delay: k * 0.08 });
    });
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, k) => osc({ f, dur: 0.4, type: "square", vol: 0.04, lp: 1600, delay: k * 0.22 }));
  },
};

/* ---------------- the music ---------------- */

// Am – F – C – G, one chord a bar
const PROG = [
  [110, [220, 261.63, 329.63]],
  [87.31, [174.61, 220, 261.63]],
  [130.81, [196, 261.63, 329.63]],
  [98, [196, 246.94, 293.66]],
] as const;
const LEAD = [659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 523.25];

export const brickMusic: MusicTrack = {
  gain: 0.42,
  play(a, t, out, bar, intensity) {
    const bpm = 104 + intensity * 10;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    // warm saw pad
    for (const f of chord) osc({ f, dur: len * 1.02, type: "sawtooth", vol: 0.012, lp: 1100, delay: at(0), attack: 0.35 }, d);
    // pulsing bass in eighths
    for (let k = 0; k < 8; k++) osc({ f: k % 4 === 3 ? root * 2 : root, dur: beat * 0.42, type: "sawtooth", vol: 0.045, lp: 420, delay: at(k / 2) }, d);
    // arpeggio
    for (let k = 0; k < 8; k++) {
      const f = chord[[0, 1, 2, 1, 0, 2, 1, 2][k]] * 2;
      osc({ f, dur: beat * 0.3, type: "square", vol: 0.014, lp: 2600, delay: at(k / 2 + 0.25) }, d);
    }
    // drum machine: kick on every beat, snare on 2 and 4, hats busier with the action
    for (let k = 0; k < 4; k++) osc({ f: 120, to: 45, dur: 0.16, type: "sine", vol: 0.12, delay: at(k) }, d);
    for (const k of [1, 3]) hiss({ dur: 0.12, f: 1800, q: 0.8, vol: 0.05, delay: at(k) }, d);
    const hats = intensity > 0.45 ? 8 : 4;
    for (let k = 0; k < hats; k++) hiss({ dur: 0.03, f: 9000, q: 1, type: "highpass", vol: 0.012 + intensity * 0.01, delay: at((k * 4) / hats + (hats === 4 ? 0.5 : 0)) }, d);
    // a lead line every other phrase, or when it's busy
    if (intensity > 0.5 || bar % 8 >= 4)
      for (let k = 0; k < 4; k++) {
        const f = LEAD[(bar * 4 + k) % LEAD.length];
        osc({ f, dur: beat * 0.8, type: "square", vol: 0.016 + intensity * 0.008, lp: 2400, delay: at(k) }, d);
      }
    return len;
  },
};
