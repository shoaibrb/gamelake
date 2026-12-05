/**
 * The player's local profile: XP, level, streaks, hats. Stored on the device
 * now; the same shape will sync to an account later.
 */
import { noteRecent } from "@/lib/recent";
import { afterGame, pushProfileSoon } from "@/lib/account";
import { categoryOf as catOf, gameIds } from "@/lib/gameNames";
import { ACH_EVENT, unlockAchievements, type AchCtx } from "./achievements";
import { levelFromXp, xpForLevel } from "./level";
import { mergeEventDays, type EventDays } from "@/lib/events";
import { visitSponsor } from "@/lib/visit";
import { REWARDS, applyCardBack, cleanEquip, cleanSponsored, type SponsoredReward, levelTrack, owns, type Equipped, type Reward, type RewardKind } from "@/lib/rewards";
import type { Locale } from "@/lib/i18n";
import { bumpQuest, bumpWeek, mergeQuests, mergeWeek, noteBest, type DayQuests, type Week } from "./chest";
import { bumpMonth, mergeMonth, type Month } from "./month";
import { DAILY_IDS, orMask, absorbLegacy, countsAsDaily, markDaily, splitDifficulty, todayKey } from "./dailies";

export { levelFromXp, xpForLevel };

/** Hops' hats. Since 15 Nov 2026 players no longer earn them: Hops wears the party hat when you win and a seasonal one (seasonHat.ts). */
export type Hat = "none" | "party" | "shades" | "crown" | "snorkel" | "wizard" | "santa";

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
  /** Daily hub: day key → bitmask of dailies finished that day (see dailies.ts). Recent days only. */
  dailyDays: Record<string, number>;
  /** Days on which every daily was finished. */
  perfectDays: number;
  /** Categories with at least one finished daily. */
  dailyCats: string[];
  /** Ids of every game played at least once. */
  played: string[];
  /** Small counters for achievements: hard, vs, solFast, teach. */
  counts: Record<string, number>;
  /** Unlocked achievements: id → day key. */
  ach: Record<string, string>;
  /** Rewards you wear (src/lib/rewards.ts); what you own comes from your level and badges. */
  eq?: Partial<Equipped>;
  /** Limited-time events: event id → days you finished a daily during it (src/lib/events.ts). */
  ev?: EventDays;
  /** Sponsored rewards: rounds played towards each (reward id → count). */
  spn?: Record<string, number>;
  /** Sponsored rewards you earned, with their look, kept after the sponsorship ends (reward id → reward). */
  spr?: Record<string, SponsoredReward>;
  /** Site notifications this player closed (ids), so they stay closed on every device (src/lib/noticeState.ts). */
  nc?: number[];
  /** Site notifications already seen in the bell (ids), and when the inbox was last read (seconds): every device agrees. */
  ns?: number[];
  nr?: number;
  /** Streak shields held (0–2), the days they saved, and the day the last one was earned (dailies.ts). */
  sh?: number;
  shd?: string[];
  she?: string;
  /** This week's chest (chest.ts) and how many chests were opened in all. */
  wk?: Week;
  ch?: number;
  /** This month's counts and last month's, for the monthly recap (month.ts). */
  mo?: Month;
  mp?: Month;
  /** Today's quests (chest.ts). */
  dq?: DayQuests;
  /** Personal bests: difficulty key → [day the best was set ("" unknown), last score] (chest.ts noteBest). */
  pb?: Record<string, [string, number]>;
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
  dailyDays: {},
  perfectDays: 0,
  dailyCats: [],
  played: [],
  counts: {},
  ach: {},
});

export const categoryOf = catOf;

export function achCtx(p: Profile): AchCtx {
  return {
    p,
    level: levelFromXp(p.xp).level,
    allGames: gameIds(),
    dailyCategories: new Set(DAILY_IDS.map((id) => categoryOf(id))).size,
  };
}

/** Unlock earned achievements and tell the page (toast, end card). */
export function checkAchievements(p: Profile, announce = true): string[] {
  const fresh = unlockAchievements(achCtx(p), todayKey());
  if (fresh.length && announce && typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent(ACH_EVENT, { detail: fresh }));
  return fresh;
}

