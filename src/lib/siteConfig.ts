"use client";

import { useEffect, useState } from "react";

/** Sponsor settings from /api/config (cached a minute at the edge); see server/sponsors.ts. */
export type GameSponsor = {
  back?: string;
  button?: { label: string; url: string; tag?: string };
  /** Logo picture, with the sponsor's link and small text when the button has them, and the end-card line. */
  logo?: { src: string; url?: string; tag?: string; line?: string };
  /** "Presented by" chip for the game's top bar (same picture, link and small text as the logo). */
  chip?: { src: string; url?: string; tag?: string };
  /** Branded table: the board's base colour and a second colour for its gradient. */
  table?: { from: string; to: string };
  /** Accent colour, with the text colour that reads best on it. */
  accent?: { accent: string; onAccent: string };
};
/** `dates`: days ("YYYY-MM-DD", the player's local date) on which this picture is the Daily Jigsaw. */
export type SponsorJigsawPic = { id: string; title: string; url: string; src: string; dates?: string[] };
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

/** The settings once loaded (resolves to empty ones if they can't be fetched). For code that has to wait for them. */
export const loadSiteConfig = load;

/** Sponsor pictures for Jigsaw (empty until loaded, or when `on` is false, e.g. in embeds). */
export function useSponsorJigsaw(on: boolean): SponsorJigsawPic[] {
  return useConfig(on)?.jigsaw ?? [];
}
