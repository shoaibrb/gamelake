/**
 * Velvet music for the couples games: slow, warm, close. One synthesized band (no files) that every couples game
 * plays in its own way: its own key, chords, tempo, metre, instruments, groove and melody, all through a long
 * soft reverb so it feels like a room at night. `romanceTrack(spec)` turns a spec into a `MusicTrack` for
 * `setMusicTrack`. `setMusicIntensity(1)` makes it rest (Love Tester's rounds have their own beat).
 *
 * Instruments: ep (electric piano), piano, harp, box (music box), nylon (fingerpicked guitar), bell (vibes),
 * pad (velvet strings), strings; leads: flute, sax, hum, whistle. Grooves: brush, heart, rim, bossa, shaker.
 */
import { channel } from "../channel";
import type { MusicTrack } from "../sfx";

export type Comp = "ep" | "piano" | "harp" | "box" | "nylon" | "bell";
export type Lead = "flute" | "sax" | "hum" | "whistle" | "bell" | "none";
export type Groove = "brush" | "heart" | "rim" | "bossa" | "shaker" | "none";
export type Quality = "maj7" | "maj9" | "m7" | "m9" | "7" | "9" | "13" | "sus" | "add9" | "6" | "m6";
export type RomanceSpec = {
  /** MIDI note of the key's root (around 40–55). */
  key: number;
  /** Chords: [semitones above the key, quality]. One per bar. */
  prog: [number, Quality][];
  bpm: number;
  /** Beats per bar: 4, or 3 for a waltz. */
  meter?: 3 | 4;
  comp: Comp;
  /** A soft sustained layer under everything. */
  pad?: boolean;
  lead: Lead;
  groove: Groove;
  /** Walking/plucked upright bass instead of a soft sub. */
  upright?: boolean;
  /** Melody seed: changes the tune, not the style. */
  seed: number;
  /** Minor-key melodies use the minor pentatonic. */
  minor?: boolean;
  gain?: number;
  /** Lights out (Escape Room's gallery): at intensity 0.5–0.98 only the pad and the low note play, a held drone. */
  drone?: boolean;
};

