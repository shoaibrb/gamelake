"use client";

/**
 * Admin Insights: Overview, Games, Players and returns, and one person's activity (server/insights.ts).
 * Only real people count: someone touched the page, not a data-centre network, not staff or test browsers.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/account";
import { categoryNames, games } from "@/lib/games";
import { coverUrl, type Category } from "@/lib/gameCovers";
import { isTableGame } from "@/games/shared/tableProtocol";
import { createPortal } from "react-dom";
import { useReport, type CsvRow } from "./Report";
import { useCan } from "./exportAccess";
import { CHANNELS, CHANNEL_COLOR, classify, pageName, sourceName, type Channel } from "./sources";
import s from "./insights.module.css";

export type N = number | null;
type GameRow = { game: string; opened: N; started: N; finished: N; quit: N; left: N; again: N; active: N; q1: N; q5: N; qlong: N };
export type InsightsData = {
  range: number;
  since: string;
  today: string;
  kpi: { visitors: N; players: N; rounds: N; active: N; visits: N };
  prev: { visitors: N; players: N };
  perDay: { d: string; visitors: number; players: number }[];
  funnel: { opened: N; started: N; finished: N; again: N; quit: N; left: N };
  games: GameRow[];
  sources: { source: string; n: number }[];
  countries: { country: string; n: number }[];
  devices: { game: string; device: string; started: N; quit: N }[];
  filtered: { idle: N; dc: N; staff: N; bots: N };
  lengths: { a: N; b: N; c: N; d: N; e: N };
  acts: { kind: string; n: number }[];
  shareTop: { game: string; n: number }[];
  came: { cohort: N; back: N };
  sharedVisits: number;
  cohorts: { wk: string; n: number; w1: number; w2: number; w3: number; w4: number }[];
  newBack: { fresh: N; ret: N; median: N };
  accounts: number;
  /** Who leaves fast, per page language and per country (visits, not people). */
  byLang?: LeaveRow[];
  byCountry?: LeaveRow[];
};
type LeaveRow = { k: string; visits: N; short: N; played: N; started: N; quit: N };
type Health = { open: number; newToday: number; off: string[] };

export const n0 = (x: N | undefined) => Number(x ?? 0);
export const fmt = (x: N | undefined) => n0(x).toLocaleString("en");
export const pct = (a: N | undefined, b: N | undefined) => (n0(b) ? Math.round((n0(a) / n0(b)) * 100) : 0);
export const dur = (sec: N | undefined) => {
  const t = Math.round(n0(sec));
  if (t < 60) return `${t}s`;
  const m = Math.floor(t / 60);
  if (m < 60) return `${m}m ${String(t % 60).padStart(2, "0")}s`;
  return `${Math.floor(m / 60)}h ${m % 60}m`;
};
export const gameOf = (id: string) => games.find((g) => g.id === id);
export const gameName = (id: string) => gameOf(id)?.name.en ?? id;
let regionNames: Intl.DisplayNames | null = null;
/** The country's flag from /flags (the same files the leaderboard uses), or a blank globe for unknown. */
export function Flag({ cc, big }: { cc: string; big?: boolean }) {
  if (!knownCountry(cc)) return <span className={big ? `${s.flagNone} ${s.flagBig}` : s.flagNone} aria-hidden="true" />;
  // eslint-disable-next-line @next/next/no-img-element -- small static svg
  return <img className={big ? `${s.flag} ${s.flagBig}` : s.flag} src={`/flags/${cc.toLowerCase()}.svg`} alt="" width={big ? 72 : 22} height={big ? 52 : 16} loading="lazy" />;
}
// "XX"/"T1" = no country (Tor, unknown); the hidden country (content rule) is shown as unknown too, with no flag
export const knownCountry = (cc: string) => !!cc && /^[A-Z]{2}$/.test(cc) && cc !== "XX" && cc !== "T1" && cc !== "IL";
export const countryName = (cc: string) => {
  if (!knownCountry(cc)) return "Unknown";
  try {
    regionNames ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(cc) ?? cc;
  } catch {
    return cc;
  }
};
export const ago = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  return `${Math.round(d / 86400)} d ago`;
};

export { sourceName };

function useInsights(range: number) {
  const [d, setD] = useState<InsightsData | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    let live = true;
    setD(null);
    api<InsightsData>(`admin/insights?range=${range}`)
      .then((r) => live && (setD(r), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [range]);
  return { d, err };
}

function Filtered({ f, range }: { f: InsightsData["filtered"]; range: number }) {
  const [how, setHow] = useState(false);
  const bots = n0(f.bots) + n0(f.idle);
  return (
    <div className={s.filtered}>
      <div className={s.filteredWide}>
        <strong>Filtered out {range === 1 ? "today" : range === 7 ? "this week" : `in ${range} days`}:</strong>
        <span>{fmt(bots)} bot and crawler hits</span>
        <i>·</i>
        <span>{fmt(f.dc)} data-centre visits</span>
        <i>·</i>
        <span>{fmt(f.staff)} page loads from you, staff and tests</span>
        <button type="button" className={s.link} style={{ marginLeft: "auto" }} aria-expanded={how} onClick={() => setHow(!how)}>
          How we count
        </button>
      </div>
      <div className={s.filteredPhone}>Real people only · {fmt(bots + n0(f.dc) + n0(f.staff))} bot, data-centre and test hits left out</div>
      {how && (
        <p className={s.how}>
          A visit counts once someone taps, types, scrolls or moves the mouse on a page. Crawlers that say what they are, visits that
          never show a sign of a person, visits from cloud servers (not home, office or mobile networks) and browsers marked as
          staff or test are left out. A player is an account, else one browser (the gl_v cookie, where allowed), else one visit.
        </p>
      )}
    </div>
  );
}

/** Every day of the period, oldest first, with 0 for days nobody came. */
function fillDays(days: InsightsData["perDay"], today: string, range: number) {
  const by = new Map(days.map((x) => [x.d, x]));
  const end = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: range }, (_, i) => {
    const d = new Date(end - (range - 1 - i) * 864e5).toISOString().slice(0, 10);
    return by.get(d) ?? { d, visitors: 0, players: 0 };
  });
}
export const when = (iso: string) => {
  const t = Date.parse(iso);
  if (!t) return "–";
  const d = new Date(t);
  const time = d.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" }).toLowerCase();
  const day = new Date().toDateString() === d.toDateString() ? "Today" : d.toLocaleDateString("en", { day: "numeric", month: "short" });
  return `${day}, ${time}`;
};

