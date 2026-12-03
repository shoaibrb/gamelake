/**
 * Notifications: web push with the site's own key (friends' challenges, a taken challenge, the daily puzzles). Works on Android,
 * desktop browsers, and on iPhone once GameLake is added to the Home Screen.
 */
import { loadSiteConfig } from "./siteConfig";
import { getAccount } from "./account";

export type PushState = "unsupported" | "ios-install" | "denied" | "off" | "on";

const isIOS = () => /iPhone|iPad|iPod/i.test(navigator.userAgent);
const standalone = () => window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

function urlB64ToBytes(s: string) {
  const pad = "=".repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

export async function pushState(): Promise<PushState> {
  if (typeof window === "undefined") return "unsupported";
  if (isIOS() && !standalone()) return "ios-install";
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return "unsupported";
  if (Notification.permission === "denied") return "denied";
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager.getSubscription();
  return sub ? "on" : "off";
}

/**
 * Remember the player's language and where a tap should open, for the service worker, and the Daily puzzles
 * sponsor's name while that bundle runs (the reminder then says "presented by …"; admin › Sponsors › Bundles).
 */
/** What the 9 am reminder is about: the daily puzzles, or a couples deck's question of the day (`deck` = its name). */
export type PushTopic = { deck: string };

async function rememberTarget(locale: string, url: string, topic?: PushTopic) {
  const sponsor = topic ? "" : ((await loadSiteConfig()).bundles.daily?.name ?? "");
  const c = await caches.open("gl-push");
  const cfg = { locale, url, ...(sponsor ? { sponsor } : {}), ...(topic ? { kind: "question", deck: topic.deck.slice(0, 60) } : {}) };
  await c.put("/__gl_push", new Response(JSON.stringify(cfg), { headers: { "content-type": "application/json" } }));
}

const sameKey = (a: ArrayBuffer | null | undefined, b: Uint8Array) => {
  if (!a) return false;
  const x = new Uint8Array(a);
  return x.length === b.length && x.every((v, i) => v === b[i]);
};

/** The approved Settings board's four kinds; the bits match server/social.ts KIND_BIT. */
export const PUSH_KINDS = { daily: 1, streak: 8, challenge: 2, reward: 16 } as const;
const OFF_KEY = "gl-push-off";
export function pushOff(): number {
  try {
    return (Number(localStorage.getItem(OFF_KEY)) || 0) & 7;
  } catch {
    return 0;
  }
}
/** Turn one kind on or off and tell the server (when notifications are on). */
export async function setPushKind(kind: keyof typeof PUSH_KINDS, on: boolean, locale: string) {
  const off = on ? pushOff() & ~PUSH_KINDS[kind] : pushOff() | PUSH_KINDS[kind];
  try {
    localStorage.setItem(OFF_KEY, String(off));
  } catch {
    /* storage unavailable */
  }
  await syncPush(locale);
  return off;
}

// a signed-in browser sends its account, so friends' challenges and "took your challenge" reach this device too
const tellServer = (endpoint: string, locale: string) => {
  const acc = getAccount();
  return fetch("/api/push/subscribe", {
    method: "POST",
    headers: { "content-type": "application/json", ...(acc?.token ? { authorization: `Bearer ${acc.token}` } : {}) },
    body: JSON.stringify({ endpoint, locale, tz: -new Date().getTimezoneOffset(), off: pushOff() }),
  });
};

/**
 * Reminders stop silently when the browser swaps a subscription for a new one, or when the server lost the old
 * one. Whenever the page opens with reminders on, tell the server the current address again (it is a harmless
 * upsert), and move to the site's current key if the subscription was made with another.
 */
export async function syncPush(locale: string): Promise<void> {
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    let sub = await reg?.pushManager.getSubscription();
    if (!reg || !sub) return;
    const { key } = (await fetch("/api/push/key").then((r) => r.json())) as { key: string };
    const bytes = urlB64ToBytes(key);
    if (!sameKey(sub.options.applicationServerKey, bytes)) {
      await sub.unsubscribe();
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes });
    }
    await tellServer(sub.endpoint, locale);
  } catch {
    /* offline or blocked: try again next visit */
  }
}

export async function enablePush(locale: string, url: string, topic?: PushTopic): Promise<PushState> {
  const perm = await Notification.requestPermission();
  if (perm !== "granted") return perm === "denied" ? "denied" : "off";
  const reg = (await navigator.serviceWorker.getRegistration()) ?? (await navigator.serviceWorker.register("/sw.js"));
  await navigator.serviceWorker.ready;
  const { key } = (await fetch("/api/push/key").then((r) => r.json())) as { key: string };
  const bytes = urlB64ToBytes(key);
  let sub = await reg.pushManager.getSubscription();
  // a subscription made with another key can never receive our pushes: start over
  if (sub && !sameKey(sub.options.applicationServerKey, bytes)) {
    await sub.unsubscribe();
    sub = null;
  }
  sub = sub ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes }));
  await rememberTarget(locale, url, topic);
  const res = await tellServer(sub.endpoint, locale);
  if (!res.ok) throw new Error("subscribe failed");
  return "on";
}

export async function disablePush(): Promise<PushState> {
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager.getSubscription();
  if (sub) {
    await fetch("/api/push/unsubscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
    await sub.unsubscribe();
  }
  return "off";
}
