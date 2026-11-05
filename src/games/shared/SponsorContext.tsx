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

/** The sponsor's logo for this game: picture, link, small text ("Presented by"…) and the end-card line. */
export const useSponsorLogo = (): { src: string; url?: string; tag?: string; line?: string } | undefined => useSiteSponsor()?.logo;

/** The "Presented by" chip for the game's top bar: logo, link and small text (undefined when it's off). */
export const useSponsorChipData = (): { src: string; url?: string; tag?: string } | undefined => useSiteSponsor()?.chip;

/**
 * The sponsor's branded table: the board's base colour (`from`) and a second colour for its gradient (`to`,
 * the same as `from` when only one is set). Null when the game has none (keep the normal board).
 */
export const useSponsorTable = (): { from: string; to: string } | null => useSiteSponsor()?.table ?? null;

/**
 * The sponsor's accent colour for this game and the text colour to put on it (#10202a or #ffffff, whichever
 * contrasts better). Null when the game has none (keep the normal accent).
 */
export const useSponsorAccent = (): { accent: string; onAccent: string } | null => useSiteSponsor()?.accent ?? null;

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
