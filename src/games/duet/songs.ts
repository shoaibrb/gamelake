/**
 * Duet Rhythm's songs: twelve original tunes, written here as numbers and played by the synth in audio.ts. Each
 * song is generated from its spec (style, tempo, key, chords, seed), so the music and the notes to hit come from
 * the very same events: player 1 (pink, keytar) plays the melody, player 2 (blue, drums) plays the beat, and
 * on the first beat of every chorus bar a duet note asks both to hit together.
 * Deterministic: the same song is the same for everyone (online both devices build it themselves).
 */

export type Style = "waltz" | "disco" | "synth" | "swing" | "lofi" | "pop" | "island" | "chip" | "bossa" | "funk" | "polka" | "ballad";
export type SongSpec = {
  id: string;
  style: Style;
  bpm: number;
  /** MIDI note of the key's root (lead octave). */
  root: number;
  minor: boolean;
  /** Chord roots as scale degrees (0–6), one per bar, looped. */
  prog: number[];
  /** Beats per bar. */
  beats: 3 | 4;
  seed: number;
  /** Emoji and colour for the song card. */
  art: string;
  col: string;
};

export const SONGS: SongSpec[] = [
  { id: "waltz", style: "waltz", bpm: 138, root: 65, minor: false, prog: [0, 3, 4, 0, 5, 1, 4, 0], beats: 3, seed: 11, art: "🏮", col: "#ff8a5c" },
  { id: "disco", style: "disco", bpm: 118, root: 69, minor: true, prog: [0, 5, 2, 6], beats: 4, seed: 23, art: "🪩", col: "#b48cff" },
  { id: "synth", style: "synth", bpm: 104, root: 62, minor: true, prog: [0, 5, 3, 4], beats: 4, seed: 37, art: "🌅", col: "#ff6fa3" },
  { id: "island", style: "island", bpm: 100, root: 67, minor: false, prog: [0, 3, 4, 0], beats: 4, seed: 41, art: "🏝️", col: "#3fd0b8" },
  { id: "lofi", style: "lofi", bpm: 82, root: 63, minor: false, prog: [1, 4, 0, 5], beats: 4, seed: 53, art: "🌧️", col: "#4fb0ff" },
  { id: "swing", style: "swing", bpm: 124, root: 70, minor: false, prog: [0, 5, 1, 4], beats: 4, seed: 61, art: "🎻", col: "#ffd36b" },
  { id: "chip", style: "chip", bpm: 140, root: 64, minor: true, prog: [0, 5, 3, 4], beats: 4, seed: 73, art: "👾", col: "#7cff9b" },
  { id: "bossa", style: "bossa", bpm: 112, root: 69, minor: false, prog: [1, 4, 0, 0], beats: 4, seed: 89, art: "🌙", col: "#9fb8ff" },
  { id: "polka", style: "polka", bpm: 126, root: 67, minor: false, prog: [0, 4, 4, 0, 0, 3, 4, 0], beats: 4, seed: 97, art: "🧺", col: "#ff9f6b" },
  { id: "funk", style: "funk", bpm: 108, root: 64, minor: true, prog: [0, 0, 3, 3], beats: 4, seed: 101, art: "🐚", col: "#ff7ad9" },
  { id: "ballad", style: "ballad", bpm: 76, root: 60, minor: false, prog: [0, 4, 5, 3], beats: 4, seed: 113, art: "✨", col: "#c9b8ff" },
  { id: "pop", style: "pop", bpm: 128, root: 60, minor: false, prog: [0, 4, 5, 3], beats: 4, seed: 127, art: "🎆", col: "#ff5f9a" },
];

export type Kind = "lead" | "bass" | "chord" | "kick" | "snare" | "hat" | "clap";
/** One sound in the song: when (in beats), what, pitch (MIDI), length (beats), and for chords the notes. */
export type Ev = { b: number; k: Kind; m: number; d: number; ch?: number[]; v?: number };
export type Section = { name: "intro" | "verse" | "chorus" | "bridge" | "outro"; bars: number };

/** The song's form; slow songs (under 96 BPM) skip the second verse and chorus so no song runs past ~2 minutes. */
export const formOf = (sp: SongSpec): Section[] => (sp.bpm < 96 ? SHORT : FORM);
const SHORT: Section[] = [
  { name: "intro", bars: 2 },
  { name: "verse", bars: 8 },
  { name: "chorus", bars: 8 },
  { name: "bridge", bars: 4 },
  { name: "chorus", bars: 8 },
  { name: "outro", bars: 2 },
];
export const FORM: Section[] = [
  { name: "intro", bars: 4 },
  { name: "verse", bars: 8 },
  { name: "chorus", bars: 8 },
  { name: "verse", bars: 8 },
  { name: "chorus", bars: 8 },
  { name: "bridge", bars: 4 },
  { name: "chorus", bars: 8 },
  { name: "outro", bars: 2 },
];

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

