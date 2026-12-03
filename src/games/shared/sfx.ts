/**
 * Synthesized sound effects and ambient music (no audio files to download).
 * Everything is built from oscillators and filtered noise with Web Audio.
 *
 * Browsers only allow audio after a user gesture, so `unlock()` must be called
 * from a pointer/touch handler before anything can play. It resumes the
 * context and plays a silent buffer, which is what iOS needs to open the gate.
 */
import { channel } from "./channel";

let ctx: AudioContext | null = null;
/** The sound effects' output: its gain is the effects switch. Music has its own path (see startMusic). */
let master: GainNode | null = null;
let unlocked = false;

type Prefs = { sfx: boolean; music: boolean };
/**
 * Sound and music both start off on gamelake.com (14 Nov): a player turns them on from the How to play card or the
 * game's buttons. Embeds on other sites (/embed/<id>/) start with both on (Shoaib, 14 Nov), unless turned off there.
 */
const embedded = typeof window !== "undefined" && window.location.pathname.startsWith("/embed/");
const prefs: Prefs = { sfx: embedded, music: embedded };

try {
  if (typeof localStorage !== "undefined") {
    // new keys, so everyone starts with both off once, whatever they had under the old "on by default" keys
    const s = localStorage.getItem("gl-sound-on");
    const m = localStorage.getItem("gl-music-on");
    if (s !== null) prefs.sfx = s === "1";
    if (m !== null) prefs.music = m === "1";
  }
} catch {
  /* storage unavailable */
}

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = prefs.sfx ? 1 : 0;
    master.connect(ctx.destination);
  }
  return ctx;
}

/** Call from a user gesture (pointerdown/touchstart). Safe to call repeatedly. */
export function unlock() {
  const a = ac();
  if (!a) return;
  if (a.state === "suspended") void a.resume();
  if (!unlocked) {
    unlocked = true;
    const buf = a.createBuffer(1, 1, a.sampleRate);
    const src = a.createBufferSource();
    src.buffer = buf;
    src.connect(a.destination);
    src.start(0);
    if (prefs.music && musicWanted) startMusic();
  }
}

/** Off game pages (and while hidden) the context is suspended, so nothing a game left behind can sound. */
let suspendTimer: ReturnType<typeof setTimeout> | null = null;
function suspendSoon(ms: number) {
  if (suspendTimer) clearTimeout(suspendTimer);
  suspendTimer = setTimeout(() => {
    suspendTimer = null;
    if (ctx && ctx.state === "running" && (!musicWanted || document.hidden)) void ctx.suspend().catch(() => {});
  }, ms);
}
function wake() {
  if (suspendTimer) clearTimeout(suspendTimer);
  suspendTimer = null;
  if (ctx && unlocked && ctx.state === "suspended") void ctx.resume().catch(() => {});
}

/** Window event after sound or music is switched, so every switch on the page (the game's, the How to play card's) redraws. */
export const AUDIO_EVENT = "gl-audio";
function announce() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AUDIO_EVENT));
}

