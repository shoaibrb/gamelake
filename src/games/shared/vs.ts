import { loadProfile, recordGame, type Profile } from "./profile";
import { noteRival } from "./rivalSkill";

export type VsMode = "easy" | "medium" | "hard" | "2p";
/** A vs game played at an online table against another person. */
export type AnyVsMode = VsMode | "online";
export type Tally = { w: number; l: number; d: number };

export function readTally(game: string): Tally {
  try {
    const raw = localStorage.getItem(`gl-${game}-tally`);
    if (raw) return { w: 0, l: 0, d: 0, ...(JSON.parse(raw) as Partial<Tally>) };
  } catch {
    /* storage unavailable */
  }
  return { w: 0, l: 0, d: 0 };
}

export function writeTally(game: string, t: Tally) {
  try {
    localStorage.setItem(`gl-${game}-tally`, JSON.stringify(t));
  } catch {
    /* storage unavailable */
  }
}

const MULT: Record<AnyVsMode, number> = { easy: 1, medium: 2, hard: 4, "2p": 1, online: 3 };

/**
 * Apply a finished vs-Hops game to the profile and tally. `practice`: coached by "Teach me", so it
 * earns a little XP but stays off the tally, best scores and leaderboards.
 */
export function finishVs(game: string, mode: AnyVsMode, result: "won" | "lost" | "draw", profile: Profile | null, practice = false) {
  const p = profile ?? loadProfile();
  // online results pick the level of the next rival or filler-like opponent this browser shows (rivalSkill.ts)
  if (mode === "online" && !practice) noteRival(game, result);
  const score = result === "won" ? 300 * MULT[mode] : result === "draw" ? 80 * MULT[mode] : 0;
  // A 2-player game still earns a little XP, but doesn't count as a win against Hops.
  const r = recordGame(p, { won: result === "won" || (mode === "2p" && result !== "draw"), score, difficulty: `${game}-${mode}`, practice });
  if (result === "draw" && mode !== "2p") {
    // a draw shouldn't break a streak as harshly as a loss: give back what recordGame took
    p.xp += 10;
  }
  const tally = readTally(`${game}-${mode}`);
  if (practice) return { profile: { ...p }, xp: r.xpGained, hats: r.newHats, leveled: r.leveledUp, tally };
  if (result === "won") tally.w++;
  else if (result === "lost") tally.l++;
  else tally.d++;
  writeTally(`${game}-${mode}`, tally);
  return { profile: { ...p }, xp: r.xpGained, hats: r.newHats, leveled: r.leveledUp, tally };
}
