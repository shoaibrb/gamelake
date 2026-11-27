/**
 * Lantern Night Challenge: both people start the same new Riverside Quay at the same moment and light it for 3 minutes; most
 * light wins. The page keeps a log of what it did (taps on lanterns, buys) with the time of each and sends the whole log; the
 * table replays the new part with the same engine (shared with tables/src/plugins/lanternnight.ts). Never imports three.js.
 */
import { KINDS, UPS, buy, buyUp, hire, newState, step, tap, type State } from "./engine";
import { town } from "./towns";

export const RACE_S = 180;
export const MAX_TAPS_PER_S = 12;

export const clone = (x: State): State => ({ ...x, lv: { ...x.lv }, up: { ...x.up }, lit: x.lit.slice(), found: x.found.slice() });

/** One action: [tenths of a second since the start, code, value]. Codes: 0 tap (value = the lantern), 10+i buy kind i,
 *  20+i upgrade i, 30 hire a lamplighter. */
export type Act = [number, number, number?];
export const TAP = 0, HIRE = 30;
export const buyCode = (i: number) => 10 + i;
export const upCode = (i: number) => 20 + i;
const SPOTS = () => town("river").spots.length;

const known = (c: number) => c === TAP || c === HIRE || (c >= 10 && c < 10 + KINDS.length) || (c >= 20 && c < 20 + UPS.length);

/** Apply one action (after stepping to its time). A buy that can't be afforded is skipped. */
export function apply(st: State, a: Act) {
  const t = a[0] / 10;
  if (t > st.t) step(st, t - st.t);
  const c = a[1];
  if (c === TAP && typeof a[2] === "number") tap(st, a[2]);
  else if (c >= 10 && c < 10 + KINDS.length) buy(st, KINDS[c - 10]);
  else if (c >= 20 && c < 20 + UPS.length) buyUp(st, UPS[c - 20].id);
  else if (c === HIRE) hire(st);
}

export function replay(seed: number, log: Act[], untilS?: number): State {
  const st = newState(seed);
  for (const a of log) apply(st, a);
  const end = Math.min(RACE_S, untilS ?? st.t);
  if (end > st.t) step(st, end - st.t);
  return st;
}

/** The log on the wire (a table message is at most 20,000 characters): each action is its time since the one before in tenths
 *  of a second in base 36, then one sign: "~" + the lantern in base 36 + ";" for a tap, A–F a kind, G–L an upgrade, "*" a
 *  lamplighter. */
const SIGN: Record<number, string> = { [HIRE]: "*" };
for (let i = 0; i < KINDS.length; i++) SIGN[10 + i] = String.fromCharCode(65 + i);
for (let i = 0; i < UPS.length; i++) SIGN[20 + i] = String.fromCharCode(71 + i);
const CODE: Record<string, number> = Object.fromEntries(Object.entries(SIGN).map(([c, ch]) => [ch, Number(c)]));

export function encodeAct(a: Act, prevT: number): string {
  const dt = (a[0] - prevT).toString(36);
  if (a[1] === TAP) return dt + "~" + Math.round(a[2] ?? 0).toString(36) + ";";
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
      const end = str.indexOf(";", i + 1);
      if (end < 0 || end - (i + 1) > 3 || end === i + 1) return null;
      const v = parseInt(str.slice(i + 1, end), 36);
      if (!isFinite(v)) return null;
      out.push([t, TAP, v]);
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
  const n = SPOTS();
  for (const a of x) {
    if (!Array.isArray(a) || a.length < 2 || a.length > 3) return false;
    const [t, c, v] = a as unknown[];
    if (typeof t !== "number" || typeof c !== "number" || !Number.isInteger(t) || !Number.isInteger(c)) return false;
    if (t < last || t > RACE_S * 10 || !known(c)) return false;
    if (c === TAP && (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= n)) return false;
    last = t;
  }
  return true;
}
