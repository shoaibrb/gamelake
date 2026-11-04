"use client";

import { useEffect, useState } from "react";

/** Sponsor settings from /api/config (cached a minute at the edge); see server/sponsors.ts. */
export type GameSponsor = { back?: string; bg?: string; button?: { label: string; url: string; tag?: string } };
export type SponsorJigsawPic = { id: string; title: string; url: string; src: string };
type SiteConfig = { games: Record<string, GameSponsor>; jigsaw: SponsorJigsawPic[] };

const EMPTY: SiteConfig = { games: {}, jigsaw: [] };
let pending: Promise<SiteConfig> | null = null;
function load(): Promise<SiteConfig> {
  if (!pending)
    pending = fetch("/api/config")
      .then((r) => (r.ok ? r.json() : {}))
      .then((j: { sponsors?: Partial<SiteConfig> }) => ({ games: j.sponsors?.games ?? {}, jigsaw: j.sponsors?.jigsaw ?? [] }))
      .catch(() => EMPTY);
  return pending;
}

function useConfig(on: boolean): SiteConfig | null {
  const [c, setC] = useState<SiteConfig | null>(null);
  useEffect(() => {
    if (!on) return;
    let live = true;
    load().then((x) => live && setC(x));
    return () => {
      live = false;
    };
  }, [on]);
  return c;
}

/** This game's sponsor settings, once loaded (undefined until then or when there are none). */
export function useGameSponsor(gameId: string | null): GameSponsor | undefined {
  return useConfig(!!gameId)?.games[gameId ?? ""];
}

/** Sponsor pictures for Jigsaw (empty until loaded, or when `on` is false, e.g. in embeds). */
export function useSponsorJigsaw(on: boolean): SponsorJigsawPic[] {
  return useConfig(on)?.jigsaw ?? [];
}
