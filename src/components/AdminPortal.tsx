"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ApiError, api, getAccount } from "@/lib/account";
import { hatEmoji } from "@/lib/accountStrings";
import { games } from "@/lib/games";
import { setIgnored } from "@/lib/consent";
import { OnlineTables } from "./admin/OnlineTables";
import { addFontCss } from "@/games/shared/fontLink";
import { adPath, type AdSettings, type AdSlot } from "@/lib/adSettings";
import s from "./admin.module.css";
import ins from "./admin/insights.module.css";
import { HopsBadge } from "@/components/HopsBadge";
import { CountriesPage, CountryDetail, GameDetail, SourcesPage, isGameId } from "./admin/Detail";
import { GamesInsights, InsightsOverview, PeopleInsights, PersonDrawer } from "./admin/Insights";
import { PagesInsights } from "./admin/Pages";
import { CustomPeriod, periodName } from "./admin/CustomPeriod";
import { HealthPanel } from "./admin/Health";
import { Switch, SwitchRow } from "./admin/Controls";
import { SponsorsPanel } from "./admin/Sponsors";
import { ModerationPanel } from "./admin/Moderation";
import { NoticesPanel } from "./admin/Notices";
import { IndexingPanel } from "./admin/Indexing";
import { AuthorsPanel } from "./admin/Authors";
import { GuideDatesPanel } from "./admin/GuideDates";
import { MailPanel } from "./admin/Mail";
import { HomePanel } from "./admin/Home";
import { SupportPanel } from "./admin/Support";
import { DrawerBack } from "./admin/DrawerBack";
import { AccountTools, editScore } from "./admin/AccountTools";
import { AccountPage } from "./admin/Account";
import { AdminPerms, useCan } from "./admin/exportAccess";






type Player = { id: string; name: string; username: string | null; level: number; hat: string; banned: number; country?: string | null; created_at: number; seen_at: number; plays?: number; xp?: number; ach?: string[]; age?: number; status?: string; email?: string | null; email_ok?: number; logins?: { provider: string; email: string | null }[] };
type Score = { id: number; game: string; mode: string; score: number; won: number; created_at: number; user_id?: string; name?: string; username?: string | null; banned?: number; odd?: boolean };

const gameName = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const ago = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  return `${Math.round(d / 86400)} d ago`;
};

type Tab = "overview" | "games" | "pages" | "people" | "tables" | "health" | "inbox" | "moderation" | "players" | "scores" | "contributions" | "ads" | "developers" | "sponsors" | "support" | "home" | "team" | "notices" | "indexing" | "authors" | "dates";
/** Which permission opens each tab (server/staff.ts checks the same on every request). */
const TAB_PERM: Record<Tab, string> = { overview: "overview", games: "overview", pages: "overview", people: "overview", tables: "overview", health: "health", inbox: "mail", moderation: "moderation", players: "players", scores: "scores", contributions: "contributions", ads: "ads", developers: "developers", sponsors: "sponsors", support: "support", home: "home", team: "staff", notices: "notices", indexing: "seo", authors: "seo", dates: "seo" };
const TAB_ORDER: Tab[] = ["overview", "games", "pages", "people", "tables", "health", "inbox", "notices", "moderation", "contributions", "players", "scores", "home", "indexing", "authors", "dates", "sponsors", "ads", "support", "developers", "team"];
/** The sidebar: sections grouped by what you're there to do. */
const NAV: { group: string; tabs: Tab[] }[] = [
  { group: "Analytics", tabs: ["overview", "games", "pages", "people", "tables"] },
  { group: "Day to day", tabs: ["health", "inbox", "notices"] },
  { group: "Players and safety", tabs: ["moderation", "contributions", "players", "scores"] },
  { group: "Site and search", tabs: ["home", "indexing", "authors", "dates"] },
  { group: "Monetization", tabs: ["sponsors", "ads", "support", "developers"] },
  { group: "Team", tabs: ["team"] },
];
type Theme = "light" | "dark";
const THEME_KEY = "gl-admin-theme";
/** Phones: these sit in the tab bar; everything else is under More. */
const PHONE_TABS: Tab[] = ["overview", "games", "inbox", "health"];
const TAB_INFO: Record<Tab, [string, string]> = {
  overview: ["Overview", "Real people only. Bots, data-centre traffic, your own visits and test runs are left out."],
  games: ["Games", "What people open, play, finish and quit. Click a game for the details."],
  tables: ["Online tables", "Every table people set up: invites, quick matches and challenges, who got in, who couldn't and why."],
  pages: ["Pages", "Every page people opened: how many times, how long they stayed and whether they went on to play."],
  people: ["Players and returns", "Who comes back, how long they stay, and what they share with friends."],
  health: ["Health", "Is anything broken, and what to do about it."],
  inbox: ["Inbox", "hello@gamelake.com. Replies and new emails go out from this address, and answers come back here."],
  notices: ["Notifications", "Tell players something: behind the bell on Me, as a card in the corner of every page, or both."],
  moderation: ["Moderation", "Chat at private tables: reports, lines the filter stopped, mutes and appeals. Open a player for their case file."],
  players: ["Accounts", "Find a player, rename, ban or delete."],
  scores: ["Scores", "Recent and top scores; remove ones that look wrong."],
  contributions: ["Player reports", "Problems players report from game pages: bugs, wrong translations or rules, anything else."],
  sponsors: ["Sponsors", "Who sponsors what, where it shows, and what it earned them. Shown on gamelake.com only, never in embeds."],
  ads: ["Ads", "AdSense on guide pages: switches, ad units, languages and guides left out."],
  support: ["Supporter program", "Keep it hidden until GameLake has the traffic for it. Nothing shows to players while the main switch is off."],
  developers: ["Developers", "Game submissions and the sites that embed our games."],
  home: ["Home spotlight", "Which games sit where on the home page: the wall of covers and the first ten of each row (a kind's row also picks its category page's top game). Picked here, or automatic."],
  team: ["Team", "Who can use this portal, and what each person may do."],
  indexing: ["Search indexing", "Pages held out of Google after the November 2026 core update, and when each step comes back. The site checks every day and emails you when it's time."],
  authors: ["Authors", "The people on your guides' bylines. Changes go live about 20 minutes after you save."],
  dates: ["Publish dates", "When each guide says it was published and last updated. Changes go live about 20 minutes after you save."],
};
/** The period choices on the insight pages (days; 1 = today). */
const PERIODS: Partial<Record<Tab, number[]>> = { overview: [1, 7, 30, 90], games: [1, 7, 30, 90], pages: [1, 7, 30, 90], people: [7, 30, 90], tables: [1, 7, 30, 90] };
const isTab = (x: string): x is Tab => (TAB_ORDER as string[]).includes(x);
/** Only detail pages that exist: a known game under Games, the country list or one country under Players and returns. */
const cleanSub = (t: Tab, x: string) =>
  t === "inbox" && /^(new|template|new\/\d{1,9}|t\/\d{1,9})$/.test(x) ? x : t === "games" && isGameId(x) ? x : t === "overview" && x === "sources" ? x : t === "people" && (x === "countries" || /^countries\/[A-Z]{2}$/.test(x)) && x !== "countries/IL" ? x : "";
const NO_PERMS: string[] = [];
const PERM_INFO: Record<string, [string, string]> = {
  overview: ["Overview", "Visitors, plays and per-game numbers"],
  players: ["Players", "Find, rename, ban and delete players"],
  scores: ["Scores", "See and delete scores"],
  contributions: ["Player reports", "Bugs, translation and rule problems players report"],
  developers: ["Developers", "Game submissions and embed sites"],
  ads: ["Ads", "Ads on guide pages and the consent banner"],
  sponsors: ["Sponsors", "Sponsor buttons, logos, looks and card backs on games"],
  staff: ["Team", "Add, change and remove admins and moderators"],
  health: ["Health", "See errors, switch games off for repairs, turn on detailed logging"],
  notices: ["Notifications", "Send notifications to players (bell on Me, corner card) and see how many saw them"],
  moderation: ["Moderation", "Read chat reports and logs, mute, ban and answer appeals"],
  mail: ["Inbox", "Read and answer hello@gamelake.com, edit the email template"],
  home: ["Home spotlight", "Pick where games sit on the home wall, its rows and category pages"],
  support: ["Supporters", "The supporter program's switches and its numbers (connecting Patreon is for owners)"],
  export: ["Export data", "Download reports (PDF/CSV), print case files, sponsor PDFs and share links. Off unless ticked"],
  accounts: ["Account tools", "Make one-time password links, edit scores, give XP, badges and rewards. Off unless ticked"],
  seo: ["Search", "Search indexing (release held pages), guide authors and guide dates"],
};

const TAB_ICON: Partial<Record<Tab | "more", ReactNode>> = {
  notices: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
      <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
    </>
  ),
  overview: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  pages: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  tables: (
    <>
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="3.5" r="1.5" />
      <circle cx="12" cy="20.5" r="1.5" />
      <circle cx="3.5" cy="12" r="1.5" />
      <circle cx="20.5" cy="12" r="1.5" />
    </>
  ),
  games: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  health: (
    <>
      <path d="M12 3v3M12 18v3M4 12H1M23 12h-3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  inbox: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  more: <path d="M4 6h16M4 12h16M4 18h16" />,
};
const Icon = ({ k }: { k: Tab | "more" }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    {TAB_ICON[k]}
  </svg>
);

