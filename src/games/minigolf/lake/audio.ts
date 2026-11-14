/**
 * Mini Golf's own sounds and music (Lake Course, Toy Island look, Nov 2026), synthesized (nothing to download).
 * Effects: a wooden "tock" for the putt (fuller with power), soft thunks off the rails, a springy boing for
 * the bumpers, a hollow log bloop, a zip for the speed pads, a sandy puff, a splash, a sparkly ? box, the
 * cup's plop with a little marimba run (bigger for birdies and aces), a lip-out rattle and a rewind for the
 * Mulligan. The music is a calm loop with soft onsets and no percussion: warm chords, a round bass, a marimba
 * arpeggio and a steel-drum melody now and then. Mute and the music switch are the shared ones (../../shared/sfx).
 */
import { type MusicTrack } from "../../shared/sfx";
import { hiss, osc } from "../../shared/synth";
import type { CourseId } from "./courses";

// F major pentatonic, for runs and melodies
const PENT = [349.23, 392, 440, 523.25, 587.33, 698.46, 783.99, 880, 1046.5, 1174.66, 1396.91];

/** A marimba-ish note: a soft sine with a quick, woody overtone. */
function mallet(f: number, vol: number, delay = 0, d?: { a: AudioContext; out: AudioNode }) {
  osc({ f, dur: 0.32, type: "sine", vol, delay }, d);
  osc({ f: f * 4, dur: 0.05, type: "sine", vol: vol * 0.35, delay }, d);
}
/** A steel-drum note: a few bright partials that ring. */
function pan(f: number, vol: number, delay = 0, d?: { a: AudioContext; out: AudioNode }) {
  osc({ f, dur: 0.5, type: "sine", vol, delay }, d);
  osc({ f: f * 2.01, dur: 0.35, type: "sine", vol: vol * 0.45, delay }, d);
  osc({ f: f * 3.03, dur: 0.18, type: "triangle", vol: vol * 0.2, delay }, d);
}

export const golfSfx = {
  /** The putt: power 0–1. */
  putt(p: number) {
    osc({ f: 900 - p * 250, to: 500, dur: 0.05, type: "triangle", vol: 0.08 + p * 0.06 });
    osc({ f: 180, to: 120, dur: 0.08, type: "sine", vol: 0.06 + p * 0.08 });
    hiss({ dur: 0.03, f: 2400, q: 1.5, vol: 0.03 + p * 0.03 });
  },
  rail(v: number) {
    const k = Math.min(1, v / 6);
    osc({ f: 240, to: 170, dur: 0.07, type: "triangle", vol: 0.03 + k * 0.07 });
    hiss({ dur: 0.03, f: 1200, q: 1, vol: 0.01 + k * 0.03 });
  },
  post() {
    osc({ f: 420, to: 880, dur: 0.12, type: "sine", vol: 0.09 });
    osc({ f: 880, to: 520, dur: 0.18, type: "triangle", vol: 0.04, delay: 0.05 });
  },
  block() {
    osc({ f: 200, to: 140, dur: 0.09, type: "square", vol: 0.03, lp: 900 });
    osc({ f: 120, dur: 0.08, type: "sine", vol: 0.06 });
  },
  tube() {
    osc({ f: 160, to: 90, dur: 0.25, type: "sine", vol: 0.12 });
    osc({ f: 320, to: 640, dur: 0.18, type: "sine", vol: 0.05, delay: 0.25 });
    hiss({ dur: 0.35, f: 600, to: 1500, q: 2, vol: 0.04 });
  },
  pad() {
    osc({ f: 400, to: 1400, dur: 0.18, type: "square", vol: 0.025, lp: 2600 });
    osc({ f: 800, to: 2000, dur: 0.16, type: "sine", vol: 0.03, delay: 0.03 });
  },
  sand() {
    hiss({ dur: 0.22, f: 1800, to: 800, q: 0.6, vol: 0.06 });
  },
  splash() {
    hiss({ dur: 0.45, f: 2200, to: 500, q: 0.7, vol: 0.14, attack: 0.01 });
    osc({ f: 300, to: 90, dur: 0.25, type: "sine", vol: 0.08 });
    [1200, 1600, 1000].forEach((f, k) => osc({ f, to: f * 1.6, dur: 0.06, type: "sine", vol: 0.03, delay: 0.12 + k * 0.07 }));
  },
  /** Off a jump ramp: a rising whoosh. */
  jump() {
    hiss({ dur: 0.35, f: 500, to: 2400, q: 1.2, vol: 0.06 });
    osc({ f: 300, to: 700, dur: 0.22, type: "triangle", vol: 0.05 });
  },
  /** Back down on the turf after a jump: a soft thud. */
  land(s: number) {
    const v = Math.min(1, s / 8);
    osc({ f: 140, to: 70, dur: 0.12, type: "sine", vol: 0.08 + v * 0.06 });
    hiss({ dur: 0.08, f: 1200, q: 0.8, vol: 0.03 });
  },
  /** Into a chasm: a falling whistle and a far-off clatter. */
  fall() {
    osc({ f: 1100, to: 220, dur: 0.6, type: "sine", vol: 0.06 });
    [0.62, 0.7, 0.76].forEach((t, k) => osc({ f: 260 - k * 40, to: 120, dur: 0.05, type: "square", vol: 0.02, lp: 1200, delay: t }));
  },
  box() {
    [1046.5, 1318.51, 1567.98, 2093].forEach((f, k) => osc({ f, dur: 0.12, type: "triangle", vol: 0.045, delay: k * 0.045 }));
    hiss({ dur: 0.2, f: 7000, q: 2, vol: 0.02, delay: 0.05 });
  },
  arm() {
    osc({ f: 660, to: 990, dur: 0.08, type: "triangle", vol: 0.06 });
  },
  mulligan() {
    osc({ f: 1200, to: 300, dur: 0.3, type: "triangle", vol: 0.06 });
    hiss({ dur: 0.3, f: 3000, to: 600, q: 1, vol: 0.03 });
  },
  lip() {
    [0, 0.05, 0.1].forEach((t) => osc({ f: 700, to: 500, dur: 0.04, type: "square", vol: 0.02, lp: 2000, delay: t }));
  },
  /** In the cup: `under` = strokes under par (1 birdie, 2 eagle…), `ace` = hole in one. */
  cup(under: number, ace: boolean) {
    osc({ f: 260, to: 120, dur: 0.12, type: "sine", vol: 0.14 });
    hiss({ dur: 0.06, f: 900, q: 1, vol: 0.04 });
    const n = ace ? 8 : under > 0 ? 5 + under : 3;
    for (let k = 0; k < n; k++) mallet(PENT[Math.min(PENT.length - 1, k + 2)], 0.06, 0.14 + k * 0.07);
    if (ace || under > 0) [1396.91, 1760].forEach((f, k) => pan(f, 0.05, 0.14 + n * 0.07 + k * 0.12));
  },
  picked() {
    [523.25, 440, 392].forEach((f, k) => mallet(f, 0.05, k * 0.12));
  },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, k) => pan(f, 0.06, k * 0.11));
  },
};

