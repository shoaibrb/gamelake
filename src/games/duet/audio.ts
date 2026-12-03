/**
 * Duet Rhythm's band: plays a song's events (songs.ts) with small Web Audio instruments, scheduled a little ahead
 * on the audio clock, so the notes on screen and the sound share one timeline (`songTime`). The song is the game,
 * so it plays with the game's own volume switch, not the site's music switch. The bass, chords and pad play by themselves;
 * the melody and the drums are the players': each note they hit plays its own sound and the rest of their part up to
 * their next note (`Note.own`), a missed note leaves a hole. Online, the partner's part plays by itself on your device
 * (their hits arrive too late to trigger it) and dips when their misses come in.
 *
 * Each style has its own band: a music box and oom-pah-pah piano for the waltz, steel pan and offbeat skank for the island
 * song, flute and nylon comping for the bossa, accordion for the polka, a pulse lead with arpeggios for chiptune, and so on.
 * Leads are FM bells or detuned, filtered oscillators with vibrato; chords comp in the style's own rhythm; drums are a
 * synthesized kit with toms and a crash for the fills. The mix: bass in the middle, keys and pad spread wide, hats a little
 * right, an echo on the lead for the synth styles, one room reverb, and a level per style so every song plays as loud.
 */
import { channel } from "../shared/channel";
import { audioCtx } from "../shared/sfx";
import { noiseBuffer } from "../shared/synth";
import { songEvents, type Ev, type Note, type SongSpec, type Style } from "./songs";

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

type LeadKind = "bell" | "pan" | "piano" | "vibes" | "saw" | "pulse" | "reed" | "flute" | "accordion";
type LeadVoice = { kind: LeadKind; vol: number; vib?: number; echo?: number };
const LEAD: Record<Style, LeadVoice> = {
  waltz: { kind: "bell", vol: 0.32 },
  disco: { kind: "saw", vol: 0.16, vib: 10, echo: 0.12 },
  synth: { kind: "saw", vol: 0.15, vib: 14, echo: 0.22 },
  island: { kind: "pan", vol: 0.34 },
  lofi: { kind: "vibes", vol: 0.3, echo: 0.14 },
  swing: { kind: "reed", vol: 0.22, vib: 16 },
  chip: { kind: "pulse", vol: 0.12, vib: 18, echo: 0.16 },
  bossa: { kind: "flute", vol: 0.26, vib: 14 },
  polka: { kind: "accordion", vol: 0.13 },
  funk: { kind: "saw", vol: 0.15, vib: 8 },
  ballad: { kind: "piano", vol: 0.34, echo: 0.1 },
  pop: { kind: "saw", vol: 0.15, vib: 10, echo: 0.2 },
  rock: { kind: "saw", vol: 0.16, vib: 16, echo: 0.1 },
  reggae: { kind: "reed", vol: 0.2, vib: 10, echo: 0.18 },
  tango: { kind: "accordion", vol: 0.13 },
  jingle: { kind: "bell", vol: 0.3 },
};
/** How each style comps its chords: the instrument and the beats (within a bar) it strikes. */
type Comp = { kind: "ep" | "brass" | "pluck" | "accordion" | "arp" | "keys"; hits: (beats: number) => number[]; len: number; vol: number };
const COMP: Record<Style, Comp> = {
  waltz: { kind: "keys", hits: () => [1, 2], len: 0.45, vol: 0.07 },
  disco: { kind: "brass", hits: (n) => Array.from({ length: n }, (_, k) => k + 0.5), len: 0.3, vol: 0.05 },
  synth: { kind: "pluck", hits: () => [0, 0.75, 1.5, 2.5, 3, 3.5], len: 0.35, vol: 0.05 },
  island: { kind: "keys", hits: (n) => Array.from({ length: n }, (_, k) => k + 0.5), len: 0.22, vol: 0.07 },
  lofi: { kind: "ep", hits: () => [0, 2.5], len: 1.8, vol: 0.08 },
  swing: { kind: "ep", hits: () => [1, 3], len: 0.5, vol: 0.07 },
  chip: { kind: "arp", hits: () => [0], len: 0.12, vol: 0.035 },
  bossa: { kind: "ep", hits: () => [0, 1.5, 3], len: 0.6, vol: 0.07 },
  polka: { kind: "accordion", hits: (n) => Array.from({ length: n }, (_, k) => k + 0.5), len: 0.28, vol: 0.035 },
  funk: { kind: "brass", hits: () => [0.5, 1.75, 2.5, 3.75], len: 0.18, vol: 0.05 },
  ballad: { kind: "arp", hits: () => [0], len: 0.9, vol: 0.06 },
  pop: { kind: "pluck", hits: () => [0, 0.75, 1.5, 2, 2.75, 3.5], len: 0.3, vol: 0.05 },
  rock: { kind: "brass", hits: () => [0, 0.5, 1.5, 2, 2.5, 3.5], len: 0.35, vol: 0.045 },
  reggae: { kind: "keys", hits: (n) => Array.from({ length: n }, (_, k) => k + 0.5), len: 0.16, vol: 0.075 },
  tango: { kind: "keys", hits: () => [0, 1, 2, 3], len: 0.22, vol: 0.07 },
  jingle: { kind: "keys", hits: (n) => Array.from({ length: n }, (_, k) => k + 0.5), len: 0.25, vol: 0.065 },
};
/** Each style's output level, measured so every song plays about as loud (checked with a full-song loudness render). */
const LEVEL: Record<Style, number> = { rock: 0.35, reggae: 0.36, tango: 0.45, jingle: 0.44, waltz: 0.35, disco: 0.41, synth: 0.49, island: 0.47, lofi: 0.43, swing: 0.43, chip: 0.47, bossa: 0.38, polka: 0.38, funk: 0.39, ballad: 0.44, pop: 0.47 };

