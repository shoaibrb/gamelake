/**
 * Friends, the age check and privacy choices: the browser side of server/social.ts and the challenge routes in
 * functions/rt. The age flag is also kept on this browser (`gl-age`, "1" = 13 or older, "2" = under 13), so an
 * account made later on the same browser gets the same answer and a fresh account can't skip the question.
 */
import { api, getAccount, refreshMe } from "./account";

export type Age = 0 | 1 | 2;
export type Privacy = { r: 0 | 1 | 2; c: 0 | 1; o: 0 | 1 };
export type Person = { id: string; name: string; hat: string; level: number; seen: number };
export type Social = {
  age: Age;
  prv: Privacy;
  friends: Person[];
  incoming: (Person & { game: string | null; at?: number })[];
  outgoing: string[];
  blocked: Person[];
  /** people you sat at a table with lately who aren't friends yet (newest first) */
  met?: (Person & { game: string; at: number })[];
  /** friend id → game → [your wins, your losses] */
  h2h?: Record<string, Record<string, [number, number]>>;
};
export type PlayerCard = {
  player: { id: string; name: string; hat: string; level: number };
  friend: boolean;
  sent: boolean;
  got: boolean;
  blocked: boolean;
  played: { game: string; at: number } | null;
  canAdd: boolean;
};
export type ChallengeEntry = { code: string; game: string; uid: string; name: string; hat: string; level: number; scope: 0 | 1; at: number; until?: number };
export type ChallengeList = { games: Record<string, number>; mine: ChallengeEntry | null; friends: ChallengeEntry[]; last: Record<string, number>; now: number };

const AGE_KEY = "gl-age";
export const SOCIAL_EVENT = "gl-social";

function browserAge(): Age {
  try {
    // the team asked this account to answer again: this browser's old answer no longer counts
    if (getAccount()?.user.ageAsk) localStorage.removeItem(AGE_KEY);
    const v = localStorage.getItem(AGE_KEY);
    return v === "1" ? 1 : v === "2" ? 2 : 0;
  } catch {
    return 0;
  }
}

/** This person's age flag: the account's if it has one, else this browser's. */
export function myAge(): Age {
  const a = getAccount()?.user.age;
  return a === 1 || a === 2 ? a : browserAge();
}

/** Only the year is asked, so a year that may be 12 or 13 counts as 13 (the same rule as the server). */
export function flagFor(year: number): Age {
  const y = new Date().getFullYear();
  if (!Number.isInteger(year) || year < y - 120 || year > y) return 0;
  return y - year >= 13 ? 1 : 2;
}

/** The answer to "Before you chat": kept on this browser and on the account (once set, it never changes). */
export async function confirmAge(year: number): Promise<Age> {
  const flag = flagFor(year);
  if (!flag) return 0;
  // an earlier answer on this browser stands: picking another year doesn't change it
  const kept = browserAge() || flag;
  try {
    localStorage.setItem(AGE_KEY, String(kept));
  } catch {
    /* storage blocked: the account keeps it */
  }
  const acc = getAccount();
  if (acc?.user.username) {
    await api("social/age", { method: "POST", body: { flag: kept } }).catch(() => null);
    await refreshMe().catch(() => null);
  }
  window.dispatchEvent(new Event(SOCIAL_EVENT));
  return myAge();
}

/** A signed-in account that hasn't answered yet, on a browser that has: the browser's answer goes to the account. */
export async function syncAge() {
  const acc = getAccount();
  const b = browserAge();
  if (!acc?.user.username || !b || acc.user.age) return;
  await api("social/age", { method: "POST", body: { flag: b } }).catch(() => null);
  await refreshMe().catch(() => null);
}

export const loadSocial = () => api<Social>("social");
export const playerCard = (id: string) => api<PlayerCard>(`social/player/${id}`);
const post = (p: string, body: unknown) =>
  api<{ ok?: boolean; sent?: boolean; friends?: boolean }>(p, { method: "POST", body }).then((r) => {
    window.dispatchEvent(new Event(SOCIAL_EVENT));
    return r;
  });
