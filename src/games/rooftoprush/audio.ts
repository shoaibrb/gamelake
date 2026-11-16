/**
 * Rooftop Rush's own sounds and music, synthesized (nothing to download).
 * Effects: footwork (jump, double jump, landing, slide), coins and power-ups, pushes, counters and crashes,
 * the throwables (a bread bag's whoosh and the cooing scramble for the crumbs, a water balloon's splash), and
 * the pigeon flock itself: wing flaps and coos that get louder and busier the closer it gets.
 * Music: a sunny, bouncy rooftop chase (funky bass, bright plucked chords, a whistled hook) that speeds up
 * and adds a second drum layer as the flock closes in.
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import type { Power } from "./engine";

export const rrSfx = {
  /** Grabbing the zipline handle: a metal clack, then the trolley singing down the cable (vol 0–1). */
  zipGrab() {
    osc({ f: 900, to: 600, dur: 0.06, type: "square", vol: 0.05 });
    hiss({ dur: 0.05, f: 4000, to: 2500, q: 2, vol: 0.05 });
  },
  zipRide(v = 1) {
    osc({ f: 1300 + Math.random() * 120, to: 1500, dur: 0.12, type: "sawtooth", vol: 0.018 * v });
    hiss({ dur: 0.12, f: 5200, to: 6000, q: 5, vol: 0.03 * v });
  },
  zipLand() {
    osc({ f: 160, to: 70, dur: 0.16, type: "sine", vol: 0.12 });
    hiss({ dur: 0.14, f: 900, to: 300, q: 0.7, vol: 0.06 });
  },
  /** Hands on a drainpipe: hollow metal taps going up. */
  climb() {
    for (let i = 0; i < 3; i++) setTimeout(() => osc({ f: 520 + i * 90, to: 480 + i * 90, dur: 0.05, type: "triangle", vol: 0.06 }), i * 110);
  },
  /** Sliding over glass: a bright squeak and shimmer. */
  glass() {
    osc({ f: 1800, to: 2600, dur: 0.22, type: "sine", vol: 0.04 });
    hiss({ dur: 0.25, f: 6000, to: 8000, q: 3, vol: 0.03 });
  },
  /** Footsteps on a plank: hollow wooden knocks. */
  plank() { osc({ f: 190 + Math.random() * 40, to: 130, dur: 0.07, type: "triangle", vol: 0.07 }); },
  /** A drum rolling past: low rumble with a clank (vol by distance). */
  drumRoll(v = 1) {
    osc({ f: 70 + Math.random() * 15, to: 55, dur: 0.18, type: "sawtooth", vol: 0.035 * v });
    if (Math.random() < 0.3) osc({ f: 420, to: 300, dur: 0.05, type: "square", vol: 0.02 * v });
  },
  /** The turbine's whirr. */
  turbine(v = 1) { hiss({ dur: 0.22, f: 700, to: 900, q: 6, vol: 0.03 * v }); osc({ f: 110, to: 115, dur: 0.22, type: "sawtooth", vol: 0.012 * v }); },
  /** The pallet's chains creaking. */
  creak(v = 1) { osc({ f: 260 + Math.random() * 80, to: 180, dur: 0.3, type: "sawtooth", vol: 0.02 * v }); },
  /** The billboard swinging round: an air whoosh. */
  whoosh(v = 1) { hiss({ dur: 0.35, f: 400, to: 1400, q: 0.8, vol: 0.05 * v }); },
  jump() {
    osc({ f: 260, to: 520, dur: 0.14, type: "triangle", vol: 0.09 });
    hiss({ dur: 0.1, f: 1800, to: 3600, q: 0.8, vol: 0.04 });
  },
  /** The second jump: a springy rise with a sparkle on top. */
  doubleJump() {
    osc({ f: 330, to: 990, dur: 0.28, type: "triangle", vol: 0.1 });
    [1318.5, 1760, 2093].forEach((f, i) => osc({ f, dur: 0.12, type: "sine", vol: 0.05, delay: 0.05 + i * 0.05 }));
    hiss({ dur: 0.3, f: 2500, to: 6000, q: 0.7, vol: 0.05 });
  },
  land() {
    osc({ f: 120, to: 60, dur: 0.09, type: "sine", vol: 0.16 });
    hiss({ dur: 0.06, f: 600, q: 1, vol: 0.05 });
  },
  slide() {
    hiss({ dur: 0.38, f: 1400, to: 700, q: 0.6, vol: 0.07, attack: 0.02 });
  },
  coin() {
    osc({ f: 1568, dur: 0.07, type: "square", vol: 0.035, lp: 4000 });
    osc({ f: 2093, dur: 0.16, type: "square", vol: 0.035, lp: 4000, delay: 0.06 });
  },
  pickup() {
    [784, 988, 1175, 1568].forEach((f, i) => osc({ f, dur: 0.12, type: "triangle", vol: 0.06, delay: i * 0.045 }));
  },
  use(p: Power) {
    if (p === "speed") { hiss({ dur: 0.6, f: 400, to: 4200, q: 0.8, vol: 0.12, attack: 0.05 }); osc({ f: 180, to: 520, dur: 0.5, type: "sawtooth", vol: 0.05, lp: 1600 }); }
    else if (p === "shield") { osc({ f: 440, to: 880, dur: 0.25, type: "sine", vol: 0.1 }); osc({ f: 660, to: 1320, dur: 0.3, type: "sine", vol: 0.06, delay: 0.04 }); }
    else if (p === "double") { [880, 1108.7, 1318.5].forEach((f, i) => osc({ f, dur: 0.18, type: "sine", vol: 0.06, delay: i * 0.06 })); }
    else if (p === "sticky" || p === "ice") rrSfx.drop(p === "sticky");
    else rrSfx.throwIt();
  },
  give() {
    [988, 1318.5].forEach((f, i) => osc({ f, dur: 0.16, type: "triangle", vol: 0.07, delay: i * 0.08 }));
  },
  /** Dropping goo (a wet plop) or ice (a glassy crackle) behind you. */
  drop(goo: boolean) {
    if (goo) { osc({ f: 300, to: 90, dur: 0.18, type: "sine", vol: 0.15 }); hiss({ dur: 0.12, f: 500, q: 2, vol: 0.06, delay: 0.05 }); }
    else { hiss({ dur: 0.35, f: 5000, q: 3, vol: 0.06 }); osc({ f: 2400, to: 1800, dur: 0.2, type: "sine", vol: 0.04 }); }
  },
  throwIt() {
    hiss({ dur: 0.32, f: 700, to: 2600, q: 1.2, vol: 0.1 });
  },
  /** A water balloon bursting (quieter further away, v 0–1). */
  splash(v = 1) {
    hiss({ dur: 0.08, f: 3000, q: 0.6, vol: 0.2 * v });
    hiss({ dur: 0.45, f: 1200, to: 400, q: 0.7, vol: 0.12 * v, delay: 0.03 });
    for (let i = 0; i < 4; i++) osc({ f: 500 + i * 230, to: 900 + i * 300, dur: 0.06, type: "sine", vol: 0.04 * v, delay: 0.08 + i * 0.05 });
  },
  /** Crumbs hit the roof and the pigeons pile in. */
  crumbs(v = 1) {
    hiss({ dur: 0.15, f: 2500, q: 1, vol: 0.08 * v });
    for (let i = 0; i < 6; i++) rrSfx.flap(0.5 * v, 0.05 + i * 0.07);
    rrSfx.coo(0.8 * v, 0.15);
    rrSfx.coo(0.6 * v, 0.45);
  },
  push() {
    hiss({ dur: 0.18, f: 900, to: 300, q: 0.8, vol: 0.09 });
    osc({ f: 150, to: 80, dur: 0.12, type: "sine", vol: 0.14, delay: 0.04 });
  },
  /** A counter: a sharp smack of an elbow. */
  counter() {
    hiss({ dur: 0.05, f: 2600, q: 1.2, vol: 0.22 });
    osc({ f: 220, to: 70, dur: 0.16, type: "square", vol: 0.08, lp: 1200 });
  },
  crash() {
    osc({ f: 140, to: 45, dur: 0.25, type: "sine", vol: 0.24 });
    hiss({ dur: 0.18, f: 700, q: 0.8, vol: 0.12 });
    hiss({ dur: 0.08, f: 3200, q: 2, vol: 0.06, delay: 0.1 });
  },
  slip() {
    osc({ f: 1400, to: 700, dur: 0.25, type: "sine", vol: 0.05 });
    hiss({ dur: 0.3, f: 4500, q: 2, vol: 0.04 });
  },
  goo() {
    osc({ f: 200, to: 120, dur: 0.3, type: "sine", vol: 0.12 });
    osc({ f: 260, to: 140, dur: 0.25, type: "sine", vol: 0.07, delay: 0.12 });
  },
  /** Falling off: a cartoon whistle down. */
  fall() {
    osc({ f: 1600, to: 300, dur: 0.9, type: "sine", vol: 0.07 });
  },
  trapped() {
    hiss({ dur: 0.3, f: 1600, q: 1.5, vol: 0.08 });
    osc({ f: 330, to: 220, dur: 0.25, type: "triangle", vol: 0.06 });
  },
  freed() {
    [659.25, 987.77, 1318.5].forEach((f, i) => osc({ f, dur: 0.15, type: "triangle", vol: 0.07, delay: i * 0.06 }));
  },
  boostMate() {
    osc({ f: 200, to: 900, dur: 0.4, type: "sawtooth", vol: 0.05, lp: 2200 });
    hiss({ dur: 0.4, f: 600, to: 3000, q: 0.8, vol: 0.08 });
  },
  /** One pigeon wing flap (v 0–1). */
  flap(v = 0.5, delay = 0) {
    hiss({ dur: 0.05, f: 900 + Math.random() * 700, q: 1.4, vol: 0.09 * v, delay });
    hiss({ dur: 0.04, f: 1500 + Math.random() * 600, q: 1.6, vol: 0.06 * v, delay: delay + 0.06 });
  },
  /** A pigeon's coo: a low, throaty two-part warble. */
  coo(v = 0.5, delay = 0) {
    const f = 330 + Math.random() * 60;
    osc({ f, to: f * 0.82, dur: 0.22, type: "sine", vol: 0.1 * v, delay, attack: 0.04, lp: 900 });
    osc({ f: f * 0.9, to: f * 0.75, dur: 0.35, type: "triangle", vol: 0.07 * v, delay: delay + 0.22, attack: 0.05, lp: 800 });
  },
  /** Caught: the flock comes down on you. */
  caught() {
    for (let i = 0; i < 14; i++) rrSfx.flap(0.9, i * 0.05);
    rrSfx.coo(1, 0.1); rrSfx.coo(0.8, 0.35); rrSfx.coo(0.7, 0.6);
    osc({ f: 392, to: 196, dur: 0.6, type: "triangle", vol: 0.08, delay: 0.2 });
  },
  count() {
    osc({ f: 660, dur: 0.12, type: "square", vol: 0.05, lp: 2400 });
  },
  go() {
    osc({ f: 1320, dur: 0.3, type: "square", vol: 0.06, lp: 3000 });
    osc({ f: 990, dur: 0.3, type: "triangle", vol: 0.05 });
  },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => osc({ f, dur: 0.3, type: "triangle", vol: 0.08, delay: i * 0.1 }));
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, i) => osc({ f, dur: 0.35, type: "triangle", vol: 0.07, delay: i * 0.16 }));
  },
};

