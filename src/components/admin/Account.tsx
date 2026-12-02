"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { ApiError, api } from "@/lib/account";
import { games } from "@/lib/games";
import { countryName } from "./Insights";
import { CaseFile } from "./Moderation";
import { useDrawerBack } from "./DrawerBack";
import { useCan } from "./exportAccess";
import a from "./account.module.css";

/**
 * Admin › Players › one account (27 Nov 2026, Shoaib approved the canvas "Admin: account page",
 * https://claude.ai/artifact/BNp9cBYNMCnQQFqSS99gqt): a full page instead of the old side panel. Header with the player's own
 * age answer, the "Could be under 13" box (server/account.ts signals), then tabs: Overview, Games, People, Chat, Reports and
 * steps, Account tools. Times show in the player's own hours (visits.tz).
 */

type User = { id: string; name: string; username: string | null; level: number; xp: number | null; hat: string; country: string | null; created_at: number; seen_at: number; banned: number; age: number; email: string | null; email_ok: number; has_pass: number };
type Login = { provider: string; email: string | null; created_at: number };
type Said = { id: number; at: number; tbl: string; game: string; text: string; age: number | null };
type Review = { id: number; at: number; by: string; kind: string; note: string };
type Person = { id: string; name: string; username: string | null; age: number; banned: number; muted: boolean; friend: number | null; tables: number; games: string[]; last: number; how: string; lines: number; reported: "them" | "me" | "" };
type Signals = {
  said: Said[];
  reports: { id: number; at: number; tbl: string; game: string; by_uid: string; by_name: string; status: string }[];
  partners: { young: number; of: number } | null;
  reviews: Review[];
  decision: Review | null;
  flagged: Review | null;
  open: boolean;
};
type Ev = { at: number; k: string; game?: string; text: string; code?: string };
type Overview = {
  logins?: Login[];
  user: User;
  tz: number | null;
  devices: string[];
  mute: { kind: string; until: number; reason: string } | null;
  days: number;
  stats: { secs: number; visits: number; rounds: number; finished: number; scores: number; won: number; online: number; days: number; usual: number; longest: number; longestAt: number; lines: number; stopped: number; invites: number; came: number };
  heat: number[][];
  games: { game: string; n: number; secs: number; done: number }[];
  events: Ev[];
  people: Person[];
  peopleN: number;
  signals: Signals;
  reports: number;
};
type ChatLine = { id: number; at: number; uid: string; name: string; text: string; flag: string; shown: number; mine: boolean; age: number | null; theirAge: number };
type ChatTable = { tbl: string; game: string; first: number; last: number; young: boolean; reports: { id: number; at: number; by_name: string; reason: string; status: string }[]; lines: ChatLine[] };
type ChatData = { counts: Record<string, number>; more: boolean; tables: ChatTable[] };

type Tab = "overview" | "games" | "people" | "chat" | "steps" | "tools";

const gameName = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const dur = (s: number) => {
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h} h${m % 60 ? ` ${m % 60} m` : ""}`;
};
const ago = (t: number) => {
  const d = Date.now() / 1000 - t;
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  const n = Math.round(d / 86400);
  return n === 1 ? "yesterday" : `${n} days ago`;
};
const AGE_LABEL: Record<number, string> = { 0: "Not asked", 1: "13+", 2: "Under 13", 3: "Asked again" };
const AGE_CLASS: Record<number, string> = { 0: a.ageNone, 1: a.ageOk, 2: a.ageYoung, 3: a.ageNone };
const REVIEW: Record<string, string> = { young: "Treated as under 13", adult: "Age set to 13+", ask: "Asked their age again", clear: "Not a concern", flag: "Flagged for review", unflag: "Flag removed" };
const HOW: Record<string, string> = { friend: "Friend", "their invite": "Their invite", "my invite": "This player's invite", "quick match": "Quick match", "same table": "Same table", chat: "Chatted at a table" };
const EV: Record<string, [string, string]> = {
  round: ["", "blue"],
  invite: ["Made a table for friends", "amber"],
  join: ["Sat down at a table", "blue"],
  open: ["Opened a table link", "grey"],
  jfail: ["Couldn't get in", "grey"],
  friend: ["A friend sat down at their table", "lime"],
  gaveup: ["Left their invite, nobody came", "grey"],
  share: ["Shared a link", "grey"],
  quick: ["Quick match", "grey"],
  rematch: ["Asked for a rematch", "grey"],
  stopped: ["Chat line stopped", "red"],
  agesaid: ["Said an age in chat", "amber"],
  reqout: ["Friend request sent to", "lime"],
  reqin: ["Friend request from", "lime"],
  friends: ["Became friends with", "lime"],
  reported: ["Reported", "amber"],
  reports: ["Reported someone", "grey"],
  step: ["Chat step", "red"],
  admin: ["Team", "grey"],
};
const REASONS: Record<string, string> = { rude: "Rude or hateful", sexual: "Sexual", personal: "Personal info", young: "Seems under 13", spam: "Spam or ads", other: "Something else" };
/** A timeline line's words: report reasons and the team's age steps in plain words. */
function evText(e: Ev) {
  if (e.k === "reported" || e.k === "reports") {
    const [reason, ...rest] = e.text.split(" · ");
    return [REASONS[reason] ?? reason, ...rest].join(" · ");
  }
  if (e.k === "admin" && e.text.startsWith("age:")) {
    const [act, ...rest] = e.text.slice(4).split(" · ");
    return [REVIEW[act] ?? act, ...rest].join(" · ");
  }
  return e.text;
}
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A time shown in the player's own hours: `tz` = minutes east of UTC (null = UTC). */
function local(at: number, tz: number | null) {
  return new Date((at + (tz ?? 0) * 60) * 1000);
}
const hm = (d: Date) => `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
const dayLabel = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).toUpperCase();
const tzLabel = (tz: number | null) => {
  if (tz === null) return "UTC (no time zone from their device yet)";
  const sign = tz >= 0 ? "+" : "−";
  const m = Math.abs(tz);
  return `their own time (UTC${sign}${Math.floor(m / 60)}${m % 60 ? `:${String(m % 60).padStart(2, "0")}` : ""})`;
};

