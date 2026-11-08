/**
 * Brick Breaker's endless levels (Nov 2026). Levels 1–5 of each difficulty are the hand-made ones in
 * ./levels; from level 6 on they are generated from the difficulty and the level number, so level n is
 * the same for everyone. Each one is a mirrored shape with bands of colour, and the further you go the
 * more rows, steel, crystal, TNT, cages, walls and moving bricks it gets, and the ball is a little faster.
 * Every 10th level is a boss. Goals: clear the board, free the turtles, collect the coins, beat the boss,
 * or reach a score. Pure (no browser APIs), like the engine.
 */
import { BASE, BOSS_HIT, CLEAR_BONUS, hashStr, parseLevel, rngOf, type Diff } from "./engine";
import { LEVELS, type LevelDef } from "./levels";

export const HAND = 5;
const SHAPES = ["full", "pyramid", "vee", "diamond", "heart", "stripes", "checker", "frame", "columns", "wave", "cross", "arch"] as const;
type Shape = (typeof SHAPES)[number];

/** Is cell (r, half-col cm 0..5 counted from the edge) part of the shape? R = rows in the pattern. */
function inShape(shape: Shape, r: number, cm: number, R: number): boolean {
  const d = 5 - cm; // 0 at the centre … 5 at the edge
  const mid = (R - 1) / 2;
  switch (shape) {
    case "full":
      return true;
    case "pyramid":
      return d <= ((r + 1) * 6) / R;
    case "vee":
      return d >= 5 - ((r + 1) * 6) / R + 0.5 || r === 0;
    case "diamond":
      return d + (Math.abs(r - mid) * 6) / R <= 5;
    case "heart": {
      const x = ((d + 0.5) / 6) * 1.25;
      const y = 1.15 - (r / Math.max(1, R - 1)) * 2.3;
      const a = x * x + y * y - 1;
      return a * a * a - x * x * y * y * y <= 0;
    }
    case "stripes":
      return r % 2 === 0;
    case "checker":
      return (r + cm) % 2 === 0;
    case "frame":
      return r === 0 || r === R - 1 || d === 5 || (d <= 1 && r > 1 && r < R - 2);
    case "columns":
      return cm % 3 !== 2;
    case "wave":
      return Math.abs(r - (mid + Math.sin(cm * 0.95) * (R / 3))) < 1.6;
    case "cross":
      return d <= 1 || Math.abs(r - mid) < 1;
    case "arch":
      return r < 2 || d >= 4;
  }
}

const tierOf = (n: number) => Math.min(1, Math.max(0, (n - HAND) / 45));
const DIFF_ADD: Record<Diff, number> = { easy: 0, medium: 0.08, hard: 0.16 };

