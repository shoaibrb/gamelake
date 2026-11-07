/** What this device has seen lately in each deck (browser only). */
const key = (deck: string) => `gl-cpl-seen-${deck}`;
export function loadSeen(deck: string): number[] {
  try {
    const a = JSON.parse(localStorage.getItem(key(deck)) ?? "[]") as unknown;
    return Array.isArray(a) ? a.filter((x): x is number => Number.isInteger(x)) : [];
  } catch {
    return [];
  }
}
/** Put the cards just played at the front (most recent first); keep the last 120. */
export function saveSeen(deck: string, ids: number[]) {
  try {
    const next = [...ids.slice().reverse(), ...loadSeen(deck).filter((x) => !ids.includes(x))].slice(0, 120);
    localStorage.setItem(key(deck), JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}
