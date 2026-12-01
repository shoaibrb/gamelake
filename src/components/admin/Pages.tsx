"use client";

/**
 * Admin › Insights › Pages, built to Shoaib's approved mockup "Admin: Pages" (29 Nov 2026, canvas KfUUkndqQTDJAksWpRGxi3):
 * every page people opened, how many times, how long they stayed and whether they went on to play. Data from
 * server/insights.ts (`insights/pages`, `insights/page`, table page_views), real people only. Guide titles come from
 * /admin/guides.json (team only).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "@/lib/account";
import { categoryNames } from "@/lib/games";
import { useSwipeDown } from "@/lib/useSwipeDown";
import { useDrawerBack } from "./DrawerBack";
import { useReport, type CsvRow } from "./Report";
import { classify } from "./sources";
import { gameName, n0 } from "./Insights";
import p from "./pages.module.css";

type Row = { path: string; kind: string; ref: string; locale: string; views: number; people: number; land: number; act: number; left: number; played: number };
type Totals = { views: number; people: number; guides: number; guidePages: number; guidePlayed: number } | null;
type List = { range: number; since: string; rows: Row[]; now: Totals; prev: Totals };
type Detail = {
  path: string;
  days: { d: string; n: number }[];
  from: { source: string; n: number }[];
  next: { views: number; act: number; played: number; game: number; other: number; guide: number; page: number } | null;
  langs: { locale: string; path: string; n: number }[];
};
type Guide = { s: string; g: string; i?: string; t: Record<string, string> };

type Filter = "all" | "g" | "p" | "hub" | "o";
const TAG: Record<string, [string, string]> = {
  g: ["GUIDE", "var(--a-teal)"],
  p: ["GAME", "var(--a-acc)"],
  c: ["CATEGORY", "var(--a-warn)"],
  u: ["HUB", "var(--a-warn)"],
  h: ["HOME", "var(--a-ink2)"],
  o: ["PAGE", "var(--a-muted)"],
};
const tagLook = (c: string) => ({ background: `color-mix(in srgb, ${c} 16%, transparent)`, color: c });
const inFilter = (k: string, f: Filter) => f === "all" || (f === "hub" ? k === "c" || k === "u" || k === "h" : k === f);
/** Hubs and other site pages by the tracker's page name (src/components/PageTracker.tsx). */
const PAGE_NAMES: Record<string, string> = {
  daily: "Daily puzzles",
  io: "io games",
  idle: "Idle games",
  football: "Football games",
  quiz: "Quiz games",
  parkour: "Parkour games",
  twoplayer: "2 player games",
  friends: "Games with friends",
  couples: "Couples games",
  christmas: "Christmas games",
  newyear: "New Year's Eve games",
  valentine: "Valentine's Day games",
  guides: "Guides",
  me: "Me",
  leaderboard: "Leaderboard",
  together: "Friends",
  developers: "For developers",
  support: "Support",
  advertise: "Advertise",
};
const PAGE_SIZE = 10;
const PHONE_MORE = 20;

const fmt = (x: number) => n0(x).toLocaleString("en");
const pct = (a: number, b: number) => (b ? Math.round((n0(a) / b) * 100) : 0);
const time = (s: number) => {
  const t = Math.max(0, Math.round(n0(s)));
  return `${Math.floor(t / 60)}m ${String(t % 60).padStart(2, "0")}s`;
};
let langNames: Intl.DisplayNames | null = null;
const langName = (l: string) => {
  try {
    langNames ??= new Intl.DisplayNames(["en"], { type: "language" });
    return langNames.of(l) ?? l;
  } catch {
    return l;
  }
};
const lastPart = (path: string) => {
  const x = path.split("/").filter(Boolean).pop() ?? "";
  return x ? x.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()) : path;
};

function title(r: Row, guides: Map<string, Guide>) {
  if (r.kind === "g") {
    const g = guides.get(r.ref);
    return g?.t[r.locale] ?? g?.t.en ?? lastPart(r.path);
  }
  if (r.kind === "p") return gameName(r.ref);
  if (r.kind === "h") return "Home";
  if (r.kind === "c") {
    const c = (categoryNames as Record<string, Record<string, string>>)[r.ref];
    return c ? `${c.en} games` : lastPart(r.path);
  }
  return PAGE_NAMES[r.ref] ?? lastPart(r.path);
}
/** The game a page is about: the game itself, or a guide's game. */
const gameFor = (r: Row, guides: Map<string, Guide>) => (r.kind === "p" ? r.ref : r.kind === "g" ? guides.get(r.ref)?.i ?? "" : "");

