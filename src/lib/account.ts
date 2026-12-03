/**
 * Cloud side of the player's profile. Everything here is best-effort: if the
 * API is unreachable the games keep working exactly as before on the device.
 */
import { visitFinish } from "./visit";
import { setIgnored } from "./consent";
import { track } from "./track";
import {
  absorbProgress,
  loadProfile,
  saveProfileLocal,
  type Hat,
  type Profile,
} from "@/games/shared/profile";

export type AccountUser = {
  id: string;
  name: string;
  username: string | null;
  claimed: boolean;
  hat: string;
  level: number;
  /** owners, admins and moderators only (from `me` / sign-in): shows the Admin button on Me */
  staff?: "owner" | "admin" | "moderator";
  /** the person's own Patreon link (from `me`; null = never linked): server/support.ts */
  support?: SupportState | null;
  /** the chat and Friends age check (from `me`): 0 not asked yet, 1 = 13 or older, 2 = under 13 (server/social.ts) */
  age?: 0 | 1 | 2;
  /** The team asked this account to answer the age check again (server/account.ts). */
  ageAsk?: 1;
};
export type { SupportState };
type Stored = { token: string; user: AccountUser };
type Pending = {
  game: string;
  mode: string;
  score: number;
  won: boolean;
  day?: string | null;
};

const KEY = "gl-account";
const QUEUE = "gl-score-queue";
export const ACCOUNT_EVENT = "gl-account";
export const SCORE_EVENT = "gl-score";

import { boardGames, browserOnline } from "./boardGames";
import type { SupportState } from "./supportSettings";
export { hasBoards, scoreGames, vsGames } from "./boardGames";
/** Games whose rivals play in the browser: their Online board takes the browser's result. */
const BROWSER_ONLINE = new Set<string>(browserOnline);

let offline = false;
let guestPromise: Promise<Stored | null> | null = null;
let pushTimer: ReturnType<typeof setTimeout> | null = null;

