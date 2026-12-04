"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IntentLink as Link } from "@/components/IntentLink";
import type { Locale } from "@/lib/i18n";
import { HeaderSearch } from "../HeaderSearch";
import { HeaderCode } from "../HeaderCode";
import { HeaderMe } from "../HeaderMe";
import { CloseIcon, CrownIcon, FilterIcon, FriendsIcon, SearchIcon } from "./icons";
import site from "../site.module.css";
import h from "./header.module.css";

export type CapsuleWords = {
  search: string;
  searchPlaceholder: string;
  searchT: { games: string; guides: string; noGames: string; daily: string };
  close: string;
  friends: string;
  leaderboard: string;
  me: string;
  filters: string;
  code: string;
  codeShort: string;
};

/** Home's filter button talks to the cover wall (HomeWall) through these window events. */
export const FILTERS_TOGGLE = "gl-filters-toggle";
export const FILTERS_STATE = "gl-filters-state";

/**
 * The header's one glass capsule (5 Dec 2026, approved canvas "GameLake header: premium options", option 2 "one pill"): search
 * (opens inside the capsule), filters (home only), Friends, Leaderboard, "Have a code?", then you. Icons only, each named on
 * hover; the code button is the one with words. Phones keep search, filters and the code here; the rest is in the tab bar.
 * It also marks <html data-scrolled> once the page moves, so the header can fold its wordmark and frost the capsule.
 */
export function HeaderCapsule({
  locale,
  w,
  home,
  filters,
  season,
}: {
  locale: Locale;
  w: CapsuleWords;
  /** the home page's address (search submits there) */
  home: string;
  /** home page: show the filter button */
  filters?: boolean;
  /** the season's links (Christmas, New Year, Valentine's), drawn as round icons */
  season?: ReactNode;
}) {
  const [searching, setSearching] = useState(false);
  const [fOpen, setFOpen] = useState(false);
  const [fOn, setFOn] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  // the sticky header's height, so in-page anchors and sticky panels land below it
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

  useEffect(() => {
    const root = document.documentElement;
    let on = false;
    const look = () => {
      const now = window.scrollY > 8;
      if (now === on) return;
      on = now;
      if (now) root.setAttribute("data-scrolled", "");
      else root.removeAttribute("data-scrolled");
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);

  useEffect(() => {
    if (!filters) return;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ open: boolean; n: number }>).detail;
      setFOpen(d.open);
      setFOn(d.n);
    };
    window.addEventListener(FILTERS_STATE, on);
    return () => window.removeEventListener(FILTERS_STATE, on);
  }, [filters]);

  // a click anywhere else, or Escape with nothing typed, closes search
  useEffect(() => {
    if (!searching) return;
    const down = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setSearching(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const input = boxRef.current?.querySelector("input");
      if (!input || !input.value) setSearching(false);
    };
    document.addEventListener("pointerdown", down);
    window.addEventListener("keydown", key);
    requestAnimationFrame(() => boxRef.current?.querySelector("input")?.focus());
    return () => {
      document.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", key);
    };
  }, [searching]);

  if (searching)
    return (
      <div ref={boxRef} className={`${h.capsule} ${h.searching}`} data-gl-capsule="">
        <HeaderSearch locale={locale} action={home} t={{ label: w.search, placeholder: w.searchPlaceholder, ...w.searchT }} />
        <button type="button" className={h.close} aria-label={w.close} onClick={() => setSearching(false)}>
          <CloseIcon />
        </button>
      </div>
    );

  return (
    <div ref={boxRef} className={h.capsule} data-gl-capsule="">
      <button type="button" className={h.icon} aria-label={w.search} data-tip={w.search} onClick={() => setSearching(true)}>
        <SearchIcon />
      </button>
      {filters && (
        <button
          type="button"
          className={`${h.icon} ${h.filter}`}
          aria-label={w.filters}
          data-tip={w.filters}
          aria-expanded={fOpen}
          aria-haspopup="dialog"
          data-on={fOn > 0 ? "" : undefined}
          data-gl-filter-btn=""
          onClick={() => window.dispatchEvent(new Event(FILTERS_TOGGLE))}
        >
          <FilterIcon />
          {fOn > 0 && <span className={h.dot} aria-hidden="true" />}
        </button>
      )}
      {season}
      <Link href={`${home}together/`} className={`${h.icon} ${h.wide}`} aria-label={w.friends} data-tip={w.friends}>
        <FriendsIcon />
        <span className={`${site.frBadge} ${h.badge}`} aria-hidden="true" />
      </Link>
      <Link href={`${home}leaderboard/`} className={`${h.icon} ${h.wide}`} aria-label={w.leaderboard} data-tip={w.leaderboard}>
        <CrownIcon />
      </Link>
      <HeaderCode locale={locale} label={w.code} short={w.codeShort} />
      <span className={`${h.sep} ${h.wide}`} aria-hidden="true" />
      <Link href={`${home}me/`} className={`${h.me} ${h.wide}`} aria-label={w.me} data-tip={w.me}>
        <HeaderMe className={h.meIcon} />
        <span className={`${site.meDot} ${h.meDot}`} aria-hidden="true" />
      </Link>
    </div>
  );
}
