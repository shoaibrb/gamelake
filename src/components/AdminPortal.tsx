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

type Tab = "overview" | "players" | "scores" | "ads" | "developers";

export function AdminPortal() {
  const [access, setAccess] = useState<"loading" | "signin" | "denied" | "offline" | "ok">("loading");
  const [tab, setTab] = useState<Tab>("overview");
  const [openPlayer, setOpenPlayer] = useState<string | null>(null);

  useEffect(() => {
    if (!getAccount()?.user.claimed) {
      setAccess("signin");
      return;
    }
    api("admin/me")
      .then(() => setAccess("ok"))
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
          {(["overview", "players", "scores", "ads", "developers"] as Tab[]).map((t) => (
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
        title="Visits per day"
        sub="Pages opened, last 14 days (UTC). Counted anonymously, no cookies."
        label="visits"
        days={last14(st.viewsPerDay, (d, r) => ({ d, n: r?.n ?? 0 }))}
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
  const [embeds, setEmbeds] = useState<{ hosts: { host: string; n: number; games: number }[]; perGame: { game: string; n: number }[] } | null>(null);
  const load = useCallback(() => {
    api<{ rows: Submission[] }>(`admin/submissions?${new URLSearchParams({ status })}`)
      .then((r) => setRows(r.rows))
      .catch(() => {});
  }, [status]);
  useEffect(load, [load]);
  useEffect(() => {
    api<NonNullable<typeof embeds>>("admin/embeds")
      .then(setEmbeds)
      .catch(() => {});
  }, []);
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
      <section className={s.card}>
        <h2>Embeds · last 30 days</h2>
        <p className={s.muted}>Loads of embedded games, by the site they&apos;re on.</p>
        {!embeds ? (
          <p className={s.muted}>Loading…</p>
        ) : embeds.hosts.length === 0 ? (
          <p className={s.muted}>No embeds yet.</p>
        ) : (
          <div className={s.split}>
            <HBars rows={embeds.hosts.map((h) => ({ label: h.host, n: h.n, sub: `${h.games} game${h.games === 1 ? "" : "s"}` }))} />
            <HBars rows={embeds.perGame.map((g) => ({ label: gameName(g.game), n: g.n }))} />
          </div>
        )}
      </section>
    </>
  );
}
