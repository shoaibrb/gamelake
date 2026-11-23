/**
 * Graphics quality for Drift Racing: 0 = light (slower phones), 1 = medium, 2 = full.
 * The first guess comes from the graphics chip (phones report it through WebGL); the game then watches the
 * frame rate and steps down (and remembers it) when a device can't keep up.
 */
import { guessTier } from "../shared/gpuTier";

export type Quality = 0 | 1 | 2;
const KEY = "gl-drift-q";

export function savedQuality(): Quality | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "0" || v === "1" || v === "2" ? (Number(v) as Quality) : null;
  } catch {
    return null;
  }
}

export function saveQuality(q: Quality) {
  try {
    localStorage.setItem(KEY, String(q));
  } catch {
    /* private mode */
  }
}

/** A first guess for this device (the saved choice wins). */
export function guessQuality(touch: boolean): Quality {
  const saved = savedQuality();
  if (saved !== null) return saved;
  return guessTier(touch);
}
