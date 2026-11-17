"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ApiError, api, getAccount } from "@/lib/account";
import { hatEmoji } from "@/lib/accountStrings";
import { games } from "@/lib/games";
import { ACCENT_BASE, ACCENT_MIN, LOOK_LINE_MAX, cleanHex, cleanLook, contrast, onAccentFor, type SponsorLook } from "@/lib/sponsorLook";
import { setIgnored } from "@/lib/consent";
import s from "./admin.module.css";
import { HopsBadge } from "@/components/HopsBadge";
import { GamesInsights, InsightsOverview, PeopleInsights, PersonDrawer } from "./admin/Insights";
import { HealthPanel } from "./admin/Health";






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

type Tab = "overview" | "games" | "people" | "health" | "players" | "scores" | "contributions" | "ads" | "developers" | "sponsors" | "team";
/** Which permission opens each tab (server/staff.ts checks the same on every request). */
const TAB_PERM: Record<Tab, string> = { overview: "overview", games: "overview", people: "overview", health: "health", players: "players", scores: "scores", contributions: "contributions", ads: "ads", developers: "developers", sponsors: "sponsors", team: "staff" };
const TAB_ORDER: Tab[] = ["overview", "games", "people", "health", "players", "scores", "contributions", "sponsors", "ads", "developers", "team"];
/** The sidebar: sections grouped by what you're there to do. */
const NAV: { group: string; tabs: Tab[] }[] = [
  { group: "Insights", tabs: ["overview", "games", "people"] },
  { group: "Live", tabs: ["health"] },
  { group: "Community", tabs: ["players", "scores", "contributions"] },
  { group: "Partners", tabs: ["sponsors", "ads", "developers"] },
  { group: "Settings", tabs: ["team"] },
];
/** Phones: these sit in the tab bar; everything else is under More. */
const PHONE_TABS: Tab[] = ["overview", "games", "health"];
const TAB_INFO: Record<Tab, [string, string]> = {
  overview: ["Overview", "Real people only. Bots, data-centre traffic, your own visits and test runs are left out."],
  games: ["Games", "What people open, play, finish and quit. Click a game for the details."],
  people: ["Players and returns", "Who comes back, how long they stay, and what they share with friends."],
  health: ["Health", "Is anything broken, and what to do about it."],
  players: ["Accounts", "Find a player, rename, ban or delete."],
  scores: ["Scores", "Recent and top scores; remove ones that look wrong."],
  contributions: ["Contributions", "Translation fixes, bug reports, game ideas and corrections sent from the Contribute page and game pages."],
  sponsors: ["Sponsors", "Sponsor buttons, logos, chips, table colours, card backs and jigsaw puzzles, per game."],
  ads: ["Ads", "AdSense switch, publisher ID and placements."],
  developers: ["Developers", "Game submissions and the sites that embed our games."],
  team: ["Team", "Who can use this portal, and what each person may do."],
};
/** The period choices on the insight pages (days; 1 = today). */
const PERIODS: Partial<Record<Tab, number[]>> = { overview: [1, 7, 30, 90], games: [1, 7, 30, 90], people: [7, 30, 90] };
const periodName = (n: number) => (n === 1 ? "Today" : `${n} days`);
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

const TAB_ICON: Partial<Record<Tab | "more", ReactNode>> = {
  overview: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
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
  const [me, setMe] = useState<{ role: string; perms: string[] } | null>(null);
  const [ranges, setRanges] = useState<Partial<Record<Tab, number>>>({ overview: 7, games: 7, people: 30 });
  const [newErrors, setNewErrors] = useState(0);
  const [more, setMore] = useState(false);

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
        if (allowed("health")) api<{ newToday: number }>("admin/health").then((h) => setNewErrors(h.newToday)).catch(() => {});
      })
      .catch((e) => setAccess(e instanceof ApiError && e.code === "not_admin" ? "denied" : e instanceof ApiError && e.status === 401 ? "signin" : "offline"));
  }, []);

  // Anyone who isn't a signed-in admin sees an ordinary "not found" page.
  if (access === "loading") return <div className={s.shell} />;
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

  const go = (t: Tab) => {
    setTab(t);
    setMore(false);
    history.replaceState(null, "", `#${t}`);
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
    </>
  );
  const phoneTabs = PHONE_TABS.filter(can);

  return (
    <div className={s.shell}>
      <nav aria-label="Admin sections" className={s.side}>
        <Link href="/" className={s.brand}>
          <b>gamelake</b>
          <span>Admin</span>
        </Link>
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
      </nav>
      <main className={s.adminMain}>
        <header className={s.sectionHead}>
          <div>
            <h1>{TAB_INFO[tab][0]}</h1>
            <p>{TAB_INFO[tab][1]}</p>
          </div>
          {periods && (
            <>
              <div className={`${s.seg} ${s.periodSeg}`} role="group" aria-label="Period">
                {periods.map((o) => (
                  <button key={o} type="button" aria-pressed={range === o} onClick={() => setRange(o)}>
                    {periodName(o)}
                  </button>
                ))}
              </div>
              <select className={s.periodPick} aria-label="Period" value={range} onChange={(e) => setRange(Number(e.target.value))}>
                {periods.map((o) => (
                  <option key={o} value={o}>
                    {periodName(o)}
                  </option>
                ))}
              </select>
            </>
          )}
        </header>
        {tab === "overview" && <InsightsOverview range={range} onGo={(t, g) => (setGamePick(g ?? null), go(t))} />}
        {tab === "games" && <GamesInsights range={range} initial={gamePick} health={() => go("health")} />}
        {tab === "people" && <PeopleInsights range={range} />}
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
      </main>
      <nav aria-label="Admin sections" className={s.tabBar}>
        {phoneTabs.map((t) => (
          <button key={t} type="button" aria-current={tab === t ? "page" : undefined} onClick={() => go(t)}>
            <Icon k={t} />
            {TAB_INFO[t][0]}
            {t === "health" && newErrors > 0 && <span className={s.badge}>{newErrors}</span>}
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
