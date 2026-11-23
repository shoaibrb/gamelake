"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { RANKS, isRed, rankOf, suitOf, type Card } from "./cards";
import { Face } from "./Face";
import s from "./cards.module.css";
import { SUIT_PATHS } from "./suits";
import { useWornBack } from "../shared/SponsorContext";
import type { Locale } from "@/lib/i18n";

export function SuitIcon({ suit, className }: { suit: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={SUIT_PATHS[suit]} fill="currentColor" />
    </svg>
  );
}

/** Spoken card names (aria labels) per language: Ace, Jack, Queen, King, the four suits, and the word order. */
const NAMES: Record<Locale, { r: [string, string, string, string]; s: [string, string, string, string]; f: (r: string, s: string) => string }> = {
  en: { r: ["Ace", "Jack", "Queen", "King"], s: ["spades", "hearts", "diamonds", "clubs"], f: (r, s) => `${r} of ${s}` },
  es: { r: ["As", "Jota", "Reina", "Rey"], s: ["picas", "corazones", "diamantes", "tréboles"], f: (r, s) => `${r} de ${s}` },
  pt: { r: ["Ás", "Valete", "Dama", "Rei"], s: ["espadas", "copas", "ouros", "paus"], f: (r, s) => `${r} de ${s}` },
  fr: { r: ["As", "Valet", "Dame", "Roi"], s: ["pique", "cœur", "carreau", "trèfle"], f: (r, s) => `${r} de ${s}` },
  it: { r: ["Asso", "Fante", "Donna", "Re"], s: ["picche", "cuori", "quadri", "fiori"], f: (r, s) => `${r} di ${s}` },
  de: { r: ["Ass", "Bube", "Dame", "König"], s: ["Pik", "Herz", "Karo", "Kreuz"], f: (r, s) => `${s} ${r}` },
  pl: { r: ["As", "Walet", "Dama", "Król"], s: ["pik", "kier", "karo", "trefl"], f: (r, s) => `${r} ${s}` },
  tr: { r: ["As", "Vale", "Kız", "Papaz"], s: ["maça", "kupa", "karo", "sinek"], f: (r, s) => `${s} ${r}` },
  nl: { r: ["Aas", "Boer", "Vrouw", "Heer"], s: ["schoppen", "harten", "ruiten", "klaveren"], f: (r, s) => `${r} van ${s}` },
  sv: { r: ["ess", "knekt", "dam", "kung"], s: ["spader", "hjärter", "ruter", "klöver"], f: (r, s) => `${s} ${r}` },
  ja: { r: ["A", "J", "Q", "K"], s: ["スペード", "ハート", "ダイヤ", "クラブ"], f: (r, s) => `${s}の${r}` },
  ko: { r: ["에이스", "잭", "퀸", "킹"], s: ["스페이드", "하트", "다이아몬드", "클럽"], f: (r, s) => `${s} ${r}` },
};
export const cardName = (c: Card, locale: Locale = "en") => {
  const n = NAMES[locale] ?? NAMES.en;
  const k = rankOf(c);
  const r = k === 1 ? n.r[0] : k === 11 ? n.r[1] : k === 12 ? n.r[2] : k === 13 ? n.r[3] : RANKS[k - 1];
  return n.f(r, n.s[suitOf(c)]);
};

/* ------------------------------------------------------------------ */
/* Board                                                               */
/* ------------------------------------------------------------------ */

export type BoardCard = { id: Card; up: boolean };
export type BoardPile = {
  key: string;
  x: number;
  y: number;
  cards: BoardCard[];
  /** Vertical step between cards (px) for face-down and face-up cards; 0 = stacked. */
  downStep?: number;
  upStep?: number;
  /** Fan the last `fanLast` cards to the right by `fanX` px (draw-3 waste). */
  fanX?: number;
  fanLast?: number;
  /** Fan groups of `size` cards to the right by `dx` px (Spider's deals left). */
  groupFan?: { size: number; dx: number };
  /** Lowest y the pile may reach; steps shrink to fit. */
  maxBottom?: number;
  /** What to draw when the pile is empty. */
  slot?: "empty" | "foundation" | "stock" | "recycle" | "none";
  slotLabel?: ReactNode;
  /** What a screen reader calls the empty pile (in the page's language) when slotLabel isn't plain text. */
  slotName?: string;
};

