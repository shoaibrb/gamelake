"use client";

import type { Locale } from "@/lib/i18n";
import { coverAlt } from "@/lib/gameCovers";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { searchGames, searchGuides, type SearchIndex } from "@/lib/search";
import s from "./site.module.css";

type Strings = {
  label: string;
  placeholder: string;
  games: string;
  guides: string;
  noGames: string;
  daily: string;
};

/** One index per language per page load; shared by every search box on the page. */
const cache = new Map<string, Promise<SearchIndex>>();
function loadIndex(locale: string): Promise<SearchIndex> {
  let p = cache.get(locale);
  if (!p) {
    const v = process.env.NEXT_PUBLIC_BUILD ?? "";
    p = fetch(`/search-index/${locale}.json?v=${encodeURIComponent(v)}`).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<SearchIndex>;
    });
    p.catch(() => cache.delete(locale));
    cache.set(locale, p);
  }
  return p;
}

/**
 * Header search with a live dropdown (WAI-ARIA combobox + listbox).
 * The index (games + guide titles) is fetched the first time the box is focused.
 * Enter with nothing highlighted submits the form like before (GET ?q= to the home page).
 */
export function HeaderSearch({ locale, action, t }: { locale: string; action: string; t: Strings }) {
  const router = useRouter();
  const id = useId().replace(/:/g, "");
  const listId = `${id}-list`;
  const boxRef = useRef<HTMLFormElement>(null);
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const games = useMemo(() => (index ? searchGames(index, q) : []), [index, q]);
  const guides = useMemo(() => (index ? searchGuides(index, q) : []), [index, q]);
  const items = useMemo(
    () => [...games.map((g) => g.href), ...guides.map((a) => a.href)],
    [games, guides],
  );
  const hasQuery = q.trim().length > 0;
  const expanded = open && hasQuery && index !== null;

  // keep the sticky header's height in a CSS variable, so in-page anchors land below it
  useEffect(() => {
    const header = boxRef.current?.closest("header");
    if (!header) return;
    const root = document.documentElement;
    const set = () => {
      const sticky = getComputedStyle(header).position === "sticky";
      root.style.setProperty("--header-h", `${sticky ? Math.round(header.getBoundingClientRect().height) : 0}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  // clicking or tapping anywhere outside closes the list
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const prime = () => {
    if (index) return;
    loadIndex(locale).then(setIndex, () => {
      /* offline: the form still submits */
    });
  };

  const go = (href: string) => {
    setOpen(false);
    setActive(-1);
    // Enter on a highlighted row: the bar starts here (a tap on a row is a link click, which NavProgress sees itself)
    window.dispatchEvent(new Event("gl-nav-start"));
    router.push(href);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!hasQuery) return;
      e.preventDefault();
      setOpen(true);
      if (!items.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a < 0 ? (step > 0 ? 0 : items.length - 1) : (a + step + items.length) % items.length));
    } else if (e.key === "Enter") {
      if (expanded && active >= 0 && items[active]) {
        e.preventDefault();
        go(items[active]);
      }
      // otherwise the form submits as before
    } else if (e.key === "Escape") {
      if (expanded) {
        e.preventDefault();
        setOpen(false);
        setActive(-1);
      }
    }
  };

  // keep the highlighted row visible when the list scrolls (short phone screens)
  useEffect(() => {
    if (active >= 0) document.getElementById(`${id}-o${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, id]);

  const optId = (i: number) => `${id}-o${i}`;
  // rows are real links (middle-click / long-press still work) that act as listbox options
  const row = (i: number) => ({
    id: optId(i),
    href: items[i],
    role: "option" as const,
    "aria-selected": i === active,
    tabIndex: -1,
    className: s.sOption,
    onMouseMove: () => i !== active && setActive(i),
    // keep focus in the box while clicking
    onMouseDown: (e: MouseEvent) => e.preventDefault(),
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      go(items[i]);
    },
  });

  return (
    <form ref={boxRef} className={s.search} role="search" action={action}>
      <label htmlFor="q" className="sr-only">
        {t.label}
      </label>
      <svg
        className={s.searchIcon}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20 L16 16" />
      </svg>
      <input
        id="q"
        name="q"
        type="search"
        className={s.searchInput}
        placeholder={t.placeholder}
        autoComplete="off"
        spellCheck={false}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
        value={q}
        onFocus={() => {
          prime();
          setOpen(true);
        }}
        onPointerDown={prime}
        onChange={(e) => {
          setQ(e.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
      />
      <div className={s.sPop} hidden={!expanded}>
        {games.length === 0 && (
          <p className={s.sEmpty} role="status">
            {t.noGames}
          </p>
        )}
        <div id={listId} role="listbox" aria-label={t.label} className={s.sList}>
          {games.length > 0 && (
            <div role="group" aria-labelledby={`${id}-gg`}>
              <div id={`${id}-gg`} className={s.sHead} role="presentation">
                {t.games}
              </div>
              {games.map((g, i) => (
                <a key={g.href} {...row(i)} data-game={g.id}>
                  <span className={s.sThumb} aria-hidden="true">
                    {g.cover && (
                      // eslint-disable-next-line @next/next/no-img-element -- static export, tiny thumbnail
                      <img src={g.cover} alt={coverAlt(locale as Locale, g.name)} width={40} height={40} loading="lazy" decoding="async" />
                    )}
                  </span>
                  <span className={s.sText}>
                    <span className={s.sName}>{g.also ? `${g.name} (${g.also})` : g.name}</span>
                    <span className={s.sMeta}>{g.cat}</span>
                  </span>
                  {g.daily && <span className={s.sChip}>{t.daily}</span>}
                </a>
              ))}
            </div>
          )}
          {guides.length > 0 && (
            <div role="group" aria-labelledby={`${id}-gu`}>
              <div id={`${id}-gu`} className={s.sHead} role="presentation">
                {t.guides}
              </div>
              {guides.map((a, j) => {
                const i = games.length + j;
                return (
                  <a key={a.href} {...row(i)}>
                    <span className={s.sGuideIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 4 H15 L19 8 V20 H5 Z" />
                        <path d="M9 12 H15 M9 16 H13" />
                      </svg>
                    </span>
                    <span className={s.sText}>
                      <span className={s.sName}>{a.title}</span>
                      {a.game && <span className={s.sMeta}>{a.game}</span>}
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
