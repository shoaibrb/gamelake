"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useLoadProgress } from "@/games/shared/loadProgress";
import s from "./gameLoading.module.css";

const LOADING: Record<Locale, string> = {
  en: "Loading",
  es: "Cargando",
  pt: "Carregando",
  tr: "Yükleniyor",
  fr: "Chargement",
  de: "Lädt",
  pl: "Wczytywanie",
  it: "Caricamento",
  nl: "Laden",
  sv: "Laddar",
  ja: "読み込み中",
  ko: "불러오는 중",
};

/**
 * The game page's loading card (Shoaib picked option A of the canvas "Game loading states", 23 Nov 2026): the box is
 * there from the first paint at the game's size, so the page never jumps when the game arrives. The game's cover,
 * blurred, fills it; in front its tile, name, a bar with what has really downloaded (useLoadProgress, every file of the
 * game) and one How to play line. It sits after the game in `.loadWrap` (display: contents): as soon as the game puts
 * anything on the page, CSS (`:has`) hides it, and on older browsers the effect below does. Games drawn on the server
 * (most of them) never show it; the 3D games, drawn only in the browser, show it on a first visit. The card itself fades
 * in after a moment, so a game that comes quickly never flashes it. A game that has nothing to draw until the browser has
 * dealt it (a seed, the saved level: 2048, Solitaire, Word Guess …) renders a `data-gl-wait` placeholder on the server; the
 * card stays up over it (23 Nov 2026: those pages showed an empty box until the game popped in). From the first paint a
 * light sweeps across the box (the skeleton look, Shoaib 23 Nov 2026), under the card.
 */
export function GameLoading({ id, locale, name, cover, alt, tip }: { id: string; locale: Locale; name: string; cover: string | null; alt: string; tip?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const frac = useLoadProgress({ game: id, on: !done, all: true });
  useEffect(() => {
    const me = ref.current;
    const box = me?.parentElement;
    if (!me || !box) return;
    const check = () => {
      for (const el of Array.from(box.children))
        if (el !== me && !(el instanceof HTMLScriptElement) && !(el instanceof HTMLTemplateElement) && !el.hasAttribute("data-gl-wait")) return true;
      return false;
    };
    if (check()) return setDone(true);
    const mo = new MutationObserver(() => {
      if (check()) {
        setDone(true);
        mo.disconnect();
      }
    });
    mo.observe(box, { childList: true });
    return () => mo.disconnect();
  }, []);
  if (done) return null;
  const p = frac == null ? null : Math.max(0.04, frac);
  return (
    <div ref={ref} className={s.load} role="status" aria-live="polite" data-game-loading>
      {cover && <div className={s.bg} style={{ backgroundImage: `url(${cover})` }} aria-hidden />}
      <div className={s.sweep} aria-hidden />
      <div className={s.card}>
        {cover ? <img className={s.tile} src={cover} alt={alt} width={120} height={120} decoding="async" /> : null}
        <div className={s.name}>{name}</div>
        <div className={s.bar} data-known={p != null ? "" : undefined}>
          <i style={p != null ? { width: `${Math.round(p * 100)}%` } : undefined} />
        </div>
        <div className={s.st}>
          {LOADING[locale]}
          {p != null ? ` · ${Math.round(p * 100)}%` : "…"}
        </div>
      </div>
      {tip && <p className={s.tip}>{tip}</p>}
    </div>
  );
}
