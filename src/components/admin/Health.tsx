"use client";

/**
 * Admin › Health, as in the approved design: status cards, the errors players ran into (grouped, open/fixed),
 * detailed logging for one game, the switch to take a game off for repairs, and what to do when something breaks.
 * Data from server/health.ts (perm "health").
 */
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/account";
import { games } from "@/lib/games";
import { when } from "./Insights";
import s from "./insights.module.css";

type SiteError = {
  sig: string; msg: string; src: string; stack: string; game: string; page: string; level: string; devices: string; trail: string;
  ver: string; n: number; first_at: number; last_at: number; status: string;
};
type HealthData = { errors: SiteError[]; open: number; fixed: number; newToday: number; off: string[]; debug: { game: string; until: number } | null };

const gameName = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const ago = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  return d < 172800 ? "Yesterday" : `${Math.round(d / 86400)} days ago`;
};
/** "iOS, Safari, phone (8) · Windows, Chrome, desktop (7)" → "iPhone · Safari" style, most common first. */
function devicesOf(e: SiteError) {
  try {
    const list = Object.entries(JSON.parse(e.devices) as Record<string, number>).sort((a, b) => b[1] - a[1]);
    if (list.length > 2) return "Several";
    return list.map(([d]) => d.split(", ").slice(0, 2).join(" · ")).join(", ");
  } catch {
    return "";
  }
}
/** The file and function the error came from, short. */
const whereOf = (e: SiteError) => {
  const m = /at (?:\w+\.)?(\w+) .*?\/([\w-]+\.\w+):\d+/.exec(e.stack);
  if (m) return `${m[2]} · ${m[1]}`;
  return (e.src || e.page || "").replace(/^https?:\/\/[^/]+/, "").replace(/:\d+(:\d+)?$/, "");
};

