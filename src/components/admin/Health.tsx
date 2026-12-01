"use client";

/**
 * Admin › Health, as in the approved design: status cards, the errors players ran into (grouped, open/fixed),
 * detailed logging for one game, the switch to take a game off for repairs, and what to do when something breaks.
 * Data from server/health.ts (perm "health").
 */
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { api } from "@/lib/account";
import { games } from "@/lib/games";
import { GAME_TAGS, TAG_LABELS, tagOf, type GameTag, type TagSetting } from "@/lib/gameTags";
import { when } from "./Insights";
import s from "./insights.module.css";

export type SiteError = {
  sig: string; msg: string; src: string; stack: string; game: string; page: string; level: string; devices: string; trail: string;
  ver: string; n: number; first_at: number; last_at: number; status: string;
};
type HealthData = { errors: SiteError[]; open: number; fixed: number; ignored?: number; newToday: number; off: string[]; debug: { game: string; until: number } | null; crons?: Crons; tags?: TagSetting };
type CronErr = { at: number; error: string };
type Crons = {
  push_last?: { at: number; sent?: number; failed?: number };
  /** server/indexnow.ts `IndexNowNote` (kept in step by hand: the site build can't read Worker types) */
  indexnow_last?: {
    at: number;
    urls?: number;
    submitted?: number;
    left?: number;
    same?: boolean;
    waiting?: number;
    error?: string;
    total?: number;
    ok?: { at: number; n: number; via: string };
    no?: number;
    why?: string;
  };
  pages_clean?: { at?: number; total?: number; deleted?: number; left?: number; error?: string };
  agents_marked?: { at?: number; last?: number; total?: number };
  indexing?: { checked?: { day: string; ok: boolean; why: string } | null };
  cron_errors?: Record<string, CronErr>;
};
type Status = "open" | "ignored" | "fixed";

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

/** The advice's first sentence, for the table (the whole of it is in the row's details). */
const firstLine = (why: string) => {
  const m = /^(.+?[.:])(\s|$)/.exec(why);
  return m ? m[1].replace(/[.:]$/, "") : why;
};
export type Verdict = { sev: "high" | "medium" | "low"; act: "check" | "ignore"; why: string };
const SEV_ORDER = { high: 0, medium: 1, low: 2 };
const INJECTED = /^\/[^:.?]*(?:\?[^:]*)?:(?:[2-9]|\d{2,}):\d+$/;
const EXTENSION = /(?:chrome|moz|safari-web|ms-browser)-extension:|webkit-masked-url|extension\//i;
const IN_APP = /\biabjs:\/\/|Java object is gone/;
const GOOGLE_FONTS = /^https:\/\/fonts\.(?:gstatic|googleapis)\.com\//;
const DOM_MOVED = /Failed to execute '(?:removeChild|insertBefore)' on 'Node'/;
const NETWORK = /Failed to fetch|Load failed|NetworkError|network error|AbortError|operation was aborted|Fetch is aborted|ERR_NETWORK|ERR_INTERNET_DISCONNECTED/i;

/**
 * How serious an error looks and whether it needs a look, from what it is (a rule of thumb for Shoaib, not a verdict):
 * content-policy reports and dropped connections can't hurt players; errors that keep coming on many devices can.
 */
