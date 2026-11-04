"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useGameSponsor } from "@/lib/siteConfig";
import { useEmbed } from "./EmbedContext";

/** Which game is on the page (set by GameBody), so shared parts like the card table can find its sponsor. */
export const GameIdContext = createContext<string | null>(null);

/** The sponsor's card-back picture for this game, on gamelake.com only (embedded games keep the normal back). */
export function useSponsorBack(): string | undefined {
  const id = useContext(GameIdContext);
  const embed = useEmbed();
  const sp = useGameSponsor(embed ? null : id);
  return sp?.back;
}

/** Server components can't use a context Provider directly: this wraps it. */
export function GameIdProvider({ id, children }: { id: string; children: ReactNode }) {
  return <GameIdContext.Provider value={id}>{children}</GameIdContext.Provider>;
}
