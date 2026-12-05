"use client";

/**
 * Which site notifications this player sees, and what they closed or have seen (Admin › Notifications).
 * Kept light on purpose (every page loads it through NoticeWatch): no account or profile code until someone closes one.
 *
 * Storage: `gl-notice-closed` (ids closed on this device; a signed-in player's closed ids also ride in their profile as `nc`,
 * so they stay closed on every device), `gl-notice-seen` (ids already seen in the bell sheet: no orange dot for them),
 * `gl-notice-shown` (ids already counted as shown, so a view counts once per device).
 */
import { noticeText, type Notice, type NoticeText } from "./noticeTypes";
import { loadSiteConfig } from "./siteConfig";

export const NOTICE_EVENT = "gl-notices";
const CLOSED = "gl-notice-closed";
const SEEN = "gl-notice-seen";
const SHOWN = "gl-notice-shown";
const KEEP = 60;

function read(key: string): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => Number.isInteger(x)) : [];
  } catch {
    return [];
  }
}
function add(key: string, ids: number[]) {
  try {
    const next = [...new Set([...read(key), ...ids])].slice(-KEEP);
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    /* storage off: it just shows again next time */
  }
}
function profileIds(key: "nc" | "ns"): number[] {
  try {
    const v = (JSON.parse(localStorage.getItem("gl-profile") ?? "null") as Record<string, unknown> | null)?.[key];
    return Array.isArray(v) ? v.filter((x): x is number => Number.isInteger(x)) : [];
  } catch {
    return [];
  }
}
const profileClosed = () => profileIds("nc");

/** Keeps a list on the profile too, so the account's other devices agree (5 Dec 2026: read notes came back elsewhere). */
function toProfile(key: "nc" | "ns", ids: number[]) {
  void import("./account")
    .then(async (a) => {
      const { loadProfile, saveProfileLocal } = await import("@/games/shared/profile");
      const p = loadProfile();
      const before = (p[key] ?? []).length;
      p[key] = [...new Set([...(p[key] ?? []), ...ids])].slice(-KEEP);
      if (p[key]!.length === before) return;
      saveProfileLocal(p);
      if (a.getAccount()) a.pushProfileSoon();
    })
    .catch(() => {});
}
function isUser(): boolean {
  try {
    return !!(JSON.parse(localStorage.getItem("gl-account") ?? "null") as { user?: { claimed?: boolean } } | null)?.user?.claimed;
  } catch {
    return false;
  }
}

export type ShownNotice = { n: Notice; text: NoticeText; fresh: boolean };

/** The notifications for this player in this language, newest first, without the closed ones. */
export async function myNotices(locale: string): Promise<ShownNotice[]> {
  const list = (await loadSiteConfig()).notices;
  const closed = new Set([...read(CLOSED), ...profileClosed()]);
  const seen = new Set([...read(SEEN), ...profileIds("ns")]);
  const user = isUser();
  const out: ShownNotice[] = [];
  for (const n of list) {
    if (closed.has(n.id)) continue;
    if ((n.who === "users" && !user) || (n.who === "guests" && user)) continue;
    const text = noticeText(n, locale);
    if (text) out.push({ n, text, fresh: !seen.has(n.id) });
  }
  return out;
}

function changed() {
  window.dispatchEvent(new Event(NOTICE_EVENT));
}

/** Close for good: this device now, and the account's other devices through the profile. */
export function closeNotices(ids: number[]) {
  if (!ids.length) return;
  add(CLOSED, ids);
  changed();
  void import("./account")
    .then(async (a) => {
      const { loadProfile, saveProfileLocal } = await import("@/games/shared/profile");
      const p = loadProfile();
      p.nc = [...new Set([...(p.nc ?? []), ...ids])].slice(-KEEP);
      saveProfileLocal(p);
      if (a.getAccount()) a.pushProfileSoon();
    })
    .catch(() => {});
}

export function markSeen(ids: number[]) {
  if (!ids.length) return;
  add(SEEN, ids);
  toProfile("ns", ids);
  changed();
}

/** The ids not yet counted as shown on this device (and marks them counted). */
export function firstShown(ids: number[]): number[] {
  const done = new Set(read(SHOWN));
  const fresh = ids.filter((id) => !done.has(id));
  add(SHOWN, fresh);
  return fresh;
}