export type Band = {
  ctx: AudioContext;
  /** Audio-clock time when beat 0 sounds. */
  t0: number;
  stop: () => void;
  /** A player missed: a soft dud on their own part, or a dip when that part plays by itself. */
  miss: (p: 0 | 1) => void;
  /** A note was hit: its events play (on the beat when the hit was early, at once when it was late). */
  hit: (id: number) => void;
  /** Duet mode until this song time (seconds): the melody gets its harmony, and a crash says so. */
  duet: (until: number) => void;
  setVolume: (v: number) => void;
};

/** Seconds since the song's beat 0 (negative during the count-in), corrected for output latency. */
export const songTime = (b: Band) => b.ctx.currentTime - b.t0 - ((b.ctx as AudioContext & { outputLatency?: number }).outputLatency ?? b.ctx.baseLatency ?? 0);

/** Starts a song so that beat 0 sounds `lead` seconds from now (a count-in plays before it). */
export function playSong(sp: SongSpec, lead = 2.4, volume = 1, startAt?: number, given?: AudioContext, live?: { notes: Note[]; auto: [boolean, boolean] }): Band | null {
  const ctx = given ?? audioCtx();
  if (!ctx) return null;
  const { ev } = songEvents(sp);
  const spb = 60 / sp.bpm;
  const lvl = LEVEL[sp.style];
  const master = ctx.createGain();
  master.gain.value = volume * 0.4 * lvl;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 8;
  comp.ratio.value = 3;
  comp.attack.value = 0.01;
  comp.release.value = 0.2;
  master.connect(comp).connect(ctx.destination);
  const pan = (v: number, to: AudioNode) => {
    if (!ctx.createStereoPanner) return to;
    const p = ctx.createStereoPanner();
    p.pan.value = v;
    p.connect(to);
    return p;
  };
  // buses: lead and drums are the players' (they dip on misses online), keys/pad/bass are the band
  const parts = { lead: ctx.createGain(), drums: ctx.createGain(), band: ctx.createGain() };
  parts.lead.connect(master);
  parts.drums.connect(master);
  parts.band.connect(master);
  // keys and pad go through a low cut so the bass stays clean
  const keysHp = ctx.createBiquadFilter();
  keysHp.type = "highpass";
  keysHp.frequency.value = 200;
  keysHp.connect(parts.band);
  const keysL = pan(-0.35, keysHp);
  const keysR = pan(0.35, keysHp);
  const hatBus = pan(0.25, parts.drums);
  const tomBus = [pan(0.3, parts.drums), pan(0, parts.drums), pan(-0.3, parts.drums)];
  // one room
  const verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 1.6);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = channel(ir, c);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      lp += ((Math.random() * 2 - 1) - lp) * (0.5 - (0.4 * i) / len); // darker as it fades
      d[i] = lp * Math.pow(1 - i / len, 2.6);
    }
  }
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = sp.style === "ballad" || sp.style === "lofi" || sp.style === "waltz" ? 0.32 : 0.2;
  verb.connect(wet).connect(master);
  const send = (from: AudioNode, amt: number) => {
    const g = ctx.createGain();
    g.gain.value = amt;
    from.connect(g).connect(verb);
  };
  send(parts.lead, 0.9);
  send(keysHp, 0.8);
  send(parts.drums, 0.25);
  // an echo on the lead (dotted eighth), for the styles that want one
  const voice = LEAD[sp.style];
  if (voice.echo) {
    const dl = ctx.createDelay(2);
    dl.delayTime.value = spb * 0.75;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 2600;
    const eg = ctx.createGain();
    eg.gain.value = voice.echo * 2;
    parts.lead.connect(dl);
    dl.connect(tone).connect(fb).connect(dl);
    tone.connect(pan(0.4, eg)).connect(master);
    eg.connect(master);
  }
  // lofi: a quiet crackle under the whole song
  const nodes: AudioScheduledSourceNode[] = [];
  const t0 = startAt ?? ctx.currentTime + lead;

  const env = (g: GainNode, t: number, peak: number, a: number, hold: number, r: number) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.setTargetAtTime(0.0001, t + Math.max(a, hold), r / 4);
  };
  const osc = (type: OscillatorType, f: number, t: number, end: number, to: AudioNode, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    if (detune) o.detune.value = detune;
    o.connect(to);
    o.start(t);
    o.stop(end);
    nodes.push(o);
    return o;
  };
  let pulse: PeriodicWave | null = null;
  const pulseWave = () => {
    if (pulse) return pulse;
    const n = 32;
    const re = new Float32Array(n);
    const im = new Float32Array(n);
    for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * 0.25); // a 25% pulse
    pulse = ctx.createPeriodicWave(re, im);
    return pulse;
  };
  const vibrato = (o: OscillatorNode, t: number, end: number, cents: number) => {
    const l = ctx.createOscillator();
    l.frequency.value = 5.4;
    const lg = ctx.createGain();
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(cents, t + 0.25);
    l.connect(lg).connect(o.detune);
    l.start(t);
    l.stop(end);
    nodes.push(l);
  };
  /** FM: a sine carrier with a sine modulator whose depth falls away: bells, pans, pianos, electric pianos. */
  const fm = (to: AudioNode, t: number, f: number, ratio: number, index: number, idxDecay: number, peak: number, decay: number, dur: number) => {
    const end = t + dur + decay + 0.1;
    const g = ctx.createGain();
    g.connect(to);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    g.gain.setTargetAtTime(peak * 0.35, t + 0.01, decay / 3);
    g.gain.setTargetAtTime(0.0001, t + dur, 0.08);
    const c = osc("sine", f, t, end, g);
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(f * index, t);
    mg.gain.setTargetAtTime(f * index * 0.08, t, idxDecay);
    const m = osc("sine", f * ratio, t, end, mg);
    void m;
    mg.connect(c.frequency);
    return c;
  };
  const leadNote = (t: number, f: number, dur: number, vol: number) => {
    const out = parts.lead;
    const end = t + dur + 0.6;
    switch (voice.kind) {
      case "bell":
        fm(out, t, f, 3.5, 2.2, 0.12, vol, 0.9, dur + 0.4);
        return;
      case "pan":
        fm(out, t, f, 2, 1.4, 0.06, vol, 0.5, dur);
        fm(out, t, f * 2, 1, 0.3, 0.05, vol * 0.2, 0.25, dur);
        return;
      case "piano": {
        fm(out, t, f, 1, 1.6, 0.2, vol, 1.4, dur + 0.3);
        fm(out, t, f * 2, 1, 0.5, 0.1, vol * 0.18, 0.6, dur);
        return;
      }
      case "vibes": {
        const trem = ctx.createGain();
        trem.connect(out);
        const lfo = osc("sine", 4.5, t, end, ctx.createGain());
        const lg = ctx.createGain();
        lg.gain.value = 0.25;
        lfo.disconnect();
        lfo.connect(lg).connect(trem.gain);
        fm(trem, t, f, 4, 0.8, 0.05, vol, 1.2, dur + 0.3);
        return;
      }
      default: {
        // oscillator leads through a filter with its own envelope
        const g = ctx.createGain();
        const fl = ctx.createBiquadFilter();
        fl.type = "lowpass";
        fl.Q.value = voice.kind === "saw" ? 2 : 0.7;
        fl.connect(g).connect(out);
        const bright = voice.kind === "pulse" ? 9000 : voice.kind === "reed" ? 2400 : voice.kind === "flute" ? 3200 : voice.kind === "accordion" ? 2800 : 4200;
        fl.frequency.setValueAtTime(bright, t);
        if (voice.kind === "saw") fl.frequency.setTargetAtTime(bright * 0.35, t + 0.02, 0.12);
        const atk = voice.kind === "flute" ? 0.05 : voice.kind === "reed" ? 0.03 : 0.006;
        env(g, t, vol, atk, dur, voice.kind === "pulse" ? 0.1 : 0.25);
        if (voice.kind === "saw") {
          for (const d of [-9, 9]) {
            const o = osc("sawtooth", f, t, end, fl, d);
            if (voice.vib) vibrato(o, t + 0.15, end, voice.vib);
          }
        } else if (voice.kind === "pulse") {
          const o = ctx.createOscillator();
          o.setPeriodicWave(pulseWave());
          o.frequency.value = f;
          o.connect(fl);
          o.start(t);
          o.stop(end);
          nodes.push(o);
          if (voice.vib) vibrato(o, t + 0.12, end, voice.vib);
        } else if (voice.kind === "reed") {
          const o = osc("square", f, t, end, fl);
          osc("sine", f * 2, t, end, fl).detune.value = 3;
          if (voice.vib) vibrato(o, t + 0.1, end, voice.vib);
        } else if (voice.kind === "flute") {
          const o = osc("sine", f, t, end, fl);
          const h = ctx.createGain();
          h.gain.value = 0.18;
          h.connect(fl);
          osc("triangle", f * 2, t, end, h);
          if (voice.vib) vibrato(o, t + 0.18, end, voice.vib);
          // breath
          const s = ctx.createBufferSource();
          s.buffer = noiseBuffer(ctx);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = f * 2;
          bp.Q.value = 3;
          const bg = ctx.createGain();
          s.connect(bp).connect(bg).connect(out);
          env(bg, t, vol * 0.18, 0.02, 0.05, 0.1);
          s.start(t, Math.random());
          s.stop(t + 0.3);
          nodes.push(s);
        } else if (voice.kind === "accordion") {
          // the bellows' wobble on a gain of its own, after the envelope
          const trem = ctx.createGain();
          fl.disconnect();
          fl.connect(trem).connect(g);
          const tr = osc("sine", 6, t, end, ctx.createGain());
          tr.disconnect();
          const tg = ctx.createGain();
          tg.gain.value = 0.22;
          tr.connect(tg).connect(trem.gain);
          for (const d of [-7, 7]) osc("sawtooth", f, t, end, fl, d);
          osc("square", f / 2, t, end, fl);
        }
      }
    }
  };
  /** One chord strike in the style's comping instrument. One filter and envelope for the whole strike: a filter moving
   *  on every note of every chord is what makes Web Audio heavy on phones. */
  let side = 0;
  const keys = (t: number, notes: number[], dur: number, vol: number, kind: Comp["kind"]) => {
    const to = side++ % 2 ? keysR : keysL;
    if (kind === "ep" || kind === "keys") {
      // FM keys: two notes share a modulator depth curve each; keep it to the top three notes
      notes.slice(0, 4).forEach((m, i) => (kind === "ep" ? fm(to, t + i * 0.008, mtof(m + 12), 1, 0.9, 0.15, vol, 1.1, dur) : fm(to, t + i * 0.008, mtof(m + 12), 1, 1.3, 0.12, vol, 0.5, dur)));
      return;
    }
    const g = ctx.createGain();
    const fl = ctx.createBiquadFilter();
    fl.type = "lowpass";
    fl.connect(g).connect(to);
    const end = t + dur + 0.3;
    if (kind === "brass") {
      fl.frequency.setValueAtTime(700, t);
      fl.frequency.linearRampToValueAtTime(3000, t + 0.04);
      fl.frequency.setTargetAtTime(1100, t + 0.05, 0.08);
      for (const m of notes) osc("sawtooth", mtof(m + 12), t, end, fl, m % 2 ? -6 : 6);
      env(g, t, vol, 0.015, dur, 0.12);
    } else if (kind === "pluck") {
      fl.frequency.setValueAtTime(5000, t);
      fl.frequency.setTargetAtTime(500, t, 0.06);
      for (const m of notes) osc("sawtooth", mtof(m + 12), t, end, fl, m % 2 ? -8 : 8);
      env(g, t, vol, 0.003, 0.01, Math.max(0.15, dur));
    } else {
      fl.frequency.value = 2200;
      for (const m of notes) for (const d of [-8, 8]) osc("sawtooth", mtof(m + 12), t, end, fl, d);
      env(g, t, vol, 0.02, dur, 0.08);
    }
  };
  const noise = (to: AudioNode, t: number, f: number, type: BiquadFilterType, decay: number, vol: number, q = 0.8) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffer(ctx);
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.value = f;
    fl.Q.value = q;
    const g = ctx.createGain();
    s.connect(fl).connect(g).connect(to);
    env(g, t, vol, 0.001, 0.003, decay);
    s.start(t, Math.random());
    s.stop(t + decay * 1.5 + 0.1);
    nodes.push(s);
    return fl;
  };
  const drum = (t: number, f0: number, f1: number, fall: number, decay: number, vol: number, to: AudioNode = parts.drums) => {
    const g = ctx.createGain();
    g.connect(to);
    const o = osc("sine", f0, t, t + decay * 1.6 + 0.05, g);
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + fall);
    env(g, t, vol, 0.002, 0.004, decay);
  };
  const soft = sp.style === "lofi" || sp.style === "ballad" || sp.style === "bossa" || sp.style === "reggae";
  let duetUntil = -1;
  const play = (e: Ev, at?: number) => {
    const t = at ?? t0 + e.b * spb;
    const v = e.v ?? 1;
    switch (e.k) {
      case "lead":
        leadNote(t, mtof(e.m), e.d * spb, voice.vol * v);
        // Duet mode: the band sings the harmony too
        if (e.h && t - t0 < duetUntil) leadNote(t, mtof(e.h), e.d * spb, voice.vol * v * 0.55);
        return;
      case "bass": {
        const f = mtof(e.m);
        const dur = e.d * spb;
        const g = ctx.createGain();
        const fl = ctx.createBiquadFilter();
        fl.type = "lowpass";
        fl.connect(g).connect(parts.band);
        const end = t + dur + 0.3;
        const bright = sp.style === "funk" ? 2600 : sp.style === "disco" || sp.style === "synth" || sp.style === "pop" || sp.style === "rock" ? 1500 : 900;
        fl.frequency.setValueAtTime(bright, t);
        fl.frequency.setTargetAtTime(soft ? 300 : 420, t, 0.07);
        fl.Q.value = sp.style === "funk" ? 4 : 1;
        if (sp.style === "chip") osc("triangle", f, t, end, fl);
        else if (soft || sp.style === "waltz" || sp.style === "polka") {
          osc("triangle", f, t, end, fl);
          osc("sine", f, t, end, fl);
        } else {
          osc("sawtooth", f, t, end, fl);
          osc("sine", f, t, end, fl); // body
        }
        env(g, t, 0.36 * v, 0.004, dur * 0.85, 0.1);
        return;
      }
      case "chord": {
        const c = COMP[sp.style];
        const notes = e.ch ?? [];
        if (e.d > sp.beats) {
          // the last chord: let it ring
          keys(t, notes, e.d * spb, c.vol * 1.2, c.kind === "arp" || c.kind === "pluck" || c.kind === "brass" ? "ep" : c.kind);
          return;
        }
        if (c.kind === "arp") {
          // broken chords: up and down in eighths (chiptune in sixteenths)
          const step = sp.style === "chip" ? 0.25 : 0.5;
          const up = [...notes, ...notes.slice(1, -1).reverse()];
          for (let k = 0; k * step < sp.beats - 0.01; k++) keys(t + k * step * spb, [up[k % up.length] + (sp.style === "chip" ? 12 : 0)], (sp.style === "chip" ? c.len : step * 1.6) * spb, c.vol * v, sp.style === "chip" ? "pluck" : "ep");
          return;
        }
        for (const h of c.hits(sp.beats)) if (h < sp.beats) keys(t + h * spb, notes, c.len * spb, c.vol * v, c.kind);
        return;
      }
      case "pad": {
        // a wide, slow pad: low notes left, high notes right, one still filter each side
        const dur = e.d * spb;
        const end = t + dur + 1.2;
        const sides = [keysL, keysR].map((to) => {
          const g = ctx.createGain();
          const fl = ctx.createBiquadFilter();
          fl.type = "lowpass";
          fl.frequency.value = sp.style === "chip" ? 2000 : 1100;
          fl.connect(g).connect(to);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.024 * v, t + Math.min(0.5, dur * 0.3));
          g.gain.setValueAtTime(0.024 * v, t + dur);
          g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.8);
          return fl;
        });
        const type: OscillatorType = sp.style === "chip" ? "triangle" : "sawtooth";
        (e.ch ?? []).forEach((m, i) => osc(type, mtof(m), t, end, sides[i % 2], i % 2 ? 9 : -9));
        return;
      }
      case "riser": {
        // a noise swell up into the next downbeat
        const dur = e.d * spb;
        const s = ctx.createBufferSource();
        s.buffer = noiseBuffer(ctx);
        s.loop = true;
        const fl = ctx.createBiquadFilter();
        fl.type = "bandpass";
        fl.Q.value = 2;
        fl.frequency.setValueAtTime(400, t);
        fl.frequency.exponentialRampToValueAtTime(7000, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.09 * v, t + dur);
        g.gain.setTargetAtTime(0.0001, t + dur, 0.03);
        s.connect(fl).connect(g).connect(pan(0, parts.band));
        s.start(t);
        s.stop(t + dur + 0.2);
        nodes.push(s);
        return;
      }
      case "kick": {
        drum(t, soft ? 120 : 160, 44, 0.11, soft ? 0.28 : 0.38, 0.85 * v);
        noise(parts.drums, t, 3500, "highpass", 0.012, 0.18 * v); // the beater's click
        return;
      }
      case "snare": {
        drum(t, 230, 170, 0.05, 0.12, 0.32 * v);
        const n = noise(parts.drums, t, soft ? 1400 : 1800, "highpass", soft ? 0.14 : 0.2, (soft ? 0.32 : 0.48) * v);
        if (soft) n.type = "bandpass";
        return;
      }
      case "clap":
        for (const d of [0, 0.011, 0.022]) noise(parts.drums, t + d, 1300, "bandpass", 0.03, 0.4 * v, 1.2);
        noise(parts.drums, t + 0.03, 1300, "bandpass", 0.18, 0.3 * v, 1.2);
        return;
      case "hat": {
        if (sp.style === "jingle") {
          // sleigh bells: two bright rattles a hair apart
          noise(hatBus, t, 8200, "bandpass", 0.16, 0.26 * v, 1.6);
          noise(hatBus, t + 0.018, 5600, "bandpass", 0.12, 0.14 * v, 2);
          return;
        }
        noise(hatBus, t, sp.style === "chip" ? 9000 : 7800, "highpass", sp.style === "chip" ? 0.03 : 0.05, 0.22 * v);
        return;
      }
      case "tom": {
        const [a, b] = [[220, 150], [165, 110], [120, 78]][e.m] ?? [165, 110];
        drum(t, a, b, 0.18, 0.32, 0.6 * v, tomBus[e.m] ?? parts.drums);
        noise(tomBus[e.m] ?? parts.drums, t, 900, "lowpass", 0.05, 0.1 * v);
        return;
      }
      case "crash": {
        noise(pan(-0.2, parts.drums), t, 5200, "highpass", soft ? 1 : 1.6, (soft ? 0.12 : 0.18) * v);
        noise(pan(0.2, parts.drums), t, 9000, "bandpass", 0.9, 0.08 * v, 1.5);
        return;
      }
    }
  };
  if (sp.style === "lofi") {
    // vinyl: a few soft clicks a second, the whole song long
    const songLen = (ev[ev.length - 1]?.b ?? 0) * spb + 4;
    const sr = ctx.sampleRate;
    const buf = ctx.createBuffer(1, Math.floor(sr * 2), sr);
    const d = channel(buf, 0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.004 + (Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 0.5 : 0);
    const s = ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4000;
    const g = ctx.createGain();
    g.gain.value = 0.25;
    s.connect(lp).connect(g).connect(master);
    s.start(Math.max(ctx.currentTime, t0 - 1));
    s.stop(t0 + songLen);
    nodes.push(s);
  }
  // count-in: four soft clicks before beat 0 (three in a waltz)
  for (let k = sp.beats; k >= 1; k--) {
    const t = t0 - k * spb;
    if (t < ctx.currentTime) continue;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = k === sp.beats ? 1500 : 1100;
    o.connect(g).connect(master);
    env(g, t, 0.18, 0.002, 0.01, 0.06);
    o.start(t);
    o.stop(t + 0.12);
  }
  // which events wait for a player's hit: every player event owned by a note of a part that doesn't play by itself
  const held = new Set<number>();
  if (live) for (const n of live.notes) if (!live.auto[n.p]) for (const k of n.own) held.add(k);
  /** Released by hits, waiting for their time to come into the scheduling window. */
  const queue: number[] = [];
  // schedule ~0.6 s ahead in small batches
  let i = 0;
  const pump = () => {
    const horizon = given && given.constructor.name.startsWith("Offline") ? Infinity : ctx.currentTime + 0.6;
    while (i < ev.length && t0 + ev[i].b * spb < horizon) {
      if (!held.has(i)) play(ev[i]);
      i++;
    }
    while (queue.length && t0 + ev[queue[0]].b * spb < horizon) play(ev[queue.shift()!]);
    // forget nodes that have finished
    if (nodes.length > 600) nodes.splice(0, nodes.length - 300);
  };
  pump();
  const timer = setInterval(pump, 120);
  let stopped = false;
  return {
    ctx,
    t0,
    stop: () => {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
      const t = ctx.currentTime;
      master.gain.setTargetAtTime(0.0001, t, 0.08);
      setTimeout(() => {
        for (const n of nodes)
          try {
            n.stop();
          } catch {
            /* already stopped */
          }
        master.disconnect();
      }, 400);
    },
    hit: (id) => {
      const n = live?.notes[id];
      if (!n || live!.auto[n.p] || stopped) return;
      const now = ctx.currentTime;
      const horizon = now + 0.6;
      if (n.tone) play(n.tone, Math.max(now + 0.005, t0 + n.tone.b * spb));
      n.own.forEach((k, j) => {
        const at = t0 + ev[k].b * spb;
        if (at < now) {
          // a late hit: the note's own sound plays at once; the rest of the bit that already went by stays out
          if ((j === 0 && !n.tone) || now - at < 0.03) play(ev[k], now + 0.005);
        } else if (at < horizon) play(ev[k]);
        else queue.push(k);
      });
      queue.sort((a, b) => a - b);
    },
    miss: (p) => {
      if (live && !live.auto[p]) {
        // their own part already has a hole; a soft dud says so
        const t = ctx.currentTime + 0.005;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const fl = ctx.createBiquadFilter();
        fl.type = "lowpass";
        fl.frequency.value = 500;
        o.type = p === 0 ? "sawtooth" : "triangle";
        o.frequency.setValueAtTime(p === 0 ? 150 : 90, t);
        o.frequency.exponentialRampToValueAtTime(p === 0 ? 110 : 60, t + 0.12);
        o.connect(fl).connect(g).connect(master);
        env(g, t, 0.07, 0.004, 0.01, 0.12);
        o.start(t);
        o.stop(t + 0.25);
        return;
      }
      const g = p === 0 ? parts.lead.gain : parts.drums.gain;
      const t = ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0.25, t + 0.03);
      g.linearRampToValueAtTime(1, t + 0.45);
    },
    duet: (until) => {
      if (until <= duetUntil) return;
      const fresh = duetUntil < songTime({ ctx, t0 } as Band);
      duetUntil = until;
      if (fresh) play({ b: 0, k: "crash", m: 0, d: 2, v: 1 }, ctx.currentTime + 0.01);
    },
    setVolume: (v) => master.gain.setTargetAtTime(v * 0.4 * lvl, ctx.currentTime, 0.05),
  };
}
