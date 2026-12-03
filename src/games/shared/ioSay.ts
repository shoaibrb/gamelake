"use client";

import { useEffect, useRef } from "react";
import { chatOpen } from "./roomSlots";
import type { TableApi } from "./useTable";

/**
 * io games: what each player just said, shown as a bubble over their character on the field (Shoaib approved the "io
 * games: players and chat inside the frame" canvas, 2 Dec 2026). Typed lines show while the chat is shut (open, they're
 * in the panel); quick lines always (public rooms have no panel). `say(seat)` is read by the renderer every frame.
 */
export const SAY_MS = 4500;

export function useIoSay(table: TableApi, quick: readonly string[]) {
  const said = useRef(new Map<number, { text: string; until: number }>());
  const seen = useRef(new Set<number>());
  const items = table.chat;
  useEffect(() => {
    const now = Date.now();
    for (const m of items) {
      if (seen.current.has(m.id)) continue;
      seen.current.add(m.id);
      // only lines from the last few seconds (the chat log you get on sitting down stays in the panel)
      if (now - m.at > SAY_MS) continue;
      const text = m.q !== undefined ? quick[m.q] : chatOpen.now ? "" : m.text;
      if (text) said.current.set(m.seat, { text, until: now + SAY_MS });
    }
  }, [items, quick]);
  const say = useRef((seat: number): string | undefined => {
    const s = said.current.get(seat);
    if (!s) return undefined;
    if (Date.now() > s.until) {
      said.current.delete(seat);
      return undefined;
    }
    return s.text;
  });
  return say.current;
}

export type SayStyle = { bg: string; ink: string; line?: string; font: string; radius?: number; shadow?: string };

/** A speech bubble whose tail points at (x, y): up to two lines of `maxW` px, the rest cut with "…". Screen space. */
export function drawSay(c: CanvasRenderingContext2D, x: number, y: number, text: string, st: SayStyle, maxW = 190) {
  c.save();
  c.font = st.font;
  c.textAlign = "left";
  c.textBaseline = "middle";
  // wrap by words (or characters, for scripts without spaces)
  const words = /\s/.test(text) ? text.split(/(\s+)/) : [...text];
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur + w;
    if (cur && c.measureText(next).width > maxW) {
      lines.push(cur.trimEnd());
      cur = w.trimStart();
      if (lines.length === 2) break;
    } else cur = next;
  }
  if (lines.length < 2 && cur) lines.push(cur);
  else if (cur) {
    let last = lines[1];
    while (last.length > 1 && c.measureText(last + "…").width > maxW) last = last.slice(0, -1);
    lines[1] = last + "…";
  }
  const lh = Math.round(parseInt(st.font.match(/(\d+)px/)?.[1] ?? "13", 10) * 1.3);
  const w = Math.min(maxW, Math.max(...lines.map((l) => c.measureText(l).width))) + 20;
  const h = lines.length * lh + 12;
  const r = st.radius ?? 12;
  const bx = Math.round(x - w / 2);
  const by = Math.round(y - h - 8);
  c.beginPath();
  c.roundRect(bx, by, w, h, r);
  c.moveTo(x - 7, by + h);
  c.lineTo(x, by + h + 8);
  c.lineTo(x + 7, by + h);
  if (st.shadow) {
    c.fillStyle = st.shadow;
    c.save();
    c.translate(3, 3);
    c.fill();
    c.restore();
  }
  c.fillStyle = st.bg;
  c.fill();
  if (st.line) {
    c.strokeStyle = st.line;
    c.lineWidth = 2;
    c.stroke();
    // cover the stroke where the tail meets the box
    c.fillStyle = st.bg;
    c.fillRect(x - 6, by + h - 2, 12, 3);
  }
  c.fillStyle = st.ink;
  lines.forEach((l, i) => c.fillText(l, bx + 10, by + 6 + lh * i + lh / 2));
  c.restore();
}