function read<T>(k: string): T | null {
  try {
    const raw = localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function write(k: string, v: unknown) {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}

export function getAccount(): Stored | null {
  return read<Stored>(KEY);
}
function setAccount(a: Stored | null) {
  // answers other than `me` don't carry the supporter state: keep the one we know for the same person
  const old = read<Stored>(KEY);
  if (a?.user && !("support" in a.user) && old?.user?.id === a.user.id && old.user.support !== undefined) a = { ...a, user: { ...a.user, support: old.user.support } };
  write(KEY, a);
  // a team member's devices are never counted in analytics, wherever they sign in (Admin › Overview can undo it per device)
  if (a?.user?.staff) setIgnored(true);
  if (typeof window !== "undefined")
    window.dispatchEvent(new Event(ACCOUNT_EVENT));
}

export class ApiError extends Error {
  /** The server's own words for a failure, sent to the team only (admin routes). */
  detail?: string;
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
  }
}

/**
 * The database's bookmark (functions/api, server/d1session.ts): the newest state of the data this tab has seen. Sent with
 * every API call so reads that may come from a nearby copy still show this player's own latest writes (a score just saved
 * is on the leaderboard). One per tab, in sessionStorage: it goes when the tab closes.
 */
const BOOKMARK_KEY = "gl-d1-bm";
const BOOKMARK_HEADER = "x-d1-bookmark";
function readBookmark(): string | null {
  try {
    return sessionStorage.getItem(BOOKMARK_KEY);
  } catch {
    return null;
  }
}
function keepBookmark(b: string | null) {
  try {
    if (b) sessionStorage.setItem(BOOKMARK_KEY, b);
    else sessionStorage.removeItem(BOOKMARK_KEY);
  } catch {
    /* storage blocked: reads simply start fresh */
  }
}

export async function api<T>(
  path: string,
  init: { method?: string; body?: unknown; auth?: boolean } = {},
): Promise<T> {
  const headers: Record<string, string> = {
    "content-type": "application/json",
  };
  const acc = getAccount();
  if (init.auth !== false && acc) headers.authorization = `Bearer ${acc.token}`;
  const bm = readBookmark();
  if (bm) headers[BOOKMARK_HEADER] = bm;
  let res: Response;
  try {
    res = await fetch(`/api/${path}`, {
      method: init.method ?? "GET",
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new ApiError(0, "network");
  }
  const next = res.headers.get(BOOKMARK_HEADER);
  if (next) keepBookmark(next);
  // a server error after sending a bookmark: drop it, so a bad one can never stick to this tab
  else if (bm && res.status >= 500) keepBookmark(null);
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* not json: the API isn't deployed here */
  }
  if (!res.ok || data === null) {
    const code = (data as { error?: string } | null)?.error ?? "offline";
    if (res.status === 503 || data === null) offline = true;
    if (res.status === 401 && code === "no_session") setAccount(null);
    const err = new ApiError(res.status, code);
    const detail = (data as { detail?: unknown } | null)?.detail;
    if (typeof detail === "string") err.detail = detail;
    throw err;
  }
  return data as T;
}

export const isOffline = () => offline;

/**
 * Embedded on another site: guest-only and local-only. No session is created and
 * nothing is sent to leaderboards (third-party storage is unreliable in iframes,
 * and scores from embeds would be easy to fake); saves stay on the device.
 */
let embedded = false;
export function setEmbedded() {
  embedded = true;
  offline = true;
}

/** Make sure this device has a session, creating a silent guest the first time. */
export async function ensureSession(): Promise<Stored | null> {
  if (embedded) return null;
  const acc = getAccount();
  if (acc) return acc;
  if (offline) return null;
  guestPromise ??= api<{ token: string; user: AccountUser }>("guest", {
    method: "POST",
    auth: false,
  })
    .then((r) => {
      // Another tab of this browser made a guest at the same moment: keep that one, so one
      // device stays one player, and remove the spare we just made.
      const other = getAccount();
      if (other) {
        fetch("/api/me", { method: "DELETE", headers: { authorization: `Bearer ${r.token}` } }).catch(() => {});
        return other;
      }
      const a = { token: r.token, user: r.user };
      setAccount(a);
      pushProfileSoon(0);
      return a;
    })
    .catch(() => null)
    .finally(() => {
      guestPromise = null;
    });
  return guestPromise;
}

/** Called by recordGame: queue the result and send it. */
export function afterGame(
  difficulty: string,
  r: { won: boolean; score: number; daily?: string | null; practice?: boolean; board?: number },
  extra: { best?: boolean } = {},
) {
  if (typeof window === "undefined") return;
  // minesweeper predates the "game-mode" naming
  const [game, mode] = difficulty.includes("-")
    ? (difficulty.split("-", 2) as [string, string])
    : ["minesweeper", difficulty];
  // embeds count their own loads (POST /api/embed); a "finish" here would show up in the
  // site's funnel without the matching view and start
  if (!embedded) {
    track(game, "finish");
    visitFinish(game, mode);
    // one more round towards this game's sponsored reward, when it has one running
    void import("@/games/shared/sponsoredRewards").then((m) => m.countSponsoredRound(game)).catch(() => {});
  }
  // league points for every finished round (server/league.ts decides how many); the table server adds online games itself
  if (!embedded && !(mode === "online" && !BROWSER_ONLINE.has(game))) queueLeague({ game, mode, won: r.won, practice: !!r.practice, daily: !!r.daily, best: !!extra.best });
  // online results are decided by the table server; they get their own board later
  // (a game whose rivals play in the browser posts its own: `browserOnline`)
  if (embedded || !boardGames.has(game) || mode === "2p" || (mode === "online" && !BROWSER_ONLINE.has(game))) return;
  // a game coached by "Teach me" is practice: it stays off the leaderboards
  if (r.practice) return;
  const item: Pending = {
    game,
    mode: r.daily ? "daily" : mode,
    score: Math.max(0, Math.round(r.board ?? r.score)),
    won: r.won,
    day: r.daily ?? null,
  };
  const q = read<Pending[]>(QUEUE) ?? [];
  q.push(item);
  write(QUEUE, q.slice(-50));
  void flushScores();
}

/** A finished round waiting to be sent for league points (accounts only; guests' rounds are dropped). */
type LeagueRound = { game: string; mode: string; won: boolean; practice: boolean; daily: boolean; best: boolean };
const LEAGUE_Q = "gl-league-q";
function queueLeague(x: LeagueRound) {
  if (!getAccount()?.user.username) return;
  const q = read<LeagueRound[]>(LEAGUE_Q) ?? [];
  q.push(x);
  write(LEAGUE_Q, q.slice(-20));
  void flushLeague();
}
let leagueBusy = false;
export async function flushLeague() {
  if (leagueBusy) return;
  leagueBusy = true;
  try {
    let q = read<LeagueRound[]>(LEAGUE_Q) ?? [];
    while (q.length) {
      try {
        await api("league/earn", { method: "POST", body: q[0] });
      } catch (e) {
        // network trouble keeps the round for later; anything the server refused is dropped
        if (!(e instanceof ApiError) || e.status >= 500 || e.status === 429 || e.status === 401) break;
      }
      q = q.slice(1);
      write(LEAGUE_Q, q);
    }
    if (typeof window !== "undefined") window.dispatchEvent(new Event(SCORE_EVENT));
  } finally {
    leagueBusy = false;
  }
}

let flushing = false;
export async function flushScores() {
  if (flushing) return;
  flushing = true;
  try {
    const acc = await ensureSession();
    if (!acc) return;
    let q = read<Pending[]>(QUEUE) ?? [];
    while (q.length) {
      try {
        await api("score", { method: "POST", body: q[0] });
      } catch (e) {
        // drop invalid items, keep the rest for later on network trouble
        if (
          e instanceof ApiError &&
          e.status >= 400 &&
          e.status < 500 &&
          e.status !== 401 &&
          e.status !== 429
        ) {
          /* fallthrough: discard */
        } else break;
      }
      q = q.slice(1);
      write(QUEUE, q);
    }
    window.dispatchEvent(new Event(SCORE_EVENT));
  } finally {
    flushing = false;
  }
}

/** Debounced upload of the local profile. */
export function pushProfileSoon(delay = 1500) {
  if (typeof window === "undefined" || offline || !getAccount()) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    const acc = getAccount();
    if (!acc) return;
    api<{ hat: string; level: number }>("profile", {
      method: "PUT",
      body: { profile: loadProfile() },
    })
      .then((r) => {
        const cur = getAccount();
        if (cur && (cur.user.hat !== r.hat || cur.user.level !== r.level))
          setAccount({
            ...cur,
            user: { ...cur.user, hat: r.hat, level: r.level },
          });
      })
      .catch(() => {});
  }, delay);
}

