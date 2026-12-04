"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { buildRow, rowRule, type WallRule } from "@/lib/homeWall";
import { useRowsConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n";
import { IntentLink as Link } from "@/components/IntentLink";
import h from "./hub.module.css";

export type HubTile = {
  id: string;
  href: string;
  img: string | null;
  alt: string;
  name: string;
  line: string;
  /** tag words: daily, online, new */
  tags: { kind: "d" | "o" | "n"; text: string }[];
  /** which chips (their index, 1 = the first after All) show this tile */
  chips: number[];
  clip?: string;
};

/** Scrolls the row before it by a screenful; the arrows show only where the row scrolls (phones). */
export function RowX({ children, wrap, back, more }: { children: ReactNode; wrap?: boolean; back: string; more: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const row = ref.current?.querySelector<HTMLElement>("[data-row]");
    row?.scrollBy({ left: d * Math.max(160, row.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <div ref={ref} className={`${h.rowx} ${wrap ? h.wr : ""}`}>
      <button type="button" className={`${h.ar} ${h.arL}`} aria-label={back} onClick={() => go(-1)}>
        ‹
      </button>
      {children}
      <button type="button" className={`${h.ar} ${h.arR}`} aria-label={more} onClick={() => go(1)}>
        ›
      </button>
    </div>
  );
}

/**
 * The page's chips and its cover wall. Every tile is in the server's HTML; a chip only hides the others. A cover plays its short
 * clip while the pointer rests on it (computers), like the home page.
 */
export function HubWall({
  tiles,
  chips,
  label,
  back,
  more,
  four,
  fold = 0,
  showMore,
  showLess,
  pins,
}: {
  tiles: HubTile[];
  /** chip names, "All" first */
  chips: string[];
  label: string;
  back: string;
  more: string;
  /** a short wall (4 to 8 games): its columns (3 for six games, so no row is left half empty), 0 = the long wall */
  four?: number;
  /** tiles shown before Show more (0 = all) */
  fold?: number;
  showMore?: string;
  showLess?: string;
  /** Admin pins (Admin › Home spotlight › Home rows, key "hub:<id>"): the build's, then the latest for today. */
  pins?: { key: string; locale: Locale; rule: WallRule | null; day: string; bigs: number[] };
}) {
  const live = useRowsConfig(!!pins);
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const ordered = useMemo(() => {
    if (!pins) return tiles;
    const rule = live ? rowRule(live, pins.locale, pins.key) : pins.rule;
    const byId = new Map(tiles.map((t) => [t.id, t]));
    return buildRow(
      tiles.map((t) => t.id),
      rule,
      live && today ? today : pins.day,
    ).flatMap((id) => (byId.has(id) ? [byId.get(id)!] : []));
  }, [tiles, pins, live, today]);
  const bigs = new Set(pins?.bigs ?? []);
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(false);
  const folded = fold > 0 && on === 0 && !open;
  const wallRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = wallRef.current;
    if (!root || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn && (conn.saveData || /2g|3g/.test(conn.effectiveType ?? ""))) return;
    let playing: HTMLElement | null = null;
    let timer = 0;
    const stop = () => {
      playing?.querySelector("video")?.remove();
      playing?.removeAttribute("data-playing");
      playing = null;
    };
    const over = (e: PointerEvent) => {
      const tile = (e.target as Element).closest<HTMLElement>("[data-clip]");
      if (!tile || tile === playing) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        stop();
        const v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.setAttribute("aria-hidden", "true");
        v.src = tile.dataset.clip!;
        v.addEventListener("playing", () => tile.setAttribute("data-playing", ""), { once: true });
        tile.insertBefore(v, tile.children[1] ?? null);
        playing = tile;
        v.play().catch(() => {});
      }, 250);
    };
    const out = (e: PointerEvent) => {
      const tile = (e.target as Element).closest<HTMLElement>("[data-clip]");
      if (!tile || tile.contains(e.relatedTarget as Node)) return;
      clearTimeout(timer);
      if (tile === playing) stop();
    };
    root.addEventListener("pointerover", over);
    root.addEventListener("pointerout", out);
    return () => {
      root.removeEventListener("pointerover", over);
      root.removeEventListener("pointerout", out);
      clearTimeout(timer);
      stop();
    };
  }, []);
  return (
    <>
      {chips.length > 1 && (
        <RowX back={back} more={more}>
          <div className={h.chips} role="group" aria-label={label} data-row="">
            {chips.map((c, i) => (
              <button key={c} type="button" className={h.chip} aria-pressed={on === i} onClick={() => setOn(i)}>
                {c}
              </button>
            ))}
          </div>
        </RowX>
      )}
      <div ref={wallRef} className={`${h.wall} ${four ? h.wall4 : ""} ${folded ? h.folded : ""}`} style={four ? { ["--wc" as string]: four } : undefined}>
        {ordered.map((t, i) => {
          const shown = (on === 0 || t.chips.includes(on)) && !(folded && i >= fold);
          return (
            <Link
              key={t.id}
              href={t.href}
              data-game={t.id}
              data-clip={t.clip}
              className={`${h.tile} ${bigs.has(i) && on === 0 ? h.big : ""}`}
              hidden={!shown}
              data-late={folded && i >= 8 ? "" : undefined}
              style={{ ["--i" as string]: Math.min(i, 14) }}
              aria-label={`${t.name}, ${t.line}`}
            >
              {t.img ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export
                <img src={t.img} alt={t.alt} width={720} height={720} loading={i < 6 ? undefined : "lazy"} decoding="async" data-thumb="" />
              ) : null}
              {t.tags.length > 0 && (
                <span className={h.tags}>
                  {t.tags.map((g) => (
                    <span key={g.kind} className={`${h.tag} ${g.kind === "d" ? h.tagD : g.kind === "o" ? h.tagO : h.tagN}`}>
                      {g.text}
                    </span>
                  ))}
                </span>
              )}
              <span className={h.cap} aria-hidden="true">
                <b>{t.name}</b>
                <span>{t.line}</span>
              </span>
            </Link>
          );
        })}
      </div>
      {fold > 0 && on === 0 && (
        <div className={h.foldRow}>
          <button type="button" className={h.fold} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? showLess : showMore}
          </button>
        </div>
      )}
    </>
  );
}

/** "New … in 13:46:10": time to the player's own midnight, when the dailies change. */
export function HubClock({ label }: { label: string }) {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      const s = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const p = (n: number) => String(n).padStart(2, "0");
      setLeft(`${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={h.clock} aria-live="off">
      <span>{label}</span>
      <b suppressHydrationWarning>{left || " "}</b>
    </div>
  );
}
