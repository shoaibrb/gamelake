import { newRun, raceScore, record, type Out, type Run, type Touch } from "../../../src/games/goalkeeper/engine";
import type { RacePlugin } from "./types";

/** A shot takes longer than this from one verdict to the next (walk back, run-up, flight); quicker is a script. */
const MIN_MS_PER_SHOT = 2400;
const OUTS: Out[] = ["goal", "spilled", "caught", "saved", "wide", "over", "post"];
const HOWS: Touch["how"][] = ["catch", "grab", "scoop", "fingertip", "parry", "block"];

type Sec = { seed: string };
type Mine = { run: Run; at: number };

/**
 * Goalkeeper with a friend (score race): the same shots for both from the table's seed, three goals and you're out. Each page
 * judges its own keeper (the save needs the 3D body), so the table checks what it can: one verdict per shot in order, no faster
 * than a shot can be taken, and it scores the run itself (saves first, then points) from those verdicts.
 */
export const goalkeeper: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = `gk-o-${Math.floor(rand() * 2 ** 31).toString(36)}`;
    return { secret: { seed }, pub: { seed } };
  },
  seat: (sec) => ({ run: newRun(sec.seed), at: 0 }),
  act(sec, mine, d, _locale, ms) {
    const m = mine ?? { run: newRun(sec.seed), at: 0 };
    if (m.run.done) return null;
    const x = d as { i?: unknown; out?: unknown; how?: unknown; corner?: unknown } | null;
    if (!x || x.i !== m.run.n || !OUTS.includes(x.out as Out)) return null;
    if (ms - m.at < (m.run.n === 0 ? MIN_MS_PER_SHOT * 0.6 : MIN_MS_PER_SHOT)) return null;
    const out = x.out as Out;
    const how = HOWS.includes(x.how as Touch["how"]) ? (x.how as Touch["how"]) : null;
    // only saves have a touch worth points; a "caught" needs a holding touch
    const held = how === "catch" || how === "grab" || how === "scoop";
    if (out === "caught" && !held) return null;
    const touch = how && (out === "caught" || out === "saved") ? { how, part: "hand" as const, speed: 0 } : null;
    const run = record(m.run, { out, touch, corner: x.corner === true && (out === "caught" || out === "saved") });
    return { mine: { run, at: ms }, score: raceScore(run), pct: Math.min(99, run.goals * 33), ...(run.done ? { done: true } : {}) };
  },
  view: (_sec, mine) => ({ n: mine.run.n, saves: mine.run.saves, goals: mine.run.goals, points: mine.run.points }),
};
