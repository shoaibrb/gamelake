/** Filler / rival skill bands, kept apart from persona.ts so pages that only record results (vs.ts → rivalSkill.ts) don't load
 * every country's name list. */
type Rand = () => number;

/**
 * How well a filler plays follows the level on its badge (Shoaib approved the scale, 30 Nov 2026), so a beginner-looking
 * opponent plays like one. Bands: 0 Easy (Lv 1–5), 1 Easy+ (6–12), 2 Medium (13–20), 3 Medium+ (21–30), 4 Hard (31+).
 * Which band someone meets comes from their own record in that game (tables/src/skill.ts), never from the game in play.
 */
export type Band = 0 | 1 | 2 | 3 | 4;
export const BAND_LEVELS: readonly [number, number][] = [[1, 5], [6, 12], [13, 20], [21, 30], [31, 40]];
export const MEDIUM_BAND: Band = 2;

export function bandOfLevel(level: number): Band {
  for (let b = BAND_LEVELS.length - 1; b > 0; b--) if (level >= BAND_LEVELS[b][0]) return b as Band;
  return 0;
}

/** A level inside `band` (new players: `lo`/`hi` narrow it, e.g. 1–8). */
export function levelIn(rand: Rand, band: Band, lo?: number, hi?: number): number {
  const [a, b] = [lo ?? BAND_LEVELS[band][0], hi ?? BAND_LEVELS[band][1]];
  return a + Math.floor(rand() * (b - a + 1));
}

/** The game's own Easy/Medium/Hard for one move of a filler in `band`: the in-between bands mix their neighbours. */
export function moveLevel(band: Band, rand: Rand): "easy" | "medium" | "hard" {
  if (band <= 0) return "easy";
  if (band === 1) return rand() < 0.4 ? "easy" : "medium";
  if (band === 2) return "medium";
  if (band === 3) return rand() < 0.5 ? "hard" : "medium";
  return "hard";
}

/** Which band someone meets: "new" (Lv 1–8) under 3 games, else by win rate over their last 10 (newest first: 1 a
 *  win, 0.5 a draw, 0 a loss), one band lower after three losses in a row. Shared by the tables and the browser. */
export type FillPick = Band | "new";
export function bandOf(res: number[]): FillPick {
  if (res.length < 3) return "new";
  const w = res.reduce((a, b) => a + b, 0) / res.length;
  let b = w >= 0.8 ? 4 : w >= 0.6 ? 3 : w >= 0.4 ? 2 : w >= 0.2 ? 1 : 0;
  if (res[0] === 0 && res[1] === 0 && res[2] === 0) b = Math.max(0, b - 1);
  return b as Band;
}

/** A filler's level for a pick: Lv 1–8 when new, else anywhere in the band. */
export const levelForPick = (rand: Rand, pick: FillPick) => (pick === "new" ? levelIn(rand, 0, 1, 8) : levelIn(rand, pick));
