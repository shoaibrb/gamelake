"use client";

/**
 * Admin › Moderation (perm "moderation", server/moderation.ts). Table chat is only typed at private tables; the filter and
 * the auto-mutes do most of the work (Shoaib moderates alone, 18 Nov 2026), so this is a queue of what needs a person:
 * reports (with a copy of the chat), lines the filter stopped, mutes waiting on reports, appeals. A player's case file
 * keeps everything about them in one place and prints as a PDF for legal requests.
 */
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ApiError, api } from "@/lib/account";
import { games } from "@/lib/games";
import { Kpi } from "./Insights";
import { useCanExport } from "./exportAccess";
import s from "./insights.module.css";
import m from "./moderation.module.css";
import adm from "../admin.module.css";
import { DrawerBack } from "./DrawerBack";

type Report = { id: number; at: number; tbl: string; game: string; by_uid: string; by_name: string; uid: string; name: string; reason: string; reporters?: number; status?: string; action_id?: number | null };
type Line = { id: number; at: number; tbl: string; game: string; uid?: string; name: string; text: string; flag: string; shown: number };
type Action = { id: number; at: number; uid: string; name: string; kind: string; until: number | null; reason: string; by: string; reports?: string; appeal: string | null; appeal_at: number | null; appeal_status?: string; note?: string };
type Mute = { uid: string; until: number; kind: string; reason: string; action_id: number; name?: string };
type Queue = {
  reports: Report[];
  flagged: Line[];
  held: Mute[];
  appeals: Action[];
  mutes: Mute[];
  counts: { lines24: number; stopped24: number; reports7: number; steps30: number } | null;
};
type Case = {
  user: { id: string; name: string; username: string | null; created_at: number; seen_at: number; country: string | null; banned: number } | null;
  games: number;
  mute: { until: number; kind: string; reason: string; action: number } | null;
  actions: Action[];
  reports: Report[];
  made: { n: number; dismissed: number | null } | null;
  lines: Line[];
};
type Snapshot = { seats: ({ name: string; id?: string; bot?: boolean } | null)[]; lines: { id: number; seat: number; name: string; text: string; at: number; uid: string }[] };

const gameName = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const FOREVER = 50 * 365 * 86400;
const stamp = (t: number) => new Date(t * 1000).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const short = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  return new Date(t * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};
/** "oldest 5 h" for a queue's waiting items (unix seconds). */
const oldest = (ts: number[]) => {
  if (!ts.length) return "";
  const d = Date.now() / 1000 - Math.min(...ts);
  return `oldest ${d < 3600 ? `${Math.max(1, Math.round(d / 60))} min` : d < 86400 ? `${Math.round(d / 3600)} h` : `${Math.round(d / 86400)} d`}`;
};
const untilText = (u: number | null) => (!u ? "" : u - Date.now() / 1000 > FOREVER ? "until lifted" : `until ${stamp(u)}`);
const REASON: Record<string, string> = { rude: "Rude or hateful", sexual: "Sexual", personal: "Personal info", young: "Seems under 13", spam: "Spam or ads", other: "Something else" };
const FLAG: Record<string, string> = { words: "Swearing", insult: "Insult", rule: "Content rule", link: "Link", contact: "Contact app", number: "Phone number", personal: "Personal info" };
const reasonText = (r: string) => (r === "auto:filter" ? "Filter: stopped lines" : r === "auto:reports" ? "Reports from 2 people (waiting for review)" : r === "auto:network" ? "New account on a banned player's network (waiting for review)" : r);
const KIND: Record<string, string> = { auto: "Auto-mute", held: "Held for review", warn: "Warning", mute: "Mute", ban: "Chat ban", lift: "Lifted", dismiss: "Reports dismissed" };

type View = "reports" | "stopped" | "appeals" | "muted" | "search";