export function assess(e: SiteError): Verdict {
  const all = `${e.msg} ${e.src} ${e.stack}`;
  const many = devicesOf(e) === "Several";
  // already reported before pages dropped them: a script at line 2+ "of the page" was injected by an extension (our HTML is one line)
  if (INJECTED.test(e.src ?? "")) return { sev: "low", act: "ignore", why: "Comes from a browser extension on the player's device, not from GameLake. Nothing to fix." };
  if (EXTENSION.test(all)) return { sev: "low", act: "ignore", why: "Comes from a browser extension on the player's device, not from GameLake. Nothing to fix." };
  if (IN_APP.test(all))
    return { sev: "low", act: "ignore", why: "Comes from the Facebook/Instagram in-app browser's own script (it throws when the app closes the page), not from GameLake. Nothing to fix; pages no longer send these." };
  if (/Error creating WebGL context/.test(e.msg))
    return e.n >= 5 || many
      ? { sev: "medium", act: "check", why: `3D couldn't start ${e.n} times. Players now see a "couldn't start the 3D graphics" card with Reload; if it keeps climbing on one game, look for a renderer that isn't released when the game closes (releaseGL in games/shared/gl.ts).` }
      : { sev: "low", act: "ignore", why: "The player's browser couldn't start 3D graphics (GPU switched off or blocked, or too many 3D tabs). They now get a card with Reload instead of a broken game." };
  if (/^CSP would block/.test(e.msg)) {
    const what = e.msg.replace(/^CSP would block [\w-]+: ?/, "") || "inline";
    // every font is self-hosted and release-check refuses Google Fonts, so a Google Fonts request came from something on the player's device
    if (GOOGLE_FONTS.test(what))
      return {
        sev: "low",
        act: "ignore",
        why: "GameLake never loads Google Fonts (every font is stored on GameLake, and a release that loads them is refused), so a browser extension on the player's device asked for this one. Nothing was blocked. Don't add it to the policy.",
      };
    return {
      sev: "low",
      act: "check",
      why: `Report only: nothing was blocked and players saw no difference. The site's content policy doesn't list ${what}. If it's ours or a service we chose, it needs adding to public/_headers; if not, the code that loads it should change. Worth a look before the policy is switched on.`,
    };
  }
  // React finds a piece of the page moved or gone when Chrome's Translate or an extension rewrote the page's text under it
  if (DOM_MOVED.test(e.msg))
    return e.n >= 5 || many
      ? { sev: "medium", act: "check", why: `React lost track of part of the page ${e.n} times${many ? " on several kinds of device" : ""}. One-offs come from page translation or extensions; this many on one game may mean that game changes the page outside React.` }
      : { sev: "low", act: "ignore", why: "React lost track of part of the page, almost always because the player's browser translated the page or an extension changed its text. Nothing to fix unless it keeps coming on several devices." };
  if (/ResizeObserver loop/.test(e.msg)) return { sev: "low", act: "ignore", why: "A harmless browser notice about page layout. Nothing breaks for players." };
  if (/^(Uncaught )?Script error\.?$/.test(e.msg)) return { sev: "low", act: "ignore", why: "An error inside another site's script (the browser hides the details). GameLake can't fix it." };
  if (NETWORK.test(e.msg))
    return e.n >= 50 && many
      ? { sev: "medium", act: "check", why: `Requests failing on many devices (${e.n} times). Usually weak connections, but this many may mean a server or API problem.` }
      : { sev: "low", act: "ignore", why: "The player's connection dropped mid-request. Normal on phones; only worth a look if it keeps climbing fast." };
  if (/^Failed to load .*(googletagmanager|google-analytics|cloudflareinsights)/.test(e.msg))
    return { sev: "low", act: "ignore", why: "The visit counter script was blocked by the player's ad blocker or privacy setting. Normal; the game still works." };
  if (/^Failed to load /.test(e.msg))
    return e.n >= 5 || many
      ? { sev: "medium", act: "check", why: `A file the page needs didn't load ${e.n} times. Check the file exists on the live site and the page links the right name.` }
      : { sev: "low", act: "ignore", why: "A file didn't load once or twice, usually a weak connection or a tab left open over a release." };
  if (e.level === "warn") return { sev: "low", act: "ignore", why: "A warning caught by detailed logging. Useful while you're looking into a game, otherwise safe to ignore." };
  if (e.n >= 20 || many)
    return {
      sev: "high",
      act: "check",
      why: `Players ran into this ${e.n} times${many ? " on several kinds of device" : ""}. Open the file and steps below; if it stops the game working, switch the game off while it's fixed.`,
    };
  return { sev: "medium", act: "check", why: `Happened ${e.n} time${e.n === 1 ? "" : "s"} so far, on one kind of device. Check it when you can; it may be one browser's quirk.` };
}

