/**
 * The card games' music (Shoaib, 21 Nov 2026: every card game has its own track, off until the player turns music on).
 * One synthesized band (no files) that each game plays in its own style: a key, chords, tempo, metre, a comping
 * instrument and pattern, a bass line, a groove and a lead with its own scale. `tableTrack(spec)` turns a spec into a
 * `MusicTrack` for `setMusicTrack`. The voices and the room reverb are the couples games' (velvet/romance.ts).
 *
 * Comp: piano, ep, harpsi, guitar, mandolin, accordion, saz, kanun, marimba, vibes.
 * Patterns: block, arp, strum, waltz (chords on 2 and 3), stride (chords on 2 and 4), offbeat, trem (tremolo),
 * milonga (3-3-2), sparse. Leads: flute, clarinet, violin, trumpet, whistle, ney, mandolin, accordion.
 * Grooves: brush, swing, waltz, tarantella (6/8), milonga, darbuka, shuffle, bossa, folk, polka, pop, shaker.
 */
import type { MusicTrack } from "../sfx";
import { swish, voice } from "../velvet/romance";

export type Quality = "maj" | "min" | "maj7" | "maj9" | "m7" | "m9" | "7" | "9" | "sus" | "add9" | "6" | "m6";
type Inst = "piano" | "ep" | "harpsi" | "guitar" | "mandolin" | "accordion" | "saz" | "kanun" | "marimba" | "vibes";
type Pattern = "block" | "arp" | "strum" | "waltz" | "stride" | "offbeat" | "trem" | "milonga" | "sparse";
type LeadInst = "flute" | "clarinet" | "violin" | "trumpet" | "whistle" | "ney" | "mandolin" | "accordion";
type Bass = "sub" | "walk" | "pluck" | "oompah" | "habanera";
type Groove = "none" | "brush" | "swing" | "waltz" | "tarantella" | "milonga" | "darbuka" | "shuffle" | "bossa" | "folk" | "polka" | "pop" | "shaker";

export type TableSpec = {
  /** MIDI note of the key's root (around 43–57). */
  key: number;
  /** One chord a bar: [semitones above the key, quality]. */
  prog: [number, Quality][];
  /** Beats a minute; for 6/8 (meter 6) the eighth notes a minute. */
  bpm: number;
  meter: 3 | 4 | 6;
  comp: Inst;
  pat: Pattern;
  bass: Bass;
  groove: Groove;
  lead: LeadInst;
  /** The lead's scale, semitones above the key (default: major pentatonic). */
  scale?: number[];
  /** Swung eighths. */
  swing?: boolean;
  /** A soft string pad under the band. */
  pad?: boolean;
  /** Changes the tune, not the style. */
  seed: number;
  /** How much of each bar the lead fills (0–1, default 0.55). */
  busy?: number;
  gain: number;
};