/**
 * Progress that only ever grows (achievements, counters, the daily record) is
 * merged with what's already stored, so a game holding an older copy of the
 * profile can't wipe out something recorded meanwhile (another tab, "Teach me").
 */
export function absorbProgress(p: Profile, o: Partial<Profile> | null) {
  if (!o) return;
  p.ach = { ...(o.ach ?? {}), ...(p.ach ?? {}) };
  p.counts = { ...(p.counts ?? {}) };
  for (const [k, v] of Object.entries(o.counts ?? {})) p.counts[k] = Math.max(p.counts[k] ?? 0, Number(v) || 0);
  p.dailyDays = { ...(p.dailyDays ?? {}) };
  for (const [k, v] of Object.entries(o.dailyDays ?? {})) p.dailyDays[k] = orMask(p.dailyDays[k] ?? 0, Math.max(0, Number(v) || 0));
  p.played = Array.from(new Set([...(p.played ?? []), ...(o.played ?? [])]));
  p.dailyCats = Array.from(new Set([...(p.dailyCats ?? []), ...(o.dailyCats ?? [])]));
  p.perfectDays = Math.max(p.perfectDays ?? 0, Number(o.perfectDays) || 0);
  if (o.ev || p.ev) p.ev = mergeEventDays(p.ev, o.ev);
  if (o.spn || p.spn) {
    p.spn = { ...(p.spn ?? {}) };
    for (const [k, v] of Object.entries(o.spn ?? {})) p.spn[k] = Math.max(p.spn[k] ?? 0, Number(v) || 0);
  }
  if (o.spr || p.spr) p.spr = { ...cleanSponsored(o.spr), ...(p.spr ?? {}) };
  if (o.nc || p.nc) p.nc = Array.from(new Set([...(p.nc ?? []), ...(Array.isArray(o.nc) ? o.nc.filter((x) => Number.isInteger(x)) : [])])).slice(-60);
  if (o.ns || p.ns) p.ns = Array.from(new Set([...(p.ns ?? []), ...(Array.isArray(o.ns) ? o.ns.filter((x) => Number.isInteger(x)) : [])])).slice(-60);
  if (o.nr || p.nr) p.nr = Math.max(Number(p.nr) || 0, Number(o.nr) || 0);
  p.hats = Array.from(new Set<Hat>([...(p.hats ?? []), ...((o.hats ?? []) as Hat[])]));
  if ((o.dailyLast ?? "") > (p.dailyLast ?? "")) {
    p.dailyLast = o.dailyLast ?? null;
    p.dailyStreak = Number(o.dailyStreak) || 0;
    // shields go with the newer streak (a shield spent on one device is spent everywhere)
    if (typeof o.sh === "number") p.sh = Math.max(0, Math.min(2, o.sh));
  } else if (o.dailyLast === p.dailyLast && typeof o.sh === "number") p.sh = Math.max(p.sh ?? 0, Math.min(2, o.sh));
  if (o.shd || p.shd) p.shd = Array.from(new Set([...(p.shd ?? []), ...(Array.isArray(o.shd) ? o.shd.filter((x) => typeof x === "string") : [])])).sort().slice(-12);
  if (typeof o.she === "string" && o.she > (p.she ?? "")) p.she = o.she;
  p.wk = mergeWeek(p.wk, o.wk);
  p.mo = mergeMonth(p.mo, o.mo);
  p.mp = mergeMonth(p.mp, o.mp);
  p.dq = mergeQuests(p.dq, o.dq);
  if (o.ch || p.ch) p.ch = Math.max(p.ch ?? 0, Number(o.ch) || 0);
  if (o.pb && typeof o.pb === "object") {
    const pb = { ...(p.pb ?? {}) };
    for (const [k, v] of Object.entries(o.pb)) if (Array.isArray(v) && (!pb[k] || String(v[0]) > pb[k][0])) pb[k] = [String(v[0]), Number(v[1]) || 0];
    p.pb = pb;
  }
  p.dailyBestStreak = Math.max(p.dailyBestStreak ?? 0, Number(o.dailyBestStreak) || 0);
}

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const stored = JSON.parse(raw) as Partial<Profile>;
      const p = { ...fresh(), ...stored };
      if (!p.id) p.id = newId();
      // first load since achievements arrived: credit what was already earned, quietly
      if (!stored.ach) {
        checkAchievements(p, false);
        saveProfileLocal(p);
      }
      return p;
    }
  } catch {
    /* storage unavailable */
  }
  return fresh();
}