/** Combine two profiles without losing progress from either device. */
export function mergeProfiles(a: Profile, b: Partial<Profile> | null): Profile {
  if (!b) return a;
  const m: Profile = { ...a };
  for (const k of [
    "xp",
    "wins",
    "losses",
    "bestStreak",
    "dailyBestStreak",
  ] as const)
    m[k] = Math.max(a[k] ?? 0, Number(b[k] ?? 0));
  m.hats = Array.from(
    new Set<Hat>([...(a.hats ?? []), ...((b.hats ?? []) as Hat[])]),
  );
  if (b.hat && m.hats.includes(b.hat as Hat) && a.hat === "none")
    m.hat = b.hat as Hat;
  // rewards worn: this device's choice, or the account's when this device has none
  if (!a.eq && b.eq) m.eq = { ...b.eq };
  m.bestScore = { ...(b.bestScore ?? {}) };
  for (const [k, v] of Object.entries(a.bestScore ?? {}))
    m.bestScore[k] = Math.max(v, m.bestScore[k] ?? 0);
  if ((b.dailyLast ?? "") > (a.dailyLast ?? "")) {
    m.dailyLast = b.dailyLast ?? null;
    m.dailyStreak = b.dailyStreak ?? 0;
  }
  // achievements, counters and the daily record: union / max of both devices
  absorbProgress(m, b);
  if (b.id) m.id = b.id;
  return m;
}

export async function refreshMe() {
  const acc = getAccount();
  if (!acc) return null;
  const r = await api<{ user: AccountUser; profile: Partial<Profile> | null; support?: SupportState | null }>(
    "me",
  );
  setAccount({ ...acc, user: { ...r.user, support: r.support ?? null } });
  if (r.profile) {
    saveProfileLocal(mergeProfiles(loadProfile(), r.profile));
    pushProfileSoon();
  }
  return r.user;
}

export async function rename(name: string) {
  const r = await api<{ user: AccountUser }>("me", {
    method: "PATCH",
    body: { name },
  });
  const acc = getAccount();
  if (acc) setAccount({ ...acc, user: r.user });
}

