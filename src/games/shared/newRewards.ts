import { REWARDS, unlockedBetween, type Reward } from "@/lib/rewards";
import { levelFromXp, recentEventUnlocks } from "./profile";

// Kept apart from RewardUnlock so the end card's unlock (its art, words in 12 languages and sounds) loads only when a
// round unlocks something: GameShell needs just this list on every game page (speed budget, 3 Dec 2026).
/** Rewards a finished game just unlocked: by the level it reached, or by the badges it earned. Wearables first. */
export function newRewards(xpNow: number, xpGained: number, badges: string[]): Reward[] {
  const before = levelFromXp(Math.max(0, xpNow - xpGained)).level;
  const now = levelFromXp(xpNow).level;
  const got = [...recentEventUnlocks(), ...unlockedBetween(before, now), ...REWARDS.filter((x) => "ach" in x.unlock && badges.includes(x.unlock.ach))];
  // limited (event) prizes first, then wearables, titles last
  return got.sort((a, b) => Number(!a.limited) - Number(!b.limited) || Number(a.kind === "title") - Number(b.kind === "title"));
}