export function HealthPanel() {
  const [status, setStatus] = useState<"open" | "fixed">("open");
  const [data, setData] = useState<HealthData | null>(null);
  const [failed, setFailed] = useState(false);
  const [openSig, setOpenSig] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [dbgGame, setDbgGame] = useState("*");
  const [busy, setBusy] = useState(false);
  const [tables, setTables] = useState<boolean | null>(null);
  const [site, setSite] = useState<boolean | null>(null);
  const [rollback, setRollback] = useState(false);

  const load = useCallback(() => {
    api<HealthData>(`admin/health?status=${status}`)
      .then((r) => {
        setData(r);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }, [status]);
  useEffect(load, [load]);
  useEffect(() => {
    fetch("/api/config", { cache: "no-store" })
      .then((r) => setSite(r.ok))
      .catch(() => setSite(false));
    fetch("/rt/status", { cache: "no-store" })
      .then((r) => r.json() as Promise<{ online?: boolean }>)
      .then((r) => setTables(!!r.online))
      .catch(() => setTables(false));
  }, []);
  const post = (path: string, body: Record<string, unknown>) => {
    setBusy(true);
    void api(`admin/${path}`, { method: "POST", body })
      .then(load)
      .finally(() => setBusy(false));
  };

  const sorted = [...games].sort((a, b) => a.name.en.localeCompare(b.name.en));
  const offSet = new Set(data?.off ?? []);
  // games that are off come first, then the rest by name
  const shown = sorted
    .filter((g) => !q || g.name.en.toLowerCase().includes(q.toLowerCase()) || g.id.includes(q.toLowerCase()))
    .sort((a, b) => Number(offSet.has(b.id)) - Number(offSet.has(a.id)));
  const until = data?.debug ? new Date(data.debug.until * 1000).toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" }).toLowerCase() : "";
  const dot = (ok: boolean | null) => <span className={s.bigDot} style={{ background: ok === false ? "#ff6b2c" : ok ? "#7ee2a8" : "#3a4d68" }} />;

  return (
    <div className={s.page}>
      {failed && <p className={s.muted}>Could not load Health. Check your connection and reload.</p>}
      <section aria-label="Status" className={s.status3}>
        <div className={`${s.card} ${s.statusCard}`}>
          {dot(site)}
          <div>
            <div className={s.statusTitle}>{site === false ? "Website not answering" : "Website up"}</div>
            <div className={s.muted13}>Checked when you open this page</div>
          </div>
        </div>
        <div className={`${s.card} ${s.statusCard}`}>
          {dot(tables)}
          <div>
            <div className={s.statusTitle}>{tables === false ? "Online tables down" : "Online tables up"}</div>
            <div className={s.muted13}>{tables === false ? "Table server not answering" : "Table server answering"}</div>
          </div>
        </div>
        <div className={`${s.card} ${s.statusCard}`} style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
          <div>
            <div className={s.statusTitle}>Last release: {when(process.env.NEXT_PUBLIC_BUILD_AT ?? "").replace(/^Today/, "today")}</div>
            <div className={s.muted13}>Version {process.env.NEXT_PUBLIC_BUILD}</div>
          </div>
          <button type="button" className={s.link} aria-expanded={rollback} onClick={() => setRollback(!rollback)}>
            How to roll back
          </button>
        </div>
      </section>
      {rollback && (
        <section className={`${s.card} ${s.note}`}>
          In Cloudflare: Workers &amp; Pages › gamelake › Deployments. Find the last release that worked, open its ⋯ menu and choose
          Rollback. The site is back in about a minute. The full guide is in the GameLake project docs (Rollback and recovery).
        </section>
      )}

      <div className={s.cols}>
        <section className={`${s.card} ${s.tableBox}`} style={{ flex: "3 1 600px", padding: 0 }} aria-label="Errors">
          <div className={s.top} style={{ padding: "18px 20px 10px" }}>
            <h2>Errors in the last 30 days</h2>
            <div className={s.chips}>
              <button type="button" aria-pressed={status === "open"} onClick={() => setStatus("open")}>
                Open {data?.open ?? ""}
              </button>
              <button type="button" aria-pressed={status === "fixed"} onClick={() => setStatus("fixed")}>
                Fixed {data?.fixed ?? ""}
              </button>
            </div>
          </div>
          <table className={`${s.table} ${s.errTable}`}>
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "left", paddingLeft: 20 }}>WHAT WENT WRONG</th>
                <th scope="col" style={{ textAlign: "left" }}>GAME</th>
                <th scope="col" style={{ textAlign: "left" }}>WHERE</th>
                <th scope="col">TIMES</th>
                <th scope="col" style={{ paddingRight: 20 }}>LAST SEEN</th>
              </tr>
            </thead>
            <tbody>
              {(data?.errors ?? []).map((e) => (
                <ErrorRow
                  key={e.sig}
                  e={e}
                  open={openSig === e.sig}
                  onToggle={() => setOpenSig(openSig === e.sig ? null : e.sig)}
                  busy={busy}
                  off={!!e.game && offSet.has(e.game)}
                  post={post}
                />
              ))}
              {data && !data.errors.length && (
                <tr>
                  <td colSpan={5} className={s.empty}>
                    {status === "open" ? "No errors. All quiet." : "Nothing marked fixed."}
                  </td>
                </tr>
              )}
              {!data && !failed && (
                <tr>
                  <td colSpan={5} className={s.empty}>
                    Loading…
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {status === "open" && !!data?.errors.length && (
            <div className={s.tableFoot}>
              <button type="button" className={s.link} disabled={busy} onClick={() => post("health/status", { sigs: data.errors.map((e) => e.sig), status: "fixed" })}>
                Mark all fixed
              </button>
            </div>
          )}
          {status === "fixed" && !!data?.errors.length && (
            <div className={s.tableFoot}>
              <button type="button" className={s.link} disabled={busy} onClick={() => post("health/clear", {})}>
                Delete fixed errors
              </button>
            </div>
          )}
          <div className={s.logStrip}>
            {data?.debug ? (
              <>
                <span>
                  Detailed logging is on for {data.debug.game === "*" ? "every game" : gameName(data.debug.game)} until {until}.
                </span>
                <button type="button" className={s.outline} style={{ marginLeft: "auto" }} disabled={busy} onClick={() => post("health/debug", { minutes: 0 })}>
                  Turn off now
                </button>
              </>
            ) : (
              <>
                <span>Need more detail? Turn on detailed logging for one game.</span>
                <label className={s.logPick}>
                  <span>Game</span>
                  <select value={dbgGame} onChange={(e) => setDbgGame(e.target.value)}>
                    <option value="*">Every game</option>
                    {sorted.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name.en}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" className={s.teal} disabled={busy} onClick={() => post("health/debug", { game: dbgGame, minutes: 60 })}>
                  Detailed for 1 hour
                </button>
              </>
            )}
          </div>
        </section>

        <section className={s.card} style={{ flex: "1 1 300px" }} aria-label="Switch a game off">
          <h2>Switch a game off</h2>
          <p className={s.muted} style={{ margin: "0 0 12px" }}>
            Players see “Back soon, we’re fixing this game” and three other games to play. The rest of the site keeps running.
          </p>
          <input className={s.search} style={{ width: "100%", boxSizing: "border-box", marginBottom: 6 }} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
          <div className={s.switchList}>
            {shown.map((g) => {
              const off = offSet.has(g.id);
              return (
                <div key={g.id} className={s.row}>
                  <span style={{ fontWeight: 600 }}>{g.name.en}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={!off}
                    aria-label={`${g.name.en} live`}
                    disabled={busy || !data}
                    className={s.switch}
                    onClick={() => post("health/off", { game: g.id, off: !off })}
                  >
                    <span />
                  </button>
                </div>
              );
            })}
          </div>
          <p className={s.muted13} style={{ marginTop: 12 }}>
            On = live. Takes about a minute to reach players. Embeds on other sites are not affected.
          </p>
        </section>
      </div>

      <section className={`${s.card} ${s.steps3}`} aria-label="If something goes wrong">
        <div>
          <div className={s.capLime}>1 · One game broken</div>
          <p>Switch it off here. Nothing else changes.</p>
        </div>
        <div>
          <div className={s.capLime}>2 · Whole site wrong after a release</div>
          <p>Roll back in Cloudflare (3 clicks, see “How to roll back” above). The site is back in about a minute.</p>
        </div>
        <div>
          <div className={s.capLime}>3 · Data looks wrong</div>
          <p>The database can be put back to any minute of the last 30 days (Cloudflare D1 time travel).</p>
        </div>
      </section>
    </div>
  );
}

function ErrorRow({
  e,
  open,
  onToggle,
  busy,
  off,
  post,
}: {
  e: SiteError;
  open: boolean;
  onToggle: () => void;
  busy: boolean;
  off: boolean;
  post: (path: string, body: Record<string, unknown>) => void;
}) {
  const isNew = e.first_at > Date.now() / 1000 - 86400;
  return (
    <>
      <tr aria-expanded={open} onClick={onToggle} onKeyDown={(k) => k.key === "Enter" && onToggle()} tabIndex={0} style={{ cursor: "pointer" }}>
        <td style={{ textAlign: "left", paddingLeft: 20 }}>
          <div className={s.errMsg}>
            {isNew && <span className={s.newPill}>NEW</span>}
            {e.level === "warn" && <span className={s.warnPill}>WARNING</span>}
            <span className={s.errText} title={e.msg}>
              {e.msg}
            </span>
          </div>
          <div className={s.mono}>{whereOf(e)}</div>
        </td>
        <td style={{ textAlign: "left" }}>{e.game ? gameName(e.game) : "Site"}</td>
        <td style={{ textAlign: "left" }} className={s.ink2}>
          {devicesOf(e)}
        </td>
        <td className={s.hot}>{e.n}</td>
        <td className={s.ink2} style={{ paddingRight: 20 }}>
          {ago(e.last_at)}
        </td>
      </tr>
      {open && (
        <tr className={s.detailRow}>
          <td colSpan={5}>
            <p className={s.muted13}>
              First seen {ago(e.first_at)} · version {e.ver || "?"} · page {e.page || "?"}
            </p>
            <pre className={s.stack}>
              {[e.src && `File: ${e.src}`, e.stack, e.trail && `\nLast steps (detailed logging):\n${e.trail}`].filter(Boolean).join("\n")}
            </pre>
            <div className={s.actions}>
              <button type="button" className={s.primary} disabled={busy} onClick={() => post("health/status", { sigs: [e.sig], status: e.status === "fixed" ? "open" : "fixed" })}>
                {e.status === "fixed" ? "Reopen" : "Mark fixed"}
              </button>
              {e.game && !off && (
                <button type="button" className={s.outline} disabled={busy} onClick={() => post("health/off", { game: e.game, off: true })}>
                  Switch {gameName(e.game)} off
                </button>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