const SHAPE: Record<Quality, number[]> = {
  maj: [0, 4, 7],
  min: [0, 3, 7],
  maj7: [0, 4, 7, 11],
  maj9: [0, 4, 7, 11, 14],
  m7: [0, 3, 7, 10],
  m9: [0, 3, 7, 10, 14],
  "7": [0, 4, 7, 10],
  "9": [0, 4, 10, 14],
  sus: [0, 5, 7, 10],
  add9: [0, 4, 7, 14],
  "6": [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
type Play = (a: AudioContext, o: AudioNode, m: number, t: number, len: number, v: number) => void;

/* ---------------- the band ---------------- */
const INST: Record<Inst | "pad" | "sub" | "upright", Play> = {
  piano: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.06 * v, dec: Math.max(1.1, len * 1.1), lp: 2800, lpTo: 700, wet: 0.4 });
    voice(a, o, f * 2, t, { vol: 0.016 * v, dec: 0.5, wet: 0.3 });
  },
  ep: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { vol: 0.07 * v, dec: Math.max(0.9, len), det: 6, lp: 2400, lpTo: 900, wet: 0.4 });
    voice(a, o, f * 2, t, { vol: 0.022 * v, dec: 0.3, wet: 0.3 });
  },
  harpsi: (a, o, m, t, _l, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.022 * v, atk: 0.002, dec: 0.7, lp: 5200, lpTo: 1400, wet: 0.3 });
    voice(a, o, f * 2, t, { type: "square", vol: 0.006 * v, atk: 0.002, dec: 0.25, lp: 4000, wet: 0.25 });
  },
  guitar: (a, o, m, t, _l, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.03 * v, atk: 0.003, dec: 1.1, lp: 2400, lpTo: 300, wet: 0.3 });
    voice(a, o, f, t, { type: "triangle", vol: 0.028 * v, atk: 0.003, dec: 0.8, wet: 0.25 });
  },
  mandolin: (a, o, m, t, _l, v) => {
    // two strings a course, a hair apart: the bright double ring
    const f = hz(m + 12);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.018 * v, atk: 0.002, dec: 0.5, det: 9, lp: 4400, lpTo: 1100, wet: 0.3 });
  },
  accordion: (a, o, m, t, len, v) => {
    // reeds tuned apart (musette) breathe a little
    const f = hz(m);
    voice(a, o, f, t, { type: "square", vol: 0.012 * v, atk: 0.035, hold: len * 0.7, dec: 0.12, det: 16, lp: 2300, wet: 0.25, vib: 0.002, vibHz: 5.5 });
    voice(a, o, f / 2, t, { type: "sawtooth", vol: 0.008 * v, atk: 0.035, hold: len * 0.7, dec: 0.12, lp: 1400, wet: 0.2 });
  },
  saz: (a, o, m, t, _l, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.028 * v, atk: 0.002, dec: 0.95, det: 5, lp: 3200, lpTo: 450, wet: 0.3 });
    voice(a, o, f * 3, t, { vol: 0.006 * v, atk: 0.001, dec: 0.12, wet: 0.2 });
  },
  kanun: (a, o, m, t, _l, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.055 * v, atk: 0.002, dec: 1.2, lp: 5200, lpTo: 1200, wet: 0.45 });
    voice(a, o, f * 2, t, { vol: 0.012 * v, atk: 0.002, dec: 0.4, wet: 0.4 });
  },
  marimba: (a, o, m, t, _l, v) => {
    const f = hz(m);
    voice(a, o, f, t, { vol: 0.075 * v, atk: 0.003, dec: 0.42, wet: 0.25 });
    voice(a, o, f * 4, t, { vol: 0.014 * v, atk: 0.002, dec: 0.08, wet: 0.2 });
  },
  vibes: (a, o, m, t, _l, v) => {
    const f = hz(m + 12);
    voice(a, o, f, t, { vol: 0.03 * v, atk: 0.004, dec: 2, wet: 0.55 });
    voice(a, o, f + 4.5, t, { vol: 0.024 * v, atk: 0.004, dec: 2, wet: 0.55 });
  },
  pad: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { type: "sawtooth", vol: 0.011 * v, atk: Math.min(1.2, len * 0.4), hold: len * 0.45, dec: 1.4, det: 8, lp: 900, lpTo: 600, wet: 0.65, vib: 0.002, vibHz: 4.6 });
  },
  sub: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { vol: 0.1 * v, atk: 0.03, hold: len * 0.5, dec: len * 0.5 + 0.3, lp: 300, wet: 0.06 });
  },
  upright: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.12 * v, atk: 0.008, dec: Math.min(0.75, len * 1.6), lp: 650, lpTo: 220, wet: 0.1 });
    voice(a, o, f * 2, t, { vol: 0.018 * v, atk: 0.004, dec: 0.1, wet: 0.08 });
  },
};

