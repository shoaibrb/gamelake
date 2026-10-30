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
};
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

type Tab = "overview" | "players" | "scores" | "ads";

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

  if (access !== "ok")
    return (
      <div className={s.gate}>
        <h1>Admin</h1>
        <p>
          {access === "loading"
            ? "Checking access…"
            : access === "signin"
              ? "Sign in with your admin account first."
              : access === "denied"
                ? `@${getAccount()?.user.username} isn't an admin. Add it to ADMIN_USERNAMES in Cloudflare.`
                : "The API isn't reachable."}
        </p>
        {access !== "loading" && (
          <Link href="/me/" className={s.btn}>
            Go to My games
          </Link>
        )}
      </div>
    );

  return (
    <div className={s.wrap}>
      <div className={s.head}>
        <h1>Admin</h1>
        <nav className={s.tabs} aria-label="Admin sections">
          {(["overview", "players", "scores", "ads"] as Tab[]).map((t) => (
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

  // last 14 days including empty ones
  const days: { d: string; plays: number; players: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push(st.perDay.find((x) => x.d === d) ?? { d, plays: 0, players: 0 });
  }
  const maxDay = Math.max(1, ...days.map((d) => d.plays));
  const maxGame = Math.max(1, ...st.perGame.map((g) => g.plays));

  const tiles: [string, number, string?][] = [
    ["Players today", st.active1],
    ["Players this week", st.active7],
    ["Games played today", st.playsToday],
    ["Games this week", st.plays7],
    ["New players this week", st.new7],
    ["All players", st.players, `${st.accounts} with accounts`],
    ["All games played", st.plays],
    ["Banned", st.banned],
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

      <section className={s.card}>
        <h2>Games played per day</h2>
        <p className={s.muted}>Last 14 days (UTC). Hover a bar for players that day.</p>
        <div className={s.chart} role="img" aria-label={`Games played per day: ${days.map((d) => `${d.d} ${d.plays}`).join(", ")}`}>
          <div className={s.axis}>
            <span>{maxDay}</span>
            <span>0</span>
          </div>
          <div className={s.bars}>
            {days.map((d) => (
              <div key={d.d} className={s.barCol} tabIndex={0}>
                <span className={s.tip}>
                  <b>{new Date(`${d.d}T12:00:00Z`).toLocaleDateString("en", { month: "short", day: "numeric" })}</b>
                  {d.plays} games · {d.players} players
                </span>
                <span className={s.bar} style={{ height: `${(d.plays / maxDay) * 100}%` }} />
                <span className={s.barLabel}>{Number(d.d.slice(8))}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.card}>
        <h2>Games this week</h2>
        {!st.perGame.length ? (
          <p className={s.muted}>No games played this week yet.</p>
        ) : (
          <div className={s.hbars}>
            {st.perGame.map((g) => (
              <div key={g.game} className={s.hrow}>
                <span className={s.hname}>{gameName(g.game)}</span>
                <span className={s.htrack}>
                  <span style={{ width: `${(g.plays / maxGame) * 100}%` }} />
                </span>
                <span className={s.hval}>
                  {g.plays} <small>· {g.players} players</small>
                </span>
              </div>
            ))}
          </div>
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
