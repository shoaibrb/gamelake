"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ApiError, api, getAccount } from "@/lib/account";
import { hatEmoji } from "@/lib/accountStrings";
import { games } from "@/lib/games";
import { ACCENT_BASE, ACCENT_MIN, LOOK_LINE_MAX, cleanHex, cleanLook, contrast, onAccentFor, type SponsorLook } from "@/lib/sponsorLook";
import { setIgnored } from "@/lib/consent";
import s from "./admin.module.css";
import { HopsBadge } from "@/components/HopsBadge";
import { GamesInsights, InsightsOverview, PeopleInsights, PersonDrawer } from "./admin/Insights";



const LOCALE_NAMES: Record<string, string> = { en: "English", es: "Español", pt: "Português", tr: "Türkçe", fr: "Français", de: "Deutsch", pl: "Polski", it: "Italiano", nl: "Engels", sv: "Engelska" };
const PAGE_NAMES: Record<string, string> = {
  home: "Home page",
  me: "My games page",
  "cat-board": "Board games page",
  "cat-cards": "Card games page",
  "cat-puzzle": "Puzzle games page",
  "cat-word": "Word games page",
  "cat-arcade": "Arcade games page",
  daily: "Daily hub",
  couples: "Couples hub",
  guide: "Guide articles",
  guides: "Guides index",
  legal: "About, privacy and terms",
  contribute: "Contribute page",
  developers: "For Developers page",
};

