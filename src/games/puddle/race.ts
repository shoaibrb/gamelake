/**
 * Puddle to Sea Challenge: both people start a fresh valley at the same moment and rain for 3 minutes; most drops wins.
 * The page keeps a log of what it did (taps, buys, the storm) with the time of each, and sends the whole log; the table
 * replays the new part with the same engine (shared with tables/src/plugins/puddle.ts). Never imports three.js.
 */
import { SIGHTS, SOURCES, buyCloud, buySight, buySource, newState, step, storm, tap, type State } from "./engine";

export const RACE_S = 180;

/** A copy that can step on its own. */
export const clone = (x: State): State => ({ ...x, lv: { ...x.lv }, sights: x.sights.slice(), found: x.found.slice() });
/** The most taps a second a person could keep up (with room to spare). */
export const MAX_TAPS_PER_S = 16;

/** One action: [tenths of a second since the start, code]. Codes: 0 tap, 1 cloud, 2 storm, 10+i source i, 30+i sight i. */
export type Act = [number, number];
export const TAP = 0, CLOUD = 1, STORM = 2;
export const sourceCode = (i: number) => 10 + i;
export const sightCode = (i: number) => 30 + i;

/** Apply one action (after stepping to its time). Taps always count; a buy that can't be afforded is skipped. */
export function apply(st: State, a: Act) {
  const t = a[0] / 10;
  if (t > st.t) step(st, t - st.t);
  const c = a[1];
  if (c === TAP) tap(st);
  else if (c === CLOUD) buyCloud(st);
  else if (c === STORM) storm(st);
  else if (c >= 10 && c < 10 + SOURCES.length) buySource(st, SOURCES[c - 10].id);
  else if (c >= 30 && c < 30 + SIGHTS.length) buySight(st, SIGHTS[c - 30].id);
}

/** A whole race from its log, stepped to `untilS` (no further than the race's end). */
export function replay(seed: number, log: Act[], untilS?: number): State {
  const st = newState(seed);
  for (const a of log) apply(st, a);
  const end = Math.min(RACE_S, untilS ?? st.t);
  if (end > st.t) step(st, end - st.t);
  return st;
}

/** The log on the wire (a table message is at most 20,000 characters): each action is its time since the one before in tenths
 *  of a second, in base 36, then one sign for what it was: "." tap, "!" cloud, "*" storm, A–I a source, J–R a sight. */
const SIGN: Record<number, string> = { [TAP]: ".", [CLOUD]: "!", [STORM]: "*" };
for (let i = 0; i < 9; i++) {
  SIGN[10 + i] = String.fromCharCode(65 + i);
  SIGN[30 + i] = String.fromCharCode(74 + i);
}
const CODE: Record<string, number> = Object.fromEntries(Object.entries(SIGN).map(([c, ch]) => [ch, Number(c)]));
export function encodeAct(a: Act, prevT: number): string {
  return (a[0] - prevT).toString(36) + SIGN[a[1]];
}
/** The actions in `str`, timed from `fromT`; null if anything in it is not a well-formed action. */
export function decodeLog(str: string, fromT = 0): Act[] | null {
  const out: Act[] = [];
  let t = fromT, num = "";
  for (const ch of str) {
    if ((ch >= "0" && ch <= "9") || (ch >= "a" && ch <= "z")) {
      num += ch;
      if (num.length > 4) return null;
      continue;
    }
    const c = CODE[ch];
    if (c === undefined || !num) return null;
    t += parseInt(num, 36);
    out.push([t, c]);
    num = "";
  }
  return num ? null : out;
}

/** A log is well formed: pairs of whole numbers, times never going back, known codes, inside the race. */
export function validLog(x: unknown, from = 0): x is Act[] {
  if (!Array.isArray(x)) return false;
  let last = from;
  for (const a of x) {
    if (!Array.isArray(a) || a.length !== 2) return false;
    const [t, c] = a as unknown[];
    if (typeof t !== "number" || typeof c !== "number" || !Number.isInteger(t) || !Number.isInteger(c)) return false;
    if (t < last || t > RACE_S * 10) return false;
    const ok = c === TAP || c === CLOUD || c === STORM || (c >= 10 && c < 10 + SOURCES.length) || (c >= 30 && c < 30 + SIGHTS.length);
    if (!ok) return false;
    last = t;
  }
  return true;
}
