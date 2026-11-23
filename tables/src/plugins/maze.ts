import { MAX_STEPS_PER_S, SHARED_SIZE, makeMaze, progress, walk, type Maze } from "../../../src/games/maze/engine";
import type { RacePlugin } from "./types";

type Mine = { at: number };

/** One maze per seed, built once and kept in memory (every report is walked against it). */
const built = new Map<number, Maze>();
function mazeOf(seed: number): Maze {
  let m = built.get(seed);
  if (!m) {
    if (built.size > 200) built.clear();
    m = makeMaze(seed, SHARED_SIZE);
    built.set(seed, m);
  }
  return m;
}

/**
 * Maze Challenge: both players get the same Normal maze. The browser sends its trail: the way from the start to where it
 * stands now (N E S W letters; a maze has one way between two cells, so stepping back shortens it). The table walks it
 * from the start, refuses a step through a hedge or a trail longer than `MAX_STEPS_PER_S` allows for the time gone, and
 * the first to reach the moon gate wins. Sending the whole trail every time means a lost report never breaks the next.
 */
export const maze: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 2 ** 31);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ at: 0 }),
  act(sec, _mine, d, _locale, ms) {
    const trail = (d as { m?: unknown } | null)?.m;
    if (typeof trail !== "string" || trail.length > 400) return null;
    if (trail.length > 4 + (ms / 1000) * MAX_STEPS_PER_S) return null;
    const m = mazeOf(sec.seed);
    const at = walk(m, trail);
    if (at < 0) return null;
    return { mine: { at }, pct: progress(m, at), ...(at === m.exit ? { done: true } : {}) };
  },
  view: (_sec, mine) => mine,
};
