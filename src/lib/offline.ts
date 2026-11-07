"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Locale } from "./i18n";

/*
  "Download for offline": saves a game's page, the site's built code and its pictures in the
  browser's Cache Storage ("gl-offline"), where the service worker (public/sw.js) finds them when
  there is no internet. Which files belong to which game comes from /offline.json, written at build
  time by scripts/offline-manifest.mjs. What has been saved is remembered in localStorage, so pages
  can show it without opening the cache. When a new release is out, saved games are refreshed in the
  background the next time the site opens online, and files the new release no longer uses are dropped.
*/

export const OFFLINE_CACHE = "gl-offline";
const KEY = "gl-offline";
const CHANGE = "gl-offline-change";

type Manifest = {
  v: string;
  common: string[];
  commonBytes: number;
  games: Record<string, Partial<Record<Locale, { files: string[]; bytes: number }>>>;
};
export type Saved = { locale: Locale; bytes: number; pages: string[]; at: number };
export type OfflineState = { v: string; commonBytes: number; games: Record<string, Saved> };

const EMPTY: OfflineState = { v: "", commonBytes: 0, games: {} };

let cached: OfflineState | null = null;
function read(): OfflineState {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    cached = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached!;
}
function write(next: OfflineState) {
  cached = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: the files are still in the cache */
  }
  window.dispatchEvent(new Event(CHANGE));
}

/** Can this browser save games at all (Cache Storage and a service worker)? */
export const offlineSupported = () =>
  typeof window !== "undefined" && "caches" in window && "serviceWorker" in navigator;

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cached = null;
      cb();
    }
  };
  window.addEventListener(CHANGE, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** The saved games, kept up to date across tabs. Empty during the server render. */
export function useOfflineState(): OfflineState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Whether the browser says it is online (true during the server render). */
export function useOnline(): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("online", cb);
      window.addEventListener("offline", cb);
      return () => {
        window.removeEventListener("online", cb);
        window.removeEventListener("offline", cb);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}

/** Total bytes saved on this device. */
export const savedBytes = (s: OfflineState) =>
  Object.keys(s.games).length ? s.commonBytes + Object.values(s.games).reduce((n, g) => n + g.bytes, 0) : 0;

let manifestPromise: Promise<Manifest> | null = null;
export function getManifest(): Promise<Manifest> {
  manifestPromise ??= fetch("/offline.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error("offline.json " + r.status);
      return r.json() as Promise<Manifest>;
    })
    .catch((e) => {
      manifestPromise = null;
      throw e;
    });
  return manifestPromise;
}

/** Bytes a download of this game would add now (the shared files only count the first time). */
export async function downloadSize(id: string, locale: Locale): Promise<number> {
  const m = await getManifest();
  const g = m.games[id]?.[locale];
  if (!g) return 0;
  const s = read();
  const shared = Object.keys(s.games).length && s.v === m.v ? 0 : m.commonBytes;
  return shared + g.bytes;
}

export type Progress = { done: number; total: number };

/** Fetches every url not already saved, 4 at a time, and stores a plain copy in the offline cache. */
async function saveAll(urls: string[], onProgress?: (p: Progress) => void, signal?: AbortSignal) {
  const cache = await caches.open(OFFLINE_CACHE);
  const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname));
  // pages are refetched each time (they change between releases); built files have unique names
  const todo = urls.filter((u) => u.endsWith("/") || u.endsWith(".txt") || !have.has(u));
  let done = urls.length - todo.length;
  onProgress?.({ done, total: urls.length });
  let next = 0;
  const worker = async () => {
    while (next < todo.length) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      const url = todo[next++];
      const res = await fetch(url, { cache: "no-cache", credentials: "same-origin", signal });
      if (!res.ok) throw new Error(`${url} ${res.status}`);
      // a fresh Response: one that followed a redirect can't answer a page load
      const body = await res.blob();
      await cache.put(url, new Response(body, { status: 200, headers: res.headers }));
      onProgress?.({ done: ++done, total: urls.length });
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}

/** Pages of a game in one language, from its file list. */
const pagesOf = (files: string[]) => files.filter((f) => f.endsWith("/"));

