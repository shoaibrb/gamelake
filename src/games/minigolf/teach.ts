/**
 * Hops' caddie brain, used for "Teach me" and by the course checker (par and solvability tests):
 * try many putts with the real physics, keep the ones that still work when the aim or power is a little
 * off, and pick the one that leaves the fewest strokes. Then say why, in plain words.
 */
import {
  ANG,
  COLS,
  K,
  POW,
  ROWS,
  level,
  roll,
  type Level,
  type Roll,
  type Shot,
} from "./engine";

/** Walking distance (in tiles) from every tile to the cup, around walls and water. Sand counts extra. */
export function distField(lv: Level): Float64Array {
  const n = COLS * ROWS;
  const d = new Float64Array(n).fill(Infinity);
  const ok = (c: number, r: number) =>
    c >= 0 &&
    r >= 0 &&
    c < COLS &&
    r < ROWS &&
    (lv.kind[r * COLS + c] === K.Fair || lv.kind[r * COLS + c] === K.Sand);
  const start = Math.floor(lv.cup.y) * COLS + Math.floor(lv.cup.x);
  d[start] = 0;
  const done = new Uint8Array(n);
  for (;;) {
    let best = -1;
    for (let i = 0; i < n; i++)
      if (!done[i] && d[i] < Infinity && (best < 0 || d[i] < d[best])) best = i;
    if (best < 0) break;
    done[best] = 1;
    const c = best % COLS;
    const r = Math.floor(best / COLS);
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const cc = c + dc;
        const rr = r + dr;
        if (!ok(cc, rr)) continue;
        // no cutting a corner past a wall or water
        if (dr && dc && (!ok(c + dc, r) || !ok(c, r + dr))) continue;
        const j = rr * COLS + cc;
        const step = (dr && dc ? 1.414 : 1) * (lv.kind[j] === K.Sand ? 2.5 : 1);
        if (d[best] + step < d[j]) d[j] = d[best] + step;
      }
  }
  return d;
}

/** Strokes Hops expects from a resting spot: 1 for a short putt, more the further the walk to the cup. */
export function strokesFrom(
  lv: Level,
  field: Float64Array,
  x: number,
  y: number,
): number {
  const i = Math.floor(y) * COLS + Math.floor(x);
  const dx = x - lv.cup.x;
  const dy = y - lv.cup.y;
  const straight = Math.sqrt(dx * dx + dy * dy);
  const walk = Math.max(straight, field[i] ?? Infinity);
  if (!Number.isFinite(walk)) return 6;
  return 1 + Math.min(4, walk / 5.5) + (lv.kind[i] === K.Sand ? 0.4 : 0);
}

export type Candidate = Shot & {
  value: number;
  cupRate: number;
  waterRate: number;
};

export type SearchOpts = {
  /** Aim steps tried on the first sweep (spread round the full circle). */
  angles: number;
  /** Power steps tried on the first sweep. */
  powers: number;
  /** Ticks to try the shot at (moving logs and sails); the first is "now". */
  ticks: number[];
  /** How many of the best sweep shots to refine. */
  refine: number;
};

export const TEACH_OPTS = (lv: Level, tick: number): SearchOpts => {
  const moving = lv.logs.length + lv.mills.length > 0;
  return {
    angles: 144,
    powers: 11,
    ticks: moving ? [tick, tick + 40, tick + 90] : [tick],
    refine: 8,
  };
};

/** How good a shot is: the strokes it should leave (0 in the cup), averaged over the given ticks. */
function judge(
  lv: Level,
  field: Float64Array,
  x: number,
  y: number,
  a: number,
  p: number,
  ticks: number[],
  here: number,
) {
  let v = 0;
  let cup = 0;
  let water = 0;
  for (const t of ticks) {
    const r = roll(lv, x, y, { a, p, t });
    if (r.result === "cup") {
      cup++;
      // among putts that drop, the gentle, simple ones are easier to copy
      v +=
        0.03 * r.events.filter((e) => e.e === "wall" || e.e === "post").length +
        (0.12 * p) / POW;
    } else if (r.result === "water") {
      water++;
      v += 1 + here;
    } else v += strokesFrom(lv, field, r.x, r.y);
  }
  return {
    value: v / ticks.length,
    cupRate: cup / ticks.length,
    waterRate: water / ticks.length,
  };
}

