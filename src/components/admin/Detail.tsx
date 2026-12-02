"use client";

/**
 * Admin detail pages, built to the approved boards 13–16 of "GameLake admin redesign" (17 Nov 2026):
 * one game (Games › a game), every country (Players and returns › Countries) and one country.
 * Data from server/insights.ts (`insights/game`, `insights/countries`, `insights/country`), real people only.
 */
import { periodName } from "./CustomPeriod";
import { locales } from "@/lib/i18n";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/account";
import { categoryNames, games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { isTableGame } from "@/games/shared/tableProtocol";
import { assess, type SiteError } from "./Health";
import { useReport, type CsvRow } from "./Report";
import { useCan } from "./exportAccess";
import { CHANNELS, CHANNEL_COLOR, classify, pageName, type Channel } from "./sources";
import { Flag, Kpi, ago, change, countryName, dur, fmt, gameName, gameOf, knownCountry, n0, pct, sourceName, type N } from "./Insights";
import s from "./insights.module.css";

type Period = {
  range: number;
  setRange: (n: number) => void;
  options?: number[];
};
const PERIODS = [7, 30, 90];

/* ---------------- shared bits ---------------- */

/** Breadcrumb, title block and the period switch (the detail pages replace the section header). */
function DetailHead({
  crumbs,
  art,
  title,
  sub,
  period,
  actions,
}: {
  crumbs: [string, (() => void) | null][];
  art: ReactNode;
  title: string;
  sub: ReactNode;
  period: Period;
  actions?: ReactNode;
}) {
  return (
    <>
      <nav className={s.crumb} aria-label="Breadcrumb">
        {crumbs.map(([label, go], i) => (
          <span key={label}>
            {i > 0 && <span aria-hidden="true">›</span>}
            {go ? (
              <button type="button" onClick={go}>
                {label}
              </button>
            ) : (
              <b aria-current="page">{label}</b>
            )}
          </span>
        ))}
      </nav>
      <header className={s.detailHead}>
        <div className={s.detailTitle}>
          {art}
          <div>
            <h1>{title}</h1>
            <p>{sub}</p>
          </div>
        </div>
        <div className={s.detailTools}>
          <div className={s.seg} role="group" aria-label="Period">
            {(period.options ?? PERIODS).map((o) => (
              <button key={o} type="button" aria-pressed={period.range === o} onClick={() => period.setRange(o)}>
                {o === 1 ? "Today" : `${o} days`}
              </button>
            ))}
            {/* a custom period picked on the list page carries over (it's set and changed there) */}
            {!(period.options ?? PERIODS).includes(period.range) && (
              <button type="button" aria-pressed>
                {periodName(period.range)}
              </button>
            )}
          </div>
          {actions}
        </div>
      </header>
    </>
  );
}

/** A label, a value and a bar of `share` (0–100). */
function Share({ label, value, share, color = "var(--ripple)", lead }: { label: ReactNode; value: string; share: number; color?: string; lead?: ReactNode }) {
  return (
    <div className={s.barRow}>
      <div>
        <span className={s.country}>
          {lead}
          {label}
        </span>
        <span className={s.muted}>{value}</span>
      </div>
      <div className={s.bar}>
        <span
          style={{
            width: `${Math.max(0, Math.min(100, share))}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}
const Row = ({ l, r, hot }: { l: ReactNode; r: ReactNode; hot?: boolean }) => (
  <div className={s.row}>
    <span className={s.rowL}>{l}</span>
    <span className={hot ? `${s.hot} ${s.rowR}` : `${s.muted} ${s.rowR}`}>{r}</span>
  </div>
);

/** Bars per day over the period (0 for days with nothing), with a hover tip. */
function DayBars({
  days,
  today,
  range,
  a,
  b,
  tip,
}: {
  days: { d: string; a: number; b?: number }[];
  today: string;
  range: number;
  a: string;
  b?: string;
  tip: (x: { d: string; a: number; b?: number }) => string;
}) {
  const by = new Map(days.map((x) => [x.d, x]));
  const end = Date.parse(`${today}T00:00:00Z`);
  const all = Array.from({ length: range }, (_, i) => {
    const d = new Date(end - (range - 1 - i) * 864e5).toISOString().slice(0, 10);
    return by.get(d) ?? { d, a: 0, b: 0 };
  });
  const max = Math.max(1, ...all.map((x) => Math.max(x.a, x.b ?? 0)));
  return (
    <>
      <div className={s.chart} style={{ gridTemplateColumns: `repeat(${all.length}, minmax(0, 1fr))` }}>
        {all.map((x) => (
          <div key={x.d} className={s.day} tabIndex={0}>
            <span style={{ height: `${(x.a / max) * 100}%`, background: a }} />
            {b && (
              <span
                style={{
                  height: `${((x.b ?? 0) / max) * 100}%`,
                  background: b,
                }}
              />
            )}
            <span className={s.tip}>{tip(x)}</span>
          </div>
        ))}
      </div>
      <div className={s.days} style={{ gridTemplateColumns: `repeat(${all.length}, minmax(0, 1fr))` }}>
        {all.map((x, i) => (
          <span key={x.d}>
            {all.length <= 14 || i % 7 === all.length % 7
              ? new Date(`${x.d}T12:00:00Z`).toLocaleDateString("en", all.length <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" })
              : ""}
          </span>
        ))}
      </div>
    </>
  );
}

/** Rounds by hour (UTC from the server), shifted to a time zone (hours from UTC). */
function Hours({ hours, shift, where }: { hours: { h: number; n: number }[]; shift: number | null; where: string }) {
  const by = new Array(24).fill(0) as number[];
  for (const x of hours) by[((((x.h + (shift ?? 0)) % 24) + 24) % 24) | 0] += n0(x.n);
  const max = Math.max(1, ...by);
  const top = by.indexOf(Math.max(...by));
  const h12 = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
  return (
    <>
      <p className={s.muted13} style={{ margin: "0 0 14px" }}>
        Rounds by hour, {where}
      </p>
      <div className={s.heat}>
        {by.map((v, h) => (
          <span
            key={h}
            title={`${h12(h)}: ${v} rounds`}
            style={{
              background: `color-mix(in srgb, var(--a-acc) ${Math.round((0.08 + (0.92 * v) / max) * 100)}%, transparent)`,
            }}
          />
        ))}
      </div>
      <div className={s.heatAxis}>
        <span>12 am</span>
        <span>6 am</span>
        <span>12 pm</span>
        <span>6 pm</span>
        <span>11 pm</span>
      </div>
      {by.some(Boolean) && (
        <p className={s.muted13} style={{ marginTop: 14 }}>
          Busiest around {h12(top)}–{h12((top + 2) % 24)}.
        </p>
      )}
    </>
  );
}

let langNames: Intl.DisplayNames | null = null;
const langName = (code: string) => {
  try {
    langNames ??= new Intl.DisplayNames(["en"], { type: "language" });
    return langNames.of(code) ?? code;
  } catch {
    return code;
  }
};
const deviceName = (d: string) => (d === "desktop" ? "Computer" : d ? d[0].toUpperCase() + d.slice(1) : "Unknown");
const modeName = (m: string) => (!m ? "Standard" : m === "race" ? "Challenge" : m[0].toUpperCase() + m.slice(1));
const SITE_LOCALES = new Set<string>(locales);
/** A country's main language, for "no GameLake page in … yet" (only where it isn't one of the site's 10). */
const MAIN_LANG: Record<string, string> = {
  PK: "ur",
  IN: "hi",
  BD: "bn",
  ID: "id",
  MY: "ms",
  JP: "ja",
  KR: "ko",
  CN: "zh",
  TW: "zh",
  HK: "zh",
  VN: "vi",
  TH: "th",
  RU: "ru",
  UA: "uk",
  RO: "ro",
  GR: "el",
  CZ: "cs",
  HU: "hu",
  FI: "fi",
  DK: "da",
  NO: "nb",
  SA: "ar",
  AE: "ar",
  EG: "ar",
  MA: "ar",
  DZ: "ar",
  IQ: "ar",
  IR: "fa",
  AF: "fa",
  PH: "fil",
  BG: "bg",
  RS: "sr",
  HR: "hr",
  SK: "sk",
};
/** Hours from UTC for the bigger player countries (winter time); others show UTC. */
const UTC_OFFSET: Record<string, number> = {
  PK: 5,
  IN: 5.5,
  BD: 6,
  GB: 0,
  IE: 0,
  PT: 0,
  TR: 3,
  NL: 1,
  DE: 1,
  PL: 1,
  IT: 1,
  FR: 1,
  ES: 1,
  SE: 1,
  BE: 1,
  AT: 1,
  CH: 1,
  NO: 1,
  DK: 1,
  US: -5,
  CA: -5,
  BR: -3,
  MX: -6,
  AR: -3,
  ZA: 2,
  NG: 1,
  EG: 2,
  KE: 3,
  SA: 3,
  AE: 4,
  IR: 3.5,
  RU: 3,
  UA: 2,
  RO: 2,
  GR: 2,
  FI: 2,
  ID: 7,
  TH: 7,
  VN: 7,
  MY: 8,
  PH: 8,
  SG: 8,
  CN: 8,
  HK: 8,
  TW: 8,
  JP: 9,
  KR: 9,
  AU: 10,
  NZ: 13,
};
const PKT = 5; // Shoaib's time, for the game page

/* ---------------- one game ---------------- */

type GameData = {
  game: string;
  range: number;
  since: string;
  kpi: {
    players: N;
    rounds: N;
    finished: N;
    opened: N;
    again: N;
    left: N;
    q1: N;
    q5: N;
    qlong: N;
    qmenu?: N;
    qt2?: N;
    qt10?: N;
    qt11?: N;
    qtap?: N;
    back: N;
    countries: N;
  };
  prev: number;
  perDay: { d: string; opened: number; started: number }[];
  modes: { mode: string; started: N; finished: N }[];
  wins: { mode: string; n: number; won: number }[];
  hours: { h: number; n: number }[];
  countries: { country: string; n: number }[];
  devices: { device: string; started: N; quit: N }[];
  locales: { locale: string; n: number }[];
  sources: { source: string; n: number }[];
  acts: { kind: string; n: number }[];
  errors: SiteError[];
  top: { name: string; wins: N; best: N; n: number }[];
  rank: number;
  median: number;
};
type SponsorDeal = { sponsor: string; from?: string; to?: string };

export function GameDetail({
  id,
  period,
  back,
  openCountry,
  openCountries,
  health,
  sponsors,
}: {
  id: string;
  period: Period;
  back: () => void;
  openCountry: (cc: string) => void;
  openCountries: () => void;
  health: () => void;
  sponsors: (() => void) | null;
}) {
  const [d, setD] = useState<GameData | null>(null);
  const [err, setErr] = useState(false);
  const [deal, setDeal] = useState<{ name: string; to?: string } | null | undefined>(undefined);
  const [off, setOff] = useState<boolean | null>(null);
  const seesHealth = useCan("health");
  useEffect(() => {
    if (!seesHealth) return;
    api<{ off: string[] }>("admin/health")
      .then((h) => setOff(h.off.includes(id)))
      .catch(() => setOff(null));
  }, [id, seesHealth]);
  useEffect(() => {
    let live = true;
    setD(null);
    api<GameData>(`admin/insights/game?id=${id}&range=${period.range}`)
      .then((r) => live && (setD(r), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [id, period.range]);
  useEffect(() => {
    if (!sponsors) return;
    api<{
      sponsors: Record<string, { name: string }>;
      games: Record<string, SponsorDeal>;
    }>("admin/sponsors")
      .then((v) => {
        const g = v.games[id];
        setDeal(g ? { name: v.sponsors[g.sponsor]?.name ?? "", to: g.to } : null);
      })
      .catch(() => setDeal(undefined));
  }, [id, sponsors]);

  const g = gameOf(id);
  const cover = g ? coverUrl(g.art) : null;
  const k = d?.kpi;
  const acts = Object.fromEntries((d?.acts ?? []).map((a) => [a.kind, a.n]));
  const devAll = (d?.devices ?? []).reduce((a, x) => a + n0(x.started), 0);
  const locAll = (d?.locales ?? []).reduce((a, x) => a + x.n, 0);
  const srcTotals = new Map<string, number>();
  for (const x of d?.sources ?? []) srcTotals.set(sourceName(x.source), (srcTotals.get(sourceName(x.source)) ?? 0) + x.n);
  const srcAll = [...srcTotals.values()].reduce((a, b) => a + b, 0);
  const winBy = new Map((d?.wins ?? []).map((w) => [w.mode, w]));
  const hardest = (d?.modes ?? []).map((m) => ({ m, w: winBy.get(m.mode) })).find((x) => x.w && x.w.n >= 10 && x.w.won / x.w.n < 0.2);
  const players = n0(k?.players);
  const rep = useReport({
    title: `${gameName(id)} on GameLake`,
    range: period.range,
    file: id,
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "days", label: "Rounds per day" },
      { id: "funnel", label: "From opening to finishing" },
      {
        id: "quit",
        label: "Where people quit",
        on: false,
        hint: "for you, not usually for sponsors",
      },
      { id: "modes", label: "Modes" },
      { id: "hours", label: "When people play" },
      { id: "countries", label: "Countries" },
      { id: "devices", label: "Devices and languages" },
      { id: "sources", label: "How they found it and playing together" },
      { id: "top", label: "Top players", on: false, hint: "shows usernames" },
      { id: "errors", label: "Errors", on: false, hint: "internal" },
      { id: "sponsor", label: "Sponsor", on: false, hint: "internal" },
    ],
    csv: () => {
      const r: CsvRow[] = [];
      if (!d) return r;
      r.push(
        ["Key numbers", "Players", players],
        ["Key numbers", "Players, previous period", d.prev],
        ["Key numbers", "Rounds played", n0(k?.rounds)],
        ["Key numbers", "Finished %", pct(k?.finished, k?.rounds)],
        ["Key numbers", "Time a round (s)", d.median],
        ["Key numbers", "Came back %", pct(k?.back, players)],
      );
      for (const x of d.perDay) r.push(["Rounds per day", `${x.d} opened`, n0(x.opened)], ["Rounds per day", `${x.d} played`, n0(x.started)]);
      r.push(
        ["From opening to finishing", "Opened", n0(k?.opened)],
        ["From opening to finishing", "Started", n0(k?.rounds)],
        ["From opening to finishing", "Finished", n0(k?.finished)],
        ["From opening to finishing", "Played again", n0(k?.again)],
      );
      r.push(
        ["Where people quit", "Left before playing %", pct(k?.left, k?.opened)],
        ["Where people quit", "First minute %", pct(k?.q1, k?.rounds)],
        ["Where people quit", "1–5 minutes %", pct(k?.q5, k?.rounds)],
        ["Where people quit", "5+ minutes %", pct(k?.qlong, k?.rounds)],
      );
      if (k?.qtap)
        r.push(
          ["How far quitters got", "Still on the start card %", pct(k.qmenu, k.qtap)],
          ["How far quitters got", "1–2 taps %", pct(k.qt2, k.qtap)],
          ["How far quitters got", "3–10 taps %", pct(k.qt10, k.qtap)],
          ["How far quitters got", "11+ taps %", pct(k.qt11, k.qtap)],
        );
      for (const m of d.modes)
        r.push(["Modes", `${modeName(m.mode)} rounds`, n0(m.started)], ["Modes", `${modeName(m.mode)} finished %`, pct(m.finished, m.started)]);
      for (const x of d.hours) r.push(["When people play", `${String((x.h + PKT) % 24).padStart(2, "0")}:00 Pakistan time`, x.n]);
      for (const c of d.countries) r.push(["Countries", countryName(c.country), `${pct(c.n, players)}%`]);
      for (const x of d.devices) r.push(["Devices and languages", deviceName(x.device), `${pct(x.started, devAll)}%`]);
      for (const x of d.locales) r.push(["Devices and languages", langName(x.locale), `${pct(x.n, locAll)}%`]);
      for (const [n, v] of srcTotals) r.push(["How they found it and playing together", n, `${pct(v, srcAll)}%`]);
      for (const kk of ["invite", "join", "rematch", "share"]) r.push(["How they found it and playing together", kk, n0(acts[kk])]);
      d.top.forEach((p, i) => r.push(["Top players", `${i + 1}. ${p.name}`, n0(p.wins) ? `${n0(p.wins)} wins` : `best ${n0(p.best)}`]));
      for (const e of d.errors) r.push(["Errors", e.msg, n0(e.n)]);
      return r;
    },
  });

  return (
    <div className={s.page}>
      {rep.head}
      {rep.sheet}
      <DetailHead
        crumbs={[
          ["Games", back],
          [gameName(id), null],
        ]}
        art={cover ? <img className={s.detailArt} src={cover} alt="" width={64} height={64} /> : <i className={s.detailArt} />}
        title={gameName(id)}
        sub={
          <>
            {[g && categoryNames[g.category]?.en, isTableGame(id) ? "online too" : null].filter(Boolean).join(" · ")}
            {off != null && (off ? <span className={s.off}> · ● Switched off</span> : <span className={s.live}> · ● Live</span>)}
          </>
        }
        period={period}
        actions={
          <>
            {rep.button}
            <a className={s.outline} href={`/games/${g?.slug.en ?? ""}/`} target="_blank" rel="noopener">
              Open game page
            </a>
            {seesHealth && (
              <button type="button" className={`${s.outline} ${s.warnOutline}`} onClick={health}>
                {off ? "Switched off: open Health" : "Switch off for repairs"}
              </button>
            )}
          </>
        }
      />
      {err && <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>}
      <section className={`${s.kpis} ${rep.sec("kpi")}`} aria-label="Key numbers">
        <Kpi cap="Players" value={d ? fmt(players) : "–"} delta={d ? change(players, d.prev) : null} range1={period.range} sub="played at least one round" />
        <Kpi cap="Rounds played" value={d ? fmt(k?.rounds) : "–"} sub={players ? `${(n0(k?.rounds) / players).toFixed(1)} a player` : undefined} />
        <Kpi cap="Finished" value={d ? `${pct(k?.finished, k?.rounds)}%` : "–"} sub="of rounds started" />
        <Kpi cap="Typical round" value={d ? dur(d.median) : "–"} sub="the middle round (the Games list shows the average)" />
        <Kpi cap="Came back" value={d ? `${pct(k?.back, players)}%` : "–"} sub="played it on 2+ days" />
      </section>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("days")}`} style={{ flex: "3 1 560px" }} aria-label="Rounds per day">
          <div className={s.top}>
            <h2>Rounds per day</h2>
            <div className={s.legend}>
              <span>
                <i style={{ background: "var(--a-vis)" }} />
                Opened
              </span>
              <span>
                <i style={{ background: "var(--ripple)" }} />
                Played
              </span>
            </div>
          </div>
          {d && d.perDay.length ? (
            <DayBars
              days={d.perDay.map((x) => ({
                d: x.d,
                a: n0(x.opened),
                b: n0(x.started),
              }))}
              today={new Date().toISOString().slice(0, 10)}
              range={period.range}
              a="var(--a-vis)"
              b="var(--ripple)"
              tip={(x) => `${x.d.slice(5)}: ${x.a} opened · ${x.b ?? 0} played`}
            />
          ) : (
            <p className={s.empty}>{d ? "Nobody played it in this period." : "Loading…"}</p>
          )}
        </section>
        <section className={`${s.card} ${rep.sec("funnel")}`} style={{ flex: "2 1 340px" }} aria-label="From opening to finishing">
          <h2 style={{ marginBottom: 14 }}>From opening to finishing</h2>
          <Share label="Opened the game" value="100%" share={100} color="var(--a-faint)" />
          {/* started = opens that led to a round; finished and again are out of every round started (replays included), as in the numbers above */}
          <Share label="Started a round" value={`${pct(n0(k?.opened) - n0(k?.left), k?.opened)}%`} share={pct(n0(k?.opened) - n0(k?.left), k?.opened)} />
          <Share label="Rounds finished" value={`${pct(k?.finished, k?.rounds)}%`} share={pct(k?.finished, k?.rounds)} />
          <Share label="Rounds followed by another straight away" value={`${pct(k?.again, k?.rounds)}%`} share={pct(k?.again, k?.rounds)} color="var(--splash)" />
          {!!n0(k?.left) && <p className={s.muted13}>{pct(k?.left, k?.opened)}% open the page and leave before playing.</p>}
        </section>
      </div>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("quit")}`} style={{ flex: "1 1 300px" }} aria-label="Where people quit">
          <h2 style={{ marginBottom: 14 }}>Where people quit</h2>
          <Share label="Left before playing" value={`${pct(k?.left, k?.opened)}%`} share={pct(k?.left, k?.opened)} color="var(--a-dn)" />
          <Share label="In the first minute" value={`${pct(k?.q1, k?.rounds)}%`} share={pct(k?.q1, k?.rounds)} color="var(--a-dn)" />
          <Share label="After 1–5 minutes" value={`${pct(k?.q5, k?.rounds)}%`} share={pct(k?.q5, k?.rounds)} color="var(--a-dn)" />
          <Share label="After 5+ minutes" value={`${pct(k?.qlong, k?.rounds)}%`} share={pct(k?.qlong, k?.rounds)} color="var(--a-dn)" />
          {k?.qtap ? (
            <>
              <h3 style={{ margin: "18px 0 10px", fontSize: 14 }}>How far quitters got ({n0(k.qtap)} rounds)</h3>
              <Share label="Still on the start card" value={`${pct(k.qmenu, k.qtap)}%`} share={pct(k.qmenu, k.qtap)} color="var(--a-warn)" />
              <Share label="After 1–2 taps" value={`${pct(k.qt2, k.qtap)}%`} share={pct(k.qt2, k.qtap)} color="var(--a-warn)" />
              <Share label="After 3–10 taps" value={`${pct(k.qt10, k.qtap)}%`} share={pct(k.qt10, k.qtap)} color="var(--a-warn)" />
              <Share label="After 11+ taps" value={`${pct(k.qt11, k.qtap)}%`} share={pct(k.qt11, k.qtap)} color="var(--a-warn)" />
            </>
          ) : null}
        </section>
        <section className={`${s.card} ${s.tableBox} ${rep.sec("modes")}`} style={{ flex: "1 1 340px" }} aria-label="Modes">
          <h2 style={{ padding: "20px 20px 4px" }}>Modes</h2>
          <table className={`${s.table} ${s.plain}`}>
            <thead>
              <tr>
                <th scope="col">Mode</th>
                <th scope="col">Rounds</th>
                <th scope="col">Finished</th>
                <th scope="col">Won</th>
              </tr>
            </thead>
            <tbody>
              {(d?.modes ?? []).map((m) => {
                const w = winBy.get(m.mode);
                const won = w && w.n ? Math.round((w.won / w.n) * 100) : null;
                return (
                  <tr key={m.mode}>
                    <td>{modeName(m.mode)}</td>
                    <td>{fmt(m.started)}</td>
                    <td className={s.muted}>{m.started ? `${pct(m.finished, m.started)}%` : "–"}</td>
                    <td className={won != null && won < 20 ? s.hot : s.muted}>{won == null ? "–" : `${won}%`}</td>
                  </tr>
                );
              })}
              {d && !d.modes.length && (
                <tr>
                  <td colSpan={4} className={s.empty}>
                    No rounds yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {hardest && (
            <p className={s.muted13} style={{ padding: "0 20px 18px" }}>
              {modeName(hardest.m.mode)} wins {Math.round((hardest.w!.won / hardest.w!.n) * 100)}% of the time: maybe too hard.
            </p>
          )}
        </section>
        <section className={`${s.card} ${rep.sec("hours")}`} style={{ flex: "1 1 320px" }} aria-label="When people play">
          <h2>When people play</h2>
          <Hours hours={d?.hours ?? []} shift={PKT} where="Pakistan time" />
        </section>
      </div>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("countries")}`} style={{ flex: "1 1 280px" }} aria-label="Countries">
          <h2 style={{ marginBottom: 10 }}>Countries</h2>
          {(d?.countries ?? []).map((c) => (
            <Share
              key={c.country}
              lead={<Flag cc={c.country} />}
              label={
                knownCountry(c.country) ? (
                  <button type="button" className={s.textLink} onClick={() => openCountry(c.country)}>
                    {countryName(c.country)}
                  </button>
                ) : (
                  countryName(c.country)
                )
              }
              value={`${pct(c.n, players)}%`}
              share={pct(c.n, players)}
            />
          ))}
          {d && !d.countries.length && <p className={s.muted13}>No players yet.</p>}
          {n0(k?.countries) > 0 && (
            <button type="button" className={s.link} onClick={openCountries}>
              All countries
            </button>
          )}
        </section>
        <section className={`${s.card} ${rep.sec("devices")}`} style={{ flex: "1 1 280px" }} aria-label="Devices and languages">
          <h2>Devices</h2>
          {(d?.devices ?? []).map((x) => (
            <Row key={x.device} l={deviceName(x.device)} r={`${pct(x.started, devAll)}% · quit ${pct(x.quit, x.started)}%`} />
          ))}
          <h2 style={{ marginTop: 18 }}>Languages</h2>
          {(d?.locales ?? []).slice(0, 3).map((x) => (
            <Row key={x.locale} l={langName(x.locale)} r={`${pct(x.n, locAll)}%`} />
          ))}
          {(d?.locales.length ?? 0) > 3 && (
            <Row
              l={`Other ${d!.locales.length - 3}`}
              r={`${pct(
                d!.locales.slice(3).reduce((a, x) => a + x.n, 0),
                locAll,
              )}%`}
            />
          )}
        </section>
        <section className={`${s.card} ${rep.sec("sources")}`} style={{ flex: "1 1 280px" }} aria-label="How they found it">
          <h2>How they found it</h2>
          {[...srcTotals.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([name, n]) => (
              <Row key={name} l={name} r={`${pct(n, srcAll)}%`} />
            ))}
          <h2 style={{ marginTop: 18 }}>Together</h2>
          <Row l="Invites sent" r={fmt(acts.invite)} />
          <Row l="Seats taken at others' tables" r={fmt(acts.join)} />
          <Row l="Rematches" r={fmt(acts.rematch)} />
          <Row l="Shared results" r={fmt(acts.share)} />
        </section>
      </div>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("top")}`} style={{ flex: "1 1 300px" }} aria-label="Top players">
          <h2>Top players</h2>
          {(d?.top ?? []).map((p, i) => (
            <Row key={p.name} l={`${i + 1} · ${p.name}`} r={n0(p.wins) ? `${fmt(p.wins)} wins` : `best ${fmt(p.best)}`} />
          ))}
          {d && !d.top.length && <p className={s.muted13}>No account holders on its boards in this period.</p>}
        </section>
        <section className={`${s.card} ${rep.sec("errors")}`} style={{ flex: "1 1 300px" }} aria-label="Errors">
          <div className={s.top}>
            <h2>Errors</h2>
            {!!d?.errors.length && <span className={s.openPill}>{d.errors.length} open</span>}
          </div>
          {(d?.errors ?? []).map((e) => {
            const v = assess(e);
            return (
              <Row
                key={e.sig}
                l={
                  <span className={s.country}>
                    <span className={`${s.sevPill} ${s[`sev_${v.sev}`]}`}>
                      {v.sev.toUpperCase()} · {v.act === "check" ? "CHECK" : "IGNORE"}
                    </span>
                    <span className={s.clip}>{e.msg}</span>
                  </span>
                }
                r={`${fmt(e.n)}×`}
                hot={v.act === "check"}
              />
            );
          })}
          {d && !d.errors.length && <Row l="No open errors" r="0" />}
          <button type="button" className={s.link} style={{ marginTop: 10 }} onClick={health}>
            See in Health
          </button>
        </section>
        {sponsors && (
          <section className={`${s.card} ${rep.sec("sponsor")}`} style={{ flex: "1 1 300px" }} aria-label="Sponsor">
            <h2>Sponsor</h2>
            {deal ? (
              <p className={s.muted}>
                {deal.name}
                {deal.to ? ` until ${new Date(`${deal.to}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short" })}` : ""}.
              </p>
            ) : (
              <p className={s.muted}>
                No sponsor.
                {d && d.rank > 0 && d.rank <= 10 ? ` With ${fmt(players)} players it is the ${ordinal(d.rank)} most played game: worth offering.` : ""}
              </p>
            )}
            <button type="button" className={deal ? s.outline : s.primary} style={{ marginTop: 14 }} onClick={sponsors}>
              {deal ? "Open in Sponsors" : "Add a sponsor"}
            </button>
          </section>
        )}
      </div>
      {rep.foot}
    </div>
  );
}
const ordinal = (n: number) =>
  `${n}${n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"}`;