const SHAPE: Record<Quality, number[]> = {
  maj7: [0, 4, 7, 11],
  maj9: [0, 4, 7, 11, 14],
  m7: [0, 3, 7, 10],
  m9: [0, 3, 7, 10, 14],
  "7": [0, 4, 7, 10],
  "9": [0, 4, 10, 14],
  "13": [0, 4, 10, 14, 21],
  sus: [0, 5, 7, 10],
  add9: [0, 4, 7, 14],
  "6": [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/* ---------------- the room: a long soft reverb per output ---------------- */
const rooms = new WeakMap<AudioNode, { dry: AudioNode; wet: AudioNode }>();
function room(a: AudioContext, out: AudioNode) {
  let r = rooms.get(out);
  if (r) return r;
  const len = Math.floor(a.sampleRate * 3.2);
  const ir = a.createBuffer(2, len, a.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = channel(ir, ch);
    let seed = 1234567 + ch * 7919;
    for (let i = 0; i < len; i++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const n = (seed / 4294967296) * 2 - 1;
      // slow exponential tail, a little darker towards the end
      d[i] = n * Math.pow(1 - i / len, 2.6) * (i < a.sampleRate * 0.012 ? i / (a.sampleRate * 0.012) : 1);
    }
  }
  const conv = a.createConvolver();
  conv.buffer = ir;
  const tone = a.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 4200;
  const wetGain = a.createGain();
  wetGain.gain.value = 0.55;
  const dry = a.createGain();
  dry.gain.value = 0.8;
  conv.connect(tone).connect(wetGain).connect(out);
  dry.connect(out);
  r = { dry, wet: conv };
  rooms.set(out, r);
  return r;
}

type V = {
  type?: OscillatorType;
  vol: number;
  atk?: number;
  /** Time to fall to silence after the attack (seconds). */
  dec: number;
  /** Lowpass at the start and (optionally) the end. */
  lp?: number;
  lpTo?: number;
  /** Twin oscillator detuned by this many cents (chorus). */
  det?: number;
  /** How much goes to the room (0–1). */
  wet?: number;
  /** Vibrato depth (fraction of the pitch) and speed. */
  vib?: number;
  vibHz?: number;
  /** Hold at full level this long before decaying (pads). */
  hold?: number;
};

export function voice(a: AudioContext, out: AudioNode, f: number, t0: number, o: V) {
  const r = room(a, out);
  const atk = o.atk ?? 0.008;
  const hold = o.hold ?? 0;
  const end = t0 + atk + hold + o.dec;
  const g = a.createGain();
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.vol, t0 + atk);
  if (hold) g.gain.setValueAtTime(o.vol, t0 + atk + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, end);
  let node: AudioNode = g;
  if (o.lp) {
    const fl = a.createBiquadFilter();
    fl.type = "lowpass";
    fl.frequency.setValueAtTime(o.lp, t0);
    if (o.lpTo) fl.frequency.exponentialRampToValueAtTime(o.lpTo, end);
    fl.Q.value = 0.4;
    g.connect(fl);
    node = fl;
  }
  const dryG = a.createGain();
  dryG.gain.value = 1 - (o.wet ?? 0.4) * 0.5;
  const wetG = a.createGain();
  wetG.gain.value = o.wet ?? 0.4;
  node.connect(dryG).connect(r.dry);
  node.connect(wetG).connect(r.wet);
  const oscs: OscillatorNode[] = [];
  const mk = (cents: number) => {
    const n = a.createOscillator();
    n.type = o.type ?? "sine";
    n.frequency.setValueAtTime(f, t0);
    n.detune.value = cents;
    n.connect(g);
    oscs.push(n);
  };
  mk(0);
  if (o.det) mk(o.det);
  if (o.vib) {
    const l = a.createOscillator();
    l.frequency.value = o.vibHz ?? 5;
    const lg = a.createGain();
    lg.gain.setValueAtTime(0, t0);
    lg.gain.linearRampToValueAtTime(f * o.vib, t0 + Math.min(0.4, (end - t0) * 0.5));
    l.connect(lg);
    oscs.forEach((n) => lg.connect(n.frequency));
    l.start(t0);
    l.stop(end + 0.05);
  }
  oscs.forEach((n) => {
    n.start(t0);
    n.stop(end + 0.05);
  });
}

let nbuf: AudioBuffer | null = null;
function noiseOf(a: AudioContext) {
  if (nbuf && nbuf.sampleRate === a.sampleRate) return nbuf;
  nbuf = a.createBuffer(1, a.sampleRate, a.sampleRate);
  const d = channel(nbuf, 0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return nbuf;
}
export function swish(a: AudioContext, out: AudioNode, t0: number, dur: number, f: number, vol: number, type: BiquadFilterType = "bandpass", q = 0.7, wet = 0.2) {
  const r = room(a, out);
  const src = a.createBufferSource();
  src.buffer = noiseOf(a);
  const fl = a.createBiquadFilter();
  fl.type = type;
  fl.frequency.value = f;
  fl.Q.value = q;
  const g = a.createGain();
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + Math.min(0.02, dur * 0.3));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(fl).connect(g);
  g.connect(r.dry);
  const w = a.createGain();
  w.gain.value = wet;
  g.connect(w).connect(r.wet);
  src.start(t0, Math.random() * 0.6);
  src.stop(t0 + dur + 0.05);
}

/* ---------------- instruments ---------------- */
type Play = (a: AudioContext, out: AudioNode, m: number, t: number, len: number, vel: number) => void;
const INSTR: Record<Comp | "pad" | "strings" | "sub" | "upright", Play> = {
  ep: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { vol: 0.07 * v, dec: Math.max(0.9, len), det: 6, lp: 2400, lpTo: 900, wet: 0.45 });
    voice(a, o, f * 2, t, { vol: 0.025 * v, dec: 0.35, wet: 0.3 });
    voice(a, o, f, t, { type: "triangle", vol: 0.018 * v, dec: 0.25, lp: 3000 });
  },
  piano: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.06 * v, dec: Math.max(1.4, len * 1.2), lp: 2600, lpTo: 700, wet: 0.5 });
    voice(a, o, f * 2, t, { vol: 0.016 * v, dec: 0.6, wet: 0.4 });
  },
  harp: (a, o, m, t, _len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.06 * v, atk: 0.004, dec: 1.8, lp: 3600, lpTo: 900, wet: 0.55 });
    voice(a, o, f * 2, t, { vol: 0.014 * v, atk: 0.004, dec: 0.7, wet: 0.5 });
  },
  box: (a, o, m, t, _len, v) => {
    const f = hz(m + 12);
    voice(a, o, f, t, { vol: 0.05 * v, atk: 0.003, dec: 1.3, wet: 0.6 });
    voice(a, o, f * 4.2, t, { vol: 0.008 * v, atk: 0.002, dec: 0.18, wet: 0.5 });
  },
  nylon: (a, o, m, t, _len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.035 * v, atk: 0.004, dec: 1.3, lp: 2200, lpTo: 260, wet: 0.35 });
    voice(a, o, f, t, { type: "triangle", vol: 0.03 * v, atk: 0.004, dec: 0.9, wet: 0.3 });
  },
  bell: (a, o, m, t, _len, v) => {
    const f = hz(m + 12);
    // two sines a few hertz apart beat against each other: a soft vibraphone tremolo
    voice(a, o, f, t, { vol: 0.032 * v, atk: 0.004, dec: 2.2, wet: 0.6 });
    voice(a, o, f + 4.5, t, { vol: 0.026 * v, atk: 0.004, dec: 2.2, wet: 0.6 });
    voice(a, o, f * 4, t, { vol: 0.006 * v, atk: 0.002, dec: 0.25, wet: 0.5 });
  },
  pad: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.012 * v, atk: Math.min(1.4, len * 0.4), hold: len * 0.45, dec: 1.6, det: 9, lp: 700, lpTo: 450, wet: 0.7 });
  },
  strings: (a, o, m, t, len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "sawtooth", vol: 0.016 * v, atk: Math.min(0.9, len * 0.3), hold: len * 0.5, dec: 1.2, det: 7, lp: 1500, lpTo: 900, wet: 0.65, vib: 0.003, vibHz: 4.6 });
  },
  sub: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { vol: 0.11 * v, atk: 0.03, hold: len * 0.5, dec: len * 0.5 + 0.3, lp: 300, wet: 0.08 });
  },
  upright: (a, o, m, t, _len, v) => {
    const f = hz(m);
    voice(a, o, f, t, { type: "triangle", vol: 0.12 * v, atk: 0.01, dec: 0.75, lp: 600, lpTo: 200, wet: 0.12 });
    voice(a, o, f * 2, t, { vol: 0.02 * v, atk: 0.005, dec: 0.12, wet: 0.1 });
  },
};

