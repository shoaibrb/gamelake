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

/** A finger or pointer on a link to this game. */
export function warmGame(id: string) {
  if (thin()) return;
  navManifest().then((w) => w?.games[id]?.forEach(fetchFile));
}
