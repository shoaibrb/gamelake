/**
 * Small synth building blocks for a game's own sounds (Web Audio, nothing to download): a shaped
 * oscillator note and a filtered noise burst. Both go to the shared output and respect mute
 * (see sfx.ts `sfxOut`). Used by Pinball and Air Hockey.
 */
import { channel } from "./channel";
import { sfxOut } from "./sfx";


export type Osc = {
  f: number;
  dur: number;
  type?: OscillatorType;
  vol?: number;
  /** End frequency (exponential glide). */
  to?: number;
  delay?: number;
  /** Lowpass cutoff (Hz). */
  lp?: number;
  attack?: number;
};

export function osc(o: Osc, dest?: { a: AudioContext; out: AudioNode } | null) {
  const s = dest ?? sfxOut();
  if (!s) return;
  const { a, out } = s;
  const t = a.currentTime + (o.delay ?? 0);
  const n = a.createOscillator();
  n.type = o.type ?? "sine";
  n.frequency.setValueAtTime(o.f, t);
  if (o.to) n.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + o.dur);
  const g = a.createGain();
  // silent from the start: a gain node is 1 until its first event, and a source that starts on the very sample
  // of that event would let one full-level sample through (a click)
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.15, t + (o.attack ?? 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  let node: AudioNode = n;
  if (o.lp) {
    const f = a.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = o.lp;
    n.connect(f);
    node = f;
  }
  node.connect(g).connect(out);
  n.start(t);
  n.stop(t + o.dur + 0.03);
}

let noiseBuf: AudioBuffer | null = null;
export function noiseBuffer(a: AudioContext) {
  if (noiseBuf && noiseBuf.sampleRate === a.sampleRate) return noiseBuf;
  const len = a.sampleRate * 2;
  noiseBuf = a.createBuffer(1, len, a.sampleRate);
  const d = channel(noiseBuf, 0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuf;
}

export type Noise = {
  dur: number;
  /** Filter centre (Hz) at the start and the end. */
  f: number;
  to?: number;
  q?: number;
  type?: BiquadFilterType;
  vol?: number;
  delay?: number;
  attack?: number;
};

export function hiss(o: Noise, dest?: { a: AudioContext; out: AudioNode } | null) {
  const s = dest ?? sfxOut();
  if (!s) return;
  const { a, out } = s;
  const t = a.currentTime + (o.delay ?? 0);
  const src = a.createBufferSource();
  src.buffer = noiseBuffer(a);
  const f = a.createBiquadFilter();
  f.type = o.type ?? "bandpass";
  f.frequency.setValueAtTime(o.f, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  f.Q.value = o.q ?? 1;
  const g = a.createGain();
  // silent from the start: a gain node is 1 until its first event, and a source that starts on the very sample
  // of that event would let one full-level sample through (a click)
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.2, t + (o.attack ?? 0.002));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random() * 1.5);
  src.stop(t + o.dur + 0.03);
}

