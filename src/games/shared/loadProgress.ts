import { useEffect, useState } from "react";
import { navManifest } from "@/lib/navWarm";

/**
 * Real loading progress for the 3D games' start buttons (Pool's Break, Rooftop's Play, Drift's Race): the share of
 * the files they wait for that has arrived, each file weighted by its size (sizes from out/nav-warm.json). A file
 * counts once the browser has it (Resource Timing), so the bar only moves with what has actually come in, and files
 * already in the cache count at once. `game` adds that game's big lazy code (three.js, its scene); `all` counts every file of the
 * game (the page's loading card, GameLoading.tsx), not only the lazy ones. `files` are art
 * paths ("/rooftop/runner.glb"). Returns 0–1, or null while it doesn't know yet (or `on` is false).
 */
export function useLoadProgress({ game, files, on, all }: { game?: string; files?: string[]; on: boolean; all?: boolean }): number | null {
  const [frac, setFrac] = useState<number | null>(null);
  const key = `${game ?? ""}|${all ? 1 : 0}|${(files ?? []).join(",")}`;
  useEffect(() => {
    if (!on || typeof PerformanceObserver === "undefined") return;
    let stop = false;
    let obs: PerformanceObserver | null = null;
    void navManifest().then((w) => {
      if (stop) return;
      const list = [...(game ? (w?.games[game] ?? []).filter((f) => all || f.includes("__")) : []), ...(files ?? [])];
      if (!list.length) return;
      const path = (f: string) => (f.startsWith("/") ? f : `/_next/static/${f}`);
      const want = new Map(list.map((f) => [path(f), w?.sizes?.[f] ?? 100_000]));
      const total = [...want.values()].reduce((a, b) => a + b, 0);
      const got = new Set<string>();
      const add = (entries: PerformanceEntryList) => {
        let changed = false;
        for (const e of entries) {
          let p = "";
          try {
            p = new URL(e.name).pathname;
          } catch {
            continue;
          }
          if (want.has(p) && !got.has(p)) {
            got.add(p);
            changed = true;
          }
        }
        if (!changed && got.size) return;
        let done = 0;
        for (const p of got) done += want.get(p) ?? 0;
        setFrac(Math.min(1, done / total));
      };
      add(performance.getEntriesByType("resource"));
      obs = new PerformanceObserver((l) => add(l.getEntries()));
      obs.observe({ type: "resource" });
    });
    return () => {
      stop = true;
      obs?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key stands for game + files
  }, [key, on]);
  return on ? frac : null;
}

/** "45%" for a 0–1 share, or "" while unknown. */
export const pct = (f: number | null) => (f == null ? "" : `${Math.round(f * 100)}%`);