/** Save on this device only (used when merging in a profile from the cloud). */
export function saveProfileLocal(p: Profile) {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) absorbProgress(p, JSON.parse(raw) as Partial<Profile>);
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable */
  }
}

/** Save on this device and queue a cloud sync. */
export function saveProfile(p: Profile) {
  saveProfileLocal(p);
  pushProfileSoon();
}


export const REWARDS_EVENT = "gl-rewards";

/** Event rewards this profile owns ("kind:id"). */
function eventRewardsOwned(p: Profile): string[] {
  const e = { level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev };
  return REWARDS.filter((r) => "event" in r.unlock && owns(r, e)).map((r) => `${r.kind}:${r.id}`);
}
/** Event prizes this browser has already celebrated ("kind:id"), so each gets its big moment once. */
const EV_SEEN = "gl-ev-seen";
export function eventSeen(): string[] {
  try {
    return JSON.parse(localStorage.getItem(EV_SEEN) ?? "[]") as string[];
  } catch {
    return [];
  }
}
export function markEventSeen(rs: Reward[]) {
  try {
    localStorage.setItem(EV_SEEN, JSON.stringify(Array.from(new Set([...eventSeen(), ...rs.map((r) => `${r.kind}:${r.id}`)]))));
  } catch {
    /* storage unavailable */
  }
}
/** Event prizes owned but not celebrated yet (a daily counted on another page or device). */
export function uncelebratedEventPrizes(p: Profile): Reward[] {
  const seen = eventSeen();
  return eventRewardsOwned(p)
    .filter((k) => !seen.includes(k))
    .map((k) => REWARDS.find((r) => `${r.kind}:${r.id}` === k))
    .filter((r): r is Reward => !!r);
}

/** Event rewards the last finished game unlocked (read by the end card for a couple of minutes). */
let lastEventUnlocks: { at: number; ids: string[] } | null = null;
export function recentEventUnlocks(): Reward[] {
  if (!lastEventUnlocks || Date.now() - lastEventUnlocks.at > 120_000) return [];
  return lastEventUnlocks.ids.map((k) => REWARDS.find((r) => `${r.kind}:${r.id}` === k)).filter((r): r is Reward => !!r);
}

/** What this profile wears, limited to what it owns. */
export const equippedOf = (p: Profile): Equipped => cleanEquip(p.eq, { level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev, sp: p.spr });

/** Put on a reward (Me → Rewards, the end card's "Use it now"). Returns the updated profile. */
export function equip(kind: RewardKind, id: string): Profile {
  const p = loadProfile();
  p.eq = { ...equippedOf(p), [kind]: id };
  p.eq = equippedOf(p);
  saveProfile(p);
  if (kind === "back") applyCardBack(p.eq.back ?? "classic", p.spr?.[p.eq.back ?? ""]?.src);
  // a sponsored reward put on counts for its sponsor's report
  const m = /^sp-([a-z0-9]{2,24})-([a-z0-9]{6,12})$/.exec(p.eq[kind] ?? "");
  if (m) visitSponsor("sw", m[2], "reward", m[1]);
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(REWARDS_EVENT));
  return p;
}

type GoalKind = "wins" | "daily" | "level";

