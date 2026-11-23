/**
 * Rewards (15 Nov 2026, replacing Hops' hats): things players unlock and show off.
 *  - frames: a ring round your avatar on leaderboards and online tables (also tints your name there)
 *  - titles: one of your achievements, shown under your name
 *  - backs: the card back in card games
 *  - balls: your Mini Golf ball
 *  - avatars: animated characters (src/lib/avatarArt.ts) in place of your letter
 *  - tables: the Pool table's finish (walnut & brass, tournament black, navy & gold); listed once Pool is out (`POOL_LIVE`)
 *  - sort: Water Sort's look (Perfume Atelier, Matcha Café, Moonlit Apothecary), each with its own music and pour sounds
 *  - spot: Spot the Difference's look (Funny Pages, Watercolour Atelier, Clay Diorama), the same levels drawn three ways
 *  - hidden: Hidden Objects' look (Sticker Market, Curio Shop, Pencil Pictures)
 *  - memory: Memory Match's cards (Zellige Tiles, Cosmic Postcards, Island Explorer), the same boards with other pictures
 * Each has a tier (common, rare, epic, legendary) that sets how much it moves and shines.
 * What you own is worked out from your level and achievements (nothing to store or sync); only what you
 * wear is saved (`Profile.eq`). The server checks the same rules before it shows a frame or title to others,
 * so this file must stay free of browser code (functions/api imports it).
 * The gold frame and crown are not in the catalogue: the leaderboard gives them to last week's top 3.
 */

export type RewardKind = "avatar" | "frame" | "title" | "back" | "ball" | "table" | "sort" | "memory" | "spot" | "hidden";

/** Pool's table skins are in the catalogue (and the Rewards sheet) since Pool went live (17 Nov 2026). */
export const POOL_LIVE = true;

/** Pool table skins, in unlock order. */
export const TABLE_SKINS: Reward[] = [
  { id: "walnut", kind: "table", unlock: { start: true } },
  { id: "tournament", kind: "table", unlock: { level: 6 }, tier: "r" },
  { id: "navy", kind: "table", unlock: { level: 14 }, tier: "e" },
];

/** Memory Match's looks (Shoaib approved the puzzle canvas, 21 Nov 2026: "the new ones can be themes like Water Sort"). */
export const MEMORY_LOOKS: Reward[] = [
  { id: "zellige", kind: "memory", unlock: { start: true } },
  { id: "cosmic", kind: "memory", unlock: { level: 8 }, tier: "r" },
  { id: "island", kind: "memory", unlock: { level: 15 }, tier: "e" },
];
/** How each Memory look shows in the Rewards sheet: its card back and one picture's colours. */
export const MEMORY_LOOK: Record<string, { back: string; edge: string; dot: string }> = {
  zellige: { back: "#14706b", edge: "#f6efe2", dot: "#e07a4f" },
  cosmic: { back: "linear-gradient(135deg,#5b3fd1,#1e8fb8)", edge: "rgba(255,255,255,.5)", dot: "#ffd36e" },
  island: { back: "linear-gradient(180deg,#1fa39b 0 62%,#f3dfae 62%)", edge: "rgba(255,255,255,.6)", dot: "#ff9d5c" },
};

/** Spot the Difference's looks (Shoaib approved the looks canvas, 21 Nov 2026: "unlock with levelling up"). */
export const SPOT_LOOKS: Reward[] = [
  { id: "ink", kind: "spot", unlock: { start: true } },
  { id: "wash", kind: "spot", unlock: { level: 10 }, tier: "r" },
  { id: "clay", kind: "spot", unlock: { level: 20 }, tier: "e" },
];
/** How each Spot the Difference look shows in the Rewards sheet: paper, ink line and two of its colours. */
export const SPOT_LOOK: Record<string, { bg: string; line: string; c: [string, string]; ring: string }> = {
  ink: { bg: "#fbf6e9", line: "#1d1a16", c: ["#f2c230", "#4a7fc8"], ring: "#d23a2a" },
  wash: { bg: "#f7f0e3", line: "rgba(59,47,38,.35)", c: ["#e39aa6", "#6f9a5c"], ring: "#b4532a" },
  clay: { bg: "#ffe9d6", line: "transparent", c: ["#ff8a73", "#7d8ae0"], ring: "#2bb39a" },
};

/** Hidden Objects' looks (Shoaib picked "three looks unlocked by level", 21 Nov 2026). The game also lets each market play its own
 *  kind of hidden-object game from the start (Korean pages Pencil, English and French Curio): `freeLook` in src/games/hidden. */
