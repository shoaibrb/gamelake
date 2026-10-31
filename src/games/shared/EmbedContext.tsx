"use client";

import { createContext, useContext } from "react";

/**
 * Set when a game runs inside an embed on another site: where its GameLake page is,
 * so the end card can carry the GameLake link and Share points at gamelake.com
 * rather than at the embed address.
 */
export type EmbedInfo = { gameUrl: string; homeUrl: string };

export const EmbedContext = createContext<EmbedInfo | null>(null);
export const useEmbed = () => useContext(EmbedContext);
