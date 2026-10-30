/**
 * The player's local profile: XP, level, streaks, hats. Stored on the device
 * now; the same shape will sync to an account later.
 */
export type Hat = "none" | "party" | "shades" | "crown" | "snorkel" | "wizard";

export type Profile = {
  /** Stable anonymous ID for this device, so progress can be attached to an account later. */
  id: string;
  xp: number;
  wins: number;
  losses: number;
  streak: number;
  bestStreak: number;
  hats: Hat[];
  hat: Hat;
  /** Daily challenge: last completed day key and the running streak of days. */
  dailyLast: string | null;
  dailyStreak: number;
  dailyBestStreak: number;
  /** Best score per difficulty. */
  bestScore: Record<string, number>;
};

const KEY = "gl-profile";

function newId() {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

const fresh = (): Profile => ({
  id: newId(),
  xp: 0,
  wins: 0,
  losses: 0,
  streak: 0,
  bestStreak: 0,
  hats: ["none"],
  hat: "none",
  dailyLast: null,
  dailyStreak: 0,
  dailyBestStreak: 0,
  bestScore: {},
});

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = { ...fresh(), ...(JSON.parse(raw) as Partial<Profile>) };
      if (!p.id) p.id = newId();
      return p;
    }
  } catch {
    /* storage unavailable */
  }
  return fresh();
}

export function saveProfile(p: Profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable */
  }
}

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

/** Hats unlock on milestones; the order matters for the "next hat" teaser. */
export const hatRules: { hat: Hat; test: (p: Profile) => boolean; goal: (p: Profile) => string }[] = [
  { hat: "party", test: (p) => p.wins >= 1, goal: () => "Win 1 game" },
  { hat: "shades", test: (p) => p.wins >= 5, goal: (p) => `Win 5 games (${Math.min(5, p.wins)}/5)` },
  { hat: "snorkel", test: (p) => p.dailyStreak >= 3 || p.dailyBestStreak >= 3, goal: (p) => `3-day daily streak (${Math.min(3, p.dailyStreak)}/3)` },
  { hat: "crown", test: (p) => p.wins >= 15, goal: (p) => `Win 15 games (${Math.min(15, p.wins)}/15)` },
  { hat: "wizard", test: (p) => levelFromXp(p.xp).level >= 10, goal: (p) => `Reach level 10 (${levelFromXp(p.xp).level}/10)` },
];

export function unlockHats(p: Profile): Hat[] {
  const fresh: Hat[] = [];
  for (const r of hatRules) {
    if (!p.hats.includes(r.hat) && r.test(p)) {
      p.hats.push(r.hat);
      fresh.push(r.hat);
    }
  }
  return fresh;
}

export function nextHatGoal(p: Profile): string | null {
  const r = hatRules.find((x) => !p.hats.includes(x.hat));
  return r ? r.goal(p) : null;
}

function dayBefore(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d - 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

export type GameResult = {
  won: boolean;
  score: number;
  difficulty: string;
  daily?: string | null;
};

/** Apply a finished game to the profile. Returns what changed, for the end card. */
export function recordGame(p: Profile, r: GameResult): { xpGained: number; newHats: Hat[]; leveledUp: boolean; newBestScore: boolean } {
  const before = levelFromXp(p.xp).level;
  const xpGained = r.won ? Math.max(20, Math.round(r.score / 10)) : 5;
  p.xp += xpGained;
  let newBestScore = false;
  if (r.won) {
    p.wins++;
    p.streak++;
    p.bestStreak = Math.max(p.bestStreak, p.streak);
    if (r.score > (p.bestScore[r.difficulty] ?? 0)) {
      p.bestScore[r.difficulty] = r.score;
      newBestScore = true;
    }
    if (r.daily && p.dailyLast !== r.daily) {
      p.dailyStreak = p.dailyLast === dayBefore(r.daily) ? p.dailyStreak + 1 : 1;
      p.dailyBestStreak = Math.max(p.dailyBestStreak, p.dailyStreak);
      p.dailyLast = r.daily;
    }
  } else {
    p.losses++;
    p.streak = 0;
  }
  const newHats = unlockHats(p);
  if (newHats.length && p.hat === "none") p.hat = newHats[0];
  saveProfile(p);
  return { xpGained, newHats, leveledUp: levelFromXp(p.xp).level > before, newBestScore };
}