const LEADS: Record<LeadInst, Play> = {
  flute: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { vol: 0.042 * v, atk: 0.07, hold: len * 0.5, dec: len * 0.5 + 0.3, lp: 3200, wet: 0.5, vib: 0.005, vibHz: 5.2 });
    swish(a, o, t, 0.14, 2400, 0.01 * v, "bandpass", 1.2, 0.3);
  },
  clarinet: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { type: "square", vol: 0.02 * v, atk: 0.04, hold: len * 0.55, dec: len * 0.4 + 0.2, lp: 1700, wet: 0.4, vib: 0.004, vibHz: 5 });
  },
  violin: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { type: "sawtooth", vol: 0.02 * v, atk: 0.06, hold: len * 0.55, dec: len * 0.4 + 0.25, lp: 2900, lpTo: 2200, wet: 0.45, vib: 0.006, vibHz: 5.6, det: 4 });
  },
  trumpet: (a, o, m, t, len, v) => {
    // a cup mute: bright attack, then closed in
    voice(a, o, hz(m), t, { type: "sawtooth", vol: 0.022 * v, atk: 0.03, hold: len * 0.45, dec: len * 0.4 + 0.2, lp: 1900, lpTo: 900, wet: 0.45, vib: 0.004, vibHz: 5 });
  },
  whistle: (a, o, m, t, len, v) => {
    voice(a, o, hz(m + 12), t, { vol: 0.026 * v, atk: 0.04, hold: len * 0.4, dec: len * 0.35 + 0.2, wet: 0.45, vib: 0.008, vibHz: 5.8 });
  },
  ney: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { vol: 0.038 * v, atk: 0.12, hold: len * 0.5, dec: len * 0.6 + 0.4, lp: 2200, wet: 0.6, vib: 0.007, vibHz: 4.4, det: 3 });
    swish(a, o, t, len * 0.8, 1500, 0.012 * v, "bandpass", 1.4, 0.45);
  },
  mandolin: (a, o, m, t, len, v) => {
    // tremolo: the same note picked fast for as long as it lasts
    const step = 0.075;
    const n = Math.max(1, Math.round(len / step));
    for (let k = 0; k < n; k++) INST.mandolin(a, o, m - 12, t + k * step, step, (k === 0 ? 1.15 : 0.7) * v);
  },
  accordion: (a, o, m, t, len, v) => INST.accordion(a, o, m, t, len * 0.95, 1.35 * v),
};

/* ---------------- a little deterministic randomness ---------------- */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function voicing(spec: TableSpec, b: number) {
  const [off, q] = spec.prog[b % spec.prog.length];
  let root = spec.key + off;
  while (root < 43) root += 12;
  while (root > 54) root -= 12;
  const notes = SHAPE[q].map((i) => root + i).map((n) => (n < 55 ? n + 12 : n)).sort((x, y) => x - y);
  return { root, notes, fifth: root + (SHAPE[q].includes(6) ? 6 : 7) };
}

/** The lead's notes for one bar: steps of an eighth, phrases of four bars, every fourth bar ending home. */
function melody(spec: TableSpec, b: number, steps: number) {
  const phrase = Math.floor(b / 4) % 2;
  const r = rng(spec.seed * 977 + (b % 4) * 131 + phrase * 17);
  const scale = spec.scale ?? [0, 2, 4, 7, 9];
  const n = scale.length;
  const base = spec.key + 24 + (spec.key + 24 < 64 ? 12 : 0) - 12;
  const busy = spec.busy ?? 0.55;
  const out: (number | null)[] = [];
  let deg = Math.floor(r() * n);
  for (let k = 0; k < steps; k++) {
    const strong = spec.meter === 6 ? k % 3 === 0 : k % 2 === 0;
    if (r() > busy * (strong ? 1.25 : 0.7)) {
      out.push(null);
      continue;
    }
    deg = Math.max(0, Math.min(n * 2 - 1, deg + Math.round((r() - 0.5) * 3.2)));
    out.push(base + scale[deg % n] + 12 * Math.floor(deg / n));
  }
  if (b % 4 === 3) {
    out[steps - (spec.meter === 6 ? 3 : 2)] = base + 12;
    out[steps - 1] = null;
  }
  return out;
}