// I – vi – IV – V in F, each a bar: bass root and chord tones
const PROG = [
  [87.31, [349.23, 440, 523.25]],
  [73.42, [293.66, 349.23, 440]],
  [116.54, [349.23, 466.16, 587.33]],
  [98, [392, 493.88, 587.33]],
] as const;
// steel-drum tune, 8 notes per two bars
const TUNE = [880, 783.99, 698.46, 783.99, 880, 1046.5, 880, 698.46, 587.33, 698.46, 783.99, 698.46, 587.33, 523.25, 587.33, 698.46];

export const golfMusic: MusicTrack = {
  gain: 0.5,
  play(a, t, out, bar, intensity) {
    const bpm = 92 + intensity * 6;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => Math.max(0, t + k * beat - a.currentTime);
    // Every note fades in (no hard edges, so no clicks or pops on any speaker) and there's no percussion:
    // a soft round bass, warm chords, a marimba arpeggio and the steel-drum tune now and then.
    osc({ f: root, dur: beat * 1.8, type: "sine", vol: 0.085, attack: 0.03, lp: 500, delay: at(0) }, d);
    osc({ f: root * 1.5, dur: beat * 0.9, type: "sine", vol: 0.05, attack: 0.03, lp: 500, delay: at(2) }, d);
    osc({ f: root, dur: beat * 0.9, type: "sine", vol: 0.06, attack: 0.03, lp: 500, delay: at(3) }, d);
    // chords: two soft swells a bar
    for (const k of [0, 2])
      chord.forEach((f, i) => osc({ f, dur: beat * 1.9, type: "triangle", vol: 0.012, attack: 0.08, lp: 1500, delay: at(k) + i * 0.02 }, d));
    // marimba arpeggio: gentle onsets, no bright overtone
    for (let k = 0; k < 8; k++) {
      const f = chord[[0, 1, 2, 1, 2, 1, 0, 2][k]] * (k % 4 === 3 ? 2 : 1);
      osc({ f, dur: 0.38, type: "sine", vol: 0.018, attack: 0.012, delay: at(k / 2) }, d);
    }
    // the steel-drum tune every other phrase (and more often when it's busy)
    if (intensity > 0.5 || bar % 8 >= 4)
      for (let k = 0; k < 4; k++) {
        const f = TUNE[((bar % 4) * 4 + k) % TUNE.length];
        const v = 0.024 + intensity * 0.008;
        osc({ f, dur: 0.55, type: "sine", vol: v, attack: 0.012, delay: at(k) }, d);
        osc({ f: f * 2.01, dur: 0.35, type: "sine", vol: v * 0.35, attack: 0.012, delay: at(k) }, d);
      }
    return len;
  },
};