/** The putt Hops would play from (x, y): good on its own and still good with a slightly shaky hand. */
export function bestShot(
  lv: Level,
  x: number,
  y: number,
  o: SearchOpts,
  field = distField(lv),
): Candidate {
  const it = bestShotSteps(lv, x, y, o, field);
  for (;;) {
    const n = it.next();
    if (n.done) return n.value;
  }
}

/** bestShot in small steps, so the browser can think between frames: yields every few dozen rolls. */
export function* bestShotSteps(
  lv: Level,
  x: number,
  y: number,
  o: SearchOpts,
  field = distField(lv),
): Generator<void, Candidate> {
  const here = strokesFrom(lv, field, x, y);
  const pow = (k: number) =>
    Math.round(POW * (0.12 + (0.88 * k) / (o.powers - 1)));
  const sweep: Candidate[] = [];
  for (let i = 0; i < o.angles; i++) {
    const a = Math.round((i * ANG) / o.angles);
    for (let k = 0; k < o.powers; k++) {
      const p = pow(k);
      sweep.push({
        a,
        p,
        t: o.ticks[0],
        ...judge(lv, field, x, y, a, p, o.ticks, here),
      });
    }
    yield;
  }
  sweep.sort((u, v) => u.value - v.value);
  // refine around the best few, then score every finalist by how its neighbours do (a shaky hand)
  const da = Math.round(ANG / o.angles / 2);
  const dp = Math.round(POW * 0.04);
  const seen = new Set<string>();
  const finals: Candidate[] = [];
  for (const c of sweep.slice(0, o.refine)) {
    for (let ia = -4; ia <= 4; ia++)
      for (let ip = -3; ip <= 3; ip++) {
        const a = (((c.a + Math.round((ia * da) / 2)) % ANG) + ANG) % ANG;
        const p = Math.max(20, Math.min(POW, c.p + ip * dp));
        const key = `${a},${p}`;
        if (seen.has(key)) continue;
        seen.add(key);
        finals.push({
          a,
          p,
          t: o.ticks[0],
          ...judge(lv, field, x, y, a, p, o.ticks, here),
        });
      }
    yield;
  }
  finals.sort((u, v) => u.value - v.value);
  let best: Candidate | null = null;
  let bestScore = Infinity;
  // a shaky hand: about 2° of aim and 4% of power either way
  const jitter = [
    [0, 0],
    [-16, 0],
    [16, 0],
    [0, -40],
    [0, 40],
  ];
  for (const c of finals.slice(0, 14)) {
    let s = 0;
    for (const [ja, jp] of jitter) {
      const a = (c.a + ja + ANG) % ANG;
      const p = Math.max(20, Math.min(POW, c.p + jp));
      s +=
        ja || jp ? judge(lv, field, x, y, a, p, o.ticks, here).value : c.value;
    }
    s /= jitter.length;
    yield;
    if (s < bestScore) {
      bestScore = s;
      best = c;
    }
  }
  return best ?? sweep[0];
}

/* ---------------- the lesson: what Hops says about his shot ---------------- */

export type Power = "soft" | "medium" | "firm" | "full";
export type Side = "left" | "right" | "top" | "bottom";
export type Lesson = {
  shot: Shot;
  kind: "direct" | "bank" | "post" | "layup";
  power: Power;
  side?: Side;
  /** What the ball goes past or through on its way. */
  via?: "log" | "mill" | "slope" | "sand" | "dock" | "corner";
  /** Logs or sails are in the way part of the time: wait for the gap. */
  timing: boolean;
  /** The predicted roll, for the dotted line. */
  roll: Roll;
};

