import { noise, sfxOut, tone } from "../shared/sfx";

/**
 * Chess sounds: recordings generated for GameLake with ElevenLabs (public/chess/snd, SOURCE.txt there; 30 Nov 2026, Shoaib: the
 * synthesized ones "sound weird"). They load only once the Sound switch is on (the first sound asked for starts the download, ~35 KB
 * in all); until they're in, the small synthesized ones below play instead.
 */
const SND = ["move", "capture", "check", "promote", "clock", "lowtime", "illegal"] as const;
type Snd = (typeof SND)[number];
const bufs: Partial<Record<Snd, AudioBuffer>> = {};
let loading = false;
function loadBank(a: AudioContext) {
  if (loading) return;
  loading = true;
  for (const n of SND)
    fetch(`/chess/snd/${n}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => a.decodeAudioData(b))
      .then((b) => {
        bufs[n] = b;
      })
      .catch(() => {});
}
/** Plays a recording if it's in (false otherwise). A touch of pitch spread so repeated moves don't sound copied. */
function play(n: Snd, vol: number, delay = 0, rate = 1): boolean {
  const s = sfxOut();
  if (!s) return false;
  loadBank(s.a);
  const b = bufs[n];
  if (!b) return false;
  const src = s.a.createBufferSource();
  src.buffer = b;
  src.playbackRate.value = rate * (0.97 + Math.random() * 0.06);
  const g = s.a.createGain();
  g.gain.value = vol;
  src.connect(g).connect(s.out);
  src.start(s.a.currentTime + delay);
  return true;
}

export const chessSfx = {
  move() {
    if (play("move", 0.9)) return;
    noise(0.045, { from: 2600, to: 900, vol: 0.32 });
    tone(190, 0.07, { type: "triangle", vol: 0.12, slide: 0.7 });
  },
  capture() {
    if (play("capture", 0.95)) return;
    noise(0.08, { from: 1900, to: 420, vol: 0.5 });
    tone(150, 0.11, { type: "triangle", vol: 0.2, slide: 0.55 });
  },
  /** the king, then the rook: two set-downs */
  castle() {
    if (play("move", 0.9) && play("move", 0.75, 0.13, 0.94)) return;
    noise(0.045, { from: 2600, to: 900, vol: 0.32 });
    noise(0.045, { from: 2400, to: 800, vol: 0.28, delay: 0.11 });
  },
  check() {
    if (play("check", 0.95)) return;
    noise(0.05, { from: 2800, to: 1000, vol: 0.4 });
    tone(880, 0.12, { type: "triangle", vol: 0.08, delay: 0.04 });
  },
  promote() {
    if (play("move", 0.85) && play("promote", 0.8, 0.08)) return;
    [660, 880, 1100].forEach((f, k) => tone(f, 0.12, { type: "triangle", vol: 0.08, delay: 0.05 + k * 0.06 }));
  },
  /** a move queued while the other side thinks: a light tap */
  premove() {
    if (play("move", 0.35, 0, 1.12)) return;
    tone(700, 0.04, { type: "sine", vol: 0.06 });
  },
  illegal() {
    if (play("illegal", 0.8)) return;
    tone(220, 0.09, { type: "triangle", vol: 0.05, slide: 0.8 });
  },
  lowTime() {
    if (play("lowtime", 0.8)) return;
    tone(1320, 0.06, { type: "sine", vol: 0.08 });
    tone(1320, 0.06, { type: "sine", vol: 0.08, delay: 0.14 });
  },
  /** the clock's button: a game with a clock starts */
  start() {
    if (play("clock", 0.7)) return;
    tone(523, 0.1, { type: "triangle", vol: 0.09 });
  },
};
