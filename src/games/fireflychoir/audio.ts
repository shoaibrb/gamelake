import { sfxOut, type MusicTrack } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";
import { BEAT_S } from "./engine";

/**
 * Firefly Choir's sound. The beat IS the game, so everything here is laid on the garden's own beat (`BEAT_S`, counted from the
 * room's start): the soft tick of each beat (Sound switch), the music (Music switch, a harp and a warm pad over the same beats)
 * and the song you make: each blink on the beat plays a note of a pentatonic scale that climbs with your streak. The page tells
 * this file which garden time it is now (`setClock`), and notes are scheduled at the audio time of their beat, earlier by the
 * output's own latency so they reach the ear on the beat.
 */
let clock: (() => number) | null = null;
/** The garden time (seconds) at this moment, as the page sees it; null = no garden running (the music keeps its own time). */
export function setClock(f: (() => number) | null) {
  clock = f;
}

const lat = (a: AudioContext) => (a.outputLatency || 0) + (a.baseLatency || 0);
/** Audio time of beat `b`, or NaN with no clock. */
export function beatTime(a: AudioContext, b: number) {
  if (!clock) return NaN;
  return a.currentTime + (b * BEAT_S - clock()) - lat(a);
}

/** D major pentatonic, low to high: the choir sings up it as the streak grows. */
const SCALE = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99, 880, 987.77, 1174.66, 1318.51];

function bell(a: AudioContext, out: AudioNode, f: number, t: number, vol: number, dur = 1.1) {
  // a soft glassy bell: a sine and a quiet fifth partial above it
  for (const [m, v] of [[1, 1], [3, 0.12], [4.2, 0.05]] as const) {
    const o = a.createOscillator();
    o.type = "sine";
    o.frequency.value = f * m;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol * v, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur * (m === 1 ? 1 : 0.4));
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}

export const choirSfx = {
  /** The beat, ticked softly so you can blink on it (beat 0 of each bar a little warmer). Scheduled ahead by the page. */
  tick(b: number) {
    const s = sfxOut();
    if (!s) return;
    const t = beatTime(s.a, b);
    if (!(t > s.a.currentTime - 0.01)) return;
    const down = b % 4 === 0;
    osc({ f: down ? 1568 : 2093, to: down ? 1200 : 1800, dur: 0.05, type: "sine", vol: down ? 0.05 : 0.032, delay: Math.max(0, t - s.a.currentTime) }, s);
  },
  /** Your choir sings: a bell up the scale with the streak, brighter for a perfect blink. */
  sing(streak: number, perfect: boolean) {
    const s = sfxOut();
    if (!s) return;
    const f = SCALE[Math.min(SCALE.length - 1, Math.max(0, streak - 1))];
    bell(s.a, s.out, f, s.a.currentTime + 0.003, perfect ? 0.11 : 0.08, 1.2);
    if (perfect) bell(s.a, s.out, f * 1.5, s.a.currentTime + 0.05, 0.03, 0.8);
  },
  /** A blink off the beat: a muffled wooden knock. */
  miss() {
    osc({ f: 190, to: 120, dur: 0.12, type: "triangle", vol: 0.08, lp: 900 });
  },
  /** Wild fireflies joining: a little sparkle, more notes for more. */
  catch(n: number) {
    for (let i = 0; i < Math.min(4, n); i++) osc({ f: 2400 + i * 360, dur: 0.07, type: "sine", vol: 0.025, delay: 0.06 + i * 0.045 });
  },
  /** You took fireflies from a rival. */
  steal() {
    hiss({ f: 1800, to: 5200, dur: 0.3, type: "bandpass", vol: 0.05 });
    osc({ f: 880, to: 1320, dur: 0.25, type: "sine", vol: 0.05, delay: 0.05 });
  },
  /** Someone took some of yours. */
  lost() {
    osc({ f: 660, to: 440, dur: 0.28, type: "triangle", vol: 0.06 });
  },
  /** Your choir scattered. */
  scattered() {
    [587, 493, 392, 293].forEach((f, i) => osc({ f, dur: 0.45, type: "sine", vol: 0.06, delay: i * 0.11 }));
    hiss({ f: 1200, to: 300, dur: 0.9, type: "bandpass", vol: 0.04 });
  },
  /** You scattered a rival's choir. */
  win() {
    [587, 740, 880, 1175].forEach((f, i) => osc({ f, dur: 0.35, type: "sine", vol: 0.06, delay: i * 0.07 }));
  },
  launch() {
    [440, 587, 740].forEach((f, i) => osc({ f, dur: 0.3, type: "sine", vol: 0.05, delay: i * 0.08 }));
  },
};

/* ---------------- the music: harp and pad on the garden's beat ---------------- */

/** I – vi – IV – V in D, a bar of four beats each: chord tones low to high (Hz). */
const CHORDS = [
  [146.83, 220, 277.18, 369.99, 440],
  [123.47, 185, 220, 293.66, 369.99],
  [98, 146.83, 196, 246.94, 369.99],
  [110, 164.81, 220, 277.18, 329.63],
];
/** The harp's notes over the four beats of a bar (indexes into the chord, -1 = rest), two patterns. */
const ARP = [
  [1, 3, 2, 4],
  [2, 4, 3, -1],
];

function pad(a: AudioContext, out: AudioNode, notes: number[], t: number, len: number, vol: number) {
  for (const f of notes.slice(1, 4)) {
    for (const det of [-4, 4]) {
      const o = a.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      o.detune.value = det;
      const flt = a.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.value = 900;
      const g = a.createGain();
      g.gain.value = 0.0001;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + len * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t + len + 0.25);
      o.connect(flt).connect(g).connect(out);
      o.start(t);
      o.stop(t + len + 0.3);
    }
  }
}

function harp(a: AudioContext, out: AudioNode, f: number, t: number, vol: number) {
  const o = a.createOscillator();
  o.type = "triangle";
  o.frequency.value = f;
  const g = a.createGain();
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 1.7);
}

/** Beats the music has played already (with a clock several schedule windows can overlap a beat). */
let played = -1;
/** Free-running beat count when there's no garden clock (the start card). */
let free = 0;

export const choirMusic: MusicTrack = {
  gain: 0.75,
  play(a, t, out, _bar, intensity) {
    const len = BEAT_S * 4;
    const notes: [number, number][] = [];
    if (clock) {
      // every garden beat whose audio time falls in this window
      const now = clock();
      const b0 = Math.ceil((now + (t - a.currentTime) + lat(a)) / BEAT_S);
      for (let b = b0; ; b++) {
        const at = beatTime(a, b);
        if (!(at < t + len)) break;
        if (b <= played || at < a.currentTime) continue;
        played = b;
        notes.push([b, at]);
      }
    } else for (let i = 0; i < 4; i++) notes.push([free++, t + i * BEAT_S]);
    for (const [b, at] of notes) {
      const bar = Math.floor(b / 4);
      const ch = CHORDS[((bar % 4) + 4) % 4];
      const beat = ((b % 4) + 4) % 4;
      if (beat === 0) {
        pad(a, out, ch, at, BEAT_S * 4, 0.018);
        harp(a, out, ch[0] / 2, at, 0.06);
      }
      const k = ARP[((bar % 2) + 2) % 2][beat];
      if (k >= 0) harp(a, out, ch[k] * 2, at, 0.035 + intensity * 0.02);
      // busier when your choir is big: a high answer on the off-beat
      if (intensity > 0.5 && beat === 2) harp(a, out, ch[4] * 2, at + BEAT_S / 2, 0.022);
    }
    return len;
  },
};
