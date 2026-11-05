"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useGameSponsor } from "@/lib/siteConfig";
import { useEmbed } from "./EmbedContext";

/** Which game is on the page (set by GameBody), so shared parts like the card table can find its sponsor. */
export const GameIdContext = createContext<string | null>(null);

/** This game's sponsor settings, on gamelake.com only (embedded games keep the normal look). */
function useSiteSponsor() {
  const id = useContext(GameIdContext);
  const embed = useEmbed();
  return useGameSponsor(embed ? null : id);
}

/** The sponsor's card-back picture for this game. */
export const useSponsorBack = (): string | undefined => useSiteSponsor()?.back;

/** The sponsor's backdrop picture for this game (replaces the painted lake behind the board). */
export const useSponsorBackdrop = (): string | undefined => useSiteSponsor()?.bg;

/** The sponsor's logo for this game: picture, link and small text ("Presented by"…). */
export const useSponsorLogo = (): { src: string; url?: string; tag?: string } | undefined => useSiteSponsor()?.logo;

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

/** The sponsor's logo as a loaded picture, for games drawn on a canvas (null until loaded, or when there is none). */
export function useSponsorLogoImage(): HTMLImageElement | null {
  const src = useSponsorLogo()?.src;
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
