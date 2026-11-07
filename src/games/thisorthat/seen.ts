/** What this device has seen lately (browser only, so it lives apart from the engine the table server uses). */
/* ---- remembering what you've seen, on this device ---- */
const SEEN = "gl-tot-seen";
export function loadSeen(): number[] {
  try {
    const a = JSON.parse(localStorage.getItem(SEEN) ?? "[]") as unknown;
    return Array.isArray(a) ? a.filter((x): x is number => Number.isInteger(x)) : [];
  } catch {
    return [];
  }
}
/** Put the questions just played at the front (most recent first); keep the last 70. */
export function saveSeen(ids: number[]) {
  try {
    const next = [...ids.slice().reverse(), ...loadSeen().filter((x) => !ids.includes(x))].slice(0, 70);
    localStorage.setItem(SEEN, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}

