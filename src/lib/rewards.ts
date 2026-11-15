/**
 * Rewards (15 Nov 2026, replacing Hops' hats): things players unlock and show off.
 *  - frames: a ring round your avatar on leaderboards and online tables (also tints your name there)
 *  - titles: one of your achievements, shown under your name
 *  - backs: the card back in card games
 *  - balls: your Mini Golf ball
 * What you own is worked out from your level and achievements (nothing to store or sync); only what you
 * wear is saved (`Profile.eq`). The server checks the same rules before it shows a frame or title to others,
 * so this file must stay free of browser code (functions/api imports it).
 * The gold frame and crown are not in the catalogue: the leaderboard gives them to last week's top 3.
 */

export type RewardKind = "frame" | "title" | "back" | "ball";

export type Unlock = { level: number } | { ach: string } | { start: true };

export type Reward = {
  id: string;
  kind: RewardKind;
  unlock: Unlock;
};

export type Equipped = { frame: string; title: string; back: string; ball: string };

export const NO_EQUIP: Equipped = { frame: "none", title: "none", back: "classic", ball: "white" };

/** Achievement ids that give a title (same order as the badges). */
export const TITLE_ACH = [
  "first-win", "wins-10", "wins-50", "win-streak-5", "hard-win", "beat-hop", "daily-first", "streak-3", "streak-7",
  "streak-30", "perfect-day", "daily-cats", "games-5", "games-all", "sol-fast", "teach-10", "level-5", "level-10", "hats-5",
] as const;

export const REWARDS: Reward[] = [
  { id: "classic", kind: "back", unlock: { start: true } },
  { id: "felt", kind: "back", unlock: { level: 2 } },
  { id: "ruby", kind: "back", unlock: { level: 5 } },
  { id: "vinyl", kind: "back", unlock: { ach: "wins-10" } },
  { id: "starry", kind: "back", unlock: { ach: "streak-7" } },
  { id: "prism", kind: "back", unlock: { level: 15 } },

  { id: "white", kind: "ball", unlock: { start: true } },
  { id: "sunny", kind: "ball", unlock: { level: 3 } },
  { id: "candy", kind: "ball", unlock: { level: 7 } },
  { id: "mint", kind: "ball", unlock: { ach: "perfect-day" } },
  { id: "neon", kind: "ball", unlock: { level: 11 } },
  { id: "galaxy", kind: "ball", unlock: { level: 18 } },

  { id: "none", kind: "frame", unlock: { start: true } },
  { id: "leaf", kind: "frame", unlock: { level: 4 } },
  { id: "rose", kind: "frame", unlock: { level: 6 } },
  { id: "ember", kind: "frame", unlock: { ach: "win-streak-5" } },
  { id: "sky", kind: "frame", unlock: { level: 9 } },
  { id: "violet", kind: "frame", unlock: { level: 13 } },
  { id: "aurora", kind: "frame", unlock: { level: 20 } },

  { id: "none", kind: "title", unlock: { start: true } },
  ...TITLE_ACH.map((a): Reward => ({ id: a, kind: "title", unlock: { ach: a } })),
];

/** How each frame looks: ring colour (or a gradient) and whether it glows. Names get the ring colour. */
export const FRAME_LOOK: Record<string, { ring: string; name: string; glow?: boolean }> = {
  leaf: { ring: "#c8f53b", name: "#c8f53b" },
  rose: { ring: "#ff8fb1", name: "#ff9fbd" },
  ember: { ring: "#ff8a3d", name: "#ffa264", glow: true },
  sky: { ring: "#6cc8ff", name: "#7fd0ff", glow: true },
  violet: { ring: "#b48cff", name: "#c3a3ff", glow: true },
  aurora: { ring: "conic-gradient(#c8f53b, #6cc8ff, #b48cff, #ff8fb1, #ffcf4a, #c8f53b)", name: "#a8f0d8", glow: true },
  crown: { ring: "#ffcf4a", name: "#ffcf4a", glow: true },
};

