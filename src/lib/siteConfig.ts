"use client";

import { useEffect, useState } from "react";

/** What /api/config tells the site (cached a minute at the edge). Sponsors per game id. */
export type SiteSponsors = Record<string, { back?: string; button?: { label: string; url: string } }>;
type SiteConfig = { sponsors: SiteSponsors };

let pending: Promise<SiteConfig> | null = null;
function load(): Promise<SiteConfig> {
  if (!pending)
    pending = fetch("/api/config")
      .then((r) => (r.ok ? r.json() : { sponsors: {} }))
      .then((j: Partial<SiteConfig>) => ({ sponsors: j.sponsors ?? {} }))
      .catch(() => ({ sponsors: {} }));
  return pending;
}

/** This game's sponsor settings, once loaded (undefined until then or when there are none). */
export function useGameSponsor(gameId: string | null) {
  const [v, setV] = useState<SiteSponsors[string] | undefined>(undefined);
  useEffect(() => {
    if (!gameId) return;
    let live = true;
    load().then((c) => live && setV(c.sponsors[gameId]));
    return () => {
      live = false;
    };
  }, [gameId]);
  return v;
}