export function ModerationPanel() {
  const [q, setQ] = useState<Queue | null>(null);
  const [failed, setFailed] = useState(false);
  const [view, setView] = useState<View>("reports");
  const [open, setOpen] = useState<string | null>(null);
  const load = useCallback(() => {
    api<Queue>("admin/moderation")
      .then((d) => (setQ(d), setFailed(false)))
      .catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const tabs: [View, string, number | null][] = [
    ["reports", "Reports", q?.reports.length ?? null],
    ["stopped", "Stopped lines", q?.flagged.length ?? null],
    ["appeals", "Appeals", q?.appeals.length ?? null],
    ["muted", "Muted now", q?.mutes.length ?? null],
    ["search", "Search chat", null],
  ];

  return (
    <div className={s.page}>
      <section className={s.kpis} aria-label="Key numbers">
        <Kpi
          cap="Open reports"
          value={q ? String(q.reports.length) : "–"}
          sub={q ? [oldest(q.reports.map((r) => r.at)), q.counts ? `${q.counts.reports7} in 7 days` : ""].filter(Boolean).join(" · ") : undefined}
          onClick={() => setView("reports")}
          on={view === "reports"}
        />
        <Kpi
          cap="Appeals waiting"
          value={q ? String(q.appeals.length) : "–"}
          sub={q ? oldest(q.appeals.map((a) => a.appeal_at ?? a.at)) || "none waiting" : undefined}
          onClick={() => setView("appeals")}
          on={view === "appeals"}
        />
        <Kpi
          cap="Lines in 24 h"
          value={q?.counts ? String(q.counts.lines24) : "–"}
          sub={q?.counts ? `${q.counts.stopped24} stopped by the filter` : undefined}
          onClick={() => setView("stopped")}
          on={view === "stopped"}
        />
        <Kpi
          cap="Muted now"
          value={q ? String(q.mutes.length) : "–"}
          sub={q ? (q.held.length ? `${q.held.length} held until you look` : "none held for you") : undefined}
          onClick={() => setView("muted")}
          on={view === "muted"}
        />
      </section>

      <div className={adm.tabLine} role="tablist" aria-label="Queue">
        {tabs.map(([k, label, n]) => (
          <button key={k} type="button" role="tab" aria-selected={view === k} onClick={() => setView(k)}>
            {label}
            {n ? ` · ${n}` : ""}
          </button>
        ))}
      </div>

      {failed && <p className={s.muted}>Couldn&apos;t load the queue.</p>}

      {view === "reports" && (
        <section className={`${s.card} ${s.tableBox}`} aria-label="Reports">
          <table className={s.table}>
            <thead>
              <tr>
                <th>Reported</th>
                <th>Reason</th>
                <th>By</th>
                <th>People reporting</th>
                <th>Game · table</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {q?.reports.map((r) => (
                <tr key={r.id} onClick={() => setOpen(r.uid)}>
                  <td>
                    <b>{r.name}</b>
                  </td>
                  <td>{REASON[r.reason] ?? r.reason}</td>
                  <td>{r.by_name}</td>
                  <td>{r.reporters}</td>
                  <td>
                    {gameName(r.game)} · <span className={s.mono}>{r.tbl}</span>
                  </td>
                  <td>{short(r.at)}</td>
                </tr>
              ))}
              {q && !q.reports.length && (
                <tr>
                  <td colSpan={6} className={s.empty}>
                    No open reports.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}

      {view === "stopped" && (
        <section className={`${s.card} ${s.tableBox}`} aria-label="Stopped lines">
          <p className={s.muted} style={{ margin: "0 0 0 18px", paddingTop: 4 }}>
            Never shown to anyone. Two in 10 minutes mute for an hour, a third in a day for 24 hours, automatically.
          </p>
          <LineTable lines={q?.flagged ?? []} onWho={setOpen} empty="Nothing stopped in the last 30 days." />
        </section>
      )}

      {view === "appeals" && (
        <section className={s.card} aria-label="Appeals">
          {q?.appeals.map((a) => <AppealRow key={a.id} a={a} onDone={load} onWho={setOpen} />)}
          {q && !q.appeals.length && <p className={s.muted}>No appeals waiting.</p>}
        </section>
      )}

      {view === "muted" && (
        <section className={`${s.card} ${s.tableBox}`} aria-label="Muted now">
          <table className={s.table}>
            <thead>
              <tr>
                <th>Player</th>
                <th>Step</th>
                <th>Why</th>
                <th>Until</th>
              </tr>
            </thead>
            <tbody>
              {q?.mutes.map((x) => (
                <tr key={x.uid} onClick={() => setOpen(x.uid)}>
                  <td>
                    <b>{x.name ?? x.uid}</b>
                  </td>
                  <td>{KIND[x.kind] ?? x.kind}</td>
                  <td style={{ whiteSpace: "normal", maxWidth: 320 }}>{reasonText(x.reason)}</td>
                  <td>{untilText(x.until)}</td>
                </tr>
              ))}
              {q && !q.mutes.length && (
                <tr>
                  <td colSpan={4} className={s.empty}>
                    Nobody is muted.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}

      {view === "search" && <Search onWho={setOpen} />}

      <details className={`${s.card} ${m.howTo}`} aria-label="How chat is moderated">
        <summary>How chat is moderated</summary>
        <ul className={m.rules}>
          <li>Typing only at private tables, for accounts with 3 finished online games. Quick match is emotes only.</li>
          <li>The filter stops swearing, insults, the content rules, links, contact apps, phone numbers and requests for personal details in all 11 languages.</li>
          <li>2 stopped lines in 10 minutes: 1-hour mute. A 3rd in a day: 24 hours. 2 people reporting the same player in a week: muted until you look.</li>
          <li>3 confirmed steps (warnings or mutes) in a year: an automatic 7-day chat ban.</li>
          <li>Lines are kept 30 days, or a year for a player with a report or a step against them; reports, their chat copies and every step 1 year. Open a player and use Download case file for legal requests.</li>
          <li>A ban also covers the player&apos;s network (kept as a keyed hash, for the ban&apos;s length, at most 30 days): a NEW account typing from it is held until you look. Accounts made before the ban are never touched.</li>
        </ul>
      </details>

      {open && <CaseFile uid={open} onClose={() => (setOpen(null), load())} />}
    </div>
  );
}

function LineTable({ lines, onWho, empty }: { lines: Line[]; onWho?: (uid: string) => void; empty: string }) {
  return (
    <table className={s.table}>
      <thead>
        <tr>
          <th>Who</th>
          <th>Line</th>
          <th>Filter</th>
          <th>Game · table</th>
          <th>When</th>
        </tr>
      </thead>
      <tbody>
        {lines.map((l) => (
          <tr key={l.id} onClick={l.uid && onWho ? () => onWho(l.uid!) : undefined}>
            <td>
              <b>{l.name}</b>
            </td>
            <td className={m.text}>{l.text}</td>
            <td>{l.shown ? "" : <span className={s.tag}>{FLAG[l.flag] ?? l.flag}</span>}</td>
            <td>
              {gameName(l.game)} · <span className={s.mono}>{l.tbl}</span>
            </td>
            <td>{stamp(l.at)}</td>
          </tr>
        ))}
        {!lines.length && (
          <tr>
            <td colSpan={5} className={s.empty}>
              {empty}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

function Search({ onWho }: { onWho: (uid: string) => void }) {
  const [text, setText] = useState("");
  const [tbl, setTbl] = useState("");
  const [lines, setLines] = useState<Line[] | null>(null);
  const run = () => {
    const p = new URLSearchParams();
    if (text.trim()) p.set("q", text.trim());
    if (tbl.trim()) p.set("tbl", tbl.trim().replace(/\s/g, ""));
    api<{ lines: Line[] }>(`admin/moderation/log?${p}`)
      .then((r) => setLines(r.lines))
      .catch(() => setLines([]));
  };
  useEffect(run, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className={`${s.card} ${s.tableBox}`} aria-label="Search chat">
      <form
        className={m.searchRow}
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <input className={s.search} type="search" placeholder="Words in a line" aria-label="Words in a line" value={text} onChange={(e) => setText(e.target.value)} />
        <input className={s.search} style={{ maxWidth: 160 }} placeholder="Table code" aria-label="Table code" value={tbl} onChange={(e) => setTbl(e.target.value)} />
        <button type="submit" className={s.primary}>
          Search
        </button>
      </form>
      <p className={s.muted} style={{ margin: "0 18px 8px" }}>
        Empty search: the last 7 days. Lines are kept 30 days (a year for players with a report or a step against them).
      </p>
      <LineTable lines={lines ?? []} onWho={onWho} empty={lines ? "No lines found." : "Loading…"} />
    </section>
  );
}

function AppealRow({ a, onDone, onWho }: { a: Action; onDone: () => void; onWho: (uid: string) => void }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const decide = async (status: "upheld" | "overturned") => {
    setBusy(true);
    try {
      await api("admin/moderation/appeal", { method: "POST", body: { id: a.id, status, note } });
      onDone();
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className={m.appeal}>
      <div className={m.appealHead}>
        <button type="button" className={s.textLink} onClick={() => onWho(a.uid)}>
          {a.name}
        </button>
        <span className={s.tag}>{KIND[a.kind] ?? a.kind}</span>
        <span className={s.muted}>
          {reasonText(a.reason)} {untilText(a.until)} · appealed {a.appeal_at ? short(a.appeal_at) : ""}
        </span>
      </div>
      <blockquote className={m.quote}>{a.appeal}</blockquote>
      <input className={s.search} style={{ maxWidth: "100%", width: "100%" }} placeholder="Note for the record (optional)" aria-label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
      <div className={m.btnRow}>
        <button type="button" className={s.primary} disabled={busy} onClick={() => void decide("overturned")}>
          Overturn and lift
        </button>
        <button type="button" className={s.outline} disabled={busy} onClick={() => void decide("upheld")}>
          Keep the step
        </button>
      </div>
    </div>
  );
}

/** One player: everything kept about their chat, the steps to take, and the case file to print. */
export function CaseFile({ uid, onClose }: { uid: string; onClose: () => void }) {
  const canExport = useCanExport();
  const [c, setC] = useState<Case | null>(null);
  const [snap, setSnap] = useState<{ id: number; s: Snapshot | null } | null>(null);
  const [reason, setReason] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [only, setOnly] = useState<"all" | "stopped">("all");
  const load = useCallback(() => {
    api<Case>(`admin/moderation/user?uid=${encodeURIComponent(uid)}`).then(setC).catch(() => setErr("Couldn't load this player."));
  }, [uid]);
  useEffect(load, [load]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const openReports = c?.reports.filter((r) => r.status === "open").map((r) => r.id) ?? [];
  const act = async (kind: string, extra: Record<string, unknown> = {}) => {
    if ((kind === "warn" || kind === "mute" || kind === "ban") && !reason.trim()) {
      setErr("Write the reason first: the player sees it, and it goes in the case file.");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await api("admin/moderation/action", { method: "POST", body: { uid, kind, reason: reason.trim(), reports: openReports, ...extra } });
      setReason("");
      load();
    } catch (x) {
      setErr(x instanceof ApiError ? x.code : "Failed");
    } finally {
      setBusy(false);
    }
  };
  const showSnap = (id: number) =>
    snap?.id === id
      ? setSnap(null)
      : api<{ report: { snapshot: Snapshot | null } }>(`admin/moderation/report?id=${id}`)
          .then((r) => setSnap({ id, s: r.report.snapshot }))
          .catch(() => setSnap({ id, s: null }));
  const printCase = () => {
    document.body.classList.add(m.printing);
    const done = () => (document.body.classList.remove(m.printing), window.removeEventListener("afterprint", done));
    window.addEventListener("afterprint", done);
    window.print();
  };
  const u = c?.user;
  const lines = (c?.lines ?? []).filter((l) => only === "all" || !l.shown);

  return createPortal(
    <div className={`${s.scrim} ${m.caseScrim}`} onClick={onClose}>
      <div className={`${s.drawer} ${m.case}`} role="dialog" aria-label="Case file" onClick={(e) => e.stopPropagation()}>
        <DrawerBack onClose={onClose} title={u?.name} />
        <button type="button" className={`${s.close} ${m.noPrint}`} aria-label="Close" onClick={onClose}>
          ×
        </button>
        <p className={m.printOnly}>GameLake · chat case file · printed {stamp(Date.now() / 1000)}</p>
        <h2>{u?.name ?? "…"}</h2>
        <p className={s.muted}>
          {u?.username ? `@${u.username}` : "guest"} · id <span className={s.mono}>{uid}</span>
          {u && ` · joined ${stamp(u.created_at)} · last seen ${stamp(u.seen_at)}`}
          {u?.country && ` · ${u.country}`}
          {c && ` · ${c.games} online games`}
          {u?.banned ? " · account banned" : ""}
        </p>
        {c?.mute ? (
          <p className={m.status}>
            <b>{KIND[c.mute.kind] ?? c.mute.kind}</b> {untilText(c.mute.until)} · {reasonText(c.mute.reason)}
          </p>
        ) : (
          c && <p className={m.statusOk}>Can chat.</p>
        )}

        <div className={`${m.actions} ${m.noPrint}`}>
          <label className={m.reasonBox}>
            <span>Reason (the player sees it)</span>
            <textarea rows={2} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Insults towards another player" />
          </label>
          <div className={m.btnRow}>
            <button type="button" className={s.outline} disabled={busy} onClick={() => void act("warn")}>
              Warn
            </button>
            <button type="button" className={s.outline} disabled={busy} onClick={() => void act("mute", { minutes: 60 })}>
              Mute 1 h
            </button>
            <button type="button" className={s.outline} disabled={busy} onClick={() => void act("mute", { minutes: 1440 })}>
              Mute 24 h
            </button>
            <button type="button" className={s.outline} disabled={busy} onClick={() => void act("mute", { minutes: 10080 })}>
              Mute 7 days
            </button>
            <button type="button" className={`${s.outline} ${m.danger}`} disabled={busy} onClick={() => void act("ban", { days: 30 })}>
              Ban 30 days
            </button>
            <button type="button" className={`${s.outline} ${m.danger}`} disabled={busy} onClick={() => void act("ban", { days: 0 })}>
              Ban from chat
            </button>
          </div>
          <div className={m.btnRow}>
            {c?.mute && (
              <button type="button" className={s.primary} disabled={busy} onClick={() => void act("lift")}>
                Lift {c.mute.kind === "held" ? "the hold" : "the mute"}
              </button>
            )}
            {openReports.length > 0 && (
              <button type="button" className={s.outline} disabled={busy} onClick={() => void act("dismiss")}>
                Dismiss {openReports.length} report{openReports.length > 1 ? "s" : ""}
              </button>
            )}
            {canExport && (
              <button type="button" className={s.outline} onClick={printCase}>
                Download case file (PDF)
              </button>
            )}
          </div>
          {err && <p className={m.err}>{err}</p>}
        </div>

        <h3>Reports about them ({c?.reports.length ?? 0})</h3>
        {c?.made && <p className={s.muted}>They have reported others {c.made.n} times ({c.made.dismissed ?? 0} dismissed).</p>}
        {c?.reports.map((r) => (
          <div key={r.id} className={m.report}>
            <button type="button" className={m.reportHead} aria-expanded={snap?.id === r.id} onClick={() => void showSnap(r.id)}>
              <b>{REASON[r.reason] ?? r.reason}</b>
              <span>
                by {r.by_name} · {gameName(r.game)} · <span className={s.mono}>{r.tbl}</span> · {stamp(r.at)}
              </span>
              <span className={s.tag}>{r.status}</span>
            </button>
            {snap?.id === r.id && (
              <div className={m.snap}>
                {!snap.s?.lines.length && <p className={s.muted}>No chat lines at the table when this was reported.</p>}
                {snap.s?.lines.map((l) => (
                  <p key={l.id} className={l.uid === uid ? m.them : undefined}>
                    <span className={m.time}>{new Date(l.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                    <b>{l.name}</b> {l.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}

        <h3>Steps taken ({c?.actions.length ?? 0})</h3>
        {c?.actions.map((a) => (
          <div key={a.id} className={m.step}>
            <div>
              <b>{KIND[a.kind] ?? a.kind}</b> {untilText(a.until)} · {reasonText(a.reason)}
            </div>
            <div className={s.muted}>
              {stamp(a.at)} · by {a.by}
            </div>
            {a.appeal && (
              <div className={m.appealNote}>
                Appeal ({a.appeal_status}): “{a.appeal}”{a.note ? ` · ${a.note}` : ""}
              </div>
            )}
          </div>
        ))}

        <h3>
          Chat lines, last 30 days ({lines.length})
          <span className={`${s.chips} ${m.noPrint}`} style={{ display: "inline-flex", marginLeft: 12 }}>
            <button type="button" aria-pressed={only === "all"} onClick={() => setOnly("all")}>
              All
            </button>
            <button type="button" aria-pressed={only === "stopped"} onClick={() => setOnly("stopped")}>
              Stopped
            </button>
          </span>
        </h3>
        <div className={m.lines}>
          {lines.map((l) => (
            <p key={l.id}>
              <span className={m.time}>{stamp(l.at)}</span>
              <span className={s.mono}>{l.tbl}</span> {l.text} {!l.shown && <span className={s.tag}>{FLAG[l.flag] ?? l.flag} · not shown</span>}
            </p>
          ))}
          {c && !lines.length && <p className={s.muted}>No lines.</p>}
        </div>
      </div>
    </div>,
    document.body,
  );
}