export function AccountPage({ id, onClose, onOpen, tools, scores }: { id: string; onClose: () => void; onOpen: (id: string) => void; tools: ReactNode; scores: ReactNode }) {
  useDrawerBack(onClose);
  const canMod = useCan("moderation");
  const [tab, setTab] = useState<Tab>("overview");
  const [days, setDays] = useState(30);
  const [o, setO] = useState<Overview | null>(null);
  const [err, setErr] = useState("");
  const [caseOpen, setCaseOpen] = useState(false);

  const load = useCallback(() => {
    api<Overview>(`admin/players/${id}/overview?days=${days}`)
      .then((r) => {
        setO(r);
        setErr("");
      })
      .catch(() => setErr("Couldn't load this player."));
  }, [id, days]);
  useEffect(load, [load]);
  useEffect(() => {
    setTab("overview");
    window.scrollTo({ top: 0 });
  }, [id]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && !caseOpen && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, caseOpen]);

  const u = o?.user;
  const title = u ? u.name : "Player";
  const flagged = !!o?.signals.flagged;

  const review = async (kind: string, note = "") => {
    try {
      await api(`admin/players/${id}/review`, { method: "POST", body: { kind, note } });
      load();
    } catch (x) {
      setErr(x instanceof ApiError ? x.code.replace(/_/g, " ") : "Failed");
    }
  };

  const tabs: [Tab, string, string | number | null][] = [
    ["overview", "Overview", null],
    ["games", "Games", o ? o.stats.scores : null],
    ["people", "People", o ? o.peopleN : null],
    ...(canMod ? ([["chat", "Chat", o ? o.stats.lines : null]] as [Tab, string, number | null][]) : []),
    ...(canMod ? ([["steps", "Reports and steps", o ? o.reports : null]] as [Tab, string, number | null][]) : []),
    ["tools", "Account tools", null],
  ];

  return (
    <div className={a.page}>
      <nav className={a.crumbs} aria-label="Breadcrumb">
        <button type="button" className={a.back} onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Accounts
        </button>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
      </nav>

      {err && <p className={a.err}>{err}</p>}
      {!o || !u ? (
        !err && <p className={a.muted}>Loading…</p>
      ) : (
        <>
          <section className={a.head}>
            <span className={a.avatar} aria-hidden="true">
              {(u.name || "?").slice(0, 1).toUpperCase()}
            </span>
            <div className={a.who}>
              <div className={a.nameRow}>
                <h1>{u.name}</h1>
                <span className={a.ink2}>{u.username ? `@${u.username}` : "guest"}</span>
                {u.country && <span className={a.muted}>· {countryName(u.country)}</span>}
              </div>
              <div className={a.muted}>
                Level {u.level}
                {u.xp != null && ` · ${u.xp.toLocaleString()} XP`} · joined {new Date(u.created_at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · last seen {ago(u.seen_at)}
                {o.devices.length > 0 && ` · ${o.devices.length} device${o.devices.length > 1 ? "s" : ""}`}
              </div>
              <SignIns u={u} logins={o.logins ?? []} />
              <div className={a.chips}>
                <span className={`${a.chip} ${AGE_CLASS[u.age] ?? a.ageNone}`}>Says: {AGE_LABEL[u.age] ?? "?"}</span>
                {o.mute ? <span className={`${a.chip} ${a.chipRed}`}>Chat: {o.mute.kind} until {new Date(o.mute.until * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span> : <span className={a.chip}>{u.age === 1 ? "Can chat" : "No chat"}</span>}
                {!!u.banned && <span className={`${a.chip} ${a.chipRed}`}>Account banned</span>}
                {flagged && <span className={`${a.chip} ${a.ageYoung}`}>Flagged by {o.signals.flagged!.by}</span>}
              </div>
            </div>
            {canMod && (
              <div className={a.actions}>
                <button type="button" className={a.btnAmber} onClick={() => void review(flagged ? "unflag" : "flag")}>
                  {flagged ? "Remove flag" : "Flag for review"}
                </button>
                <button type="button" className={a.btn} onClick={() => setCaseOpen(true)}>
                  Warn
                </button>
                <button type="button" className={a.btn} onClick={() => setCaseOpen(true)}>
                  Mute
                </button>
                <button type="button" className={a.btnRed} onClick={() => setCaseOpen(true)}>
                  Ban
                </button>
              </div>
            )}
          </section>

          {canMod && <Watch s={o.signals} age={u.age} tz={o.tz} review={review} openChat={() => setTab("chat")} openPeople={() => setTab("people")} />}

          <div role="tablist" aria-label="Account sections" className={a.tabs}>
            {tabs.map(([k, label, n]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} className={a.tab} onClick={() => setTab(k)}>
                {label}
                {n != null && <span className={k === "steps" && n ? a.tabWarn : a.tabN}>{n}</span>}
              </button>
            ))}
          </div>

          {tab === "overview" && <OverviewTab o={o} days={days} setDays={setDays} openPeople={() => setTab("people")} onOpen={onOpen} />}
          {tab === "games" && <GamesTab o={o}>{scores}</GamesTab>}
          {tab === "people" && <PeopleTab id={id} tz={o.tz} onOpen={onOpen} />}
          {tab === "chat" && canMod && <ChatTab id={id} tz={o.tz} openCase={() => setCaseOpen(true)} />}
          {tab === "steps" && canMod && <StepsTab o={o} openCase={() => setCaseOpen(true)} />}
          {tab === "tools" && (
            <div className={a.card}>
              {canMod && <AgeSet age={u.age} review={review} />}
              {tools}
            </div>
          )}

          {canMod && (
            <div className={a.phoneBar}>
              <button type="button" className={a.btnAmber} onClick={() => void review(flagged ? "unflag" : "flag")}>
                {flagged ? "Unflag" : "Flag"}
              </button>
              <button type="button" className={a.btn} onClick={() => setCaseOpen(true)}>
                Warn
              </button>
              <button type="button" className={a.btn} onClick={() => setCaseOpen(true)}>
                Mute
              </button>
              <button type="button" className={a.btnRed} onClick={() => setCaseOpen(true)}>
                Ban
              </button>
            </div>
          )}
        </>
      )}
      {caseOpen && (
        <CaseFile
          uid={id}
          onClose={() => {
            setCaseOpen(false);
            load();
          }}
        />
      )}
    </div>
  );
}

/** "Could be under 13": the signals since the team last decided, or the last decision when nothing new came in. */
/** Account tools › Age: the team corrects the age answer (a player can't change it once given, server/social.ts). */
const AGE_SET: [kind: string, age: number, label: string][] = [
  ["adult", 1, "13 or older"],
  ["young", 2, "Under 13"],
  ["ask", 3, "Ask them again"],
];
function AgeSet({ age, review }: { age: number; review: (k: string, note?: string) => Promise<void> }) {
  const [pick, setPick] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    await review(pick, note.trim());
    setPick("");
    setNote("");
    setBusy(false);
  };
  return (
    <section className={a.ageSet} aria-labelledby="age-set-h">
      <h3 id="age-set-h">Age</h3>
      <p className={a.muted}>
        They said: <b className={a.ink2}>{AGE_LABEL[age] ?? "?"}</b>. Under 13 means no chat and no new friends; 13 or older opens them. Ask them again shows the age check on their next visit.
      </p>
      <div className={a.ageSeg} role="radiogroup" aria-label="Set their age">
        {AGE_SET.map(([k, v, label]) => (
          <button key={k} type="button" role="radio" aria-checked={pick === k} className={pick === k ? a.btnAmber : a.btn} disabled={busy || v === age} onClick={() => setPick(k)}>
            {label}
          </button>
        ))}
      </div>
      {pick && (
        <div className={a.ageSave}>
          <input value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} placeholder="Why (optional, kept in their record)" aria-label="Note for the record" />
          <button type="button" className={a.btnSolidAmber} disabled={busy} onClick={() => void save()}>
            {busy ? "Saving…" : "Save age"}
          </button>
        </div>
      )}
    </section>
  );
}

