/**
 * Getting the next page's code ahead of a tap. out/nav-warm.json (written by scripts/offline-manifest.mjs) lists
 * `shared`: per language, the code every game page needs that the home page doesn't (the game page's frame), and
 * `games`: each game's own files, three.js and the 3D scene included for the 3D games.
 * The shared code is fetched once the page has been idle a moment; a game's own files when a finger or pointer lands on
 * one of its links (`data-game`). Without it a tap on a phone waited about 2 s for those files with nothing moving.
 * Skipped on data saver and 2G. Uses <link rel="prefetch"> where the browser has it, else a low-priority fetch that
 * fills the cache (Safari), so the page's own <script> picks the file up from the cache.
 */
type Warm = { v: string; shared: Record<string, string[] | string>; games: Record<string, string[]>; sizes?: Record<string, number> };

let manifest: Promise<Warm | null> | null = null;
// the 3D games' loading bars read Resource Timing (games/shared/loadProgress.ts): keep more than the default 250 entries,
// or a long visit's early files drop out and a bar would wait for them forever
try {
  if (typeof performance !== "undefined") performance.setResourceTimingBufferSize?.(3000);
} catch {
  /* old browser */
}
const done = new Set<string>();

function thin(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (!!c.saveData || /2g/.test(c.effectiveType ?? ""));
}

export function navManifest(): Promise<Warm | null> {
  if (!manifest) {
    const v = process.env.NEXT_PUBLIC_BUILD ?? "";
    manifest = fetch(`/nav-warm.json?v=${encodeURIComponent(v)}`)
      .then((r) => (r.ok ? (r.json() as Promise<Warm>) : null))
      .catch(() => null);
  }
  return manifest;
}

const linkPrefetch = (() => {
  try {
    return typeof document !== "undefined" && document.createElement("link").relList.supports("prefetch");
  } catch {
    return false;
  }
})();

function fetchFile(file: string) {
  if (done.has(file)) return;
  done.add(file);
  const href = `/_next/static/${file}`;
  if (linkPrefetch) {
    const l = document.createElement("link");
    l.rel = "prefetch";
    l.as = file.endsWith(".css") ? "style" : "script";
    l.href = href;
    document.head.appendChild(l);
  } else {
    fetch(href, { priority: "low" } as RequestInit).catch(() => {});
  }
}

/** Once a page has settled: the game page's frame for this language. */
export function warmShared(locale: string) {
  if (thin()) return;
  navManifest().then((w) => {
    if (!w) return;
    let list = w.shared[locale] ?? w.shared.en;
    if (typeof list === "string") list = w.shared[list] as string[];
    list?.forEach(fetchFile);
  });
}

/** The page's language (<html lang>: pt-BR → pt), whose game text (/gl/…, src/lib/localeSlices.ts) a tap will need. */
function pageLang(): string {
  return (document.documentElement.lang || "en").slice(0, 2);
}

let text: Promise<Record<string, string[]> | null> | null = null;
/** nav-warm-<locale>.json: each game's text files in this language (written by scripts/offline-manifest.mjs). */
function textManifest(): Promise<Record<string, string[]> | null> {
  if (!text) {
    const v = process.env.NEXT_PUBLIC_BUILD ?? "";
    text = fetch(`/nav-warm-${pageLang()}.json?v=${encodeURIComponent(v)}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ text: Record<string, string[]> }>) : null))
      .then((j) => j?.text ?? null)
      .catch(() => null);
  }
  return text;
}

function fetchText(hash: string) {
  const href = `/gl/${hash}.js`;
  if (done.has(href)) return;
  done.add(href);
  const l = document.createElement("link");
  l.rel = "modulepreload"; // the game imports it as a module: fetched and parsed ahead
  l.href = href;
  document.head.appendChild(l);
}

/** A finger or pointer on a link to this game. */
export function warmGame(id: string) {
  if (thin()) return;
  navManifest().then((w) => w?.games[id]?.forEach(fetchFile));
  textManifest().then((t) => t?.[id]?.forEach(fetchText));
}

/**
 * Links that stay on screen for a moment (800 ms) are fetched ahead on a fast connection in a real browser: at most
 * `VISIBLE_MAX` a page, never on data saver, slow networks or inside social apps' browsers (their webviews were slowed
 * down by exactly this, see IntentLink). Returns the cleanup.
 */
const VISIBLE_MAX = 8;
let visibleUsed = 0;
let visiblePath = "";
let io: IntersectionObserver | null = null;
const pending = new Map<Element, { go: () => void; t: number }>();

function roomy(): boolean {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c && (c.saveData || (c.effectiveType && c.effectiveType !== "4g"))) return false;
  // in-app browsers: Instagram, Facebook, Messenger, TikTok, Pinterest, Snapchat, LINE, WeChat
  return !/Instagram|FBAN|FBAV|FB_IAB|Messenger|musical_ly|BytedanceWebview|TikTok|Pinterest|Snapchat|Line\/|MicroMessenger/i.test(navigator.userAgent);
}

/**
 * Runs `fn` once the page itself has finished loading and the phone is idle (4 Dec 2026: on a slow phone the home page
 * fetched seven other pages' data while its own covers and scripts were still coming in, and game pages fetched home and
 * their category page while the game loaded). A game page waits 4 s more, so the game's own files go first.
 */
export function settled(fn: () => void) {
  const idle = () => {
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(fn, { timeout: 3000 });
    else window.setTimeout(fn, 200);
  };
  const after = () => (document.querySelector("[data-player]") ? window.setTimeout(idle, 4000) : idle());
  if (document.readyState === "complete") after();
  else window.addEventListener("load", after, { once: true });
}

export function watchVisible(el: Element, go: () => void): () => void {
  if (!roomy()) return () => {};
  if (visiblePath !== location.pathname) {
    visiblePath = location.pathname;
    visibleUsed = 0;
  }
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const p = pending.get(e.target);
        if (!p) continue;
        window.clearTimeout(p.t);
        if (e.isIntersecting && visibleUsed < VISIBLE_MAX)
          p.t = window.setTimeout(
            () =>
              settled(() => {
                if (visibleUsed >= VISIBLE_MAX || !pending.has(e.target)) return;
                visibleUsed++;
                pending.delete(e.target);
                io?.unobserve(e.target);
                p.go();
              }),
            800,
          );
      }
    },
    { threshold: 0.6 },
  );
  pending.set(el, { go, t: 0 });
  io.observe(el);
  return () => {
    const p = pending.get(el);
    if (p) window.clearTimeout(p.t);
    pending.delete(el);
    io?.unobserve(el);
  };
}
