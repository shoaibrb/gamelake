"use client";

import { useId, useMemo } from "react";
import { BADGE_ART } from "./badgeArt";
import { LEAGUE_KEYS } from "./leagueKeys";

/** A league's badge (Bronze … Legend), drawn from the approved canvas art. Gradient ids get a per-badge prefix. */
export function LeagueBadge({ league, size = 40 }: { league: number; size?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const key = LEAGUE_KEYS[Math.max(0, Math.min(6, league))];
  const html = useMemo(() => ({ __html: BADGE_ART[key].replace(/id="G/g, `id="${id}`).replace(/url\(#G/g, `url(#${id}`) }), [key, id]);
  return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={html} style={{ flex: "none" }} />;
}