/* ---------------- grooves (light: the room never gets busy) ---------------- */
const kick = (a: AudioContext, o: AudioNode, t: number, v = 1) => voice(a, o, 56, t, { vol: 0.09 * v, atk: 0.004, dec: 0.24, lp: 190, wet: 0.04 });
const tick = (a: AudioContext, o: AudioNode, t: number, v = 1) => swish(a, o, t, 0.04, 8500, 0.009 * v, "highpass", 0.7, 0.15);
const snap = (a: AudioContext, o: AudioNode, t: number, v = 1) => swish(a, o, t, 0.12, 2400, 0.03 * v, "bandpass", 0.8, 0.25);

function groove(a: AudioContext, o: AudioNode, spec: TableSpec, t: number, beat: number, bar: number) {
  const m = spec.meter;
  const sw = spec.swing ? beat / 6 : 0;
  const at = (k: number) => t + k * beat + (spec.swing && k % 1 === 0.5 ? sw : 0);
  switch (spec.groove) {
    case "brush":
      for (let k = 0; k < m; k++) swish(a, o, at(k), beat * 0.9, 3800, k % 2 ? 0.018 : 0.011, "bandpass", 0.5, 0.25);
      kick(a, o, at(0), 0.8);
      break;
    case "swing":
      // the ride's ding, ding-a ding and the hat closing on 2 and 4
      for (let k = 0; k < m; k++) {
        swish(a, o, at(k), 0.3, 6800, 0.012, "bandpass", 2, 0.3);
        if (k % 2) {
          swish(a, o, at(k + 0.5), 0.12, 6800, 0.008, "bandpass", 2, 0.3);
          tick(a, o, at(k), 1.4);
        }
      }
      kick(a, o, at(0), 0.55);
      break;
    case "waltz":
      kick(a, o, at(0), 0.8);
      swish(a, o, at(1), 0.2, 3200, 0.018, "bandpass", 0.7, 0.25);
      swish(a, o, at(2), 0.2, 3200, 0.014, "bandpass", 0.7, 0.25);
      break;
    case "tarantella":
      // tambourine on every eighth, the jingles leaning on 1 and 4
      for (let k = 0; k < 6; k++) swish(a, o, at(k), 0.07, 7200, k % 3 === 0 ? 0.03 : 0.013, "highpass", 0.8, 0.2);
      kick(a, o, at(0), 0.7);
      kick(a, o, at(3), 0.5);
      break;
    case "milonga":
      // 3-3-2
      for (const k of [0, 1.5, 3]) kick(a, o, at(k), k ? 0.6 : 0.85);
      for (const k of [1, 3]) snap(a, o, at(k), 0.5);
      break;
    case "darbuka": {
      // düm . tek-ka düm . tek .
      const doum = (x: number, v: number) => voice(a, o, 64, at(x), { vol: 0.11 * v, atk: 0.003, dec: 0.3, lp: 260, wet: 0.08 });
      const tek = (x: number, v: number) => swish(a, o, at(x), 0.05, 3600, 0.04 * v, "bandpass", 3, 0.2);
      doum(0, 1);
      tek(1, 1);
      tek(1.5, 0.55);
      doum(2, 0.8);
      tek(3, 1);
      if (bar % 2) tek(3.5, 0.6);
      break;
    }
    case "shuffle":
      for (let k = 0; k < m; k++) {
        tick(a, o, at(k), 1.2);
        tick(a, o, at(k + 0.5), 0.8);
      }
      kick(a, o, at(0), 0.7);
      if (m === 4) kick(a, o, at(2), 0.5);
      snap(a, o, at(1), 0.5);
      if (m === 4) snap(a, o, at(3), 0.5);
      break;
    case "bossa": {
      const clave = bar % 2 ? [1, 2] : [0, 1.5, 3];
      for (const k of clave) swish(a, o, at(k), 0.05, 1900, 0.03, "bandpass", 5, 0.3);
      for (let k = 0; k < m * 2; k++) tick(a, o, at(k / 2), k % 2 ? 1.1 : 0.7);
      kick(a, o, at(0), 0.7);
      break;
    }
    case "folk":
      // a frame drum, low on the one, taps between
      voice(a, o, 50, at(0), { vol: 0.12, atk: 0.004, dec: 0.35, lp: 170, wet: 0.05 });
      for (let k = 1; k < m; k++) swish(a, o, at(k), 0.06, 1200, 0.02, "bandpass", 1.5, 0.15);
      break;
    case "polka":
      kick(a, o, at(0), 0.9);
      kick(a, o, at(2), 0.7);
      snap(a, o, at(1), 0.5);
      snap(a, o, at(3), 0.5);
      break;
    case "pop":
      kick(a, o, at(0), 0.9);
      kick(a, o, at(2.5), 0.55);
      snap(a, o, at(1), 0.65);
      snap(a, o, at(3), 0.65);
      for (let k = 0; k < m * 2; k++) tick(a, o, at(k / 2), k % 2 ? 1 : 0.6);
      break;
    case "shaker":
      for (let k = 0; k < m * 2; k++) swish(a, o, at(k / 2), 0.08, 6500, k % 2 ? 0.011 : 0.007, "highpass", 0.6, 0.2);
      break;
  }
}