/** Turn the current guest into a real account. */
export async function claim(username: string, password: string) {
  await ensureSession();
  const r = await api<{ user: AccountUser }>("register", {
    method: "POST",
    body: { username, password },
  });
  const acc = getAccount();
  if (acc) setAccount({ ...acc, user: r.user });
}

export async function login(username: string, password: string) {
  // Sent with this device's guest session (if any), so the server folds that guest into
  // the account instead of keeping it as a second player.
  const r = await api<{
    token: string;
    user: AccountUser;
    profile: Partial<Profile> | null;
  }>("login", { method: "POST", body: { username, password } });
  saveProfileLocal(mergeProfiles(loadProfile(), r.profile));
  setAccount({ token: r.token, user: r.user });
  pushProfileSoon(0);
  void flushScores();
}

/** A one-time password link made in Admin › Accounts (/reset-password/#t=…): who it is for, or an error code. */
export async function checkResetLink(token: string) {
  // POST, so the token never sits in an address or a log line
  return api<{ username: string }>("reset/check", { method: "POST", body: { token }, auth: false });
}

/** Sets a new password from a one-time link and signs this device in (every other device is signed out). */
export async function resetPassword(token: string, password: string, keep = false) {
  const r = await api<{ token: string; user: AccountUser; profile: Partial<Profile> | null }>("reset", { method: "POST", body: { token, password, keep } });
  saveProfileLocal(mergeProfiles(loadProfile(), r.profile));
  setAccount({ token: r.token, user: r.user });
  pushProfileSoon(0);
  void flushScores();
}

// ---- Sign in with Google / Discord, "Forgot password?", Me › Sign-in methods (server/auth.ts) ----
export type Provider = "google" | "discord";
export type Methods = {
  username: string;
  password: boolean;
  email: string | null;
  emailOk: boolean;
  google: { email: string | null } | null;
  discord: { email: string | null } | null;
  nameAuto: boolean;
};

/** Leaves for Google/Discord. Sent with this device's guest session, so the guest's progress follows the account. */
export async function authStart(provider: Provider, link = false) {
  await ensureSession();
  const back = location.pathname + location.search;
  const r = await api<{ url: string }>("auth/start", { method: "POST", body: { provider, back, link } });
  location.assign(r.url);
}

/** The page came back from Google/Discord with `#gl-auth=<code>`: trade it for a session. */
export async function authFinish(code: string) {
  const r = await api<{ token: string; fresh: boolean; user: AccountUser; profile: Partial<Profile> | null }>("auth/finish", {
    method: "POST",
    body: { code },
    auth: false,
  });
  saveProfileLocal(mergeProfiles(loadProfile(), r.profile));
  setAccount({ token: r.token, user: r.user });
  pushProfileSoon(0);
  void flushScores();
  return r;
}

export const forgotPassword = (email: string, locale: string) =>
  api<{ ok: true }>("auth/forgot", { method: "POST", body: { email, locale }, auth: false });
export const authMethods = () => api<Methods>("auth/methods");
export const unlinkLogin = (provider: Provider) => api<Methods>("auth/unlink", { method: "POST", body: { provider } });
export const addEmail = (email: string, locale: string) => api<{ ok: true }>("auth/email", { method: "POST", body: { email, locale } });
export const setPassword = (password: string, old?: string) => api<Methods>("auth/password", { method: "POST", body: { password, old } });
export async function usernameFree(u: string) {
  return api<{ free: boolean; bad?: boolean }>(`auth/username/free?u=${encodeURIComponent(u)}`);
}
/** A new Google/Discord account picks its own player name once. */
export async function pickUsername(username: string) {
  const r = await api<{ user: AccountUser }>("auth/username", { method: "POST", body: { username } });
  const acc = getAccount();
  if (acc) setAccount({ ...acc, user: { ...acc.user, ...r.user } });
}

export async function logout() {
  try {
    await api("logout", { method: "POST" });
  } catch {
    /* already gone */
  }
  setAccount(null);
}

export async function deleteAccount() {
  await api("me", { method: "DELETE" });
  setAccount(null);
}

export type BoardRow = {
  rank: number;
  name: string;
  hat: string;
  level: number;
  value: number;
  me: boolean;
};
export type Board = {
  /** `time`: seconds, fewest first (Escape Room); `ms`: milliseconds, fewest first (Reaction Time); `stars`: stars collected (Heartstring, Seesaw). */
  kind: "score" | "wins" | "time" | "ms" | "stars";
  rows: BoardRow[];
  me: { rank: number; value: number } | null;
};