export function HealthPanel() {
  const [status, setStatus] = useState<Status>("open");
  const [data, setData] = useState<HealthData | null>(null);
  const [failed, setFailed] = useState(false);
  const [openSig, setOpenSig] = useState<string | null>(null);
  const [dbgGame, setDbgGame] = useState("*");
  const [dbgMins, setDbgMins] = useState(60);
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
  const until = data?.debug ? new Date(data.debug.until * 1000).toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" }).toLowerCase() : "";
  const dot = (ok: boolean | null) => <span className={s.bigDot} style={{ background: ok === false ? "var(--a-bad)" : ok ? "var(--a-up)" : "var(--a-faint)" }} />;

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
        <section className={`${s.card} ${s.tableBox}`} style={{ flex: "1 1 100%", padding: 0 }} aria-label="Errors">
          <div className={s.top} style={{ padding: "18px 20px 10px" }}>
            <h2>Errors in the last 30 days</h2>
            <div className={s.chips}>
              <button type="button" aria-pressed={status === "open"} onClick={() => setStatus("open")}>
                Open {data?.open ?? ""}
              </button>
              <button type="button" aria-pressed={status === "ignored"} onClick={() => setStatus("ignored")}>
                Ignored {data?.ignored ?? ""}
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
                <th scope="col">LAST SEEN</th>
                <th scope="col" style={{ textAlign: "left", paddingRight: 20 }}>ADVICE</th>
              </tr>
            </thead>
            <tbody>
              {(data?.errors ?? [])
                .map((e) => ({ e, v: assess(e) }))
                .sort((a, b) => SEV_ORDER[a.v.sev] - SEV_ORDER[b.v.sev] || b.e.last_at - a.e.last_at)
                .map(({ e, v }) => (
                <ErrorRow
                  key={e.sig}
                  e={e}
                  v={v}
                  open={openSig === e.sig}
                  onToggle={() => setOpenSig(openSig === e.sig ? null : e.sig)}
                  busy={busy}
                  off={!!e.game && offSet.has(e.game)}
                  post={post}
                />
              ))}
              {data && !data.errors.length && (
                <tr>
                  <td colSpan={6} className={s.empty}>
                    {status === "open" ? "No errors. All quiet." : status === "ignored" ? "Nothing ignored." : "Nothing marked fixed."}
                  </td>
                </tr>
              )}
              {!data && !failed && (
                <tr>
                  <td colSpan={6} className={s.empty}>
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
          {status !== "open" && !!data?.errors.length && (
            <div className={s.tableFoot}>
              <button type="button" className={s.link} disabled={busy} onClick={() => post("health/clear", { status })}>
                Delete {status} errors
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
                <label className={s.logPick}>
                  <span>For</span>
                  <select value={dbgMins} onChange={(e) => setDbgMins(Number(e.target.value))}>
                    <option value={60}>1 hour</option>
                    <option value={24 * 60}>24 hours</option>
                  </select>
                </label>
                <button type="button" className={s.teal} disabled={busy} onClick={() => post("health/debug", { game: dbgGame, minutes: dbgMins })}>
                  Turn on
                </button>
              </>
            )}
          </div>
        </section>

      </div>

      <div className={s.healthGrid}>
        <GamesCard
          busy={busy || !data}
          off={offSet}
          tags={data?.tags ?? null}
          setOff={(game, off) => post("health/off", { game, off })}
          setTag={(game, tag) => post("health/tag", { game, tag })}
        />
        <CronCard crons={data?.crons} />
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
  v,
  open,
  onToggle,
  busy,
  off,
  post,
}: {
  e: SiteError;
  v: Verdict;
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
            <span className={`${s.sevPill} ${s[`sev_${v.sev}`]}`} title={v.why}>
              {v.sev === "high" ? "HIGH" : v.sev === "medium" ? "MEDIUM" : "LOW"} · {v.act === "check" ? "CHECK" : "IGNORE"}
            </span>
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
        <td className={s.ink2}>{ago(e.last_at)}</td>
        <td className={`${s.adviceCell} ${v.act === "check" ? s.adviceCheck : ""}`} style={{ textAlign: "left", paddingRight: 20 }} title={v.why}>
          <b>{v.act === "check" ? "Check:" : "Ignore:"}</b> {firstLine(v.why)}
        </td>
      </tr>
      {open && (
        <tr className={s.detailRow}>
          <td colSpan={6}>
            <p className={`${s.verdict} ${v.act === "check" ? s.verdictCheck : ""}`}>
              <b>{v.act === "check" ? "Check" : "Safe to ignore"}</b> · {v.why}
            </p>
            <p className={s.errFull}>{e.msg}</p>
            <p className={s.muted13}>
              First seen {ago(e.first_at)} · version {e.ver || "?"} · page {e.page || "?"}
            </p>
            <pre className={s.stack}>
              {[e.src && `File: ${e.src}`, e.stack, e.trail && `\nLast steps (detailed logging):\n${e.trail}`].filter(Boolean).join("\n")}
            </pre>
            <div className={s.actions}>
              <button type="button" className={s.primary} disabled={busy} onClick={() => post("health/status", { sigs: [e.sig], status: e.status === "open" ? "fixed" : "open" })}>
                {e.status === "fixed" ? "Reopen" : e.status === "ignored" ? "Stop ignoring" : "Mark fixed"}
              </button>
              {e.status === "open" && (
                <button type="button" className={s.outline} disabled={busy} onClick={() => post("health/status", { sigs: [e.sig], status: "ignored" })}>
                  Ignore (stays hidden if it comes back)
                </button>
              )}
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

/** The tables Worker's 15-minute timer: when each job last ran and its last failure (IndexNow sat silent for six days in Nov 2026). */
function CronCard({ crons }: { crons?: Crons }) {
  if (!crons) return null;
  const ago = (t?: number) => {
    if (!t) return "never";
    const m = Math.round((Date.now() / 1000 - t) / 60);
    return m < 60 ? `${m} min ago` : m < 2880 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
  };
  const until = (t: number) => new Date(t * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const ix = crons.indexnow_last;
  const errs = Object.entries(crons.cron_errors ?? {}).filter(([, e]) => Date.now() / 1000 - e.at < 7 * 86400);
  const pc = crons.pages_clean;
  const ag = crons.agents_marked;
  const chk = crons.indexing?.checked;
  const ixLine = ix?.error
    ? `Failed (${ix.error}).`
    : ix?.waiting
      ? `Refused${ix.no && ix.no > 1 ? ` ${ix.no} times in a row` : ""}, nothing sent. ${ix.left ?? 0} pages wait; next try ${until(ix.waiting)}.`
      : ix?.same
        ? "No new pages to send."
        : ix
          ? `${ix.submitted ?? 0} pages sent${ix.left ? `, ${ix.left} still to send` : ", nothing left"}.`
          : "Never ran.";
  // one row a job: what it is, when it last ran (✓ fine, ✗ failed or refused), what it did
  const jobs: { n: string; at?: number; bad: boolean; line: ReactNode }[] = [
    {
      n: "Daily puzzle reminders",
      at: crons.push_last?.at,
      bad: !!crons.push_last?.failed && !crons.push_last?.sent,
      line: crons.push_last ? `Last run sent ${crons.push_last.sent ?? 0} pushes, ${crons.push_last.failed ?? 0} failed.` : "Never ran.",
    },
    {
      n: "IndexNow",
      at: ix?.at,
      bad: !!(ix?.error || ix?.waiting),
      line: (
        <>
          {ixLine} Last accepted: {ix?.ok ? `${ix.ok.n} pages ${ago(ix.ok.at)} (${ix.ok.via})` : "none since 25 Nov 2026"}. Accepted in total: {ix?.total ?? 0} pages.
          {ix?.why && ix.waiting ? ` Search engine said: ${ix.why}` : ""}
        </>
      ),
    },
    {
      n: "Index watcher",
      at: chk ? Date.parse(`${chk.day}T12:00:00Z`) / 1000 : undefined,
      bad: false,
      line: chk ? (chk.ok ? `The next step is due: ${chk.why}` : `Not due yet: ${chk.why}`) : "Hasn't checked yet.",
    },
    {
      n: "Old deployments cleanup",
      at: pc?.at,
      bad: !!pc?.error,
      line: pc?.error
        ? `Failed: ${pc.error}`
        : pc
          ? `${pc.deleted ?? 0} deleted last run${pc.left ? ", more to go" : ", the newest 20 kept"}.`
          : "Never ran (needs the PAGES_TOKEN secret).",
    },
    {
      n: "AI agent marking",
      at: ag?.at,
      bad: false,
      line: ag ? `${ag.last ?? 0} browsers marked last run, ${ag.total ?? 0} in total.` : "Never ran.",
    },
  ];
  return (
    <section className={s.card} style={{ minWidth: 0, overflowWrap: "anywhere" }} aria-label="Scheduled jobs">
      <h2>Scheduled jobs</h2>
      {jobs.map((j) => (
        <div key={j.n} className={s.jobRow}>
          <div className={s.jobHead}>
            <b>{j.n}</b>
            <span className={!j.at ? s.ink2 : j.bad ? s.jobBad : s.jobOk}>
              {j.n === "Index watcher" && j.at ? (chk?.day === new Date().toISOString().slice(0, 10) ? "today" : chk?.day) : ago(j.at)}
              {j.at ? (j.bad ? " ✗" : " ✓") : ""}
            </span>
          </div>
          <div className={s.jobLine}>{j.line}</div>
          {j.n === "IndexNow" && <BrowserIndexNow refused={!!ix?.waiting} />}
        </div>
      ))}
      {errs.length > 0 && (
        <p className={s.jobBad}>
          Failures this week:{" "}
          {errs.map(([k, e]) => `${k} ${ago(e.at)}: ${e.error}`).join("; ")}
        </p>
      )}
    </section>
  );
}

/** Bing refuses IndexNow from Cloudflare's shared addresses (every slice from the Worker got 429 while the same request
 * from a home connection was accepted, 27 Nov 2026), so the team's browser sends the backlog: one page at a time, the
 * single-page form of IndexNow, a short pause between them. The answer can't be read (another site), so a page counts
 * as sent once its request went out. While the Worker is being refused this runs by itself when Health opens, at most
 * once every 6 hours per browser. */
const BING = "https://www.bing.com/indexnow";
const AUTO_KEY = "gl-indexnow-auto";
function BrowserIndexNow({ refused }: { refused: boolean }) {
  const [state, setState] = useState<{ busy: boolean; done: number; of: number; left: number | null; total?: number; err?: string }>({ busy: false, done: 0, of: 0, left: null });
  const send = useCallback(async () => {
    setState({ busy: true, done: 0, of: 0, left: null });
    try {
      const { key, urls, left } = await api<{ key: string; urls: string[]; left: number }>("admin/health/indexnow");
      setState((x) => ({ ...x, of: urls.length, left }));
      const sent: string[] = [];
      for (const u of urls) {
        try {
          await fetch(`${BING}?url=${encodeURIComponent(u)}&key=${key}`, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer" });
          sent.push(u);
        } catch {
          /* blocked by an extension or offline: this page stays for later */
        }
        setState((x) => ({ ...x, done: sent.length }));
        await new Promise((r) => setTimeout(r, 400));
      }
      const r = sent.length ? await api<{ total: number }>("admin/health/indexnow", { method: "POST", body: { urls: sent } }) : undefined;
      setState({ busy: false, done: sent.length, of: urls.length, left: left - sent.length, total: r?.total });
    } catch (e) {
      setState((x) => ({ ...x, busy: false, err: String((e as { detail?: string; message?: string })?.detail ?? (e as Error)?.message ?? e) }));
    }
  }, []);
  useEffect(() => {
    if (!refused) return;
    try {
      const last = Number(localStorage.getItem(AUTO_KEY) ?? 0);
      if (Date.now() - last < 6 * 3600 * 1000) return;
      localStorage.setItem(AUTO_KEY, String(Date.now()));
    } catch {
      return;
    }
    void send();
  }, [refused, send]);
  return (
    <p style={{ margin: "8px 0 0", fontSize: 13 }}>
      <button type="button" className={s.outline} disabled={state.busy} onClick={send}>
        {state.busy ? `Sending ${state.done} of ${state.of || "…"}` : "Send 50 now from this browser"}
      </button>{" "}
      <span style={{ color: "var(--ink-muted)" }}>
        {state.err
          ? `Couldn't send: ${state.err}`
          : !state.busy && state.of
            ? `${state.done} pages sent to Bing${state.left ? `, ${state.left} still to send` : ", nothing left"}.`
            : "Bing turns the server away, so your browser sends the pages (also by itself when this page opens)."}
      </span>
    </p>
  );
}

/** One place per game: is it live, and which badge sits beside its name (src/lib/gameTags.ts). */
function GamesCard({
  busy,
  off,
  tags,
  setOff,
  setTag,
}: {
  busy: boolean;
  off: Set<string>;
  tags: TagSetting | null;
  setOff: (game: string, off: boolean) => void;
  setTag: (game: string, tag: GameTag | "none" | "auto") => void;
}) {
  const [q, setQ] = useState("");
  const [only, setOnly] = useState<"all" | "off" | "badge">("all");
  const rows = [...games]
    .map((g) => ({ g, tag: tagOf(g.id, g.playtest, tags), off: off.has(g.id) }))
    .filter((r) => (only === "off" ? r.off : only === "badge" ? !!r.tag : true))
    .filter((r) => !q || r.g.name.en.toLowerCase().includes(q.toLowerCase()) || r.g.id.includes(q.toLowerCase()))
    // switched off first, then badged, then by name
    .sort((a, b) => Number(b.off) - Number(a.off) || Number(!!b.tag) - Number(!!a.tag) || a.g.name.en.localeCompare(b.g.name.en));
  const nOff = games.filter((g) => off.has(g.id)).length;
  const nBadge = games.filter((g) => tagOf(g.id, g.playtest, tags)).length;
  const pick = (id: string, playtest: boolean | undefined, v: string) => {
    // choosing what the code already gives clears the override, so a later code change still applies
    const dflt = playtest ? "playtest" : "none";
    setTag(id, v === dflt ? "auto" : (v as GameTag | "none"));
  };
  return (
    <section className={`${s.card} ${s.gamesCard}`} aria-label="Games">
      <div className={s.gamesHead}>
        <div>
          <h2>Games</h2>
          <p className={s.muted13}>Switch a game off (players see “Back soon” and three other games) or give it a badge beside its name. Changes reach players within a minute; embeds are not affected.</p>
        </div>
      </div>
      <div className={s.gamesTools}>
        <input className={s.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
        <div className={s.chips} role="group" aria-label="Show">
          <button type="button" aria-pressed={only === "all"} onClick={() => setOnly("all")}>All {games.length}</button>
          <button type="button" aria-pressed={only === "off"} onClick={() => setOnly("off")}>Off {nOff}</button>
          <button type="button" aria-pressed={only === "badge"} onClick={() => setOnly("badge")}>With a badge {nBadge}</button>
        </div>
      </div>
      <div className={s.gamesList}>
        <div className={s.gamesRowHead} aria-hidden="true">
          <span>GAME</span>
          <span>BADGE</span>
          <span>LIVE</span>
        </div>
        {rows.map(({ g, tag, off: isOff }) => (
          <div key={g.id} className={s.gamesRow} data-off={isOff || undefined}>
            <span className={s.gamesName}>
              {g.name.en}
              {isOff && <span className={s.offPill}>Off</span>}
            </span>
            <select className={s.badgeSel} value={tag ?? "none"} disabled={busy} aria-label={`${g.name.en} badge`} onChange={(e) => pick(g.id, g.playtest, e.target.value)}>
              <option value="none">No badge</option>
              {GAME_TAGS.map((t) => (
                <option key={t} value={t}>
                  {TAG_LABELS.en[t]}
                </option>
              ))}
            </select>
            <button type="button" role="switch" aria-checked={!isOff} aria-label={`${g.name.en} live`} disabled={busy} className={s.switch} onClick={() => setOff(g.id, !isOff)}>
              <span />
            </button>
          </div>
        ))}
        {!rows.length && <p className={s.empty}>No game matches.</p>}
      </div>
    </section>
  );
}