/** A scale degree (any integer, octaves wrap) → MIDI. */
const deg = (sp: SongSpec, d: number) => {
  const sc = sp.minor ? MINOR : MAJOR;
  const o = Math.floor(d / 7);
  return sp.root + sc[((d % 7) + 7) % 7] + 12 * o;
};

/** Drum steps per bar for each style (16ths in 4/4, 8ths×2 = 12 in 3/4): K kick, S snare, H hat, C clap, . rest. */
const DRUMS: Record<Style, { k: string; s: string; h: string }> = {
  waltz: { k: "x...........", s: "....x...x...", h: "..x...x...x." },
  disco: { k: "x...x...x...x...", s: "....x.......x...", h: "..x...x...x...x." },
  synth: { k: "x.......x.x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.x." },
  island: { k: "x.....x...x.....", s: "....x.......x...", h: "..x...x...x...x." },
  lofi: { k: "x.........x.....", s: "....x.......x...", h: "x...x...x...x.x." },
  swing: { k: "x.......x.......", s: "....x.......x...", h: "x..xx..xx..xx..x" },
  chip: { k: "x...x...x...x...", s: "....x.......x...", h: "x.x.x.x.x.x.x.x." },
  bossa: { k: "x..x....x..x....", s: "..x..x....x..x..", h: "x.x.x.x.x.x.x.x." },
  polka: { k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x." },
  funk: { k: "x.....x.x.......", s: "....x..x....x...", h: "x.xxx.x.x.xxx.x." },
  ballad: { k: "x.........x.....", s: "........x.......", h: "x...x...x...x..." },
  pop: { k: "x.......x.x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.x." },
};

/** Melody rhythms (in steps of the bar's grid; 1 = a 16th in 4/4, an 8th-of-a-triplet in 3/4), per style. */
const RHYTHMS: Record<Style, number[][]> = {
  waltz: [[0, 4, 8], [0, 6, 8, 10], [0, 4, 6, 8], [0, 8]],
  disco: [[0, 2, 4, 6, 10, 12], [0, 4, 6, 8, 12], [2, 4, 8, 10, 12, 14], [0, 3, 6, 8, 12]],
  synth: [[0, 4, 8, 10, 12], [0, 6, 8, 12], [0, 2, 4, 8, 12, 14], [0, 8, 10]],
  island: [[0, 3, 6, 8, 12], [2, 4, 8, 11, 12], [0, 3, 6, 10], [0, 4, 6, 8, 12, 14]],
  lofi: [[0, 6, 8], [2, 4, 10, 12], [0, 8, 10], [4, 6, 8, 12]],
  swing: [[0, 3, 4, 8, 11, 12], [0, 4, 8, 12], [0, 3, 8, 11], [2, 4, 7, 8, 12]],
  chip: [[0, 2, 4, 6, 8, 10, 12, 14], [0, 4, 6, 8, 12, 14], [0, 2, 4, 8, 10, 12], [0, 3, 6, 8, 11, 14]],
  bossa: [[0, 3, 6, 10, 12], [2, 6, 8, 12], [0, 3, 6, 8, 14], [0, 6, 10]],
  polka: [[0, 2, 4, 8, 10, 12], [0, 4, 8, 12], [0, 2, 4, 6, 8, 12], [0, 4, 6, 8]],
  funk: [[0, 3, 6, 10, 12, 14], [2, 6, 8, 11, 14], [0, 3, 4, 7, 10, 12], [0, 6, 8, 14]],
  ballad: [[0, 8, 12], [0, 6, 8], [4, 8, 12], [0, 12]],
  pop: [[0, 4, 6, 8, 12], [0, 2, 4, 8, 10, 12], [0, 6, 8, 12, 14], [2, 4, 8, 12]],
};

/** Every sound of a song, sorted by time. */
export function songEvents(sp: SongSpec): { ev: Ev[]; bars: number; sections: { name: Section["name"]; bar: number; bars: number }[] } {
  const r = rng(sp.seed);
  const steps = sp.beats === 3 ? 12 : 16;
  const stepB = sp.beats / steps; // beats per step
  const swing = sp.style === "swing" || sp.style === "lofi" ? 0.33 : 0; // late off-beats
  const at = (bar: number, step: number) => bar * sp.beats + step * stepB + (swing && step % 4 === 2 ? stepB * swing * 2 : 0);
  const ev: Ev[] = [];
  const sections: { name: Section["name"]; bar: number; bars: number }[] = [];
  // two motifs per section type, each two bars: rhythm picks and a contour
  const motif = (hi: number) => {
    const rh = [RHYTHMS[sp.style][Math.floor(r() * 4)], RHYTHMS[sp.style][Math.floor(r() * 4)]];
    let d = hi + Math.floor(r() * 3) - 1;
    const notes: number[][] = rh.map((bar) =>
      bar.map(() => {
        d += [-2, -1, -1, 0, 1, 1, 2, 3][Math.floor(r() * 8)];
        d = Math.max(hi - 4, Math.min(hi + 5, d));
        return d;
      }),
    );
    return { rh, notes };
  };
  const verseM = [motif(2), motif(3)];
  const chorusM = [motif(5), motif(6)];
  const bridgeM = [motif(4)];
  let bar = 0;
  for (const sec of formOf(sp)) {
    sections.push({ name: sec.name, bar, bars: sec.bars });
    for (let i = 0; i < sec.bars; i++, bar++) {
      const chord = sp.prog[bar % sp.prog.length];
      const triad = [chord, chord + 2, chord + 4];
      const vol = sec.name === "chorus" ? 1 : sec.name === "intro" || sec.name === "outro" ? 0.7 : 0.85;
      // chords (pad or stabs) and bass
      ev.push({ b: bar * sp.beats, k: "chord", m: deg(sp, chord - 7), d: sp.beats, ch: triad.map((t) => deg(sp, t - 7)), v: vol });
      const bassSteps = sp.style === "disco" || sp.style === "polka" ? [0, 4, 8, 12] : sp.style === "waltz" ? [0] : sp.style === "funk" ? [0, 3, 6, 10, 12] : sp.style === "bossa" ? [0, 6, 8, 14] : [0, 8, 10];
      bassSteps.forEach((st, j) => {
        const oct = (sp.style === "disco" && j % 2) || (sp.style === "polka" && j % 2) ? 12 : 0;
        const fifth = sp.style === "bossa" && j % 2 ? 4 : sp.style === "polka" && j % 2 ? 4 : 0;
        ev.push({ b: at(bar, st), k: "bass", m: deg(sp, chord + fifth - 14) + oct, d: stepB * 3, v: vol });
      });
      // drums (none in the first intro bar: a calm start)
      if (!(sec.name === "intro" && i === 0)) {
        const dr = DRUMS[sp.style];
        for (let st = 0; st < steps; st++) {
          if (dr.k[st] === "x") ev.push({ b: at(bar, st), k: "kick", m: 0, d: 0.25, v: vol });
          if (dr.s[st] === "x") ev.push({ b: at(bar, st), k: sec.name === "chorus" && st % 8 === 4 && sp.style === "pop" ? "clap" : "snare", m: 0, d: 0.25, v: vol });
          if (dr.h[st] === "x" && sec.name !== "outro") ev.push({ b: at(bar, st), k: "hat", m: 0, d: 0.1, v: vol * (st % 4 === 0 ? 1 : 0.7) });
        }
      }
      // melody (not in the intro or outro)
      if (sec.name === "verse" || sec.name === "chorus" || sec.name === "bridge") {
        const set = sec.name === "verse" ? verseM : sec.name === "chorus" ? chorusM : bridgeM;
        const m = set[Math.floor(i / 4) % set.length];
        const half = i % 2;
        // the 4th bar of each phrase ends on the chord's root, held
        const last = i % 4 === 3;
        m.rh[half].forEach((st, j) => {
          if (last && j > 1) return;
          let d = m.notes[half][j];
          if (st === 0) d = triad.reduce((best, t) => (Math.abs(t + 7 * Math.round((d - t) / 7) - d) < Math.abs(best - d) ? t + 7 * Math.round((d - t) / 7) : best), d); // land on a chord tone
          const next = last && j === 1 ? sp.beats - st * stepB : (m.rh[half][j + 1] ?? steps) * stepB - st * stepB;
          ev.push({ b: at(bar, st), k: "lead", m: deg(sp, d), d: Math.max(stepB, next * 0.9), v: vol });
        });
      }
    }
  }
  ev.sort((a, b) => a.b - b.b);
  return { ev, bars: bar, sections };
}

/* ---------------------------------------------------------------- the notes to hit */

export type Diff = "easy" | "medium" | "hard";
/** `own`: the song events (indexes into `songEvents(sp).ev`) this note plays when it is hit: its own sound and the rest of
 *  the player's part up to their next note. A missed note's events stay silent, so the tune is only whole when you play it.
 *  `tone`: a sound of its own for a note that falls where its part has none (some duet notes), so no hit is ever silent. */
export type Note = { id: number; p: 0 | 1; lane: 0 | 1 | 2; t: number; duet: boolean; own: number[]; tone?: Ev };

const KITS = new Set<Kind>(["kick", "snare", "clap", "hat"]);
/** Whose part an event belongs to: 0 melody, 1 drums, null for the backing band (bass, chords). */
export const partOf = (e: Ev): 0 | 1 | null => (e.k === "lead" ? 0 : KITS.has(e.k) ? 1 : null);

/** Notes for both players: player 0 the melody, player 1 the drums; duet notes on chorus downbeats for both. */
export function chartOf(sp: SongSpec, diff: Diff): { notes: Note[]; length: number } {
  const { ev, bars, sections } = songEvents(sp);
  const spb = 60 / sp.bpm;
  const gap = diff === "easy" ? 1 : diff === "medium" ? 0.5 : 0.25; // smallest gap in beats
  const grid = diff === "easy" ? 1 : diff === "medium" ? 0.5 : 0.25; // notes only on this grid
  const notes: Note[] = [];
  const chorusBar = new Set<number>();
  for (const s of sections) if (s.name === "chorus") for (let i = 0; i < s.bars; i++) chorusBar.add(s.bar + i);
  const lastAt: [number, number] = [-9, -9];
  const onGrid = (b: number) => Math.abs(b / grid - Math.round(b / grid)) < 0.02;
  // melody lanes by pitch thirds of this song's own melody (low, middle, high)
  const pitches = ev.filter((e) => e.k === "lead").map((e) => e.m).sort((a, b) => a - b);
  const cut1 = pitches[Math.floor(pitches.length / 3)];
  const cut2 = pitches[Math.floor((pitches.length * 2) / 3)];
  const prio: Record<Kind, number> = { lead: 0, snare: 1, clap: 1, kick: 2, hat: 3, bass: 4, chord: 5 };
  const ordered = ev.slice().sort((a, b) => a.b - b.b || prio[a.k] - prio[b.k]);
  for (const e of ordered) {
    let p: 0 | 1;
    let lane: 0 | 1 | 2;
    if (e.k === "lead") {
      p = 0;
      lane = e.m < cut1 ? 0 : e.m < cut2 || cut2 === cut1 ? 1 : 2;
    } else if (e.k === "kick" || e.k === "snare" || e.k === "clap" || e.k === "hat") {
      p = 1;
      lane = e.k === "kick" ? 0 : e.k === "hat" ? 2 : 1;
      // easy: kick and snare only; medium: hats only on the beat
      if (e.k === "hat" && (diff === "easy" || (diff === "medium" && !Number.isInteger(Math.round(e.b * 100) / 100)))) continue;
    } else continue;
    if (!onGrid(e.b)) continue;
    if (e.b - lastAt[p] < gap - 0.01) continue;
    lastAt[p] = e.b;
    notes.push({ id: 0, p, lane, t: e.b * spb, duet: false, own: [] });
  }
  // duet notes: the first beat of every chorus bar, for both (replacing whatever was there)
  for (const b of chorusBar) {
    if (diff === "easy" && b % 2) continue;
    const t = b * sp.beats * spb;
    for (const p of [0, 1] as const) {
      for (let i = notes.length - 1; i >= 0; i--) if (notes[i].p === p && Math.abs(notes[i].t - t) < gap * spb * 0.99) notes.splice(i, 1);
      notes.push({ id: 0, p, lane: 1, t, duet: true, own: [] });
    }
  }
  notes.sort((a, b) => a.t - b.t || a.p - b.p);
  notes.forEach((n, i) => (n.id = i));
  // each player event goes to that player's last note at or before it (events before their first note play by themselves)
  const mine: [Note[], Note[]] = [notes.filter((n) => n.p === 0), notes.filter((n) => n.p === 1)];
  const k: [number, number] = [-1, -1];
  ev.forEach((e, i) => {
    const p = partOf(e);
    if (p === null) return;
    const t = e.b * spb;
    const list = mine[p];
    while (k[p] + 1 < list.length && list[k[p] + 1].t <= t + 0.02) k[p]++;
    if (k[p] >= 0) list[k[p]].own.push(i);
  });
  for (const n of notes) {
    if (n.own.length && Math.abs(ev[n.own[0]].b * spb - n.t) < 0.03) continue;
    const b = n.t / spb;
    if (n.p === 1) n.tone = { b, k: "kick", m: 0, d: 0.25, v: 1 };
    else {
      // the melody note nearest in time, so it sits in the tune
      let best: Ev | null = null;
      for (const e of ev) if (e.k === "lead" && (!best || Math.abs(e.b - b) < Math.abs(best.b - b))) best = e;
      n.tone = { b, k: "lead", m: best?.m ?? 72, d: 1, v: 1 };
    }
  }
  return { notes, length: bars * sp.beats * spb };
}
