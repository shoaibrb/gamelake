/** XP needed to go from level L to L+1 grows gently. */
export function xpForLevel(level: number) {
  return 150 + (level - 1) * 90;
}

export function levelFromXp(xp: number): { level: number; into: number; need: number } {
  let level = 1;
  let rest = xp;
  while (rest >= xpForLevel(level)) {
    rest -= xpForLevel(level);
    level++;
  }
  return { level, into: rest, need: xpForLevel(level) };
}
