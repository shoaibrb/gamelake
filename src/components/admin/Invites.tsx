"use client";

/**
 * Invites and who played with who (25 Nov 2026, Shoaib approved the canvas "GameLake admin: better player logs and invite tracking",
 * https://claude.ai/artifact/QSH3WRd7AvmTy5ySE6rm8D):
 * - `PlayerLog`: one person's visits as a timeline, every online table they were at as a card (who made it, each share of its link,
 *   who opened it, who sat down or why they couldn't, how long the host waited), and the people they played with.
 * - `GroupsView`: people joined by the tables they shared (Players › Groups).
 * - `InviteHealth`: per game, invites followed from the link to the first round, failures split ours / theirs.
 * Data: the acts the pages send with a table code (src/lib/visit.ts, src/games/shared/useTable.ts), since 25 Nov 2026.
 */
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/account";
import tests from "@/data/inviteTests.json";
import { dur, gameName, ago, fmt, pct } from "./Insights";
import { pageName, sourceName } from "./sources";
import s from "./insights.module.css";
import v from "./invites.module.css";

export type Act = {
  sid: string;
  at: number;
  kind: string;
  game: string;
  code?: string;
  info?: string;
};
export type Other = {
  who: string;
  name: string | null;
  account: boolean;
  sid: string;
  at: number;
  kind: string;
  game: string;
  code: string;
  info: string;
};
type Round = {
  sid: string;
  seq: number;
  game: string;
  mode: string;
  opened: number;
  started: number;
  result: string;
  again: number;
  active_s: number;
  at: number;
};
type Visit = {
  sid: string;
  started_at: number;
  last_at: number;
  active_s: number;
  views: number;
  source: string;
  landing?: string;
};

/** Why a friend couldn't get in, and whose side it was on (server/insights.ts OUR_FAIL). */
const FAIL: Record<string, { text: string; ours: boolean }> = {
  unavailable: { text: "the table server didn't answer", ours: true },
  socket: { text: "couldn't connect to the table", ours: true },
  full: { text: "the table was full", ours: false },
  started: { text: "the game had already started", ours: false },
  closed: { text: "the table had already closed", ours: false },
  gone: { text: "the table was gone", ours: false },
  self: { text: "they opened it on the host's own account", ours: false },
};
const failOf = (i: string) => FAIL[i] ?? { text: i || "unknown error", ours: true };

const clock = (t: number) => new Date(t * 1000).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const secs = (x: string | number) => dur(Number(x) || 0);
export const personName = (o: { who: string; name: string | null }) => o.name ?? `Guest ${o.who.slice(2, 8)}`;

type Card = {
  code: string;
  game: string;
  at: number;
  role: "host" | "guest" | "quick";
  outcome: { text: string; tone: "good" | "ours" | "theirs" | "none" };
  steps: { at: number; text: string; bad?: boolean }[];
  problem: boolean;
};