const LEAD: Record<Exclude<Lead, "none">, Play> = {
  flute: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { vol: 0.045 * v, atk: 0.09, hold: len * 0.5, dec: len * 0.5 + 0.4, lp: 3000, wet: 0.6, vib: 0.006, vibHz: 5.2 });
    swish(a, o, t, 0.18, 2400, 0.012 * v, "bandpass", 1.2, 0.4);
  },
  sax: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { type: "sawtooth", vol: 0.03 * v, atk: 0.07, hold: len * 0.45, dec: len * 0.5 + 0.35, lp: 1300, lpTo: 900, wet: 0.55, vib: 0.007, vibHz: 4.8 });
    swish(a, o, t, 0.12, 1600, 0.008 * v, "bandpass", 1.5, 0.3);
  },
  hum: (a, o, m, t, len, v) => {
    voice(a, o, hz(m), t, { type: "triangle", vol: 0.04 * v, atk: 0.14, hold: len * 0.5, dec: len * 0.6 + 0.5, lp: 1100, wet: 0.7, vib: 0.005, vibHz: 4.4, det: 5 });
  },
  whistle: (a, o, m, t, len, v) => {
    voice(a, o, hz(m + 12), t, { vol: 0.028 * v, atk: 0.05, hold: len * 0.4, dec: len * 0.4 + 0.3, wet: 0.55, vib: 0.008, vibHz: 5.6 });
  },
  bell: (a, o, m, t, len, v) => INSTR.bell(a, o, m, t, len, v * 1.2),
};