/** 14 daily bars (UTC), one series, hover for the value. */
function DayChart({ title, sub, days, label }: { title: string; sub: string; days: { d: string; n: number; extra?: string }[]; label: string }) {
  const max = Math.max(1, ...days.map((d) => d.n));
  return (
    <section className={s.card}>
      <h2>{title}</h2>
      <p className={s.muted}>{sub}</p>
      <div className={s.chart} role="img" aria-label={`${title}: ${days.map((d) => `${d.d} ${d.n}`).join(", ")}`}>
        <div className={s.axis}>
          <span>{max}</span>
          <span>0</span>
        </div>
        <div className={s.bars} style={{ gridTemplateColumns: `repeat(${days.length}, 1fr)` }}>
          {days.map((d, i) => (
            <div key={d.d} className={s.barCol} tabIndex={0}>
              <span className={s.tip}>
                <b>{new Date(`${d.d}T12:00:00Z`).toLocaleDateString("en", { month: "short", day: "numeric" })}</b>
                {d.n} {label}
                {d.extra ? ` · ${d.extra}` : ""}
              </span>
              <span className={s.bar} style={{ height: `${(d.n / max) * 100}%` }} />
              {/* long ranges: label every 7th day so the numbers don't collide */}
              <span className={s.barLabel}>{days.length <= 31 || (days.length - 1 - i) % 7 === 0 ? Number(d.d.slice(8)) : ""}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function HBars({ rows }: { rows: { label: string; n: number; sub?: string }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className={s.hbars}>
      {rows.map((r) => (
        <div key={r.label} className={s.hrow}>
          <span className={s.hname}>{r.label}</span>
          <span className={s.htrack}>
            <span style={{ width: `${(r.n / max) * 100}%` }} />
          </span>
          <span className={s.hval}>
            {r.n.toLocaleString()} {r.sub && <small>· {r.sub}</small>}
          </span>
        </div>
      ))}
    </div>
  );
}
type Player = { id: string; name: string; username: string | null; level: number; hat: string; banned: number; country?: string | null; created_at: number; seen_at: number; plays?: number };
type Score = { id: number; game: string; mode: string; score: number; won: number; created_at: number; user_id?: string; name?: string; username?: string | null; banned?: number };
type Ads = { enabled: boolean; client: string; slots: Record<string, { on: boolean; id: string }> };

const gameName = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const ago = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  return `${Math.round(d / 86400)} d ago`;
};
const SLOT_INFO: Record<string, [string, string]> = {
  home_top: ["Home · top banner", "Wide banner under the hero on the home page."],
  home_mid: ["Home · between rows", "Between game rows on the home page."],
  game_below: ["Game page · below the game", "Under the game, above the leaderboard. Never covers play."],
  game_side: ["Game page · sidebar", "Desktop only, above Trending now."],
  between_games: ["Between games", "Shown on the end card after a game, at most once every 3 minutes."],
};

type Tab = "overview" | "games" | "people" | "older" | "health" | "players" | "scores" | "contributions" | "ads" | "developers" | "sponsors" | "team";
/** Which permission opens each tab (server/staff.ts checks the same on every request). */
const TAB_PERM: Record<Tab, string> = { overview: "overview", games: "overview", people: "overview", older: "overview", health: "health", players: "players", scores: "scores", contributions: "contributions", ads: "ads", developers: "developers", sponsors: "sponsors", team: "staff" };
const TAB_ORDER: Tab[] = ["overview", "games", "people", "older", "health", "players", "scores", "contributions", "sponsors", "ads", "developers", "team"];
/** The sidebar: sections grouped by what you're there to do. */
const NAV: { group: string; tabs: Tab[] }[] = [
  { group: "Insights", tabs: ["overview", "games", "people", "older"] },
  { group: "Live", tabs: ["health"] },
  { group: "Community", tabs: ["players", "scores", "contributions"] },
  { group: "Partners", tabs: ["sponsors", "ads", "developers"] },
  { group: "Settings", tabs: ["team"] },
];
const TAB_INFO: Record<Tab, [string, string]> = {
  overview: ["Overview", "Real people only: bots, data-centre traffic, your own visits and test runs are left out."],
  games: ["Games", "What people open, play, finish and quit. Click a game for the details."],
  people: ["Players and returns", "Who comes back, how long they stay, what they share. Click a player for everything they did."],
  older: ["Older counts", "The counters from before 18 Nov 2026 (they count pages, not people, and let some bots in). Kept for comparison."],
  health: ["Health", "Errors players ran into, games switched off for repairs, and detailed logging when something needs a closer look."],
  players: ["Accounts", "Find a player, rename, ban or delete."],
  scores: ["Scores", "Recent and top scores; remove ones that look wrong."],
  contributions: ["Contributions", "Translation fixes, bug reports, game ideas and corrections sent from the Contribute page and game pages."],
  sponsors: ["Sponsors", "Sponsor buttons, logos, chips, table colours, card backs and jigsaw puzzles, per game."],
  ads: ["Ads", "AdSense switch, publisher ID and placements."],
  developers: ["Developers", "Game submissions and the sites that embed our games."],
  team: ["Team", "Who can use this portal, and what each person may do."],
};
const isTab = (x: string): x is Tab => (TAB_ORDER as string[]).includes(x);
const PERM_INFO: Record<string, [string, string]> = {
  overview: ["Overview", "Visitors, plays and per-game numbers"],
  players: ["Players", "Find, rename, ban and delete players"],
  scores: ["Scores", "See and delete scores"],
  contributions: ["Contributions", "Review translation fixes, bug reports and game ideas"],
  developers: ["Developers", "Game submissions and embed sites"],
  ads: ["Ads", "AdSense settings and placements"],
  sponsors: ["Sponsors", "Sponsor buttons, logos, looks and card backs on games"],
  staff: ["Team", "Add, change and remove admins and moderators"],
  health: ["Health", "See errors, switch games off for repairs, turn on detailed logging"],
};

export function AdminPortal() {
  const [access, setAccess] = useState<"loading" | "signin" | "denied" | "offline" | "ok">("loading");
  const [tab, setTab] = useState<Tab>("overview");
  const [openPlayer, setOpenPlayer] = useState<string | null>(null);
  const [gamePick, setGamePick] = useState<string | null>(null);
  const [me, setMe] = useState<{ role: string; perms: string[] } | null>(null);

  useEffect(() => {
    if (!getAccount()?.user.claimed) {
      setAccess("signin");
      return;
    }
    api<{ role: string; perms: string[] }>("admin/me")
      .then((r) => {
        setMe({ role: r.role, perms: r.perms ?? [] });
        // owners and staff are never counted in analytics from this browser
        setIgnored(true);
        const allowed = (t: Tab) => (r.perms ?? []).includes(TAB_PERM[t]);
        const fromHash = location.hash.slice(1);
        const first = isTab(fromHash) && allowed(fromHash) ? fromHash : TAB_ORDER.find(allowed);
        if (first) setTab(first);
        setAccess("ok");
      })
      .catch((e) => setAccess(e instanceof ApiError && e.code === "not_admin" ? "denied" : e instanceof ApiError && e.status === 401 ? "signin" : "offline"));
  }, []);

  // Anyone who isn't a signed-in admin sees an ordinary "not found" page.
  if (access === "loading") return <div style={{ minHeight: 400 }} />;
  if (access !== "ok")
    return (
      <div className={s.gate}>
        <h1>Page not found</h1>
        <p className={s.muted}>This page doesn&apos;t exist.</p>
        <Link href="/" className={s.btn}>
          Back to games
        </Link>
      </div>
    );

  const go = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0 });
  };
  const groups = NAV.map((g) => ({ ...g, tabs: g.tabs.filter((t) => me?.perms.includes(TAB_PERM[t])) })).filter((g) => g.tabs.length);

  return (
    <div className={s.shell}>
      <aside className={s.side}>
        <div className={s.sideHead}>
          <b>Admin</b>
          {me && <span className={s.roleTag}>{me.role}</span>}
        </div>
        <nav aria-label="Admin sections" className={s.nav}>
          {groups.map((g) => (
            <div key={g.group} className={s.navGroup}>
              <span className={s.navLabel}>{g.group}</span>
              {g.tabs.map((t) => (
                <button key={t} type="button" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
                  {TAB_INFO[t][0]}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className={s.wrap}>
      <header className={s.sectionHead}>
        <h1>{TAB_INFO[tab][0]}</h1>
        <p className={s.muted}>{TAB_INFO[tab][1]}</p>
      </header>
      {tab === "overview" && <InsightsOverview onGo={(t, g) => (setGamePick(g ?? null), go(t))} />}
      {tab === "games" && <GamesInsights initial={gamePick} health={() => go("health")} />}
      {tab === "people" && <PeopleInsights />}
      {tab === "older" && <Overview onPlayers={() => go("players")} />}
      {tab === "health" && <HealthPanel />}
      {tab === "players" && <Players onOpen={setOpenPlayer} />}
      {tab === "scores" && <Scores onOpen={setOpenPlayer} />}
      {tab === "contributions" && <ContributionsPanel />}
      {tab === "ads" && <AdsPanel />}
      {tab === "developers" && <DevelopersPanel />}
      {tab === "sponsors" && <SponsorsPanel />}
      {tab === "team" && <TeamPanel />}
      {me && !me.perms.length && <p className={s.muted}>Your account has no admin sections yet. Ask an owner to give you access.</p>}
      {openPlayer && <PlayerDrawer id={openPlayer} onClose={() => setOpenPlayer(null)} />}
      </div>
    </div>
  );
}

/* ---------------- Health ---------------- */

type SiteError = {
  sig: string; msg: string; src: string; stack: string; game: string; page: string; level: string; devices: string; trail: string;
  ver: string; n: number; first_at: number; last_at: number; status: string;
};
type HealthData = { errors: SiteError[]; open: number; fixed: number; newToday: number; off: string[]; debug: { game: string; until: number } | null };

function HealthPanel() {
  const [status, setStatus] = useState<"open" | "fixed">("open");
  const [data, setData] = useState<HealthData | null>(null);
  const [failed, setFailed] = useState(false);
  const [openSig, setOpenSig] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [dbgGame, setDbgGame] = useState("*");
  const [dbgMins, setDbgMins] = useState(60);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => {
    api<HealthData>(`admin/health?status=${status}`)
      .then((r) => {
        setData(r);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }, [status]);
  useEffect(load, [load]);
  const post = (path: string, body: Record<string, unknown>) => {
    setBusy(true);
    void api(`admin/${path}`, { method: "POST", body })
      .then(load)
      .finally(() => setBusy(false));
  };
  const sorted = [...games].sort((a, b) => a.name.en.localeCompare(b.name.en));
  const shown = sorted.filter((g) => !q || g.name.en.toLowerCase().includes(q.toLowerCase()) || g.id.includes(q.toLowerCase()));
  const offSet = new Set(data?.off ?? []);
  const devicesOf = (e: SiteError) => {
    try {
      return Object.entries(JSON.parse(e.devices) as Record<string, number>).map(([d, n]) => `${d} (${n})`).join(" · ");
    } catch {
      return "";
    }
  };
  const until = data?.debug ? new Date(data.debug.until * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

  return (
    <>
      <section className={s.card}>
        <h2>At a glance</h2>
        {failed && <p className={s.muted}>Could not load Health. Check your connection and reload.</p>}
        <div className={s.toolbar} style={{ gap: 24, flexWrap: "wrap" }}>
          <p style={{ margin: 0 }}><strong style={{ fontSize: 28 }}>{data?.open ?? "–"}</strong> <span className={s.muted}>open errors</span></p>
          <p style={{ margin: 0 }}><strong style={{ fontSize: 28 }}>{data?.newToday ?? "–"}</strong> <span className={s.muted}>new in the last 24 h</span></p>
          <p style={{ margin: 0 }}><strong style={{ fontSize: 28 }}>{data ? data.off.length : "–"}</strong> <span className={s.muted}>games switched off</span></p>
          <p style={{ margin: 0 }}><span className={s.muted}>Detailed logging: </span><strong>{data?.debug ? `${data.debug.game === "*" ? "every page" : gameName(data.debug.game)} until ${until}` : "off"}</strong></p>
        </div>
        <p className={s.muted}>
          Something broke after a release? Roll the site back in Cloudflare (Workers &amp; Pages › gamelake › Deployments › the last good one › ⋯ › Rollback). The step-by-step guide is in the GameLake project docs (Rollback and recovery).
        </p>
      </section>

      <section className={s.card}>
        <h2>Errors players ran into</h2>
        <p className={s.muted}>
          Grouped: the same error on the same game is one row, with how many times it happened and on which devices. An error marked fixed that happens again comes back here. Kept 30 days.
        </p>
        <div className={s.toolbar}>
          <div className={s.pills}>
            <button type="button" aria-pressed={status === "open"} onClick={() => setStatus("open")}>Open ({data?.open ?? 0})</button>
            <button type="button" aria-pressed={status === "fixed"} onClick={() => setStatus("fixed")}>Fixed ({data?.fixed ?? 0})</button>
          </div>
          {status === "open" && !!data?.errors.length && (
            <button type="button" disabled={busy} onClick={() => post("health/status", { sigs: data.errors.map((e) => e.sig), status: "fixed" })}>
              Mark all fixed
            </button>
          )}
          {status === "fixed" && !!data?.errors.length && (
            <button type="button" disabled={busy} onClick={() => post("health/clear", {})}>
              Delete fixed
            </button>
          )}
        </div>
        {!data ? (
          <p className={s.muted}>Loading…</p>
        ) : data.errors.length === 0 ? (
          <p className={s.muted}>{status === "open" ? "No errors. All quiet." : "Nothing marked fixed."}</p>
        ) : (
          <div className={s.table}>
            {data.errors.map((e) => (
              <article key={e.sig} className={s.card} style={{ margin: "8px 0" }}>
                <h3 style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
                  {e.first_at > Date.now() / 1000 - 86400 && <span style={{ background: "#ff6b2c", color: "#0f1826", borderRadius: 999, padding: "1px 8px", fontSize: 11 }}>NEW</span>}
                  {e.level === "warn" && <span style={{ background: "#f5c46b", color: "#0f1826", borderRadius: 999, padding: "1px 8px", fontSize: 11 }}>WARNING</span>}
                  <span style={{ wordBreak: "break-word" }}>{e.msg}</span>
                </h3>
                <p className={s.muted} style={{ margin: "4px 0" }}>
                  <strong>{e.n}×</strong> · {e.game ? gameName(e.game) : e.page || "site"} · last {ago(e.last_at)} · first {ago(e.first_at)} · release {e.ver || "?"}
                </p>
                <p className={s.muted} style={{ margin: "4px 0" }}>{devicesOf(e)}</p>
                <div className={s.toolbar}>
                  <button type="button" onClick={() => setOpenSig(openSig === e.sig ? null : e.sig)}>{openSig === e.sig ? "Hide details" : "Details"}</button>
                  <button type="button" disabled={busy} onClick={() => post("health/status", { sigs: [e.sig], status: e.status === "fixed" ? "open" : "fixed" })}>
                    {e.status === "fixed" ? "Reopen" : "Mark fixed"}
                  </button>
                  {e.game && !offSet.has(e.game) && (
                    <button type="button" disabled={busy} onClick={() => post("health/off", { game: e.game, off: true })}>Switch {gameName(e.game)} off</button>
                  )}
                </div>
                {openSig === e.sig && (
                  <pre style={{ whiteSpace: "pre-wrap", fontSize: 12, background: "rgba(0,0,0,.25)", padding: 12, borderRadius: 8, overflowX: "auto" }}>
                    {[`Page: ${e.page}`, e.src && `File: ${e.src}`, e.stack && `\n${e.stack}`, e.trail && `\nLast steps (detailed logging):\n${e.trail}`].filter(Boolean).join("\n")}
                  </pre>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className={s.card}>
        <h2>Detailed logging</h2>
        <p className={s.muted}>
          For a closer look at a problem: pages also send their last 30 steps (taps, warnings, the tab hidden or shown) with an error, and report warnings. Turns itself off when the time is up. Reaches players within about a minute.
        </p>
        <div className={s.toolbar}>
          <select value={dbgGame} onChange={(e) => setDbgGame(e.target.value)} aria-label="Game for detailed logging">
            <option value="*">Every page</option>
            {sorted.map((g) => (
              <option key={g.id} value={g.id}>{g.name.en}</option>
            ))}
          </select>
          <select value={dbgMins} onChange={(e) => setDbgMins(Number(e.target.value))} aria-label="How long">
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={240}>4 hours</option>
            <option value={1440}>24 hours</option>
          </select>
          <button type="button" disabled={busy} onClick={() => post("health/debug", { game: dbgGame, minutes: dbgMins })}>Turn on</button>
          {data?.debug && (
            <button type="button" disabled={busy} onClick={() => post("health/debug", { minutes: 0 })}>Turn off now</button>
          )}
        </div>
      </section>

      <section className={s.card}>
        <h2>Switch a game off</h2>
        <p className={s.muted}>
          A game that is off shows players “Back soon” and three other games to play; the rest of the site keeps running. Embeds on other sites are not affected. Takes about a minute to reach players.
        </p>
        <div className={s.toolbar}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
          {offSet.size > 0 && <span className={s.muted}>Off now: {[...offSet].map(gameName).join(", ")}</span>}
        </div>
        <div className={s.table} style={{ maxHeight: 420, overflowY: "auto" }}>
          {shown.map((g) => {
            const off = offSet.has(g.id);
            return (
              <label key={g.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 4px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                <span style={{ fontWeight: 600 }}>
                  {g.name.en} {off && <small style={{ color: "#ff9a6e" }}>· off</small>}
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={!off}
                  disabled={busy || !data}
                  onChange={() => post("health/off", { game: g.id, off: !off })}
                  aria-label={`${g.name.en} live`}
                />
              </label>
            );
          })}
        </div>
      </section>
    </>
  );
}

/* ---------------- Overview ---------------- */

type Analytics = {
  range: number;
  since: string;
  today: string;
  month: string;
  lastMonth: string;
  monthsSince: string | null;
  today_: { visitors: number; players: number; games: number };
  totals: { views: number; starts: number; finishes: number; avgDailyVisitors: number };
  perDay: { people: { d: string; visitors: number; players: number }[]; traffic: { d: string; views: number; starts: number; finishes: number }[] };
  months: { month: string; visitors: number; players: number; returning: number }[];
  countries: { month: string; country: string; n: number }[];
  devices: { month: string; device: string; n: number }[];
  byLocale: { locale: string; n: number }[];
  byGame: { page: string; views: number; starts: number; finishes: number }[];
  accounts: number;
  newAccounts: number;
  reminders: number;
  embedLoads: number;
  topPlayers: PlayerRow[];
  newPlayers: PlayerRow[];
};
type PlayerRow = { id: string; name: string; username: string; level: number; hat: string; country?: string | null; seen_at: number; plays: number };
type Sub = "overview" | "audience" | "games" | "trends" | "sponsor";

const regionNames = typeof Intl !== "undefined" && "DisplayNames" in Intl ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
const countryName = (c: string) => (c === "XX" ? "Unknown" : c === "T1" ? "Tor network" : (regionNames?.of(c) ?? c));
const monthName = (m: string) => new Date(`${m}-15T12:00:00Z`).toLocaleDateString("en", { month: "long", year: "numeric" });
const pctOf = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "–");
/** Started per opened can pass 100% (people replay): show that as "×2.0" instead of "200%". */
const shareOrTimes = (a: number, b: number) => (!b ? "–" : a > b ? `×${(a / b).toFixed(1)}` : pctOf(a, b));
const n0 = (x: number | null | undefined) => (x ?? 0).toLocaleString("en", { maximumFractionDigits: 1 });

/** One value per day for the last `n` days (missing days are 0). */
function lastDays<T extends { d: string }>(n: number, rows: T[], make: (d: string, row?: T) => { d: string; n: number; extra?: string }) {
  const out: { d: string; n: number; extra?: string }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    out.push(make(d, rows.find((x) => x.d === d)));
  }
  return out;
}

function Overview({ onPlayers }: { onPlayers: () => void }) {
  const [range, setRange] = useState(30);
  const [sub, setSub] = useState<Sub>("overview");
  const [a, setA] = useState<Analytics | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setA(null);
    api<Analytics>(`admin/stats?range=${range}`).then(setA).catch(() => {});
  }, [range]);

  const rangeBar = (
    <div className={s.pills} role="group" aria-label="Period">
      {[7, 30, 90].map((r) => (
        <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>
          Last {r} days
        </button>
      ))}
    </div>
  );
  if (!a)
    return (
      <>
        {rangeBar}
        <p className={s.muted}>Loading…</p>
      </>
    );

  const thisM = a.months.find((m) => m.month === a.month) ?? { month: a.month, visitors: 0, players: 0, returning: 0 };
  const lastM = a.months.find((m) => m.month === a.lastMonth);
  const countries = a.countries.filter((c) => c.month === a.month);
  const devices = a.devices.filter((c) => c.month === a.month);
  const games = a.byGame.filter((g) => !PAGE_NAMES[g.page]);
  const people = (d: string) => a.perDay.people.find((x) => x.d === d);
  const traffic = (d: string) => a.perDay.traffic.find((x) => x.d === d);

  const headline: [string, string, string][] = [
    [`Unique visitors · ${monthName(a.month)}`, n0(thisM.visitors), lastM ? `${n0(lastM.visitors)} in ${monthName(a.lastMonth)}` : "Each browser counted once this month"],
    [`Active players · ${monthName(a.month)}`, n0(thisM.players), `${pctOf(thisM.players, thisM.visitors)} of visitors started a game`],
    [`Games played · last ${a.range} days`, n0(a.totals.starts), `${n0(a.totals.finishes)} finished (${pctOf(a.totals.finishes, a.totals.starts)})`],
    [`Page views · last ${a.range} days`, n0(a.totals.views), `${n0(a.totals.avgDailyVisitors)} unique visitors a day on average`],
  ];
  const secondary: [string, string, string?][] = [
    ["Visitors today", n0(a.today_.visitors)],
    ["Players today", n0(a.today_.players)],
    ["Games today", n0(a.today_.games)],
    ["Returning this month", n0(thisM.returning), `${pctOf(thisM.returning, thisM.visitors)} came back on another day`],
    ["Registered accounts", n0(a.accounts), `${n0(a.newAccounts)} new in ${a.range} days`],
    ["Daily reminders on", n0(a.reminders)],
    [`Embedded plays · ${a.range} days`, n0(a.embedLoads), "Games loaded on other sites"],
  ];

  /** Plain-text summary for a sponsor email or deck. */
  const report = () => {
    const top = (rows: { label: string; n: number }[], total: number) =>
      rows
        .slice(0, 5)
        .map((r) => `${r.label} ${pctOf(r.n, total)}`)
        .join(", ");
    return [
      `GameLake audience · ${monthName(a.month)} (so far)`,
      `Unique visitors: ${n0(thisM.visitors)}${lastM ? ` (${monthName(a.lastMonth)}: ${n0(lastM.visitors)})` : ""}`,
      `Active players: ${n0(thisM.players)} (${pctOf(thisM.players, thisM.visitors)} of visitors)`,
      `Returning visitors: ${pctOf(thisM.returning, thisM.visitors)}`,
      `Last ${a.range} days: ${n0(a.totals.starts)} games played, ${n0(a.totals.views)} page views, ${n0(a.totals.avgDailyVisitors)} unique visitors a day`,
      `Top countries: ${top(countries.map((c) => ({ label: countryName(c.country), n: c.n })), thisM.visitors)}`,
      `Devices: ${top(devices.map((d) => ({ label: d.device || "unknown", n: d.n })), thisM.visitors)}`,
      `Top games: ${games.slice(0, 5).map((g) => gameName(g.page)).join(", ")}`,
      `Languages: English, Spanish, Portuguese, Turkish, French, German`,
      `Measured on gamelake.com without cookies; each browser counted once per day and once per month; bots filtered.`,
    ].join("\n");
  };
  const csv = () => {
    const rows = [["date", "unique_visitors", "active_players", "page_views", "games_started", "games_finished"]];
    for (const d of lastDays(a.range, [], (d) => ({ d, n: 0 }))) {
      const p = people(d.d);
      const t = traffic(d.d);
      rows.push([d.d, String(p?.visitors ?? 0), String(p?.players ?? 0), String(t?.views ?? 0), String(t?.starts ?? 0), String(t?.finishes ?? 0)]);
    }
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `gamelake-analytics-${a.since}-to-${a.today}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const subs: [Sub, string][] = [
    ["overview", "Overview"],
    ["audience", "Audience"],
    ["games", "Games"],
    ["trends", "Trends"],
    ["sponsor", "Sponsor report"],
  ];
  const todayRows = secondary.filter(([label]) => label !== "Registered accounts" && label !== "Daily reminders on");
  const topLink = (label: string, to: Sub) => (
    <button type="button" className={s.linkBtn} onClick={() => setSub(to)}>
      {label}
    </button>
  );
  const deviceRows = devices.map((d) => ({ label: d.device ? d.device[0].toUpperCase() + d.device.slice(1) : "Unknown", n: d.n, sub: pctOf(d.n, thisM.visitors) }));
  const languageRows = a.byLocale.map((r) => ({ label: LOCALE_NAMES[r.locale] ?? r.locale, n: r.n, sub: "page views" }));

  return (
    <>
      {rangeBar}
      <div className={s.tilesBig}>
        {headline.map(([label, n, sub]) => (
          <div key={label} className={s.tile}>
            <span>{label}</span>
            <b>{n}</b>
            <small>{sub}</small>
          </div>
        ))}
      </div>

      <div className={s.subtabs} role="tablist" aria-label="Analytics sections">
        {subs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={sub === id} className={s.subtab} onClick={() => setSub(id)}>
            {label}
            {id === "games" && <span className={s.count}>{games.length}</span>}
          </button>
        ))}
      </div>

      {sub === "overview" && (
        <>
          <div className={s.twoCol}>
            <DayChart
              title="Unique visitors per day"
              sub={`Last ${a.range} days (UTC). Hover a bar for active players and page views.`}
              label="visitors"
              days={lastDays(a.range, a.perDay.people, (d, r) => ({ d, n: r?.visitors ?? 0, extra: `${r?.players ?? 0} players · ${traffic(d)?.views ?? 0} page views` }))}
            />
            <section className={s.card}>
              <h2>Today</h2>
              <div className={s.todayList}>
                {todayRows.map(([label, n, sub2]) => (
                  <div key={label} className={s.todayRow}>
                    <span>
                      {label}
                      {sub2 && <small>{sub2}</small>}
                    </span>
                    <b>{n}</b>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className={s.threeCol}>
            <section className={s.card}>
              <div className={s.cardHead}>
                <h2>Top 5 games</h2>
                {topLink(`See all ${games.length}`, "games")}
              </div>
              {games.length ? <HBars rows={games.slice(0, 5).map((g) => ({ label: gameName(g.page), n: g.starts, sub: "games started" }))} /> : <p className={s.muted}>No games played in this period yet.</p>}
            </section>
            <section className={s.card}>
              <div className={s.cardHead}>
                <h2>Top countries</h2>
                {topLink("Audience", "audience")}
              </div>
              {countries.length ? <HBars rows={countries.slice(0, 5).map((c) => ({ label: countryName(c.country), n: c.n, sub: pctOf(c.n, thisM.visitors) }))} /> : <p className={s.muted}>No visits counted yet this month.</p>}
            </section>
            <section className={s.card}>
              <div className={s.cardHead}>
                <h2>Devices and languages</h2>
                {topLink("Audience", "audience")}
              </div>
              {deviceRows.length ? <HBars rows={deviceRows} /> : <p className={s.muted}>No visits counted yet this month.</p>}
              <div className={s.chips}>
                {a.byLocale.map((r) => (
                  <span key={r.locale} className={s.chip}>
                    {LOCALE_NAMES[r.locale] ?? r.locale} <small>{pctOf(r.n, a.byLocale.reduce((t, x) => t + x.n, 0))}</small>
                  </span>
                ))}
              </div>
            </section>
          </div>

          <section className={s.card}>
            <div className={s.cardHead}>
              <h2>Players</h2>
              <button type="button" className={s.linkBtn} onClick={onPlayers}>
                Search all players
              </button>
            </div>
            <div className={s.tiles}>
              <div className={s.tile}>
                <span>Registered accounts</span>
                <b>{n0(a.accounts)}</b>
                <small>
                  {n0(a.newAccounts)} new in {a.range} days
                </small>
              </div>
              <div className={s.tile}>
                <span>Players today</span>
                <b>{n0(a.today_.players)}</b>
                <small>browsers that started a game</small>
              </div>
              <div className={s.tile}>
                <span>Daily reminders on</span>
                <b>{n0(a.reminders)}</b>
              </div>
            </div>
            <div className={s.split}>
              <PlayerList title={`Most active · last ${a.range} days`} rows={a.topPlayers} empty="No account has played in this period yet." />
              <PlayerList title="Newest accounts" rows={a.newPlayers} empty="No accounts yet." />
            </div>
            <p className={s.muted}>Only registered accounts are listed, so one person on two devices appears once. You and the team are left out.</p>
          </section>
        </>
      )}

      {sub === "audience" && (
        <div className={s.split}>
          <section className={s.card}>
            <h2>Countries · {monthName(a.month)}</h2>
            <p className={s.muted}>Unique visitors by country, from Cloudflare&apos;s location of each visit (no IP addresses stored).</p>
            {countries.length ? (
              <HBars rows={countries.slice(0, 30).map((c) => ({ label: countryName(c.country), n: c.n, sub: pctOf(c.n, thisM.visitors) }))} />
            ) : (
              <p className={s.muted}>No visits counted yet this month.</p>
            )}
          </section>
          <div className={s.teamWrap}>
            <section className={s.card}>
              <h2>Devices · {monthName(a.month)}</h2>
              {deviceRows.length ? <HBars rows={deviceRows} /> : <p className={s.muted}>No visits counted yet this month.</p>}
            </section>
            <section className={s.card}>
              <h2>Languages · {a.range} days</h2>
              {languageRows.length ? <HBars rows={languageRows} /> : <p className={s.muted}>No visits yet.</p>}
            </section>
          </div>
        </div>
      )}

      {sub === "games" && <GamesFunnel rows={games} range={a.range} />}

      {sub === "trends" && (
        <>
          <DayChart
            title="Games played per day"
            sub={`Games started, last ${a.range} days (UTC). Hover a bar for games finished.`}
            label="games"
            days={lastDays(a.range, a.perDay.traffic, (d, r) => ({ d, n: r?.starts ?? 0, extra: `${r?.finishes ?? 0} finished` }))}
          />
          <section className={s.card}>
            <h2>Month by month</h2>
            <p className={s.muted}>
              True unique visitors per calendar month{a.monthsSince ? `, counted since ${new Date(`${a.monthsSince}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" })}` : ""}.
            </p>
            {a.months.length ? (
              <div className={s.table}>
                <div className={`${s.tr} ${s.th} ${s.funnelRow}`}>
                  <span>Month</span>
                  <span>Unique visitors</span>
                  <span>Active players</span>
                  <span>Returning</span>
                </div>
                {a.months.map((m) => (
                  <div key={m.month} className={`${s.tr} ${s.funnelRow}`}>
                    <b>{monthName(m.month)}</b>
                    <span>{n0(m.visitors)}</span>
                    <span>
                      {n0(m.players)} <small className={s.dim}>{pctOf(m.players, m.visitors)}</small>
                    </span>
                    <span>
                      {n0(m.returning)} <small className={s.dim}>{pctOf(m.returning, m.visitors)}</small>
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className={s.muted}>Nothing counted yet.</p>
            )}
          </section>
        </>
      )}

      {sub === "sponsor" && (
        <>
          <section className={s.card}>
            <h2>Sponsor report</h2>
            <p className={s.muted}>A ready summary of this month&apos;s audience to paste into an email or deck, and the daily numbers as a spreadsheet.</p>
            <pre className={s.report}>{report()}</pre>
            <div className={s.actions}>
              <button
                type="button"
                className={s.btn}
                onClick={() => {
                  void navigator.clipboard.writeText(report()).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  });
                }}
              >
                {copied ? "Copied" : "Copy summary"}
              </button>
              <button type="button" className={s.btnGhost} onClick={csv}>
                Download daily CSV
              </button>
            </div>
          </section>
          <section className={s.card}>
            <h2>How these are counted</h2>
            <ul className={s.defs}>
              <li>
                <b>Unique visitor</b>: one browser on one device. Counted once per day and once per calendar month with an anonymous id (a hash of the connection that changes every day and
                every month and can&apos;t be traced back). No cookies, no IP addresses stored.
              </li>
              <li>
                <b>Active player</b>: a unique visitor who started at least one game. Guest accounts don&apos;t count, so one person on two devices isn&apos;t two players twice over.
              </li>
              <li>
                <b>Games played</b>: games started (and finished) on gamelake.com. Online games count once per player.
              </li>
              <li>
                <b>Returning</b>: a visitor this month who came on two or more different days.
              </li>
              <li>Bots and crawlers are left out. Games embedded on other sites are counted separately (Embedded plays).</li>
            </ul>
          </section>
        </>
      )}
    </>
  );
}

type FunnelRow = { page: string; views: number; starts: number; finishes: number };
const GAMES_PER_PAGE = 15;
const catLabel = (c: string) => (c ? c[0].toUpperCase() + c.slice(1) : "Other");

/** Games table: search, category chips, sort and pages, so it stays short however many games there are. */
function GamesFunnel({ rows, range }: { rows: FunnelRow[]; range: number }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("opened");
  const [page, setPage] = useState(0);
  const catOf = (id: string) => games.find((g) => g.id === id)?.category ?? "other";
  const cats = Array.from(new Set(rows.map((r) => catOf(r.page))));
  const noteOf = (r: FunnelRow) => (r.views >= 20 && r.starts / r.views < 0.4 ? "Low start rate" : r.starts >= 20 && r.finishes / r.starts < 0.25 ? "Few finish" : "");

  const needle = q.trim().toLowerCase();
  const rate = (a: number, b: number) => (b ? a / b : Infinity);
  const shown = rows
    .filter((r) => (cat === "all" || catOf(r.page) === cat) && (!needle || gameName(r.page).toLowerCase().includes(needle)))
    .sort((x, y) =>
      sort === "started"
        ? y.starts - x.starts
        : sort === "startRate"
          ? rate(x.starts, x.views) - rate(y.starts, y.views)
          : sort === "finishRate"
            ? rate(x.finishes, x.starts) - rate(y.finishes, y.starts)
            : y.views - x.views,
    );
  const pages = Math.max(1, Math.ceil(shown.length / GAMES_PER_PAGE));
  const at = Math.min(page, pages - 1);
  const slice = shown.slice(at * GAMES_PER_PAGE, (at + 1) * GAMES_PER_PAGE);

  return (
    <section className={s.card}>
      <h2>Games · last {range} days</h2>
      <p className={s.muted}>Page opened → game started → game finished. A low “started” share means the page doesn&apos;t pull people in; a low “finished” share means the game loses them.</p>
      <div className={s.toolbar}>
        <input
          type="search"
          placeholder={`Search ${rows.length} games`}
          aria-label="Search games"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(0);
          }}
        />
        <select
          aria-label="Sort games"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(0);
          }}
        >
          <option value="opened">Most opened</option>
          <option value="started">Most started</option>
          <option value="startRate">Lowest start rate</option>
          <option value="finishRate">Lowest finish rate</option>
        </select>
      </div>
      <div className={s.pills} role="group" aria-label="Category">
        {["all", ...cats].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => {
              setCat(c);
              setPage(0);
            }}
          >
            {c === "all" ? "All" : catLabel(c)} <small>{c === "all" ? rows.length : rows.filter((r) => catOf(r.page) === c).length}</small>
          </button>
        ))}
      </div>
      {slice.length ? (
        <div className={s.table}>
          <div className={`${s.tr} ${s.th} ${s.gamesRow}`}>
            <span>Game</span>
            <span>Opened</span>
            <span>Started</span>
            <span>Finished</span>
            <span>Note</span>
          </div>
          {slice.map((r) => {
            const note = noteOf(r);
            return (
              <div key={r.page} className={`${s.tr} ${s.gamesRow}`}>
                <span>
                  <b>{gameName(r.page)}</b> <small className={s.dim}>{catLabel(catOf(r.page))}</small>
                </span>
                <span>{n0(r.views)}</span>
                <span>
                  {n0(r.starts)} <small className={s.dim}>{shareOrTimes(r.starts, r.views)}</small>
                </span>
                <span>
                  {n0(r.finishes)} <small className={s.dim}>{shareOrTimes(r.finishes, r.starts)}</small>
                </span>
                <span>{note && <i className={s.noteTag}>{note}</i>}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className={s.muted}>No games match.</p>
      )}
      <div className={s.pager}>
        <span className={s.muted}>
          {shown.length ? `Showing ${at * GAMES_PER_PAGE + 1} to ${at * GAMES_PER_PAGE + slice.length} of ${shown.length}` : ""}
        </span>
        {pages > 1 && (
          <div className={s.pills}>
            <button type="button" aria-label="Previous page" disabled={at === 0} onClick={() => setPage(at - 1)}>
              ‹
            </button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} type="button" aria-pressed={i === at} aria-label={`Page ${i + 1}`} onClick={() => setPage(i)}>
                {i + 1}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={at === pages - 1} onClick={() => setPage(at + 1)}>
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/** Small flag image (public/flags, drawn the same on every device) with the country name for hover and screen readers. */
function Flag({ code }: { code?: string | null }) {
  if (!code || !/^[A-Za-z]{2}$/.test(code)) return null;
  let name = code.toUpperCase();
  try {
    name = new Intl.DisplayNames(["en"], { type: "region" }).of(name) ?? name;
  } catch {
    /* keep the code */
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/flags/${code.toLowerCase()}.svg`} alt={name} title={name} width={18} height={12} style={{ borderRadius: 2, verticalAlign: "-1px" }} />
  );
}

function PlayerList({ title, rows, empty }: { title: string; rows: PlayerRow[]; empty: string }) {
  return (
    <div>
      <h3 className={s.listTitle}>{title}</h3>
      {rows.length ? (
        <ul className={s.playerList}>
          {rows.map((p) => (
            <li key={p.id}>
              <span className={s.who}>
                {hatEmoji[p.hat] || <HopsBadge size={16} />} <b>{p.name}</b> <em>@{p.username}</em> <Flag code={p.country} />
              </span>
              <span>Level {p.level}</span>
              <span>{n0(p.plays)} games</span>
              <span className={s.dim}>{ago(p.seen_at)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.muted}>{empty}</p>
      )}
    </div>
  );
}

/* ---------------- Players ---------------- */

function Players({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [data, setData] = useState<{ rows: Player[]; total: number; emptyIdle?: number } | null>(null);
  const [note, setNote] = useState("");

  const load = useCallback(() => {
    api<{ rows: Player[]; total: number; emptyIdle?: number }>(`admin/players?${new URLSearchParams({ q, filter })}`)
      .then(setData)
      .catch(() => {});
  }, [q, filter]);
  useEffect(() => {
    const id = setTimeout(load, 250);
    return () => clearTimeout(id);
  }, [load]);

  return (
    <section className={s.card}>
      <div className={s.toolbar}>
        <input type="search" placeholder="Search name, username or ID" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search players" />
        <div className={s.pills}>
          {["all", "accounts", "guests", "empty", "banned"].map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === "empty" ? "Empty guests" : f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <p className={s.muted}>
        {data ? `${data.total.toLocaleString()} ${filter === "empty" ? "guests with no games" : "players"}` : "Loading…"}
        {filter === "all" && " · guests who never finished a game are under Empty guests"}
      </p>
      {filter === "empty" && !!data?.emptyIdle && (
        <p>
          <button
            type="button"
            className={s.linkBtn}
            onClick={() => {
              if (!window.confirm(`Remove ${data.emptyIdle} guests who never finished a game and haven't visited for 30+ days?`)) return;
              api<{ removed: number }>("admin/players/cleanup", { method: "POST" })
                .then((r) => {
                  setNote(`Removed ${r.removed.toLocaleString()} empty guests.`);
                  load();
                })
                .catch(() => setNote("Couldn't remove them."));
            }}
          >
            Remove {data.emptyIdle.toLocaleString()} empty guests (idle 30+ days)
          </button>
        </p>
      )}
      {note && <p className={s.muted}>{note}</p>}
      <div className={s.table}>
        <div className={`${s.tr} ${s.th}`}>
          <span>Player</span>
          <span>Level</span>
          <span>Games</span>
          <span>Last seen</span>
        </div>
        {data?.rows.map((p) => (
          <button key={p.id} type="button" className={s.tr} onClick={() => onOpen(p.id)}>
            <span className={s.who}>
              {hatEmoji[p.hat] || <HopsBadge size={16} />} <b>{p.name}</b>
              {p.username ? <em>@{p.username}</em> : <em className={s.dim}>guest</em>}
              <Flag code={p.country} />
              {!!p.banned && <i className={s.ban}>banned</i>}
            </span>
            <span>{p.level}</span>
            <span>{p.plays ?? 0}</span>
            <span>{ago(p.seen_at)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function PlayerDrawer({ id, onClose }: { id: string; onClose: () => void }) {
  const [d, setD] = useState<{ user: Player; scores: Score[] } | null>(null);
  const [activity, setActivity] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(() => {
    api<{ user: Player; scores: Score[] }>(`admin/players/${id}`)
      .then((r) => {
        setD(r);
        setName(r.user.name);
      })
      .catch(() => setMsg("Player not found."));
  }, [id]);
  useEffect(load, [load]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const patch = async (body: object, done: string) => {
    try {
      await api(`admin/players/${id}`, { method: "PATCH", body });
      setMsg(done);
      load();
    } catch (e) {
      setMsg(e instanceof ApiError ? e.code.replace(/_/g, " ") : "Failed");
    }
  };

  return (
    activity ? (
      <PersonDrawer who={`u:${id}`} onClose={() => setActivity(false)} />
    ) : (
    <div className={s.scrim} onClick={onClose}>
      <aside className={s.drawer} onClick={(e) => e.stopPropagation()} aria-label="Player">
        <button type="button" className={s.close} onClick={onClose} aria-label="Close">
          ✕
        </button>
        {!d ? (
          <p className={s.muted}>{msg || "Loading…"}</p>
        ) : (
          <>
            <h2>
              {hatEmoji[d.user.hat] || <HopsBadge size={16} />} {d.user.name}
            </h2>
            <p className={s.muted}>
              <Flag code={d.user.country} /> {d.user.username ? `@${d.user.username}` : "Guest"} · Level {d.user.level} · joined {ago(d.user.created_at)} · seen {ago(d.user.seen_at)}
              {!!d.user.banned && (
                <>
                  {" "}
                  · <i className={s.ban}>banned</i>
                </>
              )}
            </p>
            <form
              className={s.rename}
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                void patch({ name }, "Renamed.");
              }}
            >
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} aria-label="Nickname" />
              <button type="submit" className={s.btnGhost}>
                Rename
              </button>
            </form>
            <div className={s.actions}>
              <button type="button" className={s.btnGhost} onClick={() => setActivity(true)}>
                See activity
              </button>
              <button type="button" className={s.btnGhost} onClick={() => void patch({ resetName: true }, "Name reset.")}>
                Reset name
              </button>
              {d.user.banned ? (
                <button type="button" className={s.btnGhost} onClick={() => void patch({ banned: false }, "Unbanned.")}>
                  Unban
                </button>
              ) : (
                <button type="button" className={s.btnWarn} onClick={() => void patch({ banned: true }, "Banned and signed out. Hidden from leaderboards.")}>
                  Ban
                </button>
              )}
              <button
                type="button"
                className={s.btnDanger}
                onClick={() => {
                  if (window.confirm(`Delete ${d.user.name} and all their scores?`))
                    void api(`admin/players/${id}`, { method: "DELETE" })
                      .then(onClose)
                      .catch((e) => setMsg(e instanceof ApiError ? e.code.replace(/_/g, " ") : "Failed"));
                }}
              >
                Delete
              </button>
            </div>
            {msg && <p className={s.msg}>{msg}</p>}
            <h3>Recent games</h3>
            <ScoreList rows={d.scores} onDeleted={load} />
          </>
        )}
      </aside>
    </div>
    )
  );
}

/* ---------------- Scores ---------------- */

function ScoreList({ rows, onDeleted, onOpen }: { rows: Score[]; onDeleted: () => void; onOpen?: (id: string) => void }) {
  if (!rows.length) return <p className={s.muted}>No games yet.</p>;
  return (
    <div className={s.table}>
      {rows.map((r) => (
        <div key={r.id} className={`${s.tr} ${s.scoreRow}`}>
          <span className={s.who}>
            {r.won ? "✅" : "💧"} <b>{gameName(r.game)}</b> <em>{r.mode}</em>
          </span>
          {onOpen && r.user_id ? (
            <button type="button" className={s.linkBtn} onClick={() => onOpen(r.user_id!)}>
              {r.name}
              {!!r.banned && " (banned)"}
            </button>
          ) : (
            <span />
          )}
          <b>{r.score.toLocaleString()}</b>
          <span className={s.dim}>{ago(r.created_at)}</span>
          <button
            type="button"
            className={s.del}
            aria-label="Delete score"
            title="Delete score"
            onClick={() => {
              if (window.confirm("Delete this score?")) void api(`admin/scores/${r.id}`, { method: "DELETE" }).then(onDeleted);
            }}
          >
            🗑
          </button>
        </div>
      ))}
    </div>
  );
}

function Scores({ onOpen }: { onOpen: (id: string) => void }) {
  const [game, setGame] = useState("");
  const [sort, setSort] = useState("recent");
  const [rows, setRows] = useState<Score[] | null>(null);
  const load = useCallback(() => {
    api<{ rows: Score[] }>(`admin/scores?${new URLSearchParams({ game, sort })}`)
      .then((r) => setRows(r.rows))
      .catch(() => {});
  }, [game, sort]);
  useEffect(load, [load]);

  return (
    <section className={s.card}>
      <div className={s.toolbar}>
        <select value={game} onChange={(e) => setGame(e.target.value)} aria-label="Game">
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name.en}
            </option>
          ))}
        </select>
        <div className={s.pills}>
          <button type="button" aria-pressed={sort === "recent"} onClick={() => setSort("recent")}>
            Most recent
          </button>
          <button type="button" aria-pressed={sort === "top"} onClick={() => setSort("top")}>
            Highest
          </button>
        </div>
      </div>
      <p className={s.muted}>“Highest” is the quickest way to spot faked scores. Deleting a score removes it from every leaderboard.</p>
      {rows ? <ScoreList rows={rows} onDeleted={load} onOpen={onOpen} /> : <p className={s.muted}>Loading…</p>}
    </section>
  );
}

/* ---------------- Ads ---------------- */

function AdsPanel() {
  const [ads, setAds] = useState<Ads | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api<{ ads: Ads; slots: string[] }>("admin/ads")
      .then((r) => {
        setAds(r.ads);
        setSlots(r.slots);
      })
      .catch(() => {});
  }, []);
  if (!ads) return <p className={s.muted}>Loading…</p>;

  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = await api<{ ads: Ads }>("admin/ads", { method: "PUT", body: ads });
      setAds(r.ads);
      setMsg("Saved. The site picks up changes within a minute.");
    } catch (x) {
      setMsg(
        x instanceof ApiError && x.code === "bad_client"
          ? "Publisher ID should look like ca-pub-1234567890123456."
          : x instanceof ApiError && x.code === "bad_slot"
            ? "Ad unit IDs are numbers only."
            : "Couldn't save.",
      );
    }
  };

  return (
    <form className={s.card} onSubmit={save}>
      <label className={s.master}>
        <input type="checkbox" checked={ads.enabled} onChange={(e) => setAds({ ...ads, enabled: e.target.checked })} />
        <span>
          <b>Show ads on the site</b>
          <small>Master switch. Off hides every placement below.</small>
        </span>
      </label>
      <label className={s.field}>
        AdSense publisher ID
        <input value={ads.client} placeholder="ca-pub-1234567890123456" onChange={(e) => setAds({ ...ads, client: e.target.value })} />
      </label>
      <h3>Placements</h3>
      <div className={s.slots}>
        {slots.map((k) => (
          <div key={k} className={s.slot}>
            <label className={s.slotOn}>
              <input type="checkbox" checked={ads.slots[k]?.on ?? false} onChange={(e) => setAds({ ...ads, slots: { ...ads.slots, [k]: { ...ads.slots[k], on: e.target.checked } } })} />
              <span>
                <b>{SLOT_INFO[k]?.[0] ?? k}</b>
                <small>{SLOT_INFO[k]?.[1]}</small>
              </span>
            </label>
            <input
              className={s.slotId}
              value={ads.slots[k]?.id ?? ""}
              placeholder="Ad unit ID"
              aria-label={`${SLOT_INFO[k]?.[0] ?? k} ad unit ID`}
              onChange={(e) => setAds({ ...ads, slots: { ...ads.slots, [k]: { ...ads.slots[k], id: e.target.value } } })}
            />
          </div>
        ))}
      </div>
      <div className={s.actions}>
        <button type="submit" className={s.btn}>
          Save ad settings
        </button>
      </div>
      {msg && <p className={s.msg}>{msg}</p>}
    </form>
  );
}

/* ---------------- Contributions: translation fixes, bugs, ideas ---------------- */

type Contribution = {
  id: number;
  kind: string;
  status: string;
  approved: number;
  locale: string;
  target: string | null;
  ref: string | null;
  vote: string | null;
  text: string;
  original: string | null;
  current: string | null;
  mode: string | null;
  email: string | null;
  device: string | null;
  page: string | null;
  assignee: string | null;
  note: string | null;
  created_at: number;
  user_id: string | null;
  user_name: string | null;
  username: string | null;
};
const C_KINDS: [string, string][] = [
  ["translation", "Translations"],
  ["bug", "Bugs"],
  ["game_idea", "Game ideas"],
  ["correction", "Corrections"],
  ["idea", "Ideas"],
];
const C_STATUS: [string, string][] = [
  ["new", "New"],
  ["progress", "In progress"],
  ["done", "Done"],
  ["declined", "Won't do"],
];
const C_MODES = ["Alone", "Online with a friend", "Online with anyone", "On one phone together"];
const C_LANGS = ["es", "pt", "tr", "fr", "de", "en"];

function ContributionsPanel() {
  const [kind, setKind] = useState("translation");
  const [status, setStatus] = useState("new");
  const [lang, setLang] = useState("");
  const [rows, setRows] = useState<Contribution[] | null>(null);
  const [newBy, setNewBy] = useState<Record<string, number>>({});
  const [exportText, setExportText] = useState("");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const load = useCallback(() => {
    api<{ rows: Contribution[]; newByKind: Record<string, number> }>(`admin/contributions?${new URLSearchParams({ kind, status, lang })}`)
      .then((r) => {
        setRows(r.rows);
        setNewBy(r.newByKind);
      })
      .catch(() => {});
  }, [kind, status, lang]);
  useEffect(load, [load]);
  const patch = (id: number, body: Record<string, unknown>) => void api(`admin/contributions/${id}`, { method: "PATCH", body }).then(load);
  const showExport = () =>
    void api<{ fixes: Record<string, Record<string, string>> }>("admin/contributions/export").then((r) => setExportText(JSON.stringify(r.fixes, null, 2)));

  return (
    <section className={s.card}>
      <h2>Inbox</h2>
      <p className={s.muted}>
        Sent from the Contribute page and the flag button on game pages. Approving a translation fix only adds it to the export list below; nothing on the live site changes until it is applied to the locale files and deployed.
      </p>
      <div className={s.toolbar}>
        <div className={s.pills}>
          {C_KINDS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {label}
              {newBy[k] ? ` (${newBy[k]})` : ""}
            </button>
          ))}
        </div>
      </div>
      <div className={s.toolbar}>
        <div className={s.pills}>
          {[["", "All"] as [string, string], ...C_STATUS].map(([k, label]) => (
            <button key={k || "all"} type="button" aria-pressed={status === k} onClick={() => setStatus(k)}>
              {label}
            </button>
          ))}
        </div>
        <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">
          <option value="">All languages</option>
          {C_LANGS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        {kind === "translation" && (
          <button type="button" onClick={showExport}>
            Export approved fixes
          </button>
        )}
      </div>
      {exportText && (
        <div>
          <p className={s.muted}>Approved, not yet applied. Put these into the locale files by line id (ui:… is the dictionary, qs:game:n is a How-to-play card line), then mark each Done.</p>
          <textarea readOnly value={exportText} rows={Math.min(14, exportText.split("\n").length + 1)} style={{ width: "100%", fontFamily: "ui-monospace, monospace" }} aria-label="Approved fixes" />
          <div className={s.toolbar}>
            <button type="button" onClick={() => void navigator.clipboard?.writeText(exportText)}>
              Copy
            </button>
            <button type="button" onClick={() => setExportText("")}>
              Close
            </button>
          </div>
        </div>
      )}
      {!rows ? (
        <p className={s.muted}>Loading…</p>
      ) : rows.length === 0 ? (
        <p className={s.muted}>Nothing here.</p>
      ) : (
        <div className={s.table}>
          {rows.map((r) => (
            <article key={r.id} className={s.card} style={{ margin: "8px 0" }}>
              <h3>
                {r.kind === "translation" ? `${r.target} · ${r.ref}` : r.kind === "game_idea" ? r.ref : r.ref ?? C_KINDS.find((k) => k[0] === r.kind)?.[1]}{" "}
                <small className={s.muted}>
                  · {r.kind === "translation" ? (r.vote === "ok" ? "looks good" : "fix") : r.kind.replace("_", " ")} · {ago(r.created_at)}
                </small>
              </h3>
              {r.kind === "translation" && (
                <>
                  <p className={s.muted} style={{ margin: "4px 0" }}>Original: {r.original}</p>
                  <p className={s.muted} style={{ margin: "4px 0" }}>Current: {r.current}</p>
                  {r.vote === "fix" && <p style={{ whiteSpace: "pre-wrap", margin: "6px 0" }}><strong>Suggested:</strong> {r.text}</p>}
                </>
              )}
              {r.kind !== "translation" && <p style={{ whiteSpace: "pre-wrap", margin: "6px 0" }}>{r.text}</p>}
              {r.kind === "game_idea" && r.mode !== null && <p className={s.muted} style={{ margin: "4px 0" }}>Would play: {C_MODES[Number(r.mode)] ?? r.mode}</p>}
              <p className={s.muted} style={{ margin: "6px 0" }}>
                {r.username ? `${r.user_name} (@${r.username})` : "Anonymous"}
                {r.email && (
                  <>
                    {" · "}
                    <a href={`mailto:${r.email}`}>{r.email}</a>
                  </>
                )}
                {r.device && ` · ${r.device}`}
                {r.page && ` · ${r.page}`}
                {r.assignee && ` · assigned to ${r.assignee}`}
              </p>
              <div className={s.toolbar}>
                <select value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })} aria-label="Status">
                  {C_STATUS.map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
                {r.status === "new" && (
                  <button type="button" onClick={() => patch(r.id, { approve: true })}>
                    {r.kind === "translation" && r.vote === "fix" ? "Approve and queue for site" : "Start"}
                  </button>
                )}
                {r.status !== "done" && r.status !== "declined" && (
                  <button type="button" onClick={() => patch(r.id, { status: "done" })}>
                    Mark done
                  </button>
                )}
                {r.status !== "declined" && (
                  <button type="button" onClick={() => patch(r.id, { status: "declined" })}>
                    Won&apos;t do
                  </button>
                )}
                <button type="button" onClick={() => patch(r.id, { assign: true })}>
                  Assign to me
                </button>
                <button
                  type="button"
                  className={s.del}
                  aria-label="Delete contribution"
                  title="Delete contribution"
                  onClick={() => {
                    if (window.confirm("Delete this contribution?")) void api(`admin/contributions/${r.id}`, { method: "DELETE" }).then(load);
                  }}
                >
                  🗑
                </button>
              </div>
              <div className={s.toolbar}>
                <input
                  value={notes[r.id] ?? r.note ?? ""}
                  onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))}
                  placeholder="Internal note"
                  aria-label="Internal note"
                  maxLength={600}
                  style={{ flex: 1, minWidth: 180 }}
                />
                <button type="button" onClick={() => patch(r.id, { note: notes[r.id] ?? r.note ?? "" })}>
                  Save note
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------------- Developers: game submissions and embeds ---------------- */

type Submission = {
  id: number;
  name: string;
  email: string;
  title: string;
  description: string;
  play_url: string;
  source_url: string | null;
  category: string;
  languages: string;
  locale: string;
  status: string;
  created_at: number;
};
const STATUSES = ["new", "reviewing", "accepted", "declined"];

function DevelopersPanel() {
  const [status, setStatus] = useState("");
  const [rows, setRows] = useState<Submission[] | null>(null);
  const load = useCallback(() => {
    api<{ rows: Submission[] }>(`admin/submissions?${new URLSearchParams({ status })}`)
      .then((r) => setRows(r.rows))
      .catch(() => {});
  }, [status]);
  useEffect(load, [load]);
  const setRowStatus = (id: number, st: string) => void api(`admin/submissions/${id}`, { method: "PATCH", body: { status: st } }).then(load);

  return (
    <>
      <section className={s.card}>
        <h2>Game submissions</h2>
        <p className={s.muted}>Sent from the For developers page. Play the build, then reply by email if it&apos;s a fit. Never run a submitted build on gamelake.com without reviewing and rebuilding it.</p>
        <div className={s.toolbar}>
          <div className={s.pills}>
            {["", ...STATUSES].map((st) => (
              <button key={st || "all"} type="button" aria-pressed={status === st} onClick={() => setStatus(st)}>
                {st ? st[0].toUpperCase() + st.slice(1) : "All"}
              </button>
            ))}
          </div>
        </div>
        {!rows ? (
          <p className={s.muted}>Loading…</p>
        ) : rows.length === 0 ? (
          <p className={s.muted}>No submissions yet.</p>
        ) : (
          <div className={s.table}>
            {rows.map((r) => (
              <article key={r.id} className={s.card} style={{ margin: "8px 0" }}>
                <h3>
                  {r.title} <small className={s.muted}>· {r.category} · {r.languages} · {ago(r.created_at)}</small>
                </h3>
                <p style={{ whiteSpace: "pre-wrap", margin: "6px 0" }}>{r.description}</p>
                <p className={s.muted} style={{ margin: "6px 0" }}>
                  {r.name} · <a href={`mailto:${r.email}`}>{r.email}</a> ·{" "}
                  <a href={r.play_url} target="_blank" rel="noopener noreferrer nofollow">
                    Playable build ↗
                  </a>
                  {r.source_url && (
                    <>
                      {" · "}
                      <a href={r.source_url} target="_blank" rel="noopener noreferrer nofollow">
                        Source ↗
                      </a>
                    </>
                  )}
                </p>
                <div className={s.toolbar}>
                  <select value={r.status} onChange={(e) => setRowStatus(r.id, e.target.value)} aria-label="Status">
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className={s.del}
                    aria-label="Delete submission"
                    title="Delete submission"
                    onClick={() => {
                      if (window.confirm("Delete this submission?")) void api(`admin/submissions/${r.id}`, { method: "DELETE" }).then(load);
                    }}
                  >
                    🗑
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <EmbedSites />
    </>
  );
}

/* ---------------- Developers: sites that embed our games ---------------- */

type EmbedSite = {
  site: string;
  hosts: string[];
  first_seen: number;
  last_seen: number;
  loads: number;
  loads30: number;
  viewers30: number;
  archived_at: number | null;
  games: { game: string; first_seen: number; last_seen: number; loads: number; loads30: number }[];
};
type EmbedBlockRow = { host: string; reason: string; created_at: number };
type Embeds = {
  sites: EmbedSite[];
  blocks: EmbedBlockRow[];
  perGame: { game: string; n: number; viewers: number }[];
  unknown: { loads: number; viewers: number };
  totals: { loads: number; viewers: number };
  now: number;
  activeDays: number;
};

const fmtDate = (t: number) => new Date(t * 1000).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" });
const blockFor = (blocks: EmbedBlockRow[], site: string) => blocks.find((b) => site === b.host || site.endsWith(`.${b.host}`) || b.host.endsWith(`.${site}`));

function EmbedSites() {
  const [data, setData] = useState<Embeds | null>(null);
  const [domain, setDomain] = useState("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const load = useCallback(() => {
    api<Embeds>("admin/embeds")
      .then(setData)
      .catch(() => {});
  }, []);
  useEffect(load, [load]);

  const block = async (host: string, why: string) => {
    try {
      const r = await api<{ host: string }>("admin/embeds/blocks", { method: "POST", body: { host, reason: why } });
      setMsg(`Blocked ${r.host}. Its embeds show “play it on GameLake” within a minute.`);
      load();
      return true;
    } catch (e) {
      setMsg(e instanceof ApiError && e.code === "own_site" ? "That’s GameLake itself." : "Couldn’t block that: check the domain.");
      return false;
    }
  };
  const unblock = (host: string) =>
    void api("admin/embeds/blocks", { method: "DELETE", body: { host } }).then(() => {
      setMsg(`Unblocked ${host}.`);
      load();
    });
  const archive = (site: string, archived: boolean) => void api("admin/embeds/sites", { method: "PUT", body: { site, archived } }).then(load);
  const askBlock = (site: string) => {
    const why = window.prompt(`Block ${site} (and its subdomains) from embedding GameLake games?\nReason (only you see it):`, "");
    if (why !== null) void block(site, why);
  };
  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (domain.trim() && (await block(domain.trim(), reason.trim()))) {
      setDomain("");
      setReason("");
    }
  };

  if (!data) return <section className={s.card}><h2>Embeds</h2><p className={s.muted}>Loading…</p></section>;

  const activeSince = data.now - data.activeDays * 86_400;
  const archived = (x: EmbedSite) => x.archived_at != null && x.archived_at >= x.last_seen;
  const visible = data.sites.filter((x) => !blockFor(data.blocks, x.site) && !archived(x));
  const active = visible.filter((x) => x.last_seen >= activeSince).sort((a, b) => b.loads30 - a.loads30 || b.last_seen - a.last_seen);
  const past = visible.filter((x) => x.last_seen < activeSince).sort((a, b) => b.last_seen - a.last_seen);
  const hidden = data.sites.filter((x) => !blockFor(data.blocks, x.site) && archived(x));

  const row = (x: EmbedSite, kind: "active" | "past" | "archived") => (
    <div key={x.site} className={s.siteRow}>
      <div className={s.siteMain}>
        <b>{x.site}</b>
        {x.hosts.some((h) => h !== x.site) && <small className={s.dim}> {x.hosts.filter((h) => h !== x.site).join(", ")}</small>}
        <div className={s.chips}>
          {x.games.map((g) => (
            <span key={g.game} title={`First seen ${fmtDate(g.first_seen)} · last seen ${fmtDate(g.last_seen)} · ${g.loads.toLocaleString()} loads in all`}>
              {gameName(g.game)}
            </span>
          ))}
        </div>
      </div>
      <div className={s.siteNums}>
        <span>
          <b>{x.loads30.toLocaleString()}</b> {x.loads30 === 1 ? "load" : "loads"} · <b>{x.viewers30.toLocaleString()}</b> {x.viewers30 === 1 ? "viewer" : "viewers"} <small className={s.dim}>30 d</small>
        </span>
        <small className={s.dim}>
          {kind === "active" ? `last seen ${ago(x.last_seen)}` : `last seen ${fmtDate(x.last_seen)}`} · since {fmtDate(x.first_seen)}
        </small>
      </div>
      <div className={s.siteActions}>
        {kind === "archived" ? (
          <button type="button" className={s.btnGhost} onClick={() => archive(x.site, false)}>
            Restore
          </button>
        ) : (
          <button type="button" className={s.btnGhost} onClick={() => archive(x.site, true)} title="Hide from these lists until the site loads a game again">
            Archive
          </button>
        )}
        <button type="button" className={s.btnDanger} onClick={() => askBlock(x.site)}>
          Block
        </button>
      </div>
    </div>
  );

  return (
    <section className={s.card}>
      <h2>Embeds</h2>
      <p className={s.muted}>
        Sites that put our games in an iframe, grouped by domain (www., m. and subdomains count as one site). A load is every time the frame opens; viewers are unique per day
        (an anonymous id that changes daily: no cookies, no stored IP), summed over the days.
      </p>
      <div className={s.tiles}>
        <div className={s.tile}>
          <span>Active sites</span>
          <b>{active.length}</b>
          <small>seen in the last {data.activeDays} days</small>
        </div>
        <div className={s.tile}>
          <span>Loads · 30 days</span>
          <b>{data.totals.loads.toLocaleString()}</b>
        </div>
        <div className={s.tile}>
          <span>Viewers · 30 days</span>
          <b>{data.totals.viewers.toLocaleString()}</b>
          <small>unique per day</small>
        </div>
        <div className={s.tile}>
          <span>Hidden site</span>
          <b>{data.unknown.loads.toLocaleString()}</b>
          <small>loads from pages that hide their address</small>
        </div>
      </div>

      <h3 className={s.subhead}>Active · seen in the last {data.activeDays} days</h3>
      {active.length ? <div className={s.table}>{active.map((x) => row(x, "active"))}</div> : <p className={s.muted}>No site has loaded a game this week.</p>}

      <h3 className={s.subhead}>Past · not seen for {data.activeDays}+ days</h3>
      <p className={s.muted}>Most of these took the embed down. They move back to Active if they load a game again.</p>
      {past.length ? <div className={s.table}>{past.map((x) => row(x, "past"))}</div> : <p className={s.muted}>None.</p>}

      <h3 className={s.subhead}>Blocked</h3>
      <p className={s.muted}>Blocked sites (and their subdomains) get a “This game can’t be shown on this site — play it on GameLake” page instead of the game.</p>
      <form className={s.toolbar} onSubmit={submit}>
        <input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="Block a domain, e.g. example.com" aria-label="Domain to block" />
        <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason (optional)" aria-label="Reason" maxLength={200} />
        <button type="submit" className={s.btnWarn} disabled={!domain.trim()}>
          Block
        </button>
      </form>
      {msg && <p className={s.msg} role="status">{msg}</p>}
      {data.blocks.length ? (
        <div className={s.table}>
          {data.blocks.map((b) => {
            const seen = data.sites.filter((x) => x.site === b.host || x.site.endsWith(`.${b.host}`) || b.host.endsWith(`.${x.site}`));
            return (
              <div key={b.host} className={s.siteRow}>
                <div className={s.siteMain}>
                  <b>{b.host}</b> <i className={s.ban}>blocked</i>
                  {b.reason && <div className={s.dim}>{b.reason}</div>}
                </div>
                <div className={s.siteNums}>
                  <small className={s.dim}>
                    blocked {fmtDate(b.created_at)}
                    {seen.length ? ` · last embed load ${fmtDate(Math.max(...seen.map((x) => x.last_seen)))}` : ""}
                  </small>
                </div>
                <div className={s.siteActions}>
                  <button type="button" className={s.btnGhost} onClick={() => unblock(b.host)}>
                    Unblock
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className={s.muted}>No blocked sites.</p>
      )}

      {hidden.length > 0 && (
        <details className={s.archived}>
          <summary>Archived ({hidden.length})</summary>
          <div className={s.table}>{hidden.map((x) => row(x, "archived"))}</div>
        </details>
      )}

      {data.perGame.length > 0 && (
        <>
          <h3 className={s.subhead}>By game · 30 days</h3>
          <HBars rows={data.perGame.map((g) => ({ label: gameName(g.game), n: g.n, sub: `${g.viewers.toLocaleString()} ${g.viewers === 1 ? "viewer" : "viewers"}` }))} />
        </>
      )}
    </section>
  );
}

/* ---------------- Team: admins and moderators ---------------- */

type TeamMember = { id: string; username: string | null; name: string; role: "admin" | "moderator"; perms: string[]; since: number; seen: number };
type TeamInfo = { owners: string[]; perms: string[]; you: { id: string; role: string; perms: string[] }; rows: TeamMember[] };

const TEAM_ERRORS: Record<string, string> = {
  no_such_user: "No player has that username. Use \"New account\" to create one.",
  username_taken: "That username is taken. Pick another, or add the existing player instead.",
  already_staff: "That player is already on the team.",
  is_owner: "That's an owner (set in ADMIN_USERNAMES); owners already have full access.",
  bad_username: "Usernames are 3–20 letters, numbers or underscores.",
  bad_password: "Passwords need at least 8 characters.",
  perm_not_yours: "You can only give out permissions you have yourself.",
  not_yourself: "You can't change your own access.",
  user_banned: "That player is banned. Unban them first.",
};
const teamError = (x: unknown) => (x instanceof ApiError && TEAM_ERRORS[x.code]) || "Couldn't save.";

/** Moderators start with the day-to-day tools; admins with everything except managing the team. */
const ROLE_PRESET: Record<"admin" | "moderator", string[]> = {
  moderator: ["players", "scores", "contributions"],
  admin: ["overview", "players", "scores", "contributions", "developers", "ads", "sponsors"],
};

function PermBoxes({ all, value, mine, onChange }: { all: string[]; value: string[]; mine: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className={s.perms}>
      {all.map((p) => (
        <label key={p} className={s.perm} data-off={!mine.includes(p) || undefined}>
          <input
            type="checkbox"
            checked={value.includes(p)}
            disabled={!mine.includes(p)}
            onChange={(e) => onChange(e.target.checked ? [...value, p] : value.filter((x) => x !== p))}
          />
          <span>
            <b>{PERM_INFO[p]?.[0] ?? p}</b>
            <small>{PERM_INFO[p]?.[1]}</small>
          </span>
        </label>
      ))}
    </div>
  );
}

function TeamPanel() {
  const [info, setInfo] = useState<TeamInfo | null>(null);
  const [mode, setMode] = useState<"existing" | "new">("existing");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "moderator">("moderator");
  const [perms, setPerms] = useState<string[]>(ROLE_PRESET.moderator);
  const [msg, setMsg] = useState("");
  const [editing, setEditing] = useState<string | null>(null);

  const load = useCallback(() => {
    api<TeamInfo>("admin/staff").then(setInfo).catch(() => setMsg("Couldn't load the team."));
  }, []);
  useEffect(load, [load]);
  if (!info) return <p className={s.muted}>{msg || "Loading…"}</p>;
  const mine = info.you.role === "owner" ? info.perms : info.you.perms;
  const pickRole = (r: "admin" | "moderator") => {
    setRole(r);
    setPerms(ROLE_PRESET[r].filter((p) => mine.includes(p)));
  };

  const add = async (e: FormEvent) => {
    e.preventDefault();
    setMsg("");
    try {
      await api(mode === "new" ? "admin/staff/new" : "admin/staff", { method: "POST", body: { username, password: mode === "new" ? password : undefined, role, perms } });
      setMsg(mode === "new" ? `Created ${username}. Share the password with them privately; they can sign in right away.` : `${username} is now a ${role}.`);
      setUsername("");
      setPassword("");
      load();
    } catch (x) {
      setMsg(teamError(x));
    }
  };

  return (
    <div className={s.teamWrap}>
      <section className={s.card}>
        <h3>Members</h3>
        <p className={s.muted}>
          Owners: <b>{info.owners.join(", ") || "none"}</b> (full access, set in the ADMIN_USERNAMES setting).
        </p>
        {info.rows.length === 0 ? (
          <p className={s.muted}>No admins or moderators yet.</p>
        ) : (
          <ul className={s.teamList}>
            {info.rows.map((m) => (
              <TeamRow key={m.id} m={m} all={info.perms} mine={mine} you={info.you.id} open={editing === m.id} onOpen={() => setEditing(editing === m.id ? null : m.id)} onSaved={load} />
            ))}
          </ul>
        )}
      </section>

      <form className={s.card} onSubmit={add}>
        <h3>Add to the team</h3>
        <div className={s.pills} role="group" aria-label="Who">
          <button type="button" aria-pressed={mode === "existing"} onClick={() => setMode("existing")}>
            Existing player
          </button>
          <button type="button" aria-pressed={mode === "new"} onClick={() => setMode("new")}>
            New account
          </button>
        </div>
        <label className={s.field}>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="off" required minLength={3} maxLength={20} />
        </label>
        {mode === "new" && (
          <label className={s.field}>
            Password (at least 8 characters)
            <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required minLength={8} />
          </label>
        )}
        <div className={s.pills} role="group" aria-label="Role">
          <button type="button" aria-pressed={role === "moderator"} onClick={() => pickRole("moderator")}>
            Moderator
          </button>
          <button type="button" aria-pressed={role === "admin"} onClick={() => pickRole("admin")}>
            Admin
          </button>
        </div>
        <PermBoxes all={info.perms} value={perms} mine={mine} onChange={setPerms} />
        <div className={s.actions}>
          <button type="submit" className={s.btn}>
            {mode === "new" ? "Create account" : "Add to team"}
          </button>
        </div>
        {msg && <p className={s.msg}>{msg}</p>}
      </form>
    </div>
  );
}

function TeamRow({ m, all, mine, you, open, onOpen, onSaved }: { m: TeamMember; all: string[]; mine: string[]; you: string; open: boolean; onOpen: () => void; onSaved: () => void }) {
  const [role, setRole] = useState(m.role);
  const [perms, setPerms] = useState(m.perms);
  const [msg, setMsg] = useState("");
  const canManage = m.id !== you && m.perms.every((p) => mine.includes(p));
  const save = async () => {
    try {
      await api(`admin/staff/${m.id}`, { method: "PATCH", body: { role, perms } });
      setMsg("Saved.");
      onSaved();
    } catch (x) {
      setMsg(teamError(x));
    }
  };
  const remove = async () => {
    if (!confirm(`Remove ${m.username ?? m.name} from the team? They keep their player account.`)) return;
    try {
      await api(`admin/staff/${m.id}`, { method: "DELETE" });
      onSaved();
    } catch (x) {
      setMsg(teamError(x));
    }
  };
  return (
    <li className={s.teamRow}>
      <div className={s.teamHead}>
        <span>
          <b>{m.username ?? m.name}</b> <span className={s.roleTag}>{m.role}</span>
          <small className={s.muted}> {m.perms.map((p) => PERM_INFO[p]?.[0] ?? p).join(" · ") || "no sections"}</small>
        </span>
        {canManage && (
          <button type="button" className={s.btnGhost} onClick={onOpen}>
            {open ? "Close" : "Edit"}
          </button>
        )}
      </div>
      {open && canManage && (
        <div className={s.teamEdit}>
          <div className={s.pills} role="group" aria-label="Role">
            <button type="button" aria-pressed={role === "moderator"} onClick={() => setRole("moderator")}>
              Moderator
            </button>
            <button type="button" aria-pressed={role === "admin"} onClick={() => setRole("admin")}>
              Admin
            </button>
          </div>
          <PermBoxes all={all} value={perms} mine={mine} onChange={setPerms} />
          <div className={s.actions}>
            <button type="button" className={s.btn} onClick={save}>
              Save
            </button>
            <button type="button" className={s.btnDanger} onClick={remove}>
              Remove from team
            </button>
          </div>
          {msg && <p className={s.msg}>{msg}</p>}
        </div>
      )}
    </li>
  );
}

/* ---------------- Sponsors: buttons, logos, looks, card backs ---------------- */

type SponsorJigsawRow = { id: string; title: string; url: string; on: boolean; v: number; dates?: string[] };
type SponsorState = {
  buttons: Record<string, { on: boolean; label: string; url: string; tag?: string }>;
  backs: Record<string, number>;
  /** Old backdrop pictures (no longer shown): only listed so they can be deleted. */
  bgs?: Record<string, number>;
  logos?: Record<string, number>;
  looks?: Record<string, SponsorLook>;
  jigsaw: SponsorJigsawRow[];
};
/** Where each game shows the sponsor logo besides the end card (shown in the editor so admins know what it does). */
const LOGO_SPOTS: Record<string, string> = {
  drawtogether: "faintly in the bottom corner of the paper, under the paint (not on saved pictures)",
  ludo: "faintly in the middle of the board",
  mancala: "faintly in the middle of the board",
  checkers: "faintly in the middle of the board",
  connect4: "faintly in the middle of the board",
  reversi: "faintly in the middle of the board",
  tictactoe: "faintly in the middle of the board",
  mahjong: "in the middle of the board, under the tiles (it shows as the tiles clear)",
  airhockey: "in the centre circle of the table",
  pingpong: "on each half of the table",
  minigolf: "on a billboard by the course",
  rooftop: "on the spinning billboards beside the roofs",
  rivercrossing: "on the water, between the two banks",
  pinball: "on the bumpers",
  snake: "as the bonus item",
  brickbreaker: "on the golden bonus brick",
  bubbleshooter: "on a bubble in the top row",
  scramble: "faintly behind the letters",
  groups: "faintly behind the word tiles",
  hearts: "faintly in the middle of the table",
  crazyeights: "faintly in the middle of the table, behind the stock and the pile",
  spades: "faintly in the middle of the table",
  belote: "faintly in the middle of the table, under the trick and the turned card",
  batak: "faintly in the middle of the table",
  pinochle: "faintly in the middle of the table, under the trick",
  pyramid: "faintly behind the pyramid",
  chinesecheckers: "faintly in the middle of the star",
  farkle: "on the felt of the dice tray, under the dice",
  okey: "faintly in the middle of the table, behind the stack and the indicator",
  wordladder: "faintly behind the ladder",
  memory: "in the middle of every card back (it takes the lily pad's place)",
  shutthebox: "inside the wooden box, printed on the green felt under the dice",
  hangman: "in a chalk frame in the top corner of the wooden chalkboard (it takes the chalk sun's place)",
  golf: "faintly behind the seven columns",
  tripeaks: "faintly behind the three peaks",
  backgammon: "faintly in the middle of the left half of the board",
  yatzy: "on the felt of the dice tray, under the dice",
  dotsandboxes: "faintly in the middle of the grid, under the lines and boxes",
  morris: "faintly in the middle square of the board, under the pieces",
  truco: "faintly in the middle of the felt table",
  burraco: "faintly in the middle of the felt table, under the melds",
  scala40: "faintly in the middle of the felt table, under the melds",
  machiavelli: "faintly in the middle of the felt table, under the melds",
  briscola: "faintly in the middle of the felt, under the trick",
  scopa: "faintly in the middle of the felt, under the table cards",
  tressette: "faintly in the middle of the felt, under the trick",
  klaverjassen: "faintly in the middle of the baize, under the trick",
  toepen: "faintly in the middle of the bar table, under the beer-mat stake",
  plump: "faintly in the middle of the table, under the trick",
  cribbage: "faintly in the middle of the cribbage board, under the holes and pegs",
};
const SPONSOR_ERRORS: Record<string, string> = {
  bad_url: "Links must start with https:// (or http://).",
  need_label_and_url: "A button that's on needs a label and a link.",
  bad_image: "Use a PNG, JPG or WebP picture.",
  need_title: "Give the picture a caption (the sponsor's name works).",
  too_many: "That's the limit of 40 sponsor puzzles. Remove one first.",
  bad_dates: "Use dates like 2026-12-25 (up to 120).",
  bad_color: "Colours are hex codes like #1f6f8b.",
  need_table_base: "The table's second colour needs a base colour too.",
  low_contrast: `The accent needs at least ${ACCENT_MIN}:1 contrast against the dark card colour (${ACCENT_BASE}), or buttons and highlights in it get hard to see. Pick a lighter or brighter colour.`,
};
const sponsorError = (x: unknown) => (x instanceof ApiError && SPONSOR_ERRORS[x.code]) || "Couldn't save.";

/** Shrink a logo to fit inside max×max, keeping its shape and its transparency (no crop, no background). */
async function fitLogo(file: File, max = 512): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = url;
    });
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.width * k));
    c.height = Math.max(1, Math.round(img.height * k));
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    const webp = c.toDataURL("image/webp", 0.9);
    return webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Crop a picture to W×H (cover) and shrink it, so it looks right in place and loads fast. */
async function fitPicture(file: File, W: number, H: number): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = url;
    });
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d")!;
    const k = Math.max(W / img.width, H / img.height);
    const w = img.width * k;
    const h = img.height * k;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    const webp = c.toDataURL("image/webp", 0.86);
    return webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/jpeg", 0.86);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function SponsorsPanel() {
  const [v, setV] = useState<SponsorState | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  useEffect(() => {
    api<SponsorState>("admin/sponsors").then(setV).catch(() => {});
  }, []);
  if (!v) return <p className={s.muted}>Loading…</p>;
  const list = games.filter((g) => !filter || g.name.en.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className={s.teamWrap}>
    <SponsorJigsaw v={v} onSaved={setV} />
    <div className={s.card}>
      <h3>Sponsors per game</h3>
      <p className={s.muted}>
        Per game: a sponsor button under the game; a logo (on the end card of every game with an optional short line and a Visit link, plus a spot in the game itself on many); a
        &quot;Presented by&quot; chip with the logo in the game&apos;s top bar; a branded table (the board&apos;s colours); an accent colour for the game&apos;s buttons and highlights; and for card
        games and Dominoes a sponsor picture on the card or tile backs. Shown on gamelake.com only (games embedded on other sites keep the normal look). Changes reach players within a
        minute.
      </p>
      <div className={s.toolbar}>
        <input placeholder="Find a game" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Find a game" />
      </div>
      <ul className={s.teamList}>
        {list.map((g) => {
          const b = v.buttons[g.id];
          const look = v.looks?.[g.id];
          const isCards = g.category === "cards" || g.id === "dominoes";
          return (
            <li key={g.id} className={s.teamRow}>
              <div className={s.teamHead}>
                <span>
                  <b>{g.name.en}</b>{" "}
                  {b?.on && <span className={s.roleTag}>Button on</span>} {v.logos?.[g.id] ? <span className={s.roleTag}>Logo</span> : null}{" "}
                  {look?.chip && v.logos?.[g.id] ? <span className={s.roleTag}>Chip</span> : null} {look?.from ? <span className={s.roleTag}>Table</span> : null}{" "}
                  {look?.accent ? <span className={s.roleTag}>Accent</span> : null} {look?.line ? <span className={s.roleTag}>End line</span> : null}{" "}
                  {isCards && v.backs[g.id] ? <span className={s.roleTag}>{g.id === "dominoes" ? "Tile back" : "Card back"}</span> : null}
                </span>
                <button type="button" className={s.btnGhost} onClick={() => setOpen(open === g.id ? null : g.id)}>
                  {open === g.id ? "Close" : "Edit"}
                </button>
              </div>
              {open === g.id && <SponsorEditor gameId={g.id} cards={isCards} v={v} onSaved={setV} />}
            </li>
          );
        })}
      </ul>
    </div>
    </div>
  );
}

function SponsorEditor({ gameId, cards, v, onSaved }: { gameId: string; cards: boolean; v: SponsorState; onSaved: (v: SponsorState) => void }) {
  const cur = v.buttons[gameId] ?? { on: false, label: "", url: "" };
  const [on, setOn] = useState(cur.on);
  const [label, setLabel] = useState(cur.label);
  const [tag, setTag] = useState(cur.tag ?? "");
  const [url, setUrl] = useState(cur.url);
  const [pic, setPic] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const saveButton = async (e: FormEvent) => {
    e.preventDefault();
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}`, { method: "PUT", body: { on, label, url, tag } }));
      setMsg("Saved.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const upload = async () => {
    if (!pic) return;
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}/back`, { method: "PUT", body: { image: pic } }));
      setPic(null);
      setMsg(tile ? "Tile back saved." : "Card back saved.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const removeBack = async () => {
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}/back`, { method: "DELETE" }));
      setMsg(tile ? "Tile back removed: the normal GameLake back is back." : "Card back removed: the normal GameLake back is back.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const ver = v.backs[gameId];
  const tile = gameId === "dominoes";
  return (
    <div className={s.teamEdit}>
      <form onSubmit={saveButton} className={s.teamEdit}>
        <label className={s.master}>
          <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
          <span>
            <b>Show a sponsor button under this game</b>
            <small>Opens the link in a new tab, marked as sponsored.</small>
          </span>
        </label>
        <label className={s.field}>
          Small text above the label (up to 30 characters, optional)
          <input value={tag} maxLength={30} onChange={(e) => setTag(e.target.value)} placeholder="Sponsored by" />
          <small className={s.muted}>Shown as typed, in every language. Left empty, it says &quot;Sponsored&quot; in the page&apos;s language.</small>
        </label>
        <label className={s.field}>
          Button label (up to 40 characters)
          <input value={label} maxLength={40} onChange={(e) => setLabel(e.target.value)} placeholder="Visit our sponsor" />
        </label>
        <label className={s.field}>
          Link
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" inputMode="url" />
        </label>
        <div className={s.actions}>
          <button type="submit" className={s.btn}>
            Save button
          </button>
        </div>
      </form>
      <PicturePart
        title="Logo"
        hint={`Shown on the end card of this game ("${tag || "Presented by"}" above it, then the end-card line and a Visit link to the button's link)${LOGO_SPOTS[gameId] ? `, ${LOGO_SPOTS[gameId]}` : ""}, and in the "Presented by" chip when that's on. A PNG or WebP with a transparent background works best; it keeps its shape.`}
        w={512}
        h={512}
        logo
        current={v.logos?.[gameId] ? `/api/sponsor-art/logo:${gameId}?v=${v.logos[gameId]}` : null}
        path={`admin/sponsors/${gameId}/logo`}
        onSaved={onSaved}
      />
      <LookPart gameId={gameId} tag={tag} hasLogo={!!v.logos?.[gameId]} v={v} onSaved={onSaved} />
      {v.bgs?.[gameId] ? <OldBackdrop gameId={gameId} onSaved={onSaved} /> : null}
      {cards && (
        <div className={s.teamEdit}>
          <b>{tile ? "Tile back" : "Card back"}</b>
          <div className={s.backRow}>
            {(pic || ver) && (
              // eslint-disable-next-line @next/next/no-img-element -- preview of an upload
              <img className={s.backPreview} src={pic ?? `/api/sponsor-back/${gameId}?v=${ver}`} alt={tile ? "Sponsor tile back" : "Sponsor card back"} width={90} height={126} />
            )}
            <div className={s.teamEdit}>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                aria-label={tile ? "Choose a tile back picture" : "Choose a card back picture"}
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) setPic(await (tile ? fitPicture(f, 252, 504) : fitPicture(f, 360, 504)).catch(() => null));
                }}
              />
              <small className={s.muted}>
                {tile
                  ? "Cropped to tile shape (1:2, upright; lying tiles turn it). Shown on face-down dominoes (the boneyard and the other hand), inside the tile's border. A simple logo on a plain background reads best."
                  : "Cropped to card shape (5:7). A simple logo on a plain background reads best on small cards."}
              </small>
              <div className={s.actions}>
                <button type="button" className={s.btn} onClick={upload} disabled={!pic}>
                  {tile ? "Use this tile back" : "Use this card back"}
                </button>
                {ver ? (
                  <button type="button" className={s.btnDanger} onClick={removeBack}>
                    {tile ? "Remove tile back" : "Remove card back"}
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
      {msg && <p className={s.msg}>{msg}</p>}
    </div>
  );
}

/** One colour of a sponsor look: a picker plus its hex code; empty means not used. */
function ColorField({ label, hint, value, fallback, onChange }: { label: string; hint: string; value: string; fallback: string; onChange: (v: string) => void }) {
  return (
    <div className={s.field}>
      <span>{label}</span>
      <div className={s.colorRow}>
        <input type="color" value={cleanHex(value) ?? fallback} onChange={(e) => onChange(e.target.value)} aria-label={`${label}: pick a colour`} />
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="not used" aria-label={`${label}: hex code`} maxLength={7} spellCheck={false} />
        {value ? (
          <button type="button" className={s.btnGhost} onClick={() => onChange("")}>
            Clear
          </button>
        ) : null}
      </div>
      <small className={s.muted}>{hint}</small>
    </div>
  );
}

/** A game sponsor's look: "Presented by" chip, branded table colours, accent colour and the end-card line. */
function LookPart({ gameId, tag, hasLogo, v, onSaved }: { gameId: string; tag: string; hasLogo: boolean; v: SponsorState; onSaved: (v: SponsorState) => void }) {
  const cur = v.looks?.[gameId] ?? {};
  const [chip, setChip] = useState(!!cur.chip);
  const [from, setFrom] = useState(cur.from ?? "");
  const [to, setTo] = useState(cur.to ?? "");
  const [accent, setAccent] = useState(cur.accent ?? "");
  const [line, setLine] = useState(cur.line ?? "");
  const [msg, setMsg] = useState("");
  const check = cleanLook({ chip, from, to, accent, line });
  const acc = cleanHex(accent);
  const ratio = acc ? contrast(acc, ACCENT_BASE) : null;
  const tableFrom = cleanHex(from);
  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!check.ok) {
      setMsg(SPONSOR_ERRORS[check.error]);
      return;
    }
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}/look`, { method: "PUT", body: check.look }));
      setMsg("Saved.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  return (
    <form onSubmit={save} className={s.teamEdit}>
      <b>Look</b>
      <label className={s.master}>
        <input type="checkbox" checked={chip} onChange={(e) => setChip(e.target.checked)} />
        <span>
          <b>Show a &quot;Presented by&quot; chip in the game&apos;s top bar</b>
          <small>
            {`A small chip with "${tag || "Presented by"}" (in the page's language when the button's small text is empty) and the logo, linked to the button's link.`}
            {hasLogo ? "" : " Needs a logo: upload one above, or the chip stays hidden."}
          </small>
        </span>
      </label>
      <ColorField
        label="Table colour"
        hint="The board's base colour, in place of the usual table or water. Pick a calm, dark-to-mid colour so pieces and text stay easy to see."
        value={from}
        fallback="#1f4f5c"
        onChange={setFrom}
      />
      <ColorField
        label="Second table colour (optional)"
        hint="The board fades from the table colour into this one. Left empty, the table is one flat colour."
        value={to}
        fallback={tableFrom ?? "#1b2a3f"}
        onChange={setTo}
      />
      {tableFrom && (
        <div className={s.lookPreview} style={{ background: `linear-gradient(135deg, ${tableFrom}, ${cleanHex(to) ?? tableFrom})` }} aria-hidden="true" />
      )}
      <ColorField
        label="Accent colour"
        hint={`For the game's buttons and highlights. Needs at least ${ACCENT_MIN}:1 contrast against the dark card colour (${ACCENT_BASE}); text on it is dark or white, whichever reads better.`}
        value={accent}
        fallback="#f2b86b"
        onChange={setAccent}
      />
      {acc && ratio !== null && (
        <p className={ratio >= ACCENT_MIN ? s.muted : s.lookWarn}>
          <span className={s.accentSample} style={{ background: acc, color: onAccentFor(acc) }}>
            Play
          </span>{" "}
          Contrast {ratio.toFixed(1)}:1 against {ACCENT_BASE}.{" "}
          {ratio >= ACCENT_MIN ? "Fine." : `Too low: it needs at least ${ACCENT_MIN}:1, or it gets lost on the dark cards. Pick a lighter or brighter colour.`}
        </p>
      )}
      <label className={s.field}>
        End-card line (up to {LOOK_LINE_MAX} characters, optional)
        <input value={line} maxLength={LOOK_LINE_MAX} onChange={(e) => setLine(e.target.value)} placeholder="Fresh coffee, every morning" />
        <small className={s.muted}>Shown as typed, in every language, under the logo on the end card, above a Visit link to the button&apos;s link. Needs a logo.</small>
      </label>
      <div className={s.actions}>
        <button type="submit" className={s.btn} disabled={!check.ok}>
          Save look
        </button>
      </div>
      {!check.ok && check.error !== "low_contrast" && <p className={s.lookWarn}>{SPONSOR_ERRORS[check.error]}</p>}
      {msg && <p className={s.msg}>{msg}</p>}
    </form>
  );
}

/** An old backdrop picture (no longer offered or shown): only a way to delete it. */
function OldBackdrop({ gameId, onSaved }: { gameId: string; onSaved: (v: SponsorState) => void }) {
  const [msg, setMsg] = useState("");
  const remove = async () => {
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}/bg`, { method: "DELETE" }));
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  return (
    <div className={s.teamEdit}>
      <small className={s.muted}>This game still has an old backdrop picture stored. Backdrops are no longer shown to players; you can delete it.</small>
      <div className={s.actions}>
        <button type="button" className={s.btnDanger} onClick={remove}>
          Delete old backdrop
        </button>
      </div>
      {msg && <p className={s.msg}>{msg}</p>}
    </div>
  );
}

/** Upload / replace / remove one sponsor picture (logo). */
function PicturePart({
  title,
  hint,
  w,
  h,
  logo,
  current,
  path,
  onSaved,
}: {
  title: string;
  hint: string;
  w: number;
  h: number;
  /** Logos keep their shape and transparency (no crop). */
  logo?: boolean;
  current: string | null;
  path: string;
  onSaved: (v: SponsorState) => void;
}) {
  const [pic, setPic] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const upload = async () => {
    if (!pic) return;
    try {
      onSaved(await api<SponsorState>(path, { method: "PUT", body: { image: pic } }));
      setPic(null);
      setMsg("Saved.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const remove = async () => {
    try {
      onSaved(await api<SponsorState>(path, { method: "DELETE" }));
      setMsg("Removed.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  return (
    <div className={s.teamEdit}>
      <b>{title}</b>
      <div className={s.backRow}>
        {(pic || current) && (
          // eslint-disable-next-line @next/next/no-img-element -- preview of an upload
          <img className={logo ? s.logoPreview : s.widePreview} src={pic ?? current!} alt={title} width={160} height={Math.round((160 * h) / w)} />
        )}
        <div className={s.teamEdit}>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            aria-label={`Choose a picture: ${title}`}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) setPic(await (logo ? fitLogo(f, Math.max(w, h)) : fitPicture(f, w, h)).catch(() => null));
            }}
          />
          <small className={s.muted}>{hint}</small>
          <div className={s.actions}>
            <button type="button" className={s.btn} onClick={upload} disabled={!pic}>
              Use this picture
            </button>
            {current ? (
              <button type="button" className={s.btnDanger} onClick={remove}>
                Remove
              </button>
            ) : null}
          </div>
        </div>
      </div>
      {msg && <p className={s.msg}>{msg}</p>}
    </div>
  );
}

/** The days a sponsor picture is the Daily Jigsaw: a date picker to add one, chips to remove. */
function JigsawDates({ row, onSave }: { row: SponsorJigsawRow; onSave: (dates: string[]) => void }) {
  const [add, setAdd] = useState("");
  const dates = row.dates ?? [];
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const upcoming = dates.filter((d) => d >= todayKey);
  const past = dates.length - upcoming.length;
  return (
    <span className={s.dateRow}>
      <small className={s.muted}>Daily Jigsaw on:</small>
      {upcoming.length === 0 && <small className={s.muted}> no upcoming dates</small>}
      {upcoming.map((d) => (
        <button key={d} type="button" className={s.dateChip} onClick={() => onSave(dates.filter((x) => x !== d))} aria-label={`Remove ${d}`}>
          {d} ×
        </button>
      ))}
      {past > 0 && <small className={s.muted}> ({past} past)</small>}
      <input type="date" value={add} min={todayKey} onChange={(e) => setAdd(e.target.value)} aria-label="Add a Daily Jigsaw date" />
      <button
        type="button"
        className={s.btnGhost}
        disabled={!add || dates.includes(add)}
        onClick={() => {
          onSave([...dates, add]);
          setAdd("");
        }}
      >
        Add date
      </button>
    </span>
  );
}

/** Sponsor jigsaw puzzles: shown first in Jigsaw's picture picker and mixed into new puzzles (gamelake.com only). */
function SponsorJigsaw({ v, onSaved }: { v: SponsorState; onSaved: (v: SponsorState) => void }) {
  const [pic, setPic] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const add = async (e: FormEvent) => {
    e.preventDefault();
    if (!pic) return setMsg("Choose a picture first.");
    try {
      onSaved(await api<SponsorState>("admin/sponsors/jigsaw", { method: "POST", body: { image: pic, title, url } }));
      setPic(null);
      setTitle("");
      setUrl("");
      setMsg("Added. It's in Jigsaw's picture list within a minute.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const patch = async (id: string, b: Partial<SponsorJigsawRow>) => {
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/jigsaw/${id}`, { method: "PATCH", body: b }));
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const remove = async (id: string) => {
    if (!confirm("Remove this sponsor puzzle?")) return;
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/jigsaw/${id}`, { method: "DELETE" }));
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  return (
    <section className={s.card}>
      <h3>Jigsaw: sponsor puzzles</h3>
      <p className={s.muted}>
        Sponsor pictures with their branding become puzzles: listed first in Jigsaw&apos;s picture picker (with a lime ring) and mixed into new random puzzles. While one is being
        solved, its caption shows under the board, linked to the sponsor. Pictures are cropped to 4:3. Add dates to make a picture the Daily Jigsaw on those days (players&apos; own
        date; one sponsor picture per day). Games embedded on other sites keep the normal daily picture.
      </p>
      {v.jigsaw.length > 0 && (
        <ul className={s.teamList}>
          {v.jigsaw.map((j) => (
            <li key={j.id} className={s.teamRow}>
              <div className={s.teamHead}>
                <span className={s.backRow}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
                  <img className={s.thumbPreview} src={`/api/sponsor-art/jig:${j.id}?v=${j.v}`} alt={j.title} width={80} height={60} />
                  <span>
                    <b>{j.title}</b>
                    <br />
                    <small className={s.muted}>{j.url || "no link"}</small>
                    <JigsawDates row={j} onSave={(dates) => patch(j.id, { dates })} />
                  </span>
                </span>
                <span className={s.actions}>
                  <label className={s.slotOn}>
                    <input type="checkbox" checked={j.on} onChange={(e) => patch(j.id, { on: e.target.checked })} />
                    <span>
                      <b>Shown</b>
                    </span>
                  </label>
                  <button type="button" className={s.btnDanger} onClick={() => remove(j.id)}>
                    Remove
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={add} className={s.teamEdit}>
        <b>Add a sponsor puzzle</b>
        <div className={s.backRow}>
          {pic && (
            // eslint-disable-next-line @next/next/no-img-element -- preview of an upload
            <img className={s.widePreview} src={pic} alt="New sponsor puzzle" width={160} height={120} />
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            aria-label="Choose a sponsor puzzle picture"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) setPic(await fitPicture(f, 1024, 768).catch(() => null));
            }}
          />
        </div>
        <label className={s.field}>
          Caption (shown to players, e.g. the sponsor&apos;s name)
          <input value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label className={s.field}>
          Link (optional)
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" inputMode="url" />
        </label>
        <div className={s.actions}>
          <button type="submit" className={s.btn}>
            Add puzzle
          </button>
        </div>
      </form>
      {msg && <p className={s.msg}>{msg}</p>}
    </section>
  );
}