/** One table, seen from this person's side: what happened, in order, and how it ended. */
function tableCard(code: string, mine: Act[], others: Other[], me: string): Card {
  const all = [...mine.map((a) => ({ ...a, who: "", name: me, mine: true })), ...others.map((o) => ({ ...o, mine: false }))].sort((a, b) => a.at - b.at);
  const game = all.find((a) => a.game)?.game ?? "";
  const role: Card["role"] = mine.some((a) => a.kind === "invite") ? "host" : mine.some((a) => a.kind === "quick") ? "quick" : "guest";
  const who = (a: (typeof all)[number]) => (a.mine ? me : personName(a as Other));
  const steps: Card["steps"] = [];
  for (const a of all) {
    const w = who(a);
    let text = "";
    let bad = false;
    if (a.kind === "invite") text = `${w} made the table`;
    else if (a.kind === "rematch") text = `${w} asked for a rematch here`;
    else if (a.kind === "quick") text = `${w} sat down from Quick match`;
    else if (a.kind === "share") text = `${w} ${a.info === "copy" ? "copied the link" : "shared the link (share sheet)"}`;
    else if (a.kind === "open") text = `${w} ${a.info === "code" ? "typed the table's code" : "opened the link"}`;
    else if (a.kind === "join") text = `${w} sat down`;
    else if (a.kind === "jfail") {
      text = `${w} couldn't get in: ${failOf(a.info ?? "").text}`;
      bad = failOf(a.info ?? "").ours;
    }
    else if (a.kind === "friend")
      continue; // the host's own note of the same arrival (shown as the outcome)
    else if (a.kind === "gaveup") text = `${w} left after waiting ${secs(a.info ?? 0)}, nobody sat down`;
    else continue;
    // the same thing again right after (a link shared three times): one line with ×n
    const last = steps[steps.length - 1];
    const m = last && /^(.*?)(?: ×(\d+))?$/.exec(last.text);
    if (m && m[1] === text && a.at - last.at < 600) last.text = `${text} ×${Number(m[2] ?? 1) + 1}`;
    else steps.push({ at: a.at, text, bad });
  }
  const made = all.find((a) => a.kind === "invite")?.at ?? all[0]?.at ?? 0;
  const othersSat = others.filter((o) => o.kind === "join");
  const othersFail = others.filter((o) => o.kind === "jfail");
  const friend = mine.find((a) => a.kind === "friend");
  let outcome: Card["outcome"];
  if (role === "host") {
    if (othersSat.length || friend)
      outcome = {
        text: `Friend joined in ${secs(friend ? (friend.info ?? 0) : othersSat[0].at - made)}`,
        tone: "good",
      };
    else if (othersFail.length) {
      const f = failOf(othersFail[othersFail.length - 1].info);
      outcome = f.ours ? { text: "Join failed · our side", tone: "ours" } : { text: `Friend couldn't get in · ${f.text}`, tone: "theirs" };
    } else if (others.some((o) => o.kind === "open")) outcome = { text: "Link opened, nobody sat down", tone: "theirs" };
    else outcome = { text: "Nobody opened the link", tone: "none" };
  } else if (role === "quick") {
    const met = [...new Set(others.filter((o) => o.kind === "quick" || o.kind === "join").map((o) => personName(o)))];
    outcome = met.length ? { text: `Met ${met.slice(0, 3).join(", ")}`, tone: "good" } : { text: "Played Hops or nobody came", tone: "none" };
  } else {
    const host = others.find((o) => o.kind === "invite");
    const fail = mine.filter((a) => a.kind === "jfail").pop();
    if (mine.some((a) => a.kind === "join"))
      outcome = {
        text: host ? `Joined ${personName(host)}'s table` : "Joined a friend's table",
        tone: "good",
      };
    else if (fail) {
      const f = failOf(fail.info ?? "");
      outcome = f.ours ? { text: "Join failed · our side", tone: "ours" } : { text: `Couldn't get in · ${f.text}`, tone: "theirs" };
    } else outcome = { text: "Opened, didn't sit down", tone: "theirs" };
  }
  return {
    code,
    game,
    at: all[0]?.at ?? 0,
    role,
    outcome,
    steps,
    problem: outcome.tone === "ours" || outcome.tone === "none" || outcome.tone === "theirs",
  };
}

/** Who this person played with (sat at the same table, either way round) and how. */
function playedWith(acts: Act[], others: Other[]) {
  const mine = new Map<string, Set<string>>();
  for (const a of acts) if (a.code) mine.set(a.code, (mine.get(a.code) ?? new Set()).add(a.kind));
  const out = new Map<string, { who: string; name: string | null; tables: Set<string>; how: Set<string> }>();
  for (const o of others) {
    const me = mine.get(o.code);
    if (!me) continue;
    let how = "";
    if (me.has("invite") && o.kind === "join") how = "you invited them";
    else if ((me.has("join") || me.has("open")) && o.kind === "invite" && me.has("join")) how = "they invited you";
    else if (me.has("quick") && o.kind === "quick") how = "quick match";
    if (!how) continue;
    const p = out.get(o.who) ?? {
      who: o.who,
      name: o.name,
      tables: new Set(),
      how: new Set(),
    };
    p.tables.add(o.code);
    p.how.add(how);
    out.set(o.who, p);
  }
  return [...out.values()].sort((a, b) => b.tables.size - a.tables.size);
}