export function Kpi({ cap, value, sub, delta, phone = true, range1 = 0 }: { cap: string; value: string; sub?: string; delta?: number | null; phone?: boolean; range1?: number }) {
  return (
    <div className={`${s.card} ${phone ? "" : s.notPhone}`}>
      <div className={s.cap}>{cap}</div>
      <div className={s.big}>{value}</div>
      {delta != null && Number.isFinite(delta) ? (
        <div className={delta >= 0 ? s.up : s.down}>
          {delta >= 0 ? "+" : "−"}
          {Math.abs(delta)}% {range1 === 7 ? "vs last week" : range1 === 1 ? "vs yesterday" : `vs the ${range1} days before`}
        </div>
      ) : sub ? (
        <div className={s.sub}>{sub}</div>
      ) : null}
    </div>
  );
}

export const change = (now: N | undefined, before: N | undefined) => (n0(before) ? Math.round(((n0(now) - n0(before)) / n0(before)) * 100) : null);

/* ---------------- Overview ---------------- */

export function InsightsOverview({ range, onGo, openSources }: { range: number; onGo: (tab: "games" | "people" | "health", game?: string) => void; openSources: () => void }) {
  const { d, err } = useInsights(range);
  const [h, setH] = useState<Health | null>(null);
  // the health cards need the health permission (asking without it was a 403 in the console)
  const seesHealth = useCan("health");
  useEffect(() => {
    if (seesHealth) api<Health>("admin/health").then(setH).catch(() => {});
  }, [seesHealth]);
  // the Export button sits in the section header, next to the period
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById("admin-head-actions")), []);
  const rep = useReport({
    title: "GameLake audience",
    range,
    file: "audience",
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "days", label: "Visitors and players per day" },
      { id: "funnel", label: "From opening a game to finishing it" },
      { id: "top", label: "Most played" },
      { id: "sources", label: "How people found us" },
    ],
    csv: () => {
      const r: CsvRow[] = [];
      if (!d) return r;
      const kk = d.kpi;
      r.push(["Key numbers", "Real visitors", n0(kk.visitors)], ["Key numbers", "Real visitors, previous period", n0(d.prev.visitors)], ["Key numbers", "Played a game", n0(kk.players)], ["Key numbers", "Games played", n0(kk.rounds)], ["Key numbers", "Time playing per visit (s)", n0(kk.active)], ["Key numbers", "Came back in 7 days %", pct(d.came.back, d.came.cohort)]);
      for (const x of d.perDay) r.push(["Visitors and players per day", `${x.d} visitors`, n0(x.visitors)], ["Visitors and players per day", `${x.d} played`, n0(x.players)]);
      const ff = d.funnel;
      r.push(["From opening a game to finishing it", "Opened a game", n0(ff.opened)], ["From opening a game to finishing it", "Started playing", n0(ff.started)], ["From opening a game to finishing it", "Finished", n0(ff.finished)], ["From opening a game to finishing it", "Played again", n0(ff.again)]);
      for (const g of d.games.slice(0, 20)) r.push(["Most played", gameName(g.game), n0(g.started)]);
      for (const [n, v] of srcTotals) r.push(["How people found us", n, `${pct(v, srcAll)}%`]);
      return r;
    },
  });

  if (err) return <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const k = d?.kpi;
  const days = d ? fillDays(d.perDay, d.today, Math.min(range, 90)) : [];
  const max = Math.max(1, ...days.map((x) => x.visitors));
  const f = d?.funnel;
  const quitTop = (d?.games ?? [])
    .filter((g) => n0(g.started) >= 10)
    .sort((a, b) => pct(b.quit, b.started) - pct(a.quit, a.started))
    .slice(0, 2)
    .map((g) => gameName(g.game));
  // "How people found us" by channel; the precise sources are on the Sources page
  const srcTotals = new Map<Channel, number>();
  for (const x of d?.sources ?? []) {
    const c = classify(x.source).channel;
    srcTotals.set(c, (srcTotals.get(c) ?? 0) + x.n);
  }
  const srcAll = [...srcTotals.values()].reduce((a, b) => a + b, 0);
  const srcRows = [...srcTotals.entries()].sort((a, b) => b[1] - a[1] || CHANNELS.indexOf(a[0]) - CHANNELS.indexOf(b[0])).slice(0, 6);

  return (
    <div className={s.page}>
      {slot && createPortal(rep.button, slot)}
      {rep.head}
      {rep.sheet}
      {d && <Filtered f={d.filtered} range={range} />}
      <section className={`${s.kpis} ${rep.sec("kpi")}`} aria-label="Key numbers">
        <Kpi cap="Real visitors" value={d ? fmt(k?.visitors) : "–"} range1={range} delta={range > 1 && d ? change(k?.visitors, d.prev.visitors) : null} />
        <Kpi cap="Played a game" value={d ? fmt(k?.players) : "–"} sub={d ? `${pct(k?.players, k?.visitors)}% of visitors` : undefined} />
        <Kpi phone={false} cap="Games played" value={d ? fmt(k?.rounds) : "–"} sub={d && n0(k?.players) ? `${(n0(k?.rounds) / n0(k?.players)).toFixed(1)} per player` : undefined} />
        <Kpi cap="Time playing" value={d ? dur(k?.active) : "–"} sub="per player, per visit" />
        <Kpi
          cap="Came back in 7 days"
          value={d && n0(d.came.cohort) ? `${pct(d.came.back, d.came.cohort)}%` : "–"}
          sub={d ? (n0(d.came.cohort) ? `of ${fmt(d.came.cohort)} new players` : "Needs a week of data") : undefined}
        />
      </section>

      <div className={`${s.cols} ${s.flat}`}>
        <div className={s.main}>
          <section className={`${s.card} ${s.o3} ${rep.sec("days")}`} aria-label="Visitors and players per day">
            <div className={s.top}>
              <h2>Visitors and players per day</h2>
              <div className={s.legend}>
                <span>
                  <i style={{ background: "#3b5878" }} />
                  Visitors
                </span>
                <span>
                  <i style={{ background: "var(--splash)" }} />
                  Played
                </span>
              </div>
            </div>
            {days.length ? (
              <>
                <div className={s.chart} style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
                  {days.map((x) => (
                    <div key={x.d} className={s.day} tabIndex={0}>
                      <span style={{ height: `${(x.visitors / max) * 100}%`, background: "#3b5878" }} />
                      <span style={{ height: `${(x.players / max) * 100}%`, background: "var(--splash)" }} />
                      <span className={s.tip}>
                        {x.d.slice(5)}: {x.visitors} visitors · {x.players} played
                      </span>
                    </div>
                  ))}
                </div>
                <div className={s.days} style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
                  {days.map((x, i) => (
                    <span key={x.d}>{days.length <= 14 || i % 7 === days.length % 7 ? new Date(`${x.d}T12:00:00Z`).toLocaleDateString("en", days.length <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" }) : ""}</span>
                  ))}
                </div>
              </>
            ) : (
              <p className={s.empty}>{d ? "No visits counted yet. Numbers start from the day this went live." : "Loading…"}</p>
            )}
          </section>

          <section className={`${s.card} ${s.o4} ${rep.sec("funnel")}`} aria-label="From opening a game to finishing it">
            <h2>From opening a game to finishing it</h2>
            <p className={s.muted}>Every game page, {range === 1 ? "today" : range === 7 ? "this week" : `the last ${range} days`}.</p>
            <div className={s.funnel}>
              <div className={s.step}>
                <span className={s.cap}>Opened a game</span>
                <b>{fmt(f?.opened)}</b>
              </div>
              <div className={s.step}>
                <span className={s.cap}>Started playing</span>
                <b>{fmt(f?.started)}</b>
                <span className={s.sub}>{pct(f?.started, f?.opened)}% of opens</span>
              </div>
              <div className={s.step}>
                <span className={s.cap}>Finished</span>
                <b>{fmt(f?.finished)}</b>
                <span className={s.sub}>{pct(f?.finished, f?.started)}% of starts</span>
              </div>
              <div className={s.step}>
                <span className={s.cap}>Played again</span>
                <b>{fmt(f?.again)}</b>
                <span className={s.sub}>rematch or new round</span>
              </div>
            </div>
            {!!n0(f?.quit) && (
              <div className={s.warn}>
                <strong>
                  {fmt(f?.quit)} games abandoned ({pct(f?.quit, f?.started)}%).
                </strong>
                {quitTop.length > 0 && <span>Most quit {quitTop.join(" and ")}.</span>}
                <button type="button" className={s.link} style={{ marginLeft: "auto" }} onClick={() => onGo("games")}>
                  See where
                </button>
              </div>
            )}
          </section>
        </div>

        <div className={s.aside}>
          {seesHealth && (
          <button type="button" className={`${s.card} ${s.o1} ${s.phoneOnly} ${s.siteUp} ${s.skip}`} onClick={() => onGo("health")}>
            <span>
              <span className={s.dot} />
              Site up
            </span>
            {h && h.newToday > 0 ? <b className={s.hot}>{h.newToday} new errors ›</b> : <span className={s.muted}>No new errors ›</span>}
          </button>
          )}
          {seesHealth && (
          <section className={`${s.card} ${s.o1} ${s.notPhone} ${s.skip}`} aria-label="Health">
            <div className={s.top}>
              <h2>Health</h2>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#7ee2a8" }}>
                <span className={s.dot} />
                Site up
              </span>
            </div>
            <div className={s.row}>
              <span>New errors today</span>
              <strong style={{ color: h?.newToday ? "#ff9a6e" : undefined }}>{h ? h.newToday : "–"}</strong>
            </div>
            <div className={s.row}>
              <span>Games switched off</span>
              <strong>{h ? h.off.length : "–"}</strong>
            </div>
            <div className={s.row}>
              <span>Last release</span>
              <span className={s.ink2} title={process.env.NEXT_PUBLIC_BUILD}>{when(process.env.NEXT_PUBLIC_BUILD_AT ?? "")}</span>
            </div>
            <button type="button" className={s.link} onClick={() => onGo("health")}>
              Open Health
            </button>
          </section>
          )}

          <section className={`${s.card} ${s.o2} ${rep.sec("top")}`} aria-label="Most played">
            <div className={s.top}>
              <h2>Most played</h2>
              <button type="button" className={`${s.link} ${s.phoneOnly}`} onClick={() => onGo("games")}>
                All games
              </button>
            </div>
            {(d?.games ?? []).slice(0, 5).map((g) => (
              <div key={g.game} className={s.row}>
                <button type="button" className={s.textLink} onClick={() => onGo("games", g.game)}>
                  {gameName(g.game)}
                </button>
                <span>
                  {fmt(g.started)} <span className={s.muted}>· {pct(g.finished, g.started)}% finish</span>
                </span>
              </div>
            ))}
            {d && !d.games.length && <p className={s.muted}>Nothing yet.</p>}
          </section>

          <section className={`${s.card} ${s.o5} ${rep.sec("sources")}`} aria-label="How people found us">
            <div className={s.top} style={{ marginBottom: 14 }}>
              <h2>How people found us</h2>
              <button type="button" className={s.link} onClick={openSources}>
                All sources
              </button>
            </div>
            {srcRows.map(([name, n]) => (
              <div key={name} className={s.barRow}>
                <div>
                  <span>{name}</span>
                  <span className={s.muted}>{pct(n, srcAll)}%</span>
                </div>
                <div className={s.bar}>
                  <span style={{ width: `${pct(n, srcAll)}%`, background: CHANNEL_COLOR[name] }} />
                </div>
              </div>
            ))}
            {d && !srcRows.length && <p className={s.muted}>Nothing yet.</p>}
          </section>
        </div>
      </div>
      {rep.foot}
    </div>
  );
}

/* ---------------- Games ---------------- */

type SortKey = "started" | "opened" | "finished" | "quitPct" | "active" | "again" | "shares" | "name";

export function GamesInsights({ range, initial, health, open }: { range: number; initial?: string | null; health: () => void; open: (id: string) => void }) {
  const { d, err } = useInsights(range);
  const [errs, setErrs] = useState<Record<string, number>>({});
  const [errList, setErrList] = useState<Record<string, { msg: string; n: number }[]>>({});
  const [off, setOff] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all" | "online">("all");
  const [picked, setPick] = useState<string | null>(initial ?? null);
  const [sort, setSort] = useState<SortKey>("started");
  const seesHealth = useCan("health");
  const load = useCallback(() => {
    if (!seesHealth) return;
    api<{ errors: { game: string; n: number; msg: string; status: string }[]; off: string[] }>("admin/health")
      .then((r) => {
        const m: Record<string, number> = {};
        const l: Record<string, { msg: string; n: number }[]> = {};
        for (const e of r.errors) {
          if (!e.game || e.status === "fixed") continue;
          m[e.game] = (m[e.game] ?? 0) + e.n;
          (l[e.game] ??= []).push({ msg: e.msg, n: e.n });
        }
        setErrs(m);
        setErrList(l);
        setOff(r.off);
      })
      .catch(() => {});
  }, [seesHealth]);
  useEffect(load, [load]);

  const shares = useMemo(() => Object.fromEntries((d?.shareTop ?? []).map((x) => [x.game, x.n])), [d]);
  const rows = useMemo(() => {
    const byId = new Map((d?.games ?? []).map((g) => [g.game, g]));
    const list = games
      .filter((g) => !q || g.name.en.toLowerCase().includes(q.toLowerCase()))
      .filter((g) => cat === "all" || (cat === "online" ? isTableGame(g.id) : g.category === cat))
      .map((g) => {
        const r = byId.get(g.id);
        return { id: g.id, name: g.name.en, art: g.art, r, quitPct: pct(r?.quit, r?.started) };
      })
      .filter((x) => x.r || q || cat !== "all");
    const v = (x: (typeof list)[number]): number | string =>
      sort === "name" ? x.name : sort === "quitPct" ? x.quitPct : sort === "shares" ? (shares[x.id] ?? 0) : n0(x.r?.[sort as keyof GameRow] as N);
    return list.sort((a, b) => (sort === "name" ? String(v(a)).localeCompare(String(v(b))) : Number(v(b)) - Number(v(a))));
  }, [d, q, cat, sort, shares]);
  // the details panel always shows a game: the one clicked, else the top row
  const pick = picked ?? rows[0]?.id ?? null;
  const pickArt = pick ? gameOf(pick)?.art : undefined;
  const pickCover = pickArt ? coverUrl(pickArt) : null;
  const g = pick ? d?.games.find((x) => x.game === pick) : undefined;
  const dev = (d?.devices ?? []).filter((x) => x.game === pick);
  const devAll = dev.reduce((a, x) => a + n0(x.started), 0);

  const head: [SortKey, string][] = [
    ["opened", "OPENED"],
    ["started", "PLAYED"],
    ["finished", "FINISHED"],
    ["quitPct", "QUIT"],
    ["active", "AVG TIME"],
    ["again", "AGAIN"],
    ["shares", "SHARES"],
  ];
  if (err) return <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const cats: (Category | "all" | "online")[] = ["all", "online", "cards", "board", "puzzle", "word", "arcade", "couples"];
  const sortName = Object.fromEntries([["name", "name"], ...head.map(([k, l]) => [k, l === "PLAYED" ? "games played" : l === "QUIT" ? "quit rate" : l.toLowerCase()])]);

  return (
    <div className={s.page}>
      <div className={s.tools}>
        <input className={s.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
        <div className={s.chips}>
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c === "all" ? `All ${games.length}` : c === "online" ? "Online" : categoryNames[c].en}
            </button>
          ))}
        </div>
        <span className={s.sortNote}>Sorted by {sortName[sort]}</span>
      </div>
      <div className={s.cols}>
        <section className={`${s.card} ${s.tableBox}`} style={{ flex: "3 1 640px" }} aria-label="All games">
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">
                  <button type="button" onClick={() => setSort("name")}>GAME</button>
                </th>
                {head.map(([k, label]) => (
                  <th key={k} scope="col" aria-sort={sort === k ? "descending" : undefined}>
                    <button type="button" onClick={() => setSort(k)}>
                      {label}
                      {sort === k ? " ↓" : ""}
                    </button>
                  </th>
                ))}
                <th scope="col">ERRORS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => {
                const cover = coverUrl(x.art);
                return (
                  <tr key={x.id} aria-selected={pick === x.id} onClick={() => setPick(x.id)} onKeyDown={(e) => e.key === "Enter" && setPick(x.id)} tabIndex={0}>
                    <td>
                      <span className={s.gameCell}>
                        {cover ? <img src={cover} alt="" width={28} height={28} /> : <i />}
                        {x.name}
                        {off.includes(x.id) && <span className={s.tag}>OFF</span>}
                      </span>
                    </td>
                    <td className={s.muted}>{fmt(x.r?.opened)}</td>
                    <td>{fmt(x.r?.started)}</td>
                    <td className={s.muted}>{fmt(x.r?.finished)}</td>
                    <td className={x.quitPct >= 50 ? s.hot : x.quitPct >= 35 ? s.mid : s.muted}>{x.r?.started ? `${x.quitPct}%` : "–"}</td>
                    <td className={s.muted}>{x.r?.started ? dur(x.r.active) : "–"}</td>
                    <td className={s.muted}>{fmt(x.r?.again)}</td>
                    <td className={s.muted}>{fmt(shares[x.id])}</td>
                    <td className={errs[x.id] ? s.hot : s.quiet}>{errs[x.id] ?? 0}</td>
                  </tr>
                );
              })}
              {!rows.length && (
                <tr>
                  <td colSpan={9} className={s.empty}>
                    {d ? "No games played in this period yet." : "Loading…"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {pick && (
          <aside className={s.card} style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 18 }} aria-label={`${gameName(pick)} details`}>
            <div className={s.pickHead}>
              {pickCover ? <img src={pickCover} alt="" width={44} height={44} /> : <i />}
              <div>
                <h2>{gameName(pick)}</h2>
                <div className={s.muted} style={{ fontSize: 13 }}>
                  {[gameOf(pick) && categoryNames[gameOf(pick)!.category]?.en, isTableGame(pick) ? "online" : null, off.includes(pick) ? "switched off" : null]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              </div>
            </div>
            {!g ? (
              <p className={s.muted}>No plays in this period.</p>
            ) : (
              <>
                <div>
                  <div className={s.cap} style={{ marginBottom: 10 }}>
                    Where people quit
                  </div>
                  {(
                    [
                      ["Left before playing", n0(g.left), n0(g.opened)],
                      ["Quit in the first minute", n0(g.q1), n0(g.started)],
                      ["Quit after 1–5 minutes", n0(g.q5), n0(g.started)],
                      ["Quit after 5+ minutes", n0(g.qlong), n0(g.started)],
                    ] as [string, number, number][]
                  ).map(([label, a, b]) => (
                    <div key={label} className={s.barRow}>
                      <div>
                        <span>{label}</span>
                        <span className={s.muted}>
                          {fmt(a)} · {pct(a, b)}%
                        </span>
                      </div>
                      <div className={s.bar}>
                        <span style={{ width: `${pct(a, b)}%`, background: "#ff9a6e" }} />
                      </div>
                    </div>
                  ))}
                  <p className={s.muted} style={{ fontSize: 13 }}>
                    “Left before playing” is out of opens; the rest are out of games started.
                  </p>
                </div>
                <div>
                  <div className={s.cap} style={{ marginBottom: 6 }}>
                    By device
                  </div>
                  {dev.map((x) => (
                    <div key={x.device} className={s.row}>
                      <span style={{ textTransform: "capitalize" }}>{x.device || "unknown"}</span>
                      <span className={s.muted}>
                        {pct(x.started, devAll)}% · quit {pct(x.quit, x.started)}%
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div>
              <div className={s.cap} style={{ marginBottom: 6 }}>
                Errors
              </div>
              {(errList[pick] ?? []).slice(0, 4).map((e) => (
                <div key={e.msg} className={s.row}>
                  <span className={s.clip}>{e.msg}</span>
                  <strong className={s.hot}>{e.n}</strong>
                </div>
              ))}
              {!errList[pick]?.length && (
                <div className={s.row}>
                  <span>No open errors</span>
                  <strong className={s.quiet}>0</strong>
                </div>
              )}
              {!!errs[pick] && (
                <button type="button" className={s.link} style={{ marginTop: 6 }} onClick={health}>
                  See in Health
                </button>
              )}
            </div>
            <div className={s.actions}>
              <button type="button" className={s.primary} onClick={() => open(pick)}>
                All details
              </button>
              <a className={s.outline} href={`/games/${gameOf(pick)?.slug.en ?? ""}/`} target="_blank" rel="noopener">
                Open game page
              </a>
              <button type="button" className={s.outline} onClick={health}>
                {off.includes(pick) ? "Switched off: open Health" : "Switch off for repairs"}
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ---------------- Players and returns ---------------- */

type PersonRow = { who: string; last_at: number; first_at: number; visits: number; days: number; active: number; country: string; device: string; uid: string | null; rounds: number; name: string | null; account: boolean };

const LANG_NAME: Record<string, string> = {
  en: "English", es: "Spanish", pt: "Portuguese", tr: "Turkish", fr: "French", de: "German",
  pl: "Polish", it: "Italian", nl: "Dutch", sv: "Swedish", ja: "Japanese", ko: "Korean",
};

/** Visits, share gone in under a minute, share that played, and the quit rate of the games they started. */
function LeaveTable({ title, rows, label }: { title: string; rows?: LeaveRow[]; label: (k: string) => string }) {
  return (
    <table className={s.cohort} style={{ flex: "1 1 320px" }}>
      <thead>
        <tr>
          <th scope="col" style={{ textAlign: "left" }}>{title}</th>
          <th scope="col">VISITS</th>
          <th scope="col">UNDER 1 MIN</th>
          <th scope="col">PLAYED</th>
          <th scope="col">QUIT</th>
        </tr>
      </thead>
      <tbody>
        {(rows ?? []).map((r) => (
          <tr key={r.k}>
            <th scope="row" style={{ textAlign: "left" }}>{label(r.k)}</th>
            <td style={{ fontWeight: 400 }}>{fmt(r.visits)}</td>
            <td>{pct(r.short, r.visits)}%</td>
            <td>{pct(r.played, r.visits)}%</td>
            <td>{n0(r.started) ? `${pct(r.quit, r.started)}%` : "–"}</td>
          </tr>
        ))}
        {rows && !rows.length && (
          <tr>
            <td colSpan={5} className={s.muted13}>No visits yet in this period.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export function PeopleInsights({ range, openWho, country, setCountry, openCountries, openCountry }: { range: number; openWho?: string | null; country: string; setCountry: (cc: string) => void; openCountries: () => void; openCountry: (cc: string) => void }) {
  const { d, err } = useInsights(range);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(25);
  const [list, setList] = useState<PersonRow[] | null>(null);
  const [who, setWho] = useState<string | null>(openWho ?? null);
  useEffect(() => {
    let live = true;
    const t = setTimeout(() => {
      api<{ rows: PersonRow[] }>(`admin/people?${new URLSearchParams({ q, country })}`)
        .then((r) => live && setList(r.rows))
        .catch(() => live && setList([]));
    }, 250);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [q, country]);

  if (err) return <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const L = d?.lengths;
  const lenAll = n0(L?.a) + n0(L?.b) + n0(L?.c) + n0(L?.d) + n0(L?.e);
  const act = Object.fromEntries((d?.acts ?? []).map((x) => [x.kind, x.n]));
  const cell = (v: number, n: number, future: boolean) => {
    if (future) return { t: "–", bg: "var(--surface-sunken)", fg: "#5e7088" };
    const p = pct(v, n);
    const a = Math.min(1, p / 30);
    return { t: `${p}%`, bg: `rgba(31,209,193,${(0.12 + a * 0.6).toFixed(2)})`, fg: p >= 20 ? "#0f1826" : "var(--ink)" };
  };
  const today = d?.today ?? "";
  const plus = (wk: string, days: number) => new Date(Date.parse(`${wk}T00:00:00Z`) + days * 864e5).toISOString().slice(0, 10);

  return (
    <div className={s.page}>
      <section className={s.kpis} aria-label="Key numbers">
        <Kpi cap="New players" value={d ? fmt(d.newBack.fresh) : "–"} sub="first came in this period" />
        <Kpi cap="Returning players" value={d ? fmt(d.newBack.ret) : "–"} sub="played on 2 or more days" />
        <Kpi cap="Typical visit" value={d ? dur(d.newBack.median) : "–"} sub="middle visitor, not the average" />
        <Kpi cap="Accounts made" value={d ? fmt(d.accounts) : "–"} sub={d && n0(d.newBack.fresh) ? `${((d.accounts / n0(d.newBack.fresh)) * 100).toFixed(1)}% of new players` : undefined} />
      </section>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${s.tableBox}`} style={{ flex: "3 1 560px", padding: 20 }} aria-label="Do they come back">
          <h2>Do they come back?</h2>
          <p className={s.muted}>Players grouped by the week they first played. Each cell: share who played again that many weeks later.</p>
          <table className={s.cohort}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left" }}>
                  FIRST PLAYED
                </th>
                <th scope="col">PLAYERS</th>
                <th scope="col">WEEK 1</th>
                <th scope="col">WEEK 2</th>
                <th scope="col">WEEK 3</th>
                <th scope="col">WEEK 4</th>
              </tr>
            </thead>
            <tbody>
              {(d?.cohorts ?? []).map((c) => (
                <tr key={c.wk}>
                  <th scope="row" style={{ textAlign: "left" }}>
                    {new Date(`${c.wk}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short" })}
                  </th>
                  <td style={{ fontWeight: 400 }}>{c.n}</td>
                  {[c.w1, c.w2, c.w3, c.w4].map((v, i) => {
                    const x = cell(v, c.n, plus(c.wk, (i + 1) * 7) > today);
                    return (
                      <td key={i} style={{ background: x.bg, color: x.fg }}>
                        {x.t}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {d && !d.cohorts.length && <p className={s.empty}>Needs a little history. Weeks fill in as people come back.</p>}
        </section>

        <section className={s.card} style={{ flex: "2 1 340px" }} aria-label="How long a visit lasts">
          <h2 style={{ marginBottom: 16 }}>How long a visit lasts</h2>
          {(
            [
              ["Under 1 min", L?.a],
              ["1–5 min", L?.b],
              ["5–15 min", L?.c],
              ["15–30 min", L?.d],
              ["Over 30 min", L?.e],
            ] as [string, N][]
          ).map(([label, v]) => (
            <div key={label} className={s.lenRow}>
              <span className={s.muted}>{label}</span>
              <div className={s.bar}>
                <span style={{ width: `${pct(v, lenAll)}%` }} />
              </div>
              <span style={{ textAlign: "right" }}>{pct(v, lenAll)}%</span>
            </div>
          ))}
          <p className={s.muted} style={{ fontSize: 13 }}>
            Only time with the tab open and someone playing counts. A tab left open overnight is not a 9-hour visit.
          </p>
        </section>
      </div>

      <div className={`${s.cols} ${s.even}`}>
        <section className={s.card} style={{ flex: "1 1 280px" }} aria-label="Playing with friends">
          <h2>Playing with friends</h2>
          <div className={s.row}>
            <span>Invites sent</span>
            <strong>{fmt(act.invite)}</strong>
          </div>
          <div className={s.row}>
            <span>Friends who joined</span>
            <strong>
              {fmt(act.join)} {act.invite ? <span className={s.muted}>· {pct(act.join, act.invite)}%</span> : null}
            </strong>
          </div>
          <div className={s.row}>
            <span>Rematches</span>
            <strong>{fmt(act.rematch)}</strong>
          </div>
          <div className={s.row}>
            <span>Quick matches with people</span>
            <strong>{fmt(act.quick)}</strong>
          </div>
        </section>
        <section className={s.card} style={{ flex: "1 1 280px" }} aria-label="Shares">
          <h2>Shares</h2>
          <div className={s.row}>
            <span>Scores, results and game links shared</span>
            <strong>{fmt(act.share)}</strong>
          </div>
          <div className={s.row}>
            <span>Visits from shared links</span>
            <strong>{fmt(d?.sharedVisits)}</strong>
          </div>
          <div className={s.row}>
            <span>Most shared</span>
            <strong>{d?.shareTop[0] ? gameName(d.shareTop[0].game) : "–"}</strong>
          </div>
        </section>
        <section className={s.card} style={{ flex: "1 1 280px" }} aria-label="Countries">
          <div className={s.top}>
            <h2>Countries</h2>
            <button type="button" className={s.link} onClick={openCountries}>
              All countries
            </button>
          </div>
          {(d?.countries ?? []).slice(0, 8).map((c) => (
            <div key={c.country} className={s.row}>
              <span className={s.country}>
                <Flag cc={c.country} />
                {knownCountry(c.country) ? (
                  <button type="button" className={s.textLink} onClick={() => openCountry(c.country)}>
                    {countryName(c.country)}
                  </button>
                ) : (
                  countryName(c.country)
                )}
              </span>
              <span className={s.ink2}>
                {fmt(c.n)} {c.n === 1 ? "player" : "players"}
              </span>
            </div>
          ))}
          {(d?.countries.length ?? 0) > 8 && (
            <button type="button" className={s.link} style={{ marginTop: 10 }} onClick={openCountries}>
              + {d!.countries.length - 8} more countries
            </button>
          )}
          {d && !d.countries.length && <p className={s.muted13}>No players yet in this period.</p>}
        </section>
      </div>

      <section className={`${s.card} ${s.tableBox}`} style={{ padding: 20 }} aria-label="Who leaves fast">
        <h2>Who leaves fast</h2>
        <p className={s.muted}>
          By the page&apos;s language and by country. One language far worse than the others points at its translation; every
          language alike points at the games. Counted per visit.
        </p>
        <div className={`${s.cols} ${s.even}`}>
          <LeaveTable title="PAGE LANGUAGE" rows={d?.byLang} label={(k) => LANG_NAME[k] ?? k} />
          <LeaveTable title="COUNTRY" rows={d?.byCountry} label={(k) => countryName(k)} />
        </div>
      </section>

      <section className={s.card} aria-label="Players">
        <div className={s.top} style={{ marginBottom: 12 }}>
          <h2>
            Players
            {country && (
              <button type="button" className={s.chip} onClick={() => setCountry("")} aria-label={`Showing ${countryName(country)} only. Show everyone`}>
                <Flag cc={country} />
                {countryName(country)} ✕
              </button>
            )}
          </h2>
          <input className={s.search} type="search" value={q} onChange={(e) => (setQ(e.target.value), setShown(25))} placeholder="Find an account by name" aria-label="Find an account" />
        </div>
        <p className={s.muted} style={{ marginBottom: 12 }}>
          Most recent first. Accounts show their name; everyone else is an anonymous browser with a short code.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className={s.people}>
            <thead>
              <tr>
                <th scope="col">PLAYER</th>
                <th scope="col">LAST SEEN</th>
                <th scope="col">DAYS</th>
                <th scope="col">VISITS</th>
                <th scope="col">GAMES</th>
                <th scope="col">TIME</th>
                <th scope="col">WHERE</th>
              </tr>
            </thead>
            <tbody>
              {(list ?? []).slice(0, shown).map((p) => (
                <tr key={p.who} onClick={() => setWho(p.who)}>
                  <td>
                    <button type="button" className={s.link} style={{ color: "var(--ink)" }} onClick={() => setWho(p.who)}>
                      {p.name ?? `Guest ${p.who.slice(2, 8)}`}
                    </button>{" "}
                    {p.account ? <span className={s.tag}>ACCOUNT</span> : p.uid ? <span className={s.tag}>GUEST</span> : null}
                  </td>
                  <td className={s.muted}>{ago(p.last_at)}</td>
                  <td>{p.days}</td>
                  <td>{p.visits}</td>
                  <td>{p.rounds}</td>
                  <td className={s.muted}>{dur(p.active)}</td>
                  <td className={s.muted}>
                    <span className={s.country}>
                      <Flag cc={p.country} />
                      {[countryName(p.country), p.device].filter(Boolean).join(" · ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list && list.length > shown && (
            <div className={s.tableFoot}>
              <button type="button" className={s.link} onClick={() => setShown(shown + 25)}>
                Show more ({list.length - shown} left)
              </button>
            </div>
          )}
          {list && !list.length && <p className={s.empty}>No players found.</p>}
          {!list && <p className={s.empty}>Loading…</p>}
        </div>
      </section>
      {who && <PersonDrawer who={who} onClose={() => setWho(null)} />}
    </div>
  );
}

/* ---------------- One person ---------------- */

type PersonData = {
  who: string;
  user: { id: string; name: string; username: string | null; level: number; country: string | null; created_at: number; seen_at: number } | null;
  visits: { sid: string; day: string; started_at: number; last_at: number; active_s: number; views: number; country: string; device: string; os: string; locale: string; source: string; landing?: string }[];
  rounds: { sid: string; seq: number; game: string; mode: string; opened: number; started: number; result: string; again: number; active_s: number; at: number }[];
  acts: { sid: string; at: number; kind: string; game: string }[];
};

const ACT_LABEL: Record<string, string> = { share: "shared", invite: "invited a friend", join: "joined a friend's table", quick: "quick match", rematch: "asked for a rematch" };

export function PersonDrawer({ who, onClose }: { who: string; onClose: () => void }) {
  const [p, setP] = useState<PersonData | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    api<PersonData>(`admin/person?who=${encodeURIComponent(who)}`)
      .then(setP)
      .catch(() => setErr(true));
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [who, onClose]);

  const days = new Set(p?.visits.map((v) => v.day)).size;
  const started = p?.rounds.filter((r) => r.started) ?? [];
  const finished = started.filter((r) => r.result === "finish").length;
  const time = p?.visits.reduce((a, v) => a + v.active_s, 0) ?? 0;
  const fav = Object.entries(started.reduce<Record<string, number>>((m, r) => ((m[r.game] = (m[r.game] ?? 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
  const title = p?.user?.username ?? p?.user?.name ?? `Guest ${who.slice(2, 8)}`;

  return (
    <div className={s.scrim} onClick={onClose}>
      <aside className={s.drawer} onClick={(e) => e.stopPropagation()} aria-label="Player activity">
        <button type="button" className={s.close} onClick={onClose} aria-label="Close">
          ✕
        </button>
        {err ? (
          <p className={s.muted}>Could not load this player.</p>
        ) : !p ? (
          <p className={s.muted}>Loading…</p>
        ) : (
          <>
            <h2>{title}</h2>
            <p className={s.muted}>
              {p.user?.username ? "Account" : p.user ? "Guest account" : "Anonymous browser"}
              {p.user?.username ? ` · level ${p.user.level}` : ""}
              {p.visits[0] ? ` · ${countryName(p.visits[0].country)} · ${p.visits[0].os}, ${p.visits[0].device}` : ""}
              {p.visits.length ? ` · first seen ${new Date(p.visits[p.visits.length - 1].started_at * 1000).toLocaleDateString("en", { day: "numeric", month: "short" })}` : ""}
            </p>
            <div className={s.mini}>
              <div>
                <span className={s.cap}>Days here</span>
                <b>{days}</b>
              </div>
              <div>
                <span className={s.cap}>Visits</span>
                <b>{p.visits.length}</b>
              </div>
              <div>
                <span className={s.cap}>Games</span>
                <b>{started.length}</b>
              </div>
              <div>
                <span className={s.cap}>Finished</span>
                <b>{pct(finished, started.length)}%</b>
              </div>
              <div>
                <span className={s.cap}>Time playing</span>
                <b>{dur(time)}</b>
              </div>
            </div>
            {fav.length > 0 && (
              <>
                <h3>Favourite games</h3>
                <p className={s.muted}>{fav.slice(0, 5).map(([g, n]) => `${gameName(g)} (${n})`).join(" · ")}</p>
              </>
            )}
            <h3>Visits</h3>
            {p.visits.map((v) => {
              const rs = p.rounds.filter((r) => r.sid === v.sid).sort((a, b) => a.seq - b.seq);
              const as = p.acts.filter((a) => a.sid === v.sid);
              return (
                <div key={v.sid} className={s.visit}>
                  <div className={s.top}>
                    <strong>{new Date(v.started_at * 1000).toLocaleString("en", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</strong>
                    <span className={s.muted}>
                      {dur(v.active_s)} active · {v.views} {v.views === 1 ? "page" : "pages"} · from {sourceName(v.source)}
                      {v.landing ? ` to ${pageName(v.landing)}` : ""}
                    </span>
                  </div>
                  {(rs.length > 0 || as.length > 0) && (
                    <ul>
                      {rs.map((r) => (
                        <li key={r.seq}>
                          {gameName(r.game)}
                          {r.mode ? ` (${r.mode})` : ""}: {!r.started ? "opened, didn't play" : r.result === "finish" ? "finished" : "quit"}
                          {r.again ? ", played again" : ""}
                          {r.started ? ` · ${dur(r.active_s)}` : ""}
                        </li>
                      ))}
                      {as.map((a, i) => (
                        <li key={`a${i}`}>
                          {ACT_LABEL[a.kind] ?? a.kind}
                          {a.game ? ` (${gameName(a.game)})` : ""}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            {!p.visits.length && <p className={s.muted}>No visits recorded for this player since tracking started.</p>}
          </>
        )}
      </aside>
    </div>
  );
}