/* ---------------- each course's own music (calm, soft onsets, no percussion) ---------------- */

const N = (semi: number) => 440 * 2 ** (semi / 12);

// Neon City: a slow night drive: warm saw pads through a low filter, a round bass and a twinkling arpeggio
const NEON_PROG: [number, number[]][] = [
  [N(-24), [N(0), N(3), N(7), N(10)]], // Am7
  [N(-28), [N(-4), N(0), N(3), N(7)]], // Fmaj7
  [N(-21), [N(3), N(7), N(10), N(14)]], // Cmaj7
  [N(-26), [N(-2), N(2), N(5), N(9)]], // G6
];
export const neonGolfMusic: MusicTrack = {
  gain: 0.5,
  play(a, t, out, bar, intensity) {
    const beat = 60 / (96 + intensity * 6);
    const len = beat * 4;
    const [root, chord] = NEON_PROG[bar % NEON_PROG.length];
    const d = { a, out };
    const at = (k: number) => Math.max(0, t + k * beat - a.currentTime);
    osc({ f: root, dur: beat * 1.8, type: "sine", vol: 0.09, attack: 0.03, lp: 400, delay: at(0) }, d);
    osc({ f: root, dur: beat * 1.6, type: "sine", vol: 0.07, attack: 0.03, lp: 400, delay: at(2) }, d);
    for (const f of chord) osc({ f, dur: len, type: "sawtooth", vol: 0.007, attack: 0.5, lp: 900, delay: at(0) }, d);
    for (let k = 0; k < 8; k++) {
      const f = chord[(k * 2 + bar) % chord.length] * 2;
      osc({ f, dur: beat * 0.7, type: "triangle", vol: 0.013, attack: 0.012, lp: 2600, delay: at(k / 2) }, d);
    }
    return len;
  },
};

// Canyon Mesas: an easy desert walk: open-fifth drones, a plucked minor-pentatonic tune and a soft breathy whistle
const CANYON_ROOTS = [N(-31), N(-31), N(-26), N(-29)]; // D, D, G, E
const CANYON_PENT = [N(-7), N(-4), N(-2), N(0), N(3), N(5), N(8), N(10), N(12)];
export const canyonGolfMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const beat = 60 / (78 + intensity * 6);
    const len = beat * 4;
    const root = CANYON_ROOTS[bar % CANYON_ROOTS.length];
    const d = { a, out };
    const at = (k: number) => Math.max(0, t + k * beat - a.currentTime);
    // the drone: root and fifth, slow swells
    osc({ f: root, dur: len, type: "triangle", vol: 0.05, attack: 0.4, lp: 600, delay: at(0) }, d);
    osc({ f: root * 1.5, dur: len, type: "triangle", vol: 0.03, attack: 0.4, lp: 600, delay: at(0) }, d);
    // plucked guitar: a rolled chord on 1, single notes after
    [1, 1.5, 2].forEach((m, i) => osc({ f: root * 2 * m, dur: 0.9, type: "triangle", vol: 0.02, attack: 0.008, lp: 2200, delay: at(0) + i * 0.04 }, d));
    for (const k of [1.5, 2.5, 3, 3.5]) {
      const f = CANYON_PENT[(bar * 3 + Math.round(k * 2)) % CANYON_PENT.length];
      osc({ f, dur: 0.6, type: "triangle", vol: 0.018, attack: 0.008, lp: 2400, delay: at(k) }, d);
    }
    // a whistled phrase every other bar
    if (bar % 2 === 1 || intensity > 0.5)
      [0, 1, 2].forEach((k) => osc({ f: CANYON_PENT[(bar + k * 2) % CANYON_PENT.length] * 2, dur: beat * 0.95, type: "sine", vol: 0.016, attack: 0.08, delay: at(k) }, d));
    return len;
  },
};