// I – vi – IV – V in D major, voiced bright
const PROG = [
  [73.42, [293.66, 369.99, 440]],
  [61.74, [246.94, 293.66, 369.99]],
  [98, [293.66, 392, 493.88]],
  [110, [277.18, 329.63, 440]],
] as const;
// the whistled hook (eighths; 0 = rest)
const HOOK = [880, 0, 987.77, 880, 739.99, 0, 659.25, 739.99, 880, 0, 1174.66, 987.77, 880, 739.99, 659.25, 0];

export const rooftopMusic: MusicTrack = {
  gain: 0.5,
  play(a, t, out, bar, intensity) {
    const bpm = 124 + intensity * 16;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    for (let k = 0; k < 4; k++) {
      // kick on 1 and 3 (and the "and" of 4), snare on 2 and 4, sixteenth hats
      if (k % 2 === 0) osc({ f: 120, to: 45, dur: 0.18, type: "sine", vol: 0.28, delay: at(k) }, d);
      if (k % 2 === 1) { hiss({ dur: 0.14, f: 1800, q: 0.6, vol: 0.11, delay: at(k) }, d); osc({ f: 200, to: 140, dur: 0.08, type: "triangle", vol: 0.06, delay: at(k) }, d); }
      for (let h = 0; h < 4; h++) hiss({ dur: 0.03, f: 9000, q: 1, type: "highpass", vol: h % 2 ? 0.018 : 0.03, delay: at(k + h / 4) }, d);
      // the flock is close: a driving floor tom on every eighth
      if (intensity > 0.45) for (const e of [0, 0.5]) osc({ f: 95, to: 70, dur: 0.12, type: "sine", vol: 0.08 * intensity, delay: at(k + e) }, d);
    }
    osc({ f: 120, to: 45, dur: 0.18, type: "sine", vol: 0.2, delay: at(3.5) }, d);
    // funky bass: root, octave pops and a walk-up
    const bass = [0, 0, 12, 0, 0, 7, 12, 10];
    bass.forEach((n, k) => {
      if (k === 1 || k === 4) return;
      osc({ f: root * Math.pow(2, n / 12), dur: beat * 0.38, type: "square", vol: 0.06, lp: 520 + intensity * 300, delay: at(k / 2) }, d);
    });
    // bright plucked chords on the offbeats
    for (const k of [0.5, 1.5, 2.5, 3.5]) for (const f of chord) osc({ f, dur: beat * 0.3, type: "triangle", vol: 0.025, delay: at(k) }, d);
    // the hook: every other 4-bar phrase, and always when it's tense
    if (intensity > 0.6 || bar % 8 >= 4)
      for (let k = 0; k < 8; k++) {
        const f = HOOK[((bar % 2) * 8 + k) % HOOK.length];
        if (f) osc({ f, dur: beat * 0.42, type: "sine", vol: 0.035, delay: at(k / 2), attack: 0.02 }, d);
      }
    return len;
  },
};