/** Mini Golf balls: base colour, and an optional glow (emissive). */
export const BALL_LOOK: Record<string, { color: string; glow?: string }> = {
  white: { color: "#ffffff" },
  sunny: { color: "#ffc83a" },
  candy: { color: "#ff6b86" },
  mint: { color: "#7ff0c4" },
  neon: { color: "#3fd2ff", glow: "#0a6f99" },
  galaxy: { color: "#9b6dff", glow: "#3a1d80" },
};

/** Card backs are pictures in public/cards/backs/ ("classic" is the old back). */
export const backUrl = (id: string) => (id === "classic" || !REWARDS.some((r) => r.kind === "back" && r.id === id) ? "/cards/back.svg" : `/cards/backs/${id}.svg`);

export type Earned = { level: number; ach: Record<string, unknown> | null | undefined };

export function owns(r: Reward, e: Earned): boolean {
  const u = r.unlock;
  if ("start" in u) return true;
  if ("level" in u) return e.level >= u.level;
  return !!e.ach?.[u.ach];
}

export const rewardOf = (kind: RewardKind, id: string) => REWARDS.find((r) => r.kind === kind && r.id === id);

/** What you wear, with anything you don't own (or that doesn't exist) put back to the default. */
export function cleanEquip(eq: Partial<Equipped> | null | undefined, e: Earned): Equipped {
  const out = { ...NO_EQUIP };
  for (const k of ["frame", "title", "back", "ball"] as const) {
    const id = eq?.[k];
    const r = typeof id === "string" ? rewardOf(k, id) : undefined;
    if (r && owns(r, e)) out[k] = r.id;
  }
  return out;
}

/** Rewards you own that aren't starters (for the Collector badge). */
export const ownedCount = (e: Earned) => REWARDS.filter((r) => !("start" in r.unlock) && owns(r, e)).length;
export const COLLECTOR_GOAL = 10;

/** The next rewards that unlock by level, from the level after yours (the track on Me → Rewards). */
export function levelTrack(level: number, n = 5): Reward[] {
  return REWARDS.filter((r) => "level" in r.unlock && (r.unlock as { level: number }).level > level)
    .sort((a, b) => (a.unlock as { level: number }).level - (b.unlock as { level: number }).level)
    .slice(0, n);
}

/** Rewards that a level-up from `from` to `to` just unlocked (end card). */
export const unlockedBetween = (from: number, to: number) =>
  REWARDS.filter((r) => "level" in r.unlock && r.unlock.level > from && r.unlock.level <= to);

/**
 * What others see of you, stored in the users table's old `hat` column ("frame~title"), so the boards and
 * online seats can show it without another column. Unknown or old values (hat names) read as nothing.
 */
export const flairCode = (eq: Equipped) => `${eq.frame}~${eq.title}`;

export function parseFlair(code: string | null | undefined): { frame: string; title: string } {
  const [f, t] = (code ?? "").split("~");
  return {
    frame: f && FRAME_LOOK[f] ? f : "none",
    title: t && (TITLE_ACH as readonly string[]).includes(t) ? t : "none",
  };
}

const BACK_IDS = REWARDS.filter((r) => r.kind === "back" && r.id !== "classic").map((r) => r.id);

/**
 * Before paint: your card back as `--gl-card-back` on <html> (the card games' CSS reads it). Not on embeds
 * (other sites' pages keep the normal back).
 */
export const rewardsScript = `(function(){try{if(location.pathname.indexOf("/embed/")===0)return;var p=JSON.parse(localStorage.getItem("gl-profile")||"{}");var b=p&&p.eq&&p.eq.back;if(${JSON.stringify(BACK_IDS)}.indexOf(b)>-1)document.documentElement.style.setProperty("--gl-card-back",'url("/cards/backs/'+b+'.svg")')}catch(e){}})();`;

/** The same, live, after you pick a back. */
export function applyCardBack(id: string) {
  if (typeof document === "undefined") return;
  const s = document.documentElement.style;
  if (BACK_IDS.includes(id)) s.setProperty("--gl-card-back", `url("/cards/backs/${id}.svg")`);
  else s.removeProperty("--gl-card-back");
}