/* ---------------- a little deterministic randomness for the tunes ---------------- */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Chord tones for bar b, voiced in a warm middle register (around MIDI 55–70). */
function voicing(spec: RomanceSpec, b: number) {
  const [off, q] = spec.prog[b % spec.prog.length];
  let root = spec.key + off;
  while (root < 43) root += 12;
  while (root > 54) root -= 12;
  const notes = SHAPE[q].map((i) => root + i);
  const lifted = notes.map((n) => (n < 55 ? n + 12 : n)).sort((x, y) => x - y);
  return { root, notes: lifted };
}

/** A melody note for step k of bar b: from the key's pentatonic, leaning on the chord, with rests. */
function melody(spec: RomanceSpec, b: number, steps: number) {
  // phrases of 4 bars, the second phrase of 8 answers the first
  const phrase = Math.floor(b / 4) % 2;
  const r = rng(spec.seed * 977 + (b % 4) * 131 + phrase * 17);
  const scale = spec.minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9];
  const base = spec.key + 24 + (spec.key + 24 < 64 ? 12 : 0);
  const out: (number | null)[] = [];
  let deg = Math.floor(r() * 5);
  for (let k = 0; k < steps; k++) {
    const rest = r() < (k % 2 ? 0.7 : 0.4);
    if (rest) {
      out.push(null);
      continue;
    }
    deg = Math.max(0, Math.min(9, deg + Math.round((r() - 0.5) * 3)));
    out.push(base + scale[deg % 5] + 12 * Math.floor(deg / 5) - 12);
  }
  // end every 4th bar on the root, held
  if (b % 4 === 3) {
    out[steps - 2] = base;
    out[steps - 1] = null;
  }
  return out;
}

/* ---------------- grooves ---------------- */
function groove(a: AudioContext, o: AudioNode, g: Groove, t: number, beat: number, meter: number, bar: number) {
  const at = (k: number) => t + k * beat;
  if (g === "brush") {
    for (let k = 0; k < meter; k++) swish(a, o, at(k), beat * 0.9, 3800, k % 2 ? 0.02 : 0.012, "bandpass", 0.5, 0.25);
    if (meter === 4) for (const k of [1, 3]) swish(a, o, at(k), 0.22, 2600, 0.03, "bandpass", 0.9, 0.3);
    voice(a, o, 58, at(0), { vol: 0.08, atk: 0.005, dec: 0.25, lp: 200, wet: 0.05 });
  } else if (g === "heart") {
    // lub-dub, soft and low
    for (const k of meter === 3 ? [0] : [0, 2]) {
      voice(a, o, 62, at(k), { vol: 0.13, atk: 0.006, dec: 0.22, lp: 180, wet: 0.05 });
      voice(a, o, 55, at(k) + 0.17, { vol: 0.09, atk: 0.006, dec: 0.2, lp: 160, wet: 0.05 });
    }
  } else if (g === "rim") {
    for (let k = 1; k < meter; k += 2) swish(a, o, at(k), 0.05, 2200, 0.05, "bandpass", 4, 0.35);
    voice(a, o, 60, at(0), { vol: 0.1, atk: 0.005, dec: 0.3, lp: 220, wet: 0.05 });
    if (bar % 2) voice(a, o, 60, at(2.5), { vol: 0.07, atk: 0.005, dec: 0.25, lp: 220, wet: 0.05 });
    for (let k = 0; k < meter * 2; k++) swish(a, o, at(k / 2), 0.04, 9000, 0.008, "highpass", 0.7, 0.2);
  } else if (g === "bossa") {
    // the clave-like rim pattern over steady soft shaker eighths
    const clave = meter === 3 ? [0, 1.5] : bar % 2 ? [1, 2] : [0, 1.5, 3];
    for (const k of clave) swish(a, o, at(k), 0.05, 1900, 0.035, "bandpass", 5, 0.3);
    for (let k = 0; k < meter * 2; k++) swish(a, o, at(k / 2), 0.07, 7000, k % 2 ? 0.01 : 0.006, "highpass", 0.6, 0.15);
    voice(a, o, 58, at(0), { vol: 0.08, atk: 0.005, dec: 0.25, lp: 200, wet: 0.05 });
  } else if (g === "shaker") {
    for (let k = 0; k < meter * 2; k++) swish(a, o, at(k / 2), 0.09, 6500, k % 2 ? 0.012 : 0.007, "highpass", 0.6, 0.2);
  }
}

