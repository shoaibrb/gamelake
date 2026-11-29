"use client";

/*
 * The home page (29 Nov 2026, built to Shoaib's approved canvas "GameLake homepage: filters"): a wall of covers first,
 * a slim filter bar that folds away (Solo / Duo / 3+, Online / Same device, More filters: kinds of game, genre,
 * occasion), then "New on GameLake" and one row per kind of game, each with Show more / Show less. Nothing picked = every
 * game. Every tile is rendered with the page (all game links are in the HTML); Show more only lifts a CSS limit.
 * A cover plays its short clip on hover (computers) or when it rests mid-screen (phones), when one exists in
 * /previews/; without one it slowly zooms. Filters live in the address (?players=solo,duo&online=1&cat=io,arcade).
 */
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { buildRow, buildWall, rowRule, wallRule as wallRule_, type WallRule } from "@/lib/homeWall";
import { useRowsConfig, useWallConfig } from "@/lib/siteConfig";
import type { Category } from "@/lib/gameCovers";
import type { Locale } from "@/lib/i18n";
import { wallStrings } from "@/lib/wallStrings";
import { useSwipeDown } from "@/lib/useSwipeDown";
import { IntentLink } from "../IntentLink";
import { GameTagBadge } from "../GameTagBadge";
import { KIND_ACCENT, KindBadge, KindGlyph } from "./KindIcon";
import w from "./wall.module.css";

export type WallGame = {
  id: string;
  name: string;
  href: string;
  cover: string | null;
  alt: string;
  kind: Category;
  kindName: string;
  genre: string | null;
  min: number;
  max: number;
  on: boolean;
  lo: boolean;
  occ: string[];
  /** a variation page: only listed while one of its occasions is picked */
  only?: boolean;
  /** a seasonal game: filtered views list it only under its occasion */
  season?: boolean;
  playtest?: boolean;
  seats: string;
  /** plays over the last year, from the build; the page refreshes them from /api/popular */
  plays?: number;
  fresh?: boolean;
  hot?: boolean;
  clip?: string;
};
export type WallKind = { kind: Category; name: string; count: number; href: string };
/** a hub page linked from the "More ways to play" strip (football, 2 player, parkour, daily) */
export type WallHub = { id: string; name: string; line: string; href: string; cover: string; alt: string; accent: string };
export type WallOccasion = { id: string; label: string; order: string[] };
type Players = "solo" | "duo" | "group";
type F = { solo: boolean; duo: boolean; group: boolean; online: boolean; local: boolean; cats: Category[]; genre: string | null; occ: string | null };
/** covers on the wall (the rest of the games are in the rows below it) */
const WALL_SIZE = 60;
const EMPTY: F = { solo: false, duo: false, group: false, online: false, local: false, cats: [], genre: null, occ: null };

function readUrl(kinds: WallKind[], genres: Record<string, string>, occs: WallOccasion[]): F {
  const q = new URLSearchParams(window.location.search);
  const pl = (q.get("players") ?? "").split(",");
  // older links say players=4: 1 = solo, 2 = duo, more = 3+
  const n = Number(pl[0]);
  const cats = (q.get("cat") ?? "").split(",").filter((c): c is Category => kinds.some((k) => k.kind === c));
  const genre = q.get("genre");
  const occ = q.get("occasion");
  return {
    solo: pl.includes("solo") || n === 1,
    duo: pl.includes("duo") || n === 2,
    group: pl.includes("group") || n >= 3,
    online: q.get("online") === "1",
    local: q.get("local") === "1",
    cats,
    genre: genre && genres[genre] ? genre : null,
    occ: occ && occs.some((o) => o.id === occ) ? occ : null,
  };
}
function writeUrl(f: F) {
  const q = new URLSearchParams(window.location.search);
  for (const k of ["players", "online", "local", "cat", "genre", "occasion"]) q.delete(k);
  const pl = (["solo", "duo", "group"] as const).filter((k) => f[k]);
  if (pl.length) q.set("players", pl.join(","));
  if (f.online) q.set("online", "1");
  if (f.local) q.set("local", "1");
  if (f.cats.length) q.set("cat", f.cats.join(","));
  if (f.genre) q.set("genre", f.genre);
  if (f.occ) q.set("occasion", f.occ);
  const s = q.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
}