// Frost Peak: crisp mountain air: a slow glassy pad, a deep soft bass and music-box bells
const FROST_GOLF: [number, number[]][] = [
  [N(-29), [N(-5), N(-1), N(2), N(6)]], // Emaj7
  [N(-31), [N(-7), N(-3), N(0), N(4)]], // Dmaj7
  [N(-27), [N(-3), N(1), N(4), N(8)]], // F#m7
  [N(-34), [N(-10), N(-5), N(-1), N(2)]], // Bsus-ish
];
export const frostGolfMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const beat = 60 / (70 + intensity * 6);
    const len = beat * 4;
    const [root, chord] = FROST_GOLF[bar % FROST_GOLF.length];
    const d = { a, out };
    const at = (k: number) => Math.max(0, t + k * beat - a.currentTime);
    osc({ f: root, dur: len * 0.9, type: "sine", vol: 0.08, attack: 0.08, lp: 350, delay: at(0) }, d);
    for (const f of chord) {
      osc({ f, dur: len, type: "triangle", vol: 0.011, attack: 0.7, delay: at(0) }, d);
      osc({ f: f * 1.004, dur: len, type: "sine", vol: 0.009, attack: 0.7, delay: at(0) }, d);
    }
    for (let k = 0; k < 6; k++) {
      const f = chord[(k * 3 + bar) % chord.length] * 4;
      const p = [0, 0.75, 1.5, 2, 2.75, 3.5][k];
      osc({ f, dur: 1.2, type: "sine", vol: 0.014, attack: 0.01, delay: at(p) }, d);
      osc({ f: f * 2.76, dur: 0.3, type: "sine", vol: 0.003, attack: 0.01, delay: at(p) }, d);
    }
    return len;
  },
};

// Hedgerow Park: a sunny garden afternoon: a plucked harp over a soft bass, a wooden flute tune and a bird now and then
const GARDEN_PROG: [number, number[]][] = [
  [N(-26), [N(-2), N(2), N(5)]], // G
  [N(-29), [N(-5), N(-1), N(2)]], // Em
  [N(-33), [N(-9), N(-5), N(-2)]], // C
  [N(-31), [N(-7), N(-3), N(0)]], // D
];
// the flute tune: G major pentatonic, one phrase per two bars
const GARDEN_TUNE = [N(10), N(12), N(14), N(12), N(10), N(7), N(5), N(7), N(10), N(14), N(17), N(14), N(12), N(10), N(7), N(10)];
export const gardenGolfMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const beat = 60 / (84 + intensity * 6);
    const len = beat * 4;
    const [root, chord] = GARDEN_PROG[bar % GARDEN_PROG.length];
    const d = { a, out };
    const at = (k: number) => Math.max(0, t + k * beat - a.currentTime);
    // a soft round bass on 1 and 3
    osc({ f: root, dur: beat * 1.7, type: "sine", vol: 0.08, attack: 0.03, lp: 450, delay: at(0) }, d);
    osc({ f: root * 1.5, dur: beat * 1.5, type: "sine", vol: 0.05, attack: 0.03, lp: 450, delay: at(2) }, d);
    // harp: a rising arpeggio in eighths, each note plucked and left to ring
    for (let k = 0; k < 8; k++) {
      const f = chord[k % 3] * (k >= 3 && k < 6 ? 2 : 1) * (k === 6 ? 2 : 1);
      osc({ f, dur: 0.9, type: "triangle", vol: 0.016, attack: 0.006, lp: 2800, delay: at(k / 2) }, d);
    }
    // the flute: two notes a beat on the even bars of a phrase pair (more when it's busy), a breathy sine with a slow swell
    if (bar % 4 < 2 || intensity > 0.5)
      for (let k = 0; k < 4; k++) {
        const f = GARDEN_TUNE[((bar % 2) * 8 + k * 2) % GARDEN_TUNE.length];
        osc({ f, dur: beat * 0.95, type: "sine", vol: 0.02, attack: 0.07, lp: 3000, delay: at(k) }, d);
        osc({ f: f * 2, dur: beat * 0.6, type: "sine", vol: 0.003, attack: 0.07, delay: at(k) }, d);
      }
    // a bird: two quick chirps every few bars
    if (bar % 3 === 2) {
      const c = 2600 + (bar % 5) * 180;
      osc({ f: c, to: c * 1.45, dur: 0.07, type: "sine", vol: 0.008, attack: 0.005, delay: at(2.5) }, d);
      osc({ f: c * 1.1, to: c * 1.6, dur: 0.06, type: "sine", vol: 0.007, attack: 0.005, delay: at(2.5) + 0.11 }, d);
    }
    return len;
  },
};

/** The music for each course. */
export const courseMusic = (c: CourseId): MusicTrack => (c === "neon" ? neonGolfMusic : c === "canyon" ? canyonGolfMusic : c === "frost" ? frostGolfMusic : c === "lily" ? gardenGolfMusic : golfMusic);
