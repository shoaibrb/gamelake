"use client";

import { createContext, useContext, type ReactNode } from "react";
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

/** Server components can't use a context Provider directly: this wraps it. */
export function GameIdProvider({ id, children }: { id: string; children: ReactNode }) {
  return <GameIdContext.Provider value={id}>{children}</GameIdContext.Provider>;
}
