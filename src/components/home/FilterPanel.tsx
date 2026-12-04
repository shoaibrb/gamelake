"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Category } from "@/lib/gameCovers";
import type { Locale } from "@/lib/i18n";
import { wallStrings } from "@/lib/wallStrings";
import { filterWords } from "@/lib/filterWords";
import { useSwipeDown } from "@/lib/useSwipeDown";
import { KIND_ACCENT, KindBadge } from "./KindIcon";
import p from "./filters.module.css";

export type FilterState = { solo: boolean; duo: boolean; group: boolean; online: boolean; local: boolean; cats: Category[]; genre: string | null; occ: string | null };
type Kind = { kind: Category; name: string };
type Occ = { id: string; label: string };

const I = (d: ReactNode, size = 22) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const P1 = I(<><circle cx="12" cy="8" r="3.4" /><path d="M5.5 20c.8-3.6 3.3-5.6 6.5-5.6s5.7 2 6.5 5.6" /></>);
const P2 = I(<><circle cx="8.5" cy="8.5" r="3" /><circle cx="16" cy="8.5" r="3" /><path d="M2.5 20c.7-3.2 3-5 6-5s5.3 1.8 6 5M14 15.2c3.4-.6 6.2 1.2 7 4.8" /></>);
const P3 = I(<><circle cx="12" cy="7" r="2.7" /><circle cx="5.5" cy="10" r="2.3" /><circle cx="18.5" cy="10" r="2.3" /><path d="M7 20c.6-3 2.5-4.7 5-4.7s4.4 1.7 5 4.7M1.8 19c.4-2.3 1.8-3.6 3.7-3.6M22.2 19c-.4-2.3-1.8-3.6-3.7-3.6" /></>);
const GLOBE = I(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17" /></>, 20);
const DEVICE = I(<><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /><circle cx="4" cy="9" r="1.3" /><circle cx="20" cy="9" r="1.3" /></>, 20);
const TICK = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#06140a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const X = I(<path d="M6 6l12 12M18 6L6 18" />, 16);
const CHEV = I(<path d="M6 9l6 6 6-6" />, 18);

/**
 * The home page's filters as a glass panel that drops from the header's filter icon (computers and tablets) or a bottom sheet
 * (phones), built to the approved boards "Filters, computer/tablet/phone: open". Every tap applies at once (the wall behind
 * changes); Show games closes it.
 */
export function FilterPanel({
  locale,
  f,
  update,
  kinds,
  genres,
  occasions,
  picked,
  close,
}: {
  locale: Locale;
  f: FilterState;
  update: (next: FilterState) => void;
  kinds: Kind[];
  /** [id, name] of the genres that fit the kinds picked */
  genres: [string, string][];
  occasions: Occ[];
  picked: number;
  close: () => void;
}) {
  const t = wallStrings[locale];
  const w = filterWords[locale];
  const ref = useRef<HTMLDivElement>(null);
  useSwipeDown(ref, close, true);

  // computers: sit under the header's filter icon, the little arrow pointing at it
  useLayoutEffect(() => {
    const place = () => {
      const el = ref.current;
      const btn = document.querySelector<HTMLElement>("[data-gl-filter-btn]");
      if (!el || !btn) return;
      const r = btn.getBoundingClientRect();
      const cap = btn.closest("[data-gl-capsule]")?.getBoundingClientRect() ?? r;
      const vw = document.documentElement.clientWidth;
      const right = Math.max(12, Math.round(vw - cap.right));
      const leftEdge = vw - right - el.offsetWidth;
      el.style.setProperty("--pr", `${right}px`);
      el.style.setProperty("--pt", `${Math.round(r.bottom + 12)}px`);
      el.style.setProperty("--ax", `${Math.round(r.left + r.width / 2 - leftEdge - 7)}px`);
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("button")?.focus());
    return () => window.removeEventListener("keydown", key);
  }, [close]);

  const flip = (k: "solo" | "duo" | "group" | "online" | "local") =>
    update({ ...f, [k]: !f[k], ...(k === "online" && !f.online ? { local: false } : {}), ...(k === "local" && !f.local ? { online: false } : {}) });
  const flipCat = (c: Category) => update({ ...f, cats: f.cats.includes(c) ? f.cats.filter((x) => x !== c) : [...f.cats, c] });

  const seat = (k: "solo" | "duo" | "group", icon: ReactNode, label: string) => (
    <button key={k} type="button" className={p.seat} aria-pressed={f[k]} onClick={() => flip(k)}>
      {icon}
      <span>{label}</span>
    </button>
  );
  const way = (k: "online" | "local", icon: ReactNode, label: string, sub: string) => (
    <button type="button" className={p.way} aria-pressed={f[k]} onClick={() => flip(k)}>
      <span className={p.wayIcon}>{icon}</span>
      <span className={p.wayText}>
        <b>{label}</b>
        <span>{sub}</span>
      </span>
      {f[k] && <span className={p.tick}>{TICK}</span>}
    </button>
  );

  const head = (title: string, extra?: ReactNode) => (
    <div className={p.h3}>
      <h3>{title}</h3>
      {extra}
    </div>
  );

  return (
    <>
      <div className={p.scrim} onClick={close} aria-hidden="true" />
      <div ref={ref} className={p.panel} role="dialog" aria-modal="true" aria-label={t.filters}>
        <span className={p.arrow} aria-hidden="true" />
        <span className={p.grab} aria-hidden="true" />
        <div className={p.head}>
          <h2>{t.filters}</h2>
          {picked > 0 && <span className={p.count}>{w.on(picked)}</span>}
          <button type="button" className={p.x} aria-label={w.close} onClick={close}>
            {X}
          </button>
        </div>
        <div className={p.body}>
          <div className={p.colA}>
            <section>
              {head(t.players)}
              <div className={p.seats}>
                {seat("solo", P1, t.solo)}
                {seat("duo", P2, t.duo)}
                {seat("group", P3, w.group)}
              </div>
            </section>
            <section>
              {head(w.howPlay)}
              <div className={p.ways}>
                {way("online", GLOBE, t.online, w.onlineSub)}
                {way("local", DEVICE, t.local, w.localSub)}
              </div>
            </section>
            <section className={p.genreSec}>
              {head(t.genre)}
              <label className={p.select}>
                <span className="sr-only">{t.genre}</span>
                <select value={f.genre ?? ""} onChange={(e) => update({ ...f, genre: e.target.value || null })}>
                  <option value="">{w.anyGenre}</option>
                  {genres.map(([g, name]) => (
                    <option key={g} value={g}>
                      {name}
                    </option>
                  ))}
                </select>
                {CHEV}
              </label>
            </section>
          </div>
          <div className={p.colB}>
            <section>
              {head(
                w.kind,
                f.cats.length > 0 && (
                  <button type="button" className={p.clear} onClick={() => update({ ...f, cats: [] })}>
                    {w.clear}
                  </button>
                ),
              )}
              <div className={p.kinds}>
                {kinds.map((k) => (
                  <button
                    key={k.kind}
                    type="button"
                    className={p.kindTile}
                    aria-pressed={f.cats.includes(k.kind)}
                    onClick={() => flipCat(k.kind)}
                    style={{ "--k": KIND_ACCENT[k.kind] } as CSSProperties}
                  >
                    <KindBadge kind={k.kind} size={28} />
                    <span>{k.name}</span>
                  </button>
                ))}
              </div>
            </section>
            {occasions.length > 0 && (
              <section>
                {head(t.occasion)}
                <div className={p.occs}>
                  {occasions.map((o) => (
                    <button key={o.id} type="button" className={p.occ} aria-pressed={f.occ === o.id} onClick={() => update({ ...f, occ: f.occ === o.id ? null : o.id })}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
        <div className={p.foot}>
          <button
            type="button"
            className={p.clearAll}
            onClick={() => update({ solo: false, duo: false, group: false, online: false, local: false, cats: [], genre: null, occ: null })}
          >
            {t.clearAll}
          </button>
          <button type="button" className={p.show} onClick={close}>
            {w.showGames}
          </button>
        </div>
      </div>
    </>
  );
}
