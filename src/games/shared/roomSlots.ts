"use client";

import { createContext, useContext, useMemo, useState } from "react";

/**
 * Where an online table's parts go inside a game's own frame (Shoaib approved the "Board games batch 1" mockups,
 * 29 Nov 2026): the score, reactions, chat and table menu in the frame's bar (`tools`), and the chat panel beside the
 * table on a computer (`chat`). A frame provides them (RoomFrame, Gomoku); OnlineBar with `plates` fills them.
 */
export type RoomSlots = { tools: HTMLElement | null; chat: HTMLElement | null };

export const RoomSlotsContext = createContext<RoomSlots | null>(null);

export const useRoomSlots = () => useContext(RoomSlotsContext);

/** While the table chat is open, the plates leave a new line to the chat (no bubble). Set by TableChat. */
export const chatOpen = { now: false };

/** A frame of its own (the Cozy kit, Gomoku): the two slot elements and the context value to provide. */
export function useSlotEls() {
  const [tools, setTools] = useState<HTMLElement | null>(null);
  const [chat, setChat] = useState<HTMLElement | null>(null);
  const slots = useMemo<RoomSlots>(() => ({ tools, chat }), [tools, chat]);
  return { slots, setTools, setChat };
}