export const HIDDEN_LOOKS: Reward[] = [
  { id: "sticker", kind: "hidden", unlock: { start: true } },
  { id: "curio", kind: "hidden", unlock: { level: 10 }, tier: "r" },
  { id: "pencil", kind: "hidden", unlock: { level: 20 }, tier: "e" },
];
/** How each Hidden Objects look shows in the Rewards sheet: its ground, ink and two things to find. */
export const HIDDEN_LOOK: Record<string, { bg: string; line: string; c: [string, string]; ring: string }> = {
  sticker: { bg: "#fdf3d8", line: "#1d1a16", c: ["#f2c230", "#d9473a"], ring: "#5fa04e" },
  curio: { bg: "#3a2414", line: "#c9a46a", c: ["#c99a4a", "#8b2c1c"], ring: "#f3d9a4" },
  pencil: { bg: "#fbf6e8", line: "#47423c", c: ["#fbf6e8", "#fff6c8"], ring: "#d9473a" },
};

/** Water Sort's looks (Shoaib approved the Themes board, 20 Nov 2026): the same puzzles in three moods. */
export const SORT_LOOKS: Reward[] = [
  { id: "atelier", kind: "sort", unlock: { start: true } },
  { id: "matcha", kind: "sort", unlock: { level: 20 }, tier: "e" },
  { id: "moonlit", kind: "sort", unlock: { ach: "streak-7" }, tier: "e" },
];

/** How each Water Sort look shows in the Rewards sheet: backdrop, vessel glass and three of its colours. */
export const SORT_LOOK: Record<string, { bg: string; glass: string; cap: string; c: [string, string, string]; glow?: boolean }> = {
  atelier: { bg: "linear-gradient(180deg,#fbf3ef,#e8cfcb)", glass: "rgba(255,255,255,.45)", cap: "#c9a46a", c: ["#e895ad", "#b6a0e2", "#f3ad80"] },
  matcha: { bg: "linear-gradient(180deg,#f7efe3,#d8bf9c)", glass: "rgba(255,255,255,.4)", cap: "#e9dcc6", c: ["#8db580", "#b9a0d6", "#f6c35e"] },
  moonlit: { bg: "linear-gradient(180deg,#4a3a78,#17132e)", glass: "rgba(255,255,255,.1)", cap: "#8a6440", c: ["#7ee0c3", "#c08bff", "#ff8fb1"], glow: true },
};

/** How each table skin looks in the Rewards sheet: rail, felt and metal. */
export const TABLE_LOOK: Record<string, { rail: string; metal: string; felt: string }> = {
  walnut: { rail: "linear-gradient(180deg,#8a4727,#4a220f)", metal: "#d9a54c", felt: "#1f6b3f" },
  tournament: { rail: "linear-gradient(180deg,#2a2d33,#0d0e11)", metal: "#d7dde4", felt: "#1f6b3f" },
  navy: { rail: "linear-gradient(180deg,#1b2b4a,#0a1222)", metal: "#e2b464", felt: "#1f6b3f" },
};

/** How rare a reward is: it sets the label and, for frames, names and titles, how much it moves and shines. */
export type Tier = "c" | "r" | "e" | "l";

import { eventDays, type EventDays } from "./events";

export type Unlock = { level: number } | { ach: string } | { start: true } | { event: string; days: number };

export type Reward = {
  id: string;
  kind: RewardKind;
  unlock: Unlock;
  /** Common by default. */
  tier?: Tier;
  /** A limited-time event's reward (src/lib/events.ts): its id. Shown with a LIMITED tag. */
  limited?: string;
};

export type Equipped = { avatar: string; frame: string; title: string; back: string; ball: string; table: string; sort: string; memory: string; spot: string; hidden: string };

export const NO_EQUIP: Equipped = { avatar: "letter", frame: "none", title: "none", back: "classic", ball: "white", table: "walnut", sort: "atelier", memory: "zellige", spot: "ink", hidden: "sticker" };

/** How rare each badge's title is (the rest are common). */
const TITLE_TIER: Record<string, Tier> = {
  "wins-10": "r", "win-streak-5": "r", "hard-win": "r", "streak-7": "r", "perfect-day": "r", "games-5": "r", "level-5": "r", "teach-10": "r",
  "wins-50": "e", "beat-hop": "e", "daily-cats": "e", "sol-fast": "e", "level-10": "e", "hats-5": "e",
  "streak-30": "l", "games-all": "l",
};

/** Achievement ids that give a title (same order as the badges). */
export const TITLE_ACH = [
  "first-win", "wins-10", "wins-50", "win-streak-5", "hard-win", "beat-hop", "daily-first", "streak-3", "streak-7",
  "streak-30", "perfect-day", "daily-cats", "games-5", "games-all", "sol-fast", "teach-10", "level-5", "level-10", "hats-5",
] as const;