/* ---------------- every source ---------------- */

type SourceRow = { source: string; visitors: number; visits: number; back: number; active: number; players: number; rounds: number; prev: number; landings: { path: string; n: number }[] };
type SourceGroup = {
  key: string;
  channel: Channel;
  name: string;
  visitors: number;
  visits: number;
  players: number;
  rounds: number;
  back: number;
  active: number;
  prev: number;
  raw: { source: string; detail: string; visitors: number }[];
  landings: { path: string; n: number }[];
};
type SourceSort = "visitors" | "change" | "played" | "back" | "active";

/** One row per precise source (google.com and google.co.uk are both Google; a tagged and an untagged ChatGPT link both ChatGPT). */
function groupSources(rows: SourceRow[]): SourceGroup[] {
  const by = new Map<string, SourceGroup>();
  for (const r of rows) {
    const c = classify(r.source);
    const key = `${c.channel}|${c.name}`;
    const g = by.get(key) ?? { key, channel: c.channel, name: c.name, visitors: 0, visits: 0, players: 0, rounds: 0, back: 0, active: 0, prev: 0, raw: [], landings: [] };
    // time a visit: weighted by visits, so the groups' averages stay true
    g.active = Math.round((g.active * g.visits + r.active * r.visits) / Math.max(1, g.visits + r.visits));
    g.visitors += r.visitors;
    g.visits += r.visits;
    g.players += r.players;
    g.rounds += r.rounds;
    g.back += r.back;
    g.prev += r.prev;
    g.raw.push({ source: r.source, detail: c.detail, visitors: r.visitors });
    for (const l of r.landings) {
      const have = g.landings.find((x) => x.path === l.path);
      if (have) have.n += l.n;
      else g.landings.push({ ...l });
    }
    by.set(key, g);
  }
  for (const g of by.values()) g.landings.sort((a, b) => b.n - a.n);
  return [...by.values()];
}

