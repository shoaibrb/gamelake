/**
 * Ragdoll Ruckus music: one track for each stage, synthesized (nothing to download).
 * - Back Alley: a dusty boom-bap groove in C minor with Rhodes chords, a walking sub and horn stabs.
 * - Tea House: a morning taiko-and-koto piece on the miyako-bushi scale, with a breathy flute lead.
 * - Bamboo Temple: a fast kung-fu-film track in G pentatonic: toms, woodblocks, gongs, an erhu-like lead.
 * - Blood Moon Gate: a dark, driving D minor fight theme: sixteenth bass, war drums, choir, bells.
 * `setMusicIntensity` (0 calm … 1 frantic) brings in the busier parts: the deciding round, low health,
 * the last seconds, big combos. Mute and the music switch are the shared ones (../shared/sfx).
 */
import type { MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import type { StageId } from "./draw";

const N = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
type Dest = { a: AudioContext; out: AudioNode };

/** A struck metal (gong, temple bell): inharmonic partials that ring out. */
function gong(d: Dest, f: number, delay: number, vol: number, len = 3) {
  [1, 1.48, 2.02, 2.74, 3.76].forEach((r, k) =>
    osc({ f: f * r, to: f * r * 0.995, dur: len / (1 + k * 0.45), type: "sine", vol: vol / (1 + k * 0.8), delay, attack: 0.004 }, d),
  );
  hiss({ dur: 0.5, f: f * 6, q: 2, vol: vol * 0.25, delay }, d);
}

/** A deep drum (taiko, war drum): a falling sine body and a skin slap. */
function drum(d: Dest, f: number, delay: number, vol: number) {
  osc({ f: f * 1.6, to: f, dur: 0.45, type: "sine", vol, delay }, d);
  osc({ f: f * 3, to: f * 1.5, dur: 0.06, type: "triangle", vol: vol * 0.3, delay }, d);
  hiss({ dur: 0.08, f: 900, q: 0.8, vol: vol * 0.35, delay }, d);
}

/* ---------------- Back Alley: boom-bap in C minor, 88–96 BPM ---------------- */

// Cm9 – Fm9 – Abmaj7 – G7(b9): one chord a bar
const ALLEY: [number, number[]][] = [
  [N(36), [N(51), N(55), N(58), N(62)]],
  [N(41), [N(56), N(60), N(63), N(67)]],
  [N(44), [N(55), N(60), N(63), N(67)]],
  [N(43), [N(53), N(56), N(59), N(62)]],
];
// horn line (C minor pentatonic), two bars; 0 = rest
const HORNS = [
  [72, 0, 0, 75, 0, 72, 70, 0, 67, 0, 0, 70, 0, 0, 0, 0],
  [75, 0, 77, 0, 75, 72, 0, 70, 72, 0, 0, 0, 67, 0, 70, 0],
];
export const alleyMusic: MusicTrack = {
  gain: 0.62,
  play(a, t, out, bar, intensity) {
    const bpm = 88 + intensity * 8;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = ALLEY[bar % ALLEY.length];
    const d = { a, out };
    const sw = beat * 0.17; // swing on the offbeat sixteenths
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // drums: kick 1, the "a" of 2, the "and" of 3; a fat snare on 2 and 4
    for (const k of intro ? [0, 2.5] : [0, 1.75, 2.5]) {
      osc({ f: 120, to: 42, dur: 0.3, type: "sine", vol: 0.34, delay: at(k) }, d);
      osc({ f: 900, to: 200, dur: 0.02, type: "triangle", vol: 0.05, delay: at(k) }, d);
    }
    if (!intro)
      for (const k of [1, 3]) {
        hiss({ dur: 0.2, f: 1700, q: 0.7, vol: 0.14, delay: at(k) }, d);
        osc({ f: 190, to: 150, dur: 0.12, type: "triangle", vol: 0.09, delay: at(k) }, d);
        hiss({ dur: 0.06, f: 5000, q: 1, vol: 0.05, delay: at(k) }, d);
      }
    // swung hats, an open one into the next bar; a ghost snare now and then
    for (let k = 0; k < 8; k++) {
      const open = k === 7 && bar % 2 === 1;
      hiss({ dur: open ? 0.16 : 0.035, f: 8500, q: 1, type: "highpass", vol: k % 2 ? 0.02 : 0.03, delay: at(k / 2) + (k % 2 ? sw : 0) }, d);
    }
    if (!intro && bar % 2 === 0) hiss({ dur: 0.05, f: 1900, q: 0.8, vol: 0.035, delay: at(3.75) }, d);
    // vinyl crackle
    for (let k = 0; k < 6; k++) hiss({ dur: 0.01, f: 3000 + Math.random() * 4000, q: 3, vol: 0.01 + Math.random() * 0.012, delay: at(Math.random() * 4) }, d);
    // sub bass: round, syncopated, with a slide into the next root
    [0, 0.75, 1.75, 2.5, 3.25].forEach((p, k) => {
      const f = k === 3 ? root * 1.5 : root;
      osc({ f, dur: beat * (k === 4 ? 0.6 : 0.55), type: "triangle", vol: 0.16, lp: 500, delay: at(p), attack: 0.01 }, d);
      osc({ f, dur: beat * 0.5, type: "sine", vol: 0.1, delay: at(p), attack: 0.01 }, d);
    });
    // Rhodes: soft bell-ish chords on 1 and the "and" of 2, a little late like a sampled loop
    for (const p of intro ? [0] : [0, 1.5]) {
      chord.forEach((f, k) => {
        osc({ f, dur: beat * 2.2, type: "sine", vol: 0.03, delay: at(p) + 0.02 + k * 0.008, attack: 0.006 }, d);
        osc({ f: f * 2, dur: beat * 0.5, type: "triangle", vol: 0.006, delay: at(p) + 0.02 + k * 0.008 }, d);
      });
    }
    // horn stabs: in when the fight heats up and in the second half of every eight bars
    if (!intro && (intensity > 0.45 || bar % 8 >= 4)) {
      const line = HORNS[bar % 2];
      line.forEach((m, k) => {
        if (!m) return;
        const f = N(m);
        for (const r of [1, 1.003, 0.5]) osc({ f: f * r, dur: beat * 0.32, type: "sawtooth", vol: 0.022, lp: 2200, delay: at(k / 4) + (k % 2 ? sw : 0), attack: 0.02 }, d);
      });
    }
    // a scratch at the end of each four-bar phrase when it's hot
    if (intensity > 0.6 && bar % 4 === 3) {
      hiss({ dur: 0.12, f: 900, to: 3200, q: 4, vol: 0.06, delay: at(3.5) }, d);
      hiss({ dur: 0.12, f: 3200, to: 700, q: 4, vol: 0.06, delay: at(3.66) }, d);
    }
    return len;
  },
};

/* ---------------- Tea House: taiko and koto on D miyako-bushi, 96–108 BPM ---------------- */

// D, Eb, G, A, Bb (the "in" scale): koto patterns over a D drone, Bb and Eb colour the harmony
const MIYAKO = [62, 63, 67, 69, 70, 74, 75, 79];
const TEA_ROOT = [N(38), N(38), N(34), N(36)];
// flute phrases: scale degrees into MIYAKO (-1 = rest), sixteenths
const FLUTE = [
  [5, -1, -1, -1, 4, -1, 3, -1, 4, -1, -1, -1, -1, -1, -1, -1],
  [3, -1, 2, -1, 3, -1, -1, 4, 5, -1, -1, -1, 4, -1, 3, -1],
  [6, -1, -1, -1, 5, -1, 4, -1, 5, -1, -1, 4, 3, -1, -1, -1],
  [2, -1, 3, -1, 1, -1, -1, -1, 0, -1, -1, -1, -1, -1, -1, -1],
];
export const teaMusic: MusicTrack = {
  gain: 0.64,
  play(a, t, out, bar, intensity) {
    const bpm = 96 + intensity * 12;
    const beat = 60 / bpm;
    const len = beat * 4;
    const root = TEA_ROOT[bar % TEA_ROOT.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // taiko: the big drum on 1 and the "and" of 3; a rim click on 2 and 4
    drum(d, 62, at(0), 0.42);
    if (!intro) drum(d, 70, at(2.5), 0.32);
    if (bar % 4 === 3) [3, 3.5].forEach((p) => drum(d, 78, at(p), 0.26));
    if (!intro) for (const k of [1, 3]) osc({ f: 1700, to: 1500, dur: 0.03, type: "triangle", vol: 0.05, delay: at(k) }, d);
    // shime-daiko: a tight small drum rolling in sixteenths when it heats up
    if (intensity > 0.45) for (let k = 0; k < 16; k++) osc({ f: 420, to: 300, dur: 0.05, type: "triangle", vol: k % 4 === 0 ? 0.06 : 0.03, delay: at(k / 4) }, d);
    // drone: root and fifth, very soft
    osc({ f: root, dur: len, type: "sine", vol: 0.09, delay: at(0), attack: 0.3 }, d);
    osc({ f: root * 1.5, dur: len, type: "sine", vol: 0.04, delay: at(0), attack: 0.5 }, d);
    // koto: plucked patterns up and down the scale, a tiny bend up on the attack
    const pat = [0, 2, 4, 5, 4, 2, 3, 1];
    for (let k = 0; k < (intro ? 4 : 8); k++) {
      const f = N(MIYAKO[(pat[k] + (bar % 4 === 2 ? 1 : 0)) % MIYAKO.length]);
      const p = k / 2;
      osc({ f: f * 0.985, to: f, dur: beat * 0.9, type: "triangle", vol: 0.04, delay: at(p), attack: 0.002 }, d);
      osc({ f: f * 2, dur: beat * 0.18, type: "sine", vol: 0.012, delay: at(p) }, d);
    }
    // shakuhachi-like flute: a breathy sine that leans into each note
    if (!intro && (bar % 8 >= 2 || intensity > 0.45)) {
      const line = FLUTE[bar % FLUTE.length];
      line.forEach((s, k) => {
        if (s < 0) return;
        let hold = 1;
        while (k + hold < 16 && line[k + hold] < 0 && hold < 6) hold++;
        const f = N(MIYAKO[s] + 12);
        const dur = beat * (hold / 4) * 0.95;
        osc({ f: f * 0.97, to: f, dur, type: "sine", vol: 0.05, delay: at(k / 4), attack: 0.06 }, d);
        osc({ f: f * 1.004, dur, type: "sine", vol: 0.02, delay: at(k / 4), attack: 0.1 }, d);
        hiss({ dur: Math.min(dur, 0.5), f, q: 6, vol: 0.03, delay: at(k / 4), attack: 0.04 }, d);
      });
    }
    // a wind bell at the top of each phrase
    if (bar % 4 === 0) [N(86), N(91)].forEach((f, k) => osc({ f, dur: 1.4, type: "sine", vol: 0.012, delay: at(k * 0.18) }, d));
    return len;
  },
};

/* ---------------- Bamboo Temple: kung-fu film in G pentatonic, 132–144 BPM ---------------- */

const PENTA = [55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79];
// G – Em – C – D (pentatonic bass roots)
const TEMPLE_ROOT = [N(43), N(40), N(36), N(38)];
// erhu melody: indexes into PENTA (-1 rest), eighths, four bars
const ERHU = [
  [7, -1, 8, 7, 5, -1, 4, 5],
  [4, -1, 3, 4, 5, 4, 3, -1],
  [5, -1, 7, 8, 9, -1, 8, 7],
  [8, 7, 5, 4, 3, -1, -1, -1],
];
export const templeMusic: MusicTrack = {
  gain: 0.68,
  play(a, t, out, bar, intensity) {
    const bpm = 132 + intensity * 12;
    const beat = 60 / bpm;
    const len = beat * 4;
    const root = TEMPLE_ROOT[bar % TEMPLE_ROOT.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // drums: kick on 1 and 3, snare on 2 and 4, a tom run at the end of each phrase
    for (const k of [0, 2, 2.5]) osc({ f: 130, to: 45, dur: 0.2, type: "sine", vol: 0.3, delay: at(k) }, d);
    if (!intro)
      for (const k of [1, 3]) {
        hiss({ dur: 0.14, f: 2200, q: 0.7, vol: 0.12, delay: at(k) }, d);
        osc({ f: 230, to: 170, dur: 0.07, type: "triangle", vol: 0.07, delay: at(k) }, d);
      }
    if (bar % 4 === 3) [3, 3.25, 3.5, 3.75].forEach((p, k) => osc({ f: 220 - k * 30, to: 110 - k * 12, dur: 0.16, type: "sine", vol: 0.16, delay: at(p) }, d));
    // woodblocks on the offbeats: the classic martial-arts tick
    for (let k = 0; k < 8; k++) if (k % 2 || intensity > 0.5) osc({ f: k % 4 === 3 ? 980 : 1250, dur: 0.035, type: "sine", vol: 0.05, delay: at(k / 2) }, d);
    // cymbal hiss
    for (let k = 0; k < 4; k++) hiss({ dur: 0.05, f: 9000, q: 1, type: "highpass", vol: 0.018, delay: at(k + 0.5) }, d);
    // a gong to open every eight bars
    if (bar % 8 === 0) gong(d, 98, at(0), 0.09, 4);
    // plucky bass: root and fifth in eighths
    for (let k = 0; k < 8; k++) {
      const f = k % 4 === 2 ? root * 1.5 : k === 7 ? root * 2 : root;
      osc({ f, dur: beat * 0.4, type: "sawtooth", vol: 0.08, lp: 600 + intensity * 300, delay: at(k / 2), attack: 0.004 }, d);
    }
    // guzheng-style chord sweep on 1
    if (!intro) [0, 2, 3, 5].forEach((s, k) => osc({ f: N(PENTA[s]) * 0.99, to: N(PENTA[s]), dur: beat * 1.5, type: "triangle", vol: 0.022, delay: at(0) + k * 0.025, attack: 0.002 }, d));
    // the erhu lead: a bowed saw that slides up into each note
    if (!intro && (bar % 8 >= 2 || intensity > 0.4)) {
      const line = ERHU[bar % ERHU.length];
      line.forEach((s, k) => {
        if (s < 0) return;
        const f = N(PENTA[s] + 12);
        const dur = beat * (line[k + 1] === -1 ? 0.95 : 0.48);
        osc({ f: f * 0.95, to: f, dur, type: "sawtooth", vol: 0.026, lp: 2000, delay: at(k / 2), attack: 0.04 }, d);
        osc({ f: f * 1.006, dur, type: "sawtooth", vol: 0.014, lp: 1600, delay: at(k / 2), attack: 0.06 }, d);
      });
    }
    // pipa tremolo when it's frantic: one note picked very fast
    if (intensity > 0.65) {
      const f = N(PENTA[(bar * 3) % 5 + 3] + 12);
      for (let k = 0; k < 32; k++) osc({ f, dur: beat * 0.12, type: "triangle", vol: 0.012, delay: at(k / 8), attack: 0.002 }, d);
    }
    return len;
  },
};

/* ---------------- Blood Moon Gate: a dark fight theme in D minor, 144–156 BPM ---------------- */

// Dm – Bb – C – A (the A major chord pulls back home)
const MOON: [number, number[]][] = [
  [N(38), [N(50), N(53), N(57)]],
  [N(34), [N(50), N(53), N(58)]],
  [N(36), [N(48), N(52), N(55)]],
  [N(33), [N(49), N(52), N(57)]],
];
// the riff: sixteenth-note octaves with accents (1 = octave up, 0 = root, -1 = rest)
const RIFF = [0, 0, 1, 0, 0, 1, 0, -1, 0, 0, 1, 0, 1, 0, 0, 1];
// lead hook: two bars
const HOOK = [
  [74, 0, 0, 72, 0, 0, 74, 0, 77, 0, 76, 0, 74, 0, 72, 0],
  [74, 0, 0, 72, 0, 0, 69, 0, 70, 0, 69, 0, 67, 0, 69, 0],
];
export const moonMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const bpm = 144 + intensity * 12;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = MOON[bar % MOON.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // war drums: kick on every beat, a crack on 2 and 4, low toms answering
    for (let k = 0; k < 4; k++) osc({ f: 140, to: 40, dur: 0.22, type: "sine", vol: intro ? 0.22 : 0.34, delay: at(k) }, d);
    if (!intro) {
      for (const k of [1, 3]) {
        hiss({ dur: 0.18, f: 1500, q: 0.6, vol: 0.14, delay: at(k) }, d);
        osc({ f: 180, to: 120, dur: 0.1, type: "square", vol: 0.04, lp: 1000, delay: at(k) }, d);
      }
      drum(d, 55, at(1.5), 0.22);
      if (bar % 2) drum(d, 48, at(3.5), 0.22);
    }
    for (let k = 0; k < 16; k++) hiss({ dur: 0.025, f: 9500, q: 1, type: "highpass", vol: k % 4 === 2 ? 0.03 : 0.014, delay: at(k / 4) }, d);
    // the driving bass riff
    RIFF.forEach((r, k) => {
      if (r < 0) return;
      osc({ f: root * (r ? 2 : 1), dur: beat * 0.2, type: "sawtooth", vol: r ? 0.06 : 0.085, lp: 420 + intensity * 500, delay: at(k / 4), attack: 0.003 }, d);
    });
    // choir: stacked, slightly detuned voices with a slow swell
    for (const f of chord)
      for (const r of [1, 1.006, 0.994]) osc({ f: f * r, dur: len * 1.02, type: "triangle", vol: 0.011, lp: 1400, delay: at(0), attack: 0.4 }, d);
    // a funeral bell on the top of each phrase
    if (bar % 4 === 0) gong(d, N(62), at(0), 0.05, 3);
    // the hook: in for the back half of each eight bars, and whenever it's tense
    if (!intro && (bar % 8 >= 4 || intensity > 0.45)) {
      const line = HOOK[bar % 2];
      line.forEach((m, k) => {
        if (!m) return;
        const f = N(m);
        osc({ f, dur: beat * 0.42, type: "sawtooth", vol: 0.03, lp: 2600, delay: at(k / 4), attack: 0.008 }, d);
        osc({ f: f * 1.007, dur: beat * 0.42, type: "square", vol: 0.012, lp: 1800, delay: at(k / 4), attack: 0.008 }, d);
      });
    }
    // a rising arpeggio when it's frantic
    if (intensity > 0.65)
      for (let k = 0; k < 16; k++) osc({ f: chord[k % 3] * (k < 8 ? 2 : 4), dur: beat * 0.18, type: "square", vol: 0.012, lp: 3200, delay: at(k / 4) }, d);
    // a riser into every eighth bar
    if (bar % 8 === 7) hiss({ dur: len * 0.9, f: 500, to: 7000, q: 0.8, vol: 0.05, delay: at(0.2), attack: len * 0.7 }, d);
    return len;
  },
};

export const STAGE_MUSIC: Record<StageId, MusicTrack> = {
  street: alleyMusic,
  garden: teaMusic,
  dusk: templeMusic,
  moon: moonMusic,
};