// Harbour Docks: a bright sea-shanty jig in D major (D A Bm G): a stomp and shaker, a plucked bass, offbeat
// "squeezebox" chords, a fiddle-ish tune on top; now and then a ship's horn far off and a gull overhead
const HARB_PROG = [
  [73.42, [293.66, 369.99, 440]],
  [110, [277.18, 329.63, 440]],
  [61.74, [246.94, 293.66, 369.99]],
  [98, [293.66, 392, 493.88]],
] as const;
// the tune, two bars of eighths per phrase (0 = rest), in D major
const HARB_TUNE = [
  587.33, 0, 659.25, 739.99, 880, 739.99, 659.25, 587.33, 554.37, 659.25, 880, 0, 659.25, 554.37, 440, 0,
  493.88, 587.33, 739.99, 0, 587.33, 493.88, 440, 493.88, 587.33, 0, 783.99, 739.99, 659.25, 0, 587.33, 0,
];
export const harbourMusic: MusicTrack = {
  gain: 0.5,
  play(a, t, out, bar, intensity) {
    const bpm = 126 + intensity * 16;
    const beat = 60 / bpm;
    const [root, chord] = HARB_PROG[bar % HARB_PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    for (let k = 0; k < 4; k++) {
      // a boot stomp on every beat, a hand clap on 2 and 4, a shaker on the eighths
      osc({ f: 100, to: 50, dur: 0.16, type: "sine", vol: k % 2 ? 0.2 : 0.28, delay: at(k) }, d);
      if (k % 2 === 1) hiss({ dur: 0.1, f: 2200, q: 0.8, vol: 0.09, delay: at(k) }, d);
      for (const e of [0, 0.5]) hiss({ dur: 0.05, f: 6500, q: 1.2, type: "highpass", vol: e ? 0.03 : 0.018, delay: at(k + e) }, d);
      if (intensity > 0.45) for (const e of [0.25, 0.75]) hiss({ dur: 0.03, f: 7000, q: 1.2, type: "highpass", vol: 0.016, delay: at(k + e) }, d);
    }
    // plucked bass: root and fifth, oom-pah
    for (let k = 0; k < 4; k++) osc({ f: k % 2 ? root * 1.5 : root, dur: beat * 0.5, type: "triangle", vol: 0.11, lp: 600, delay: at(k) }, d);
    // squeezebox chords on the offbeats (two detuned reeds)
    for (const k of [0.5, 1.5, 2.5, 3.5]) for (const f of chord) for (const dt of [1, 1.006]) osc({ f: f * dt, dur: beat * 0.32, type: "square", vol: 0.008, lp: 1800, delay: at(k) }, d);
    // the tune: from the second bar of every 4, and all the time when it's tense
    if (intensity > 0.55 || bar % 4 >= 1)
      for (let k = 0; k < 8; k++) {
        const f = HARB_TUNE[((bar % 4) * 8 + k) % HARB_TUNE.length];
        if (f) osc({ f, dur: beat * 0.44, type: "sawtooth", vol: 0.016, lp: 2400, delay: at(k / 2), attack: 0.015 }, d);
      }
    // a ship's horn far away now and then, a gull overhead
    if (bar % 16 === 8) for (const f of [65.41, 98]) osc({ f, dur: beat * 3, type: "sawtooth", vol: 0.03, lp: 320, delay: at(0.5), attack: 0.25 }, d);
    if (bar % 8 === 5) for (const k of [0, 0.4, 0.7]) osc({ f: 2100, to: 1300, dur: 0.18, type: "sine", vol: 0.012, delay: at(2 + k) }, d);
    return beat * 4;
  },
};