export function SourcesPage({ period, back }: { period: Period; back: () => void }) {
  const [rows, setRows] = useState<SourceRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [err, setErr] = useState(false);
  const [q, setQ] = useState("");
  const [chan, setChan] = useState<Channel | "">("");
  const [sort, setSort] = useState<SourceSort>("visitors");
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState(30);
  useEffect(() => {
    let live = true;
    setRows(null);
    api<{ rows: SourceRow[]; total: number }>(`admin/insights/sources?range=${period.range}`)
      .then((r) => live && (setRows(r.rows), setTotal(r.total), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [period.range]);
  const groups = useMemo(() => groupSources(rows ?? []), [rows]);
  const all = total || groups.reduce((a, g) => a + g.visitors, 0);
  const byChan = CHANNELS.map((c) => ({ c, n: groups.filter((g) => g.channel === c).reduce((a, g) => a + g.visitors, 0) })).filter((x) => x.n > 0);
  const chanN = (c: Channel) => byChan.find((x) => x.c === c)?.n ?? 0;
  const named = groups.filter((g) => g.channel !== "Direct / apps (no link info)").length;
  const val = (g: SourceGroup) =>
    sort === "change" ? (change(g.visitors, g.prev) ?? -1e9) : sort === "played" ? pct(g.players, g.visitors) : sort === "back" ? pct(g.back, g.visitors) : g[sort];
  const list = groups
    .filter((g) => (!chan || g.channel === chan) && (!q || `${g.name} ${g.raw.map((r) => r.source).join(" ")}`.toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => val(b) - val(a));
  const head: [SourceSort, string][] = [
    ["visitors", "People"],
    ["change", "Change"],
    ["played", "Played"],
    ["back", "Came back"],
    ["active", "Time a visit"],
  ];
  const rep = useReport({
    title: "How people find GameLake",
    range: period.range,
    file: "sources",
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "channels", label: "Channels" },
      { id: "table", label: "All sources" },
    ],
    csv: () => [
      ["Key numbers", "People", all],
      ["Key numbers", "Named sources", named],
      ...byChan.map((x): CsvRow => ["Channels", x.c, `${pct(x.n, all)}%`]),
      ...list.flatMap((g): CsvRow[] => [
        ["All sources", `${g.name} (${g.channel}) people`, g.visitors],
        ["All sources", `${g.name} played %`, pct(g.players, g.visitors)],
        ["All sources", `${g.name} came back %`, pct(g.back, g.visitors)],
        ["All sources", `${g.name} time a visit (s)`, g.active],
        ["All sources", `${g.name} top landing page`, g.landings[0] ? pageName(g.landings[0].path) : ""],
      ]),
    ],
  });
  return (
    <div className={s.page}>
      {rep.head}
      {rep.sheet}
      <DetailHead
        crumbs={[
          ["Overview", back],
          ["Sources", null],
        ]}
        art={null}
        title="Sources"
        sub="Every site, app and tagged link that sent people here, and the page they landed on. Click a source for its details."
        period={period}
        actions={rep.button}
      />
      {err && <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>}
      <section className={`${s.kpis} ${rep.sec("kpi")}`} aria-label="Key numbers">
        <Kpi cap="Named sources" value={rows ? fmt(named) : "–"} sub="sites, apps and tagged links" />
        <Kpi cap="Search" value={rows ? `${pct(chanN("Search"), all)}%` : "–"} sub="Google, Bing and others" />
        <Kpi cap="AI assistants" value={rows ? `${pct(chanN("AI assistants"), all)}%` : "–"} sub="ChatGPT, Perplexity, Gemini …" />
        <Kpi cap="No link info" value={rows ? `${pct(chanN("Direct / apps (no link info)"), all)}%` : "–"} sub="typed, bookmarks, chat apps" />
      </section>

      <section className={`${s.card} ${rep.sec("channels")}`} aria-label="Channels">
        <h2 style={{ marginBottom: 14 }}>Channels</h2>
        <div className={s.chanGrid}>
          {byChan.map((x) => (
            <Share
              key={x.c}
              label={
                <button type="button" className={s.textLink} aria-pressed={chan === x.c} onClick={() => setChan(chan === x.c ? "" : x.c)}>
                  {x.c}
                </button>
              }
              value={`${pct(x.n, all)}% · ${fmt(x.n)}`}
              share={pct(x.n, all)}
              color={CHANNEL_COLOR[x.c]}
            />
          ))}
        </div>
        {rows && !byChan.length && <p className={s.muted13}>No visits in this period yet.</p>}
        <p className={s.muted13} style={{ marginTop: 12 }}>
          &quot;No link info&quot; is when the browser doesn&apos;t say where someone came from: they typed the address, used a bookmark, or tapped a link in an app
          that hides it (WhatsApp, Telegram, Discord, email apps …). On Android the app is often named, so those show under Chat and email apps.
        </p>
      </section>

      <div className={s.tools}>
        <input className={s.search} type="search" value={q} onChange={(e) => (setQ(e.target.value), setShown(30))} placeholder="Find a source" aria-label="Find a source" />
        <div className={s.chips} role="group" aria-label="Channel">
          <button type="button" aria-pressed={!chan} onClick={() => setChan("")}>
            All
          </button>
          {byChan.map((x) => (
            <button key={x.c} type="button" aria-pressed={chan === x.c} onClick={() => setChan(x.c)}>
              {x.c}
            </button>
          ))}
        </div>
      </div>
      <section className={`${s.card} ${s.tableBox} ${rep.sec("table")}`} aria-label="All sources">
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Source</th>
              {head.map(([k, label]) => (
                <th key={k} scope="col" aria-sort={sort === k ? "descending" : undefined}>
                  <button type="button" onClick={() => setSort(k)}>
                    {label}
                    {sort === k ? " ↓" : ""}
                  </button>
                </th>
              ))}
              <th scope="col" style={{ textAlign: "left" }}>
                LANDED ON
              </th>
            </tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((g) => {
              const delta = change(g.visitors, g.prev);
              const isOpen = open === g.key;
              return (
                <Fragment key={g.key}>
                  <tr onClick={() => setOpen(isOpen ? null : g.key)} onKeyDown={(e) => e.key === "Enter" && setOpen(isOpen ? null : g.key)} tabIndex={0} aria-expanded={isOpen}>
                    <td>
                      <span className={s.country}>
                        <i className={s.chanDot} style={{ background: CHANNEL_COLOR[g.channel] }} aria-hidden="true" />
                        <span>
                          <b>{g.name}</b>
                          <small className={s.srcSub}>{g.channel}</small>
                        </span>
                      </span>
                    </td>
                    <td>{fmt(g.visitors)}</td>
                    <td className={delta == null ? s.muted : delta >= 0 ? s.up : s.down}>{period.range === 1 || delta == null ? (g.prev ? "–" : "new") : `${delta >= 0 ? "+" : ""}${delta}%`}</td>
                    <td className={s.muted}>{pct(g.players, g.visitors)}%</td>
                    <td className={s.muted}>{pct(g.back, g.visitors)}%</td>
                    <td className={s.muted}>{dur(g.active)}</td>
                    <td className={s.muted} style={{ textAlign: "left" }}>
                      {g.landings[0] ? pageName(g.landings[0].path) : "–"}
                      {g.landings.length > 1 && <span className={s.more}> +{g.landings.length - 1}</span>}
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className={s.srcOpen}>
                      <td colSpan={7}>
                        <div className={s.srcDetail}>
                          <div>
                            <h3>Landed on</h3>
                            {g.landings.map((l) => (
                              <Row key={l.path} l={<span title={l.path}>{pageName(l.path)}</span>} r={`${fmt(l.n)} ${l.n === 1 ? "visit" : "visits"}`} />
                            ))}
                            {!g.landings.length && <p className={s.muted13}>Not recorded for these visits (landing pages are counted from 17 Nov 2026).</p>}
                          </div>
                          <div>
                            <h3>Exactly</h3>
                            {g.raw.map((r) => (
                              <Row key={r.source} l={<span className={s.mono}>{r.detail || r.source.replace(/^ref:|^utm:/, "")}</span>} r={`${fmt(r.visitors)} people`} />
                            ))}
                            <Row l="Games played" r={fmt(g.rounds)} />
                            <Row l="Visits" r={fmt(g.visits)} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {rows && !list.length && (
              <tr>
                <td colSpan={7} className={s.empty}>
                  {q || chan ? "No source matches." : "No visits in this period yet."}
                </td>
              </tr>
            )}
            {!rows && !err && (
              <tr>
                <td colSpan={7} className={s.empty}>
                  Loading…
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {list.length > shown && (
          <div className={s.tableFoot}>
            <button type="button" className={s.link} onClick={() => setShown(list.length)}>
              Show all {list.length}
            </button>
          </div>
        )}
      </section>
      {rep.foot}
    </div>
  );
}

/* ---------------- every country ---------------- */

type CountryRow = {
  country: string;
  visitors: number;
  players: number;
  fresh: number;
  back: number;
  active: number;
  rounds: number;
  topGame: string;
  lang: string;
  langShare: number;
};
type SortKey = "visitors" | "fresh" | "backPct" | "active" | "rounds" | "name";

export function CountriesPage({ period, back, open }: { period: Period; back: () => void; open: (cc: string) => void }) {
  const [rows, setRows] = useState<CountryRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [err, setErr] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("visitors");
  const [shown, setShown] = useState(25);
  useEffect(() => {
    let live = true;
    setRows(null);
    api<{ rows: CountryRow[]; total: number }>(`admin/insights/countries?range=${period.range}`)
      .then((r) => live && (setRows(r.rows), setTotal(r.total), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [period.range]);
  const known = (rows ?? []).filter((r) => knownCountry(r.country));
  const all = total || (rows ?? []).reduce((a, r) => a + r.visitors, 0);
  const unknown = (rows ?? []).filter((r) => !knownCountry(r.country)).reduce((a, r) => a + r.visitors, 0);
  const biggest = known[0];
  const longest = [...known].filter((r) => r.visitors >= 5).sort((a, b) => b.active - a.active)[0];
  const list = useMemo(() => {
    const val = (r: CountryRow) => (sort === "backPct" ? pct(r.back, r.visitors) : sort === "name" ? 0 : r[sort]);
    return known
      .filter((r) => !q || countryName(r.country).toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => (sort === "name" ? countryName(a.country).localeCompare(countryName(b.country)) : val(b) - val(a)));
  }, [known, q, sort]);
  const head: [SortKey, string][] = [
    ["visitors", "Players"],
    ["fresh", "New"],
    ["backPct", "Came back"],
    ["active", "Time a visit"],
    ["rounds", "Rounds"],
  ];
  const rep = useReport({
    title: "Where GameLake's players come from",
    range: period.range,
    file: "countries",
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "table", label: "All countries" },
    ],
    csv: () => [
      ["Key numbers", "Countries", known.length],
      ["Key numbers", "Unknown %", pct(unknown, all)],
      ...list.flatMap((r): CsvRow[] => [
        ["All countries", `${countryName(r.country)} players`, r.visitors],
        ["All countries", `${countryName(r.country)} new`, r.fresh],
        ["All countries", `${countryName(r.country)} came back %`, pct(r.back, r.visitors)],
        ["All countries", `${countryName(r.country)} time a visit (s)`, r.active],
        ["All countries", `${countryName(r.country)} rounds`, r.rounds],
        ["All countries", `${countryName(r.country)} top game`, r.topGame ? gameName(r.topGame) : ""],
      ]),
    ],
  });
  return (
    <div className={s.page}>
      {rep.head}
      {rep.sheet}
      <DetailHead
        crumbs={[
          ["Players and returns", back],
          ["Countries", null],
        ]}
        art={null}
        title="Countries"
        sub="Where players come from, how long they stay and what they play. Click a country for the details."
        period={period}
        actions={rep.button}
      />
      {err && <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>}
      <section className={`${s.kpis} ${rep.sec("kpi")}`} aria-label="Key numbers">
        <Kpi cap="Countries" value={rows ? fmt(known.length) : "–"} sub="with at least one player" />
        <Kpi cap="Biggest" value={biggest ? countryName(biggest.country) : "–"} sub={biggest ? `${pct(biggest.visitors, all)}% of players` : undefined} />
        <Kpi cap="Stay longest" value={longest ? countryName(longest.country) : "–"} sub={longest ? `${dur(longest.active)} a visit` : "needs 5+ players"} />
        <Kpi cap="Unknown" value={rows ? `${pct(unknown, all)}%` : "–"} sub="VPNs, private relays, no country" />
      </section>
      <div className={s.tools}>
        <input
          className={s.search}
          type="search"
          value={q}
          onChange={(e) => (setQ(e.target.value), setShown(25))}
          placeholder="Find a country"
          aria-label="Find a country"
        />
        <span className={s.sortNote}>Click a column to sort</span>
      </div>
      <section className={`${s.card} ${s.tableBox} ${rep.sec("table")}`} aria-label="All countries">
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">
                <button type="button" onClick={() => setSort("name")}>
                  COUNTRY{sort === "name" ? " ↓" : ""}
                </button>
              </th>
              {head.map(([k, label]) => (
                <th key={k} scope="col" aria-sort={sort === k ? "descending" : undefined}>
                  <button type="button" onClick={() => setSort(k)}>
                    {label}
                    {sort === k ? " ↓" : ""}
                  </button>
                </th>
              ))}
              <th scope="col" style={{ textAlign: "left" }}>
                TOP GAME
              </th>
              <th scope="col" style={{ textAlign: "left" }}>
                LANGUAGE
              </th>
            </tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((r) => (
              <tr key={r.country} onClick={() => open(r.country)} onKeyDown={(e) => e.key === "Enter" && open(r.country)} tabIndex={0}>
                <td>
                  <span className={s.country}>
                    <Flag cc={r.country} />
                    <b>{countryName(r.country)}</b>
                  </span>
                </td>
                <td>{fmt(r.visitors)}</td>
                <td className={s.muted}>{fmt(r.fresh)}</td>
                <td className={s.muted}>{pct(r.back, r.visitors)}%</td>
                <td className={s.muted}>{dur(r.active)}</td>
                <td className={s.muted}>{fmt(r.rounds)}</td>
                <td className={s.muted} style={{ textAlign: "left" }}>
                  {r.topGame ? gameName(r.topGame) : "–"}
                </td>
                <td className={s.muted} style={{ textAlign: "left" }}>
                  {r.lang ? `${langName(r.lang)} ${r.langShare}%` : "–"}
                </td>
              </tr>
            ))}
            {rows && !list.length && (
              <tr>
                <td colSpan={8} className={s.empty}>
                  {q ? "No country by that name." : "No players in this period yet."}
                </td>
              </tr>
            )}
            {!rows && !err && (
              <tr>
                <td colSpan={8} className={s.empty}>
                  Loading…
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {list.length > shown && (
          <div className={s.tableFoot}>
            <button type="button" className={s.link} onClick={() => setShown(list.length)}>
              Show all {list.length}
            </button>
          </div>
        )}
      </section>
      {rep.foot}
    </div>
  );
}

/* ---------------- one country ---------------- */

type PersonRow = {
  who: string;
  last_at: number;
  days: number;
  rounds: number;
  active: number;
  device: string;
  name: string | null;
  account: boolean;
};
type CountryData = {
  cc: string;
  since: string;
  kpi: { visitors: N; players: N; fresh: N; back: N };
  site: { visitors: N; back: N };
  prev: number;
  perDay: { d: string; visitors: number }[];
  games: { game: string; n: number }[];
  devices: { device: string; n: number }[];
  locales: { locale: string; n: number }[];
  sources: { source: string; n: number }[];
  acts: { kind: string; n: number }[];
  hours: { h: number; n: number }[];
  median: number;
  accounts: number;
  online: number;
  people: PersonRow[];
};

export function CountryDetail({
  cc,
  period,
  home,
  list,
  openGame,
  openPerson,
  openPlayers,
}: {
  cc: string;
  period: Period;
  home: () => void;
  list: () => void;
  openGame: (id: string) => void;
  openPerson: (who: string) => void;
  openPlayers: () => void;
}) {
  const [d, setD] = useState<CountryData | null>(null);
  const [err, setErr] = useState(false);
  const [allGames, setAllGames] = useState(false);
  useEffect(() => {
    let live = true;
    setD(null);
    api<CountryData>(`admin/insights/country?cc=${cc}&range=${period.range}`)
      .then((r) => live && (setD(r), setErr(false)))
      .catch(() => live && setErr(true));
    return () => {
      live = false;
    };
  }, [cc, period.range]);
  const k = d?.kpi;
  const visitors = n0(k?.visitors);
  const lang = MAIN_LANG[cc];
  const gAll = (d?.games ?? []).reduce((a, x) => a + x.n, 0);
  const devAll = (d?.devices ?? []).reduce((a, x) => a + x.n, 0);
  const locAll = (d?.locales ?? []).reduce((a, x) => a + x.n, 0);
  const srcTotals = new Map<string, number>();
  for (const x of d?.sources ?? []) srcTotals.set(sourceName(x.source), (srcTotals.get(sourceName(x.source)) ?? 0) + x.n);
  const srcAll = [...srcTotals.values()].reduce((a, b) => a + b, 0);
  const acts = Object.fromEntries((d?.acts ?? []).map((a) => [a.kind, a.n]));
  const shift = UTC_OFFSET[cc] ?? null;
  const name = countryName(cc);
  const rep = useReport({
    title: `GameLake players in ${name}`,
    range: period.range,
    file: `country-${cc.toLowerCase()}`,
    sections: [
      { id: "kpi", label: "Key numbers" },
      { id: "days", label: "Players per day" },
      { id: "games", label: "What they play" },
      { id: "devices", label: "Devices and languages" },
      { id: "sources", label: "How they found GameLake and playing together" },
      { id: "hours", label: "When they play" },
      {
        id: "people",
        label: "Recent players",
        on: false,
        hint: "shows usernames",
      },
    ],
    csv: () => {
      const r: CsvRow[] = [];
      if (!d) return r;
      r.push(
        ["Key numbers", "Players", visitors],
        ["Key numbers", "Players, previous period", d.prev],
        ["Key numbers", "New", n0(k?.fresh)],
        ["Key numbers", "Came back %", pct(k?.back, visitors)],
        ["Key numbers", "Time a visit (s)", d.median],
        ["Key numbers", "Accounts made", d.accounts],
        ["Key numbers", "Share of all players %", pct(visitors, n0(d.site.visitors))],
      );
      for (const x of d.perDay) r.push(["Players per day", x.d, x.visitors]);
      for (const x of d.games) r.push(["What they play", gameName(x.game), `${pct(x.n, gAll)}%`]);
      for (const x of d.devices) r.push(["Devices and languages", deviceName(x.device), `${pct(x.n, devAll)}%`]);
      for (const x of d.locales) r.push(["Devices and languages", langName(x.locale), `${pct(x.n, locAll)}%`]);
      for (const [n, v] of srcTotals) r.push(["How they found GameLake and playing together", n, `${pct(v, srcAll)}%`]);
      r.push(
        ["How they found GameLake and playing together", "Invites sent", n0(acts.invite)],
        ["How they found GameLake and playing together", "Seats taken at others' tables", n0(acts.join)],
        ["How they found GameLake and playing together", "Online rounds", d.online],
      );
      for (const x of d.hours) r.push(["When they play", `${String(x.h).padStart(2, "0")}:00 UTC`, x.n]);
      for (const p of d.people.slice(0, 8)) r.push(["Recent players", p.name ?? `Guest ${p.who.slice(2, 8)}`, `${p.rounds} rounds`]);
      return r;
    },
  });
  return (
    <div className={s.page}>
      {rep.head}
      {rep.sheet}
      <DetailHead
        crumbs={[
          ["Players and returns", home],
          ["Countries", list],
          [name, null],
        ]}
        art={<Flag cc={cc} big />}
        title={name}
        actions={rep.button}
        sub={
          <>
            {d ? `${pct(visitors, n0(d.site.visitors))}% of all players` : ""}
            {/* a note for us, left out of reports */}
            {lang && !SITE_LOCALES.has(lang) && <span className={s.noReport}>{`${d ? " · " : ""}no GameLake page in ${langName(lang)} yet`}</span>}
          </>
        }
        period={period}
      />
      {err && <p className={s.muted}>Could not load the numbers. Check your connection and reload.</p>}
      <section className={`${s.kpis} ${rep.sec("kpi")}`} aria-label="Key numbers">
        <Kpi cap="Players" value={d ? fmt(visitors) : "–"} delta={d ? change(visitors, d.prev) : null} range1={period.range} sub="came in this period" />
        <Kpi cap="New" value={d ? fmt(k?.fresh) : "–"} sub="first came in this period" />
        <Kpi cap="Came back" value={d ? `${pct(k?.back, visitors)}%` : "–"} sub={d ? `site average ${pct(d.site.back, d.site.visitors)}%` : undefined} />
        <Kpi cap="Time a visit" value={d ? dur(d.median) : "–"} sub="middle visitor" />
        <Kpi
          cap="Accounts made"
          value={d ? fmt(d.accounts) : "–"}
          sub={d && n0(k?.fresh) ? `${((d.accounts / n0(k?.fresh)) * 100).toFixed(1)}% of new players` : undefined}
        />
      </section>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("days")}`} style={{ flex: "3 1 560px" }} aria-label="Players per day">
          <h2>Players per day</h2>
          {d && d.perDay.length ? (
            <DayBars
              days={d.perDay.map((x) => ({ d: x.d, a: x.visitors }))}
              today={new Date().toISOString().slice(0, 10)}
              range={period.range}
              a="var(--ripple)"
              tip={(x) => `${x.d.slice(5)}: ${x.a} players`}
            />
          ) : (
            <p className={s.empty}>{d ? "Nobody came from here in this period." : "Loading…"}</p>
          )}
        </section>
        <section className={`${s.card} ${rep.sec("games")}`} style={{ flex: "2 1 340px" }} aria-label="What they play">
          <h2 style={{ marginBottom: 14 }}>What they play</h2>
          {(d?.games ?? []).slice(0, allGames ? 100 : 5).map((x) => {
            const cover = gameOf(x.game) ? coverUrl(gameOf(x.game)!.art) : null;
            return (
              <Share
                key={x.game}
                lead={cover ? <img className={s.miniCover} src={cover} alt="" width={24} height={24} /> : <i className={s.miniCover} />}
                label={
                  <button type="button" className={s.textLink} onClick={() => openGame(x.game)}>
                    {gameName(x.game)}
                  </button>
                }
                value={`${pct(x.n, gAll)}%`}
                share={pct(x.n, gAll)}
                color="var(--splash)"
              />
            );
          })}
          {d && !d.games.length && <p className={s.muted13}>No rounds played yet.</p>}
          {(d?.games.length ?? 0) > 5 && (
            <button type="button" className={s.link} onClick={() => setAllGames(!allGames)}>
              {allGames ? "Show the top 5" : `All ${d!.games.length} games played here`}
            </button>
          )}
        </section>
      </div>

      <div className={`${s.cols} ${s.even}`}>
        <section className={`${s.card} ${rep.sec("devices")}`} style={{ flex: "1 1 280px" }} aria-label="Devices and languages">
          <h2>Devices</h2>
          {(d?.devices ?? []).map((x) => (
            <Row key={x.device} l={deviceName(x.device)} r={`${pct(x.n, devAll)}%`} />
          ))}
          <h2 style={{ marginTop: 18 }}>Site language they use</h2>
          {(d?.locales ?? []).slice(0, 3).map((x) => (
            <Row key={x.locale} l={langName(x.locale)} r={`${pct(x.n, locAll)}%`} />
          ))}
          {(d?.locales.length ?? 0) > 3 && (
            <Row
              l="Other"
              r={`${pct(
                d!.locales.slice(3).reduce((a, x) => a + x.n, 0),
                locAll,
              )}%`}
            />
          )}
        </section>
        <section className={`${s.card} ${rep.sec("sources")}`} style={{ flex: "1 1 280px" }} aria-label="How they found GameLake">
          <h2>How they found GameLake</h2>
          {[...srcTotals.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([n, v]) => (
              <Row key={n} l={n} r={`${pct(v, srcAll)}%`} />
            ))}
          <h2 style={{ marginTop: 18 }}>Together</h2>
          <Row l="Invites sent" r={fmt(acts.invite)} />
          <Row l="Seats taken at others' tables" r={fmt(acts.join)} />
          <Row l="Online rounds" r={fmt(d?.online)} />
        </section>
        <section className={`${s.card} ${rep.sec("hours")}`} style={{ flex: "1 1 300px" }} aria-label="When they play">
          <h2>When they play</h2>
          <Hours hours={d?.hours ?? []} shift={shift} where={shift == null ? "UTC" : "local time"} />
        </section>
      </div>

      <section className={`${s.card} ${s.tableBox} ${rep.sec("people")}`} aria-label={`Recent players from ${name}`}>
        <div className={s.top} style={{ padding: "18px 20px 6px" }}>
          <h2>Recent players</h2>
          <button type="button" className={s.link} onClick={openPlayers}>
            All players from {name}
          </button>
        </div>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Player</th>
              <th scope="col">Last seen</th>
              <th scope="col">Days</th>
              <th scope="col">Games</th>
              <th scope="col">Time</th>
              <th scope="col" style={{ textAlign: "left" }}>
                DEVICE
              </th>
            </tr>
          </thead>
          <tbody>
            {(d?.people ?? []).slice(0, 8).map((p) => (
              <tr key={p.who} onClick={() => openPerson(p.who)} onKeyDown={(e) => e.key === "Enter" && openPerson(p.who)} tabIndex={0}>
                <td>
                  <b>{p.name ?? `Guest ${p.who.slice(2, 8)}`}</b> {p.account && <span className={s.tag}>ACCOUNT</span>}
                </td>
                <td className={s.muted}>{ago(p.last_at)}</td>
                <td>{p.days}</td>
                <td>{p.rounds}</td>
                <td className={s.muted}>{dur(p.active)}</td>
                <td className={s.muted} style={{ textAlign: "left" }}>
                  {deviceName(p.device)}
                </td>
              </tr>
            ))}
            {d && !d.people.length && (
              <tr>
                <td colSpan={6} className={s.empty}>
                  No players yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
      {rep.foot}
    </div>
  );
}

/** Every game id, for checking a link before opening it. */
export const isGameId = (id: string) => games.some((g) => g.id === id);