/** Saves one game (and the shared files, the first time) for offline play. */
export async function downloadGame(id: string, locale: Locale, onProgress?: (p: Progress) => void, signal?: AbortSignal) {
  const m = await getManifest();
  const g = m.games[id]?.[locale];
  if (!g) throw new Error("unknown game " + id);
  await saveAll([...m.common, ...g.files], onProgress, signal);
  const s = read();
  write({
    // games saved from an older release keep its id, so refreshSaved() still updates them
    v: Object.keys(s.games).length && s.v !== m.v ? s.v : m.v,
    commonBytes: m.commonBytes,
    games: { ...s.games, [id]: { locale, bytes: g.bytes, pages: pagesOf(g.files), at: Date.now() } },
  });
}

/** Saves every game not yet saved, one after another. Stops quietly when `signal` aborts. */
export async function downloadAll(locale: Locale, onProgress?: (p: Progress & { game: number; games: number }) => void, signal?: AbortSignal) {
  const m = await getManifest();
  const ids = Object.keys(m.games).filter((id) => m.games[id]?.[locale]);
  const todo = ids.filter((id) => !read().games[id]);
  let n = ids.length - todo.length;
  for (const id of todo) {
    if (signal?.aborted) return;
    onProgress?.({ done: 0, total: 1, game: n, games: ids.length });
    try {
      await downloadGame(id, locale, undefined, signal);
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      throw e;
    }
    n++;
    onProgress?.({ done: 1, total: 1, game: n, games: ids.length });
  }
}

/** Removes a saved game; the shared files go too when it was the last one. */
export async function removeGame(id: string) {
  const s = read();
  const { [id]: gone, ...rest } = s.games;
  if (!gone) return;
  write({ ...s, games: rest });
  await prune();
}

/** Drops cached files no saved game needs any more (after a removal or a new release). */
async function prune() {
  const s = read();
  if (!Object.keys(s.games).length) {
    await caches.delete(OFFLINE_CACHE);
    return;
  }
  let m: Manifest;
  try {
    m = await getManifest();
  } catch {
    return; // offline: tidy up next time
  }
  const keep = new Set(m.common);
  for (const [id, g] of Object.entries(s.games)) for (const f of m.games[id]?.[g.locale]?.files ?? []) keep.add(f);
  const cache = await caches.open(OFFLINE_CACHE);
  for (const req of await cache.keys()) if (!keep.has(new URL(req.url).pathname)) await cache.delete(req);
}

let refreshing = false;
/**
 * A new release is out: saves the saved games again from the new file list, then drops the old
 * files. Runs once per page load, online only, and never interrupts play (it only fetches).
 */
export async function refreshSaved() {
  if (refreshing || !navigator.onLine) return;
  const s = read();
  if (!Object.keys(s.games).length) return;
  refreshing = true;
  try {
    const m = await getManifest();
    if (s.v === m.v) return;
    const games: Record<string, Saved> = {};
    await saveAll(m.common);
    for (const [id, g] of Object.entries(s.games)) {
      const files = m.games[id]?.[g.locale];
      if (!files) continue; // a game that was taken off the site
      await saveAll(files.files);
      games[id] = { ...g, bytes: files.bytes, pages: pagesOf(files.files) };
    }
    write({ v: m.v, commonBytes: m.commonBytes, games });
    await prune();
  } catch {
    /* try again on the next visit */
  } finally {
    refreshing = false;
  }
}

/** Keeps saved games current: call once from a component on every page. */
export function useOfflineRefresh() {
  const online = useOnline();
  useEffect(() => {
    if (online && offlineSupported()) void refreshSaved();
  }, [online]);
}

/** "13 MB", "620 KB". */
export function formatBytes(n: number, locale: Locale): string {
  const mb = n / 1e6;
  const fmt = (x: number, d: number) => x.toLocaleString(locale, { maximumFractionDigits: d });
  return mb >= 1 ? `${fmt(mb, mb >= 10 ? 0 : 1)} MB` : `${fmt(Math.max(1, Math.round(n / 1e3)), 0)} KB`;
}

export { noteRecent, useRecent } from "./recent";
