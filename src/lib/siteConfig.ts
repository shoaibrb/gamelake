"use client";

import { useEffect, useState } from "react";

import type { PublicAds } from "./adSettings";
import type { TagSetting } from "./gameTags";
import type { Notice } from "./noticeTypes";
import type { SupportPieces } from "./supportSettings";
import type { FeaturedSetting } from "./featured";
import type { RowsSetting, WallSetting } from "./homeWall";
import type { BundleId, PublicGameSponsor, PublicReward, PublicSponsors } from "./sponsorTypes";

/** Sponsor settings from /api/config (cached a minute at the edge); see server/sponsors.ts. */
export type GameSponsor = PublicGameSponsor;
export type SponsorBrand = PublicSponsors["bundles"][BundleId];
export type { BundleId, PublicReward };
/** `dates`: days ("YYYY-MM-DD", the player's local date) on which this picture is the Daily Jigsaw. */
export type SponsorJigsawPic = { id: string; title: string; url: string; src: string; dates?: string[]; s?: string };
/** Detailed logging (admin Health): `game` is a game id or "*" for every page; `until` unix seconds. */
export type DebugLog = { game: string; until: number };
/** `adv`: the Advertise page is switched on (Admin › Sponsors), so the footer links to it. `ads` / `cmp`: guide ads and Google's
 * consent banner (Admin › Ads, src/lib/adSettings.ts), null while off. */
type SiteConfig = { games: Record<string, GameSponsor>; bundles: PublicSponsors["bundles"]; jigsaw: SponsorJigsawPic[]; off: string[]; tags: TagSetting; debug: DebugLog | null; adv: boolean; ads: PublicAds["ads"]; cmp: PublicAds["cmp"]; wall: WallSetting | null; rows: RowsSetting | null; featured: FeaturedSetting | null; sup: SupportPieces | null; notices: Notice[] };

const EMPTY: SiteConfig = { games: {}, bundles: {}, jigsaw: [], off: [], tags: {}, debug: null, adv: false, ads: null, cmp: null, wall: null, rows: null, featured: null, sup: null, notices: [] };
let pending: Promise<SiteConfig> | null = null;
function load(): Promise<SiteConfig> {
  if (!pending)
    pending = fetch("/api/config")
      .then((r) => (r.ok ? r.json() : {}))
      .then((j: { sponsors?: Partial<SiteConfig>; off?: string[]; tags?: TagSetting; debug?: DebugLog | null; adv?: boolean; wall?: WallSetting | null; rows?: RowsSetting | null; featured?: FeaturedSetting | null; sup?: SupportPieces | null; notices?: Notice[] } & Partial<PublicAds>) => ({
        games: j.sponsors?.games ?? {},
        bundles: j.sponsors?.bundles ?? {},
        jigsaw: j.sponsors?.jigsaw ?? [],
        off: Array.isArray(j.off) ? j.off : [],
        tags: j.tags && typeof j.tags === "object" ? j.tags : {},
        debug: j.debug ?? null,
        adv: j.adv === true,
        ads: j.ads ?? null,
        cmp: j.cmp ?? null,
        wall: j.wall && typeof j.wall.rules === "object" ? j.wall : null,
        rows: j.rows && typeof j.rows.rules === "object" ? j.rows : null,
        featured: j.featured && typeof j.featured.cats === "object" ? j.featured : null,
        sup: j.sup && typeof j.sup === "object" ? j.sup : null,
        notices: Array.isArray(j.notices) ? j.notices : [],
      }))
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

/** Guide ads settings (null while off or until loaded). */
export function useGuideAdSettings(on = true): PublicAds["ads"] {
  return useConfig(on)?.ads ?? null;
}

/** Is the Advertise page switched on? false until the settings are loaded. */
export function useAdvertiseOn(on = true): boolean {
  return useConfig(on)?.adv ?? false;
}

/** This game's sponsor settings, once loaded (undefined until then or when there are none). */
export function useGameSponsor(gameId: string | null): GameSponsor | undefined {
  return useConfig(!!gameId)?.games[gameId ?? ""];
}

/** The home wall's pins (null until loaded or when none could be fetched). */
export function useWallConfig(on = true): WallSetting | null {
  return useConfig(on)?.wall ?? null;
}

/** The home rows' pins (null until loaded or when none could be fetched). */
export function useRowsConfig(on = true): RowsSetting | null {
  return useConfig(on)?.rows ?? null;
}

/** The category pages' featured picks (null until loaded or when they couldn't be fetched). */
export function useFeaturedConfig(on = true): FeaturedSetting | null {
  return useConfig(on)?.featured ?? null;
}

/** The settings once loaded (resolves to empty ones if they can't be fetched). For code that has to wait for them. */
export const loadSiteConfig = load;

/** Sponsor pictures for Jigsaw (empty until loaded, or when `on` is false, e.g. in embeds). */
export function useSponsorJigsaw(on: boolean): SponsorJigsawPic[] {
  return useConfig(on)?.jigsaw ?? [];
}

/** Is this game switched off for repairs (admin Health)? null until the settings are loaded. */
export function useGameOff(gameId: string): boolean | null {
  const c = useConfig(true);
  return c ? c.off.includes(gameId) : null;
}

/** The admin's game badges (Admin › Health), null until loaded. */
export function useGameTags(on = true): TagSetting | null {
  return useConfig(on)?.tags ?? null;
}

/** A bundle's sponsor (Daily puzzles, the event, the Valentine's or Christmas pages) while it runs; off in embeds. */
export function useBundleSponsor(id: BundleId | null, on = true): SponsorBrand | undefined {
  return useConfig(on && !!id)?.bundles[id as BundleId];
}

/** Sponsored rewards running now (every game's and the bundles'), for the Rewards sheet and the counting after a round. */
export function useSponsoredRewards(on = true): { game?: string; bundle?: BundleId; reward: PublicReward }[] {
  const c = useConfig(on);
  return c ? sponsoredRewards(c) : [];
}
export function sponsoredRewards(c: { games: Record<string, GameSponsor>; bundles: PublicSponsors["bundles"] }) {
  const out: { game?: string; bundle?: BundleId; reward: PublicReward }[] = [];
  for (const [game, g] of Object.entries(c.games)) if (g.reward) out.push({ game, reward: g.reward });
  for (const [b, x] of Object.entries(c.bundles)) if (x?.reward) out.push({ bundle: b as BundleId, reward: x.reward });
  return out;
}

/** The supporter program's pieces that show (Admin › Supporters), null while it's off or until loaded. Use `useSupport`
 *  (src/lib/useSupport.ts), which also lets the team preview everything while it's off. */
export function useSupportConfig(on = true): SupportPieces | null {
  return useConfig(on)?.sup ?? null;
}