/** Milestone wording per language; {n}/{of} are filled in. */
const goalText: Record<string, Record<GoalKind, (n: number, of: number) => string>> = {
  en: { wins: (n, of) => (of === 1 ? "Win your first game" : `Win ${of} games (${n}/${of})`), daily: (n, of) => `${of}-day daily streak (${n}/${of})`, level: (n, of) => `Reach level ${of} (${n}/${of})` },
  es: { wins: (n, of) => (of === 1 ? "Gana tu primera partida" : `Gana ${of} partidas (${n}/${of})`), daily: (n, of) => `Racha diaria de ${of} días (${n}/${of})`, level: (n, of) => `Llega al nivel ${of} (${n}/${of})` },
  pt: { wins: (n, of) => (of === 1 ? "Vença sua primeira partida" : `Vença ${of} partidas (${n}/${of})`), daily: (n, of) => `Sequência diária de ${of} dias (${n}/${of})`, level: (n, of) => `Chegue ao nível ${of} (${n}/${of})` },
  tr: { wins: (n, of) => (of === 1 ? "İlk oyununu kazan" : `${of} oyun kazan (${n}/${of})`), daily: (n, of) => `${of} günlük seri (${n}/${of})`, level: (n, of) => `${of}. seviyeye ulaş (${n}/${of})` },
  fr: { wins: (n, of) => (of === 1 ? "Gagnez votre première partie" : `Gagnez ${of} parties (${n}/${of})`), daily: (n, of) => `Série de ${of} jours (${n}/${of})`, level: (n, of) => `Atteignez le niveau ${of} (${n}/${of})` },
  de: { wins: (n, of) => (of === 1 ? "Gewinne dein erstes Spiel" : `Gewinne ${of} Spiele (${n}/${of})`), daily: (n, of) => `${of}-Tage-Serie (${n}/${of})`, level: (n, of) => `Erreiche Level ${of} (${n}/${of})` },
  it: { wins: (n, of) => (of === 1 ? "Vinci la tua prima partita" : `Vinci ${of} partite (${n}/${of})`), daily: (n, of) => `Serie di ${of} giorni di fila (${n}/${of})`, level: (n, of) => `Raggiungi il livello ${of} (${n}/${of})` },
  pl: { wins: (n, of) => (of === 1 ? "Wygraj pierwszą grę" : `Wygraj gry: ${of} (${n}/${of})`), daily: (n, of) => `Seria codzienna: ${of} (${n}/${of})`, level: (n, of) => `Osiągnij poziom ${of} (${n}/${of})` },
  nl: { wins: (n, of) => (of === 1 ? "Win je eerste spel" : `Win ${of} spellen (${n}/${of})`), daily: (n, of) => `Dagelijkse reeks van ${of} dagen (${n}/${of})`, level: (n, of) => `Bereik level ${of} (${n}/${of})` },
  sv: { wins: (n, of) => (of === 1 ? "Vinn ditt första spel" : `Vinn ${of} spel (${n}/${of})`), daily: (n, of) => `${of}-dagars daglig svit (${n}/${of})`, level: (n, of) => `Nå nivå ${of} (${n}/${of})` },
  ja: { wins: (n, of) => (of === 1 ? "はじめてのゲームに勝つ" : `${of}ゲームに勝つ（${n}/${of}）`), daily: (n, of) => `デイリーを${of}日連続でクリア（${n}/${of}）`, level: (n, of) => `レベル${of}に到達（${n}/${of}）` },
  ko: { wins: (n, of) => (of === 1 ? "첫 승리 거두기" : `${of}번 이기기 (${n}/${of})`), daily: (n, of) => `데일리 ${of}일 연속 (${n}/${of})`, level: (n, of) => `레벨 ${of} 달성 (${n}/${of})` },
};

