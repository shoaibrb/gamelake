/**
 * Starseed Challenge: both people start the same new red dwarf at the same moment and grow it for 3 minutes; most mass wins.
 * The page keeps a log of what it did (taps, comets, buys, boosts, orbit drags) with the time of each and sends the whole log;
 * the table replays the new part with the same engine (shared with tables/src/plugins/starseed.ts). Never imports three.js.
 */
import { BOOSTS, UPS, WORLDS, R_MAX, R_MIN, buyMoon, buyUp, buyWorld, catchComet, newState, setOrbit, step, tap, fireBoost, type State } from "./engine";

export const RACE_S = 180;
export const MAX_TAPS_PER_S = 16;

export const clone = (x: State): State => ({
  ...x,
  lv: { ...x.lv },
  r: { ...x.r },
  up: { ...x.up },
  boosts: { ...x.boosts },
  moon: x.moon.slice(),
  found: x.found.slice(),
});

/** One action: [tenths of a second since the start, code, value]. Codes: 0 tap, 1 comet, 10+i world i, 20+i moon i,
 *  30+i star upgrade i, 40+i boost i, 50+i orbit of world i (value = radius × 1000). */
export type Act = [number, number, number?];
export const TAP = 0, COMET = 1;
export const worldCode = (i: number) => 10 + i;
export const moonCode = (i: number) => 20 + i;
export const upCode = (i: number) => 30 + i;
export const boostCode = (i: number) => 40 + i;
export const orbitCode = (i: number) => 50 + i;

const known = (c: number) =>
  c === TAP || c === COMET || (c >= 10 && c < 10 + WORLDS.length) || (c >= 20 && c < 20 + WORLDS.length) || (c >= 30 && c < 30 + UPS.length) ||
  (c >= 40 && c < 40 + BOOSTS.length) || (c >= 50 && c < 50 + WORLDS.length);

/** Apply one action (after stepping to its time). A buy that can't be afforded is skipped. */
export function apply(st: State, a: Act) {
  const t = a[0] / 10;
  if (t > st.t) step(st, t - st.t);
  const c = a[1];
  if (c === TAP) tap(st);
  else if (c === COMET) catchComet(st);
  else if (c >= 10 && c < 10 + WORLDS.length) buyWorld(st, WORLDS[c - 10].id);
  else if (c >= 20 && c < 20 + WORLDS.length) buyMoon(st, WORLDS[c - 20].id);
  else if (c >= 30 && c < 30 + UPS.length) buyUp(st, UPS[c - 30].id);
  else if (c >= 40 && c < 40 + BOOSTS.length) fireBoost(st, BOOSTS[c - 40].id);
  else if (c >= 50 && c < 50 + WORLDS.length && typeof a[2] === "number") setOrbit(st, WORLDS[c - 50].id, a[2] / 1000);
}

export function replay(seed: number, log: Act[], untilS?: number): State {
  const st = newState(seed);
  for (const a of log) apply(st, a);
  const end = Math.min(RACE_S, untilS ?? st.t);
  if (end > st.t) step(st, end - st.t);
  return st;
}

/** The log on the wire (a table message is at most 20,000 characters): each action is its time since the one before in tenths
 *  of a second in base 36, then one sign: "." tap, "*" comet, A–F a world, G–L a moon, M–Q a star upgrade, R–U a boost,
 *  and orbits are "~" + the world's index + the radius × 1000 in base 36 + ";". */
const SIGN: Record<number, string> = { [TAP]: ".", [COMET]: "*" };
for (let i = 0; i < 6; i++) {
  SIGN[10 + i] = String.fromCharCode(65 + i);
  SIGN[20 + i] = String.fromCharCode(71 + i);
}
for (let i = 0; i < 5; i++) SIGN[30 + i] = String.fromCharCode(77 + i);
for (let i = 0; i < 4; i++) SIGN[40 + i] = String.fromCharCode(82 + i);
const CODE: Record<string, number> = Object.fromEntries(Object.entries(SIGN).map(([c, ch]) => [ch, Number(c)]));

export function encodeAct(a: Act, prevT: number): string {
  const dt = (a[0] - prevT).toString(36);
  if (a[1] >= 50) return dt + "~" + (a[1] - 50) + Math.round(a[2] ?? 0).toString(36) + ";";
  return dt + SIGN[a[1]];
}
export function decodeLog(str: string, fromT = 0): Act[] | null {
  const out: Act[] = [];
  let t = fromT, num = "", i = 0;
  while (i < str.length) {
    const ch = str[i];
    if ((ch >= "0" && ch <= "9") || (ch >= "a" && ch <= "z")) {
      num += ch;
      if (num.length > 4) return null;
      i++;
      continue;
    }
    if (!num) return null;
    t += parseInt(num, 36);
    num = "";
    if (ch === "~") {
      const w = Number(str[i + 1]);
      const end = str.indexOf(";", i + 2);
      if (!(w >= 0 && w < WORLDS.length) || end < 0 || end - (i + 2) > 4) return null;
      const v = parseInt(str.slice(i + 2, end), 36);
      if (!isFinite(v)) return null;
      out.push([t, 50 + w, v]);
      i = end + 1;
      continue;
    }
    const c = CODE[ch];
    if (c === undefined) return null;
    out.push([t, c]);
    i++;
  }
  return num ? null : out;
}

export function validLog(x: unknown, from = 0): x is Act[] {
  if (!Array.isArray(x)) return false;
  let last = from;
  for (const a of x) {
    if (!Array.isArray(a) || a.length < 2 || a.length > 3) return false;
    const [t, c, v] = a as unknown[];
    if (typeof t !== "number" || typeof c !== "number" || !Number.isInteger(t) || !Number.isInteger(c)) return false;
    if (t < last || t > RACE_S * 10 || !known(c)) return false;
    if (c >= 50) {
      if (typeof v !== "number" || !Number.isInteger(v) || v < R_MIN * 1000 - 1 || v > R_MAX * 1000 + 1) return false;
    }
    last = t;
  }
  return true;
}
