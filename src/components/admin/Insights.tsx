"use client";

/**
 * Admin Insights: Overview, Games, Players and returns, and one person's activity (server/insights.ts).
 * Only real people count: someone touched the page, not a data-centre network, not staff or test browsers.
 */
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "@/lib/account";
import { categoryNames, games } from "@/lib/games";
import { coverUrl, type Category } from "@/lib/gameCovers";
import { isTableGame } from "@/games/shared/tableProtocol";
import { createPortal } from "react-dom";
import { useReport, type CsvRow } from "./Report";
import { useCan } from "./exportAccess";
import { CHANNELS, CHANNEL_COLOR, classify, pageName, sourceName, type Channel } from "./sources";
import s from "./insights.module.css";
import adm from "../admin.module.css";
import { DrawerBack } from "./DrawerBack";
import { GroupsView, InviteHealth, PlayerLog, type Act, type Other } from "./Invites";

export type N = number | null;
type GameRow = { game: string; opened: N; started: N; finished: N; quit: N; left: N; again: N; active: N; q1: N; q5: N; qlong: N };
export type InsightsData = {
  range: number;
  since: string;
  today: string;
  prevSince?: string;
  kpi: { visitors: N; players: N; rounds: N; active: N; visits: N };
  prev: { visitors: N; players: N; rounds?: N; active?: N };
  /** The period before, day by day and per game (for "Compare with the period before"). */
  prevDays?: { d: string; visitors: number; players: number }[];
  prevGames?: { game: string; started: number }[];
  gameDays?: { game: string; d: string; n: number }[];
  perDay: { d: string; visitors: number; players: number }[];
  funnel: { opened: N; started: N; finished: N; again: N; quit: N; left: N };
  games: GameRow[];
  sources: { source: string; n: number }[];
  countries: { country: string; n: number }[];
  devices: { game: string; device: string; started: N; quit: N }[];
  filtered: { idle: N; dc: N; agents?: N; staff: N; bots: N };
  lengths: { a: N; b: N; c: N; d: N; e: N };
  acts: { kind: string; n: number }[];
  shareTop: { game: string; n: number }[];
  came: { cohort: N; back: N };
  sharedVisits: number;
  /** "Do they come back?": players' return rates by first day, by first game, and for everyone (server/insights.ts `returns`). */
  returns: { byDay: ReturnRow[]; byGame: ReturnRow[]; total: ReturnRow | null };
  newBack: { fresh: N; ret: N; median: N };
  accounts: number;
  prevNewBack?: { fresh: N; ret: N; median: N };
  prevAccounts?: number;
  /** Who leaves fast, per page language and per country (visits, not people). */
  byLang?: LeaveRow[];
  byCountry?: LeaveRow[];
};
type ReturnRow = { k: string; n: number; e1: N; b1: N; e3: N; b3: N; e7: N; b7: N; e30: N; b30: N };
type Top = { x: string; n: number; short: number } | null;
type LeaveRow = { k: string; visits: N; short: N; played: N; started: N; quit: N; prevVisits?: N; prevShort?: N; land?: Top; src?: Top };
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
        <span>{fmt(f.agents)} AI agent visits</span>
        <i>·</i>
        <span>{fmt(f.staff)} page loads from you, staff and tests</span>
        <button type="button" className={s.link} style={{ marginLeft: "auto" }} aria-expanded={how} onClick={() => setHow(!how)}>
          How we count
        </button>
      </div>
      <div className={s.filteredPhone}>Real people only · {fmt(bots + n0(f.dc) + n0(f.agents) + n0(f.staff))} bot, agent, data-centre and test hits left out</div>
      {how && (
        <p className={s.how}>
          A visit counts once someone taps, types, scrolls or moves the mouse on a page. Crawlers that say what they are, visits that
          never show a sign of a person, visits from cloud servers (not home, office or mobile networks) and browsers marked as
          staff or test are left out. So are AI agents (a browser an AI runs for someone, like ChatGPT&apos;s agent mode): those that
          say what they are, and one browser opening the same page 6+ times within half an hour, each time under 10 seconds and
          never finishing a round. People who tap a ChatGPT link play in their own browser and count as usual. A player is an account, else one browser (the gl_v cookie, where allowed), else one visit.
        </p>
      )}
    </div>
  );
}

/** The day before a YYYY-MM-DD day. */
const dayBefore = (day: string) => new Date(Date.parse(`${day}T00:00:00Z`) - 864e5).toISOString().slice(0, 10);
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

export function Kpi({
  cap,
  value,
  sub,
  delta,
  was,
  phone = true,
  range1 = 0,
  onClick,
  on,
}: {
  cap: string;
  value: string;
  sub?: string;
  delta?: number | null;
  /** The same number in the period before, shown after the change ("was 1,204"). */
  was?: string;
  phone?: boolean;
  range1?: number;
  /** The number opens what it counts (Moderation: a tile opens its queue). */
  onClick?: () => void;
  on?: boolean;
}) {
  const shown = delta != null && Number.isFinite(delta);
  const Box = onClick ? "button" : "div";
  return (
    <Box
      className={`${s.card} ${phone ? "" : s.notPhone} ${onClick ? s.kpiBtn : ""}`}
      {...(onClick ? { type: "button" as const, onClick, "aria-pressed": !!on } : {})}
    >
      <div className={s.cap}>{cap}</div>
      <div className={s.big}>{value}</div>
      {sub && <div className={s.sub}>{sub}</div>}
      {shown && (
        <div className={delta! >= 0 ? s.up : s.down}>
          {delta! >= 0 ? "▲ " : "▼ "}
          {Math.abs(delta!)}%{" "}
          <span className={s.vsWas}>
            {was
              ? `vs ${was} ${range1 === 7 ? "last week" : range1 === 1 ? "yesterday" : `the ${range1} days before`}`
              : range1 === 7
                ? "vs last week"
                : range1 === 1
                  ? "vs yesterday"
                  : `vs the ${range1} days before`}
          </span>
        </div>
      )}
    </Box>
  );
}