export const REWARDS: Reward[] = [
  // animated avatars (art in src/lib/avatarArt.ts): your picture on boards, at online tables and on Me
  { id: "letter", kind: "avatar", unlock: { start: true } },
  { id: "blob", kind: "avatar", unlock: { start: true } },
  { id: "bot", kind: "avatar", unlock: { start: true } },
  { id: "cat", kind: "avatar", unlock: { start: true } },
  { id: "ghost", kind: "avatar", unlock: { level: 3 }, tier: "r" },
  { id: "astro", kind: "avatar", unlock: { level: 8 }, tier: "r" },
  { id: "fox", kind: "avatar", unlock: { level: 12 }, tier: "e" },
  { id: "dragon", kind: "avatar", unlock: { level: 16 }, tier: "e" },
  { id: "octo", kind: "avatar", unlock: { level: 22 }, tier: "l" },
  { id: "alien", kind: "avatar", unlock: { ach: "streak-30" }, tier: "l" },
  // Holiday Event 2026 (1–31 Dec): days with a daily played
  { id: "flurry", kind: "avatar", unlock: { event: "holiday2026", days: 12 }, tier: "e", limited: "holiday2026" },
  { id: "ginger", kind: "avatar", unlock: { event: "holiday2026", days: 20 }, tier: "l", limited: "holiday2026" },

  { id: "classic", kind: "back", unlock: { start: true } },
  { id: "felt", kind: "back", unlock: { level: 2 } },
  { id: "ruby", kind: "back", unlock: { level: 5 }, tier: "r" },
  { id: "vinyl", kind: "back", unlock: { ach: "wins-10" }, tier: "r" },
  { id: "starry", kind: "back", unlock: { ach: "streak-7" }, tier: "e" },
  { id: "prism", kind: "back", unlock: { level: 15 }, tier: "l" },

  { id: "white", kind: "ball", unlock: { start: true } },
  { id: "sunny", kind: "ball", unlock: { level: 3 } },
  { id: "candy", kind: "ball", unlock: { level: 7 } },
  { id: "mint", kind: "ball", unlock: { ach: "perfect-day" }, tier: "r" },
  { id: "neon", kind: "ball", unlock: { level: 11 }, tier: "e" },
  { id: "galaxy", kind: "ball", unlock: { level: 18 }, tier: "l" },

  { id: "none", kind: "frame", unlock: { start: true } },
  { id: "leaf", kind: "frame", unlock: { level: 4 } },
  { id: "rose", kind: "frame", unlock: { level: 6 } },
  { id: "ember", kind: "frame", unlock: { ach: "win-streak-5" }, tier: "e" },
  { id: "sky", kind: "frame", unlock: { level: 9 }, tier: "r" },
  { id: "violet", kind: "frame", unlock: { level: 13 }, tier: "e" },
  { id: "aurora", kind: "frame", unlock: { level: 20 }, tier: "l" },
  { id: "cane", kind: "frame", unlock: { event: "holiday2026", days: 3 }, tier: "e", limited: "holiday2026" },

  { id: "none", kind: "title", unlock: { start: true } },
  ...TITLE_ACH.map((a): Reward => ({ id: a, kind: "title", unlock: { ach: a }, tier: TITLE_TIER[a] ?? "c" })),
  { id: "holiday-hero", kind: "title", unlock: { event: "holiday2026", days: 7 }, tier: "e", limited: "holiday2026" },

  ...(POOL_LIVE ? TABLE_SKINS : []),
  ...SORT_LOOKS,
  ...MEMORY_LOOKS,
  ...SPOT_LOOKS,
  ...HIDDEN_LOOKS,
];

export const tierOf = (r: Reward | undefined): Tier => r?.tier ?? "c";

/** How each frame looks: ring colour (or a gradient) and whether it glows. Names get the ring colour. */
export const FRAME_LOOK: Record<string, { ring: string; name: string; glow?: boolean }> = {
  leaf: { ring: "#c8f53b", name: "#c8f53b" },
  rose: { ring: "#ff8fb1", name: "#ff9fbd" },
  ember: { ring: "#ff8a3d", name: "#ffa264", glow: true },
  sky: { ring: "#6cc8ff", name: "#7fd0ff", glow: true },
  violet: { ring: "#b48cff", name: "#c3a3ff", glow: true },
  aurora: { ring: "conic-gradient(#c8f53b, #6cc8ff, #b48cff, #ff8fb1, #ffcf4a, #c8f53b)", name: "#a8f0d8", glow: true },
  cane: { ring: "repeating-conic-gradient(#e8343f 0 15deg, #ffffff 15deg 30deg)", name: "#ffd6db", glow: true },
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

/**
 * A sponsored reward a player earned (admin › Sponsors): a card back (a picture) or a Mini Golf ball (colours). It is
 * kept in the profile with its look, so it stays after the sponsorship ends. Ids start with "sp-".
 */
export type SponsoredReward = { kind: "back" | "ball"; name: string; sponsor: string; src?: string; color?: string; glow?: string };

/** Sponsored rewards from a profile, keeping only well-formed ones (they come from other devices too). */
export function cleanSponsored(raw: unknown): Record<string, SponsoredReward> {
  const out: Record<string, SponsoredReward> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, r] of Object.entries(raw as Record<string, Partial<SponsoredReward>>)) {
    if (!/^sp-[a-z0-9]{2,24}-[a-z0-9]{6,12}$/.test(id) || !r || (r.kind !== "back" && r.kind !== "ball")) continue;
    const hex = (x: unknown) => (typeof x === "string" && /^#[0-9a-f]{6}$/.test(x) ? x : undefined);
    const src = typeof r.src === "string" && /^\/api\/sponsor-art\/[a-z0-9:]+\?v=\d+$/.test(r.src) ? r.src : undefined;
    if (r.kind === "back" && !src) continue;
    if (r.kind === "ball" && !hex(r.color)) continue;
    out[id] = {
      kind: r.kind,
      name: String(r.name ?? "").slice(0, 30),
      sponsor: String(r.sponsor ?? "").slice(0, 40),
      ...(src ? { src } : {}),
      ...(hex(r.color) ? { color: hex(r.color) } : {}),
      ...(hex(r.glow) ? { glow: hex(r.glow) } : {}),
    };
  }
  return out;
}

