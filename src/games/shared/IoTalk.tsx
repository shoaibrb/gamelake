"use client";

import { createPortal } from "react-dom";
import { useMemo } from "react";
import type { Locale } from "@/lib/i18n";
import { readableOn } from "@/lib/contrast";
import { EmotePicker, RoomInvite } from "./Online";
import { TableChat } from "./TableChat";
import { useRoomSlots } from "./roomSlots";
import type { TableApi } from "./useTable";
import o from "./online.module.css";

/**
 * io games' talk tools in their own bar (Shoaib approved the "io games: players and chat inside the frame" canvas,
 * 2 Dec 2026, built after Reversi's and Chess's): reactions with the game's quick lines, the chat (party rooms) and
 * Invite, portalled into the bar's slot (`CozyBar slot`). The chat opens in the frame's chat column on a computer
 * (`useRoomSlots().chat`) and as a half-height sheet on a phone. `colors`: name colours that read on the chat's material.
 */
export function IoTalk({
  table,
  locale,
  quick,
  colors,
  bg,
}: {
  table: TableApi;
  locale: Locale;
  quick: readonly string[];
  colors: string[];
  /** The chat's background colour: names are mixed toward white or black until they read on it (4.5:1). */
  bg: string;
}) {
  const slots = useRoomSlots();
  const names = useMemo(() => {
    const dark = contrastLum(bg) < 0.5;
    return colors.map((c) => readableOn(c, [bg], dark ? "#ffffff" : "#000000"));
  }, [colors, bg]);
  const v = table.view;
  if (!v || !slots?.tools) return null;
  return createPortal(
    <>
      <EmotePicker table={table} locale={locale} className={o.barTool} down quick={quick} />
      {v.chat && <TableChat table={table} locale={locale} colors={names} slot={slots.chat} bar={o.barTool} quick={quick} short />}
      <RoomInvite table={table} locale={locale} className={o.barTool} />
    </>,
    slots.tools,
  );
}

/** Rough lightness of a #rrggbb colour (0 dark – 1 light). */
function contrastLum(hex: string): number {
  const n = parseInt(hex.slice(1, 7), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}
