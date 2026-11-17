"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useGameSponsor } from "@/lib/siteConfig";
import { visitSponsor } from "@/lib/visit";
import { wornSponsoredBack } from "./sponsoredRewards";
import { useEmbed } from "./EmbedContext";

/** Which game is on the page (set by GameBody), so shared parts like the card table can find its sponsor. */
export const GameIdContext = createContext<string | null>(null);

/** This game's sponsor settings, on gamelake.com only (embedded games keep the normal look). */
function useSiteSponsor() {
  const id = useContext(GameIdContext);
  const embed = useEmbed();
  return useGameSponsor(embed ? null : id);
}

/** Which game this page is (null outside a game). */
export const useGameId = () => useContext(GameIdContext);

/** This game's sponsor deal, on gamelake.com only (undefined when it has none running). */
export const useGameDeal = useSiteSponsor;

/**
 * The card back the player wears when it's a sponsored reward (a picture; undefined otherwise). Games that draw their
 * own back art use it; the rest read `--gl-card-back`, which is set for every worn back.
 */
export function useWornBack(): string | undefined {
  const embed = useEmbed();
  const [src, setSrc] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (embed) return;
    const read = () => setSrc(wornSponsoredBack());
    read();
    addEventListener("gl-reward-change", read);
    return () => removeEventListener("gl-reward-change", read);
  }, [embed]);
  return src;
}

/**
 * The sponsor's logo for a game's own in-game spot. Only Rooftop Scramble has one (its billboards): the small spots in other
 * games were removed on 17 Nov 2026 (Shoaib: only big, exclusive spots in games played a lot are worth selling).
 */
const useSponsorSpot = (): { src: string; s: string } | undefined => {
  const d = useSiteSponsor();
  return d?.spot && d.brand.src ? { src: d.brand.src, s: d.brand.s } : undefined;
};

const logoImages = new Map<string, Promise<HTMLImageElement | null>>();
function loadLogo(src: string): Promise<HTMLImageElement | null> {
  let p = logoImages.get(src);
  if (!p) {
    p = new Promise((ok) => {
      const i = new Image();
      i.decoding = "async";
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = src;
    });
    logoImages.set(src, p);
  }
  return p;
}

/** The sponsor's spot logo as a loaded picture, for games drawn on a canvas (null until loaded, or when there is none). */
export function useSponsorSpotImage(): HTMLImageElement | null {
  const spot = useSponsorSpot();
  const src = spot?.src;
  const game = useGameId();
  useEffect(() => {
    if (spot && game) visitSponsor("sv", spot.s, "spot", game);
  }, [spot?.s, game]); // eslint-disable-line react-hooks/exhaustive-deps
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!src) {
      setImg(null);
      return;
    }
    let live = true;
    loadLogo(src).then((i) => live && setImg(i));
    return () => {
      live = false;
    };
  }, [src]);
  return src ? img : null;
}

/** Server components can't use a context Provider directly: this wraps it. */
export function GameIdProvider({ id, children }: { id: string; children: ReactNode }) {
  return <GameIdContext.Provider value={id}>{children}</GameIdContext.Provider>;
}