export const requestFriend = (id: string) => post("social/request", { id });
export const requestByName = (name: string) => post("social/request", { name });
export const acceptFriend = (id: string) => post("social/accept", { id });
export const declineFriend = (id: string) => post("social/decline", { id });
export const unfriend = (id: string) => post("social/unfriend", { id });
export const block = (id: string) => post("social/block", { id });
export const unblock = (id: string) => post("social/unblock", { id });
export const setPrivacy = (p: Privacy) => api<{ prv: Privacy }>("social/privacy", { method: "PATCH", body: p });

/** Calls to the table server's doorway (functions/rt). */
async function rt<T>(path: string, b: unknown = {}): Promise<T> {
  const acc = getAccount();
  if (!acc) throw new Error("no_session");
  const r = await fetch(`/rt/${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${acc.token}` },
    body: JSON.stringify(b),
  });
  if (!r.ok) throw new Error(String(r.status));
  return (await r.json()) as T;
}

export const onlineFriends = (ids: string[]) => rt<{ online: string[] }>("online", { ids }).then((r) => new Set(r.online));
/** The same, with the game page each online friend is on ("Playing Chess"). */
export const onlineNow = (ids: string[]) =>
  rt<{ online: string[]; playing?: Record<string, string> }>("online", { ids }).then((r) => ({ on: new Set(r.online), playing: r.playing ?? {} }));
export const listChallenges = () => rt<ChallengeList>("challenges");
export const postChallenge = (code: string, scope: 0 | 1) => rt<{ ok?: boolean; until?: number }>("challenge", { code, scope });
export const cancelChallenge = () => rt<{ ok: boolean }>("challenge/cancel");
export const takeChallenge = (q: { game?: string; code?: string; locale?: string }) => rt<{ code: string | null; game?: string }>("take", q);
/** A direct challenge to friends: the table is already made (an invite table); they get a pop-up or a notification. */
export const challengeFriends = (code: string, to: string[]) => rt<{ ok: boolean; live: number }>("ping", { kind: "challenge", code, to });

/** Posting a challenge from the Friends tab: the game page opens its invite step and posts the table it makes. */
const POST_KEY = "gl-post-challenge";
export function wantPost(game: string, scope: 0 | 1) {
  try {
    sessionStorage.setItem(POST_KEY, JSON.stringify({ game, scope, at: Date.now() }));
  } catch {
    /* blocked: the table is made but not listed */
  }
}
/** Is a challenge about to be posted for this game (without using the wish up)? */
export function postWished(game: string): boolean {
  try {
    const w = JSON.parse(sessionStorage.getItem(POST_KEY) ?? "null") as { game: string; at: number } | null;
    return !!w && w.game === game && Date.now() - w.at <= 5 * 60_000;
  } catch {
    return false;
  }
}
export function takePostWish(game: string): { scope: 0 | 1 } | null {
  try {
    const raw = sessionStorage.getItem(POST_KEY);
    if (!raw) return null;
    const w = JSON.parse(raw) as { game: string; scope: 0 | 1; at: number };
    if (w.game !== game || Date.now() - w.at > 5 * 60_000) return null;
    sessionStorage.removeItem(POST_KEY);
    return { scope: w.scope === 1 ? 1 : 0 };
  } catch {
    return null;
  }
}
/** A direct challenge from a friend row: who to ask once the invite table is made. */
const ASK_KEY = "gl-challenge-to";
export function wantChallenge(game: string, to: string, name: string) {
  try {
    sessionStorage.setItem(ASK_KEY, JSON.stringify({ game, to, name, at: Date.now() }));
  } catch {
    /* blocked */
  }
}
export function takeChallengeWish(game: string): { to: string; name: string } | null {
  try {
    const raw = sessionStorage.getItem(ASK_KEY);
    if (!raw) return null;
    const w = JSON.parse(raw) as { game: string; to: string; name: string; at: number };
    if (w.game !== game || Date.now() - w.at > 5 * 60_000) return null;
    sessionStorage.removeItem(ASK_KEY);
    return { to: w.to, name: String(w.name ?? "") };
  } catch {
    return null;
  }
}