/** Admin › a player: visits as a timeline with a card per online table. `open` shows another person's log. */
export function PlayerLog({
  me,
  visits,
  rounds,
  acts,
  others,
  open,
}: {
  me: string;
  visits: Visit[];
  rounds: Round[];
  acts: Act[];
  others: Other[];
  open: (who: string) => void;
}) {
  const [show, setShow] = useState<"all" | "online" | "problems">("all");
  const friends = useMemo(() => playedWith(acts, others), [acts, others]);
  const withCode = acts.some((a) => a.code);
  return (
    <>
      {friends.length > 0 && (
        <>
          <h3>Played with</h3>
          <div className={v.chips}>
            {friends.slice(0, 12).map((f) => (
              <button key={f.who} type="button" className={v.person} onClick={() => open(f.who)}>
                <span className={v.ava} aria-hidden="true">
                  {personName(f).slice(0, 1).toUpperCase()}
                </span>
                {personName(f)}
                <span className={s.muted}>
                  {" "}
                  · {[...f.how].join(", ")} · {f.tables.size} {f.tables.size === 1 ? "table" : "tables"}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      <div className={v.visitHead}>
        <h3>Visits</h3>
        {withCode && (
          <div className={v.seg} role="group" aria-label="Show">
            {(
              [
                ["all", "Everything"],
                ["online", "Online only"],
                ["problems", "Problems"],
              ] as const
            ).map(([k, l]) => (
              <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)}>
                {l}
              </button>
            ))}
          </div>
        )}
      </div>
      {visits.map((vi) => {
        const rs = rounds.filter((r) => r.sid === vi.sid);
        const as = acts.filter((a) => a.sid === vi.sid);
        const codes = [...new Set(as.map((a) => a.code).filter((c): c is string => !!c))];
        const cards = codes
          .map((c) =>
            tableCard(
              c,
              as.filter((a) => a.code === c),
              others.filter((o) => o.code === c),
              me,
            ),
          )
          .filter((c) => show !== "problems" || c.problem);
        type Line = { at: number; key: string; node: React.ReactNode };
        const lines: Line[] = [];
        if (show === "all") {
          for (const r of rs)
            lines.push({
              at: r.at,
              key: `r${r.seq}`,
              node: (
                <>
                  {gameName(r.game)}
                  {r.mode ? ` (${r.mode})` : ""}: {!r.started ? "opened, didn't play" : r.result === "finish" ? "finished" : "quit"}
                  {r.again ? ", played again" : ""}
                  {r.started ? ` · ${dur(r.active_s)}` : ""}
                </>
              ),
            });
          // acts with no table: score shares, and older invites from before tables were recorded (25 Nov 2026)
          as.filter((a) => !a.code).forEach((a, i) =>
            lines.push({
              at: a.at,
              key: `a${i}`,
              node: (
                <>
                  {a.kind === "share"
                    ? a.info === "copy"
                      ? "Copied a game link"
                      : a.info === "sheet"
                        ? "Shared a score or game (share sheet)"
                        : "Shared"
                    : (OLD[a.kind] ?? a.kind)}
                  {a.game ? ` · ${gameName(a.game)}` : ""}
                </>
              ),
            }),
          );
        }
        for (const c of cards)
          lines.push({
            at: c.at,
            key: `t${c.code}`,
            node: <TableCard c={c} />,
          });
        lines.sort((a, b) => a.at - b.at);
        if (show !== "all" && !cards.length) return null;
        return (
          <div key={vi.sid} className={s.visit}>
            <div className={s.top}>
              <strong>
                {new Date(vi.started_at * 1000).toLocaleString("en", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                –{clock(vi.last_at)}
              </strong>
              <span className={s.muted}>
                {dur(vi.active_s)} active · {vi.views} {vi.views === 1 ? "page" : "pages"} · from {sourceName(vi.source)}
                {vi.landing ? ` to ${pageName(vi.landing)}` : ""}
              </span>
            </div>
            {lines.length > 0 && (
              <div className={v.timeline}>
                {lines.map((l) => (
                  // a table card carries its own times, so it takes the full width
                  <div key={l.key} className={l.key.startsWith("t") ? v.cardLine : v.line}>
                    {!l.key.startsWith("t") && <span className={v.time}>{clock(l.at)}</span>}
                    <div>{l.node}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

/** Older acts without a table code (before 25 Nov 2026). */
const OLD: Record<string, string> = {
  invite: "Invited a friend",
  join: "Joined a friend's table",
  quick: "Quick match",
  rematch: "Asked for a rematch",
  open: "Opened a table link",
};

function TableCard({ c }: { c: Card }) {
  return (
    <div className={`${v.table} ${c.outcome.tone === "ours" ? v.ours : ""}`}>
      <div className={v.tableHead}>
        <div>
          <strong>
            {gameName(c.game)} · table {c.code}
          </strong>
          <span className={s.muted}>{c.role === "host" ? "made a table for friends" : c.role === "quick" ? "quick match" : "came by a friend's link"}</span>
        </div>
        <span className={`${v.pill} ${v[c.outcome.tone]}`}>{c.outcome.text}</span>
      </div>
      <div className={v.steps}>
        {c.steps.map((st, i) => (
          <div key={i} className={v.line}>
            <span className={v.time}>{clock(st.at)}</span>
            <span className={st.bad ? v.bad : undefined}>{st.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Players › Groups ---------------- */

type GPerson = { who: string; name: string | null; account: boolean };
type GLink = {
  from: GPerson;
  to: GPerson;
  game: string;
  code: string;
  at: number;
  kind: "invited" | "quick" | "failed" | "opened";
};
type GroupsData = {
  groups: {
    members: GPerson[];
    links: GLink[];
    games: string[];
    tables: number;
    last: number;
  }[];
  lonely: { host: GPerson; game: string; code: string; at: number }[];
};

const LINK_WORD: Record<GLink["kind"], string> = {
  invited: "invited",
  quick: "met in quick match",
  failed: "invited, join failed",
  opened: "invited, link opened only",
};

export function GroupsView({ range, open }: { range: number; open: (who: string) => void }) {
  const [d, setD] = useState<GroupsData | null>(null);
  const [err, setErr] = useState(false);
  const [pick, setPick] = useState(0);
  const [lonely, setLonely] = useState(false);
  useEffect(() => {
    setD(null);
    api<GroupsData>(`admin/insights/groups?range=${range}`)
      .then((r) => (setD(r), setPick(0)))
      .catch(() => setErr(true));
  }, [range]);
  if (err) return <p className={s.muted}>Could not load the groups.</p>;
  if (!d) return <p className={s.empty}>Loading…</p>;
  const g = d.groups[pick];
  return (
    <>
      <p className={s.muted} style={{ marginBottom: 12 }}>
        People joined by the online tables they shared. → means the first one invited the second. Counted since 25 Nov 2026.
      </p>
      <div className={v.split}>
        <div className={v.list}>
          {d.groups.map((gr, i) => (
            <button key={i} type="button" className={v.groupRow} aria-pressed={i === pick} onClick={() => setPick(i)}>
              <span className={v.chain}>{chain(gr.links)}</span>
              <span className={s.muted}>{gr.games.slice(0, 3).map(gameName).join(", ")}</span>
              <span className={v.num}>
                {gr.tables} {gr.tables === 1 ? "table" : "tables"}
              </span>
              <span className={`${v.num} ${s.muted}`}>{ago(gr.last)}</span>
            </button>
          ))}
          {!d.groups.length && <p className={s.empty}>No one has played with someone else yet in this period.</p>}
          {d.lonely.length > 0 && (
            <button type="button" className={s.link} style={{ margin: "12px 16px" }} onClick={() => setLonely(!lonely)} aria-expanded={lonely}>
              {lonely ? "Hide" : "Show"} invites nobody came to ({fmt(d.lonely.length)})
            </button>
          )}
          {lonely &&
            d.lonely.map((l) => (
              <button key={l.code} type="button" className={v.groupRow} onClick={() => open(l.host.who)}>
                <span className={v.chain}>
                  <b>{personName(l.host)}</b> <span className={v.badText}>→ invited, nobody came</span>
                </span>
                <span className={s.muted}>{gameName(l.game)}</span>
                <span className={v.num}>{l.code}</span>
                <span className={`${v.num} ${s.muted}`}>{ago(l.at)}</span>
              </button>
            ))}
        </div>
        {g && (
          <div className={v.detail}>
            <h3 className={v.h}>Who played with who</h3>
            <div className={v.links}>
              {g.links.map((l, i) => (
                <div key={i} className={v.linkRow}>
                  <span>
                    <b>{personName(l.from)}</b> {l.kind === "quick" ? "and" : "→"} <b>{personName(l.to)}</b> · {gameName(l.game)}
                  </span>
                  <span className={l.kind === "invited" || l.kind === "quick" ? v.goodText : v.badText}>{LINK_WORD[l.kind]}</span>
                </div>
              ))}
            </div>
            <h3 className={v.h} style={{ marginTop: 18 }}>
              Open a player&apos;s log
            </h3>
            <div className={v.chips}>
              {g.members.map((m) => (
                <button key={m.who} type="button" className={v.person} onClick={() => open(m.who)}>
                  <span className={v.ava} aria-hidden="true">
                    {personName(m).slice(0, 1).toUpperCase()}
                  </span>
                  {personName(m)}
                  {m.account ? <span className={s.tag}>ACCOUNT</span> : null}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/** "A → B · C → A": each invite once, quick matches with "and". */
function chain(links: GLink[]) {
  const seen = new Set<string>();
  const parts: React.ReactNode[] = [];
  for (const l of links) {
    const k = `${l.from.who}>${l.to.who}`;
    if (seen.has(k)) continue;
    seen.add(k);
    if (parts.length)
      parts.push(
        <span key={`s${k}`} className={s.muted}>
          {" "}
          ·{" "}
        </span>,
      );
    parts.push(
      <span key={k}>
        <b>{personName(l.from)}</b>
        <span className={l.kind === "invited" || l.kind === "quick" ? v.goodText : v.badText}>{l.kind === "quick" ? " & " : " → "}</span>
        <b>{personName(l.to)}</b>
      </span>,
    );
    if (seen.size >= 4) break;
  }
  return parts;
}

/* ---------------- Invites by game ---------------- */

type InviteRow = {
  game: string;
  invites: number;
  opened: number;
  sat: number;
  played: number;
  ours: number;
  never: number;
  fails: Record<string, number>;
};
/** Results of the two-browser invite test (written by the test run into src/data/inviteTests.json). */
const TESTS = tests as unknown as {
  at?: string;
  games?: Record<string, { ok: boolean; note?: string }>;
};

export function InviteHealth({ range }: { range: number }) {
  const [d, setD] = useState<InviteRow[] | null>(null);
  const [err, setErr] = useState<string | false>(false);
  const [problems, setProblems] = useState<string[]>([]);
  const [all, setAll] = useState(false);
  useEffect(() => {
    setD(null);
    setErr(false);
    api<{ games: InviteRow[]; problems?: string[] }>(`admin/insights/invites?range=${range}`)
      .then((r) => {
        setD(r.games);
        setProblems(r.problems ?? []);
      })
      .catch((e: { detail?: string; message?: string }) => setErr(e?.detail || e?.message || "unknown"));
  }, [range]);
  const sum = (k: keyof Omit<InviteRow, "game" | "fails">) => (d ?? []).reduce((a, r) => a + r[k], 0);
  const failed = (TESTS.games ? Object.entries(TESTS.games) : []).filter(([, t]) => !t.ok);
  // games with invites, then games whose test failed even if nobody invited yet
  const rows = d
    ? [
        ...d,
        ...failed
          .filter(([g]) => !d.some((r) => r.game === g))
          .map(([game]) => ({
            game,
            invites: 0,
            opened: 0,
            sat: 0,
            played: 0,
            ours: 0,
            never: 0,
            fails: {},
          })),
      ]
    : [];
  return (
    <section className={`${s.card} ${s.tableBox}`} style={{ padding: 20 }} aria-label="Invites by game">
      <h2>Invites: where friends get lost</h2>
      <p className={s.muted} style={{ fontSize: 13 }}>
        Every table made for friends, followed from the link to the first round. Counted since 25 Nov 2026 (older invites carry no table code).
        {TESTS.at ? ` Invite test: ${TESTS.games ? Object.keys(TESTS.games).length : 0} online games, last run ${TESTS.at}.` : ""}
      </p>
      {err && <p className={s.muted}>Could not load the invites ({err}).</p>}
      {problems.length > 0 && <p className={s.muted}>Part of this card is missing: {problems.join("; ")}</p>}
      {d && (
        <div className={v.kpis}>
          <div>
            <span className={s.cap}>Tables made to invite</span>
            <b>{fmt(sum("invites"))}</b>
          </div>
          <div>
            <span className={s.cap}>Link opened</span>
            <b>
              {fmt(sum("opened"))} <small>{pct(sum("opened"), sum("invites"))}%</small>
            </b>
          </div>
          <div>
            <span className={s.cap}>Friend sat down</span>
            <b>
              {fmt(sum("sat"))} <small>{pct(sum("sat"), sum("invites"))}%</small>
            </b>
          </div>
          <div>
            <span className={s.cap}>Played a round</span>
            <b>
              {fmt(sum("played"))} <small>{pct(sum("played"), sum("invites"))}%</small>
            </b>
          </div>
          <div className={sum("ours") ? v.oursBox : undefined}>
            <span className={s.cap}>Failed on our side</span>
            <b>{fmt(sum("ours"))}</b>
          </div>
        </div>
      )}
      <div style={{ overflowX: "auto" }}>
        <table className={s.people}>
          <thead>
            <tr>
              <th scope="col">GAME</th>
              <th scope="col" className={v.r}>
                INVITES
              </th>
              <th scope="col" className={v.r}>
                OPENED
              </th>
              <th scope="col" className={v.r}>
                SAT DOWN
              </th>
              <th scope="col" className={v.r}>
                PLAYED
              </th>
              <th scope="col">WHY FRIENDS DIDN&apos;T GET IN</th>
              <th scope="col">LAST TEST</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, all ? rows.length : 12).map((r) => {
              const t = TESTS.games?.[r.game];
              const why = [...Object.entries(r.fails).map(([k, n]) => `${n} ${failOf(k).text}`), ...(r.never ? [`${r.never} never opened`] : [])];
              return (
                <tr key={r.game} className={r.ours || (t && !t.ok) ? v.oursRow : undefined}>
                  <td>
                    <b>{gameName(r.game)}</b>
                  </td>
                  <td className={v.r}>{r.invites}</td>
                  <td className={v.r}>{r.opened}</td>
                  <td className={v.r}>{r.sat}</td>
                  <td className={v.r}>{r.played}</td>
                  <td className={r.ours ? v.badText : s.muted}>{why.join(" · ") || "–"}</td>
                  <td className={!t ? s.muted : t.ok ? v.goodText : v.badText} title={t?.note}>
                    {!t ? "not tested" : t.ok ? "✓ passed" : `✕ ${t.note ?? "failed"}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length > 12 && (
          <div className={s.tableFoot}>
            <button type="button" className={s.link} onClick={() => setAll(!all)}>
              {all ? "Show fewer" : `Show all ${rows.length} games`}
            </button>
          </div>
        )}
        {d && !rows.length && <p className={s.empty}>No invites with a table code in this period yet.</p>}
      </div>
      <div className={v.legend}>
        <div>
          <b className={v.badText}>Our side</b> The table server didn&apos;t answer or the page couldn&apos;t connect. These are bugs.
        </div>
        <div>
          <b>Their side</b> The table was full, the game had started or closed, or they opened it on the host&apos;s own account.
        </div>
        <div>
          <b>Never opened</b> The link was made (and maybe shared) but nobody opened it.
        </div>
      </div>
    </section>
  );
}