/** Build one generated level from a random source. */
function build(rand: () => number, n: number, diff: Diff): LevelDef {
  const pick = <T,>(l: readonly T[]) => l[Math.floor(rand() * l.length)];
  const lvl = tierOf(n);
  const add = DIFF_ADD[diff];
  const speedK = 1 + Math.min(0.15, Math.max(0, n - HAND) * 0.004);
  const boss = n % 10 === 0;

  // the pattern: left half, mirrored at the end
  const R = boss ? 3 + Math.floor(rand() * 2) : Math.min(11, 5 + Math.floor(lvl * 4) + Math.floor(rand() * 3));
  let shape: Shape = pick(SHAPES);
  if (boss && (shape === "frame" || shape === "heart")) shape = "checker";
  const scheme = Math.floor(rand() * 3); // colour by row, by column or by ring
  const cols = [...Array(6).keys()].map((i) => "abcdef"[i]).sort(() => rand() - 0.5).slice(0, 2 + Math.floor(rand() * 3));
  const half: string[][] = [];
  for (let r = 0; r < R; r++) {
    const line: string[] = [];
    for (let cm = 0; cm < 6; cm++) {
      if (!inShape(shape, r, cm, R)) {
        line.push(".");
        continue;
      }
      const band = scheme === 0 ? r : scheme === 1 ? cm : 5 - cm + r;
      let ch = cols[band % cols.length];
      const k = rand();
      if (k < 0.04 + lvl * 0.14 + add * 0.6) ch = "S";
      else if (n >= 8 && k < 0.06 + lvl * 0.24 + add) ch = "I";
      line.push(ch);
    }
    half.push(line);
  }
  const cells = () => {
    const out: [number, number][] = [];
    half.forEach((l, r) => l.forEach((ch, c) => ch !== "." && out.push([r, c])));
    return out;
  };
  const place = (ch: string, count: number, pred: (r: number, c: number) => boolean = () => true) => {
    const free = cells().filter(([r, c]) => /[a-fSI]/.test(half[r][c]) && pred(r, c));
    let put = 0;
    while (put < count && free.length) {
      const [r, c] = free.splice(Math.floor(rand() * free.length), 1)[0];
      half[r][c] = ch;
      put++;
    }
    return put;
  };

  // the goal, and the specials it needs (each one placed in the half is mirrored, so it counts twice)
  let goal: LevelDef["goal"] = "clear";
  if (boss) goal = "boss";
  else {
    const g = rand();
    if (n >= 9 && g < 0.2) goal = "turtles";
    else if (n >= 7 && g < 0.38) goal = "coins";
    else if (n >= 8 && g < 0.5) goal = "score";
  }
  if (goal === "turtles") place("C", 2 + Math.floor(rand() * 2));
  else if (n >= 11 && rand() < 0.3) place("C", 1);
  place("G", goal === "coins" ? 2 + Math.floor(rand() * 2) : rand() < 0.6 ? 1 : 0);
  if (n >= 7) place("T", Math.min(3, 1 + Math.floor(rand() * 1.6 + lvl * 1.5)), (r) => r > 0);

  // walls: a few in the bottom row of the pattern, never two side by side (the ball always gets through)
  if (!boss && n >= 12 && rand() < 0.25 + lvl * 0.3) {
    const r = R - 1;
    for (let c = rand() < 0.5 ? 0 : 1; c < 5; c += 2 + Math.floor(rand() * 2)) if (half[r][c] !== "." && rand() < 0.7) half[r][c] = "#";
  }

  let rows = half.map((l) => l.join("") + [...l].reverse().join(""));
  // moving bricks: a row of them under the pattern
  if (!boss && n >= 10 && rand() < 0.3 + lvl * 0.35) {
    const c = 1 + Math.floor(rand() * 3);
    const d = String(1 + Math.floor(rand() * 6));
    const l = Array(6).fill(".");
    l[c] = d;
    rows.push("............", l.join("") + [...l].reverse().join(""));
  }
  // never an empty level, and room for the ball above
  if (rows.join("").replace(/[.#]/g, "").length < 10) rows = ["aaaaaaaaaaaa", "bbbbbbbbbbbb", ...rows];
  if (boss) {
    const bossHp = Math.min(44, (diff === "easy" ? 10 : diff === "medium" ? 14 : 18) + Math.floor(n / 10) * (diff === "easy" ? 2 : 3));
    rows = ["............", "....B.......", "............", "............", "............", ...rows];
    return { rows, goal, bossHp, speedK };
  }
  rows = ["............", ...rows];
  const def: LevelDef = { rows, goal, speedK };
  const bricks = parseLevel(def);
  if (goal === "turtles" && !bricks.some((b) => b.kind === "cage")) def.goal = "clear";
  if (goal === "coins" && !bricks.some((b) => b.kind === "gold")) def.goal = "clear";
  if (goal === "score") def.score = Math.max(300, Math.round((rawPoints(def) * 0.9) / 50) * 50);
  return def;
}

/** Points a level is worth with no combo (every breakable brick once, plus the clear bonus). */
export function rawPoints(def: LevelDef): number {
  return (
    parseLevel(def).reduce((a, b) => a + (b.kind === "boss" ? BASE.boss + BOSS_HIT * b.max : BASE[b.kind]), 0) + CLEAR_BONUS
  );
}

/** Level n (1, 2, …) of a difficulty. */
export function makeLevel(diff: Diff, n: number): LevelDef {
  if (n <= HAND) return LEVELS[diff][n - 1];
  return build(rngOf(hashStr(`brickbreaker-${diff}-${n}`)), n, diff);
}

/** The Daily level from a date key: a generated level at about level 18 of Medium (no boss). */
export function makeDaily(key: string): LevelDef {
  const rand = rngOf(hashStr(`brickbreaker-daily-${key}`));
  const n = 14 + Math.floor(rand() * 8);
  return build(rand, n % 10 === 0 ? n + 1 : n, "medium");
}

/** Stars for a level: 3 with no ball lost, 2 with one lost, 1 for reaching the goal at all. */
export const starsFor = (won: boolean, lost: number) => (!won ? 0 : lost <= 0 ? 3 : lost === 1 ? 2 : 1);

export const isBoss = (n: number) => n > HAND && n % 10 === 0;
