/**
 * Duet Rhythm's band: plays a song's events (songs.ts) with small Web Audio instruments, scheduled a little ahead
 * on the audio clock, so the notes on screen and the sound share one timeline (`songTime`). The song is the game,
 * so it plays with the game's own volume switch, not the site's music switch. The bass and chords play by themselves;
 * the melody and the drums are the players': each note they hit plays its own sound and the rest of their part up to
 * their next note (`Note.own`), a missed note leaves a hole. Online, the partner's part plays by itself on your device
 * (their hits arrive too late to trigger it) and dips when their misses come in.
 */
import { audioCtx } from "../shared/sfx";
import { noiseBuffer } from "../shared/synth";
import { songEvents, type Ev, type Note, type SongSpec, type Style } from "./songs";

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

type Voice = { type: OscillatorType; lp: number; a: number; r: number; vol: number; det?: number; bell?: boolean };
const LEAD: Record<Style, Voice> = {
  waltz: { type: "triangle", lp: 5000, a: 0.004, r: 0.5, vol: 0.2, bell: true },
  disco: { type: "square", lp: 2600, a: 0.005, r: 0.18, vol: 0.09 },
  synth: { type: "sawtooth", lp: 2200, a: 0.01, r: 0.3, vol: 0.09, det: 7 },
  island: { type: "sine", lp: 6000, a: 0.002, r: 0.35, vol: 0.22, bell: true },
  lofi: { type: "sine", lp: 3000, a: 0.01, r: 0.6, vol: 0.2, bell: true },
  swing: { type: "triangle", lp: 3200, a: 0.006, r: 0.3, vol: 0.2 },
  chip: { type: "square", lp: 8000, a: 0.001, r: 0.1, vol: 0.08 },
  bossa: { type: "sine", lp: 4000, a: 0.03, r: 0.3, vol: 0.22 },
  polka: { type: "square", lp: 1800, a: 0.01, r: 0.15, vol: 0.1, det: 5 },
  funk: { type: "sawtooth", lp: 1600, a: 0.004, r: 0.15, vol: 0.1 },
  ballad: { type: "triangle", lp: 3000, a: 0.02, r: 0.9, vol: 0.2, bell: true },
  pop: { type: "sawtooth", lp: 3000, a: 0.006, r: 0.22, vol: 0.08, det: 9 },
};

