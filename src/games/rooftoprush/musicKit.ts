/**
 * Rooftop Scramble's music kit (17 Nov 2026, Shoaib picked the new tracks from five demos: Skyline Funk for City Rooftops,
 * Harbour Bounce for Harbour Docks). Synthesized, scheduled at absolute times: drums, basses, chords, leads, an FM voice
 * (electric piano, marimba, steel pan), and per output a mix bus with an echo, a small room and a sidechain "pump".
 */
import { channel } from "../shared/channel";

export type Bus = { dry: AudioNode; pump: GainNode; echo: AudioNode; room: AudioNode };
const buses = new WeakMap<BaseAudioContext, WeakMap<AudioNode, Bus>>();

function makeIR(a: BaseAudioContext, secs: number, decay: number) {
  const n = Math.floor(a.sampleRate * secs), b = a.createBuffer(2, n, a.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = channel(b, c);
    let lp = 0;
    for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.35; d[i] = lp * Math.pow(1 - i / n, decay); }
  }
  return b;
}

/** The track's mix bus on this output: everything goes through a pump (sidechain) gain; sends for echo and room. */
export function bus(a: BaseAudioContext, out: AudioNode, beat: number): Bus {
  let m = buses.get(a);
  if (!m) { m = new WeakMap(); buses.set(a, m); }
  let b = m.get(out);
  if (!b) {
    const pump = a.createGain();
    const comp = a.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
    pump.connect(comp).connect(out);
    const dry = a.createGain(); dry.connect(pump);
    // echo: dotted-eighth, dark, a little wide
    const echoIn = a.createGain();
    const dl = a.createDelay(2), dr = a.createDelay(2);
    dl.delayTime.value = beat * 0.75; dr.delayTime.value = beat * 0.5;
    const fb = a.createGain(); fb.gain.value = 0.32;
    const tone = a.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 2600;
    const pl = a.createStereoPanner(), pr = a.createStereoPanner(); pl.pan.value = -0.6; pr.pan.value = 0.6;
    echoIn.connect(dl); dl.connect(tone); tone.connect(fb).connect(dl);
    tone.connect(pl).connect(pump); tone.connect(dr); dr.connect(pr).connect(pump);
    // room
    const roomIn = a.createGain();
    const conv = a.createConvolver(); conv.buffer = makeIR(a, 1.6, 3);
    const rg = a.createGain(); rg.gain.value = 0.55;
    roomIn.connect(conv).connect(rg).connect(pump);
    b = { dry, pump, echo: echoIn, room: roomIn };
    m.set(out, b);
  }
  return b;
}

let noise: AudioBuffer | null = null;
const noiseBuf = (a: BaseAudioContext) => {
  if (noise && noise.sampleRate === a.sampleRate) return noise;
  noise = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
  const d = channel(noise, 0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
};

type Dest = { a: BaseAudioContext; b: Bus };
type Send = { echo?: number; room?: number; pan?: number };
function route(d: Dest, node: AudioNode, s: Send = {}) {
  let n = node;
  if (s.pan) { const p = d.a.createStereoPanner(); p.pan.value = s.pan; n.connect(p); n = p; }
  n.connect(d.b.dry);
  if (s.echo) { const g = d.a.createGain(); g.gain.value = s.echo; n.connect(g).connect(d.b.echo); }
  if (s.room) { const g = d.a.createGain(); g.gain.value = s.room; n.connect(g).connect(d.b.room); }
}
const env = (g: GainNode, t: number, vol: number, att: number, dur: number, rel: number) => {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + att);
  g.gain.setValueAtTime(vol, t + Math.max(att, dur - rel));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
};

/** Sidechain: the whole track ducks on each kick. */
export function pump(d: Dest, t: number, depth = 0.55, rel = 0.18) {
  const g = d.b.pump.gain;
  g.setValueAtTime(1 - depth, t);
  g.setTargetAtTime(1, t + 0.01, rel / 3);
}

