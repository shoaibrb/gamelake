"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ApiError, api, getAccount } from "@/lib/account";
import { hatEmoji } from "@/lib/accountStrings";
import { games } from "@/lib/games";
import s from "./admin.module.css";

type Stats = {
  players: number;
  accounts: number;
  banned: number;
  plays: number;
  playsToday: number;
  plays7: number;
  active1: number;
  active7: number;
  new7: number;
  perGame: { game: string; plays: number; players: number }[];
  perDay: { d: string; plays: number; players: number }[];
  funnel: { page: string; kind: string; n: number }[];
  byLocale: { locale: string; n: number }[];
  byDevice: { device: string; n: number }[];
  viewsPerDay: { d: string; n: number }[];
  visitorsPerDay?: { d: string; n: number }[];
  reminders: number;
};

const LOCALE_NAMES: Record<string, string> = { en: "English", es: "Español", pt: "Português", tr: "Türkçe", fr: "Français", de: "Deutsch" };
const PAGE_NAMES: Record<string, string> = { home: "Home page", me: "My games page" };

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
        <div className={s.bars}>
          {days.map((d) => (
            <div key={d.d} className={s.barCol} tabIndex={0}>
              <span className={s.tip}>
                <b>{new Date(`${d.d}T12:00:00Z`).toLocaleDateString("en", { month: "short", day: "numeric" })}</b>
                {d.n} {label}
                {d.extra ? ` · ${d.extra}` : ""}
              </span>
              <span className={s.bar} style={{ height: `${(d.n / max) * 100}%` }} />
              <span className={s.barLabel}>{Number(d.d.slice(8))}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function last14<T extends { d: string }>(rows: T[], make: (d: string, row?: T) => { d: string; n: number; extra?: string }) {
  const out: { d: string; n: number; extra?: string }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    out.push(make(d, rows.find((x) => x.d === d)));
  }
  return out;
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
type Player = { id: string; name: string; username: string | null; level: number; hat: string; banned: number; created_at: number; seen_at: number; plays?: number };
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

type Tab = "overview" | "players" | "scores" | "ads" | "developers" | "sponsors" | "team";
/** Which permission opens each tab (server/staff.ts checks the same on every request). */
const TAB_PERM: Record<Tab, string> = { overview: "overview", players: "players", scores: "scores", ads: "ads", developers: "developers", sponsors: "sponsors", team: "staff" };
const TAB_ORDER: Tab[] = ["overview", "players", "scores", "developers", "ads", "sponsors", "team"];
const PERM_INFO: Record<string, [string, string]> = {
  overview: ["Overview", "Visitors, plays and per-game numbers"],
  players: ["Players", "Find, rename, ban and delete players"],
  scores: ["Scores", "See and delete scores"],
  developers: ["Developers", "Game submissions and embed sites"],
  ads: ["Ads", "AdSense settings and placements"],
  sponsors: ["Sponsors", "Card backs and sponsor buttons on games"],
  staff: ["Team", "Add, change and remove admins and moderators"],
};

export function AdminPortal() {
  const [access, setAccess] = useState<"loading" | "signin" | "denied" | "offline" | "ok">("loading");
  const [tab, setTab] = useState<Tab>("overview");
  const [openPlayer, setOpenPlayer] = useState<string | null>(null);
  const [me, setMe] = useState<{ role: string; perms: string[] } | null>(null);

  useEffect(() => {
    if (!getAccount()?.user.claimed) {
      setAccess("signin");
      return;
    }
    api<{ role: string; perms: string[] }>("admin/me")
      .then((r) => {
        setMe({ role: r.role, perms: r.perms ?? [] });
        const first = TAB_ORDER.find((t) => (r.perms ?? []).includes(TAB_PERM[t]));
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

  return (
    <div className={s.wrap}>
      <div className={s.head}>
        <h1>Admin</h1>
        <nav className={s.tabs} aria-label="Admin sections">
          {TAB_ORDER.filter((t) => me?.perms.includes(TAB_PERM[t])).map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </nav>
      </div>
      {tab === "overview" && <Overview />}
      {tab === "players" && <Players onOpen={setOpenPlayer} />}
      {tab === "scores" && <Scores onOpen={setOpenPlayer} />}
      {tab === "ads" && <AdsPanel />}
      {tab === "developers" && <DevelopersPanel />}
      {tab === "sponsors" && <SponsorsPanel />}
      {tab === "team" && <TeamPanel />}
      {me && !me.perms.length && <p className={s.muted}>Your account has no admin sections yet. Ask an owner to give you access.</p>}
      {openPlayer && <PlayerDrawer id={openPlayer} onClose={() => setOpenPlayer(null)} />}
    </div>
  );
}

/* ---------------- Overview ---------------- */

function Overview() {
  const [st, setSt] = useState<Stats | null>(null);
  useEffect(() => {
    api<Stats>("admin/stats").then(setSt).catch(() => {});
  }, []);
  if (!st) return <p className={s.muted}>Loading…</p>;

  const tiles: [string, number, string?][] = [
    ["Players today", st.active1],
    ["Players this week", st.active7],
    ["Games played today", st.playsToday],
    ["Games this week", st.plays7],
    ["New players this week", st.new7],
    ["All players", st.players, `${st.accounts} with accounts`],
    ["All games played", st.plays],
    ["Banned", st.banned],
    ["Daily reminders on", st.reminders ?? 0],
  ];

  return (
    <>
      <div className={s.tiles}>
        {tiles.map(([label, n, sub]) => (
          <div key={label} className={s.tile}>
            <span>{label}</span>
            <b>{n.toLocaleString()}</b>
            {sub && <small>{sub}</small>}
          </div>
        ))}
      </div>

      <DayChart
        title="Visitors per day"
        sub="Unique visitors, last 14 days (UTC): a daily-changing anonymous id, no cookies, no stored IP. Hover a bar for page views (every page opened)."
        label="visitors"
        days={last14(st.visitorsPerDay ?? [], (d, r) => ({ d, n: r?.n ?? 0, extra: `${st.viewsPerDay.find((v) => v.d === d)?.n ?? 0} page views` }))}
      />
      <DayChart
        title="Games finished per day"
        sub="Last 14 days (UTC). Hover a bar for players that day."
        label="games"
        days={last14(st.perDay, (d, r) => ({ d, n: r?.plays ?? 0, extra: `${r?.players ?? 0} players` }))}
      />

      <section className={s.card}>
        <h2>Game funnel · last 7 days</h2>
        <p className={s.muted}>Opened the page → tapped to play → finished a game. A low “played” share means the page doesn’t pull people in; a low “finished” share means the game loses them.</p>
        {(() => {
          const pages = Array.from(new Set(st.funnel.map((f) => f.page)));
          const get = (p: string, k: string) => st.funnel.find((f) => f.page === p && f.kind === k)?.n ?? 0;
          const rows = pages
            .map((p) => ({ p, v: get(p, "view"), st: get(p, "start"), f: get(p, "finish") }))
            .sort((a, b) => b.v - a.v);
          if (!rows.length) return <p className={s.muted}>No visits recorded yet.</p>;
          const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "–");
          return (
            <div className={s.table}>
              <div className={`${s.tr} ${s.th} ${s.funnelRow}`}>
                <span>Page</span>
                <span>Opened</span>
                <span>Played</span>
                <span>Finished</span>
              </div>
              {rows.map((r) => (
                <div key={r.p} className={`${s.tr} ${s.funnelRow}`}>
                  <b>{PAGE_NAMES[r.p] ?? gameName(r.p)}</b>
                  <span>{r.v.toLocaleString()}</span>
                  <span>
                    {r.st.toLocaleString()} <small className={s.dim}>{PAGE_NAMES[r.p] ? "" : pct(r.st, r.v)}</small>
                  </span>
                  <span>
                    {r.f.toLocaleString()} <small className={s.dim}>{PAGE_NAMES[r.p] ? "" : pct(r.f, r.st)}</small>
                  </span>
                </div>
              ))}
            </div>
          );
        })()}
      </section>

      <div className={s.split}>
        <section className={s.card}>
          <h2>Languages · 7 days</h2>
          {st.byLocale.length ? <HBars rows={st.byLocale.map((r) => ({ label: LOCALE_NAMES[r.locale] ?? r.locale, n: r.n }))} /> : <p className={s.muted}>No visits yet.</p>}
        </section>
        <section className={s.card}>
          <h2>Devices · 7 days</h2>
          {st.byDevice.length ? <HBars rows={st.byDevice.map((r) => ({ label: r.device[0].toUpperCase() + r.device.slice(1), n: r.n }))} /> : <p className={s.muted}>No visits yet.</p>}
        </section>
      </div>

      <section className={s.card}>
        <h2>Most played this week</h2>
        {st.perGame.length ? (
          <HBars rows={st.perGame.map((g) => ({ label: gameName(g.game), n: g.plays, sub: `${g.players} players` }))} />
        ) : (
          <p className={s.muted}>No games played this week yet.</p>
        )}
      </section>
    </>
  );
}

/* ---------------- Players ---------------- */

function Players({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [data, setData] = useState<{ rows: Player[]; total: number } | null>(null);

  const load = useCallback(() => {
    api<{ rows: Player[]; total: number }>(`admin/players?${new URLSearchParams({ q, filter })}`)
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
          {["all", "accounts", "guests", "banned"].map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <p className={s.muted}>{data ? `${data.total.toLocaleString()} players` : "Loading…"}</p>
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
              {hatEmoji[p.hat] ?? "🐸"} <b>{p.name}</b>
              {p.username ? <em>@{p.username}</em> : <em className={s.dim}>guest</em>}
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
              {hatEmoji[d.user.hat] ?? "🐸"} {d.user.name}
            </h2>
            <p className={s.muted}>
              {d.user.username ? `@${d.user.username}` : "Guest"} · Level {d.user.level} · joined {ago(d.user.created_at)} · seen {ago(d.user.seen_at)}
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
  moderator: ["players", "scores"],
  admin: ["overview", "players", "scores", "developers", "ads", "sponsors"],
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
        <h3>Team</h3>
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

/* ---------------- Sponsors: card backs and buttons ---------------- */

type SponsorState = { buttons: Record<string, { on: boolean; label: string; url: string }>; backs: Record<string, number> };
const SPONSOR_ERRORS: Record<string, string> = {
  bad_url: "Links must start with https:// (or http://).",
  need_label_and_url: "A button that's on needs a label and a link.",
  bad_image: "Use a PNG, JPG or WebP picture.",
};
const sponsorError = (x: unknown) => (x instanceof ApiError && SPONSOR_ERRORS[x.code]) || "Couldn't save.";

/** Crop a picture to a card's shape (5:7) and shrink it, so every card back looks right and loads fast. */
async function toCardBack(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = url;
    });
    const W = 360;
    const H = 504;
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
    <div className={s.card}>
      <h3>Sponsors</h3>
      <p className={s.muted}>
        Per game: a sponsor button under the game, and for card games a sponsor picture on the card backs. Shown on gamelake.com only (games embedded on other sites
        keep the normal look). Changes reach players within a minute.
      </p>
      <div className={s.toolbar}>
        <input placeholder="Find a game" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Find a game" />
      </div>
      <ul className={s.teamList}>
        {list.map((g) => {
          const b = v.buttons[g.id];
          const isCards = g.category === "cards";
          return (
            <li key={g.id} className={s.teamRow}>
              <div className={s.teamHead}>
                <span>
                  <b>{g.name.en}</b>{" "}
                  {b?.on && <span className={s.roleTag}>Button on</span>} {isCards && v.backs[g.id] ? <span className={s.roleTag}>Card back</span> : null}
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
  );
}

function SponsorEditor({ gameId, cards, v, onSaved }: { gameId: string; cards: boolean; v: SponsorState; onSaved: (v: SponsorState) => void }) {
  const cur = v.buttons[gameId] ?? { on: false, label: "", url: "" };
  const [on, setOn] = useState(cur.on);
  const [label, setLabel] = useState(cur.label);
  const [url, setUrl] = useState(cur.url);
  const [pic, setPic] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const saveButton = async (e: FormEvent) => {
    e.preventDefault();
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}`, { method: "PUT", body: { on, label, url } }));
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
      setMsg("Card back saved.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const removeBack = async () => {
    try {
      onSaved(await api<SponsorState>(`admin/sponsors/${gameId}/back`, { method: "DELETE" }));
      setMsg("Card back removed: the normal GameLake back is back.");
    } catch (x) {
      setMsg(sponsorError(x));
    }
  };
  const ver = v.backs[gameId];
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
      {cards && (
        <div className={s.teamEdit}>
          <b>Card back</b>
          <div className={s.backRow}>
            {(pic || ver) && (
              // eslint-disable-next-line @next/next/no-img-element -- preview of an upload
              <img className={s.backPreview} src={pic ?? `/api/sponsor-back/${gameId}?v=${ver}`} alt="Sponsor card back" width={90} height={126} />
            )}
            <div className={s.teamEdit}>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                aria-label="Choose a card back picture"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) setPic(await toCardBack(f).catch(() => null));
                }}
              />
              <small className={s.muted}>Cropped to card shape (5:7). A simple logo on a plain background reads best on small cards.</small>
              <div className={s.actions}>
                <button type="button" className={s.btn} onClick={upload} disabled={!pic}>
                  Use this card back
                </button>
                {ver ? (
                  <button type="button" className={s.btnDanger} onClick={removeBack}>
                    Remove card back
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