export function isMuted() {
  return !prefs.sfx;
}
/** Mute the sound effects only; the music has its own switch (setMusic). */
export function setMuted(value: boolean) {
  prefs.sfx = !value;
  try {
    localStorage.setItem("gl-sound-on", value ? "0" : "1");
  } catch {
    /* storage unavailable */
  }
  announce();
  const a = ac();
  if (a && master) {
    master.gain.cancelScheduledValues(a.currentTime);
    master.gain.setTargetAtTime(value ? 0 : 1, a.currentTime, 0.05);
  }
}
export function isMusicOn() {
  return prefs.music;
}
export function setMusic(on: boolean) {
  prefs.music = on;
  try {
    localStorage.setItem("gl-music-on", on ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
  if (on) {
    unlock();
    if (musicWanted) startMusic();
  } else stopMusic();
  announce();
}

function ready(): AudioContext | null {
  const a = ac();
  if (!a || !prefs.sfx || a.state !== "running") return null;
  return a;
}

/** The audio context itself, woken up (for games whose sound IS the game, like Duet Rhythm's songs: they play with
 *  the game's own volume switch, whatever the site's sound switches say). Call from a user gesture the first time. */
export function audioCtx(): AudioContext | null {
  const a = ac();
  if (!a) return null;
  unlock();
  return a;
}

/** For a game's own sound effects: the running context and the output (null when muted or locked). */
export function sfxOut(): { a: AudioContext; out: AudioNode } | null {
  const a = ready();
  return a && master ? { a, out: master } : null;
}

/**
 * A game's own background music. `play` schedules one bar starting at `t` into `out` and returns the
 * bar's length in seconds. Without one, the shared lake music plays.
 */
export type MusicTrack = {
  play: (a: AudioContext, t: number, out: AudioNode, bar: number, intensity: number) => number;
  /** Loudness of this track (the lake music is 0.9). */
  gain: number;
};
let track: MusicTrack | null = null;
let intensity = 0;
/** The game music set now (null = none yet). */
export const currentMusicTrack = () => track;
/** Use a game's own music while its screen is open (null: back to the lake music). */
export function setMusicTrack(t: MusicTrack | null) {
  if (track === t) return;
  track = t;
  intensity = 0;
  bar = 0;
  if (musicTimer) {
    stopMusic();
    if (restartTimer) clearTimeout(restartTimer);
    // the game's screen may be closing (it sets null on unmount): only start again if one still wants music
    restartTimer = setTimeout(() => {
      restartTimer = null;
      if (prefs.music && unlocked && musicWanted && !document.hidden) startMusic();
    }, 650);
  }
}
/** How busy the game's music should be (0 calm … 1 frantic); read at the next bar. */
export function setMusicIntensity(v: number) {
  intensity = v;
}

/** Stops the music outright (used when a game screen unmounts). */
export function releaseMusic() {
  musicWanted = false;
  if (restartTimer) clearTimeout(restartTimer);
  restartTimer = null;
  stopMusic();
  // after the fade, suspend the context: a game that left a sound or a loop behind stays silent
  suspendSoon(800);
}

/** A game screen asking for music (if the player has it on and audio is unlocked). */
export function requestMusic() {
  musicWanted = true;
  wake();
  if (prefs.music && unlocked) startMusic();
}

export function tone(freq: number, dur: number, opts: { type?: OscillatorType; vol?: number; slide?: number; delay?: number; out?: AudioNode } = {}) {
  const a = ready();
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
  osc.connect(gain).connect(opts.out ?? master!);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function noise(dur: number, opts: { from?: number; to?: number; vol?: number; delay?: number } = {}) {
  const a = ready();
  if (!a) return;
  const t = a.currentTime + (opts.delay ?? 0);
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = channel(buf, 0);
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
  src.connect(filter).connect(gain).connect(master!);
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
  /** A jigsaw piece clicking into place: a short wooden tick and a little bloop. */
  snap() {
    noise(0.05, { from: 5200, to: 1400, vol: 0.32 });
    tone(1250, 0.035, { type: "square", vol: 0.04, slide: 0.5 });
    tone(440, 0.09, { type: "triangle", vol: 0.13, slide: 1.5, delay: 0.03 });
  },
};

/* ---------------- Ambient lake music ----------------
 * A slow, warm pad cycling through four chords, with a sparse pentatonic
 * music-box melody on top and the odd low note. Generated live, so it
 * never repeats exactly and costs nothing to download.
 */
let musicGain: GainNode | null = null;
let musicWanted = false;
let musicTimer: ReturnType<typeof setTimeout> | null = null;
let restartTimer: ReturnType<typeof setTimeout> | null = null;
let bar = 0;

const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // F  A  C  E
  [146.83, 174.61, 220.0, 261.63], // D  F  A  C
  [130.81, 164.81, 196.0, 246.94], // C  E  G  B
  [164.81, 196.0, 246.94, 293.66], // E  G  B  D
];
const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

function padVoice(a: AudioContext, freq: number, start: number, dur: number, out: AudioNode) {
  for (const [type, detune, vol] of [["sine", 0, 0.05], ["triangle", 6, 0.02], ["sine", -5, 0.03]] as const) {
    const osc = a.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g).connect(out);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }
}

function scheduleBar() {
  const a = ac();
  if (!a || !musicGain || !prefs.music) return;
  if (track) {
    const len = track.play(a, a.currentTime + 0.05, musicGain, bar, intensity);
    bar++;
    musicTimer = setTimeout(scheduleBar, len * 1000);
    return;
  }
  const BAR = 4.8;
  const t = a.currentTime + 0.05;
  const chord = CHORDS[bar % CHORDS.length];
  chord.forEach((f) => padVoice(a, f, t, BAR + 1.2, musicGain!));
  // music-box melody: 2 to 4 soft plucks per bar, mostly on the beat
  const n = 2 + Math.floor(Math.random() * 3);
  for (let k = 0; k < n; k++) {
    const when = t + k * (BAR / n) + (Math.random() < 0.4 ? BAR / (n * 2) : 0);
    const f = PENTA[Math.floor(Math.random() * PENTA.length)];
    const osc = a.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.06, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 1.4);
    osc.connect(g).connect(musicGain);
    osc.start(when);
    osc.stop(when + 1.5);
  }
  // an occasional low, slow note
  if (Math.random() < 0.35) {
    const when = t + Math.random() * BAR;
    const osc = a.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(90, when);
    osc.frequency.exponentialRampToValueAtTime(70, when + 0.25);
    const lp = a.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 260;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.05, when + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.3);
    osc.connect(lp).connect(g).connect(musicGain);
    osc.start(when);
    osc.stop(when + 0.35);
  }
  bar++;
  musicTimer = setTimeout(scheduleBar, BAR * 1000);
}

