/**
 * Soft sound effects for the couples games, tuned to each game's key: a harp pluck to pick, a page turn for the
 * next card, a little chime to reveal, a heartbeat and bell when you match, and a harp glide with sparkles at the
 * end. They go through the shared output, so the sound switch mutes them, and through the same soft room as the music.
 */
import { sfxOut } from "../sfx";
import { loadRomance, romanceNow } from "./romanceLazy";

type R = typeof import("./romance");
// only called from inside `go`, which runs once the band's code is in
const voice: R["voice"] = (...a) => romanceNow()!.voice(...a);
const swish: R["swish"] = (...a) => romanceNow()!.swish(...a);

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export type VelvetSfx = {
  /** Picking an answer or an option. */
  pick: () => void;
  /** Turning to the next card. */
  next: () => void;
  /** Showing what you both picked. */
  reveal: () => void;
  /** You matched / got it right. */
  match: () => void;
  /** A miss: soft, never a buzzer. */
  miss: () => void;
  /** The end of a game. */
  done: () => void;
  /** A tiny touch (buttons, steps). */
  tap: () => void;
};

export function velvetSfx(key: number): VelvetSfx {
  const k = 60 + (((key % 12) + 12) % 12);
  const go = (fn: (a: AudioContext, out: AudioNode, t: number) => void) => {
    const o = sfxOut();
    if (!o) return;
    // the band's voices arrive shortly after the page (useVelvet warms them); a sound asked for before that is skipped
    if (!romanceNow()) return void loadRomance();
    fn(o.a, o.out, o.a.currentTime + 0.01);
  };
  const pluck = (a: AudioContext, out: AudioNode, m: number, t: number, v = 1) => {
    voice(a, out, hz(m), t, { type: "triangle", vol: 0.12 * v, atk: 0.004, dec: 1.1, lp: 4200, lpTo: 1200, wet: 0.5 });
    voice(a, out, hz(m) * 2, t, { vol: 0.03 * v, atk: 0.003, dec: 0.4, wet: 0.4 });
  };
  const bell = (a: AudioContext, out: AudioNode, m: number, t: number, v = 1) => {
    voice(a, out, hz(m), t, { vol: 0.07 * v, atk: 0.003, dec: 1.6, wet: 0.6 });
    voice(a, out, hz(m) + 4, t, { vol: 0.05 * v, atk: 0.003, dec: 1.6, wet: 0.6 });
    voice(a, out, hz(m) * 4, t, { vol: 0.012 * v, atk: 0.002, dec: 0.2, wet: 0.5 });
  };
  return {
    pick: () => go((a, out, t) => {
      pluck(a, out, k + 7, t, 0.9);
      pluck(a, out, k + 12, t + 0.07, 0.7);
    }),
    next: () => go((a, out, t) => {
      swish(a, out, t, 0.28, 1800, 0.05, "bandpass", 0.6, 0.3);
      swish(a, out, t + 0.06, 0.22, 4200, 0.025, "highpass", 0.5, 0.3);
      bell(a, out, k + 16, t + 0.1, 0.5);
    }),
    reveal: () => go((a, out, t) => {
      [0, 4, 7, 11].forEach((s, i) => bell(a, out, k + 12 + s, t + i * 0.08, 0.6));
    }),
    match: () => go((a, out, t) => {
      voice(a, out, 62, t, { vol: 0.2, atk: 0.005, dec: 0.22, lp: 200, wet: 0.1 });
      voice(a, out, 55, t + 0.17, { vol: 0.15, atk: 0.005, dec: 0.2, lp: 180, wet: 0.1 });
      bell(a, out, k + 19, t + 0.32, 0.8);
      bell(a, out, k + 24, t + 0.42, 0.6);
    }),
    miss: () => go((a, out, t) => {
      pluck(a, out, k + 3, t, 0.7);
      pluck(a, out, k - 2, t + 0.12, 0.6);
    }),
    done: () => go((a, out, t) => {
      [0, 4, 7, 11, 14, 16, 19, 24].forEach((s, i) => pluck(a, out, k + s, t + i * 0.06, 0.8));
      [24, 28, 31].forEach((s, i) => bell(a, out, k + s, t + 0.55 + i * 0.12, 0.5));
      swish(a, out, t + 0.5, 1.2, 8000, 0.015, "highpass", 0.5, 0.6);
    }),
    tap: () => go((a, out, t) => bell(a, out, k + 12, t, 0.35)),
  };
}