export function AdminPortal() {
  const [access, setAccess] = useState<"loading" | "signin" | "denied" | "offline" | "ok">("loading");
  const [tab, setTab] = useState<Tab>("overview");
  const [openPlayer, setOpenPlayer] = useState<string | null>(null);
  const [gamePick, setGamePick] = useState<string | null>(null);
  // a detail page under a section: "games/<id>", "people/countries", "people/countries/<CC>" (in the address after #)
  const [sub, setSub] = useState("");
  const [peopleCountry, setPeopleCountry] = useState("");
  const [personWho, setPersonWho] = useState<string | null>(null);
  const [me, setMe] = useState<{ role: string; perms: string[] } | null>(null);
  const [ranges, setRanges] = useState<Partial<Record<Tab, number>>>({ overview: 7, games: 7, pages: 7, people: 30, tables: 7 });
  const [newErrors, setNewErrors] = useState(0);
  const [toModerate, setToModerate] = useState(0);
  const [unreadMail, setUnreadMail] = useState(0);
  const [indexDue, setIndexDue] = useState(false);
  const [more, setMore] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [palette, setPalette] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const closeCustom = useCallback(() => setCustomOpen(false), []);
  // back from connecting Patreon (server/support.ts): /admin/?patreon=connected|… opens Supporters with the outcome
  const [patreonBack, setPatreonBack] = useState<string | null>(null);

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
        const back = new URLSearchParams(location.search).get("patreon");
        if (back) {
          setPatreonBack(back);
          history.replaceState(null, "", "/admin/#support");
        }
        const [fromHash, ...rest] = location.hash.slice(1).split("/");
        const first = isTab(fromHash) && allowed(fromHash) ? fromHash : TAB_ORDER.find(allowed);
        if (first) setTab(first);
        if (first === fromHash) setSub(cleanSub(first, rest.join("/")));
        setAccess("ok");
        if (allowed("health")) api<{ newToday: number }>("admin/health").then((h) => setNewErrors(h.newToday)).catch(() => {});
        if (allowed("inbox"))
          api<{ counts: { unread: number } | null }>("admin/mail?folder=inbox")
            .then((q) => setUnreadMail(q.counts?.unread ?? 0))
            .catch(() => {});
        if (allowed("indexing"))
          api<{ due: boolean }>("admin/indexing/status")
            .then((q) => setIndexDue(q.due))
            .catch(() => {});
        if (allowed("moderation"))
          api<{ reports: unknown[]; held: unknown[]; appeals: unknown[] }>("admin/moderation")
            .then((q) => setToModerate(q.reports.length + q.held.length + q.appeals.length))
            .catch(() => {});
      })
      .catch((e) => setAccess(e instanceof ApiError && e.code === "not_admin" ? "denied" : e instanceof ApiError && e.status === 401 ? "signin" : "offline"));
  }, []);

  // Theme (light "Ledger" / dark "Graphite"), kept per browser. The colour class also goes on <body>, so drawers
  // and sheets portalled there (case files, mail sheets, the authors sheet) take the same colours.
  useEffect(() => {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") setTheme(t);
    } catch {}
    addFontCss("/fonts/admin/admin.css");
  }, []);
  useEffect(() => {
    const b = document.body;
    b.classList.add(s.tokens);
    b.dataset.theme = theme;
    return () => {
      b.classList.remove(s.tokens);
      delete b.dataset.theme;
    };
  }, [theme]);
  const pickTheme = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {}
  };
  // ⌘K / Ctrl+K opens the jump-to box
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // Back and forward move between a section and its detail pages.
  useEffect(() => {
    const pop = () => {
      const [h, ...rest] = location.hash.slice(1).split("/");
      if (!isTab(h)) return;
      setTab(h);
      setSub(cleanSub(h, rest.join("/")));
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  const canExport = !!me?.perms.includes("export");
  // without the export permission the admin prints blank (globals.css, html[data-noexport])
  useEffect(() => {
    if (canExport) delete document.documentElement.dataset.noexport;
    else document.documentElement.dataset.noexport = "1";
    return () => {
      delete document.documentElement.dataset.noexport;
    };
  }, [canExport]);

  // Anyone who isn't a signed-in admin sees an ordinary "not found" page.
  if (access === "loading") return <div className={`${s.tokens} ${s.shell}`} data-theme={theme} />;
  if (access !== "ok")
    return (
      <main className={s.gate}>
        <h1>Page not found</h1>
        <p className={s.muted}>This page doesn&apos;t exist.</p>
        <Link href="/" className={s.btn}>
          Back to games
        </Link>
      </main>
    );

  const go = (t: Tab, to = "") => {
    setOpenPlayer(null);
    setTab(t);
    setSub(to);
    setMore(false);
    // detail pages get their own history entry so the browser's Back returns to the list
    if (to || sub) history.pushState(null, "", `#${t}${to ? `/${to}` : ""}`);
    else history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0 });
  };
  const can = (t: Tab) => !!me?.perms.includes(TAB_PERM[t]);
  const groups = NAV.map((g) => ({ ...g, tabs: g.tabs.filter(can) })).filter((g) => g.tabs.length);
  const periods = PERIODS[tab];
  const range = ranges[tab] ?? 7;
  const setRange = (n: number) => setRanges((r) => ({ ...r, [tab]: n }));
  const label = (t: Tab) => (
    <>
      {TAB_INFO[t][0]}
      {t === "health" && newErrors > 0 && <span className={s.badge}>{newErrors}</span>}
      {t === "inbox" && unreadMail > 0 && <span className={s.badge}>{unreadMail}</span>}
      {t === "indexing" && indexDue && <span className={s.badge} title="The next step is due">1</span>}
      {t === "moderation" && toModerate > 0 && <span className={s.badge}>{toModerate}</span>}
    </>
  );
  const phoneTabs = PHONE_TABS.filter(can);

  return (
    <AdminPerms.Provider value={me?.perms ?? NO_PERMS}>
    <div className={`${s.tokens} ${s.shell}`} data-theme={theme}>
      <nav aria-label="Admin sections" className={s.side}>
        <Link href="/" className={s.brand}>
          <i aria-hidden="true">G</i>
          <b>GameLake</b>
          <span>Admin</span>
        </Link>
        <button type="button" className={s.jump} onClick={() => setPalette(true)}>
          <span>Jump to…</span>
          <kbd>⌘K</kbd>
        </button>
        {groups.map((g) => (
          <div key={g.group} className={s.navGroup}>
            <div className={s.navLabel}>{g.group}</div>
            {g.tabs.map((t) => (
              <button key={t} type="button" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
                {label(t)}
              </button>
            ))}
          </div>
        ))}
        <div className={s.themeSwitch} role="group" aria-label="Theme">
          {(["light", "dark"] as Theme[]).map((t) => (
            <button key={t} type="button" aria-pressed={theme === t} onClick={() => pickTheme(t)}>
              {t === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
        <NoCount />
      </nav>
      {palette && <JumpTo groups={groups} onGo={(t) => (setPalette(false), go(t))} onClose={() => setPalette(false)} />}
      <main className={s.adminMain}>
        {openPlayer && (
          <AccountPage
            id={openPlayer}
            onClose={() => setOpenPlayer(null)}
            onOpen={setOpenPlayer}
            tools={<PlayerTools id={openPlayer} onDeleted={() => setOpenPlayer(null)} />}
            scores={<PlayerScores id={openPlayer} />}
          />
        )}
        {/* the section stays mounted under an open account, so its search and filters are still there on the way back */}
        <div style={{ display: openPlayer ? "none" : "contents" }}>
        {!sub && <header className={`${s.sectionHead} ${tab === "pages" || tab === "tables" ? s.headWide : ""}`}>
          <div>
            {groups.find((g) => g.tabs.includes(tab)) && <p className={s.eyebrow}>{groups.find((g) => g.tabs.includes(tab))!.group}</p>}
            <h1>{TAB_INFO[tab][0]}</h1>
            <p>{TAB_INFO[tab][1]}</p>
          </div>
          <div id={HEAD_ACTIONS} className={s.headActions} />
          {periods && (
            <>
              <div className={`${s.seg} ${s.periodSeg}`} role="group" aria-label="Period">
                {periods.map((o) => (
                  <button key={o} type="button" aria-pressed={range === o} onClick={() => setRange(o)}>
                    {periodName(o)}
                  </button>
                ))}
                <button type="button" aria-pressed={!periods.includes(range)} aria-expanded={customOpen} onClick={() => setCustomOpen((x) => !x)}>
                  {periods.includes(range) ? "Custom" : periodName(range, periods)}
                </button>
              </div>
              <select
                className={s.periodPick}
                aria-label="Period"
                value={periods.includes(range) ? range : "custom"}
                onChange={(e) => (e.target.value === "pick" ? setCustomOpen(true) : setRange(Number(e.target.value)))}
              >
                {periods.map((o) => (
                  <option key={o} value={o}>
                    {periodName(o)}
                  </option>
                ))}
                {!periods.includes(range) && <option value="custom">{periodName(range, periods)}</option>}
                <option value="pick">Custom…</option>
              </select>
              {customOpen && <CustomPeriod range={range} setRange={setRange} onClose={closeCustom} />}
            </>
          )}
        </header>}
        {tab === "overview" && !sub && (
          <InsightsOverview
            range={range}
            onGo={(t, g) => (setGamePick(g ?? null), go(t))}
            openSources={() => go("overview", "sources")}
            needs={[
              ...(newErrors > 0 ? [{ key: "err", title: `${newErrors} new error${newErrors === 1 ? "" : "s"} today`, sub: "Health: see what broke and the advice", tone: "bad" as const, go: () => go("health") }] : []),
              ...(toModerate > 0 ? [{ key: "mod", title: `${toModerate} to look at in Moderation`, sub: "Chat reports, held players and appeals", tone: "warn" as const, go: () => go("moderation") }] : []),
              ...(unreadMail > 0 ? [{ key: "mail", title: `${unreadMail} unread email${unreadMail === 1 ? "" : "s"}`, sub: "hello@gamelake.com", tone: "info" as const, go: () => go("inbox") }] : []),
              ...(indexDue ? [{ key: "idx", title: "The next index step is due", sub: "Search indexing: release it when you're ready", tone: "good" as const, go: () => go("indexing") }] : []),
            ]}
          />
        )}
        {tab === "pages" && <PagesInsights range={range} />}
        {tab === "tables" && <OnlineTables range={range} openPlayer={setOpenPlayer} />}
        {tab === "overview" && sub === "sources" && <SourcesPage period={{ range, setRange, options: periods }} back={() => go("overview")} />}
        {tab === "games" && !sub && <GamesInsights range={range} initial={gamePick} health={() => go("health")} open={(id) => (setGamePick(id), go("games", id))} />}
        {tab === "games" && sub && (
          <GameDetail
            id={sub}
            period={{ range, setRange, options: periods }}
            back={() => go("games")}
            health={() => go("health")}
            sponsors={can("sponsors") ? () => go("sponsors") : null}
            openCountries={() => go("people", "countries")}
            openCountry={(cc) => go("people", `countries/${cc}`)}
          />
        )}
        {tab === "people" && !sub && (
          <PeopleInsights
            range={range}
            country={peopleCountry}
            setCountry={setPeopleCountry}
            openCountries={() => go("people", "countries")}
            openCountry={(cc) => go("people", `countries/${cc}`)}
          />
        )}
        {tab === "people" && sub === "countries" && <CountriesPage period={{ range, setRange, options: periods }} back={() => go("people")} open={(cc) => go("people", `countries/${cc}`)} />}
        {tab === "people" && sub.startsWith("countries/") && (
          <CountryDetail
            cc={sub.slice(10)}
            period={{ range, setRange, options: periods }}
            home={() => go("people")}
            list={() => go("people", "countries")}
            openGame={(id) => (can("overview") ? go("games", id) : undefined)}
            openPerson={setPersonWho}
            openPlayers={() => (setPeopleCountry(sub.slice(10)), go("people"))}
          />
        )}
        {personWho && <PersonDrawer who={personWho} onClose={() => setPersonWho(null)} />}
        {tab === "health" && <HealthPanel />}
        {tab === "inbox" && <MailPanel sub={sub} go={(x) => go("inbox", x)} onUnread={setUnreadMail} />}
        {tab === "notices" && <NoticesPanel />}
        {tab === "indexing" && <IndexingPanel />}
        {tab === "authors" && <AuthorsPanel />}
        {tab === "dates" && <GuideDatesPanel />}
        {tab === "moderation" && <ModerationPanel />}
        {tab === "players" && <Players onOpen={setOpenPlayer} />}
        {tab === "scores" && <Scores onOpen={setOpenPlayer} />}
        {tab === "contributions" && <ReportsPanel />}
        {tab === "ads" && <AdsPanel />}
        {tab === "developers" && <DevelopersPanel />}
        {tab === "sponsors" && <SponsorsPanel />}
        {tab === "support" && <SupportPanel owner={me?.role === "owner"} back={patreonBack} />}
        {tab === "home" && <HomePanel />}
        {tab === "team" && <TeamPanel />}
        {me && !me.perms.length && <p className={s.muted}>Your account has no admin sections yet. Ask an owner to give you access.</p>}
        </div>
      </main>
      <nav aria-label="Admin sections" className={s.tabBar}>
        {phoneTabs.map((t) => (
          <button key={t} type="button" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
            <Icon k={t} />
            {TAB_INFO[t][0]}
            {t === "health" && newErrors > 0 && <span className={s.badge}>{newErrors}</span>}
            {t === "inbox" && unreadMail > 0 && <span className={s.badge}>{unreadMail}</span>}
          </button>
        ))}
        <button type="button" aria-current={!phoneTabs.includes(tab) ? "page" : undefined} aria-expanded={more} onClick={() => setMore(true)}>
          <Icon k="more" />
          More
        </button>
      </nav>
      {more && (
        <div className={s.moreSheet} onClick={() => setMore(false)}>
          <div className={s.moreList} role="dialog" aria-label="More sections" onClick={(e) => e.stopPropagation()}>
            {groups.map((g) => (
              <div key={g.group} className={s.navGroup}>
                <div className={s.navLabel}>{g.group}</div>
                {g.tabs.map((t) => (
                  <button key={t} type="button" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
                    {label(t)}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
    </AdminPerms.Provider>
  );
}

/** Small flag image (public/flags, drawn the same on every device) with the country name for hover and screen readers. */
/** ⌘K: type a section's name (or what it's for) and press Enter. */
function JumpTo({ groups, onGo, onClose }: { groups: { group: string; tabs: Tab[] }[]; onGo: (t: Tab) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const all = groups.flatMap((g) => g.tabs.map((t) => ({ t, g: g.group, name: TAB_INFO[t][0], about: TAB_INFO[t][1] })));
  const n = q.trim().toLowerCase();
  const list = n ? all.filter((x) => `${x.name} ${x.g} ${x.about}`.toLowerCase().includes(n)) : all;
  const pick = list[Math.min(i, list.length - 1)];
  return (
    <div className={s.jumpScrim} onClick={onClose}>
      <div className={s.jumpBox} role="dialog" aria-label="Jump to a section" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          value={q}
          placeholder="Jump to a section…"
          aria-label="Jump to a section"
          onChange={(e) => (setQ(e.target.value), setI(0))}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") (e.preventDefault(), setI((x) => Math.min(x + 1, list.length - 1)));
            else if (e.key === "ArrowUp") (e.preventDefault(), setI((x) => Math.max(x - 1, 0)));
            else if (e.key === "Enter" && pick) onGo(pick.t);
          }}
        />
        <ul>
          {list.map((x, k) => (
            <li key={x.t}>
              <button type="button" aria-current={x === pick ? "true" : undefined} onMouseEnter={() => setI(k)} onClick={() => onGo(x.t)}>
                <b>{x.name}</b>
                <span>{x.g}</span>
              </button>
            </li>
          ))}
          {!list.length && <li className={s.jumpNone}>Nothing matches.</li>}
        </ul>
      </div>
    </div>
  );
}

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

/* ---------------- Players ---------------- */

const PLAYER_FILTERS: [string, string][] = [
  ["all", "All"],
  ["accounts", "Accounts"],
  ["guests", "Guests"],
  ["empty", "Empty guests"],
  ["banned", "Banned"],
  ["flagged", "Flagged"],
  ["agesigns", "Age signs"],
];
/** users.age: 0 never asked, 1 said 13 or older, 2 under 13, 3 the team asked again (server/social.ts). */
const AGE_ANSWER = ["Not asked", "13 or older", "Under 13", "Asked again"];
const STATUS_WORD: Record<string, string> = { fine: "Fine", banned: "Banned", held: "Held", muted: "Muted", flagged: "Flagged", agesigns: "Age signs", empty: "Empty guest" };
const shortDate = (t: number) => new Date(t * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: Date.now() / 1000 - t > 300 * 86400 ? "numeric" : undefined });

/** Admin › Accounts' Email cell: the account's email (a dot when not confirmed yet), else the one Google or Discord gave, and
 *  G / D for each linked sign-in. */
function PlayerEmail({ p }: { p: Player }) {
  const mail = p.email || p.logins?.find((l) => l.email)?.email || "";
  return (
    <span className={s.mailCell}>
      {mail ? (
        <span className={s.mailAddr} title={p.email ? (p.email_ok ? "Confirmed" : "Not confirmed yet") : "From their Google / Discord sign-in"}>
          {mail}
        </span>
      ) : (
        <span className={s.dim}>—</span>
      )}
      {p.email && !p.email_ok && <i className={s.mailWait}>not confirmed</i>}
      {p.logins?.map((l) => (
        <b key={l.provider} className={s.mailVia} title={`Signs in with ${l.provider === "google" ? "Google" : "Discord"}`}>
          {l.provider === "google" ? "G" : "D"}
        </b>
      ))}
    </span>
  );
}

function Players({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [data, setData] = useState<{ rows: Player[]; total: number; emptyIdle?: number } | null>(null);
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [note, setNote] = useState("");

  const load = useCallback(() => {
    api<{ rows: Player[]; total: number; emptyIdle?: number }>(`admin/players?${new URLSearchParams({ q, filter, page: String(page) })}`)
      .then(setData)
      .catch(() => {});
  }, [q, filter, page]);
  const loadCounts = useCallback(() => {
    api<{ counts: Record<string, number> }>("admin/players/counts")
      .then((r) => setCounts(r.counts))
      .catch(() => {});
  }, []);
  useEffect(() => {
    const id = setTimeout(load, 250);
    return () => clearTimeout(id);
  }, [load]);
  useEffect(loadCounts, [loadCounts]);
  const pages = data ? Math.max(1, Math.ceil(data.total / 50)) : 1;

  return (
    <div className={ins.page}>
      <div className={s.toolbar}>
        <input type="search" placeholder="Search name, username, email or ID" value={q} onChange={(e) => (setQ(e.target.value), setPage(0))} aria-label="Search players" />
        <div className={s.pills} role="group" aria-label="Show">
          {PLAYER_FILTERS.map(([f, label]) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => (setFilter(f), setPage(0))}>
              {label}
              {counts && counts[f] != null && <span className={s.pillCount}>{counts[f].toLocaleString()}</span>}
            </button>
          ))}
        </div>
      </div>
      <p className={s.muted} style={{ margin: 0 }}>
        {data ? `${data.total.toLocaleString()} ${filter === "empty" ? "guests with no games" : "players"}` : "Loading…"}
        {filter === "all" && " · guests who never finished a game are under Empty guests"}
        {filter === "flagged" && " · flagged for a look on their account page"}
        {filter === "agesigns" && " · said an age under 13 in chat, or reported as under 13, since the team last decided"}
      </p>
      {filter === "empty" && !!data?.emptyIdle && (
        <p style={{ margin: 0 }}>
          <button
            type="button"
            className={s.linkBtn}
            onClick={() => {
              if (!window.confirm(`Remove ${data.emptyIdle} guests who never finished a game and haven't visited for 30+ days?`)) return;
              api<{ removed: number }>("admin/players/cleanup", { method: "POST" })
                .then((r) => {
                  setNote(`Removed ${r.removed.toLocaleString()} empty guests.`);
                  load();
                  loadCounts();
                })
                .catch(() => setNote("Couldn't remove them."));
            }}
          >
            Remove {data.emptyIdle.toLocaleString()} empty guests (idle 30+ days)
          </button>
        </p>
      )}
      {note && <p className={s.muted}>{note}</p>}
      <section className={`${ins.card} ${ins.tableBox}`} aria-label="Players">
        <table className={`${ins.table} ${s.accTable}`}>
          <thead>
            <tr>
              <th>Player</th>
              <th style={{ textAlign: "left" }}>Email</th>
              <th style={{ textAlign: "left" }}>Joined</th>
              <th style={{ textAlign: "left" }}>Last seen</th>
              <th>Level</th>
              <th>Games</th>
              <th style={{ textAlign: "left" }}>Age answer</th>
              <th style={{ textAlign: "left" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {data?.rows.map((p) => (
              <tr key={p.id} onClick={() => onOpen(p.id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onOpen(p.id)}>
                <td>
                  <span className={s.who}>
                    {hatEmoji[p.hat] || <HopsBadge size={16} />} <b>{p.name}</b>
                    {p.username ? <em>@{p.username}</em> : <em className={s.dim}>guest</em>}
                    <Flag code={p.country} />
                  </span>
                </td>
                <td style={{ textAlign: "left" }}>
                  <PlayerEmail p={p} />
                </td>
                <td style={{ textAlign: "left" }} className={ins.mono}>
                  {shortDate(p.created_at)}
                </td>
                <td style={{ textAlign: "left" }} className={ins.mono}>
                  {ago(p.seen_at)}
                </td>
                <td className={ins.mono}>{p.level}</td>
                <td className={ins.mono}>{(p.plays ?? 0).toLocaleString()}</td>
                <td style={{ textAlign: "left" }}>{p.username ? AGE_ANSWER[p.age ?? 0] ?? "Not asked" : <span className={s.dim}>—</span>}</td>
                <td style={{ textAlign: "left" }}>
                  <span className={s.stTag} data-st={p.status ?? "fine"}>
                    {STATUS_WORD[p.status ?? "fine"] ?? p.status}
                  </span>
                </td>
              </tr>
            ))}
            {data && !data.rows.length && (
              <tr>
                <td colSpan={8} className={ins.empty}>
                  Nobody here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className={s.tableFoot}>
          <span>Click a player for their account page: overview, games, people, chat, reports and steps, account tools.</span>
          {pages > 1 && (
            <span className={s.tablePager}>
              <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>
                ‹ Newer
              </button>
              <span className={ins.mono}>
                {page + 1} / {pages.toLocaleString()}
              </span>
              <button type="button" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>
                Older ›
              </button>
            </span>
          )}
        </div>
      </section>
    </div>
  );
}

/** Account tools on the account page (Admin › Players › one account): rename, reset name, ban, delete, and the owners' tools. */
function PlayerTools({ id, onDeleted }: { id: string; onDeleted: () => void }) {
  const [d, setD] = useState<{ user: Player; scores: Score[] } | null>(null);
  const canTools = useCan("accounts");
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

  const patch = async (body: object, done: string) => {
    try {
      await api(`admin/players/${id}`, { method: "PATCH", body });
      setMsg(done);
      load();
    } catch (e) {
      setMsg(e instanceof ApiError ? e.code.replace(/_/g, " ") : "Failed");
    }
  };

  if (!d) return <p className={s.muted}>{msg || "Loading…"}</p>;
  return (
    <>
      <h3>Name</h3>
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
        <button type="button" className={s.btnGhost} onClick={() => void patch({ resetName: true }, "Name reset.")}>
          Reset name
        </button>
      </form>
      <h3>Account</h3>
      <p className={s.muted}>Banning the account signs them out everywhere and hides them from leaderboards. For chat only, use Warn, Mute or Ban at the top.</p>
      <div className={s.actions}>
        {d.user.banned ? (
          <button type="button" className={s.btnGhost} onClick={() => void patch({ banned: false }, "Unbanned.")}>
            Unban account
          </button>
        ) : (
          <button type="button" className={s.btnWarn} onClick={() => void patch({ banned: true }, "Banned and signed out. Hidden from leaderboards.")}>
            Ban account
          </button>
        )}
        <button
          type="button"
          className={s.btnDanger}
          onClick={() => {
            if (window.confirm(`Delete ${d.user.name} and all their scores?`))
              void api(`admin/players/${id}`, { method: "DELETE" })
                .then(onDeleted)
                .catch((e) => setMsg(e instanceof ApiError ? e.code.replace(/_/g, " ") : "Failed"));
          }}
        >
          Delete account
        </button>
      </div>
      {msg && <p className={s.msg}>{msg}</p>}
      {canTools && <AccountTools id={id} claimed={!!d.user.username} have={d.user.ach ?? []} onChanged={load} />}
    </>
  );
}

/** Their recent scores, with edit (owners' "accounts" tools) and delete. */
function PlayerScores({ id }: { id: string }) {
  const [rows, setRows] = useState<Score[] | null>(null);
  const canTools = useCan("accounts");
  const load = useCallback(() => {
    api<{ user: Player; scores: Score[] }>(`admin/players/${id}`)
      .then((r) => setRows(r.scores))
      .catch(() => setRows([]));
  }, [id]);
  useEffect(load, [load]);
  if (!rows) return <p className={s.muted}>Loading…</p>;
  return <ScoreList rows={rows} onDeleted={load} onEdit={canTools ? (r) => void editScore(id, r.id, r.score, r.won).then((ok) => ok && load()) : undefined} />;
}

/* ---------------- Scores ---------------- */

const boardName = (mode: string) => (mode ? mode[0].toUpperCase() + mode.slice(1) : "");

function ScoreList({ rows, onDeleted, onOpen, onEdit }: { rows: Score[]; onDeleted: () => void; onOpen?: (id: string) => void; onEdit?: (r: Score) => void }) {
  if (!rows.length) return <p className={s.muted}>No games yet.</p>;
  const looks = rows.some((r) => r.odd != null);
  return (
    <div className={ins.tableBox}>
      <table className={`${ins.table} ${s.scoreTable}`}>
        <thead>
          <tr>
            {onOpen && <th>Player</th>}
            <th style={{ textAlign: "left" }}>Game</th>
            <th style={{ textAlign: "left" }}>Board</th>
            <th>Score</th>
            <th style={{ textAlign: "left" }}>When</th>
            {looks && <th style={{ textAlign: "left" }}>Looks</th>}
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={r.odd ? s.oddRow : undefined}>
              {onOpen && (
                <td>
                  {r.user_id ? (
                    <button type="button" className={s.linkBtn} onClick={() => onOpen(r.user_id!)}>
                      {r.name}
                      {!!r.banned && " (banned)"}
                    </button>
                  ) : (
                    r.name
                  )}
                </td>
              )}
              <td style={{ textAlign: "left" }}>
                <b>{gameName(r.game)}</b>
              </td>
              <td style={{ textAlign: "left" }}>{boardName(r.mode)}</td>
              <td className={ins.mono}>
                {r.won ? "" : <span className={s.dim} title="Not won">✕ </span>}
                {r.score.toLocaleString()}
                {onEdit && (
                  <button type="button" className={s.pencil} aria-label={`Edit score ${r.score}`} title="Edit score" onClick={() => onEdit(r)}>
                    ✎
                  </button>
                )}
              </td>
              <td style={{ textAlign: "left" }} className={ins.mono}>
                {ago(r.created_at)}
              </td>
              {looks && (
                <td style={{ textAlign: "left" }}>
                  <span className={s.stTag} data-st={r.odd ? "odd" : "ok"}>
                    {r.odd ? "Looks wrong" : "OK"}
                  </span>
                </td>
              )}
              <td>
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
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
    <div className={ins.page}>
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
      <section className={`${ins.card} ${ins.tableBox}`} aria-label="Scores">
        {rows ? <ScoreList rows={rows} onDeleted={load} onOpen={onOpen} /> : <p className={s.muted} style={{ padding: 18 }}>Loading…</p>}
        <div className={s.tableFoot}>
          “Looks wrong” marks a board&apos;s best when it is at least twice the next player&apos;s best (half the time on a time board). You decide. “Highest”
          shows the biggest numbers first; deleting a score removes it from every leaderboard.
        </div>
      </section>
    </div>
  );
}

/* ---------------- Ads: guide pages and the spots around the game on game pages (src/lib/adSettings.ts) ---------------- */

const AD_SLOT_INFO: [AdSlot, string, string][] = [
  ["g1", "Slot 1 · in-article", "After the 2nd section of every guide with 3 sections or more."],
  ["g2", "Slot 2 · in-article", "After the 5th section, only in long guides (6 sections or more)."],
  ["g3", "Slot 3 · end of guide", "After the questions, before More guides."],
  ["rail", "Side rail · 300×600", "Wide screens only (1440 px and up), in the margin beside the article. Stays in view while reading."],
];
const GAME_SLOT_INFO: [AdSlot, string, string][] = [
  ["p1", "Beside the game · 300×250", "Top of the cover column beside the game; on phones between the two rows of covers, below the game and its title. Shows covers while off."],
  ["p2", "Under the covers · 728×90", "Under the row of covers below the title. Screens 761 px and wider. Shows the daily puzzles banner while off."],
  ["p3", "Rail · 300×600", "Beside the quick answer and guide, above the leaderboard. Screens 1100 px and wider. Shows more games while off."],
  ["p4", "Left of the game · 160×600", "A slim column left of the game, 32 px from its edge. Screens 1800 px and wider only (never on phones, tablets or laptops). Shows game covers while off."],
];
const AD_LANGS: [string, string][] = [
  ["en", "English"],
  ["es", "Spanish"],
  ["pt", "Portuguese"],
  ["tr", "Turkish"],
  ["fr", "French"],
  ["de", "German"],
  ["pl", "Polish"],
  ["it", "Italian"],
  ["nl", "Dutch"],
  ["sv", "Swedish"],
  ["ja", "Japanese"],
  ["ko", "Korean"],
];
const AD_ERRORS: Record<string, string> = {
  bad_client: "Publisher ID should look like ca-pub-1234567890123456.",
  bad_slot: "Ad unit IDs are numbers only.",
  bad_path: "That isn't a gamelake.com page address.",
};

function AdsPanel() {
  const [ads, setAds] = useState<AdSettings | null>(null);
  const [msg, setMsg] = useState("");
  const [add, setAdd] = useState("");
  useEffect(() => {
    api<{ ads: AdSettings }>("admin/ads")
      .then((r) => setAds(r.ads))
      .catch(() => {});
  }, []);
  if (!ads) return <p className={s.muted}>Loading…</p>;

  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = await api<{ ads: AdSettings }>("admin/ads", { method: "PUT", body: ads });
      setAds(r.ads);
      setMsg("Saved. Pages pick it up within a minute.");
    } catch (x) {
      setMsg(x instanceof ApiError ? (AD_ERRORS[x.code] ?? "Couldn't save.") : "Couldn't save.");
    }
  };
  const setSlot = (k: AdSlot, v: Partial<{ on: boolean; id: string }>) => setAds({ ...ads, slots: { ...ads.slots, [k]: { ...ads.slots[k], ...v } } });
  const addExclude = () => {
    const p = adPath(add);
    if (!p) return setMsg(AD_ERRORS.bad_path);
    if (!ads.exclude.includes(p)) setAds({ ...ads, exclude: [...ads.exclude, p] });
    setAdd("");
    setMsg("");
  };

  return (
    <form className={s.adGrid} onSubmit={save}>
      <section className={s.card} aria-label="Switches">
      <h2>Switches</h2>
      <div className={s.adSwitches}>
        <SwitchRow
          title="Ads on guide pages"
          hint="Master switch for the four guide placements."
          on={ads.enabled}
          onChange={(on) => setAds({ ...ads, enabled: on })}
        />
        <SwitchRow
          title="Ads on game pages"
          hint="Master switch for the spots around the game. Never inside a game, on the home page, in embeds or in the app."
          on={ads.games}
          onChange={(on) => setAds({ ...ads, games: on })}
        />
        <SwitchRow
          title="Test mode"
          hint="Google shows test ads: check the layout without real impressions or clicks. Switch off before going live."
          on={ads.test}
          onChange={(on) => setAds({ ...ads, test: on })}
        />
        <SwitchRow
          title="Google's consent banner"
          hint="EU, UK and Switzerland see Google's banner (AdSense › Privacy & messaging) instead of ours. Switch on only after the message is published there."
          on={ads.cmp}
          onChange={(on) => setAds({ ...ads, cmp: on })}
        />
      </div>
      <label className={s.field}>
        AdSense publisher ID
        <input value={ads.client} placeholder="ca-pub-1234567890123456" onChange={(e) => setAds({ ...ads, client: e.target.value })} />
      </label>

      <h3>Languages</h3>
      <p className={s.muted}>Guides and game pages in a language that&apos;s switched off show no ads.</p>
      <div className={s.langs}>
        {AD_LANGS.map(([l, name]) => {
          const on = !ads.offLocales.includes(l);
          return (
            <button key={l} type="button" className={s.lang} aria-pressed={on} onClick={() => setAds({ ...ads, offLocales: on ? [...ads.offLocales, l] : ads.offLocales.filter((x) => x !== l) })}>
              {name}
            </button>
          );
        })}
      </div>

      <h3>Pages without ads</h3>
      <p className={s.muted}>Paste a guide&apos;s or game page&apos;s address. Each language&apos;s page is its own address.</p>
      <div className={s.addRow}>
        <input
          value={add}
          placeholder="https://gamelake.com/guides/backgammon-strategy/"
          aria-label="Page address"
          onChange={(e) => setAdd(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addExclude();
            }
          }}
        />
        <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={addExclude}>
          Add
        </button>
      </div>
      {ads.exclude.length > 0 && (
        <ul className={s.excluded}>
          {ads.exclude.map((p) => (
            <li key={p}>
              <a href={p} target="_blank" rel="noreferrer">
                {p}
              </a>
              <button type="button" aria-label={`Show ads on ${p} again`} onClick={() => setAds({ ...ads, exclude: ads.exclude.filter((x) => x !== p) })}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      </section>

      <section className={`${s.card} ${s.adUnits}`} aria-label="Ad units">
        <h2>Ad units</h2>
        <p className={s.muted}>One AdSense unit a spot. A spot shows only while its page&apos;s master switch is on, it is ticked and it has a unit ID.</p>
        {(
          [
            ["Guide pages", AD_SLOT_INFO, ads.enabled],
            ["Game pages", GAME_SLOT_INFO, ads.games],
          ] as const
        ).map(([head, info, master]) => (
          <div key={head} className={ins.tableBox}>
            <table className={`${ins.table} ${s.unitTable}`}>
              <thead>
                <tr>
                  <th>
                    {head.toUpperCase()}
                    {!master && <span className={s.unitOff}> · master switch off</span>}
                  </th>
                  <th style={{ textAlign: "left" }}>Unit ID</th>
                  <th>ON</th>
                </tr>
              </thead>
              <tbody>
                {info.map(([k, title, hint]) => {
                  const [name, size] = title.includes(" · ") && /\d+×\d+/.test(title) ? title.split(" · ") : [title, ""];
                  return (
                    <tr key={k}>
                      <td className={s.unitWhere}>
                        <b>
                          <span className={ins.mono}>{k}</span> {name}
                          {size && <span className={s.unitSize}> {size}</span>}
                        </b>
                        <div>{hint}</div>
                      </td>
                      <td style={{ textAlign: "left" }}>
                        <input className={s.slotId} value={ads.slots[k].id} placeholder="Ad unit ID" inputMode="numeric" aria-label={`${title} ad unit ID`} onChange={(e) => setSlot(k, { id: e.target.value })} />
                      </td>
                      <td>
                        <Switch on={ads.slots[k].on} onChange={(on) => setSlot(k, { on })} label={`${title} on`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      <div className={`${s.actions} ${s.adSave}`}>
        <button type="submit" className={s.btn}>
          Save ad settings
        </button>
        {msg && <p className={s.msg}>{msg}</p>}
      </div>
    </form>
  );
}

/* ---------------- Player reports: "Report a problem" from game pages ---------------- */

type Report = {
  id: number;
  kind: string;
  status: string;
  locale: string;
  ref: string | null;
  text: string;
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
const R_KINDS: [string, string][] = [
  ["", "All"],
  ["bug", "Bugs"],
  ["correction", "Translation and rules"],
  ["other", "Other"],
];
const C_STATUS: [string, string][] = [
  ["new", "New"],
  ["progress", "In progress"],
  ["done", "Done"],
  ["declined", "Won't do"],
];
const C_LANGS: [string, string][] = [
  ["en", "English"],
  ["es", "Spanish"],
  ["pt", "Portuguese"],
  ["tr", "Turkish"],
  ["fr", "French"],
  ["de", "German"],
  ["pl", "Polish"],
  ["it", "Italian"],
  ["nl", "Dutch"],
  ["sv", "Swedish"],
  ["ja", "Japanese"],
  ["ko", "Korean"],
];

/** Where in the admin header a section puts its own buttons. */
const HEAD_ACTIONS = "admin-head-actions";

function ReportsPanel() {
  const [kind, setKind] = useState("");
  const [status, setStatus] = useState("new");
  const [lang, setLang] = useState("");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Report[] | null>(null);
  const [newBy, setNewBy] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [openNote, setOpenNote] = useState<number | null>(null);
  const load = useCallback(() => {
    api<{ rows: Report[]; newByKind: Record<string, number> }>(`admin/contributions?${new URLSearchParams({ kind, status, lang })}`)
      .then((r) => {
        setRows(r.rows);
        setNewBy(r.newByKind);
      })
      .catch(() => setRows([]));
  }, [kind, status, lang]);
  useEffect(load, [load]);
  const patch = (id: number, body: Record<string, unknown>) => void api(`admin/contributions/${id}`, { method: "PATCH", body }).then(load);
  const needle = q.trim().toLowerCase();
  const shown = (rows ?? []).filter((r) => !needle || [r.text, r.ref, r.ref && gameName(r.ref), r.page].some((x) => x && x.toLowerCase().includes(needle)));
  const statusName = (k: string) => C_STATUS.find((x) => x[0] === k)?.[1] ?? k;
  const newAll = Object.values(newBy).reduce((n, x) => n + x, 0);

  return (
    <div className={s.contrib}>
      <div className={s.tabLine} role="tablist" aria-label="Kind">
        {R_KINDS.map(([k, label]) => {
          const n = k ? newBy[k] : newAll;
          return (
            <button key={k || "all"} type="button" role="tab" aria-selected={kind === k} onClick={() => setKind(k)}>
              {label}
              {!!n && <span className={s.count}>{n}</span>}
            </button>
          );
        })}
      </div>
      <div className={s.toolbar}>
        <div className={`${s.pills} ${s.wide}`} role="group" aria-label="Status">
          {[["", "All"] as [string, string], ...C_STATUS].map(([k, label]) => (
            <button key={k || "all"} type="button" aria-pressed={status === k} onClick={() => setStatus(k)}>
              {label}
            </button>
          ))}
        </div>
        <select className={s.narrow} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          {[["", "All"] as [string, string], ...C_STATUS].map(([k, label]) => (
            <option key={k || "all"} value={k}>
              {label}
            </option>
          ))}
        </select>
        <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">
          <option value="">All languages</option>
          {C_LANGS.map(([l, name]) => (
            <option key={l} value={l}>
              {name}
            </option>
          ))}
        </select>
        <input type="search" className={s.wide} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search text or game" aria-label="Search reports" style={{ flex: "0 1 260px" }} />
        {rows && (
          <span className={`${s.dim} ${s.wide}`} style={{ marginLeft: "auto", fontSize: 13 }}>
            {shown.length} {status ? statusName(status).toLowerCase() : "in all"} · newest first
          </span>
        )}
      </div>
      {!rows ? (
        <p className={s.muted}>Loading…</p>
      ) : shown.length === 0 ? (
        <p className={s.muted}>Nothing here.</p>
      ) : (
        <section className={`${ins.card} ${ins.tableBox}`} aria-label="Player reports">
          <table className={`${ins.table} ${s.reportTable}`}>
            <thead>
              <tr>
                <th>Kind</th>
                <th style={{ textAlign: "left" }}>Game</th>
                <th style={{ textAlign: "left" }}>Lang</th>
                <th style={{ textAlign: "left" }}>What they wrote</th>
                <th style={{ textAlign: "left" }}>When</th>
                <th style={{ textAlign: "left" }}>Status</th>
                <th style={{ textAlign: "left" }}>Internal note</th>
                <th aria-label="Delete" />
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td>
                    <span className={s.stTag} data-st={r.kind === "bug" ? "odd" : r.kind === "correction" ? "flagged" : "ok"}>
                      {r.kind === "bug" ? "Bug" : (R_KINDS.find((k) => k[0] === r.kind)?.[1] ?? r.kind)}
                    </span>
                  </td>
                  <td style={{ textAlign: "left" }}>
                    <b>{r.ref ? gameName(r.ref) : "—"}</b>
                    {r.page && <div className={`${ins.mono} ${s.dim}`}>{r.page}</div>}
                  </td>
                  <td style={{ textAlign: "left" }} className={ins.mono}>
                    {r.locale || "—"}
                  </td>
                  <td className={s.reportText}>
                    <div>{r.text}</div>
                    <div className={s.dim}>
                      {r.username ? `${r.user_name} (@${r.username})` : "Guest"}
                      {r.email && (
                        <>
                          {" · "}
                          <a href={`mailto:${r.email}`}>{r.email}</a>
                        </>
                      )}
                      {r.device && ` · ${r.device}`}
                      {r.assignee && ` · ${r.assignee} on it`}
                    </div>
                  </td>
                  <td style={{ textAlign: "left" }} className={ins.mono}>
                    {ago(r.created_at)}
                  </td>
                  <td style={{ textAlign: "left" }}>
                    <div className={s.reportActs}>
                      <select value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })} aria-label="Status">
                        {C_STATUS.map(([k, label]) => (
                          <option key={k} value={k}>
                            {label}
                          </option>
                        ))}
                      </select>
                      {r.status === "new" && (
                        <button type="button" className={s.btn} onClick={() => patch(r.id, { status: "progress" })}>
                          Start
                        </button>
                      )}
                      {r.status === "progress" && (
                        <button type="button" className={s.btn} onClick={() => patch(r.id, { status: "done" })}>
                          Mark done
                        </button>
                      )}
                      {r.status !== "new" && !r.assignee && (
                        <button type="button" className={s.btnGhost} onClick={() => patch(r.id, { assign: true })}>
                          Assign to me
                        </button>
                      )}
                    </div>
                  </td>
                  <td className={s.reportText}>
                    {openNote === r.id ? (
                      <div className={s.reportActs}>
                        <input
                          value={notes[r.id] ?? r.note ?? ""}
                          onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))}
                          placeholder="Only staff see it"
                          aria-label="Internal note"
                          maxLength={600}
                          autoFocus
                        />
                        <button
                          type="button"
                          className={s.btn}
                          onClick={() => {
                            patch(r.id, { note: notes[r.id] ?? r.note ?? "" });
                            setOpenNote(null);
                          }}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button type="button" className={s.noteBtn} onClick={() => setOpenNote(r.id)} aria-label={r.note ? `Edit note: ${r.note}` : "Add an internal note"}>
                        {r.note || <span className={s.dim}>Add note</span>}
                      </button>
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      className={s.iconBtn}
                      aria-label="Delete report"
                      title="Delete report"
                      onClick={() => {
                        if (window.confirm("Delete this report?")) void api(`admin/contributions/${r.id}`, { method: "DELETE" }).then(load);
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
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
  note?: string | null;
  reviewed_at?: number | null;
};
const STATUSES = ["new", "reviewing", "accepted", "declined"];
const STATUS_NAME: Record<string, string> = { new: "New", reviewing: "In review", accepted: "Accepted", declined: "Declined" };

/**
 * Game submissions as a review queue (23 Nov 2026, Shoaib: the page grew longer with every submission). One status at a time
 * (New first), one line per game, 25 a page, search; a line opens in place with the description, links, a private note,
 * the status buttons and a reply. Accepted and declined ones are out of the way under their own tabs.
 */
function DevelopersPanel() {
  const [status, setStatus] = useState("new");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [data, setData] = useState<{ rows: Submission[]; more: boolean; counts: Record<string, number> } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [area, setArea] = useState<"subs" | "embeds">("subs");
  const load = useCallback(() => {
    api<{ rows: Submission[]; more: boolean; counts: Record<string, number> }>(`admin/submissions?${new URLSearchParams({ status, q, page: String(page) })}`)
      .then(setData)
      .catch(() => {});
  }, [status, q, page]);
  useEffect(() => {
    const id = setTimeout(load, q ? 250 : 0);
    return () => clearTimeout(id);
  }, [load, q]);
  const patch = (id: number, body: { status?: string; note?: string }) => void api(`admin/submissions/${id}`, { method: "PATCH", body }).then(load);
  const all = data ? Object.values(data.counts).reduce((a, b) => a + b, 0) : 0;
  const pick = (st: string) => (setStatus(st), setPage(0), setOpen(null));

  return (
    <div className={s.contrib}>
      <div className={s.tabLine} role="tablist" aria-label="Developers">
        <button type="button" role="tab" aria-selected={area === "subs"} onClick={() => setArea("subs")}>
          Game submissions
          {!!data?.counts.new && <span className={s.count}>{data.counts.new}</span>}
        </button>
        <button type="button" role="tab" aria-selected={area === "embeds"} onClick={() => setArea("embeds")}>
          Embeds
        </button>
      </div>
      {area === "subs" && (
      <section className={s.card}>
        <h2>Game submissions</h2>
        <p className={s.muted}>Sent from the For developers page. Play the build, then reply by email if it&apos;s a fit. Never run a submitted build on gamelake.com without reviewing and rebuilding it.</p>
        <div className={s.toolbar}>
          <div className={s.pills} role="tablist" aria-label="Status">
            {[...STATUSES, ""].map((st) => (
              <button key={st || "all"} type="button" role="tab" aria-selected={status === st} aria-pressed={status === st} onClick={() => pick(st)}>
                {st ? STATUS_NAME[st] : "All"} <span className={s.dim}>{data ? (st ? (data.counts[st] ?? 0) : all) : ""}</span>
              </button>
            ))}
          </div>
          <input type="search" placeholder="Search title, name or email" value={q} onChange={(e) => (setQ(e.target.value), setPage(0))} aria-label="Search submissions" />
        </div>
        {!data ? (
          <p className={s.muted}>Loading…</p>
        ) : data.rows.length === 0 ? (
          <p className={s.muted}>{q ? "Nothing matches." : status === "new" ? "Nothing new to review." : "None here."}</p>
        ) : (
          <div className={s.queue}>
            {data.rows.map((r) => {
              const on = open === r.id;
              return (
                <div key={r.id} className={s.qItem} data-open={on || undefined}>
                  <button type="button" className={s.qRow} aria-expanded={on} onClick={() => setOpen(on ? null : r.id)}>
                    <span className={s.qMain}>
                      <b>{r.title}</b>
                      <small className={s.dim}>
                        {r.category} · {r.languages || r.locale} · {r.name}
                        {!r.source_url && " · no source code"}
                      </small>
                    </span>
                    <span className={s.qChip} data-st={r.status}>
                      {STATUS_NAME[r.status] ?? r.status}
                    </span>
                    <small className={s.qAgo}>{ago(r.created_at)}</small>
                  </button>
                  {on && (
                    <div className={s.qBody}>
                      <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>{r.description}</p>
                      <p className={s.muted} style={{ margin: 0 }}>
                        <a href={r.play_url} target="_blank" rel="noopener noreferrer nofollow">
                          Play the build ↗
                        </a>
                        {r.source_url && (
                          <>
                            {" · "}
                            <a href={r.source_url} target="_blank" rel="noopener noreferrer nofollow">
                              Source ↗
                            </a>
                          </>
                        )}
                        {" · "}
                        <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Your game on GameLake: ${r.title}`)}`}>Reply to {r.email}</a>
                      </p>
                      <label className={s.qNote}>
                        <span>Private note (only the team sees it)</span>
                        <textarea defaultValue={r.note ?? ""} maxLength={1000} rows={2} onBlur={(e) => e.target.value !== (r.note ?? "") && patch(r.id, { note: e.target.value })} />
                      </label>
                      <div className={s.qActions}>
                        {STATUSES.filter((st) => st !== r.status).map((st) => (
                          <button key={st} type="button" className={st === "accepted" ? s.btn : st === "declined" ? s.btnWarn : s.btnGhost} onClick={() => patch(r.id, { status: st })}>
                            {st === "new" ? "Back to New" : st === "reviewing" ? "Start review" : st === "accepted" ? "Accept" : "Decline"}
                          </button>
                        ))}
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
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {data && (page > 0 || data.more) && (
          <div className={s.tablePager}>
            <button type="button" className={s.btnGhost} disabled={page === 0} onClick={() => setPage(page - 1)}>
              Newer
            </button>
            <span className={s.dim}>Page {page + 1}</span>
            <button type="button" className={s.btnGhost} disabled={!data.more} onClick={() => setPage(page + 1)}>
              Older
            </button>
          </div>
        )}
      </section>
      )}
      {area === "embeds" && <EmbedSites />}
    </div>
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
  partner?: boolean;
  reviewed_at?: number | null;
  /** ref: its page named itself; hidden: its page hid its address and the browser named it; copy: our files on its own server */
  how?: string;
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
const HOW_NAME: Record<string, string> = { ref: "Referrer", hidden: "Hidden", copy: "Copied files" };
const HOW_WHY: Record<string, string> = {
  ref: "Their page sends its address when it loads our game, so we see it directly.",
  hidden: "Their page hides its address. Our embed asks the browser which page it is framed in (sites can't switch that off in Chrome, Edge or Safari), so the site shows up anyway.",
  copy: "They copied our game files onto their own server. Our code checks where it is running and reported this address back. Only the address is kept.",
};
const PAGE = 20;
type EmbTab = "sites" | "hidden" | "games" | "blocked";
type EmbChip = "all" | "new" | "past" | "partner" | "archived";

/**
 * Developers › Embeds (23 Nov 2026, built to the mockup Shoaib approved, see the working notes): four numbers,
 * then tabs instead of endless lists: Sites (chips, search, 20 a page, a row opens its details beside the table, full screen on
 * phones), Hidden and copied (sites found despite hiding their address, and copies of our files), Games (one line per game, opens
 * to its sites) and Blocked. Allow marks a new site as seen; Partner tags it; Block shows "play it on GameLake" in its frame.
 */
function EmbedSites() {
  const [data, setData] = useState<Embeds | null>(null);
  const [tab, setTab] = useState<EmbTab>("sites");
  const [chip, setChip] = useState<EmbChip>("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [openGame, setOpenGame] = useState<string | null>(null);
  const [gamesShown, setGamesShown] = useState(10);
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
  const setState = (site: string, body: { archived?: boolean; partner?: boolean; reviewed?: boolean }) =>
    void api("admin/embeds/sites", { method: "PUT", body: { site, ...body } }).then(load);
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

  const week = data.now - data.activeDays * 86_400;
  const archived = (x: EmbedSite) => x.archived_at != null && x.archived_at >= x.last_seen;
  const blocked = (x: EmbedSite) => !!blockFor(data.blocks, x.site);
  const isNew = (x: EmbedSite) => x.first_seen >= week && !x.reviewed_at && !x.partner;
  const statusOf = (x: EmbedSite) =>
    blocked(x) ? "Blocked" : x.partner ? "Partner" : archived(x) ? "Archived" : x.last_seen < week ? "Past" : isNew(x) ? (x.how === "copy" ? "Review" : "New") : "Allowed";
  const live = data.sites.filter((x) => !blocked(x));
  const active = live.filter((x) => x.last_seen >= week && !archived(x));
  const hiddenSites = data.sites.filter((x) => x.how === "hidden" || x.how === "copy");
  const copies = data.sites.filter((x) => x.how === "copy");
  const newCount = live.filter(isNew).length;

  const chips: [EmbChip, string, number][] = [
    ["all", "Active", active.length],
    ["new", "New this week", newCount],
    ["partner", "Partners", live.filter((x) => x.partner).length],
    ["past", "Past", live.filter((x) => x.last_seen < week && !archived(x)).length],
    ["archived", "Archived", live.filter(archived).length],
  ];
  let list: EmbedSite[];
  if (tab === "hidden") list = hiddenSites;
  else if (chip === "new") list = live.filter(isNew);
  else if (chip === "partner") list = live.filter((x) => x.partner);
  else if (chip === "past") list = live.filter((x) => x.last_seen < week && !archived(x));
  else if (chip === "archived") list = live.filter(archived);
  else list = active;
  const term = q.trim().toLowerCase();
  if (term) list = list.filter((x) => x.site.includes(term) || x.hosts.some((h) => h.includes(term)) || x.games.some((g) => gameName(g.game).toLowerCase().includes(term)));
  list = [...list].sort((a, b) => b.loads30 - a.loads30 || b.last_seen - a.last_seen);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const pg = Math.min(page, pages - 1);
  const rows = list.slice(pg * PAGE, pg * PAGE + PAGE);
  const picked = sel ? data.sites.find((x) => x.site === sel) ?? null : null;
  const pick = (t: EmbTab) => (setTab(t), setPage(0), setSel(null));

  const gameRows = data.perGame.map((g) => ({ ...g, sites: live.filter((x) => x.games.some((y) => y.game === g.game)).sort((a, b) => b.loads30 - a.loads30) }));

  const table = (
    <div className={s.embMain}>
      {tab === "sites" && (
        <div className={s.embChips} role="group" aria-label="Show">
          {chips.map(([id, label, n]) => (
            <button key={id} type="button" aria-pressed={chip === id} onClick={() => (setChip(id), setPage(0))}>
              {label} <span className={s.dim}>{n}</span>
            </button>
          ))}
        </div>
      )}
      {tab === "hidden" && (
        <p className={s.muted} style={{ margin: 0 }}>
          Sites that hid their address and were found anyway, and copies of our game files running on other servers.
          {data.unknown.loads > 0 && ` ${data.unknown.loads.toLocaleString()} more loads in 30 days came from pages that couldn't be named at all (Firefox, sandboxed frames).`}
        </p>
      )}
      {list.length === 0 ? (
        <p className={s.muted}>{term ? "Nothing matches." : tab === "hidden" ? "None found yet." : "No sites here."}</p>
      ) : (
        <div className={s.embTableBox}>
          <table className={s.embTable}>
            <thead>
              <tr>
                <th scope="col">Site</th>
                <th scope="col">How found</th>
                <th scope="col" className={s.num}>Games</th>
                <th scope="col" className={s.num}>Loads 30d</th>
                <th scope="col">Last seen</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.site} data-on={sel === x.site || undefined} onClick={() => setSel(x.site)}>
                  <th scope="row">
                    <button type="button" className={s.embSite} onClick={() => setSel(x.site)}>
                      {x.site}
                    </button>
                  </th>
                  <td>
                    <span className={s.embHow} data-how={x.how ?? "ref"}>
                      {HOW_NAME[x.how ?? "ref"]}
                    </span>
                  </td>
                  <td className={s.num}>{x.games.filter((g) => g.game !== "_copy").length || "–"}</td>
                  <td className={s.num}>
                    <b>{x.loads30.toLocaleString()}</b>
                  </td>
                  <td className={s.dim}>{ago(x.last_seen)}</td>
                  <td>
                    <span className={s.embStatus} data-st={statusOf(x)}>
                      {statusOf(x)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={s.embFoot}>
            <span>
              {pg * PAGE + 1}–{Math.min(list.length, pg * PAGE + PAGE)} of {list.length} · tap a row for details
            </span>
            {pages > 1 && (
              <div className={s.pager} style={{ margin: 0 }}>
                <button type="button" className={s.btnGhost} disabled={pg === 0} onClick={() => setPage(pg - 1)}>
                  Back
                </button>
                <span className={s.dim}>
                  {pg + 1} / {pages}
                </span>
                <button type="button" className={s.btnGhost} disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section className={s.card}>
      <div className={s.embHead}>
        <h2>Embeds</h2>
        <input type="search" value={q} onChange={(e) => (setQ(e.target.value), setPage(0))} placeholder="Search a site or game" aria-label="Search sites or games" />
      </div>
      <div className={s.tiles}>
        <div className={s.tile}>
          <span>Sites embedding</span>
          <b>{active.length}</b>
          <small>{newCount ? `+${newCount} new this week` : `seen in the last ${data.activeDays} days`}</small>
        </div>
        <div className={s.tile}>
          <span>Loads · 30 days</span>
          <b>{data.totals.loads.toLocaleString()}</b>
          <small>{data.totals.viewers.toLocaleString()} viewers, unique per day</small>
        </div>
        <div className={s.tile}>
          <span>Hidden sites found</span>
          <b style={{ color: hiddenSites.length - copies.length ? "var(--a-dn)" : undefined }}>{hiddenSites.length - copies.length}</b>
          <small>hid their address, found anyway</small>
        </div>
        <div className={s.tile}>
          <span>Copied game files</span>
          <b>{copies.length}</b>
          <small>our games hosted elsewhere</small>
        </div>
      </div>

      <div className={s.embTabs} role="tablist" aria-label="Embeds">
        {(
          [
            ["sites", "Sites", live.length],
            ["hidden", "Hidden and copied", hiddenSites.length],
            ["games", "Games", data.perGame.length],
            ["blocked", "Blocked", data.blocks.length],
          ] as [EmbTab, string, number][]
        ).map(([id, label, n]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => pick(id)}>
            {label} <span className={s.dim}>{n}</span>
          </button>
        ))}
      </div>

      {(tab === "sites" || tab === "hidden") && (
        <div className={s.embWrap}>
          {table}
          {picked && (
            <aside className={s.embDetail} aria-label={`Site ${picked.site}`}>
              <DrawerBack onClose={() => setSel(null)} label="Embeds" title={picked.site} />
              <div className={s.embDetailHead}>
                <div style={{ minWidth: 0 }}>
                  <small className={s.dim}>Site</small>
                  <h3>{picked.site}</h3>
                  {picked.hosts.some((h) => h !== picked.site) && <small className={s.dim}>{picked.hosts.filter((h) => h !== picked.site).join(", ")}</small>}
                </div>
                <button type="button" className={s.close} onClick={() => setSel(null)} aria-label="Close">
                  ✕
                </button>
              </div>
              <div className={s.embNums}>
                <div>
                  <small>Loads 30d</small>
                  <b>{picked.loads30.toLocaleString()}</b>
                </div>
                <div>
                  <small>Viewers 30d</small>
                  <b>{picked.viewers30.toLocaleString()}</b>
                </div>
                <div>
                  <small>First seen</small>
                  <b>{fmtDate(picked.first_seen)}</b>
                </div>
                <div>
                  <small>Status</small>
                  <b>{statusOf(picked)}</b>
                </div>
              </div>
              <div>
                <small className={s.dim}>How we found it</small>
                <p style={{ margin: "4px 0 0" }}>{HOW_WHY[picked.how ?? "ref"]}</p>
              </div>
              {picked.games.some((g) => g.game !== "_copy") && (
                <div>
                  <small className={s.dim}>Games on this site</small>
                  <div className={s.chips}>
                    {picked.games
                      .filter((g) => g.game !== "_copy")
                      .map((g) => (
                        <span key={g.game} title={`First seen ${fmtDate(g.first_seen)} · last seen ${fmtDate(g.last_seen)} · ${g.loads.toLocaleString()} loads in all`}>
                          {gameName(g.game)}
                        </span>
                      ))}
                  </div>
                </div>
              )}
              <div className={s.embActs}>
                {blocked(picked) ? (
                  <button type="button" className={s.btnGhost} onClick={() => unblock(blockFor(data.blocks, picked.site)!.host)}>
                    Unblock
                  </button>
                ) : (
                  <>
                    {isNew(picked) && (
                      <button type="button" className={s.btn} onClick={() => setState(picked.site, { reviewed: true })}>
                        Allow
                      </button>
                    )}
                    <button type="button" className={s.btnGhost} onClick={() => setState(picked.site, { partner: !picked.partner, reviewed: true })}>
                      {picked.partner ? "Not a partner" : "Mark as partner"}
                    </button>
                    <button type="button" className={s.btnGhost} onClick={() => setState(picked.site, { archived: !archived(picked) })} title="Hide from the lists until the site loads a game again">
                      {archived(picked) ? "Restore" : "Archive"}
                    </button>
                    <button type="button" className={s.btnWarn} onClick={() => askBlock(picked.site)}>
                      Block embeds
                    </button>
                  </>
                )}
              </div>
              <small className={s.dim}>Blocking shows a “Play this on gamelake.com” card inside their frame instead of the game.</small>
              <a href={`https://${picked.hosts[0] ?? picked.site}/`} target="_blank" rel="noopener noreferrer nofollow">
                Open the site in a new tab ↗
              </a>
            </aside>
          )}
        </div>
      )}

      {tab === "games" &&
        (gameRows.length ? (
          <div className={s.queue}>
            {gameRows.slice(0, gamesShown).map((g) => {
              const on = openGame === g.game;
              return (
                <div key={g.game} className={s.qItem} data-open={on || undefined}>
                  <button type="button" className={s.qRow} aria-expanded={on} onClick={() => setOpenGame(on ? null : g.game)}>
                    <span className={s.qMain}>
                      <b>{gameName(g.game)}</b>
                      <small className={s.dim}>
                        {g.sites.length} {g.sites.length === 1 ? "site" : "sites"} · {g.viewers.toLocaleString()} viewers
                      </small>
                    </span>
                    <b>{g.n.toLocaleString()}</b>
                    <small className={s.qAgo}>loads 30d</small>
                  </button>
                  {on && (
                    <div className={s.qBody}>
                      <div className={s.chips}>
                        {g.sites.slice(0, 12).map((x) => (
                          <button key={x.site} type="button" className={s.embChipBtn} onClick={() => (setTab("sites"), setChip("all"), setQ(x.site), setSel(x.site))}>
                            {x.site}
                          </button>
                        ))}
                      </div>
                      {g.sites.length > 12 && (
                        <button type="button" className={s.btnGhost} onClick={() => (setTab("sites"), setChip("all"), setQ(gameName(g.game)), setPage(0))}>
                          See all {g.sites.length} in Sites
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className={s.muted}>No game was embedded in the last 30 days.</p>
        ))}
      {tab === "games" && gameRows.length > gamesShown && (
        <div className={s.tablePager}>
          <button type="button" className={s.btnGhost} onClick={() => setGamesShown(gamesShown + 10)}>
            Show more ({gameRows.length - gamesShown} left)
          </button>
        </div>
      )}

      {tab === "blocked" && (
        <>
          <p className={s.muted}>Blocked sites (and their subdomains) get a “This game can’t be shown on this site — play it on GameLake” page instead of the game.</p>
          <form className={s.toolbar} onSubmit={submit}>
            <input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="Block a domain, e.g. example.com" aria-label="Domain to block" />
            <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason (optional)" aria-label="Reason" maxLength={200} />
            <button type="submit" className={s.btnWarn} disabled={!domain.trim()}>
              Block
            </button>
          </form>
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
        </>
      )}
      {msg && (
        <p className={s.msg} role="status">
          {msg}
        </p>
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
  admin: ["overview", "players", "scores", "contributions", "developers", "ads", "sponsors", "home"],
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
  // the add form folds away once the team has members (approved board): "+ Add to the team" opens it
  const [adding, setAdding] = useState<boolean | null>(null);

  const load = useCallback(() => {
    api<TeamInfo>("admin/staff").then(setInfo).catch(() => setMsg("Couldn't load the team."));
  }, []);
  useEffect(load, [load]);
  if (!info) return <p className={s.muted}>{msg || "Loading…"}</p>;
  const mine = info.you.role === "owner" ? info.perms : info.you.perms;
  const showAdd = adding ?? info.rows.length === 0;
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
        <div className={s.cardHead}>
          <h3>Members</h3>
          {!showAdd && (
            <button type="button" className={s.btn} onClick={() => setAdding(true)}>
              + Add to the team
            </button>
          )}
        </div>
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

      {showAdd && (
      <form className={s.card} onSubmit={add}>
        <div className={s.cardHead}>
          <h3>Add to the team</h3>
          {info.rows.length > 0 && (
            <button type="button" className={s.btnGhost} onClick={() => setAdding(false)}>
              Close
            </button>
          )}
        </div>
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
      )}
      {!showAdd && msg && <p className={s.msg}>{msg}</p>}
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

/** "Not counted" line in the sidebar: this browser is left out of analytics; the link does the same on the team's other devices. */
function NoCount() {
  const [copied, setCopied] = useState(false);
  return (
    <div className={s.noCount}>
      <span>✓ This device isn&apos;t counted</span>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText("https://gamelake.com/?nocount=1").then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        title="Open this link once on your phone or other browsers so your own visits are left out of the numbers"
      >
        {copied ? "Link copied" : "Copy link for your other devices"}
      </button>
    </div>
  );
}