type Props = {
  /** Language of the spoken card names (aria labels). */
  locale?: Locale;
  width: number;
  height: number;
  cw: number;
  ch: number;
  piles: BoardPile[];
  canPick: (pile: string, index: number) => boolean;
  onTap: (pile: string, index: number) => void;
  onDrop: (from: string, index: number, to: string) => boolean;
  /** Cards to flash for a hint. */
  hint?: Card[];
  className?: string;
  ariaLabel: string;
  /** Extra looks for single cards (Pyramid: the picked card, its partners, covered cards). */
  marks?: Map<Card, CardMark>;
  /** Which piles a dragged card may land on (default: any). */
  canDrop?: (from: string, index: number, to: string) => boolean;
};

export type CardMark = "selected" | "glow" | "dim" | "matched";

type Pos = { x: number; y: number; z: number; pile: string; index: number; up: boolean };

/** Where every card sits, given the piles. */
function layout(piles: BoardPile[], ch: number) {
  const pos = new Map<Card, Pos>();
  const bottoms = new Map<string, number>();
  piles.forEach((p, pi) => {
    const n = p.cards.length;
    let down = p.downStep ?? 0;
    let up = p.upStep ?? 0;
    if (p.maxBottom && n > 1 && (down || up)) {
      const downs = p.cards.slice(0, -1).filter((c) => !c.up).length;
      const ups = n - 1 - downs;
      const need = p.y + ch + downs * down + ups * up;
      if (need > p.maxBottom) {
        const room = Math.max(0, p.maxBottom - p.y - ch);
        // squeeze face-up steps first, keeping them readable; then face-down
        const minUp = Math.min(up, ch * 0.2);
        up = ups ? Math.max(minUp, (room - downs * down) / ups) : up;
        if (downs * down + ups * up > room) down = Math.max(2, (room - ups * up) / Math.max(1, downs));
      }
    }
    let y = p.y;
    const fanFrom = p.fanX ? n - Math.min(p.fanLast ?? 3, n) : n;
    p.cards.forEach((c, i) => {
      const x = p.x + (p.fanX && i >= fanFrom ? (i - fanFrom) * p.fanX : 0) + (p.groupFan ? Math.floor(i / p.groupFan.size) * p.groupFan.dx : 0);
      pos.set(c.id, { x, y, z: pi * 200 + i + 1, pile: p.key, index: i, up: c.up });
      if (i < n - 1) y += c.up ? up : down;
    });
    bottoms.set(p.key, (n ? y : p.y) + ch);
  });
  return { pos, bottoms };
}

