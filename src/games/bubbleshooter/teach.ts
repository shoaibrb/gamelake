/**
 * "Teach me" for Bubble Shooter: Hops tries every aim (straight and off a wall) with the bubble in the
 * launcher and with the next one, plays each shot out with the engine's own trace + shoot, and picks the
 * one that clears the most (dropping hanging bubbles counts double), then names the idea behind it.
 */
import { clampAngle, count, lowestRow, neighbours, shoot, trace, type Cell, type State } from "./engine";

export type BubbleLesson = {
  kind:
    | "drop" // pop a small link and everything hanging below falls
    | "group" // make a group of 3+ of your colour
    | "bounce" // the shot only works off the wall
    | "swap" // the next bubble has a better spot: swap first
    | "pair" // nothing pops: park it next to its colour for later
    | "park"; // no match anywhere: put it where it does least harm
  angle: number;
  cell: Cell;
  /** Bubble colour the shot uses. */
  colour: number;
  popped: number;
  dropped: number;
  /** The shot bounces off a side wall. */
  bounce: boolean;
  /** Shoot the next bubble instead (swap first). */
  swap: boolean;
};

type Shot = { angle: number; cell: Cell; bounce: boolean; popped: number; dropped: number; touch: number; score: number };

const STEPS = 321;
const MAX = (80 * Math.PI) / 180;

/** Same-coloured neighbours the bubble would touch at this cell. */
function touching(s: State, cell: Cell, colour: number): number {
  return neighbours(cell.r, cell.c).filter((n) => s.grid[n.r][n.c] === colour).length;
}

/** Every distinct landing cell (with the most central aim that reaches it) for the current grid. */
function aims(s: State): { angle: number; cell: Cell; bounce: boolean }[] {
  const byCell = new Map<string, { angle: number; cell: Cell; bounce: boolean; run: number[] }>();
  for (let i = 0; i < STEPS; i++) {
    const a = clampAngle(-MAX + (2 * MAX * i) / (STEPS - 1));
    const t = trace(s.grid, s.drops, a);
    if (!t.cell) continue;
    const k = `${t.cell.r},${t.cell.c}`;
    const bounce = t.path.length > 2;
    const cur = byCell.get(k);
    // prefer a straight shot over a bounce to the same cell
    if (!cur || (cur.bounce && !bounce)) byCell.set(k, { angle: a, cell: t.cell, bounce, run: [a] });
    else if (cur.bounce === bounce) cur.run.push(a);
  }
  // aim at the middle of each window of angles, so a small wobble still lands there
  return [...byCell.values()].map((v) => {
    const mid = v.run[Math.floor(v.run.length / 2)];
    const t = trace(s.grid, s.drops, mid);
    const same = t.cell && t.cell.r === v.cell.r && t.cell.c === v.cell.c;
    return { angle: same ? mid : v.angle, cell: v.cell, bounce: v.bounce };
  });
}

function play(s: State, colour: number, a: { angle: number; cell: Cell; bounce: boolean }): Shot {
  const sim: State = { ...s, grid: s.grid.map((r) => [...r]), mods: s.mods.map((r) => [...r]), level: { ...s.level, goal: { ...s.level.goal } }, cur: colour, saved: null };
  const res = shoot(sim, a.cell);
  const touch = touching(s, a.cell, colour);
  let score = res.popped.length * 10 + res.dropped.length * 22;
  if (!res.popped.length) {
    // a pair now is a group next time; a bubble in the wrong place costs height
    score = touch * 6 - (a.cell.r + s.drops) * 1.5;
    // don't bury a colour under another (cells below bubbles of other colours)
    score -= neighbours(a.cell.r, a.cell.c).filter((n) => n.r < a.cell.r && s.grid[n.r][n.c] >= 0 && s.grid[n.r][n.c] !== colour).length * 2;
  }
  if (sim.over === "won") score += 1000;
  if (sim.over === "lost") score -= 1000;
  // close to the line: height matters more
  if (lowestRow(sim.grid) + sim.drops >= 9) score -= 15;
  return { ...a, popped: res.popped.length, dropped: res.dropped.length, touch, score };
}

function bestFor(s: State, colour: number): Shot | null {
  let best: Shot | null = null;
  for (const a of aims(s)) {
    const sh = play(s, colour, a);
    // ties go to a straight shot: easier to hit
    if (!best || sh.score > best.score + 1e-9 || (Math.abs(sh.score - best.score) < 1e-9 && best.bounce && !sh.bounce)) best = sh;
  }
  return best;
}

/** The shot Hops suggests and why. Null when there's nothing to shoot at. */
export function teach(s: State): BubbleLesson | null {
  if (s.over || !count(s.grid) || s.cur >= 20) return null;
  const now = bestFor(s, s.cur);
  if (!now) return null;
  const alt = s.next !== s.cur ? bestFor(s, s.next) : null;
  // swap only when the next bubble does clearly better (it isn't lost: the current one becomes next)
  const useAlt = !!alt && alt.popped > 0 && alt.score > now.score + 15;
  const pick = useAlt ? alt! : now;
  const colour = useAlt ? s.next : s.cur;
  const base = { angle: pick.angle, cell: pick.cell, colour, popped: pick.popped, dropped: pick.dropped, bounce: pick.bounce, swap: useAlt };
  if (useAlt) return { ...base, kind: "swap" };
  if (pick.dropped > 0) return { ...base, kind: "drop" };
  if (pick.popped > 0) {
    // is there a straight shot that does as well? if not, the wall made it possible
    if (pick.bounce) return { ...base, kind: "bounce" };
    return { ...base, kind: "group" };
  }
  return { ...base, kind: pick.touch > 0 ? "pair" : "park" };
}