/* ---------------- comping ---------------- */
function comp(a: AudioContext, o: AudioNode, spec: TableSpec, notes: number[], t: number, beat: number, bar: number) {
  const P = INST[spec.comp];
  const m = spec.meter;
  const sw = spec.swing ? beat / 6 : 0;
  const at = (k: number) => t + k * beat + (spec.swing && k % 1 === 0.5 ? sw : 0);
  const chord = (k: number, len: number, v: number, top = notes.length) => notes.slice(0, top).forEach((n, i) => P(a, o, n, at(k) + i * 0.01, len, v));
  switch (spec.pat) {
    case "block":
      chord(0, beat * m * 0.7, 0.9);
      if (bar % 2) chord(m - 0.5, beat * 1.4, 0.5);
      break;
    case "arp": {
      const up = [...notes, ...notes.map((n) => n + 12)];
      const steps = m === 6 ? 6 : m * 2;
      for (let k = 0; k < steps; k++) {
        const idx = bar % 2 ? steps - 1 - k : k;
        P(a, o, up[idx % up.length], at(m === 6 ? k : k / 2), beat, k === 0 ? 1 : 0.7);
      }
      break;
    }
    case "strum": {
      // down on the beats, a lighter up-strum on the "ands"
      const steps = m === 6 ? [0, 2, 3, 5] : Array.from({ length: m * 2 }, (_, k) => k / 2);
      steps.forEach((k, i) => {
        const down = m === 6 ? k % 3 === 0 : k % 1 === 0;
        const vs = down ? 0.75 : 0.4;
        const order = down ? notes : [...notes].reverse();
        order.forEach((n, j) => P(a, o, n, at(k) + j * 0.014, beat, vs * (i === 0 ? 1.2 : 1)));
      });
      break;
    }
    case "waltz":
      chord(1, beat * 0.8, 0.6);
      chord(2, beat * 0.8, 0.5);
      break;
    case "stride":
      chord(1, beat * 0.7, 0.6);
      chord(3, beat * 0.7, 0.55);
      break;
    case "offbeat":
      for (let k = 0; k < m; k++) chord(k + 0.5, beat * 0.4, 0.5, 3);
      break;
    case "trem": {
      // the chord's top two notes picked fast, swelling over the bar
      const len = beat * m;
      const step = 0.08;
      const top = notes.slice(-2);
      for (let k = 0; k * step < len - 0.02; k++) top.forEach((n) => P(a, o, n - 12, t + k * step, step, 0.35 + 0.25 * Math.sin((k * step * Math.PI) / len)));
      break;
    }
    case "milonga":
      for (const k of [0, 1.5, 3]) chord(k, beat * 0.9, k ? 0.55 : 0.8);
      break;
    case "sparse": {
      const r = rng(bar * 31 + spec.seed);
      for (let k = 0; k < m * 2; k++) if (k === 0 || r() < 0.3) P(a, o, notes[Math.floor(r() * notes.length)], at(k / 2), beat, k === 0 ? 0.9 : 0.55);
      break;
    }
  }
}

