/**
 * Rooftop Rush's own sounds and music, synthesized (nothing to download).
 * Effects: footwork (jump, double jump, landing, slide), coins and power-ups, pushes, counters and crashes,
 * the throwables (a bread bag's whoosh and the cooing scramble for the crumbs, a water balloon's splash), and
 * the pigeon flock itself: wing flaps and coos that get louder and busier the closer it gets.
 * Music (17 Nov 2026, Shoaib's picks): City Rooftops = "Skyline Funk" (disco-funk house: slap bass, electric piano, brass
 * stabs, a synth hook), Harbour Docks = "Harbour Bounce" (tropical ska: steel pan, offbeat skank, marimba, horns, a gull).
 * Both speed up and fill in (16th hats, the hook all the time) as the flock closes in (intensity).
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import { bus, kick, snare, clap, hat, shaker, crash, note, fm, pump, mtof, type Dst } from "./musicKit";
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
/** The same note settings on every pitch of a chord (MIDI numbers). */
const chordNotes = (d: Dst, t: number, ms: number[], o: Omit<Parameters<typeof note>[2], "f">) => ms.forEach((m) => note(d, t, { ...o, f: mtof(m) }));

// City Rooftops: Skyline Funk (E dorian: Em9 A13 Dmaj9 Bm11)
const A_PROG: [number, number[]][] = [[40, [55, 59, 62, 66]], [45, [55, 61, 64, 66]], [38, [57, 61, 64, 66]], [47, [54, 57, 62, 64]]];
const A_HOOK = [76, 0, 79, 76, 74, 0, 71, 74, 0, 76, 0, 79, 81, 79, 76, 0, 74, 0, 71, 69, 71, 0, 74, 0, 71, 0, 69, 67, 69, 0, 0, 0];
export const rooftopMusic: MusicTrack = {
  // (rendered RMS ~0.035, a touch fuller than the other games' music)
  gain: 0.165,
  play(a, t, out, bar, i) {
    const beat = 60 / (118 + i * 14), b = bus(a, out, beat), d = { a, b };
    const [root, ch] = A_PROG[bar % 4], s16 = beat / 4;
    if (bar % 8 === 0) crash(d, t, 0.1);
    for (let k = 0; k < 4; k++) {
      const tk = t + k * beat;
      kick(d, tk, 0.85); pump(d, tk, 0.35);
      if (k % 2) clap(d, tk, 0.4);
      hat(d, tk + beat / 2, 0.09, true);
      if (i > 0.25) for (const h of [0, 1, 3]) hat(d, tk + h * s16, 0.035, false, 0.4);
      shaker(d, tk + s16 * 2, 0.04);
    }
    if (bar % 8 === 7) for (let r = 0; r < 4; r++) snare(d, t + 3 * beat + r * s16, 0.18 + r * 0.06, 0.15);
    // slap bass (16ths)
    const BASS = [0, -1, 12, -1, 0, 0, -1, 7, -1, 12, 0, -1, 10, -1, 12, 7];
    BASS.forEach((n, k) => { if (n >= 0) note(d, t + k * s16, { f: mtof(root + n), dur: s16 * 0.9, vol: 0.22, type: "sawtooth", det: [-6, 6], lp: 1800, lpTo: 300, lpTime: 0.12, q: 4 }); });
    // electric piano chords, pushed
    for (const k of [0, 0.75, 1.5, 2.5, 3.25]) ch.forEach((m) => fm(d, t + k * beat, mtof(m), beat * 0.5, 0.035, 1, 1.2, { room: 0.25, pan: 0.15 }, 2));
    // brass stab every other bar
    if (bar % 2 === 0) chordNotes(d, t, ch.map((m) => m + 12), { dur: beat * 0.35, vol: 0.05, type: "sawtooth", det: [-10, 0, 10], lp: 3500, lpTo: 700, lpTime: 0.25, room: 0.3 });
    // the hook (second half of every 8 bars, always when the flock is close)
    if (bar % 8 >= 4 || i > 0.6) for (let k = 0; k < 16; k++) {
      const m = A_HOOK[(bar % 2) * 16 + k];
      if (m) note(d, t + k * s16, { f: mtof(m), dur: s16 * 1.8, vol: 0.06, type: "square", lp: 3200, vib: 12, att: 0.01, echo: 0.25, room: 0.2, pan: -0.1 });
    }
    return beat * 4;
  },
};

// Harbour Docks: Harbour Bounce (G major: G Em C D)
const D_PROG: [number, number[]][] = [[43, [55, 59, 62]], [40, [55, 59, 64]], [48, [55, 60, 64]], [38, [54, 57, 62]]];
const D_PAN = [79, 0, 81, 83, 0, 81, 79, 76, 74, 0, 76, 79, 0, 76, 74, 0, 79, 0, 83, 86, 0, 83, 81, 79, 81, 0, 79, 76, 74, 0, 0, 0];
export const harbourMusic: MusicTrack = {
  gain: 0.16,
  play(a, t, out, bar, i) {
    const beat = 60 / (122 + i * 12), b = bus(a, out, beat), d = { a, b };
    const [root, ch] = D_PROG[bar % 4], s16 = beat / 4;
    if (bar % 8 === 0) crash(d, t, 0.08);
    for (let k = 0; k < 4; k++) {
      const tk = t + k * beat;
      if (k % 2 === 0 || i > 0.5) kick(d, tk, 0.8, 0.95);
      if (k % 2) snare(d, tk, 0.38, 0.35);
      for (let s = 0; s < 4; s++) shaker(d, tk + s * s16, s % 2 ? 0.05 : 0.025);
      hat(d, tk + beat / 2, 0.06);
      // skank: short chords on the offbeat
      chordNotes(d, tk + beat / 2, ch.map((m) => m + 12), { dur: beat * 0.18, vol: 0.035, type: "square", lp: 2600, pan: 0.35, room: 0.2 });
    }
    // bouncy bass: root, fifth, octave
    [0, -1, 7, 0, 12, -1, 7, 5].forEach((n, k) => { if (n >= 0) note(d, t + k * beat / 2, { f: mtof(root + n), dur: beat * 0.4, vol: 0.22, type: "triangle", det: [0], lp: 900 }); });
    // marimba ripples
    for (let k = 0; k < 8; k++) fm(d, t + k * beat / 2, mtof(ch[k % 3] + 24), beat * 0.3, 0.025, 4, 0.8, { pan: -0.35 }, 6);
    // horns on the turnaround
    if (bar % 4 === 3) for (const k of [2, 2.5, 3.25]) chordNotes(d, t + k * beat, ch.map((m) => m + 12), { dur: beat * 0.32, vol: 0.05, type: "sawtooth", det: [-8, 8], lp: 2800, lpTo: 1200, lpTime: 0.2, room: 0.3 });
    // steel pan tune
    if (bar % 8 >= 2 || i > 0.5) for (let k = 0; k < 16; k++) {
      const m = D_PAN[(bar % 2) * 16 + k];
      if (m) fm(d, t + k * s16, mtof(m), s16 * 3, 0.07, 1.0, 1.6, { echo: 0.2, room: 0.3, pan: -0.1 }, 2.5);
    }
    // a gull now and then
    if (bar % 8 === 5) for (const k of [0, 0.35, 0.6]) note(d, t + 2 * beat + k, { f: 2100, glide: 1500, dur: 0.18, vol: 0.012, type: "sine", room: 0.5 });
    return beat * 4;
  },
};