export const change = (now: N | undefined, before: N | undefined) => (n0(before) ? Math.round(((n0(now) - n0(before)) / n0(before)) * 100) : null);
/** A small ▲/▼ change against the period before, under a number in a table (nothing under 10 rounds before: too noisy). */
function Change({ now, before }: { now: N | undefined; before: N | undefined }) {
  const c = n0(before) >= 10 ? change(now, before) : null;
  if (c == null || c === 0) return null;
  return (
    <span className={c > 0 ? s.chgUp : s.chgDown} title={`${fmt(before ?? 0)} in the period before`}>
      {c > 0 ? "▲" : "▼"}
      {Math.abs(c)}%
    </span>
  );
}

/* ---------------- Overview ---------------- */

/** "Wed 25 Nov" from a day key (UTC, as the days are counted). */
function dayName(day: string): string {
  const t = new Date(`${day}T12:00:00Z`);
  return Number.isNaN(t.getTime()) ? day : t.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}
function dayChange(now: number, before: number): string {
  const c = change(now, before);
  return c == null ? "" : `${c >= 0 ? "+" : ""}${c}%`;
}

/** One line of "Needs you" on the Overview: something waiting in another section (counts come from the sidebar's badges). */
export type NeedsItem = { key: string; title: string; sub: string; tone: "bad" | "warn" | "info" | "good"; go: () => void };