const ICON: Record<"solo" | "duo" | "group" | "online" | "local" | "more", ReactNode> = {
  solo: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20.5c1-3.6 3.8-5.6 7-5.6s6 2 7 5.6" />
    </>
  ),
  duo: (
    <>
      <circle cx="8" cy="8.5" r="3" />
      <circle cx="16" cy="8.5" r="3" />
      <path d="M2.5 20c.7-3.2 2.9-5 5.5-5s4.8 1.8 5.5 5M10.5 20c.7-3.2 2.9-5 5.5-5s4.8 1.8 5.5 5" />
    </>
  ),
  group: (
    <>
      <circle cx="12" cy="7" r="2.8" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="18.5" cy="10" r="2.2" />
      <path d="M7.5 20c.6-3.3 2.4-5.2 4.5-5.2s3.9 1.9 4.5 5.2M1.8 19c.4-2.4 1.7-3.8 3.7-3.8M22.2 19c-.4-2.4-1.7-3.8-3.7-3.8" />
    </>
  ),
  online: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3.2 3.2 3.2 14.8 0 18M12 3c-3.2 3.2-3.2 14.8 0 18" />
    </>
  ),
  local: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  more: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
};
const Svg = ({ children, size = 18 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const Chev = ({ up }: { up?: boolean }) => <Svg size={16}>{up ? <path d="M6 15l6-6 6 6" /> : <path d="M6 9l6 6 6-6" />}</Svg>;
const XIcon = (
  <Svg size={14}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
const FLAME = (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12.6 2.5c.5 3-1.2 4.6-2.8 6.4-1.5 1.7-3.3 3.6-3.3 6.5A5.5 5.5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.6c0-2.5-1.3-4.2-2.4-5.6-.2 1.4-.9 2.4-1.9 2.9.4-2.9-.2-6.8-.6-10.2z"
      fill="url(#gl-flame)"
    />
    <path d="M12 21a2.6 2.6 0 0 1-2.6-2.7c0-1.6 1.2-2.5 2.2-3.8.3 1.2 1 1.8 1.7 2.2.9.6 1.3 1.3 1.3 2.1A2.6 2.6 0 0 1 12 21z" fill="#FFF3C9" />
  </svg>
);
const SPARK = (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5c.9 5.4 3.6 8.4 9 9.5v2c-5.4 1.1-8.1 4.1-9 9.5h-.1c-.9-5.4-3.6-8.4-9-9.5v-2c5.4-1.1 8.1-4.1 9-9.5z" fill="currentColor" />
  </svg>
);

const fmts = new Map<string, Intl.NumberFormat>();
const fmt = (locale: Locale, n: number) => {
  if (!fmts.has(locale)) fmts.set(locale, new Intl.NumberFormat(locale));
  return fmts.get(locale)!.format(n);
};
const PERSON = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20.5c1-3.6 3.8-5.6 7-5.6s6 2 7 5.6" />
  </svg>
);
const PLAY = (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
  </svg>
);

function Tile({ g, locale, big, shine, delay }: { g: WallGame; locale: Locale; big?: boolean; shine?: boolean; delay?: number }) {
  const t = wallStrings[locale];
  return (
    <IntentLink
      href={g.href}
      className={`${w.tile} ${big ? w.big : ""}`}
      data-game={g.id}
      data-clip={g.clip}
      // a long press on a phone shows the cover's name and clip, not the browser's link menu
      onContextMenu={(e) => {
        if (window.matchMedia("(pointer: coarse)").matches) e.preventDefault();
      }}
      aria-label={[g.name, t.seats(g.min, g.max), g.plays ? t.plays(fmt(locale, g.plays)) : ""].filter(Boolean).join(", ")}
      style={shine ? ({ "--shine-delay": `${delay ?? 0}s` } as React.CSSProperties) : undefined}
    >
      <span className={w.media} data-thumb="">
        {g.cover ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img src={g.cover} alt={g.alt} width={720} height={720} loading={big ? "eager" : "lazy"} decoding="async" />
        ) : (
          <span className={w.noCover} style={{ background: KIND_ACCENT[g.kind] }}>
            <KindGlyph kind={g.kind} size={40} />
          </span>
        )}
      </span>
      {g.fresh ? (
        <span className={w.newTag}>
          {SPARK}
          {t.newTag}
        </span>
      ) : g.hot ? (
        <span className={w.hot} title={t.hot} aria-label={t.hot}>
          {FLAME}
        </span>
      ) : null}
      <GameTagBadge id={g.id} playtest={g.playtest} locale={locale} className={w.tag} />
      {shine && <span className={w.shine} aria-hidden="true" />}
      <span className={w.info}>
        <span className={w.kindName} style={{ color: KIND_ACCENT[g.kind] }}>
          {g.kindName}
        </span>
        <span className={w.name}>{g.name}</span>
        <span className={w.meta}>
          <span title={t.seats(g.min, g.max)}>
            {PERSON}
            {g.min === g.max ? g.min : `${g.min}–${g.max}`}
          </span>
          {g.plays ? (
            <span title={t.plays(fmt(locale, g.plays))}>
              {PLAY}
              {fmt(locale, g.plays)}
            </span>
          ) : null}
        </span>
      </span>
      <span className={w.bar} aria-hidden="true" />
    </IntentLink>
  );
}

export function HomeWall({
  locale,
  games,
  wallIds,
  wallRule,
  wallDay,
  newIds,
  sections,
  rowRules,
  kinds,
  genres,
  genreKind,
  occasions,
  hubs,
  before,
}: {
  locale: Locale;
  games: WallGame[];
  /** the automatic order (most played first), the build's pins for this language and the build's day (src/lib/homeWall.ts) */
  wallIds: string[];
  wallRule: WallRule | null;
  wallDay: string;
  newIds: string[];
  /** one row per kind of game, in the order to show them */
  sections: { kind: Category; ids: string[] }[];
  /** the build's row pins for this language, by row ("new" or a kind; src/lib/homeWall.ts) */
  rowRules: Record<string, WallRule>;
  kinds: WallKind[];
  genres: Record<string, string>;
  /** each genre's kind of game: with kinds picked, only their genres are offered */
  genreKind: Record<string, Category>;
  occasions: WallOccasion[];
  /** hub pages linked after the kinds of game (real links, so crawlers follow them) */
  hubs?: { title: string; items: WallHub[] };
  /** shown above the wall (the season's cards in December) */
  before?: ReactNode;
}) {
  const t = wallStrings[locale];
  const [f, setF] = useState<F>(EMPTY);
  const [bar, setBar] = useState(true);
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // this week's ranking and the year's plays, fresher than the build's (cached an hour at the edge)
  const [live, setLive] = useState<{ ids: string[]; plays: Record<string, number> } | null>(null);
  useEffect(() => {
    const go = () =>
      fetch("/api/popular")
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => j && Array.isArray(j.ids) && j.plays && typeof j.plays === "object" && setLive({ ids: j.ids, plays: j.plays }))
        .catch(() => {});
    const idle = typeof requestIdleCallback === "function";
    const id = idle ? requestIdleCallback(go, { timeout: 4000 }) : setTimeout(go, 1500);
    return () => (idle ? cancelIdleCallback(id as number) : clearTimeout(id));
  }, []);
  const all = useMemo(() => {
    if (!live) return games;
    const hot = new Set(live.ids.slice(0, 8));
    return games.map((g) => {
      const n = live.plays[g.id];
      return { ...g, plays: typeof n === "number" && n > 0 ? n : g.plays, hot: !g.fresh && hot.has(g.id) };
    });
  }, [games, live]);
  const byId = useMemo(() => new Map(all.map((g) => [g.id, g])), [all]);
  // the wall: the build's pins first (the page as built), then the admin's latest pins for today once /api/config answers
  const pins = useWallConfig();
  const [today, setToday] = useState(wallDay);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const wall = useMemo(() => {
    const rule = pins ? wallRule_(pins, locale) : wallRule;
    const fresh = new Set(games.filter((g) => g.fresh).map((g) => g.id));
    return buildWall(wallIds, rule, pins ? today : wallDay, (id) => fresh.has(id), WALL_SIZE);
  }, [pins, today, wallIds, wallRule, wallDay, locale, games]);
  // the rows: the build's pins, then the admin's latest for today (a kind's row takes only its own games; "new" any game)
  const rowPins = useRowsConfig();
  const rows = useMemo(() => {
    const day = rowPins ? today : wallDay;
    const ruleOf = (k: string) => (rowPins ? rowRule(rowPins, locale, k) : (rowRules[k] ?? null));
    return {
      newIds: buildRow(newIds, ruleOf("new"), day, new Set(wallIds)),
      sections: sections.map((x) => ({ ...x, ids: buildRow(x.ids, ruleOf(x.kind), day) })),
    };
  }, [rowPins, today, wallDay, locale, rowRules, newIds, sections, wallIds]);
  const kindOf = useMemo(() => new Map(kinds.map((k) => [k.kind, k])), [kinds]);

  useEffect(() => {
    const read = () => setF(readUrl(kinds, genres, occasions));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [kinds, genres, occasions]);

  // the bar sticks under the header where the header sticks (computers); phones scroll the header away
  useEffect(() => {
    const hdr = document.querySelector("header");
    const set = () => {
      const sticky = hdr && getComputedStyle(hdr).position === "sticky";
      rootRef.current?.style.setProperty("--wall-top", `${sticky ? hdr!.getBoundingClientRect().height : 0}px`);
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  const update = useCallback((next: F, toTop = false) => {
    setF(next);
    writeUrl(next);
    if (toTop) requestAnimationFrame(() => barRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);
  // Online and Same device are two different ways to play: picking one drops the other
  const flip = (k: Players | "online" | "local") =>
    update({ ...f, [k]: !f[k], ...(k === "online" && !f.online ? { local: false } : {}), ...(k === "local" && !f.local ? { online: false } : {}) });
  const flipCat = (c: Category, toTop = false) => update({ ...f, cats: f.cats.includes(c) ? f.cats.filter((x) => x !== c) : [...f.cats, c] }, toTop);

  const closeMore = useCallback(() => setMore(false), []);
  useSwipeDown(panelRef, closeMore, more);
  useEffect(() => {
    if (!more) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMore(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [more]);

  const pass = useCallback(
    (g: WallGame) => {
      if (f.occ ? !g.occ.includes(f.occ) : g.only || g.season) return false;
      const pl = (["solo", "duo", "group"] as const).filter((k) => f[k]);
      if (pl.length && !pl.some((k) => (k === "solo" ? g.min === 1 : k === "duo" ? g.min <= 2 && g.max >= 2 : g.max >= 3))) return false;
      if (f.online && !g.on) return false;
      if (f.local && !g.lo) return false;
      if (f.cats.length && !f.cats.includes(g.kind)) return false;
      if (f.genre && g.genre !== f.genre) return false;
      return true;
    },
    [f],
  );
  const picked = (f.solo ? 1 : 0) + (f.duo ? 1 : 0) + (f.group ? 1 : 0) + (f.online ? 1 : 0) + (f.local ? 1 : 0) + f.cats.length + (f.genre ? 1 : 0) + (f.occ ? 1 : 0);
  const filtered = picked > 0;
  const results = useMemo(() => {
    const out = all.filter(pass);
    const order = occasions.find((o) => o.id === f.occ)?.order;
    if (order) out.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    return out;
  }, [all, pass, occasions, f.occ]);

  // moving covers: a clip on hover (computers) or in the middle of the screen once scrolling stops (phones)
  useEffect(() => {
    const root = rootRef.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!conn && (conn.saveData || /2g|3g/.test(conn.effectiveType ?? ""));
    let playing: HTMLElement | null = null;
    const stop = () => {
      playing?.querySelector("video")?.remove();
      playing?.removeAttribute("data-playing");
      playing = null;
    };
    const play = (tile: HTMLElement) => {
      if (playing === tile) return;
      stop();
      const src = tile.dataset.clip;
      if (!src) return;
      const v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute("aria-hidden", "true");
      v.src = src;
      v.addEventListener("playing", () => tile.setAttribute("data-playing", ""), { once: true });
      tile.querySelector(`.${w.media}`)?.appendChild(v);
      playing = tile;
      v.play().catch(() => {});
    };
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let timer = 0;
      const over = (e: PointerEvent) => {
        const tile = (e.target as Element).closest<HTMLElement>("[data-clip]");
        if (!tile || tile === playing) return;
        clearTimeout(timer);
        timer = window.setTimeout(() => play(tile), 250);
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
        stop();
      };
    }
    if (slow) return;
    const seen = new Set<HTMLElement>();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target as HTMLElement) : seen.delete(e.target as HTMLElement))), { threshold: 0.7 });
    root.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => io.observe(el));
    let timer = 0;
    const settle = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const mid = innerHeight / 2;
        let best: HTMLElement | null = null;
        let gap = Infinity;
        for (const el of seen) {
          if (!el.offsetParent) continue;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < gap) {
            gap = d;
            best = el;
          }
        }
        if (best) play(best);
        else stop();
      }, 350);
    };
    addEventListener("scroll", settle, { passive: true });
    settle();
    return () => {
      removeEventListener("scroll", settle);
      io.disconnect();
      stop();
    };
  }, [filtered]);

  const chip = (k: Players | "online" | "local", label: string) => (
    <button key={k} type="button" className={w.chip} aria-pressed={f[k]} onClick={() => flip(k)}>
      <Svg>{ICON[k]}</Svg>
      {label}
    </button>
  );
  const kindCard = (k: WallKind, small = false) => (
    <button
      key={k.kind}
      type="button"
      className={`${w.kind} ${small ? w.kindSmall : ""}`}
      aria-pressed={f.cats.includes(k.kind)}
      onClick={() => flipCat(k.kind, !small)}
      style={{ "--k": KIND_ACCENT[k.kind] } as React.CSSProperties}
      data-kind={k.kind}
    >
      <span className={w.kindMark} aria-hidden="true">
        <KindGlyph kind={k.kind} ink={KIND_ACCENT[k.kind]} size={84} />
      </span>
      <KindBadge kind={k.kind} size={small ? 36 : 46} />
      <span className={w.kindText}>
        <span className={w.kindTitle}>{k.name}</span>
        <span className={w.kindCount}>{t.games(k.count)}</span>
      </span>
    </button>
  );
  const row = (key: string, ids: string[], head: ReactNode) => {
    const list = ids.map((id) => byId.get(id)).filter((g): g is WallGame => !!g);
    if (!list.length) return null;
    const isOpen = !!open[key];
    const n = list.length;
    return (
      <section key={key} className={w.sec} data-open={isOpen ? "" : undefined} data-gt5={n > 5 ? "" : undefined} data-gt6={n > 6 ? "" : undefined} data-gt8={n > 8 ? "" : undefined} data-gt10={n > 10 ? "" : undefined}>
        {head}
        <div className={w.grid}>
          {list.map((g) => (
            <Tile key={g.id} g={g} locale={locale} />
          ))}
        </div>
        <button type="button" className={w.more} aria-expanded={isOpen} onClick={() => setOpen({ ...open, [key]: !isOpen })}>
          {isOpen ? t.showLess : t.showMore}
          <Chev up={isOpen} />
        </button>
      </section>
    );
  };
  const kindHead = (k: WallKind) => (
    <div className={w.head}>
      <KindBadge kind={k.kind} size={34} />
      <h2 className={w.title}>{k.name}</h2>
      <span className={w.count}>{t.games(k.count)}</span>
      <IntentLink href={k.href} className={w.seeAll}>
        {t.seeAll}
      </IntentLink>
    </div>
  );
  const pickedKinds = f.cats.map((c) => kindOf.get(c)).filter((k): k is WallKind => !!k);

  const filterBody = (
    <>
      <div className={w.panelPhone}>
        <span className={w.cap}>{t.players}</span>
        <div className={w.chips}>
          {chip("solo", t.solo)}
          {chip("duo", t.duo)}
          {chip("group", t.group)}
          {chip("online", t.online)}
          {chip("local", t.local)}
        </div>
      </div>
      <span className={w.cap}>{t.kinds}</span>
      <div className={w.panelKinds}>{kinds.map((k) => kindCard(k, true))}</div>
      <div className={w.panelRow}>
        <div>
          <span className={w.cap}>{t.genre}</span>
          <div className={w.chips}>
            {Object.entries(genres)
              .filter(([g]) => g === f.genre || ((!f.cats.length || f.cats.includes(genreKind[g])) && games.some((x) => x.genre === g && !x.only)))
              .map(([g, name]) => (
                <button key={g} type="button" className={w.chip} aria-pressed={f.genre === g} onClick={() => update({ ...f, genre: f.genre === g ? null : g })}>
                  {name}
                </button>
              ))}
          </div>
        </div>
        {occasions.length > 0 && (
          <div>
            <span className={w.cap}>{t.occasion}</span>
            <div className={w.chips}>
              {occasions.map((o) => (
                <button key={o.id} type="button" className={w.chip} aria-pressed={f.occ === o.id} onClick={() => update({ ...f, occ: f.occ === o.id ? null : o.id })}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className={w.panelFoot}>
        <button type="button" className={w.clear} onClick={() => update(EMPTY)}>
          {t.clearAll}
        </button>
        <button type="button" className={w.done} onClick={() => setMore(false)}>
          {filtered ? t.showGames(results.length) : t.done}
        </button>
      </div>
    </>
  );

  const catSections = rows.sections.filter((s) => kindOf.has(s.kind));
  return (
    <div ref={rootRef} className={w.root}>
      {/* the flame's colours, defined once for every tile */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="gl-flame" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FF4D2E" />
            <stop offset="1" stopColor="#FFC94A" />
          </linearGradient>
        </defs>
      </svg>
      <div ref={barRef} className={w.barWrap} data-open={bar ? "" : undefined}>
        {bar ? (
          <div className={w.barRow}>
            <div className={w.barScroll}>
              <button type="button" className={`${w.chip} ${w.moreBtn}`} aria-expanded={more} aria-haspopup="dialog" onClick={() => setMore(!more)}>
                <Svg>{ICON.more}</Svg>
                <span className={w.moreLong}>{t.more}</span>
                <span className={w.moreShort}>{t.filters}</span>
                {picked > 0 && <span className={w.badge}>{picked}</span>}
              </button>
              <span className={`${w.cap} ${w.barCap}`}>{t.players}</span>
              {chip("solo", t.solo)}
              {chip("duo", t.duo)}
              {chip("group", t.group)}
              <span className={w.sep} aria-hidden="true" />
              {chip("online", t.online)}
              {chip("local", t.local)}
              {pickedKinds.map((k) => (
                <button key={k.kind} type="button" className={`${w.chip} ${w.kindChip}`} aria-pressed="true" onClick={() => flipCat(k.kind)}>
                  <KindBadge kind={k.kind} size={24} />
                  {k.name}
                  {XIcon}
                </button>
              ))}
              {filtered && (
                <button type="button" className={w.clearLink} onClick={() => update(EMPTY)}>
                  {t.clearAll}
                </button>
              )}
            </div>
            <button type="button" className={w.fold} aria-expanded="true" aria-label={t.hide} title={t.hide} onClick={() => (setBar(false), setMore(false))}>
              <Chev up />
            </button>
          </div>
        ) : (
          <div className={w.tabRow}>
            <button type="button" className={w.unfold} aria-expanded="false" onClick={() => setBar(true)}>
              <Svg>{ICON.more}</Svg>
              {t.filters}
              {picked > 0 && <span className={w.badge}>{picked}</span>}
              <Chev />
            </button>
          </div>
        )}
        {more && (
          <>
            <div className={w.scrim} onClick={() => setMore(false)} aria-hidden="true" />
            <div ref={panelRef} className={w.panel} role="dialog" aria-label={t.filters}>
              <div className={w.handle} aria-hidden="true">
                <span />
              </div>
              {filterBody}
            </div>
          </>
        )}
      </div>

      {filtered ? (
        <section className={w.results} aria-live="polite">
          {results.length ? (
            <div className={w.wall}>
              {results.map((g, i) => (
                <Tile key={g.id} g={g} locale={locale} big={i === 0} />
              ))}
            </div>
          ) : (
            <p className={w.none}>
              {t.none}{" "}
              <button type="button" className={w.clearLink} onClick={() => update(EMPTY)}>
                {t.clearAll}
              </button>
            </p>
          )}
        </section>
      ) : (
        <>
          {before}
          <section className={w.wallSec} data-open={open.wall ? "" : undefined}>
            <div className={w.wallClip}>
              <div className={w.wall}>
                {wall.map((x, i) => {
                  const g = byId.get(x.id);
                  return g ? <Tile key={x.id} g={g} locale={locale} big={x.big} shine={x.shine} delay={(i % 5) * 1.3} /> : null;
                })}
              </div>
            </div>
            <button type="button" className={w.more} aria-expanded={!!open.wall} onClick={() => setOpen({ ...open, wall: !open.wall })}>
              {open.wall ? t.showLess : t.showMore}
              <Chev up={!!open.wall} />
            </button>
          </section>
          {row(
            "new",
            rows.newIds,
            <div className={w.head}>
              <span className={w.newBadge} aria-hidden="true">
                {SPARK}
              </span>
              <h2 className={w.title}>{t.newTitle}</h2>
              <span className={w.count}>{t.newSub}</span>
            </div>,
          )}
          {catSections.map((s, i) => (
            <Fragment key={s.kind}>
              {row(s.kind, s.ids, kindHead(kindOf.get(s.kind)!))}
              {i === 1 && (
                <section className={w.kindsSec} aria-labelledby="gl-kinds">
                  <h2 id="gl-kinds" className={w.title}>
                    {t.kinds}
                  </h2>
                  <div className={w.kinds}>{kinds.map((k) => kindCard(k))}</div>
                </section>
              )}
              {i === 1 && hubs && hubs.items.length > 0 && (
                <section className={w.kindsSec} aria-labelledby="gl-hubs">
                  <h2 id="gl-hubs" className={w.title}>
                    {hubs.title}
                  </h2>
                  <div className={w.hubs}>
                    {hubs.items.map((h) => (
                      <IntentLink key={h.id} href={h.href} className={w.hub} style={{ "--k": h.accent } as React.CSSProperties} data-hub={h.id}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
                        <img className={w.hubCover} src={h.cover} alt="" width={56} height={56} loading="lazy" decoding="async" />
                        <span className={w.kindText}>
                          <span className={w.kindTitle}>{h.name}</span>
                          <span className={w.kindCount}>{h.line}</span>
                        </span>
                      </IntentLink>
                    ))}
                  </div>
                </section>
              )}
            </Fragment>
          ))}
        </>
      )}
    </div>
  );
}
