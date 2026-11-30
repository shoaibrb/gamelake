// Rift Patrol's own sounds: a light-gun pop, rifts tearing open, imp squeals, the King's slam.
// Everything goes through sfxOut, so the Sound switch mutes it. A loss is a quiet pair of notes, never a boom.
import { hiss, osc } from "../shared/synth";
import { sfxOut } from "../shared/sfx";

export type RpSound =
  | "shot" | "empty" | "reload" | "hit" | "head" | "pop" | "seal" | "spawn" | "cast" | "slam" | "die" | "land" | "lock" | "growl"
  | "hurt" | "rush" | "boss" | "win" | "lose";

/**
 * Recorded sounds (made for GameLake with ElevenLabs, public/riftpatrol/snd, SOURCE.txt there). They load only once the Sound
 * switch is on (the first sound asked for starts the download); until they're in, the synthesized ones below play instead.
 */
const SND = ["shot", "empty", "reload", "hit", "head", "pop", "seal", "spawn", "cast", "slam", "die", "land", "growl", "hurt", "rush", "boss"] as const;
type Snd = (typeof SND)[number];
const bufs: Partial<Record<Snd, AudioBuffer>> = {};
let loading = false;
function loadBank(a: AudioContext) {
  if (loading) return;
  loading = true;
  for (const n of SND)
    fetch(`/riftpatrol/snd/${n}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => a.decodeAudioData(b))
      .then((b) => (bufs[n] = b))
      .catch(() => {});
}
/** Plays a recording if it's in (false otherwise), a little different in pitch every time. */
function rec(k: RpSound): boolean {
  if (!(SND as readonly string[]).includes(k)) return false;
  const s = sfxOut();
  if (!s) return false;
  loadBank(s.a);
  const b = bufs[k as Snd];
  if (!b) return false;
  const src = s.a.createBufferSource();
  src.buffer = b;
  src.playbackRate.value = 0.94 + Math.random() * 0.12;
  const g = s.a.createGain();
  g.gain.value = VOL[k as Snd] ?? 0.7;
  src.connect(g).connect(s.out);
  src.start();
  return true;
}
const VOL: Partial<Record<Snd, number>> = { shot: 0.55, empty: 0.6, reload: 0.6, spawn: 0.45, die: 0.6, growl: 0.55, land: 0.6, boss: 0.8, slam: 0.8 };

export function rpSfx(k: RpSound) {
  if (rec(k)) return;
  switch (k) {
    case "shot":
      hiss({ f: 2400, to: 700, dur: 0.09, q: 0.7, vol: 0.09, type: "bandpass" });
      osc({ f: 180, to: 70, dur: 0.1, type: "triangle", vol: 0.09 });
      break;
    case "empty":
      osc({ f: 1400, dur: 0.03, type: "square", vol: 0.03, lp: 3000 });
      break;
    case "reload":
      hiss({ f: 1800, dur: 0.05, q: 2, vol: 0.05 });
      osc({ f: 620, dur: 0.05, type: "square", vol: 0.03, lp: 2000, delay: 0.22 });
      hiss({ f: 2600, dur: 0.04, q: 3, vol: 0.05, delay: 0.5 });
      break;
    case "hit":
      osc({ f: 240, to: 120, dur: 0.12, type: "sawtooth", vol: 0.05, lp: 900 });
      break;
    case "head":
      osc({ f: 880, to: 1320, dur: 0.12, type: "square", vol: 0.04, lp: 3000 });
      osc({ f: 300, to: 110, dur: 0.14, type: "sawtooth", vol: 0.05, lp: 800 });
      break;
    case "pop":
      osc({ f: 500, to: 1400, dur: 0.12, type: "triangle", vol: 0.06 });
      hiss({ f: 900, to: 300, dur: 0.2, q: 0.6, vol: 0.06, type: "lowpass" });
      break;
    case "seal":
      [523, 659, 784, 1047].forEach((f, i) => osc({ f, dur: 0.5, type: "triangle", vol: 0.05, delay: i * 0.08 }));
      hiss({ f: 500, to: 3000, dur: 0.6, q: 0.5, vol: 0.04 });
      break;
    case "spawn":
      hiss({ f: 300, to: 1200, dur: 0.3, q: 1.5, vol: 0.03, attack: 0.05 });
      break;
    case "cast":
      hiss({ f: 600, to: 200, dur: 0.4, q: 0.8, vol: 0.06, type: "lowpass" });
      osc({ f: 160, to: 90, dur: 0.35, type: "sawtooth", vol: 0.03, lp: 600 });
      break;
    case "slam":
      osc({ f: 90, to: 38, dur: 0.45, type: "sine", vol: 0.16 });
      hiss({ f: 400, to: 120, dur: 0.4, q: 0.6, vol: 0.09, type: "lowpass" });
      break;
    case "hurt":
      osc({ f: 200, to: 120, dur: 0.25, type: "square", vol: 0.04, lp: 700 });
      break;
    case "die":
      osc({ f: 520, to: 140, dur: 0.3, type: "sawtooth", vol: 0.045, lp: 1400 });
      hiss({ f: 800, to: 200, dur: 0.3, q: 0.8, vol: 0.04, type: "lowpass" });
      break;
    case "land":
      osc({ f: 110, to: 50, dur: 0.22, type: "sine", vol: 0.1 });
      hiss({ f: 300, to: 100, dur: 0.2, q: 0.6, vol: 0.05, type: "lowpass" });
      break;
    case "lock":
      osc({ f: 1180, dur: 0.05, type: "square", vol: 0.02, lp: 3000 });
      break;
    case "growl":
      osc({ f: 120, to: 80, dur: 0.35, type: "sawtooth", vol: 0.05, lp: 500 });
      break;
    case "rush":
      osc({ f: 200, to: 800, dur: 0.4, type: "sawtooth", vol: 0.03, lp: 2000, attack: 0.05 });
      break;
    case "boss":
      osc({ f: 70, to: 55, dur: 1.4, type: "sawtooth", vol: 0.06, lp: 300, attack: 0.2 });
      hiss({ f: 200, to: 80, dur: 1.2, q: 0.7, vol: 0.05, type: "lowpass", attack: 0.2 });
      break;
    case "win":
      [523, 659, 784, 1047, 1319].forEach((f, i) => osc({ f, dur: 0.45, type: "triangle", vol: 0.05, delay: i * 0.1 }));
      break;
    case "lose":
      osc({ f: 330, dur: 0.4, type: "sine", vol: 0.04, lp: 1200 });
      osc({ f: 247, dur: 0.6, type: "sine", vol: 0.035, lp: 1200, delay: 0.3 });
      break;
  }
}
