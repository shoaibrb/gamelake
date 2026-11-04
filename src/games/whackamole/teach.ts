import type { TipKind } from "./strings";
import type { State } from "./engine";

/** How far ahead (ms) Hops looks for the next mole to rise. */
const LOOK_AHEAD = 1100;

export type Tip = {
  kind: TipKind;
  /** The hole to tap (or to get ready over). */
  hole: number | null;
  /** Holes with the turtle in them: don't tap. */
  warn: number[];
};

/**
 * Hops' coaching for the field at game time `t`: the mole to tap now (the golden one first, then
 * whichever will hide first), or the next hole a mole will rise from, and any turtle to leave alone.
 */
export function coach(st: State, t: number): Tip | null {
  const up = st.open
    .map((i) => ({ i, p: st.pops[i] }))
    .filter(({ p }) => t >= p.at && t <= p.at + p.dur);
  const warn = up.filter(({ p }) => p.kind === "turtle").map(({ p }) => p.hole);
  const moles = up
    .filter(({ p }) => p.kind !== "turtle" && t + 40 < p.at + p.dur)
    .sort((a, b) => a.p.at + a.p.dur - (b.p.at + b.p.dur));
  const gold = moles.find(({ p }) => p.kind === "gold");
  if (gold) return { kind: "gold", hole: gold.p.hole, warn };
  if (moles.length >= 2) return { kind: "two", hole: moles[0].p.hole, warn };
  if (moles.length === 1)
    return {
      kind: warn.length ? "turtle" : "next",
      hole: moles[0].p.hole,
      warn,
    };
  // nothing to tap yet: the next mole that will rise (turtles are skipped, with a warning)
  let nextTurtle = -1;
  for (let k = st.next; k < st.pops.length; k++) {
    const p = st.pops[k];
    if (p.at > t + LOOK_AHEAD) break;
    if (p.kind === "turtle") {
      if (nextTurtle < 0) nextTurtle = p.hole;
      continue;
    }
    return {
      kind: warn.length ? "turtle" : p.kind === "gold" ? "gold" : "next",
      hole: p.hole,
      warn,
    };
  }
  if (warn.length || nextTurtle >= 0)
    return {
      kind: "turtle",
      hole: null,
      warn: warn.length ? warn : [nextTurtle],
    };
  return null;
}
