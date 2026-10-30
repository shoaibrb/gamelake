/**
 * Tiny synthesized sound effects (no audio files to download). Every sound is built
 * from oscillators and filtered noise with Web Audio, so it stays under a few KB.
 */
let ctx: AudioContext | null = null;
let muted = false;

try {
  muted = typeof localStorage !== "undefined" && localStorage.getItem("gl-muted") === "1";
} catch {
  muted = false;
}

function ac(): AudioContext | null {
  if (muted || typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function isMuted() {
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  try {
    localStorage.setItem("gl-muted", value ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
}

function tone(freq: number, dur: number, opts: { type?: OscillatorType; vol?: number; slide?: number; delay?: number } = {}) {
  const a = ac();
  if (!a) return;
  const t = a.currentTime + (opts.delay ?? 0);
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = opts.type ?? "sine";
  osc.frequency.setValueAtTime(freq, t);
  if (opts.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * opts.slide), t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(opts.vol ?? 0.18, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur: number, opts: { from?: number; to?: number; vol?: number; delay?: number } = {}) {
  const a = ac();
  if (!a) return;
  const t = a.currentTime + (opts.delay ?? 0);
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource();
  src.buffer = buf;
  const filter = a.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(opts.from ?? 1200, t);
  filter.frequency.exponentialRampToValueAtTime(opts.to ?? 300, t + dur);
  filter.Q.value = 0.8;
  const gain = a.createGain();
  gain.gain.setValueAtTime(opts.vol ?? 0.4, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(gain).connect(a.destination);
  src.start(t);
}

export const sfx = {
  /** A single tile opening: a soft water "bloop". */
  pop(pitch = 0) {
    tone(520 + pitch * 40, 0.09, { type: "sine", vol: 0.14, slide: 1.8 });
  },
  /** A flood of tiles: a quick rising run of bloops. */
  cascade(count: number) {
    const n = Math.min(8, Math.max(2, Math.round(count / 4)));
    for (let k = 0; k < n; k++) tone(440 + k * 70, 0.08, { vol: 0.09, slide: 1.6, delay: k * 0.035 });
  },
  flag() {
    tone(300, 0.07, { type: "triangle", vol: 0.16, slide: 1.9 });
    tone(660, 0.05, { type: "triangle", vol: 0.08, delay: 0.05 });
  },
  unflag() {
    tone(500, 0.07, { type: "triangle", vol: 0.12, slide: 0.6 });
  },
  boom() {
    noise(0.9, { from: 900, to: 120, vol: 0.55 });
    tone(110, 0.6, { type: "sine", vol: 0.3, slide: 0.4 });
    noise(0.5, { from: 3000, to: 900, vol: 0.18, delay: 0.12 });
  },
  win() {
    [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, 0.22, { type: "triangle", vol: 0.14, delay: k * 0.09 }));
    noise(0.4, { from: 6000, to: 2000, vol: 0.06, delay: 0.5 });
  },
  tap() {
    tone(900, 0.03, { type: "square", vol: 0.03 });
  },
};

export function haptic(pattern: number | number[]) {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    /* not supported */
  }
}