function Watch({ s, age, tz, review, openChat, openPeople }: { s: Signals; age: number; tz: number | null; review: (k: string, note?: string) => Promise<void>; openChat: () => void; openPeople: () => void }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const any = s.said.length > 0 || s.reports.length > 0 || !!s.partners;
  if (!any) return null;
  const decide = async (k: string) => {
    setBusy(true);
    await review(k, note.trim());
    setNote("");
    setBusy(false);
  };
  if (!s.open && s.decision)
    return (
      <p className={a.reviewed}>
        Age signs reviewed: <b>{REVIEW[s.decision.kind]}</b> by {s.decision.by} on {new Date(s.decision.at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
        {s.decision.note && ` · “${s.decision.note}”`}. New signs will open this again.
      </p>
    );
  if (age === 2) return null;
  const n = s.said.length + s.reports.length + (s.partners ? 1 : 0);
  return (
    <section className={a.watch} aria-labelledby="watch-h">
      <div className={a.watchHead}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l9 16H3z" />
          <path d="M12 10v4M12 17h.01" />
        </svg>
        <h2 id="watch-h">Could be under 13</h2>
        <span>
          {n} sign{n > 1 ? "s" : ""} · they said {AGE_LABEL[age]}
        </span>
        <span className={a.watchNote}>Signs are hints, not proof. Your decision is saved in their record.</span>
      </div>
      <div className={a.signals}>
        {s.said.length > 0 && (
          <div className={a.signal}>
            <span className={a.strong}>STRONG · in their own words</span>
            {s.said.slice(0, 3).map((l) => (
              <span key={l.id}>
                “{l.text}” <span className={a.sigWhen}>{local(l.at, tz).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}{l.age ? ` · says ${l.age}` : " · school year"}</span>
              </span>
            ))}
            {s.said.length > 3 && <span className={a.sigWhen}>and {s.said.length - 3} more</span>}
            <button type="button" className={a.sigLink} onClick={openChat}>
              See them in Chat
            </button>
          </div>
        )}
        {s.reports.length > 0 && (
          <div className={a.signal}>
            <span className={a.medium}>MEDIUM · someone else said it</span>
            {s.reports.slice(0, 3).map((r) => (
              <span key={r.id}>
                Reported “Seems under 13” by {r.by_name} · {gameName(r.game)} · {new Date(r.at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
              </span>
            ))}
            <button type="button" className={a.sigLink} onClick={openChat}>
              Read the conversation
            </button>
          </div>
        )}
        {s.partners && (
          <div className={a.signal}>
            <span className={a.weak}>WEAK · pattern</span>
            <span>
              {s.partners.young} of their {s.partners.of} regular partners said they are under 13
            </span>
            <button type="button" className={a.sigLink} onClick={openPeople}>
              See who they play with
            </button>
          </div>
        )}
      </div>
      <label className={a.noteBox}>
        <span>Note for the record (optional)</span>
        <input value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} placeholder="What you saw and why you decided" />
      </label>
      <div className={a.decide}>
        <button type="button" className={a.btnSolidAmber} disabled={busy} onClick={() => void decide("young")}>
          Treat as under 13
        </button>
        <button type="button" className={a.btnWatch} disabled={busy} onClick={() => void decide("ask")}>
          Ask their age again
        </button>
        <button type="button" className={a.btnWatch} disabled={busy} onClick={() => void decide("clear")}>
          Not a concern
        </button>
      </div>
    </section>
  );
}

function OverviewTab({ o, days, setDays, openPeople, onOpen }: { o: Overview; days: number; setDays: (d: number) => void; openPeople: () => void; onOpen: (id: string) => void }) {
  const st = o.stats;
  const max = Math.max(1, ...o.heat.flat());
  const top = Math.max(1, ...o.games.map((g) => g.secs));
  const quiet = useMemo(() => {
    const hours = new Array<number>(24).fill(0);
    o.heat.forEach((r) => r.forEach((v, h) => (hours[h] += v)));
    const total = hours.reduce((s, v) => s + v, 0);
    if (!total) return "";
    const late = hours.slice(22).reduce((s, v) => s + v, 0) + hours.slice(0, 6).reduce((s, v) => s + v, 0);
    const school = o.heat.slice(0, 5).reduce((s, r) => s + r.slice(9, 14).reduce((x, v) => x + v, 0), 0);
    const pct = (v: number) => Math.round((v / total) * 100);
    return `${pct(school)}% of their play is on weekdays 09:00–14:00 · ${pct(late)}% between 22:00 and 06:00.`;
  }, [o.heat]);
  const byDay = useMemo(() => {
    const out: { day: string; items: Ev[] }[] = [];
    for (const e of o.events) {
      const d = dayLabel(local(e.at, o.tz));
      if (out[out.length - 1]?.day !== d) out.push({ day: d, items: [] });
      out[out.length - 1].items.push(e);
    }
    return out;
  }, [o.events, o.tz]);
  const [shown, setShown] = useState(60);
  const tiles: [string, string, string][] = [
    ["Time played", dur(st.secs), `${st.visits} visits`],
    ["Rounds", String(st.rounds), `${st.online} online · ${st.won} wins`],
    ["Days active", String(st.days), days ? `of the last ${days}` : "since tracking began"],
    ["Usual visit", dur(st.usual), st.longest ? `longest ${dur(st.longest)}` : ""],
    ["Chat", `${st.lines} lines`, `${st.stopped} stopped by the filter`],
    ["Invites", `${st.invites} made`, `${st.came} friends came`],
  ];
  let count = 0;
  return (
    <>
      <div className={a.rangeRow}>
        <span className={a.muted}>Times in {tzLabel(o.tz)}</span>
        <div className={a.seg} role="group" aria-label="Period">
          {[
            [7, "7 days"],
            [30, "30 days"],
            [0, "All"],
          ].map(([d, l]) => (
            <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d as number)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className={a.tiles}>
        {tiles.map(([l, v, sub]) => (
          <div key={l} className={a.tile}>
            <span className={a.tileL}>{l}</span>
            <b>{v}</b>
            <span className={a.tileS}>{sub}</span>
          </div>
        ))}
      </div>
      <div className={a.row}>
        <section className={`${a.card} ${a.wide}`}>
          <h2>When they play</h2>
          <div className={a.heatBox}>
            <div className={a.heat}>
              <span />
              {Array.from({ length: 24 }, (_, h) => (
                <span key={h} className={a.hour}>
                  {h % 3 === 0 ? String(h).padStart(2, "0") : ""}
                </span>
              ))}
              {o.heat.map((r, d) => (
                <HeatRow key={d} day={DAYS[d]} row={r} max={max} />
              ))}
            </div>
          </div>
          <span className={a.ink2}>{quiet || "No play in this period."}</span>
        </section>
        <section className={`${a.card} ${a.narrow}`}>
          <h2>What they play</h2>
          {!o.games.length && <p className={a.muted}>No rounds in this period.</p>}
          {o.games.map((g) => (
            <div key={g.game} className={a.bar}>
              <div className={a.barTop}>
                <b>{gameName(g.game)}</b>
                <span className={a.ink2}>{dur(g.secs)}</span>
              </div>
              <div className={a.track}>
                <div style={{ width: `${Math.max(4, (g.secs / top) * 100)}%` }} />
              </div>
              <span className={a.tileS}>
                {g.n} rounds · {g.done} finished
              </span>
            </div>
          ))}
        </section>
      </div>
      <div className={a.row}>
        <section className={`${a.card} ${a.wide}`}>
          <div className={a.cardHead}>
            <h2>Everything they did</h2>
            <span className={a.muted}>games, chat, friends, invites, reports, in one line</span>
          </div>
          {!byDay.length && <p className={a.muted}>Nothing in this period.</p>}
          {byDay.map((d) => {
            if (count >= shown) return null;
            const items = d.items.slice(0, shown - count);
            count += items.length;
            return (
              <div key={d.day}>
                <div className={a.day}>{d.day}</div>
                {items.map((e, i) => {
                  const [label, dot] = EV[e.k] ?? [e.k, "grey"];
                  return (
                    <div key={i} className={a.ev}>
                      <span className={a.evT}>{hm(local(e.at, o.tz))}</span>
                      <span className={`${a.dot} ${a[dot]}`} aria-hidden="true" />
                      <span className={a.evText}>
                        <b>{e.k === "round" ? gameName(e.game ?? "") : label}</b>{" "}
                        <span className={a.ink2}>
                          {e.k !== "round" && e.game ? `${gameName(e.game)} · ` : ""}
                          {evText(e)}
                        </span>
                      </span>
                      <span className={a.evTag}>{e.code ? `table ${e.code}` : ""}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {o.events.length > shown && (
            <button type="button" className={a.linkBtn} onClick={() => setShown((n) => n + 80)}>
              Show older
            </button>
          )}
        </section>
        <section className={`${a.card} ${a.narrow}`}>
          <h2>Played with most</h2>
          {!o.people.length && <p className={a.muted}>Nobody yet.</p>}
          {o.people.map((p) => (
            <button key={p.id} type="button" className={a.mate} onClick={() => onOpen(p.id)}>
              <span className={a.mini} aria-hidden="true">
                {(p.name || "?").slice(0, 1).toUpperCase()}
              </span>
              <span className={a.mateText}>
                <b>{p.username ? `@${p.username}` : p.name}</b>
                <span className={a.tileS}>
                  {p.tables ? `${p.tables} table${p.tables > 1 ? "s" : ""}` : HOW[p.how] ?? p.how}
                  {p.friend ? " · friend" : ""}
                  {p.reported === "me" ? " · reported this player" : ""} · {ago(p.last)}
                </span>
              </span>
              <span className={`${a.agePill} ${AGE_CLASS[p.age] ?? a.ageNone}`}>{AGE_LABEL[p.age] ?? "?"}</span>
            </button>
          ))}
          {o.peopleN > o.people.length && (
            <button type="button" className={a.linkBtn} onClick={openPeople}>
              All {o.peopleN} people
            </button>
          )}
        </section>
      </div>
    </>
  );
}

function HeatRow({ day, row, max }: { day: string; row: number[]; max: number }) {
  return (
    <>
      <span className={a.dayName}>{day}</span>
      {row.map((v, h) => {
        const k = v <= 0 ? 0 : v < max * 0.2 ? 1 : v < max * 0.55 ? 2 : 3;
        return <span key={h} className={`${a.cell} ${a[`h${k}`]}`} title={`${day} ${String(h).padStart(2, "0")}:00 · ${dur(v)}`} />;
      })}
    </>
  );
}

function GamesTab({ o, children }: { o: Overview; children: ReactNode }) {
  return (
    <div className={a.row}>
      <section className={`${a.card} ${a.narrow}`}>
        <h2>By game ({o.days ? `last ${o.days} days` : "all time"})</h2>
        {!o.games.length && <p className={a.muted}>No rounds in this period.</p>}
        {o.games.map((g) => (
          <div key={g.game} className={a.gameLine}>
            <b>{gameName(g.game)}</b>
            <span className={a.ink2}>
              {g.n} rounds · {g.done} finished · {dur(g.secs)}
            </span>
          </div>
        ))}
      </section>
      <section className={`${a.card} ${a.wide}`}>
        <h2>Scores</h2>
        {children}
      </section>
    </div>
  );
}

function PeopleTab({ id, tz, onOpen }: { id: string; tz: number | null; onOpen: (id: string) => void }) {
  const [rows, setRows] = useState<Person[] | null>(null);
  const [f, setF] = useState("all");
  useEffect(() => {
    setRows(null);
    api<{ people: Person[] }>(`admin/players/${id}/people`)
      .then((r) => setRows(r.people))
      .catch(() => setRows([]));
  }, [id]);
  const list = (rows ?? []).filter((p) => (f === "friends" ? !!p.friend : f === "young" ? p.age === 2 : f === "chat" ? p.lines > 0 : f === "reports" ? !!p.reported : true));
  const sums: [string, number, boolean][] = rows
    ? [
        ["people played or chatted with", rows.length, false],
        ["friends", rows.filter((p) => p.friend).length, false],
        ["said under 13", rows.filter((p) => p.age === 2).length, true],
        ["came through their invites", rows.filter((p) => p.how === "my invite").length, false],
        ["reported them", rows.filter((p) => p.reported === "me").length, true],
      ]
    : [];
  return (
    <>
      <div className={a.tiles}>
        {sums.map(([l, n, warn]) => (
          <div key={l} className={a.tile}>
            <b className={warn && n ? a.warnText : undefined}>{n}</b>
            <span className={a.tileS}>{l}</span>
          </div>
        ))}
      </div>
      <div className={a.rangeRow}>
        <div className={a.seg} role="group" aria-label="Show">
          {[
            ["all", "Everyone"],
            ["friends", "Friends"],
            ["young", "Under 13"],
            ["chat", "Chatted with"],
            ["reports", "Reports"],
          ].map(([k, l]) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
              {l}
            </button>
          ))}
        </div>
        <span className={a.muted}>Sorted by tables together · open a name to see their account</span>
      </div>
      <div className={`${a.card} ${a.tableBox}`}>
        {!rows ? (
          <p className={a.muted}>Loading…</p>
        ) : !list.length ? (
          <p className={a.muted}>Nobody here.</p>
        ) : (
          <table className={a.table}>
            <thead>
              <tr>
                <th>Person</th>
                <th>Says</th>
                <th>How they know each other</th>
                <th>Together</th>
                <th>Games</th>
                <th>Chat</th>
                <th>Last</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id}>
                  <td>
                    <button type="button" className={a.personBtn} onClick={() => onOpen(p.id)}>
                      <span className={a.mini} aria-hidden="true">
                        {(p.name || "?").slice(0, 1).toUpperCase()}
                      </span>
                      <span className={a.mateText}>
                        <b>{p.username ? `@${p.username}` : `${p.name} (guest)`}</b>
                        {(!!p.reported || p.muted || !!p.banned) && (
                          <span className={p.muted || p.banned ? a.redText : a.warnText}>
                            {[p.reported === "me" ? "Reported this player" : p.reported === "them" ? "Was reported by this player" : "", p.muted ? "Muted now" : "", p.banned ? "Account banned" : ""].filter(Boolean).join(" · ")}
                          </span>
                        )}
                      </span>
                    </button>
                  </td>
                  <td>
                    <span className={`${a.agePill} ${AGE_CLASS[p.age] ?? a.ageNone}`}>{AGE_LABEL[p.age] ?? "?"}</span>
                  </td>
                  <td className={a.ink2}>
                    {p.friend ? `Friend since ${local(p.friend, tz).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}` : ""}
                    {p.friend && p.how !== "friend" ? " · " : ""}
                    {p.how !== "friend" ? HOW[p.how] ?? p.how : ""}
                  </td>
                  <td>
                    <b>{p.tables}</b> <span className={a.muted}>tables</span>
                  </td>
                  <td className={a.ink2}>{p.games.slice(0, 3).map(gameName).join(", ") || "–"}</td>
                  <td className={a.ink2}>{p.lines ? `${p.lines} line${p.lines > 1 ? "s" : ""}` : "–"}</td>
                  <td className={a.muted}>{p.last ? ago(p.last) : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

const FILTERS: [string, string, string][] = [
  ["all", "All conversations", ""],
  ["age", "Mentions an age", "warn"],
  ["stopped", "Stopped by the filter", "red"],
  ["contact", "Asks for contact or links", "red"],
  ["reported", "Reported", "warn"],
  ["young", "With under-13 players", ""],
];

function ChatTab({ id, tz, openCase }: { id: string; tz: number | null; openCase: () => void }) {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [data, setData] = useState<ChatData | null>(null);
  const [extra, setExtra] = useState<ChatTable[]>([]);
  const query = useCallback(
    (before?: number) => api<ChatData>(`admin/players/${id}/chat?${new URLSearchParams({ filter, q, ...(before ? { before: String(before) } : {}) })}`),
    [id, filter, q],
  );
  useEffect(() => {
    setExtra([]);
    const t = setTimeout(() => {
      query()
        .then(setData)
        .catch(() => setData({ counts: {}, more: false, tables: [] }));
    }, 250);
    return () => clearTimeout(t);
  }, [query]);
  const tables = [...(data?.tables ?? []), ...extra];
  const older = () => {
    const last = tables[tables.length - 1];
    if (last)
      void query(last.last).then((r) => {
        setExtra((x) => [...x, ...r.tables]);
        setData((d) => (d ? { ...d, more: r.more } : d));
      });
  };
  return (
    <div className={a.row}>
      <aside className={a.chatSide}>
        <label className={a.search}>
          <span>Search their lines</span>
          <input type="search" value={q} maxLength={60} onChange={(e) => setQ(e.target.value)} placeholder="Word or phrase" />
        </label>
        <div className={a.filters}>
          {FILTERS.map(([k, l, tone]) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {l}
              <span className={tone === "warn" ? a.warnText : tone === "red" ? a.redText : a.muted}>{data?.counts[k] ?? ""}</span>
            </button>
          ))}
        </div>
        <p className={a.tileS}>Lines are kept 30 days, or a year once there is a report or a step on the account. Other people&rsquo;s lines show so you can read the whole conversation.</p>
        <button type="button" className={a.btn} onClick={openCase}>
          Open the chat case file
        </button>
      </aside>
      <div className={a.chatMain}>
        {!data ? (
          <p className={a.muted}>Loading…</p>
        ) : !tables.length ? (
          <p className={a.muted}>No conversations here.</p>
        ) : (
          tables.map((x) => (
            <section key={`${x.tbl}-${x.first}`} className={a.convo}>
              <div className={a.convoHead}>
                <b>{gameName(x.game)}</b>
                <span className={a.ink2}>
                  {local(x.first, tz).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })} · {hm(local(x.first, tz))}–{hm(local(x.last, tz))}
                </span>
                {x.young && <span className={a.warnText}>with an under-13 player</span>}
                <span className={a.code}>table {x.tbl}</span>
              </div>
              <div className={a.lines}>
                {x.lines.map((l) => {
                  const cls = !l.shown ? a.lineStop : l.age !== null ? (l.mine ? a.lineAge : a.lineAgeOther) : "";
                  return (
                    <div key={l.id} className={`${a.line} ${cls}`}>
                      <span className={a.evT}>{hm(local(l.at, tz))}</span>
                      <b className={l.mine ? a.me : a.other}>
                        {l.name}
                        {!l.mine && l.theirAge === 2 && <span className={a.tinyAge}> u13</span>}
                      </b>
                      <span className={a.lineText}>{l.text}</span>
                      <span className={!l.shown ? a.redText : a.warnText}>{!l.shown ? `STOPPED (${l.flag}) · SHOWN TO NOBODY` : l.age !== null ? "AGE MENTION" : ""}</span>
                    </div>
                  );
                })}
                {x.reports.map((r) => (
                  <div key={`r${r.id}`} className={`${a.line} ${a.lineAgeOther}`}>
                    <span className={a.evT}>{hm(local(r.at, tz))}</span>
                    <b className={a.warnText}>{r.by_name}</b>
                    <span className={a.lineText}>reported this player: {REASONS[r.reason] ?? r.reason}</span>
                    <span className={a.warnText}>REPORT · {r.status.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
        {data?.more && (
          <button type="button" className={a.linkBtn} onClick={older}>
            Older conversations
          </button>
        )}
      </div>
    </div>
  );
}

function StepsTab({ o, openCase }: { o: Overview; openCase: () => void }) {
  const rv = o.signals.reviews;
  return (
    <div className={a.row}>
      <section className={`${a.card} ${a.wide}`}>
        <div className={a.cardHead}>
          <h2>Chat reports and steps</h2>
          <button type="button" className={a.btn} onClick={openCase}>
            Open the chat case file
          </button>
        </div>
        <p className={a.muted}>The case file holds every report about them with the chat at that moment, the steps taken (warnings, mutes, bans), appeals, and Warn, Mute and Ban. It prints as a PDF for legal requests.</p>
        <p className={a.ink2}>
          {o.reports} report{o.reports === 1 ? "" : "s"} about them in this period{o.mute ? ` · chat ${o.mute.kind} until ${new Date(o.mute.until * 1000).toLocaleString("en-GB")}` : ""}.
        </p>
      </section>
      <section className={`${a.card} ${a.narrow}`}>
        <h2>Age decisions and flags</h2>
        {!rv.length && <p className={a.muted}>None yet.</p>}
        {rv.map((r) => (
          <div key={r.id} className={a.gameLine}>
            <b>{REVIEW[r.kind] ?? r.kind}</b>
            <span className={a.ink2}>
              by {r.by} · {new Date(r.at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              {r.note && ` · “${r.note}”`}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}

const PROVIDER: Record<string, string> = { google: "Google", discord: "Discord" };

/** How this account signs in: its email (confirmed or waiting), Google / Discord with the email each gave, a password. */
function SignIns({ u, logins }: { u: User; logins: Login[] }) {
  const ways = [...logins.map((l) => PROVIDER[l.provider] ?? l.provider), ...(u.has_pass ? ["password"] : [])];
  return (
    <div className={a.signIns}>
      <span>
        <span className={a.muted}>Email </span>
        {u.email ? (
          <>
            <a href={`mailto:${u.email}`} className={a.mail}>
              {u.email}
            </a>{" "}
            <span className={`${a.chip} ${u.email_ok ? a.ageOk : a.ageNone}`}>{u.email_ok ? "Confirmed" : "Not confirmed yet"}</span>
          </>
        ) : (
          <span className={a.muted}>none</span>
        )}
      </span>
      {logins.map((l) => (
        <span key={l.provider}>
          <span className={a.muted}>{PROVIDER[l.provider] ?? l.provider} </span>
          {l.email && l.email.toLowerCase() !== (u.email ?? "").toLowerCase() ? l.email : <span className={a.muted}>{l.email ? "same email" : "no email given"}</span>}
        </span>
      ))}
      <span>
        <span className={a.muted}>Signs in with </span>
        {ways.length ? ways.join(", ") : <span className={a.muted}>nothing yet (guest)</span>}
      </span>
    </div>
  );
}