export type Band = {
  ctx: AudioContext;
  /** Audio-clock time when beat 0 sounds. */
  t0: number;
  stop: () => void;
  /** A player missed: a soft dud on their own part, or a dip when that part plays by itself. */
  miss: (p: 0 | 1) => void;
  /** A note was hit: its events play (on the beat when the hit was early, at once when it was late). */
  hit: (id: number) => void;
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
  const master = ctx.createGain();
  master.gain.value = volume * 0.5;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 3;
  master.connect(comp).connect(ctx.destination);
  const parts = { lead: ctx.createGain(), drums: ctx.createGain(), band: ctx.createGain() };
  parts.lead.connect(master);
  parts.drums.connect(master);
  parts.band.connect(master);
  parts.band.gain.value = 0.8;
  // a soft room so it sounds like a little stage
  const verb = ctx.createConvolver();
  const len = ctx.sampleRate * 1.6;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.18;
  verb.connect(wet).connect(master);
  parts.lead.connect(verb);
  parts.band.connect(verb);

  const t0 = startAt ?? ctx.currentTime + lead;
  const voice = LEAD[sp.style];
  const nodes: AudioScheduledSourceNode[] = [];
  const env = (g: GainNode, t: number, peak: number, a: number, dur: number, r: number) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.setTargetAtTime(0.0001, t + Math.max(a, dur), r / 4);
  };
  const tone = (out: AudioNode, t: number, f: number, dur: number, v: Voice, vol: number) => {
    const g = ctx.createGain();
    const fl = ctx.createBiquadFilter();
    fl.type = "lowpass";
    fl.frequency.value = v.lp;
    const o = ctx.createOscillator();
    o.type = v.type;
    o.frequency.value = f;
    o.connect(fl);
    if (v.det) {
      const o2 = ctx.createOscillator();
      o2.type = v.type;
      o2.frequency.value = f;
      o2.detune.value = v.det;
      o2.connect(fl);
      o2.start(t);
      o2.stop(t + dur + v.r + 0.1);
      nodes.push(o2);
    }
    if (v.bell) {
      const o3 = ctx.createOscillator();
      o3.type = "sine";
      o3.frequency.value = f * 2;
      const g3 = ctx.createGain();
      g3.gain.value = 0.3;
      o3.connect(g3).connect(fl);
      o3.start(t);
      o3.stop(t + dur + v.r + 0.1);
      nodes.push(o3);
    }
    fl.connect(g).connect(out);
    env(g, t, vol, v.a, v.bell ? 0.02 : dur, v.r);
    o.start(t);
    o.stop(t + dur + v.r + 0.1);
    nodes.push(o);
  };
  const noise = (t: number, f: number, type: BiquadFilterType, dur: number, vol: number) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffer(ctx);
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.value = f;
    const g = ctx.createGain();
    s.connect(fl).connect(g).connect(parts.drums);
    env(g, t, vol, 0.002, 0.005, dur);
    s.start(t, Math.random());
    s.stop(t + dur + 0.1);
    nodes.push(s);
  };
  const play = (e: Ev, at?: number) => {
    const t = at ?? t0 + e.b * spb;
    const v = e.v ?? 1;
    if (e.k === "lead") tone(parts.lead, t, mtof(e.m), e.d * spb, voice, voice.vol * v);
    else if (e.k === "bass") tone(parts.band, t, mtof(e.m), e.d * spb, { type: sp.style === "funk" ? "sawtooth" : "triangle", lp: sp.style === "funk" ? 900 : 600, a: 0.005, r: 0.12, vol: 0.32 }, 0.32 * v);
    else if (e.k === "chord") {
      const stab = sp.style === "disco" || sp.style === "funk" || sp.style === "island" || sp.style === "polka" || sp.style === "chip";
      const cv: Voice = sp.style === "chip" ? { type: "square", lp: 3000, a: 0.002, r: 0.08, vol: 0.03 } : { type: stab ? "triangle" : "sine", lp: 1800, a: stab ? 0.004 : 0.25, r: stab ? 0.12 : 0.8, vol: 0.06 };
      const hits = stab ? Array.from({ length: sp.beats }, (_, k) => k + 0.5) : [0];
      for (const h of hits) for (const m of e.ch ?? []) tone(parts.band, t + h * spb, mtof(m + 12), stab ? spb * 0.3 : e.d * spb, cv, cv.vol * v);
    } else if (e.k === "kick") {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.setValueAtTime(140, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      o.connect(g).connect(parts.drums);
      env(g, t, 0.75 * v, 0.002, 0.01, 0.28);
      o.start(t);
      o.stop(t + 0.4);
      nodes.push(o);
    } else if (e.k === "snare") {
      noise(t, 1900, "bandpass", 0.16, 0.5 * v);
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.setValueAtTime(210, t);
      o.frequency.exponentialRampToValueAtTime(120, t + 0.08);
      o.connect(g).connect(parts.drums);
      env(g, t, 0.25 * v, 0.002, 0.01, 0.1);
      o.start(t);
      o.stop(t + 0.2);
      nodes.push(o);
    } else if (e.k === "clap") {
      for (const d of [0, 0.012, 0.024]) noise(t + d, 1400, "bandpass", 0.12, 0.35 * v);
    } else if (e.k === "hat") noise(t, 8000, "highpass", 0.05, 0.16 * v);
  };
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
    setVolume: (v) => master.gain.setTargetAtTime(v * 0.5, ctx.currentTime, 0.05),
  };
}