/** Hats unlock on milestones; the order matters for the "next hat" teaser. */
export const hatRules: { hat: Hat; test: (p: Profile) => boolean; goal: (p: Profile) => [GoalKind, number, number] }[] = [
  { hat: "party", test: (p) => p.wins >= 1, goal: (p) => ["wins", Math.min(1, p.wins), 1] },
  { hat: "shades", test: (p) => p.wins >= 5, goal: (p) => ["wins", Math.min(5, p.wins), 5] },
  { hat: "snorkel", test: (p) => p.dailyStreak >= 3 || p.dailyBestStreak >= 3, goal: (p) => ["daily", Math.min(3, p.dailyStreak), 3] },
  { hat: "crown", test: (p) => p.wins >= 15, goal: (p) => ["wins", Math.min(15, p.wins), 15] },
  { hat: "wizard", test: (p) => levelFromXp(p.xp).level >= 10, goal: (p) => ["level", levelFromXp(p.xp).level, 10] },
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

/** The "wins" goal worded for the couples games, where nobody wins: every finished game counts. */
const togetherText: Record<string, (n: number, of: number) => string> = {
  en: (n, of) => (of === 1 ? "Finish your first game together" : `Play ${of} games together (${n}/${of})`),
  es: (n, of) => (of === 1 ? "Terminen su primera partida juntos" : `Jueguen ${of} partidas juntos (${n}/${of})`),
  pt: (n, of) => (of === 1 ? "Terminem a primeira partida juntos" : `Joguem ${of} partidas juntos (${n}/${of})`),
  tr: (n, of) => (of === 1 ? "İlk oyununuzu birlikte bitirin" : `Birlikte ${of} oyun oynayın (${n}/${of})`),
  fr: (n, of) => (of === 1 ? "Terminez votre première partie à deux" : `Jouez ${of} parties à deux (${n}/${of})`),
  de: (n, of) => (of === 1 ? "Spielt euer erstes Spiel zu zweit" : `Spielt ${of} Spiele zu zweit (${n}/${of})`),
  it: (n, of) => (of === 1 ? "Finite la vostra prima partita insieme" : `Giocate ${of} partite insieme (${n}/${of})`),
  pl: (n, of) => (of === 1 ? "Skończcie razem pierwszą grę" : `Rozegrajcie razem gry: ${of} (${n}/${of})`),
  nl: (n, of) => (of === 1 ? "Speel je eerste spel samen uit" : `Speel ${of} spellen samen (${n}/${of})`),
  sv: (n, of) => (of === 1 ? "Spela klart ditt första spel tillsammans" : `Spela ${of} spel tillsammans (${n}/${of})`),
  ja: (n, of) => (of === 1 ? "はじめてのゲームをいっしょに最後まで遊ぶ" : `いっしょに${of}ゲーム遊ぶ（${n}/${of}）`),
  ko: (n, of) => (of === 1 ? "함께 첫 게임 끝내기" : `함께 ${of}판 하기 (${n}/${of})`),
};

/**
 * The end cards' "next" line (was the next hat; since 15 Nov 2026 the next reward that comes with a level):
 * "Ruby Crest (Level 5)". `t` = the rewards' words (useRewardsWords), null until they've loaded.
 */
export function nextHatGoal(p: Profile, t: { names: Record<string, string>; level: (n: number) => string } | null): string | null {
  if (!t) return null;
  const r = levelTrack(levelFromXp(p.xp).level, 1)[0];
  if (!r || !("level" in r.unlock)) return null;
  return `${t.names[r.id] ?? r.id} (${t.level(r.unlock.level)})`;
}

export type GameResult = {
  won: boolean;
  score: number;
  difficulty: string;
  daily?: string | null;
  /** Seconds the game took, when known (for time-based achievements). */
  secs?: number;
  /** Played with "Teach me" coaching (Snake): counts for XP and stats, but not for best scores or leaderboards. */
  practice?: boolean;
  /** What the leaderboard gets when it isn't `score` (Escape Room: seconds taken; Heartstring, Seesaw: stars collected so far). */
  board?: number;
};

const VS = new Set(["streetfootball", "tictactoe", "connect4", "gomoku", "koikoi", "daifugo", "tarot", "karuta", "shogi", "go", "chess", "battleship", "checkers", "reversi", "isolation", "ludo", "dominoes", "airhockey", "pingpong", "tabletennis", "mancala", "hearts", "spades", "belote", "chinesecheckers", "batak", "farkle", "okey", "okey101", "backgammon", "yatzy", "dotsandboxes", "cribbage", "memory", "pinochle", "shutthebox", "morris", "truco"]);

/** "Teach me" was used: count it for the achievement. Returns the updated profile. */
export function noteTeach(p?: Profile | null): Profile {
  const np = { ...(p ?? loadProfile()) };
  np.counts = { ...np.counts, teach: (np.counts?.teach ?? 0) + 1 };
  checkAchievements(np);
  saveProfile(np);
  return np;
}

/** Apply a finished game to the profile. Returns what changed, for the end card. */
export function recordGame(p: Profile, r: GameResult): { xpGained: number; newHats: Hat[]; leveledUp: boolean; newBestScore: boolean; newAchievements: string[] } {
  // pick up anything another tab or "Teach me" stored since this game loaded
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) absorbProgress(p, JSON.parse(raw) as Partial<Profile>);
  } catch {
    /* storage unavailable */
  }
  for (const k of ["dailyDays", "dailyCats", "played", "counts", "ach"] as const)
    if (!p[k]) Object.assign(p, { [k]: fresh()[k] });
  p.perfectDays ??= 0;
  const before = levelFromXp(p.xp).level;
  const [game, mode] = splitDifficulty(r.difficulty);
  // the weekly chest: a game never played before, an online win, online games for the first rival
  if (!p.played.includes(game)) bumpWeek(p, "n");
  if (mode === "online") {
    p.counts = { ...p.counts, on: (p.counts.on ?? 0) + 1 };
    if (r.won) {
      bumpWeek(p, "o");
      bumpQuest(p, "o");
    }
  }
  if (!p.played.includes(game)) p.played = [...p.played, game];
  noteRecent(game);
  const xpGained = r.won ? Math.max(20, Math.round(r.score / 10)) : 5;
  p.xp += xpGained;
  let newBestScore = false;
  let beatBest = false;
  if (r.won) {
    p.wins++;
    p.streak++;
    p.bestStreak = Math.max(p.bestStreak, p.streak);
    if (!r.practice && r.score > (p.bestScore[r.difficulty] ?? 0)) {
      // beating a best you already had counts for today's quest
      if (p.bestScore[r.difficulty]) {
        bumpQuest(p, "b");
        beatBest = true;
      }
      p.bestScore[r.difficulty] = r.score;
      newBestScore = true;
    }
    if (!r.practice && r.score > 0 && mode !== "online" && mode !== "2p") noteBest(p, r.difficulty, r.score, newBestScore);
    const bump = (k: string) => (p.counts = { ...p.counts, [k]: (p.counts[k] ?? 0) + 1 });
    if (mode === "hard" || mode === "expert") bump("hard");
    if (VS.has(game) && mode !== "2p" && mode !== "online" && !r.practice) bump("vs");
    if (game === "solitaire" && r.secs && r.secs < 180) bump("solFast");
  } else {
    p.losses++;
    p.streak = 0;
  }
  // the shared daily record and streak (one-attempt dailies count even when lost)
  const evBefore = eventRewardsOwned(p);
  if (r.daily && countsAsDaily(game, r.won) && markDaily(p, game, r.daily, categoryOf(game))) bumpWeek(p, "d");
  const evNew = eventRewardsOwned(p).filter((id) => !evBefore.includes(id));
  if (evNew.length) lastEventUnlocks = { at: Date.now(), ids: evNew };
  // hats aren't earned any more (15 Nov 2026, rewards instead): the end cards' hat news stays empty
  const newHats: Hat[] = [];
  const newAchievements = checkAchievements(p);
  bumpMonth(p, game, p.dailyStreak ?? 0);
  saveProfile(p);
  afterGame(r.difficulty, r, { best: beatBest });
  return { xpGained, newHats, leveledUp: levelFromXp(p.xp).level > before, newBestScore, newAchievements };
}

/** The profile with today's dailies folded in from the games' own flags (Daily hub, My games). */
export function loadProfileForDailies(): Profile {
  const p = loadProfile();
  if (absorbLegacy(p, categoryOf)) {
    checkAchievements(p);
    saveProfile(p);
  }
  return p;
}