export const powerWord = (p: number): Power =>
  p < 0.3 * POW
    ? "soft"
    : p < 0.55 * POW
      ? "medium"
      : p < 0.85 * POW
        ? "firm"
        : "full";

/** Teach me: Hops' shot from where the ball rests, and the reason for it. */
export function teach(lv: Level, x: number, y: number, tick: number): Lesson {
  const it = teachSteps(lv, x, y, tick);
  for (;;) {
    const n = it.next();
    if (n.done) return n.value;
  }
}

/** teach in small steps (see bestShotSteps). */
export function* teachSteps(
  lv: Level,
  x: number,
  y: number,
  tick: number,
): Generator<void, Lesson> {
  const field = distField(lv);
  const c: Candidate = yield* bestShotSteps(
    lv,
    x,
    y,
    TEACH_OPTS(lv, tick),
    field,
  );
  const r = roll(lv, x, y, { a: c.a, p: c.p, t: tick }, true);
  const cupNow = r.result === "cup";
  const bounce = r.events.find((e) => e.e === "wall");
  const post = r.events.find((e) => e.e === "post");
  const firstHit = r.events.find((e) => e.e === "wall" || e.e === "post");
  const kind: Lesson["kind"] =
    !cupNow && c.cupRate < 0.5
      ? "layup"
      : post && firstHit === post
        ? "post"
        : bounce
          ? "bank"
          : "direct";
  let side: Side | undefined;
  if (bounce) {
    // the wall's normal points back at the ball: a normal pointing right means a wall on the left
    side =
      Math.abs(bounce.nx) >= Math.abs(bounce.ny)
        ? bounce.nx > 0
          ? "left"
          : "right"
        : bounce.ny > 0
          ? "top"
          : "bottom";
  }
  return {
    shot: { a: c.a, p: c.p, t: tick },
    kind,
    power: powerWord(c.p),
    side,
    via: viaOf(lv, r),
    timing:
      lv.logs.length + lv.mills.length > 0 && c.cupRate < 1 && c.cupRate > 0,
    roll: r,
  };
}

/** The most interesting thing the ball passes on its way. */
function viaOf(lv: Level, r: Roll): Lesson["via"] {
  const path = r.path;
  if (!path) return undefined;
  const n = path.length / 2;
  let slope = false;
  let dock = false;
  let nearSand = false;
  for (let k = 0; k < n; k += 4) {
    const x = path[k * 2];
    const y = path[k * 2 + 1];
    for (const l of lv.logs) {
      const lo = Math.min(l.y0, l.y1) - 0.5;
      const hi = Math.max(l.y0, l.y1) + 0.5;
      const xl = Math.min(l.x0, l.x1) - l.len / 2;
      const xh = Math.max(l.x0, l.x1) + l.len / 2;
      if (y > lo && y < hi && x > xl && x < xh) return "log";
    }
    for (const m of lv.mills) {
      const dx = x - m.x;
      const dy = y - m.y;
      if (dx * dx + dy * dy < m.len * m.len) return "mill";
    }
    const i = Math.floor(y) * COLS + Math.floor(x);
    if (lv.slope[i]) slope = true;
    if (lv.surf[i] === 1 && lv.base !== "dock") dock = true;
    for (const [dc, dr] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const c = Math.floor(x) + dc;
      const rr = Math.floor(y) + dr;
      if (
        c >= 0 &&
        rr >= 0 &&
        c < COLS &&
        rr < ROWS &&
        lv.kind[rr * COLS + c] === K.Sand
      )
        nearSand = true;
    }
  }
  if (slope) return "slope";
  if (nearSand) return "sand";
  if (dock) return "dock";
  return undefined;
}

/** Hops' suggestion for the tee of a hole id (handy in tests). */
export const teachTee = (id: string, tick = 0) => {
  const lv = level(id);
  return teach(lv, lv.tee.x, lv.tee.y, tick);
};