function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const m = matchMedia("(min-width: 761px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

export function PagesInsights({ range }: { range: number }) {
  const [d, setD] = useState<List | null>(null);
  const [err, setErr] = useState(false);
  const [guides, setGuides] = useState<Map<string, Guide>>(new Map());
  const [kind, setKind] = useState<Filter>("all");
  const [lang, setLang] = useState("");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"views" | "people" | "act" | "played">("views");
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [sel, setSel] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const wide = useWide();

  useEffect(() => {
    let live = true;
    setD(null);
    api<List>(`admin/insights/pages?range=${range}`)
      .then((r) => live && (setD(r), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [range]);
  useEffect(() => {
    fetch("/admin/guides.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((g: Guide[]) => setGuides(new Map((Array.isArray(g) ? g : []).map((x) => [x.s, x]))))
      .catch(() => {});
  }, []);
  useEffect(() => {
    setPage(0);
    setShown(PAGE_SIZE);
  }, [kind, lang, q, sort, range]);

  const rows = d?.rows ?? [];
  const langs = useMemo(() => [...new Set(rows.map((r) => r.locale))].sort(), [rows]);
  const byLang = useMemo(() => (lang ? rows.filter((r) => r.locale === lang) : rows), [rows, lang]);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const key = (r: Row) => (sort === "played" ? pct(r.played, r.views) : r[sort]);
    return byLang
      .filter((r) => inFilter(r.kind, kind) && (!needle || r.path.toLowerCase().includes(needle) || title(r, guides).toLowerCase().includes(needle)))
      .sort((a, b) => key(b) - key(a) || b.views - a.views);
  }, [byLang, kind, q, sort, guides]);
  const visible = wide ? list.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE) : list.slice(0, shown);
  // the side panel follows the first row until one is picked
  const picked = list.find((r) => r.path === sel) ?? (wide ? visible[0] : undefined);

  const now = d?.now;
  const prev = d?.prev;
  const delta = (a: number, b: number) => (b ? Math.round(((a - b) / b) * 100) : null);
  const playedNow = pct(n0(now?.guidePlayed), n0(now?.guides));
  const playedPrev = pct(n0(prev?.guidePlayed), n0(prev?.guides));
  const before = range === 1 ? "vs the day before" : `vs the ${range} days before`;
  const tiles = [
    { label: "Page views", phone: "Page views", value: d ? fmt(n0(now?.views)) : "–", change: d ? delta(n0(now?.views), n0(prev?.views)) : null, pts: false, note: before },
    { label: "People", phone: "People", value: d ? fmt(n0(now?.people)) : "–", change: d ? delta(n0(now?.people), n0(prev?.people)) : null, pts: false, note: "one person counted once" },
    { label: "Guide views", phone: "Guide views", value: d ? fmt(n0(now?.guides)) : "–", change: d ? delta(n0(now?.guides), n0(prev?.guides)) : null, pts: false, note: `${fmt(n0(now?.guidePages))} guides opened` },
    {
      label: "Guide readers who then played",
      phone: "Readers who played",
      value: d && n0(now?.guides) ? `${playedNow}%` : "–",
      change: d && n0(now?.guides) && n0(prev?.guides) ? playedNow - playedPrev : null,
      pts: true,
      note: "started a game in the same visit",
    },
  ];
  const counts: [Filter, string][] = [
    ["all", "All"],
    ["g", "Guides"],
    ["p", "Games"],
    ["hub", "Categories and hubs"],
    ["o", "Other"],
  ];

  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById("admin-head-actions")), []);
  const rep = useReport({
    title: "GameLake pages",
    range,
    file: "pages",
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "pages", label: "Pages" },
    ],
    csv: () => {
      const r: CsvRow[] = [];
      for (const t of tiles) r.push(["Key numbers", t.label, t.value]);
      for (const x of list)
        r.push(
          ["Pages", `${x.path} views`, x.views],
          ["Pages", `${x.path} people`, x.people],
          ["Pages", `${x.path} arrived here %`, pct(x.land, x.views)],
          ["Pages", `${x.path} avg seconds`, x.act],
          ["Pages", `${x.path} left at once %`, pct(x.left, x.views)],
          ["Pages", `${x.path} then played %`, pct(x.played, x.views)],
        );
      return r;
    },
  });

  if (err) return <p className={p.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const tag = (k: string) => (
    <span className={p.tag} style={tagLook((TAG[k] ?? TAG.o)[1])}>
      {(TAG[k] ?? TAG.o)[0]}
    </span>
  );
  const sortHead = (k: typeof sort, label: string) => (
    <button type="button" className={p.th} aria-pressed={sort === k} onClick={() => setSort(k)}>
      {label}
      {sort === k ? " ▾" : ""}
    </button>
  );

  return (
    <div className={p.page}>
      {slot && createPortal(rep.button, slot)}
      {rep.head}
      {rep.sheet}
      <section className={`${p.tiles} ${rep.sec("kpi")}`} aria-label="Key numbers">
        {tiles.map((t) => (
          <div key={t.label} className={p.tile}>
            <div className={p.tileLabel}>
              <span className={p.wideOnly}>{t.label}</span>
              <span className={p.phoneOnly}>{t.phone}</span>
            </div>
            <div className={p.tileValue}>
              <b>{t.value}</b>
              {t.change !== null && range > 0 && (
                <span style={{ color: t.change >= 0 ? "var(--a-up)" : "var(--a-dn)" }}>
                  {t.change >= 0 ? "+" : "−"}
                  {Math.abs(t.change)}
                  {t.pts ? " pts" : "%"}
                </span>
              )}
            </div>
            <div className={p.tileNote}>{t.note}</div>
          </div>
        ))}
      </section>

      <div className={p.filters}>
        <div className={p.chips}>
          {counts.map(([id, label]) => {
            const n = byLang.filter((r) => inFilter(r.kind, id)).length;
            return (
              <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)} className={p.chip}>
                {label} <span>{fmt(n)}</span>
              </button>
            );
          })}
        </div>
        <span className={p.grow} />
        <label className={p.langWide}>
          Language
          <select value={lang} onChange={(e) => setLang(e.target.value)} className={p.select}>
            <option value="">All languages</option>
            {langs.map((l) => (
              <option key={l} value={l}>
                {langName(l)}
              </option>
            ))}
          </select>
        </label>
        <label className={p.search}>
          <span className={p.sr}>Search pages</span>
          <input type="search" placeholder="Search pages" value={q} onChange={(e) => setQ(e.target.value)} maxLength={80} />
        </label>
        <label className={p.phoneOnly}>
          <span className={p.sr}>Language</span>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className={p.select}>
            <option value="">All</option>
            {langs.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className={p.phoneOnly}>
          <span className={p.sr}>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className={p.select}>
            <option value="views">Views</option>
            <option value="people">People</option>
            <option value="act">Avg time</option>
            <option value="played">Then played</option>
          </select>
        </label>
      </div>

      <div className={p.split}>
        <section aria-label="Pages" className={`${p.table} ${rep.sec("pages")}`}>
          <div className={`${p.grid} ${p.head}`}>
            <span>Page</span>
            {sortHead("views", "Views")}
            {sortHead("people", "People")}
            <span className={p.num}>Arrived here</span>
            {sortHead("act", "Avg time")}
            <span className={p.num}>Left at once</span>
            {sortHead("played", "Then played")}
          </div>
          {!d && <p className={p.empty}>Loading…</p>}
          {d && !list.length && <p className={p.empty}>No page views in this period yet. Pages are counted from 29 Nov 2026.</p>}
          {visible.map((r) => {
            const on = picked?.path === r.path;
            const played = pct(r.played, r.views);
            return (
              <button
                key={r.path}
                type="button"
                className={`${p.grid} ${p.row}`}
                aria-pressed={on}
                onClick={() => {
                  setSel(r.path);
                  if (!wide) setSheet(true);
                }}
              >
                <span className={p.pageCell}>
                  {tag(r.kind)}
                  <span className={p.names}>
                    <b>{title(r, guides)}</b>
                    <span>{r.path}</span>
                  </span>
                </span>
                <span className={`${p.num} ${p.strong}`}>{fmt(r.views)}</span>
                <span className={p.num}>{fmt(r.people)}</span>
                <span className={p.num}>{pct(r.land, r.views)}%</span>
                <span className={p.num}>{time(r.act)}</span>
                <span className={p.num}>{pct(r.left, r.views)}%</span>
                <span className={p.playCell}>
                  <span className={p.bar}>
                    <span style={{ width: `${played}%` }} />
                  </span>
                  {played}%
                </span>
                {/* phones: the row as a card */}
                <span className={p.card}>
                  <span className={p.cardTop}>
                    {tag(r.kind)}
                    <b className={p.cardTitle}>{title(r, guides)}</b>
                    <b className={p.cardViews}>{fmt(r.views)}</b>
                  </span>
                  <span className={p.cardStats}>
                    <span>{fmt(r.people)} people</span>
                    <span>{time(r.act)}</span>
                    <span className={p.teal}>{played}% then played</span>
                  </span>
                </span>
              </button>
            );
          })}
          {wide && list.length > 0 && (
            <div className={p.pager}>
              <span>
                {fmt(page * PAGE_SIZE + 1)}–{fmt(Math.min(list.length, page * PAGE_SIZE + PAGE_SIZE))} of {fmt(list.length)} pages
              </span>
              <span>
                <button type="button" className={p.pageBtn} disabled={page === 0} onClick={() => setPage(page - 1)}>
                  Previous
                </button>
                <button type="button" className={p.pageBtn} disabled={(page + 1) * PAGE_SIZE >= list.length} onClick={() => setPage(page + 1)}>
                  Next
                </button>
              </span>
            </div>
          )}
          {!wide && shown < list.length && (
            <button type="button" className={p.more} onClick={() => setShown(shown + PHONE_MORE)}>
              Show {Math.min(PHONE_MORE, list.length - shown)} more
            </button>
          )}
        </section>
        {wide && picked && <PagePanel row={picked} range={range} guides={guides} />}
      </div>
      {!wide && sheet && picked && <PageSheet row={picked} range={range} guides={guides} onClose={() => setSheet(false)} />}
      {rep.foot}
    </div>
  );
}