export type Earned = { level: number; ach: Record<string, unknown> | null | undefined; ev?: EventDays | null; sp?: Record<string, SponsoredReward> | null };

export function owns(r: Reward, e: Earned): boolean {
  // given by an owner in Admin › Accounts (kept with the badges so every device and the server see it)
  if (e.ach?.[`gift:${r.kind}:${r.id}`]) return true;
  const u = r.unlock;
  if ("start" in u) return true;
  if ("level" in u) return e.level >= u.level;
  if ("event" in u) return eventDays(e.ev, u.event) >= u.days;
  return !!e.ach?.[u.ach];
}

export const rewardOf = (kind: RewardKind, id: string) => REWARDS.find((r) => r.kind === kind && r.id === id);

/** What you wear, with anything you don't own (or that doesn't exist) put back to the default. */
export function cleanEquip(eq: Partial<Equipped> | null | undefined, e: Earned): Equipped {
  const out = { ...NO_EQUIP };
  for (const k of ["avatar", "frame", "title", "back", "ball", "table", "sort", "memory", "spot", "hidden"] as const) {
    const id = eq?.[k];
    // a sponsored back or ball you earned
    if (typeof id === "string" && (k === "back" || k === "ball") && e.sp?.[id]?.kind === k) {
      out[k] = id;
      continue;
    }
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
export const flairCode = (eq: Equipped) => `${eq.frame}~${eq.title}~${eq.avatar}`;

export function parseFlair(code: string | null | undefined): { frame: string; title: string; avatar: string; sup: boolean } {
  const [f, t, a, sup] = (code ?? "").split("~");
  return {
    // "~s" on the end: the person supports GameLake (server/support.ts withSup; shown only while Admin › Supporters has badges on)
    sup: sup === "s",
    frame: f && FRAME_LOOK[f] ? f : "none",
    title: t && REWARDS.some((r) => r.kind === "title" && r.id === t) ? t : "none",
    avatar: a && REWARDS.some((r) => r.kind === "avatar" && r.id === a) ? a : "letter",
  };
}

const BACK_IDS = REWARDS.filter((r) => r.kind === "back" && r.id !== "classic").map((r) => r.id);

/**
 * Before paint: your card back as `--gl-card-back` on <html> (the card games' CSS reads it). Not on embeds
 * (other sites' pages keep the normal back).
 */
export const rewardsScript = `(function(){try{if(location.pathname.indexOf("/embed/")===0)return;var p=JSON.parse(localStorage.getItem("gl-profile")||"{}");var b=p&&p.eq&&p.eq.back;var sp=b&&p.spr&&p.spr[b];var u=${JSON.stringify(BACK_IDS)}.indexOf(b)>-1?"/cards/backs/"+b+".svg":sp&&sp.kind==="back"&&/^\\/api\\/sponsor-art\\/[a-z0-9:]+\\?v=\\d+$/.test(sp.src)?sp.src:"";if(u)document.documentElement.style.setProperty("--gl-card-back",'url("'+u+'")')}catch(e){}})();`;

/** The same, live, after you pick a back (`src` for a sponsored back's picture). */
export function applyCardBack(id: string, src?: string) {
  if (typeof document === "undefined") return;
  const s = document.documentElement.style;
  if (BACK_IDS.includes(id)) s.setProperty("--gl-card-back", `url("/cards/backs/${id}.svg")`);
  else if (src) s.setProperty("--gl-card-back", `url("${src}")`);
  else s.removeProperty("--gl-card-back");
  dispatchEvent(new Event("gl-reward-change"));
}
