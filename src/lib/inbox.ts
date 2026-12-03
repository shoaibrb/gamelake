/**
 * The Me inbox (the approved "Notifications inbox" board, 3 Dec 2026): the account's notes from the server (challenges,
 * a streak about to end, crowns), friend requests, rewards this device saw unlocked, the running event and site news.
 * What has been read is kept on this device: everything older than `gl-inbox-read` (seconds) is read.
 */
import { api, getAccount } from "./account";
import { REWARDS, owns, type Earned } from "./rewards";

export type InboxNote = { id: number; kind: "challenge" | "taken" | "posted" | "streak" | "reward" | "nudge" | "league" | "prize"; who: string; game: string; url: string; at: number };

const READ = "gl-inbox-read";
const HIDE = "gl-inbox-hide";
const KNOWN = "gl-rw-known";
const LOG = "gl-rw-log";
const KEEP_S = 30 * 86_400;
const nowS = () => Math.floor(Date.now() / 1000);

function get<T>(k: string, d: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(k) ?? "null") as T | null;
    return v ?? d;
  } catch {
    return d;
  }
}
function put(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage blocked */
  }
}

export const readAt = () => get<number>(READ, 0);
export const markAllRead = () => put(READ, nowS());
export const hidden = () => new Set(get<string[]>(HIDE, []));
export const hide = (key: string) => put(HIDE, [...hidden(), key].slice(-60));

export async function loadInbox(): Promise<InboxNote[]> {
  if (!getAccount()?.user.username) return [];
  const r = await api<{ notes: InboxNote[] }>("social/inbox").catch(() => null);
  return r?.notes ?? [];
}

/** Rewards that became yours since this device last looked ("kind:id" with when). The first look only remembers. */
export function rewardLog(e: Earned): { k: string; at: number }[] {
  const mine = REWARDS.filter((r) => !("start" in r.unlock) && owns(r, e)).map((r) => `${r.kind}:${r.id}`);
  const known = get<string[] | null>(KNOWN, null);
  let log = get<{ k: string; at: number }[]>(LOG, []).filter((x) => x.at > nowS() - KEEP_S);
  if (known) {
    const was = new Set(known);
    for (const k of mine) if (!was.has(k)) log = [{ k, at: nowS() }, ...log];
  }
  put(KNOWN, mine);
  put(LOG, log.slice(0, 20));
  return log;
}
