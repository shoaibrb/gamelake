/**
 * Mini Golf's own sounds and music (Lake Course, Toy Island look, Nov 2026), synthesized (nothing to download).
 * Effects: a wooden "tock" for the putt (fuller with power), soft thunks off the rails, a springy boing for
 * the bumpers, a hollow log bloop, a zip for the speed pads, a sandy puff, a splash, a sparkly ? box, the
 * cup's plop with a little marimba run (bigger for birdies and aces), a lip-out rattle and a rewind for the
 * Mulligan. The music is a sunny island loop: marimba and plucked-string chords, a round bass, a shaker and
 * a steel-drum melody now and then. Mute and the music switch are the shared ones (../../shared/sfx).
 */
import { type MusicTrack } from "../../shared/sfx";
import { hiss, osc } from "../../shared/synth";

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
    const bpm = 96 + intensity * 8;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    // round bass: root on 1, fifth on the "and" of 2, root on 3
    osc({ f: root, dur: beat * 0.9, type: "sine", vol: 0.11, delay: at(0) }, d);
    osc({ f: root * 1.5, dur: beat * 0.45, type: "sine", vol: 0.07, delay: at(1.5) }, d);
    osc({ f: root, dur: beat * 0.9, type: "sine", vol: 0.09, delay: at(2) }, d);
    osc({ f: root * 2, dur: beat * 0.4, type: "triangle", vol: 0.04, delay: at(3.5) }, d);
    // plucked-string chords on the off-beats (a calypso strum)
    for (const k of [0.5, 1.5, 2, 2.5, 3.5])
      chord.forEach((f, i) => osc({ f, dur: beat * 0.32, type: "triangle", vol: 0.016, lp: 2200, delay: at(k) + i * 0.012 }, d));
    // marimba arpeggio
    for (let k = 0; k < 8; k++) {
      const f = chord[[0, 1, 2, 1, 2, 1, 0, 2][k]] * (k % 4 === 3 ? 2 : 1);
      mallet(f, 0.022, at(k / 2), d);
    }
    // shaker: sixteenths, accented on the beat
    for (let k = 0; k < 16; k++) hiss({ dur: 0.025, f: 8000, q: 1, type: "highpass", vol: k % 4 === 0 ? 0.012 : 0.006, delay: at(k / 4) }, d);
    // a soft kick and a woodblock
    for (const k of [0, 2]) osc({ f: 110, to: 55, dur: 0.12, type: "sine", vol: 0.07, delay: at(k) }, d);
    for (const k of [1, 3]) osc({ f: 1600, dur: 0.035, type: "triangle", vol: 0.018, delay: at(k + 0.75) }, d);
    // the steel-drum tune every other phrase (and more often when it's busy)
    if (intensity > 0.5 || bar % 8 >= 4)
      for (let k = 0; k < 4; k++) pan(TUNE[((bar % 4) * 4 + k) % TUNE.length], 0.03 + intensity * 0.01, at(k), d);
    return len;
  },
};
