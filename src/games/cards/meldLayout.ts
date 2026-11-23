"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * The melding tables (Burraco, Scala 40, Machiavelli), the approved "Card games: table layouts" canvas (23 Nov 2026):
 * the other side's melds on top, the deck and discards in a strip, your melds above your hand, one row of what to do now
 * and the buttons, then your hand across the width. Card sizes come from the table's width AND height, so full screen
 * makes cards bigger instead of leaving empty felt.
 */
export function useBox(ref: RefObject<HTMLElement | null>): { w: number; h: number } {
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () =>
      setBox((b) => (Math.abs(b.w - el.clientWidth) > 1 || Math.abs(b.h - el.clientHeight) > 1 ? { w: el.clientWidth, h: el.clientHeight } : b));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return box;
}

export type MeldGeo = {
  /** your hand: card width, the step between cards, cards a row */
  hand: number;
  step: number;
  perRow: number;
  /** the deck and the discards */
  pile: number;
  /** cards in the melds on the table */
  meld: number;
  small: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** `w` × `h`: the table's own box; `n`: cards in your hand; `zones`: meld areas stacked above the hand (2, or 1 for a shared table). */
export function fitMeld(w: number, h: number, n: number, zones = 2): MeldGeo {
  const W = Math.max(300, w || 360);
  const H = Math.max(420, h || 600);
  const small = W < 640;
  const side = small ? 16 : 28;
  const cards = Math.max(1, n);
  // one row while the cards still show at least a third of each; two rows past that
  const oneRow = (W - side) / (1 + (cards - 1) * 0.36);
  const rows = oneRow < (small ? 72 : 84) && cards > 6 ? 2 : 1;
  const perRow = Math.ceil(cards / rows);
  const byWidth = (W - side) / (1 + (perRow - 1) * 0.36);
  const byHeight = (H * (rows === 1 ? 0.24 : small ? 0.36 : 0.3)) / rows / 1.4;
  const hand = Math.round(clamp(Math.min(byWidth, byHeight), 40, small ? 96 : 132));
  const step = perRow > 1 ? Math.round(clamp((W - side - hand) / (perRow - 1), hand * 0.3, hand * 0.64)) : hand;
  const pile = Math.round(clamp(Math.min((H * 0.15) / 1.4, W * 0.12), 40, 104));
  const handH = rows * hand * 1.4 + (rows - 1) * 8 + 16;
  const rest = H - handH - (small ? 50 : 58) - (pile * 1.4 + 34) - 24;
  const zoneH = rest / zones;
  const meld = Math.round(clamp(Math.min((zoneH - 44) / 1.4, W * 0.07), 26, 72));
  return { hand, step, perRow, pile, meld, small };
}

/**
 * The height a card table may fill: in full screen the room's own table box (fixed there), on the page the window less
 * the header, the back row and the room's bar. Tables that lay their cards out by hand (Hearts, Crazy Eights) size from it.
 */
export function useTableHeight(stage: RefObject<HTMLElement | null>): number {
  const [h, setH] = useState(600);
  useLayoutEffect(() => {
    const root = document.documentElement;
    let ro: ResizeObserver | null = null;
    const measure = () => {
      const full = root.classList.contains("gl-full");
      const table = stage.current?.querySelector<HTMLElement>("[data-room-table]") ?? stage.current?.closest<HTMLElement>("[data-room-table]");
      const narrow = window.innerWidth < 640;
      // on the page: from the table's own top down to the window's bottom (above the phone tab bar), so the whole table is on screen
      const top = table ? table.getBoundingClientRect().top + window.scrollY : narrow ? 252 : 200;
      const room = window.innerHeight - Math.min(top, narrow ? 300 : 260) - (narrow ? 92 : 24);
      const next = full && table ? table.clientHeight : Math.max(420, Math.min(920, room));
      setH((p) => (Math.abs(p - next) > 2 ? next : p));
    };
    measure();
    const table = stage.current?.querySelector<HTMLElement>("[data-room-table]") ?? stage.current?.closest<HTMLElement>("[data-room-table]");
    if (table && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(table);
    }
    const mo = new MutationObserver(measure);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [stage]);
  return h;
}
