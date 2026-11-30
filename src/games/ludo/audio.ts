import { noise, sfxOut, tone } from "../shared/sfx";

/**
 * Ludo's sounds (Shoaib, 30 Nov 2026: no music, quiet ASMR-like sounds for the die and the tokens): recordings generated for
 * GameLake with ElevenLabs (public/ludo/snd, SOURCE.txt there). They load once the Sound switch is on (the first sound asked for
 * starts the download, ~55 KB in all); until they're in, small soft synthesized ones play instead. No loud pops anywhere: a
 * loss is two settling notes.
 */
const SND = ["roll", "step", "capture", "home"] as const;
type Snd = (typeof SND)[number];
const bufs: Partial<Record<Snd, AudioBuffer>> = {};
let loading = false;
function loadBank(a: AudioContext) {
  if (loading) return;
  loading = true;
  for (const n of SND)
    fetch(`/ludo/snd/${n}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => a.decodeAudioData(b))
      .then((b) => {
        bufs[n] = b;
      })
      .catch(() => {});
}
/** Plays a recording if it's in (false otherwise), with a touch of pitch spread so repeats don't sound copied. */
function play(n: Snd, vol: number, rate = 1): boolean {
  const s = sfxOut();
  if (!s) return false;
  loadBank(s.a);
  const b = bufs[n];
  if (!b) return false;
  const src = s.a.createBufferSource();
  src.buffer = b;
  src.playbackRate.value = rate * (0.96 + Math.random() * 0.08);
  const g = s.a.createGain();
  g.gain.value = vol;
  src.connect(g).connect(s.out);
  src.start();
  return true;
}

export const ludoSfx = {
  /** the die shaken and rolled onto the board */
  roll(fast = false) {
    if (play("roll", 0.75, fast ? 1.25 : 1)) return;
    noise(0.18, { from: 2400, to: 900, vol: 0.12 });
    noise(0.12, { from: 1800, to: 700, vol: 0.1, delay: 0.22 });
  },
  /** one square: a soft wooden tap, a little brighter as the hop goes on */
  step(k = 0) {
    if (play("step", 0.5, 1 + Math.min(6, k) * 0.015)) return;
    tone(320 + Math.min(6, k) * 12, 0.05, { type: "triangle", vol: 0.05, slide: 0.8 });
  },
  /** a token knocked back to its yard */
  capture() {
    if (play("capture", 0.7)) return;
    noise(0.1, { from: 1600, to: 500, vol: 0.14 });
    tone(220, 0.12, { type: "triangle", vol: 0.06, slide: 0.6 });
  },
  /** a token reaches home */
  home() {
    if (play("home", 0.6)) return;
    tone(660, 0.3, { type: "sine", vol: 0.05 });
    tone(990, 0.4, { type: "sine", vol: 0.035, delay: 0.08 });
  },
  /** a game starts: one soft tap */
  start() {
    if (play("step", 0.45, 0.9)) return;
    tone(392, 0.08, { type: "triangle", vol: 0.05 });
  },
  /** nothing to move, or three sixes: a low soft tap */
  none() {
    tone(196, 0.12, { type: "triangle", vol: 0.04, slide: 0.85 });
  },
  /** a tap on a token that can't move */
  nope() {
    tone(240, 0.07, { type: "triangle", vol: 0.035, slide: 0.85 });
  },
  /** you won: a little rising chime */
  won() {
    if (play("home", 0.55, 1.06)) {
      [784, 988, 1175].forEach((f, k) => tone(f, 0.35, { type: "sine", vol: 0.03, delay: 0.35 + k * 0.12 }));
      return;
    }
    [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.35, { type: "sine", vol: 0.045, delay: k * 0.11 }));
  },
  /** you lost: two settling notes, never a pop */
  lost() {
    tone(330, 0.32, { type: "sine", vol: 0.045 });
    tone(262, 0.5, { type: "sine", vol: 0.04, delay: 0.22 });
  },
};
