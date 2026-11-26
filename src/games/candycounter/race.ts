/**
 * Candy Counter Challenge: both people start the same new corner stall at the same moment and run it for 3 minutes; most sugar
 * made wins. The page keeps a log of what it did (taps, serves, rush, buys, moves) with the time of each and sends the whole log;
 * the table replays the new part with the same engine (shared with tables/src/plugins/candycounter.ts).
 */
import { MACHINES, UPS, buy, buyUp, move, newState, serve, startRush, step, tap, type State } from "./engine";

export const RACE_S = 180;
export const MAX_TAPS_PER_S = 16;

export const clone = (x: State): State => ({ ...x, lv: { ...x.lv }, row: x.row.slice(), up: { ...x.up }, book: x.book.slice() });

/** One action: [tenths of a second since the start, code, value]. Codes: 0 tap, 1 serve, 2 rush, 10+i buy machine i,
 *  30+i shop upgrade i, 50+i move machine i to the counter place in value. */
export type Act = [number, number, number?];
export const TAP = 0, SERVE = 1, RUSH = 2;
export const buyCode = (i: number) => 10 + i;
export const upCode = (i: number) => 30 + i;
export const moveCode = (i: number) => 50 + i;
const NM = MACHINES.length;

const known = (c: number) => c === TAP || c === SERVE || c === RUSH || (c >= 10 && c < 10 + NM) || (c >= 30 && c < 30 + UPS.length) || (c >= 50 && c < 50 + NM);

/** Apply one action (after stepping to its time). Anything that can't be done then is skipped. */
export function apply(st: State, a: Act) {
  const t = a[0] / 10;
  if (t > st.t) step(st, t - st.t);
  const c = a[1];
  if (c === TAP) tap(st);
  else if (c === SERVE) serve(st);
  else if (c === RUSH) startRush(st);
  else if (c >= 10 && c < 10 + NM) buy(st, MACHINES[c - 10].id);
  else if (c >= 30 && c < 30 + UPS.length) buyUp(st, UPS[c - 30].id);
  else if (c >= 50 && c < 50 + NM && typeof a[2] === "number") move(st, MACHINES[c - 50].id, a[2]);
}

export function replay(seed: number, log: Act[], untilS?: number): State {
  const st = newState(seed);
  for (const a of log) apply(st, a);
  const end = Math.min(RACE_S, untilS ?? st.t);
  if (end > st.t) step(st, end - st.t);
  return st;
}

/** The log on the wire (a table message is at most 20,000 characters): each action is its time since the one before in tenths
 *  of a second in base 36, then one sign: "." tap, "*" serve, "!" rush, A–G buy a machine, M–Q a shop upgrade, and moves are
 *  "~" + the machine's index + the place (0–6). */
const SIGN: Record<number, string> = { [TAP]: ".", [SERVE]: "*", [RUSH]: "!" };
for (let i = 0; i < NM; i++) SIGN[10 + i] = String.fromCharCode(65 + i);
for (let i = 0; i < UPS.length; i++) SIGN[30 + i] = String.fromCharCode(77 + i);
const CODE: Record<string, number> = Object.fromEntries(Object.entries(SIGN).map(([c, ch]) => [ch, Number(c)]));

export function encodeAct(a: Act, prevT: number): string {
  const dt = (a[0] - prevT).toString(36);
  if (a[1] >= 50) return dt + "~" + (a[1] - 50) + Math.max(0, Math.min(9, Math.round(a[2] ?? 0)));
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
      const m = Number(str[i + 1]), to = Number(str[i + 2]);
      if (!(m >= 0 && m < NM) || !(to >= 0 && to < NM)) return null;
      out.push([t, 50 + m, to]);
      i += 3;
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
    if (c >= 50 && (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= NM)) return false;
    last = t;
  }
  return true;
}