function bass(a: AudioContext, o: AudioNode, spec: TableSpec, root: number, fifth: number, nextRoot: number, t: number, beat: number) {
  const B = INST.upright;
  const m = spec.meter;
  const at = (k: number) => t + k * beat;
  const r = root - 12;
  switch (spec.bass) {
    case "sub":
      INST.sub(a, o, r, t, beat * m, 1);
      break;
    case "walk": {
      // root, a step, the fifth, then a note leading into the next chord
      const line = m === 3 ? [r, r + 2, fifth - 12] : [r, r + (spec.scale?.includes(3) ? 3 : 4), fifth - 12, nextRoot - 12 + (nextRoot > root ? -1 : 1)];
      line.forEach((n, k) => B(a, o, n, at(k), beat, k ? 0.75 : 0.95));
      break;
    }
    case "pluck":
      B(a, o, r, at(0), beat * 2, 1);
      if (m === 4) B(a, o, fifth - 12, at(2), beat * 2, 0.75);
      if (m === 6) B(a, o, fifth - 12, at(3), beat * 3, 0.75);
      break;
    case "oompah":
      B(a, o, r, at(0), beat, 1);
      if (m === 4) B(a, o, fifth - 24 < r - 7 ? fifth - 12 : fifth - 24, at(2), beat, 0.8);
      if (m === 6) B(a, o, fifth - 12, at(3), beat, 0.8);
      break;
    case "habanera":
      B(a, o, r, at(0), beat * 1.4, 1);
      B(a, o, fifth - 12, at(1.5), beat, 0.7);
      B(a, o, r + 12, at(2), beat, 0.6);
      B(a, o, fifth - 12, at(3), beat, 0.7);
      break;
  }
}

/** A card game's own track. */
export function tableTrack(spec: TableSpec): MusicTrack {
  return {
    gain: spec.gain,
    play(a, t, out, bar, intensity) {
      const beat = 60 / spec.bpm;
      const len = beat * spec.meter;
      if (intensity >= 0.99) return len;
      const { root, notes, fifth } = voicing(spec, bar);
      const next = voicing(spec, bar + 1).root;
      const intro = bar < 2;
      comp(a, out, spec, notes, t, beat, bar);
      if (spec.pad) notes.slice(0, 3).forEach((n) => INST.pad(a, out, n, t, len, 1));
      bass(a, out, spec, root, fifth, next, t, beat);
      if (!intro) groove(a, out, spec, t, beat, bar);
      if (!intro && bar % 8 >= 2) {
        const L = LEADS[spec.lead];
        const steps = spec.meter === 6 ? 6 : spec.meter * 2;
        const step = spec.meter === 6 ? beat : beat / 2;
        const tune = melody(spec, bar, steps);
        tune.forEach((m, k) => {
          if (m === null) return;
          // a note lasts until the next one (held through rests, up to a beat and a half)
          let hold = 1;
          while (k + hold < steps && tune[k + hold] === null && hold < 3) hold++;
          const swing = spec.swing && k % 2 ? beat / 6 : 0;
          L(a, out, m, t + k * step + swing, step * hold * 0.92, 1);
        });
      }
      return len;
    },
  };
}