export function CardBoard({ width, height, cw, ch, piles, canPick, onTap, onDrop, hint, className, ariaLabel, marks, canDrop, locale = "en" }: Props) {
  const { pos, bottoms } = useMemo(() => layout(piles, ch), [piles, ch]);
  // a sponsor's picture on the card backs (set per game in the admin portal)
  const sponsorBack = useWornBack();
  const els = useRef(new Map<Card, HTMLDivElement>());
  const prevUp = useRef(new Map<Card, boolean>());
  const drag = useRef<{ pile: string; index: number; ids: Card[]; sx: number; sy: number; moved: boolean; pid: number } | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const lastSize = useRef(`${cw}x${ch}`);

  // when the table is resized, cards should jump to their new places, not glide
  useLayoutEffect(() => {
    const key = `${cw}x${ch}`;
    if (key === lastSize.current) return;
    lastSize.current = key;
    const el = board.current;
    if (!el) return;
    el.classList.add(s.still);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove(s.still)));
    return () => cancelAnimationFrame(id);
  }, [cw, ch]);

  // quick flip animation when a card turns face up
  useLayoutEffect(() => {
    for (const [id, p] of pos) {
      const was = prevUp.current.get(id);
      const el = els.current.get(id);
      if (was === false && p.up && el) {
        el.classList.remove(s.flip);
        void el.offsetWidth;
        el.classList.add(s.flip);
      }
      prevUp.current.set(id, p.up);
    }
  }, [pos]);

  // hint flash
  useEffect(() => {
    if (!hint?.length) return;
    const list = hint.map((id) => els.current.get(id)).filter(Boolean) as HTMLDivElement[];
    list.forEach((el) => {
      void el.offsetWidth; // restart the flash on a card that was just hinted
      el.classList.add(s.hinted);
    });
    const off = () => list.forEach((el) => el.classList.remove(s.hinted));
    const t = setTimeout(off, 2200);
    // a new hint replaces the old one, even if it's still flashing
    return () => {
      clearTimeout(t);
      off();
    };
  }, [hint]);

  const pileCards = (key: string) => piles.find((p) => p.key === key)?.cards ?? [];

  const down = (e: RPointerEvent, pile: string, index: number) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const cards = pileCards(pile);
    const ids = cards.slice(index).map((c) => c.id);
    drag.current = { pile, index, ids, sx: e.clientX, sy: e.clientY, moved: false, pid: e.pointerId };
    if (canPick(pile, index)) board.current?.setPointerCapture(e.pointerId);
  };

  const move = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.pid !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 7) return;
    if (!canPick(d.pile, d.index)) return;
    d.moved = true;
    d.ids.forEach((id, k) => {
      const el = els.current.get(id);
      const p = pos.get(id);
      if (!el || !p) return;
      el.classList.add(s.dragging);
      el.style.transform = `translate3d(${p.x + dx}px, ${p.y + dy}px, 0)`;
      el.style.zIndex = String(100000 + k);
    });
  };

  const up = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.pid !== e.pointerId) return;
    const reset = () =>
      d.ids.forEach((id) => {
        const el = els.current.get(id);
        const p = pos.get(id);
        if (!el || !p) return;
        el.classList.remove(s.dragging);
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        el.style.zIndex = String(p.z);
      });
    if (!d.moved) {
      onTap(d.pile, d.index);
      return;
    }
    // drop on the pile whose area overlaps the dragged card the most
    const first = pos.get(d.ids[0])!;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    const cx = first.x + dx;
    const cy = first.y + dy;
    let best: string | null = null;
    let bestArea = 0;
    for (const p of piles) {
      if (p.key === d.pile) continue;
      if (canDrop && !canDrop(d.pile, d.index, p.key)) continue;
      const top = p.y;
      const bottom = Math.max(bottoms.get(p.key) ?? p.y + ch, p.y + ch);
      const ox = Math.max(0, Math.min(cx + cw, p.x + cw) - Math.max(cx, p.x));
      const oy = Math.max(0, Math.min(cy + ch, bottom) - Math.max(cy, top));
      const area = ox * oy;
      if (area > bestArea) {
        bestArea = area;
        best = p.key;
      }
    }
    d.ids.forEach((id) => els.current.get(id)?.classList.remove(s.dragging));
    if (!best || !onDrop(d.pile, d.index, best)) reset();
  };

  return (
    <div
      ref={board}
      className={`${s.board} ${className ?? ""}`}
      style={{ width, height, "--cw": `${cw}px`, "--ch": `${ch}px` } as CSSProperties}
      role="group"
      aria-label={ariaLabel}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {piles.map((p) =>
        p.slot && p.slot !== "none" ? (
          <button
            key={`slot-${p.key}`}
            type="button"
            className={`${s.slot} ${s[`slot_${p.slot}`] ?? ""}`}
            style={{ transform: `translate3d(${p.x}px, ${p.y}px, 0)` }}
            onClick={() => !p.cards.length && onTap(p.key, -1)}
            aria-label={p.slotName ?? (typeof p.slotLabel === "string" ? p.slotLabel : p.key)}
            tabIndex={p.cards.length ? -1 : 0}
          >
            {p.slotLabel}
          </button>
        ) : null,
      )}
      {/* always the same DOM order (by card), whatever pile a card is in: if React had to move a card's element
          to follow the piles, the browser would slide the moved cards in from a stale spot (the "card flying in
          from the side" when a move turns over the card underneath). Stacking comes from z-index alone. */}
      {[...pos.entries()].sort((a, b) => a[0] - b[0]).map(([id, p]) => (
        <div
          key={id}
          ref={(el) => {
            if (el) els.current.set(id, el);
            else els.current.delete(id);
          }}
          className={`${s.card} ${p.up ? (isRed(id) ? s.red : s.black) : s.back}${marks?.has(id) ? ` ${s[marks.get(id)!]}` : ""}`}
          style={{ transform: `translate3d(${p.x}px, ${p.y}px, 0)`, zIndex: p.z, "--x": `${p.x}px`, "--y": `${p.y}px` } as CSSProperties}
          onPointerDown={(e) => down(e, p.pile, p.index)}
          role={p.up ? "button" : undefined}
          aria-label={p.up ? cardName(id, locale) : undefined}
          tabIndex={p.up && canPick(p.pile, p.index) ? 0 : -1}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onTap(p.pile, p.index);
            }
          }}
        >
          {p.up ? (
            <Face c={id} compact={cw < 46} />
          ) : sponsorBack ? (
            <span className={s.sponsorBack} style={{ backgroundImage: `url(${sponsorBack})` }} />
          ) : (
            <span className={s.backArt} />
          )}
        </div>
      ))}
    </div>
  );
}