function startMusic() {
  const a = ac();
  if (!a || musicTimer || !musicWanted || !prefs.music) return;
  // straight to the speakers, not through the effects' gain: muting effects keeps the music
  if (!musicGain) {
    musicGain = a.createGain();
    if (track) musicGain.connect(a.destination);
    else {
      const lp = a.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1800;
      musicGain.connect(lp).connect(a.destination);
    }
  }
  musicGain.gain.cancelScheduledValues(a.currentTime);
  musicGain.gain.setValueAtTime(0.0001, a.currentTime);
  musicGain.gain.exponentialRampToValueAtTime(track ? track.gain : 0.9, a.currentTime + (track ? 1.2 : 2.5));
  scheduleBar();
}

function stopMusic() {
  const a = ac();
  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = null;
  if (a && musicGain) {
    const g = musicGain;
    g.gain.cancelScheduledValues(a.currentTime);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.6);
    // After the fade, disconnect so voices already scheduled for this bar go silent.
    const old = g;
    musicGain = null;
    setTimeout(() => {
      try {
        old.disconnect();
      } catch {
        /* already gone */
      }
    }, 700);
  }
}

/**
 * Pause all sound when the tab is hidden or the page is left (the browser may keep it in its back/forward
 * cache, or the app may keep it alive), and pick up again when a game page comes back.
 */
if (typeof document !== "undefined") {
  const away = () => {
    stopMusic();
    suspendSoon(650);
  };
  const back = () => {
    if (!musicWanted) return;
    wake();
    if (prefs.music && unlocked) startMusic();
  };
  document.addEventListener("visibilitychange", () => (document.hidden ? away() : back()));
  // leaving the page: suspend at once (a page frozen in the back/forward cache runs no timers)
  window.addEventListener("pagehide", () => {
    stopMusic();
    if (ctx && ctx.state === "running") void ctx.suspend().catch(() => {});
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && !document.hidden) back();
  });
}

export function haptic(pattern: number | number[]) {
  try {
    if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
    // Browsers refuse (and log a warning) until the player has tapped the page.
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    navigator.vibrate(pattern);
  } catch {
    /* not supported */
  }
}