export function leaderboard(
  game: string,
  mode: string,
  period: string,
  day: string,
) {
  // games that keep no scores (write-your-own and talk games) have no board: don't ask the server for one
  if (!boardGames.has(game) && mode !== "online") return Promise.resolve<Board>({ kind: "score", rows: [], me: null });
  const q = new URLSearchParams({ game, mode, period, day });
  return api<Board>(`leaderboard?${q}`);
}

export type History = {
  recent: {
    game: string;
    mode: string;
    score: number;
    won: number;
    at: number;
  }[];
  totals: { game: string; played: number; won: number; best: number }[];
};
export const history = () => api<History>("history");

export type RankRow = {
  rank: number;
  name: string;
  /** What they wear on the boards: "frame~title" (src/lib/rewards.ts parseFlair). */
  hat: string;
  /** Last week's place when it was in the top 3 (1 gold, 2 silver, 3 bronze crown this week), else 0. */
  crown?: number | boolean;
  level: number;
  country: string | null;
  value: number;
  me: boolean;
};
/** Site-wide board: points (XP) this week or all time, people with an account only. */
export type Ranks = {
  rows: RankRow[];
  me: { rank: number; value: number; level: number; country: string | null; next: { name: string; value: number; hat?: string; level?: number; country?: string | null; beat?: { game: string; score: number } } | null } | null;
  claimed: boolean;
  /** When this week's board starts over (ms), null for all time. */
  reset: number | null;
};
export type CountryRanks = {
  rows: { rank: number; country: string; value: number; players: number; me: boolean }[];
  country: string | null;
  reset: number | null;
};
export const ranks = (period: "week" | "all") => api<Ranks>(`ranks?board=players&period=${period}`);

/** Leagues (server/league.ts): your group this week, friends' points, the Hall of fame. */
export type LeagueRow = { rank: number; name: string; hat: string; level: number; country: string | null; pts: number; days: number; crown: number; me: boolean; key: string };
export type League = {
  guest?: boolean;
  week: string;
  ends: number;
  league: number;
  best: number;
  grp: number;
  up: number;
  down: number;
  size: number;
  need: number;
  prizes: number[];
  rows: LeagueRow[];
  last: { league: number; place: number; pts: number; move: number } | null;
  won: { league: number; place: number; xp: number }[];
};
export type LeagueFriend = { rank: number; id: string; name: string; hat: string; level: number; country: string | null; pts: number; days: number; at: number; seen: number; w: number; l: number; me: boolean; nudged: boolean };
export type HallPerson = { name: string; hat: string; country: string | null };
export type Hall = {
  champions: (HallPerson & { week: string; league: number; pts: number })[];
  most: (HallPerson & { week: string; pts: number }) | null;
  legend: (HallPerson & { n: number }) | null;
  wins: (HallPerson & { n: number }) | null;
  first: (HallPerson & { week: string }) | null;
  mine: { weeks: number; best: number; place: number; per: number[]; top: number };
};
export const league = () => api<League>("league");
export const leagueFriends = () => api<{ week: string; rows: LeagueFriend[] }>("league/friends");
export const leagueHall = () => api<Hall>("league/hall");
export const nudgeFriend = (to: string) => api<{ ok: boolean; again?: boolean }>("league/nudge", { method: "POST", body: { to } });
export const countryRanks = (period: "week" | "all") => api<CountryRanks>(`ranks?board=countries&period=${period}`);

/** Supporter program: Patreon's page for this amount ("join") or Patreon's sign-in for someone already supporting ("link"). */
export async function supportStart(mode: "join" | "link", cents: number, back: string) {
  const r = await api<{ url: string }>("support/start", { method: "POST", body: { mode, cents, back } });
  return r.url;
}
/** Hide or show my name on the supporters wall, or unlink Patreon from this account. */
export async function supportMe(change: { wall: boolean } | { unlink: true }) {
  const r = await api<{ support: SupportState | null }>("support/me", { method: "PATCH", body: change });
  const acc = getAccount();
  if (acc) setAccount({ ...acc, user: { ...acc.user, support: r.support } });
  return r.support;
}