/* ---------------- comping patterns ---------------- */
function comp(a: AudioContext, o: AudioNode, spec: RomanceSpec, notes: number[], t: number, beat: number, meter: number, bar: number) {
  const P = INSTR[spec.comp];
  const at = (k: number) => t + k * beat;
  const len = beat * meter;
  if (spec.comp === "ep" || spec.comp === "piano") {
    // chord on the one, a soft push on the "and" of the last beat every other bar
    notes.forEach((n, i) => P(a, o, n, at(0) + i * 0.012, len * 0.7, 0.9));
    if (meter === 3) notes.slice(1).forEach((n) => P(a, o, n, at(1), beat, 0.45)), notes.slice(1).forEach((n) => P(a, o, n, at(2), beat, 0.4));
    else if (bar % 2) notes.slice(1).forEach((n) => P(a, o, n, at(2.5), beat * 1.5, 0.55));
  } else if (spec.comp === "harp" || spec.comp === "box") {
    // rising arpeggio across two octaves, eighth notes
    const up = [...notes, ...notes.map((n) => n + 12)];
    const steps = meter * 2;
    for (let k = 0; k < steps; k++) {
      const idx = bar % 2 ? steps - 1 - k : k;
      P(a, o, up[idx % up.length], at(k / 2), beat, k === 0 ? 1 : 0.7);
    }
  } else if (spec.comp === "nylon") {
    // fingerpicking: thumb on the beats, fingers on the "ands"
    const [r0] = notes;
    for (let k = 0; k < meter; k++) {
      P(a, o, k % 2 ? r0 - 5 : r0 - 12, at(k), beat, 0.9);
      P(a, o, notes[1 + ((k + bar) % (notes.length - 1))], at(k + 0.5), beat, 0.6);
      if (k === 0 || k === 2) P(a, o, notes[notes.length - 1], at(k + 0.5) + 0.02, beat, 0.5);
    }
  } else if (spec.comp === "bell") {
    // sparse, syncopated
    const r = rng(bar * 31 + spec.seed);
    for (let k = 0; k < meter * 2; k++) if (k === 0 || r() < 0.35) P(a, o, notes[Math.floor(r() * notes.length)], at(k / 2), beat, k === 0 ? 0.9 : 0.6);
  }
}

/** A couples game's own track from its spec. */
export function romanceTrack(spec: RomanceSpec): MusicTrack {
  return {
    gain: spec.gain ?? 0.62,
    play(a, t, out, bar, intensity) {
      const meter = spec.meter ?? 4;
      const beat = 60 / spec.bpm;
      const len = beat * meter;
      // resting (a game with its own beat going)
      if (intensity >= 0.99) return len;
      const { root, notes } = voicing(spec, bar);
      if (spec.drone && intensity >= 0.5) {
        notes.slice(0, 2).forEach((n) => INSTR.pad(a, out, n - 12, t, len, 1.2));
        INSTR.sub(a, out, root - 12, t, len, 0.9);
        return len;
      }
      const intro = bar < 2;
      comp(a, out, spec, notes, t, beat, meter, bar);
      if (spec.pad) notes.slice(0, 3).forEach((n) => INSTR.pad(a, out, n, t, len, 1));
      if (spec.comp === "harp" || spec.comp === "box") notes.slice(0, 3).forEach((n) => INSTR.strings(a, out, n - 12, t, len, 0.7));
      // bass
      if (spec.upright) {
        INSTR.upright(a, out, root - 12, t, beat, 1);
        if (meter === 4) INSTR.upright(a, out, root - 5, t + beat * 2, beat, 0.8);
        // an approach note into the next chord
        if (!intro && meter === 4) INSTR.upright(a, out, root - 13, t + beat * 3.5, beat * 0.5, 0.6);
      } else INSTR.sub(a, out, root - 12, t, len, 1);
      if (!intro) groove(a, out, spec.groove, t, beat, meter, bar);
      if (spec.lead !== "none" && !intro && bar % 8 >= 2) {
        const L = LEAD[spec.lead];
        const steps = meter * 2;
        melody(spec, bar, steps).forEach((m, k) => m !== null && L(a, out, m, t + (k * beat) / 2, beat * 0.9, 1));
      }
      return len;
    },
  };
}