/** One day of the Overview chart, opened by clicking it: its numbers, the same day of the period before, and what was played. */
function DayPanel({ d, day, days, before, close }: { d: InsightsData; day: string; days: { d: string; visitors: number; players: number }[]; before: { d: string; visitors: number; players: number }[]; close: () => void }) {
  const i = days.findIndex((x) => x.d === day);
  if (i < 0) return null;
  const x = days[i];
  const b = before.length === days.length ? before[i] : null;
  const played = (d.gameDays ?? []).filter((g) => g.d === day).sort((a, c) => c.n - a.n);
  const rounds = played.reduce((t, g) => t + g.n, 0);
  return (
    <section className={s.dayPanel} aria-label={`${dayName(day)} in detail`}>
      <header>
        <h3>{dayName(day)}</h3>
        <button type="button" className={s.link} onClick={close}>
          Close
        </button>
      </header>
      <div className={s.dayNums}>
        <span>
          <b>{fmt(x.visitors)}</b>visitors
        </span>
        <span>
          <b>{fmt(x.players)}</b>played ({pct(x.players, x.visitors)}%)
        </span>
        <span>
          <b>{fmt(rounds)}</b>games played
        </span>
        {b && (
          <span>
            <b>{b.players ? dayChange(x.players, b.players) : "–"}</b>players vs {fmt(b.players)} on {dayName(b.d)}
          </span>
        )}
      </div>
      {played.length ? (
        <ul className={s.dayGames}>
          {played.slice(0, 12).map((g) => (
            <li key={g.game}>
              <span>{gameName(g.game)}</span>
              <span className={s.ink2}>{fmt(g.n)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.muted13}>No games played that day.</p>
      )}
      {played.length > 12 && <p className={s.muted13}>+ {played.length - 12} more games</p>}
    </section>
  );
}

export function InsightsOverview({
  range,
  onGo,
  openSources,
  needs = [],
}: {
  range: number;
  onGo: (tab: "games" | "people" | "health", game?: string) => void;
  openSources: () => void;
  needs?: NeedsItem[];
}) {
  const { d, err } = useInsights(range);
  const [compare, setCompare] = useState(true);
  const [openDay, setOpenDay] = useState<string | null>(null);
  const prevTop = useMemo(() => new Map((d?.prevGames ?? []).map((x) => [x.game, x.started])), [d]);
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
      r.push(["Key numbers", "Real visitors", n0(kk.visitors)], ["Key numbers", "Real visitors, previous period", n0(d.prev.visitors)], ["Key numbers", "Played a game, previous period", n0(d.prev.players)], ["Key numbers", "Games played, previous period", n0(d.prev.rounds ?? null)], ["Key numbers", "Played a game", n0(kk.players)], ["Key numbers", "Games played", n0(kk.rounds)], ["Key numbers", "Time playing per visit (s)", n0(kk.active)], ["Key numbers", "Came back in 7 days %", pct(d.came.back, d.came.cohort)]);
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
  const days = d ? fillDays(d.perDay, d.today, range) : [];
  // the period before, same number of days, lined up day for day (its last day sits under this period's last day)
  const before = d?.prevDays && d.prevSince && range > 1 ? fillDays(d.prevDays, dayBefore(d.since), range) : [];
  const showBefore = compare && before.length === days.length && before.some((x) => x.players > 0);
  const max = Math.max(1, ...days.map((x) => x.visitors), ...(showBefore ? before.map((x) => x.players) : []));
  // the change arrows compare whole periods, so "today" (a part day) has none
  const cmp = range > 1 && d ? d : null;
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
        <Kpi cap="Real visitors" value={d ? fmt(k?.visitors) : "–"} range1={range} delta={cmp ? change(k?.visitors, cmp.prev.visitors) : null} was={cmp ? fmt(cmp.prev.visitors) : undefined} />
        <Kpi
          cap="Played a game"
          value={d ? fmt(k?.players) : "–"}
          sub={d ? `${pct(k?.players, k?.visitors)}% of visitors` : undefined}
          range1={range}
          delta={cmp ? change(k?.players, cmp.prev.players) : null}
          was={cmp ? fmt(cmp.prev.players) : undefined}
        />
        <Kpi
          phone={false}
          cap="Games played"
          value={d ? fmt(k?.rounds) : "–"}
          sub={d && n0(k?.players) ? `${(n0(k?.rounds) / n0(k?.players)).toFixed(1)} per player` : undefined}
          range1={range}
          delta={cmp && cmp.prev.rounds != null ? change(k?.rounds, cmp.prev.rounds) : null}
          was={cmp && cmp.prev.rounds != null ? fmt(cmp.prev.rounds) : undefined}
        />
        <Kpi
          cap="Time playing"
          value={d ? dur(k?.active) : "–"}
          sub="per player, per visit"
          range1={range}
          delta={cmp && cmp.prev.active != null ? change(k?.active, cmp.prev.active) : null}
          was={cmp && cmp.prev.active != null ? dur(cmp.prev.active) : undefined}
        />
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
                  <i style={{ background: "var(--a-vis)" }} />
                  Visitors
                </span>
                <span>
                  <i style={{ background: "var(--splash)" }} />
                  Played
                </span>
                {showBefore && (
                  <span>
                    <i className={s.dashKey} />
                    Played, period before
                  </span>
                )}
                {range > 1 && (
                  <label className={s.compareBox}>
                    <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />
                    Compare with the period before
                  </label>
                )}
              </div>
            </div>
            {days.length ? (
              <>
                <div className={s.chart} style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
                  {days.map((x, i) => (
                    <button
                      key={x.d}
                      type="button"
                      className={s.day}
                      aria-pressed={openDay === x.d}
                      aria-label={`${dayName(x.d)}: ${fmt(x.visitors)} visitors, ${fmt(x.players)} played. Open the day`}
                      onClick={() => setOpenDay(openDay === x.d ? null : x.d)}
                    >
                      <span style={{ height: `${(x.visitors / max) * 100}%`, background: "var(--a-vis)" }} />
                      <span style={{ height: `${(x.players / max) * 100}%`, background: "var(--splash)" }} />
                      <span className={s.tip}>
                        {dayName(x.d)}: {fmt(x.visitors)} visitors · {fmt(x.players)} played
                        {showBefore && before[i] ? ` · ${dayChange(x.players, before[i].players)} vs ${fmt(before[i].players)} on ${dayName(before[i].d)}` : ""}
                        <em>Click a day to open it</em>
                      </span>
                    </button>
                  ))}
                  {showBefore && (
                    <svg className={s.beforeLine} viewBox={`0 0 ${days.length} 100`} preserveAspectRatio="none" aria-hidden="true">
                      <polyline points={before.map((x, i) => `${i + 0.5},${100 - (x.players / max) * 100}`).join(" ")} />
                    </svg>
                  )}
                </div>
                <div className={s.days} style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
                  {days.map((x, i) => (
                    <span key={x.d}>{days.length <= 14 || i % 7 === days.length % 7 ? new Date(`${x.d}T12:00:00Z`).toLocaleDateString("en", days.length <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" }) : ""}</span>
                  ))}
                </div>
                {openDay && <DayPanel d={d!} day={openDay} days={days} before={before} close={() => setOpenDay(null)} />}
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
                {/* opens that led to a round (a rematch or a second game is a round too, but no second open) */}
                <span className={s.cap}>Started playing</span>
                <b>{fmt(n0(f?.opened) - n0(f?.left))}</b>
                <span className={s.sub}>
                  {pct(n0(f?.opened) - n0(f?.left), f?.opened)}% of opens · {fmt(f?.started)} games in all
                </span>
              </div>
              <div className={s.step}>
                <span className={s.cap}>Finished</span>
                <b>{fmt(f?.finished)}</b>
                <span className={s.sub}>{pct(f?.finished, f?.started)}% of games started</span>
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

          <section className={`${s.card} ${s.o3} ${rep.sec("top")}`} aria-label="Top games">
            <div className={s.top}>
              <h2>Top games</h2>
              <button type="button" className={s.link} onClick={() => onGo("games")}>
                All {d ? fmt(d.games.length) : ""} games
              </button>
            </div>
            {d && d.games.length ? (
              <div className={s.tableBox}>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th scope="col">Game</th>
                      <th scope="col">ROUNDS ↓</th>
                      <th scope="col">Finished</th>
                      <th scope="col">Avg time</th>
                      <th scope="col">Quit early</th>
                      <th scope="col">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.games.slice(0, 8).map((g) => {
                      const quit = pct(g.quit, g.started);
                      return (
                        <tr key={g.game} className={s.clickRow} tabIndex={0} onClick={() => onGo("games", g.game)} onKeyDown={(e) => e.key === "Enter" && onGo("games", g.game)}>
                          <td>{gameName(g.game)}</td>
                          <td>{fmt(g.started)}</td>
                          <td className={s.muted}>{g.started ? `${pct(g.finished, g.started)}%` : "–"}</td>
                          <td className={s.muted}>{g.started ? dur(g.active) : "–"}</td>
                          <td className={quit >= 50 ? s.hot : quit >= 35 ? s.mid : s.muted}>{g.started ? `${quit}%` : "–"}</td>
                          <td>{range > 1 ? <Change now={g.started} before={prevTop.get(g.game)} /> : null}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className={s.muted}>{d ? "Nothing yet." : "Loading…"}</p>
            )}
          </section>
        </div>

        <div className={s.aside}>
          <section className={`${s.card} ${s.o1} ${s.skip}`} aria-label="Needs you">
            <h2 style={{ marginBottom: 8 }}>Needs you</h2>
            {needs.length ? (
              needs.map((x) => (
                <button key={x.key} type="button" className={s.needRow} onClick={x.go}>
                  <i className={s[`need_${x.tone}`]} aria-hidden="true" />
                  <span>
                    <b>{x.title}</b>
                    <span className={s.muted}>{x.sub}</span>
                  </span>
                  <span aria-hidden="true">›</span>
                </button>
              ))
            ) : (
              <p className={s.muted}>Nothing waiting: no new errors, reports or unread mail.</p>
            )}
          </section>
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
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--a-up)" }}>
                <span className={s.dot} />
                Site up
              </span>
            </div>
            <div className={s.row}>
              <span>New errors today</span>
              <strong style={{ color: h?.newToday ? "var(--a-dn)" : undefined }}>{h ? h.newToday : "–"}</strong>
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

/** A small line of rounds a day (Games list, "TREND"). */
function Spark({ days, values }: { days: string[]; values?: Map<string, number> }) {
  if (days.length < 2) return null;
  const v = days.map((d) => values?.get(d) ?? 0);
  const max = Math.max(1, ...v);
  const pts = v.map((n, i) => `${((i / (v.length - 1)) * 80).toFixed(1)},${(22 - (n / max) * 20).toFixed(1)}`).join(" ");
  return (
    <svg className={s.spark} viewBox="0 0 80 24" width="64" height="22" preserveAspectRatio="none" role="img" aria-label={`Rounds a day, most ${max}`}>
      <polyline points={pts} fill="none" stroke="var(--splash)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

type SortKey = "started" | "opened" | "finPct" | "quitPct" | "active" | "again" | "shares" | "name";

export function GamesInsights({ range, initial, health, open }: { range: number; initial?: string | null; health: () => void; open: (id: string) => void }) {
  const { d, err } = useInsights(range);
  const [errs, setErrs] = useState<Record<string, number>>({});
  const [errList, setErrList] = useState<Record<string, { msg: string; n: number }[]>>({});
  const [off, setOff] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all" | "online">("all");
  const [picked, setPick] = useState<string | null>(initial ?? null);
  // phones: the side panel would sit far below the list, so a tap opens the game's own page (with Back) instead
  const pickRow = (id: string) => (window.matchMedia("(max-width: 760px)").matches ? open(id) : setPick(id));
  const [sort, setSort] = useState<SortKey>("started");
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [q, cat, sort, range]);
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
  // rounds played in the period before, for the small change under PLAYED (not for "Today": a part day)
  const prevStarted = useMemo(() => new Map(range > 1 ? (d?.prevGames ?? []).map((x) => [x.game, x.started]) : []), [d, range]);
  const rows = useMemo(() => {
    const byId = new Map((d?.games ?? []).map((g) => [g.game, g]));
    const list = games
      .filter((g) => !q || g.name.en.toLowerCase().includes(q.toLowerCase()))
      .filter((g) => cat === "all" || (cat === "online" ? isTableGame(g.id) : g.category === cat))
      .map((g) => {
        const r = byId.get(g.id);
        return { id: g.id, name: g.name.en, art: g.art, r, quitPct: pct(r?.quit, r?.started), finPct: pct(r?.finished, r?.started) };
      })
      .filter((x) => x.r || q || cat !== "all");
    const v = (x: (typeof list)[number]): number | string =>
      sort === "name" ? x.name : sort === "quitPct" ? x.quitPct : sort === "finPct" ? x.finPct : sort === "shares" ? (shares[x.id] ?? 0) : n0(x.r?.[sort as keyof GameRow] as N);
    return list.sort((a, b) => (sort === "name" ? String(v(a)).localeCompare(String(v(b))) : Number(v(b)) - Number(v(a))));
  }, [d, q, cat, sort, shares]);
  // how many games each chip holds (played in this period, like the list it opens)
  const chipCount = useMemo(() => {
    const played = new Set((d?.games ?? []).map((g) => g.game));
    const m: Record<string, number> = { all: 0, online: 0 };
    for (const g of games) {
      if (!played.has(g.id)) continue;
      m.all++;
      if (isTableGame(g.id)) m.online++;
      m[g.category] = (m[g.category] ?? 0) + 1;
    }
    return m;
  }, [d]);
  // rounds a day per game, for the trend line (every day of the period, 0 when nobody played)
  const trend = useMemo(() => {
    const m = new Map<string, Map<string, number>>();
    for (const x of d?.gameDays ?? []) {
      const g = m.get(x.game) ?? new Map<string, number>();
      g.set(x.d, x.n);
      m.set(x.game, g);
    }
    const days: string[] = [];
    if (d?.since && d?.today) for (let t = Date.parse(`${d.since}T00:00:00Z`); t <= Date.parse(`${d.today}T00:00:00Z`); t += 86400000) days.push(new Date(t).toISOString().slice(0, 10));
    return { m, days };
  }, [d]);
  const PER_PAGE = 25;
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const shown = rows.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  // the details panel always shows a game: the one clicked, else the top row
  const pick = picked ?? rows[0]?.id ?? null;
  const pickArt = pick ? gameOf(pick)?.art : undefined;
  const pickCover = pickArt ? coverUrl(pickArt) : null;
  const g = pick ? d?.games.find((x) => x.game === pick) : undefined;
  const dev = (d?.devices ?? []).filter((x) => x.game === pick);
  const devAll = dev.reduce((a, x) => a + n0(x.started), 0);

  const head: [SortKey, string][] = [
    ["opened", "Opened"],
    ["started", "Played"],
    ["finPct", "Finished"],
    ["quitPct", "Quit"],
    ["active", "Avg time"],
    ["again", "Again"],
    ["shares", "Shares"],
  ];
  if (err) return <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const cats: (Category | "all" | "online")[] = ["all", "online", "cards", "board", "puzzle", "word", "arcade", "io", "couples"];
  const sortName = Object.fromEntries([["name", "name"], ...head.map(([k, l]) => [k, l === "Played" ? "games played" : l === "Quit" ? "quit rate" : l === "Finished" ? "finish rate" : l.toLowerCase()])]);

  return (
    <div className={s.page}>
      <div className={s.tools}>
        <input className={s.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
        <div className={s.chips}>
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c === "all" ? "All" : c === "online" ? "Online" : categoryNames[c].en} <span className={s.chipN}>{d ? (chipCount[c] ?? 0) : ""}</span>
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
                  <button type="button" onClick={() => setSort("name")}>Game</button>
                </th>
                {head.map(([k, label]) => (
                  <Fragment key={k}>
                    <th scope="col" aria-sort={sort === k ? "descending" : undefined}>
                      <button type="button" onClick={() => setSort(k)}>
                        {label}
                        {sort === k ? " ↓" : ""}
                      </button>
                    </th>
                    {k === "started" && range > 1 && <th scope="col">Trend</th>}
                  </Fragment>
                ))}
                <th scope="col">Errors</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((x) => {
                const cover = coverUrl(x.art);
                return (
                  <tr key={x.id} aria-selected={pick === x.id} onClick={() => pickRow(x.id)} onKeyDown={(e) => e.key === "Enter" && pickRow(x.id)} tabIndex={0}>
                    <td>
                      <span className={s.gameCell}>
                        {cover ? <img src={cover} alt="" width={28} height={28} /> : <i />}
                        {x.name}
                        {off.includes(x.id) && <span className={s.tag}>OFF</span>}
                      </span>
                    </td>
                    <td className={s.muted}>{fmt(x.r?.opened)}</td>
                    <td>
                      {fmt(x.r?.started)}
                      <Change now={x.r?.started} before={prevStarted.get(x.id)} />
                    </td>
                    {range > 1 && (
                      <td>
                        <Spark days={trend.days} values={trend.m.get(x.id)} />
                      </td>
                    )}
                    <td className={s.muted} title={`${fmt(x.r?.finished)} rounds finished`}>{x.r?.started ? `${x.finPct}%` : "–"}</td>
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
                  <td colSpan={range > 1 ? 10 : 9} className={s.empty}>
                    {d ? "No games played in this period yet." : "Loading…"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {rows.length > PER_PAGE && (
            <div className={s.pager}>
              <span className={s.muted}>
                {page * PER_PAGE + 1}–{Math.min(rows.length, (page + 1) * PER_PAGE)} of {rows.length}
              </span>
              <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>
                ‹ Prev
              </button>
              <button type="button" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>
                Next ›
              </button>
            </div>
          )}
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
                <div className={s.mini} style={{ marginTop: 0, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
                  <div>
                    <span className={s.cap}>Rounds</span>
                    <b>{fmt(g.started)}</b>
                  </div>
                  <div>
                    <span className={s.cap}>Finished</span>
                    <b>{g.started ? `${pct(g.finished, g.started)}%` : "–"}</b>
                  </div>
                  <div>
                    <span className={s.cap}>Avg time</span>
                    <b>{g.started ? dur(g.active) : "–"}</b>
                  </div>
                </div>
                <div>
                  <div className={s.cap} style={{ marginBottom: 10 }}>
                    From opening to finishing
                  </div>
                  {(
                    [
                      ["Opened the game", n0(g.opened), n0(g.opened)],
                      ["Started a round from it", n0(g.opened) - n0(g.left), n0(g.opened)],
                      ["Rounds finished", n0(g.finished), n0(g.started)],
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
                        <span style={{ width: `${pct(a, b)}%`, background: "var(--splash)" }} />
                      </div>
                    </div>
                  ))}
                </div>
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
                        <span style={{ width: `${pct(a, b)}%`, background: "var(--a-dn)" }} />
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
                        {fmt(x.started)} {n0(x.started) === 1 ? "round" : "rounds"} ({pct(x.started, devAll)}%) · quit {pct(x.quit, x.started)}%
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

type PersonRow = { who: string; last_at: number; first_at: number; visits: number; days: number; active: number; country: string; device: string; uid: string | null; rounds: number; name: string | null; account: boolean; fav?: string[]; source?: string };

const LANG_NAME: Record<string, string> = {
  en: "English", es: "Spanish", pt: "Portuguese", tr: "Turkish", fr: "French", de: "German",
  pl: "Polish", it: "Italian", nl: "Dutch", sv: "Swedish", ja: "Japanese", ko: "Korean",
};

const WINDOWS = [1, 3, 7, 30] as const;

/**
 * "Do they come back?" (23 Nov 2026, Shoaib: the weekly grid showed 0% for a week that had barely begun, and weeks were too coarse
 * for a young site). Share of players who came back on a later day within 1, 3, 7 and 30 days of their first visit. A window that
 * hasn't ended yet for anyone in a row shows "running", never 0%; one that has ended for some counts only those.
 */
function ComeBack({ d }: { d: InsightsData | null }) {
  const [by, setBy] = useState<"day" | "game">("day");
  const r = d?.returns;
  const rows = (by === "day" ? r?.byDay : r?.byGame) ?? [];
  const cellOf = (x: ReturnRow, n: (typeof WINDOWS)[number]) => {
    const e = n0(x[`e${n}`]);
    const b = n0(x[`b${n}`]);
    if (!e) return { t: "running", title: `The ${n}-day window hasn't ended yet for anyone here`, bg: "var(--surface-sunken)", fg: "var(--a-muted)", small: true };
    const p = pct(b, e);
    const a = Math.min(1, p / 40);
    return { t: `${p}%`, title: `${fmt(b)} of ${fmt(e)} came back within ${n} ${n === 1 ? "day" : "days"}${e < x.n ? ` (${fmt(x.n - e)} still running)` : ""}`, bg: `color-mix(in srgb, var(--a-acc) ${Math.round((0.12 + a * 0.6) * 100)}%, transparent)`, fg: p >= 34 ? "var(--a-accink)" : "var(--ink)", small: false };
  };
  const label = (k: string) =>
    by === "day" ? (k === d?.today ? "Today" : new Date(`${k}T12:00:00Z`).toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short" })) : gameName(k);
  const line = (x: ReturnRow, head: string, strong = false) => (
    <tr key={x.k}>
      <th scope="row" style={{ textAlign: "left", fontWeight: strong ? 800 : undefined }}>{head}</th>
      <td style={{ fontWeight: 400 }}>{fmt(x.n)}</td>
      {WINDOWS.map((n) => {
        const c = cellOf(x, n);
        return (
          <td key={n} title={c.title} style={{ background: c.bg, color: c.fg, fontSize: c.small ? 12 : undefined, fontWeight: c.small ? 600 : undefined }}>
            {c.t}
          </td>
        );
      })}
    </tr>
  );
  return (
    <section className={`${s.card} ${s.tableBox}`} style={{ flex: "3 1 560px", padding: 20 }} aria-label="Do they come back">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Do they come back?</h2>
        <div className={s.seg} role="group" aria-label="Group players by">
          <button type="button" aria-pressed={by === "day"} onClick={() => setBy("day")}>
            By first day
          </button>
          <button type="button" aria-pressed={by === "game"} onClick={() => setBy("game")}>
            By first game
          </button>
        </div>
      </div>
      <p className={s.muted}>
        Players who came back on another day within 1, 3, 7 and 30 days of their first visit.
        {by === "game" ? " Grouped by the first game they played (last 90 days, 5+ players)." : " Last 14 days."} A window still running shows as running, not 0%.
      </p>
      <table className={s.cohort}>
        <thead>
          <tr>
            <th scope="col" style={{ textAlign: "left" }}>{by === "day" ? "FIRST VISIT" : "FIRST GAME"}</th>
            <th scope="col">Players</th>
            {WINDOWS.map((n) => (
              <th key={n} scope="col">DAY {n}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {r?.total && n0(r.total.n) > 0 && line(r.total, "Everyone so far", true)}
          {rows.map((x) => line(x, label(x.k)))}
        </tbody>
      </table>
      {d && !rows.length && <p className={s.empty}>{by === "day" ? "No new players in the last 14 days yet." : "No game has 5 new players yet."}</p>}
      <p className={s.muted} style={{ fontSize: 12, marginTop: 10 }}>
        A person is their account; a browser that later signs in counts as that account. Visitors who said no to cookies can&apos;t be followed
        between visits and are left out, and an installed app keeps its own cookies apart from the browser.
      </p>
    </section>
  );
}

/** Rows with fewer visits than this are greyed: their shares swing too much to mean anything yet. */
const FEW = 30;
type Avg = { short: number; played: number; quit: number };
const share = (a: N | undefined, b: N | undefined) => (n0(b) ? (n0(a) / n0(b)) * 100 : 0);
/** The site's average over every row of a table (the 12 biggest languages or countries hold nearly every visit). */
function averages(rows: LeaveRow[]): Avg {
  const sum = (f: (r: LeaveRow) => N) => rows.reduce((a, r) => a + n0(f(r)), 0);
  return { short: share(sum((r) => r.short), sum((r) => r.visits)), played: share(sum((r) => r.played), sum((r) => r.visits)), quit: share(sum((r) => r.quit), sum((r) => r.started)) };
}
/** How many visits a row loses against the average: the extra quick exits plus the extra visits that never played. */
const costOf = (r: LeaveRow, a: Avg) => (n0(r.visits) < FEW ? -1 : (n0(r.visits) * (Math.max(0, share(r.short, r.visits) - a.short) + Math.max(0, a.played - share(r.played, r.visits)))) / 100);
/** Red when clearly worse than the average, green when clearly better (10 points either way). */
function tone(v: number, avg: number, higherIsBad: boolean) {
  const d = higherIsBad ? v - avg : avg - v;
  return d >= 10 ? s.bad : d <= -10 ? s.good : undefined;
}
const whyLine = (r: LeaveRow) =>
  [r.land ? pageName(r.land.x) : "", r.src ? (r.src.x === "direct" ? "direct visits and apps" : sourceName(r.src.x)) : ""].filter(Boolean).join(" · from ");
/** Clearly worse than the average on quick exits or on playing (the same 10 points as the red cells). */
const isLeak = (r: LeaveRow, a: Avg) => n0(r.visits) >= FEW && (share(r.short, r.visits) - a.short >= 10 || a.played - share(r.played, r.visits) >= 10);

/**
 * "Who leaves fast" (23 Nov 2026, Shoaib approved the recommendations): each share is coloured against the site's average, rows
 * with few visits are greyed, rows are sorted by how many visits they lose, every row names where those visits landed and came
 * from, the change from the period before shows on quick exits, and a country opens its own page.
 */
function LeaveTable({ title, rows, label, open }: { title: string; rows?: LeaveRow[]; label: (k: string) => string; open?: (k: string) => void }) {
  const avg = averages(rows ?? []);
  const sorted = [...(rows ?? [])].sort((a, b) => costOf(b, avg) - costOf(a, avg) || n0(b.visits) - n0(a.visits));
  return (
    <table className={`${s.cohort} ${s.leave}`} style={{ flex: "1 1 360px" }}>
      <thead>
        <tr>
          <th scope="col" style={{ textAlign: "left" }}>{title}</th>
          <th scope="col">Visits</th>
          <th scope="col">Under 1 min</th>
          <th scope="col">Played</th>
          <th scope="col">Quit</th>
        </tr>
      </thead>
      <tbody>
        {rows && rows.length > 0 && (
          <tr className={s.avgRow}>
            <th scope="row" style={{ textAlign: "left" }}>Site average</th>
            <td />
            <td>{Math.round(avg.short)}%</td>
            <td>{Math.round(avg.played)}%</td>
            <td>{Math.round(avg.quit)}%</td>
          </tr>
        )}
        {sorted.map((r) => {
          const few = n0(r.visits) < FEW;
          const sh = share(r.short, r.visits);
          const pl = share(r.played, r.visits);
          const qu = share(r.quit, r.started);
          const was = n0(r.prevVisits) >= FEW ? share(r.prevShort, r.prevVisits) : null;
          const move = was == null ? null : Math.round(sh - was);
          const why = whyLine(r);
          return (
            <tr key={r.k} className={few ? s.fewRow : open ? s.clickRow : undefined} onClick={open && !few ? () => open(r.k) : undefined} title={few ? "Fewer than 30 visits: too few to judge yet" : undefined}>
              <th scope="row" style={{ textAlign: "left" }}>
                {open && !few ? (
                  <button type="button" className={s.rowLink} onClick={() => open(r.k)}>
                    {label(r.k)}
                  </button>
                ) : (
                  label(r.k)
                )}
                {why && <small className={s.why}>mostly {why}</small>}
              </th>
              <td style={{ fontWeight: 400 }}>{fmt(r.visits)}</td>
              <td className={few ? undefined : tone(sh, avg.short, true)}>
                {Math.round(sh)}%
                {move != null && Math.abs(move) >= 3 && (
                  <small className={move > 0 ? s.exitUp : s.exitDown} title={`Was ${Math.round(was!)}% in the period before`}>
                    {move > 0 ? " ▲" : " ▼"}
                    {Math.abs(move)}
                  </small>
                )}
              </td>
              <td className={few ? undefined : tone(pl, avg.played, false)}>{Math.round(pl)}%</td>
              <td className={few || !n0(r.started) ? undefined : tone(qu, avg.quit, true)}>{n0(r.started) ? `${Math.round(qu)}%` : "–"}</td>
            </tr>
          );
        })}
        {rows && !rows.length && (
          <tr>
            <td colSpan={5} className={s.muted13}>No visits yet in this period.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

/** The two or three biggest leaks across languages and countries, in plain words, above the tables. */
function LeaveSummary({ byLang, byCountry, langName }: { byLang?: LeaveRow[]; byCountry?: LeaveRow[]; langName: (k: string) => string }) {
  if (!byLang || !byCountry) return null;
  const la = averages(byLang);
  const ca = averages(byCountry);
  const all = [
    ...byLang.map((r) => ({ r, a: la, name: `${langName(r.k)} pages` })),
    ...byCountry.map((r) => ({ r, a: ca, name: countryName(r.k) })),
  ]
    .map((x) => ({ ...x, cost: costOf(x.r, x.a) }))
    .filter((x) => isLeak(x.r, x.a))
    .sort((a, b) => b.cost - a.cost)
    .slice(0, 3);
  if (!all.length) return <p className={s.muted}>Nothing stands out: no language or country with 30+ visits is clearly worse than the average.</p>;
  return (
    <ul className={s.leaks}>
      {all.map(({ r, a, name, cost }) => {
        const sh = Math.round(share(r.short, r.visits));
        const pl = Math.round(share(r.played, r.visits));
        const why = whyLine(r);
        return (
          <li key={name}>
            <b>{name}</b>: {sh}% leave within a minute (average {Math.round(a.short)}%) and {pl}% play (average {Math.round(a.played)}%), about {Math.round(cost)} visits lost.
            {why && <span className={s.muted}> Mostly {why}.</span>}
          </li>
        );
      })}
    </ul>
  );
}

const PEOPLE_TABS = [
  ["returns", "Do they come back?"],
  ["visits", "Visits and shares"],
  ["friends", "Friends and invites"],
  ["where", "Countries and languages"],
  ["players", "Players"],
] as const;
type PeopleTab = (typeof PEOPLE_TABS)[number][0];

export function PeopleInsights({ range, openWho, country, setCountry, openCountries, openCountry }: { range: number; openWho?: string | null; country: string; setCountry: (cc: string) => void; openCountries: () => void; openCountry: (cc: string) => void }) {
  const { d, err } = useInsights(range);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(25);
  const [list, setList] = useState<PersonRow[] | null>(null);
  const [who, setWho] = useState<string | null>(openWho ?? null);
  const [onlyAccounts, setOnlyAccounts] = useState(false);
  // the page in tabs (1 Dec 2026, approved admin prototype); a country filter or a person to open lands on Players
  const [ptab, setPtab] = useState<PeopleTab>(openWho || country ? "players" : "returns");
  useEffect(() => {
    if (country) setPtab("players");
  }, [country]);
  useEffect(() => {
    if (ptab !== "players") return;
    let live = true;
    const t = setTimeout(() => {
      api<{ rows: PersonRow[] }>(`admin/people?${new URLSearchParams({ q, country, ...(onlyAccounts ? { accounts: "1" } : {}) })}`)
        .then((r) => live && setList(r.rows))
        .catch(() => live && setList([]));
    }, 250);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [q, country, onlyAccounts, ptab]);

  if (err) return <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>;
  const L = d?.lengths;
  const lenAll = n0(L?.a) + n0(L?.b) + n0(L?.c) + n0(L?.d) + n0(L?.e);
  const act = Object.fromEntries((d?.acts ?? []).map((x) => [x.kind, x.n]));
  const pn = d?.prevNewBack;
  const cmp = range > 1 && d && pn;
  const langs = (d?.byLang ?? []).filter((x) => n0(x.visits) > 0);
  const langAll = langs.reduce((t, x) => t + n0(x.visits), 0);
  const langTop = langs.reduce((m, x) => Math.max(m, n0(x.visits)), 0);
  const ctTop = (d?.countries ?? []).reduce((m, x) => Math.max(m, x.n), 0);
  return (
    <div className={s.page}>
      <section className={s.kpis} aria-label="Key numbers">
        <Kpi cap="New players" value={d ? fmt(d.newBack.fresh) : "–"} sub="first came in this period" delta={cmp ? change(d.newBack.fresh, pn.fresh) : null} was={cmp ? fmt(pn.fresh) : undefined} range1={range} />
        <Kpi cap="Returning players" value={d ? fmt(d.newBack.ret) : "–"} sub="played on 2 or more days" delta={cmp ? change(d.newBack.ret, pn.ret) : null} was={cmp ? fmt(pn.ret) : undefined} range1={range} />
        <Kpi cap="Typical visit" value={d ? dur(d.newBack.median) : "–"} sub="middle visitor, not the average" delta={cmp ? change(d.newBack.median, pn.median) : null} was={cmp ? dur(pn.median) : undefined} range1={range} />
        <Kpi
          cap="Accounts made"
          value={d ? fmt(d.accounts) : "–"}
          sub={d && n0(d.newBack.fresh) ? `${((d.accounts / n0(d.newBack.fresh)) * 100).toFixed(1)}% of new players` : undefined}
          delta={cmp ? change(d.accounts, d.prevAccounts) : null}
          was={cmp ? fmt(d.prevAccounts) : undefined}
          range1={range}
        />
      </section>

      <div role="tablist" aria-label="Players and returns" className={adm.tabLine}>
        {PEOPLE_TABS.map(([id, l]) => (
          <button key={id} type="button" role="tab" aria-selected={ptab === id} onClick={() => setPtab(id)}>
            {l}
          </button>
        ))}
      </div>

      {ptab === "returns" && (
        <div className={`${s.cols} ${s.even}`}>
          <ComeBack d={d} />
        </div>
      )}

      {ptab === "visits" && (
        <>
          <div className={`${s.cols} ${s.even}`}>
            <section className={s.card} style={{ flex: "2 1 400px" }} aria-label="How long a visit lasts">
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
          </div>
          <section className={`${s.card} ${s.tableBox}`} style={{ padding: 20 }} aria-label="Who leaves fast">
            <h2>Who leaves fast</h2>
            <LeaveSummary byLang={d?.byLang} byCountry={d?.byCountry} langName={(k) => LANG_NAME[k] ?? k} />
            <p className={s.muted} style={{ fontSize: 13 }}>
              Red = clearly worse than the site average, green = clearly better. Worst first. One language far worse than the others points at its
              translation; one country with a fine language points at where those visitors land or come from. Rows under 30 visits are greyed.
              Counted per visit; ▲▼ is the change in quick exits from the period before.
            </p>
            <div className={`${s.cols} ${s.even}`}>
              <LeaveTable title="Page language" rows={d?.byLang} label={(k) => LANG_NAME[k] ?? k} />
              <LeaveTable title="Country" rows={d?.byCountry} label={(k) => countryName(k)} open={openCountry} />
            </div>
          </section>
        </>
      )}

      {ptab === "friends" && (
        <>
          <div className={`${s.cols} ${s.even}`}>
            <section className={s.card} style={{ flex: "1 1 280px" }} aria-label="Playing with friends">
              <h2>Playing with friends</h2>
              <div className={s.row}>
                <span>Invites sent</span>
                <strong>{fmt(act.invite)}</strong>
              </div>
              <div className={s.row}>
                {/* every time someone took a seat at a table they didn't make (coming back after a reload counts again); how many
                    invites a friend really sat down at is in "Invites: where friends get lost" */}
                <span>Seats taken at others&apos; tables</span>
                <strong>{fmt(act.join)}</strong>
              </div>
              <div className={s.row}>
                <span>Rematches</span>
                <strong>{fmt(act.rematch)}</strong>
              </div>
              <div className={s.row}>
                <span>Play / quick match presses</span>
                <strong>{fmt(act.quick)}</strong>
              </div>
            </section>
          </div>
          <InviteHealth range={range} />
          <section className={s.card} aria-label="Who played with who">
            <h2>Who played with who</h2>
            <GroupsView range={range} open={setWho} />
          </section>
        </>
      )}

      {ptab === "where" && (
        <div className={`${s.cols} ${s.even}`}>
          <section className={s.card} style={{ flex: "1 1 360px" }} aria-label="Countries">
            <div className={s.top}>
              <h2>Countries</h2>
              <button type="button" className={s.link} onClick={openCountries}>
                All countries
              </button>
            </div>
            {(d?.countries ?? []).slice(0, 12).map((c) => (
              <div key={c.country} className={s.shareRow}>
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
                <div className={s.bar}>
                  <span style={{ width: `${ctTop ? (c.n / ctTop) * 100 : 0}%` }} />
                </div>
                <span className={s.ink2} style={{ textAlign: "right" }}>
                  {fmt(c.n)}
                </span>
              </div>
            ))}
            {(d?.countries.length ?? 0) >= 12 && (
              <button type="button" className={s.link} style={{ marginTop: 10 }} onClick={openCountries}>
                Every country →
              </button>
            )}
            {d && !d.countries.length && <p className={s.muted13}>No players yet in this period.</p>}
            <p className={s.muted} style={{ fontSize: 13 }}>
              People, by where their visits came from.
            </p>
          </section>
          <section className={s.card} style={{ flex: "1 1 360px" }} aria-label="Site languages">
            <h2>Site languages</h2>
            {langs.map((x) => (
              <div key={x.k} className={s.shareRow}>
                <span>{LANG_NAME[x.k] ?? x.k}</span>
                <div className={s.bar}>
                  <span style={{ width: `${langTop ? (n0(x.visits) / langTop) * 100 : 0}%` }} />
                </div>
                <span className={s.ink2} style={{ textAlign: "right" }} title={`${fmt(x.visits)} visits`}>
                  {pct(x.visits, langAll)}%
                </span>
              </div>
            ))}
            {d && !langs.length && <p className={s.muted13}>No visits yet in this period.</p>}
            <p className={s.muted} style={{ fontSize: 13 }}>
              Share of visits by the language of the page they opened. How fast each language&apos;s visitors leave is under Visits and shares.
            </p>
          </section>
        </div>
      )}

      {ptab === "players" && (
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
            <div className={s.top} style={{ gap: 8 }}>
              <input className={s.search} style={{ width: 240, maxWidth: "100%" }} type="search" value={q} onChange={(e) => (setQ(e.target.value), setShown(25))} placeholder="Find an account by name" aria-label="Find an account" />
              <div className={s.segPair} role="group" aria-label="Show">
                <button type="button" aria-pressed={!onlyAccounts} onClick={() => (setOnlyAccounts(false), setShown(25))}>
                  Everyone
                </button>
                <button type="button" aria-pressed={onlyAccounts} onClick={() => (setOnlyAccounts(true), setShown(25))}>
                  Accounts
                </button>
              </div>
            </div>
          </div>
          <p className={s.muted} style={{ marginBottom: 12 }}>
            Most recent first. Accounts show their name; everyone else is an anonymous browser with a short code. Groups of people who play
            together are under Friends and invites.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className={s.people}>
              <thead>
                <tr>
                  <th scope="col">Player</th>
                  <th scope="col">Last seen</th>
                  <th scope="col">Days</th>
                  <th scope="col">Visits</th>
                  <th scope="col">Games</th>
                  <th scope="col">Time</th>
                  <th scope="col">Where</th>
                  <th scope="col">Favourite games</th>
                  <th scope="col">Found us via</th>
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
                    <td className={s.ink2}>{p.fav?.length ? p.fav.map(gameName).join(", ") : "–"}</td>
                    <td className={s.ink2} title={p.source ? classify(p.source).detail || undefined : undefined}>
                      {p.source !== undefined ? classify(p.source).name : "–"}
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
      )}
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
  acts: Act[];
  /** Other people's acts at the same online tables. */
  others?: Other[];
};

export function PersonDrawer({ who: first, onClose }: { who: string; onClose: () => void }) {
  // a name under "Played with" opens that person's log in the same drawer
  const [who, setWho] = useState(first);
  const [p, setP] = useState<PersonData | null>(null);
  const [err, setErr] = useState(false);
  const box = useRef<HTMLElement>(null);
  useEffect(() => setWho(first), [first]);
  useEffect(() => {
    setP(null);
    setErr(false);
    box.current?.scrollTo?.({ top: 0 });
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
      <aside ref={box} className={s.drawer} onClick={(e) => e.stopPropagation()} aria-label="Player activity">
        <DrawerBack onClose={onClose} title={p ? title : undefined} />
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
            <PlayerLog me={title} visits={p.visits} rounds={p.rounds} acts={p.acts} others={p.others ?? []} open={setWho} />
            {!p.visits.length && <p className={s.muted}>No visits recorded for this player since tracking started.</p>}
          </>
        )}
      </aside>
    </div>
  );
}
