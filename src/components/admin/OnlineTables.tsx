"use client";

/**
 * Admin › Online tables (1 Dec 2026, built to the approved admin prototype, page "Online tables"): every table set up in the
 * period, from setting up to playing, why people couldn't get in (our side in red), the log of tables with every step, and the
 * same per game with the last two-browser invite test. Data: `tablesInsights` in server/insights.ts (API insights/tables).
 * "Left mid-round" isn't recorded yet, so its tile and column say so instead of showing a number.
 */
import { Fragment, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/account";
import tests from "@/data/inviteTests.json";
import { dur, fmt, gameName, pct } from "./Insights";
import { personName } from "./Invites";
import t from "./tables.module.css";

type Kind = "invite" | "quick" | "challenge";
type Outcome = "good" | "ours" | "theirs" | "none";
type Step = { at: number; who: string; name: string | null; account: boolean; kind: string; info: string };
type LogRow = {
  code: string;
  game: string;
  kind: Kind;
  at: number;
  host: Step | null;
  people: number;
  outcome: Outcome;
  joinedIn: number | null;
  /** played with filler players (nobody else's step is at the table) */
  fillers?: boolean;
  gave: number | null;
  fails: string[];
  opened: boolean;
  rounds: { at: number; finished: boolean }[];
  steps: Step[];
};
type Data = {
  kpis: { made: number; sat: number; ours: number; theirs: number; gave: number };
  funnel: { kind: Kind; steps: number[] }[];
  why: { reason: string; n: number; ours: boolean }[];
  games: { game: string; tables: number; sat: number; ours: number; theirs: number; gave: number }[];
  log: LogRow[];
  capped: boolean;
  problems?: string[];
};

const KIND: Record<Kind, string> = { invite: "Play a friend (invite)", quick: "Quick match", challenge: "Open challenge" };
const KIND_SHORT: Record<Kind, string> = { invite: "Invite", quick: "Quick match", challenge: "Challenge" };
const STEPS = ["Set up", "Link opened", "Sat down", "Round started", "Finished", "Played again"];
/** Why someone couldn't get in (the same words as a player's log in Invites.tsx). */
const FAIL: Record<string, string> = {
  unavailable: "The table server didn't answer",
  socket: "Couldn't connect to the table",
  full: "The table was full",
  started: "The game had already started",
  closed: "The table had already closed",
  gone: "The table was gone",
  self: "Opened on the host's own account",
};
const failText = (r: string) => FAIL[r] ?? (r ? `Error: ${r}` : "Unknown error");
const TESTS = tests as unknown as { at?: string; games?: Record<string, { ok: boolean; note?: string }> };

const day = (s: number) => new Date(s * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const clock = (s: number) => new Date(s * 1000).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const when = (s: number) => {
  const d = new Date(s * 1000);
  return d.toDateString() === new Date().toDateString() ? clock(s) : `${day(s)} ${clock(s)}`;
};

/** One line of the log's "how it ended" column. */
function outcomeText(r: LogRow): string {
  if (r.outcome === "good") {
    if (r.fillers) return "Played with fillers";
    if (r.kind === "quick") return r.people > 1 ? "Met another player" : "Someone sat down";
    const guest = r.steps.find((x) => (x.kind === "join" || x.kind === "open") && x.who !== r.host?.who);
    const who = guest ? personName(guest) : null;
    if (r.kind === "challenge") return who ? `Taken by ${who}` : "Someone took it";
    return r.joinedIn !== null ? `Friend joined in ${dur(r.joinedIn)}` : who ? `${who} sat down` : "Friend sat down";
  }
  if (r.outcome === "ours") return "Join failed · our side";
  if (r.outcome === "theirs") return `Couldn't get in · ${failText(r.fails[0] ?? "").toLowerCase()}`;
  if (r.kind === "quick") return r.gave !== null ? `Nobody came · left after ${dur(r.gave)}` : "Nobody came";
  if (!r.opened) return r.gave !== null ? `Nobody opened the link · waited ${dur(r.gave)}` : "Nobody opened the link";
  return "Opened, nobody sat down";
}

/** One step at a table, in words. */
function stepText(x: Step): { text: string; bad: boolean } {
  const n = personName(x);
  switch (x.kind) {
    case "invite":
      return { text: x.info === "post" ? `${n} posted an open challenge` : `${n} made the table`, bad: false };
    case "quick":
      return { text: `${n} pressed Play (looking for a player)`, bad: false };
    case "share":
      return { text: `${n} ${x.info === "copy" ? "copied the link" : "shared the link (share sheet)"}`, bad: false };
    case "open":
      return { text: `${n} ${x.info === "code" ? "typed the code" : "opened the link"}`, bad: false };
    case "join":
      return { text: `${n} sat down`, bad: false };
    case "jfail":
      return { text: `${n} couldn't get in: ${failText(x.info).toLowerCase()}`, bad: x.info === "unavailable" || x.info === "socket" || !(x.info in FAIL) };
    case "friend":
      return { text: `Someone sat down at ${n}'s table (${dur(Number(x.info) || 0)} after it was made)`, bad: false };
    case "gaveup":
      return { text: `${n} left after waiting ${dur(Number(x.info) || 0)}, nobody sat down`, bad: false };
    case "rematch":
      return { text: `${n} asked for a rematch here`, bad: false };
    default:
      return { text: `${n}: ${x.kind}`, bad: false };
  }
}

type Filter = "all" | "problems" | "ours" | "nobody" | Kind;
const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["problems", "Problems"],
  ["ours", "Our side"],
  ["nobody", "Nobody came"],
  ["invite", "Invites"],
  ["quick", "Quick match"],
  ["challenge", "Challenges"],
];
const matches = (r: LogRow, f: Filter) =>
  f === "all" || (f === "problems" && r.outcome !== "good") || (f === "ours" && r.outcome === "ours") || (f === "nobody" && r.outcome === "none") || r.kind === f;

export function OnlineTables({ range, openPlayer }: { range: number; openPlayer: (uid: string) => void }) {
  const [d, setD] = useState<Data | null>(null);
  const [err, setErr] = useState<string | false>(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState(40);
  const [allGames, setAllGames] = useState(false);
  useEffect(() => {
    setD(null);
    setErr(false);
    setOpen(null);
    api<Data>(`admin/insights/tables?range=${range}`)
      .then(setD)
      .catch((e: { detail?: string; message?: string }) => setErr(e?.detail || e?.message || "unknown"));
  }, [range]);

  const query = q.trim().toLowerCase();
  const log = useMemo(
    () =>
      (d?.log ?? []).filter(
        (r) =>
          matches(r, filter) &&
          (!query ||
            r.code.toLowerCase().includes(query) ||
            gameName(r.game).toLowerCase().includes(query) ||
            r.steps.some((x) => personName(x).toLowerCase().includes(query))),
      ),
    [d, filter, query],
  );
  const pickFilter = (f: Filter) => {
    setFilter(f);
    setOpen(null);
    setShown(40);
  };

  if (err) return <p className={t.faint}>Could not load the tables ({err}).</p>;
  if (!d) return <p className={t.faint}>Loading tables…</p>;
  const k = d.kpis;
  const maxWhy = Math.max(1, ...d.why.map((w) => w.n));
  const name = (x: Step | null) =>
    !x ? "–" : x.account && x.who.startsWith("u:") ? (
      <button type="button" className={t.name} onClick={(e) => (e.stopPropagation(), openPlayer(x.who.slice(2)))}>
        {personName(x)}
      </button>
    ) : (
      personName(x)
    );
  const games = allGames ? d.games : d.games.slice(0, 12);

  return (
    <div className={t.page}>
      {d.problems && d.problems.length > 0 && <p className={t.faint}>Part of this page is missing: {d.problems.join("; ")}</p>}
      <div className={`${t.panel} ${t.kpis}`}>
        <button type="button" className={t.kpi} aria-pressed={filter === "all"} onClick={() => pickFilter("all")}>
          <div className={t.cap}>Tables set up</div>
          <div className={t.big}>{fmt(k.made)}</div>
          <div className={t.cap}>invites, quick, challenges</div>
        </button>
        <button type="button" className={t.kpi} onClick={() => pickFilter("all")}>
          <div className={t.cap}>Someone sat down</div>
          <div className={t.big}>{pct(k.sat, k.made)}%</div>
          <div className={t.cap}>{fmt(k.sat)} tables</div>
        </button>
        <button type="button" className={t.kpi} aria-pressed={filter === "ours"} onClick={() => pickFilter("ours")}>
          <div className={t.cap}>Join failed · our side</div>
          <div className={`${t.big} ${k.ours ? t.bad : ""}`}>{fmt(k.ours)}</div>
          <div className={t.cap}>{k.made ? `${((k.ours / k.made) * 100).toFixed(1)}% of tables` : "–"}</div>
        </button>
        <button type="button" className={t.kpi} aria-pressed={filter === "problems"} onClick={() => pickFilter("problems")}>
          <div className={t.cap}>Couldn&apos;t get in</div>
          <div className={t.big}>{fmt(k.theirs)}</div>
          <div className={t.cap}>full, started, closed</div>
        </button>
        <button type="button" className={t.kpi} aria-pressed={filter === "nobody"} onClick={() => pickFilter("nobody")}>
          <div className={t.cap}>Gave up waiting</div>
          <div className={t.big}>{fmt(k.gave)}</div>
          <div className={t.cap}>nobody came</div>
        </button>
        <button type="button" className={t.kpi} disabled>
          <div className={t.cap}>Left mid-round</div>
          <div className={`${t.big} ${t.faint}`}>—</div>
          <div className={t.cap}>not recorded yet</div>
        </button>
      </div>

      <div className={t.row2}>
        <section className={`${t.panel} ${t.pad} ${t.scroll}`} style={{ flex: "2 1 520px" }}>
          <h2 className={t.h2}>From setting up a table to playing</h2>
          <p className={t.sub}>Each kind of table, start to end. A quick match counts as opened from the start.</p>
          <table className={t.t} style={{ minWidth: 560 }}>
            <thead>
              <tr>
                <th scope="col">Kind</th>
                {STEPS.map((h) => (
                  <th key={h} scope="col" className={t.r}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.funnel.map((f) => (
                <tr key={f.kind}>
                  <td style={{ fontWeight: 500 }}>{KIND[f.kind]}</td>
                  {f.steps.map((n, i) => (
                    <td key={i} className={t.r}>
                      <div className={t.mono}>{fmt(n)}</div>
                      {i > 0 && <div className={t.pctLine}>{f.steps[0] ? `${pct(n, f.steps[0])}%` : "–"}</div>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={`${t.panel} ${t.pad}`} style={{ flex: "1 1 320px" }}>
          <h2 className={t.h2}>Why people couldn&apos;t get in</h2>
          <p className={t.sub}>Red = our side (server or connection). Grey = how the table was. Tables where nobody got in.</p>
          {d.why.length === 0 && <p className={t.faint}>Nobody was turned away in this period.</p>}
          {d.why.map((w) => (
            <div key={w.reason} className={t.why}>
              <span className={w.ours ? t.bad : undefined}>{failText(w.reason)}</span>
              <div className={t.track}>
                <i className={w.ours ? t.oursBar : undefined} style={{ width: `${(w.n / maxWhy) * 100}%` }} />
              </div>
              <span className={`${t.mono} ${t.r} ${w.ours ? t.bad : ""}`} style={{ fontWeight: w.ours ? 600 : 400 }}>
                {fmt(w.n)}
              </span>
            </div>
          ))}
        </section>
      </div>

      <section className={`${t.panel} ${t.scroll}`}>
        <div className={t.logHead}>
          <h2 className={t.h2} style={{ marginRight: 6 }}>
            Table log
          </h2>
          {FILTERS.map(([f, l]) => (
            <button key={f} type="button" className={t.chip} aria-pressed={filter === f} onClick={() => pickFilter(f)}>
              {l}
              <span>{fmt((d.log ?? []).filter((r) => matches(r, f)).length)}</span>
            </button>
          ))}
          <input
            className={t.search}
            placeholder="Table code, game or player"
            aria-label="Search tables"
            value={q}
            onChange={(e) => (setQ(e.target.value), setShown(40))}
          />
        </div>
        <table className={t.t} style={{ minWidth: 820 }}>
          <thead>
            <tr>
              <th scope="col" aria-label="Open" />
              <th scope="col">Started</th>
              <th scope="col">Code</th>
              <th scope="col">Game</th>
              <th scope="col">Kind</th>
              <th scope="col">Made by</th>
              <th scope="col" className={t.r}>
                People
              </th>
              <th scope="col">How it ended</th>
            </tr>
          </thead>
          <tbody>
            {log.slice(0, shown).map((r) => {
              const isOpen = open === r.code;
              const steps = [
                ...r.steps.map((x) => ({ at: x.at, ...stepText(x) })),
                ...(r.fillers && r.rounds[0] ? [{ at: r.rounds[0].at - 1, text: "Filler players took the empty seats", bad: false }] : []),
                ...r.rounds.map((x, i) => ({ at: x.at, text: `Round ${i + 1} started${x.finished ? " · finished" : ""}`, bad: false })),
              ].sort((a, b) => a.at - b.at);
              return (
                <Fragment key={r.code}>
                  <tr
                    className={t.rowBtn}
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : r.code)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(isOpen ? null : r.code))}
                  >
                    <td className={t.arrow}>{isOpen ? "▾" : "▸"}</td>
                    <td className={t.mono} style={{ fontSize: 12.5, whiteSpace: "nowrap" }}>
                      {when(r.at)}
                    </td>
                    <td className={t.mono} style={{ fontSize: 12.5 }}>
                      {r.code}
                    </td>
                    <td style={{ fontWeight: 500 }}>{gameName(r.game)}</td>
                    <td>{KIND_SHORT[r.kind]}</td>
                    <td>{name(r.host)}</td>
                    <td className={`${t.r} ${t.mono}`}>{r.people}</td>
                    <td>
                      <span className={`${t.tag} ${t[r.outcome]}`}>{outcomeText(r)}</span>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className={t.steps}>
                      <td />
                      <td colSpan={7}>
                        {steps.map((x, i) => (
                          <div key={i} className={t.step}>
                            <span className={`${t.mono} ${t.cap}`}>{clock(x.at)}</span>
                            <span className={`${t.dot} ${x.bad ? t.dotBad : ""}`} />
                            <span className={x.bad ? t.bad : undefined}>{x.text}</span>
                          </div>
                        ))}
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {log.length === 0 && <p className={t.foot}>No tables match.</p>}
        <div className={t.foot}>
          {log.length > shown ? (
            <button type="button" className={t.more} onClick={() => setShown(shown + 60)}>
              Show {Math.min(60, log.length - shown)} more of {fmt(log.length)}
            </button>
          ) : (
            <>Click a table for every step, from every person at it. Account names open their account.</>
          )}
          {d.log.length >= 300 && " The log keeps the newest 300 tables of the period."}
          {d.capped && " Counts above stop at the newest 4,000 tables."}
        </div>
      </section>

      <section className={`${t.panel} ${t.scroll}`}>
        <div className={t.logHead}>
          <h2 className={t.h2}>By game</h2>
        </div>
        <table className={t.t} style={{ minWidth: 760 }}>
          <thead>
            <tr>
              <th scope="col">Game</th>
              <th scope="col" className={t.r}>
                Tables
              </th>
              <th scope="col" className={t.r}>
                Someone sat down
              </th>
              <th scope="col" className={t.r}>
                Failed · our side
              </th>
              <th scope="col" className={t.r}>
                Couldn&apos;t get in
              </th>
              <th scope="col" className={t.r}>
                Gave up waiting
              </th>
              <th scope="col" className={t.r}>
                Left mid-round
              </th>
              <th scope="col">Last two-browser test</th>
            </tr>
          </thead>
          <tbody>
            {games.map((g) => {
              const test = TESTS.games?.[g.game];
              return (
                <tr key={g.game}>
                  <td style={{ fontWeight: 500 }}>{gameName(g.game)}</td>
                  <td className={`${t.r} ${t.mono}`}>{fmt(g.tables)}</td>
                  <td className={`${t.r} ${t.mono}`}>{pct(g.sat, g.tables)}%</td>
                  <td className={`${t.r} ${t.mono} ${g.ours ? t.bad : ""}`} style={{ fontWeight: g.ours ? 600 : 400 }}>
                    {fmt(g.ours)}
                  </td>
                  <td className={`${t.r} ${t.mono}`}>{fmt(g.theirs)}</td>
                  <td className={`${t.r} ${t.mono}`}>{fmt(g.gave)}</td>
                  <td className={`${t.r} ${t.mono} ${t.faint}`}>—</td>
                  <td>
                    {test ? (
                      <span className={`${t.tag} ${test.ok ? t.good : t.ours}`} title={test.note}>
                        {test.ok ? "Passed" : "Failed"}
                        {TESTS.at ? ` ${day(Date.parse(TESTS.at) / 1000)}` : ""}
                      </span>
                    ) : (
                      <span className={t.faint}>not tested</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {d.games.length === 0 && <p className={t.foot}>No tables in this period yet.</p>}
        {d.games.length > 12 && (
          <div className={t.foot}>
            <button type="button" className={t.more} onClick={() => setAllGames(!allGames)}>
              {allGames ? "Show fewer" : `Show all ${d.games.length} games`}
            </button>
          </div>
        )}
      </section>

      <div className={t.note}>
        <b>Not counted yet:</b> “Left mid-round” isn&apos;t recorded today. The table already tells the other players when someone
        leaves; saving that same moment would fill this column. A quick match or challenge nobody else joined, where the player still played a round, counts as played with fillers. Counted since
        25 Nov 2026 (older tables carry no code); open challenges since 1 Dec 2026.
      </div>
    </div>
  );
}