function useDetail(row: Row, range: number, guides: Map<string, Guide>) {
  const [d, setD] = useState<Detail | null>(null);
  const game = gameFor(row, guides);
  useEffect(() => {
    let live = true;
    setD(null);
    api<Detail>(`admin/insights/page?path=${encodeURIComponent(row.path)}&range=${range}&game=${game}`)
      .then((r) => live && setD(r))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [row.path, range, game]);
  return { d, game };
}

/** Where readers came from: the precise sources, the four biggest and the rest as Other. */
function fromRows(d: Detail | null) {
  const by = new Map<string, number>();
  for (const x of d?.from ?? []) {
    const name = x.source === "@inside" ? "Inside GameLake" : classify(x.source).name;
    by.set(name, (by.get(name) ?? 0) + x.n);
  }
  const all = [...by.values()].reduce((a, b) => a + b, 0);
  const top = [...by.entries()].sort((a, b) => b[1] - a[1]);
  const rows = top.slice(0, 4);
  const rest = top.slice(4).reduce((a, [, n]) => a + n, 0);
  if (rest) rows.push(["Other", rest]);
  return rows.map(([name, n]) => ({ name, pct: pct(n, all) }));
}

function From({ d }: { d: Detail | null }) {
  const rows = fromRows(d);
  if (!d) return <p className={p.muted}>Loading…</p>;
  return (
    <>
      {rows.map((f) => (
        <div key={f.name} className={p.from}>
          <span>{f.name}</span>
          <span className={p.fromBar}>
            <span style={{ width: `${f.pct}%` }} />
          </span>
          <span className={p.num}>{f.pct}%</span>
        </div>
      ))}
    </>
  );
}

const SHORT_DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dayLabel = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short", timeZone: "UTC" });

function PagePanel({ row, range, guides }: { row: Row; range: number; guides: Map<string, Guide> }) {
  const { d, game } = useDetail(row, range, guides);
  // every day of the period, zeros included
  const days = useMemo(() => {
    const got = new Map((d?.days ?? []).map((x) => [x.d, x.n]));
    const out: { d: string; n: number }[] = [];
    const t = Date.now();
    for (let i = range - 1; i >= 0; i--) {
      const iso = new Date(t - i * 864e5).toISOString().slice(0, 10);
      out.push({ d: iso, n: got.get(iso) ?? 0 });
    }
    return out;
  }, [d, range]);
  const max = Math.max(1, ...days.map((x) => x.n));
  const nx = d?.next;
  const views = n0(nx?.views);
  const left = Math.max(0, views - n0(nx?.played) - n0(nx?.guide) - n0(nx?.page));
  const next: [string, number][] = nx
    ? [
        ...(game ? ([[`Played ${gameName(game)}`, n0(nx.game)], ["Played another game", n0(nx.other)]] as [string, number][]) : ([["Played a game", n0(nx.played)]] as [string, number][])),
        ["Opened another guide", n0(nx.guide)],
        ...(n0(nx.page) ? ([["Opened another page", n0(nx.page)]] as [string, number][]) : []),
        ["Left the site", left],
      ]
    : [];
  const range7 = days.length <= 7;
  const span =
    days.length === 1 ? "Today" : range7 ? `${SHORT_DAY[new Date(`${days[0].d}T00:00:00Z`).getUTCDay()]} – ${SHORT_DAY[new Date(`${days[days.length - 1].d}T00:00:00Z`).getUTCDay()]}` : `${dayLabel(days[0].d)} – ${dayLabel(days[days.length - 1].d)}`;
  const sameLabel = row.kind === "g" ? "Same guide in other languages" : row.kind === "p" ? "Same game in other languages" : "Same page in other languages";

  return (
    <aside aria-label="This page" className={p.panel}>
      <div>
        <span className={p.tag} style={tagLook((TAG[row.kind] ?? TAG.o)[1])}>
          {(TAG[row.kind] ?? TAG.o)[0]}
        </span>
        <h2 className={p.panelTitle}>{title(row, guides)}</h2>
        <div className={p.panelPath}>
          {row.path} · {langName(row.locale)} ·{" "}
          <a href={row.path} target="_blank" rel="noreferrer">
            Open page
          </a>
        </div>
      </div>
      <div>
        <div className={p.barsHead}>
          <span>Views a day</span>
          <span>{span}</span>
        </div>
        <div className={p.bars}>
          {days.map((x) => (
            <span key={x.d} className={p.barCol} title={`${dayLabel(x.d)}: ${fmt(x.n)}`}>
              <span style={{ height: `${Math.round((x.n / max) * 86)}px` }} />
              {range7 && <span className={p.barDay}>{SHORT_DAY[new Date(`${x.d}T00:00:00Z`).getUTCDay()]}</span>}
            </span>
          ))}
        </div>
      </div>
      <div>
        <div className={p.panelHead}>Where readers came from</div>
        <From d={d} />
      </div>
      <div>
        <div className={p.panelHead}>What they did next</div>
        {!d && <p className={p.muted}>Loading…</p>}
        {next.map(([what, n]) => (
          <div key={what} className={p.next}>
            <span>{what}</span>
            <b>{pct(n, views)}%</b>
          </div>
        ))}
      </div>
      {!!d?.langs.length && (
        <div>
          <div className={p.panelHead}>{sameLabel}</div>
          <div className={p.langs}>
            {d.langs.map((l) => (
              <span key={l.locale} className={p.langChip} title={l.path}>
                <b>{l.locale}</b> {fmt(l.n)}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

/** Phones: a page opens as a bottom sheet. */
function PageSheet({ row, range, guides, onClose }: { row: Row; range: number; guides: Map<string, Guide>; onClose: () => void }) {
  const { d } = useDetail(row, range, guides);
  const ref = useRef<HTMLDivElement>(null);
  useDrawerBack(onClose);
  useSwipeDown(ref, onClose);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className={p.scrim} onClick={onClose}>
      <div ref={ref} className={p.sheet} role="dialog" aria-modal="true" aria-label={title(row, guides)} onClick={(e) => e.stopPropagation()}>
        <span className={p.handle} aria-hidden="true" />
        <div>
          <span className={p.tag} style={tagLook((TAG[row.kind] ?? TAG.o)[1])}>
            {(TAG[row.kind] ?? TAG.o)[0]}
          </span>
          <h2 className={p.sheetTitle}>{title(row, guides)}</h2>
          <div className={p.panelPath}>
            {row.path} ·{" "}
            <a href={row.path} target="_blank" rel="noreferrer">
              Open page
            </a>
          </div>
        </div>
        <div className={p.mini}>
          <div>
            <div>Views</div>
            <b>{fmt(row.views)}</b>
          </div>
          <div>
            <div>Avg time</div>
            <b>{time(row.act)}</b>
          </div>
          <div>
            <div>Then played</div>
            <b>{pct(row.played, row.views)}%</b>
          </div>
        </div>
        <div className={p.panelHead}>Where readers came from</div>
        <From d={d} />
      </div>
    </div>
  );
}
