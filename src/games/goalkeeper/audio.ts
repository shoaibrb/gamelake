import { hiss, noiseBuffer, osc } from "../shared/synth";
import { sfxOut } from "../shared/sfx";

/**
 * Recorded sounds (generated for GameLake with ElevenLabs, public/goalkeeper/snd, SOURCE.txt there). They load only once the Sound
 * switch is on (the first sound asked for starts the download); until they're in, the synthesized ones below play instead.
 */
const SND = ["kick", "dive", "catch", "parry", "tip", "block", "post", "net", "whistle", "goalcrowd", "savecrowd", "ooh", "ambience"] as const;
type Snd = (typeof SND)[number];
const bufs: Partial<Record<Snd, AudioBuffer>> = {};
let loading = false;
function loadBank(a: AudioContext) {
  if (loading) return;
  loading = true;
  for (const n of SND)
    fetch(`/goalkeeper/snd/${n}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => a.decodeAudioData(b))
      .then((b) => {
        bufs[n] = b;
        if (n === "ambience" && wantBed) startBed();
      })
      .catch(() => {});
}
/** Plays a recording if it's in (returns false otherwise). */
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
function rec(k: GkSound): boolean {
  switch (k) {
    case "kick":
      return play("kick", 0.9);
    case "pass":
      return play("kick", 0.55, 0, 1.15);
    case "dive":
      return play("dive", 0.55);
    case "catch":
      return play("catch", 0.85) && (play("savecrowd", 0.45, 0.12), true);
    case "parry":
      return play("parry", 0.8);
    case "tip":
      return play("tip", 0.75);
    case "block":
      return play("block", 0.85);
    case "cheer":
      return play("savecrowd", 0.45, 0.08);
    case "post":
      return play("post", 0.7);
    case "goal":
      return play("net", 0.75) && (play("goalcrowd", 0.5, 0.1), true);
    case "wide":
      return play("ooh", 0.5, 0.1);
    case "whistle":
      return play("whistle", 0.4);
    default:
      return false;
  }
}

/**
 * Goalkeeper's own sounds (no music: you're listening for the strike). A wet night under the lights: rain and a murmuring crowd
 * underneath, the thump of a struck ball, the swish of a dive, the slap of a glove, a post's ring, the net and the crowd when it
 * goes in, an "ooh" when it goes wide. All synthesized through the shared output, so the Sound switch mutes them.
 */
export type GkSound = "kick" | "pass" | "dive" | "catch" | "parry" | "tip" | "block" | "post" | "goal" | "wide" | "cheer" | "whistle" | "out";

export function gkSfx(k: GkSound) {
  if (rec(k)) return;
  switch (k) {
    case "kick":
      osc({ f: 140, to: 60, dur: 0.12, type: "sine", vol: 0.16 });
      hiss({ f: 1800, dur: 0.05, q: 0.9, vol: 0.08, type: "bandpass" });
      break;
    case "pass":
      osc({ f: 180, to: 90, dur: 0.09, type: "sine", vol: 0.1 });
      hiss({ f: 1400, dur: 0.04, q: 0.9, vol: 0.05, type: "bandpass" });
      break;
    case "dive":
      hiss({ f: 500, to: 1400, dur: 0.28, q: 0.6, vol: 0.035, type: "bandpass" });
      break;
    case "catch":
      hiss({ f: 900, dur: 0.06, q: 0.7, vol: 0.09, type: "bandpass" });
      osc({ f: 110, to: 70, dur: 0.14, type: "sine", vol: 0.12 });
      crowd(0.18, 1.2, 420);
      break;
    case "parry":
      hiss({ f: 1500, dur: 0.05, q: 1, vol: 0.09, type: "bandpass" });
      osc({ f: 170, to: 110, dur: 0.08, type: "sine", vol: 0.08 });
      crowd(0.16, 1.1, 460);
      break;
    case "tip":
      hiss({ f: 2600, dur: 0.035, q: 1.2, vol: 0.07, type: "bandpass" });
      crowd(0.2, 1.4, 480);
      break;
    case "block":
      osc({ f: 95, to: 60, dur: 0.16, type: "sine", vol: 0.13 });
      hiss({ f: 600, dur: 0.06, q: 0.8, vol: 0.05, type: "lowpass" });
      crowd(0.12, 1, 420);
      break;
    case "post":
      [1180, 1770, 2360].forEach((f, i) => osc({ f, dur: 0.9 - i * 0.2, type: "sine", vol: 0.05 / (i + 1), attack: 0.002 }));
      hiss({ f: 3000, dur: 0.03, q: 1, vol: 0.05, type: "bandpass" });
      crowd(0.16, 1.2, 520);
      break;
    case "goal":
      hiss({ f: 1200, to: 500, dur: 0.35, q: 0.5, vol: 0.06, type: "bandpass", delay: 0.02 });
      crowd(0.26, 2.4, 360);
      break;
    case "wide":
      crowd(0.14, 1.3, 520);
      break;
    case "cheer":
      crowd(0.16, 1.2, 440);
      break;
    case "whistle":
      osc({ f: 2050, to: 2200, dur: 0.2, type: "sine", vol: 0.025 });
      break;
    case "out":
      osc({ f: 330, dur: 0.3, type: "sine", vol: 0.04, lp: 1200 });
      osc({ f: 247, dur: 0.5, type: "sine", vol: 0.035, delay: 0.22, lp: 1200 });
      break;
  }
}

/** A crowd's swell: filtered noise rising and falling (`peak` loudness, `dur` s, centre `f` Hz). */
function crowd(peak: number, dur: number, f: number) {
  const s = sfxOut();
  if (!s) return;
  const { a, out } = s;
  const t = a.currentTime;
  const src = a.createBufferSource();
  src.buffer = noiseBuffer(a);
  const bp = a.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = f;
  bp.Q.value = 0.5;
  const g = a.createGain();
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak * 0.35, t + dur * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(out);
  src.start(t, Math.random() * 1.5);
  src.stop(t + dur + 0.05);
}

/** Rain and a far crowd under everything, while the game is on screen: the recorded loop once it's in, a synthesized bed until then. */
let bed: { stop: () => void; rec?: boolean } | null = null;
let wantBed = false;
export function ambience(on: boolean) {
  wantBed = on;
  if (!on) {
    bed?.stop();
    bed = null;
    return;
  }
  if (bed) return;
  startBed();
}
function startBed() {
  const s = sfxOut();
  if (!s) return;
  const { a, out } = s;
  loadBank(a);
  const loop = bufs.ambience;
  if (bed?.rec || (bed && !loop)) return;
  if (loop) {
    bed?.stop();
    const src = a.createBufferSource();
    src.buffer = loop;
    src.loop = true;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setTargetAtTime(0.5, a.currentTime, 0.8);
    src.connect(g).connect(out);
    src.start(a.currentTime, Math.random() * loop.duration);
    bed = {
      rec: true,
      stop() {
        g.gain.setTargetAtTime(0.0001, a.currentTime, 0.2);
        src.stop(a.currentTime + 0.8);
      },
    };
    return;
  }
  const mk = (type: BiquadFilterType, f: number, q: number, vol: number) => {
    const src = a.createBufferSource();
    src.buffer = noiseBuffer(a);
    src.loop = true;
    const fl = a.createBiquadFilter();
    fl.type = type;
    fl.frequency.value = f;
    fl.Q.value = q;
    const g = a.createGain();
    g.gain.value = 0.0001;
    g.gain.setTargetAtTime(vol, a.currentTime, 0.8);
    src.connect(fl).connect(g).connect(out);
    src.start(a.currentTime, Math.random());
    return { src, g };
  };
  const rain = mk("highpass", 2400, 0.4, 0.012);
  const hum = mk("bandpass", 380, 0.4, 0.008);
  bed = {
    stop() {
      for (const x of [rain, hum]) {
        x.g.gain.setTargetAtTime(0.0001, a.currentTime, 0.2);
        x.src.stop(a.currentTime + 0.8);
      }
    },
  };
}