// ---------- drums ----------
export function kick(d: Dest, t: number, vol = 0.9, tone = 1) {
  const o = d.a.createOscillator(), g = d.a.createGain();
  o.frequency.setValueAtTime(160 * tone, t);
  o.frequency.exponentialRampToValueAtTime(48 * tone, t + 0.09);
  env(g, t, vol, 0.002, 0.32, 0.25);
  o.connect(g); route(d, g); o.start(t); o.stop(t + 0.35);
  hit(d, t, { f: 3500, dur: 0.012, vol: vol * 0.25, type: "highpass" });
}
export function hit(d: Dest, t: number, o: { f: number; dur: number; vol: number; type?: BiquadFilterType; q?: number; to?: number } & Send) {
  const s = d.a.createBufferSource(); s.buffer = noiseBuf(d.a);
  s.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = d.a.createBiquadFilter(); f.type = o.type ?? "bandpass"; f.frequency.setValueAtTime(o.f, t); f.Q.value = o.q ?? 0.8;
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  const g = d.a.createGain(); env(g, t, o.vol, 0.002, o.dur, o.dur * 0.8);
  s.connect(f).connect(g); route(d, g, o);
  s.start(t, Math.random()); s.stop(t + o.dur + 0.02);
}
export function snare(d: Dest, t: number, vol = 0.5, room = 0.25) {
  hit(d, t, { f: 1900, dur: 0.18, vol, q: 0.7, room });
  const o = d.a.createOscillator(), g = d.a.createGain();
  o.type = "triangle"; o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(160, t + 0.08);
  env(g, t, vol * 0.5, 0.002, 0.1, 0.08); o.connect(g); route(d, g); o.start(t); o.stop(t + 0.12);
}
export function clap(d: Dest, t: number, vol = 0.45) {
  for (const k of [0, 0.011, 0.022]) hit(d, t + k, { f: 1500, dur: k === 0.022 ? 0.16 : 0.02, vol, q: 1.1, room: 0.3 });
}
export function hat(d: Dest, t: number, vol = 0.12, open = false, pan = 0.25) {
  hit(d, t, { f: open ? 8000 : 9500, dur: open ? 0.22 : 0.035, vol, type: "highpass", q: 0.7, pan });
}
export function shaker(d: Dest, t: number, vol = 0.06) { hit(d, t, { f: 7000, dur: 0.06, vol, q: 1.5, pan: -0.3 }); }
export function crash(d: Dest, t: number, vol = 0.12) { hit(d, t, { f: 6000, dur: 1.6, vol, type: "highpass", q: 0.5, room: 0.4, pan: -0.2 }); }

// ---------- tonal ----------
export type Note = {
  f: number; dur: number; vol: number; type?: OscillatorType; att?: number; rel?: number;
  /** detuned copies (cents) */ det?: number[];
  lp?: number; lpTo?: number; lpTime?: number; q?: number;
  glide?: number; vib?: number;
} & Send;
export function note(d: Dest, t: number, n: Note) {
  const g = d.a.createGain(); env(g, t, n.vol / Math.sqrt((n.det?.length ?? 1)), n.att ?? 0.004, n.dur, n.rel ?? Math.min(0.15, n.dur * 0.5));
  let head: AudioNode = g;
  let flt: BiquadFilterNode | null = null;
  if (n.lp) {
    flt = d.a.createBiquadFilter(); flt.type = "lowpass"; flt.Q.value = n.q ?? 1;
    flt.frequency.setValueAtTime(n.lp, t);
    if (n.lpTo) flt.frequency.exponentialRampToValueAtTime(n.lpTo, t + (n.lpTime ?? n.dur));
    flt.connect(g); head = flt;
  }
  for (const c of n.det ?? [0]) {
    const o = d.a.createOscillator(); o.type = n.type ?? "sawtooth";
    o.detune.value = c;
    if (n.glide) { o.frequency.setValueAtTime(n.glide, t); o.frequency.exponentialRampToValueAtTime(n.f, t + 0.06); } else o.frequency.setValueAtTime(n.f, t);
    if (n.vib) { const l = d.a.createOscillator(), lg = d.a.createGain(); l.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(n.vib, t + Math.min(0.3, n.dur)); l.connect(lg).connect(o.detune); l.start(t); l.stop(t + n.dur + 0.05); }
    o.connect(head); o.start(t); o.stop(t + n.dur + 0.05);
  }
  route(d, g, n);
}
/** FM bell / electric piano / steel pan: a sine with a sine modulating its pitch. */
export function fm(d: Dest, t: number, f: number, dur: number, vol: number, ratio = 1, index = 2, s: Send = {}, decay = 3) {
  const c = d.a.createOscillator(), m = d.a.createOscillator(), mg = d.a.createGain(), g = d.a.createGain();
  c.frequency.value = f; m.frequency.value = f * ratio;
  mg.gain.setValueAtTime(f * index, t); mg.gain.exponentialRampToValueAtTime(f * index * 0.08 + 1, t + dur * 0.7);
  m.connect(mg).connect(c.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur * (1 + 1 / decay));
  c.connect(g); route(d, g, s);
  c.start(t); m.start(t); c.stop(t + dur * 1.4 + 0.05); m.stop(t + dur * 1.4 + 0.05);
}
export const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
export type Dst = Dest;
