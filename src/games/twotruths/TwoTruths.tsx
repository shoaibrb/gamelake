"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { gameName } from "@/lib/gameNames";
import { PairStart } from "../shared/velvet/PairStart";
import { awards, LINE_MAX, PACKS, scoreTale, TELLS, type Line, type Pack, type Tale } from "./engine";
import { ttStrings } from "./strings";
import t from "./twotruths.module.css";

/**
 * Two Truths and a Lie, "Lie Detector" look: a case file of three typed statements, a polygraph strip and a red LIE
 * stamp. Same phone (2–8 names; the teller writes, the phone goes to the guessers, who pick one after another) or
 * online (invite link; everyone writes at once, then the tales come up in turn).
 */
type Mode = "same" | "online";
type Turn = { teller: number; lie: number; guesses: (number | null)[]; lines: Line[] };
type Local = {
  k: number;
  step: "pass" | "write" | "handover" | "guess" | "reveal" | "end";
  tale: Tale | null;
  guesses: (number | null)[];
  gi: number;
  score: number[];
  turns: Turn[];
};
type OV = {
  n: number;
  laps: number;
  lap: number;
  phase: "write" | "guess" | "reveal";
  t: number;
  wrote: boolean[];
  mine: Tale | null;
  /** the statement (0–2) the table's filter stopped in your last tale */
  stop?: number | null;
  lines: Line[] | null;
  lie: number | null;
  myGuess: number | null;
  guesses: (number | null)[];
  ready: boolean;
  score: number[];
  turns: { teller: number; lie: number; guesses: (number | null)[] }[];
  done: boolean;
};

/** Self-hosted (public/fonts): no requests to Google. */
const FONTS = "/fonts/twotruths.css";
const NAMES_KEY = "gl-tt-names";
const SEAT_COLORS = ["#ff7aa8", "#6bb6ff", "#ffd166", "#7ee0b5", "#c9a8ff", "#ffb38a", "#8ff0e4", "#f0f0f0"];
const EMPTY: [string, string, string] = ["", "", ""];

/** A jittery polygraph line, twice the strip's width so it can scroll round forever. */
function tracePath(seed: number, wild: boolean) {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts: string[] = [];
  const W = 400;
  for (let i = 0; i <= 200; i++) {
    const x = (i / 200) * W;
    const k = i % 100;
    const amp = (wild ? 9 + 22 * Math.abs(Math.sin(k / 9)) : 5) * (0.5 + r());
    const y = 37 + Math.sin(k / 3.2) * amp * 0.45 + (r() - 0.5) * amp;
    pts.push(`${x.toFixed(1)} ${Math.max(5, Math.min(69, y)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

function Meter({ wild, seed, labels }: { wild: boolean; seed: number; labels?: [string, string, string] }) {
  const d = useMemo(() => tracePath(seed, wild), [seed, wild]);
  return (
    <div>
      <div className={`${t.meter} ${wild ? t.spike : ""}`} aria-hidden="true">
        <svg className={t.trace} viewBox="0 0 400 74" preserveAspectRatio="none">
          <path d={d} />
        </svg>
        <span className={t.pen} />
      </div>
      {labels && (
        <div className={t.meterLabels} aria-hidden="true" style={{ marginTop: 6 }}>
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** The polygraph's verdict at the reveal: one stretch per statement, calm for the truths, a red burst for the lie. */
function Readout({ lie, truth, lieWord }: { lie: number; truth: string; lieWord: string }) {
  const segs = useMemo(() => {
    let s = 7 + lie * 31;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return [0, 1, 2].map((n) => {
      const pts: string[] = [];
      const x0 = (n * 400) / 3;
      for (let i = 0; i <= 44; i++) {
        const x = x0 + (i / 44) * (400 / 3);
        const edge = Math.min(i, 44 - i) / 6;
        const amp = n === lie ? (10 + 24 * Math.abs(Math.sin(i / 4))) * Math.min(1, edge) : 3.2;
        const y = 37 + (n === lie ? (i % 2 ? 1 : -1) * amp * (0.55 + 0.45 * r()) : Math.sin(i / 2.6) * amp + (r() - 0.5) * 2);
        pts.push(`${x.toFixed(1)} ${Math.max(4, Math.min(70, y)).toFixed(1)}`);
      }
      return `M${pts.join(" L")}`;
    });
  }, [lie]);
  return (
    <div className={t.readout}>
      <div className={`${t.meter} ${t.verdict}`} aria-hidden="true">
        <svg className={t.still} viewBox="0 0 400 74" preserveAspectRatio="none">
          {segs.map((d, n) => (
            <path key={n} d={d} pathLength={1} className={n === lie ? t.segLie : t.segTrue} style={{ animationDelay: `${n * 0.35}s` }} />
          ))}
        </svg>
      </div>
      <div className={t.readLabels} aria-hidden="true">
        {[0, 1, 2].map((n) => (
          <span key={n} className={n === lie ? t.red : t.green}>
            {n + 1} · {n === lie ? lieWord : truth}
          </span>
        ))}
      </div>
    </div>
  );
}

const Eye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-3.2 3.7M6.3 7.9C4.1 9.6 3 12 3 12s4 6 9 6a8.7 8.7 0 0 0 4-.9" />
  </svg>
);
const Dice = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4" />
    <circle cx="9" cy="9" r="1.3" fill="currentColor" />
    <circle cx="15" cy="15" r="1.3" fill="currentColor" />
    <circle cx="15" cy="9" r="1.3" fill="currentColor" />
    <circle cx="9" cy="15" r="1.3" fill="currentColor" />
  </svg>
);

export function TwoTruths({ locale }: { locale: Locale }) {
  const vel = useVelvet("twotruths");
  const x = ttStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("same");
  const [names, setNames] = useState<string[]>(["", ""]);
  const [pack, setPack] = useState<Pack>("tt_us");
  const [laps, setLaps] = useState<number>(2);
  const [g, setG] = useState<Local | null>(null);
  const [draft, setDraft] = useState<[string, string, string]>(EMPTY);
  const [lie, setLie] = useState<number | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [copied, setCopied] = useState(false);
  const [rematch, setRematch] = useState<EndCard["primary"] | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ideaAt = useRef(0);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const lineText = (l: Line) => (typeof l === "string" ? l : (x.hopsLines[l.h] ?? ""));

  const table = useTable({
    game: "twotruths",
    locale,
    onEmote: (seat, id) => {
      const mineSeat = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineSeat, key: Date.now() });
      if (!mineSeat) vel.sfx.tap();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    if (!document.querySelector("link[data-tt-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.ttFonts = "1";
      document.head.appendChild(l);
    }
    try {
      const a = JSON.parse(localStorage.getItem(NAMES_KEY) ?? "[]") as unknown;
      if (Array.isArray(a) && a.length >= 2) setNames(a.slice(0, 8).map((v) => String(v ?? "").slice(0, 14)));
    } catch {
      /* none */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nameOf = (k: number) => names[k]?.trim() || x.namePh(k + 1);
  const n = names.length;
  const clearDraft = () => {
    setDraft(EMPTY);
    setLie(null);
    setPick(null);
  };
  const idea = () => {
    unlock();
    vel.sfx.pick();
    const list = x.ideas[pack];
    const slot = draft.findIndex((v) => !v.trim());
    const at = slot < 0 ? 2 : slot;
    ideaAt.current = (ideaAt.current + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    setDraft(draft.map((v, k) => (k === at ? list[ideaAt.current] : v)) as [string, string, string]);
  };
  const ready = draft.every((v) => v.trim()) && lie !== null;
  const reveal = (caughtAll: boolean, foolAll: boolean) => {
    if (caughtAll) {
      vel.sfx.miss();
      haptic([20, 30, 20]);
      say("think", x.hopsCaught);
    } else {
      vel.sfx.match();
      haptic(15);
      const b = stage.current?.getBoundingClientRect();
      if (foolAll) particles.current?.ripple((b?.width ?? 400) / 2, (b?.height ?? 400) / 3, 110, "#FFB547");
      say("win", x.hopsFooled);
    }
  };

  /* ---------------- same phone ---------------- */
  const start = () => {
    unlock();
    try {
      localStorage.setItem(NAMES_KEY, JSON.stringify(names));
    } catch {
      /* fine */
    }
    clearDraft();
    setG({ k: 0, step: "pass", tale: null, guesses: [], gi: 0, score: new Array(n).fill(0), turns: [] });
    say("happy", x.hopsStart);
  };
  const tellerOf = (k: number) => k % n;
  const guessersOf = (teller: number) => names.map((_, k) => k).filter((k) => k !== teller);
  const endLocal = (gg: Local) => {
    const best = Math.max(...gg.score);
    recordGame(profile ?? loadProfile(), { won: true, score: 100 + best, difficulty: "twotruths-same", daily: null, practice: false });
    setProfile(loadProfile());
    particles.current?.fireworks();
    vel.sfx.done();
    setG({ ...gg, step: "end" });
  };

  /* ---------------- online ---------------- */
  const setOnlineEnd = useCallback((e: EndCard | null) => setRematch(e ? e.primary : null), []);
  const round = useOnlineRound({
    table,
    locale,
    game: "twotruths",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say,
    narrate: false,
    together: true,
  });
  const view = round.view;
  const ov = online ? (view?.g as OV | undefined) : undefined;
  const seatName = (k: number) => (view && k === view.you ? o.you : round.nameOf(k) || x.namePh(k + 1));
  const lastRev = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "reveal" || ov.lie === null) return;
    const key = `${view?.round}:${ov.lap}:${ov.t}`;
    if (lastRev.current === key) return;
    lastRev.current = key;
    const gs = ov.guesses.filter((v, k) => k !== ov.t && v !== null);
    reveal(gs.every((v) => v === ov.lie), gs.every((v) => v !== ov.lie));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.t, ov?.lap, view?.round]);
  useEffect(() => {
    setPick(null);
  }, [ov?.t, ov?.lap, view?.round]);
  useEffect(() => {
    if (ov?.phase === "write" && !ov.mine) clearDraft();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.lap, view?.round]);

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setRematch(null);
    clearDraft();
    say("happy", m === "online" ? o.pickTitle : x.hopsStart);
  };
  const modes = [{ id: "same", label: x.same }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  /* ---------------- pieces ---------------- */
  const av = (k: number, label: string, big = false) => {
    // online, your own seat reads "You": show the initial of your table name instead
    const nm = online ? round.nameOf(k) || label : label;
    return (
      <span className={`${t.av} ${big ? t.avBig : ""}`} style={{ background: SEAT_COLORS[k % 8] }} aria-hidden="true">
        {(nm.trim()[0] ?? "?").toUpperCase()}
      </span>
    );
  };
  const writer = (title: string, onLock: () => void, lockDisabled: boolean, top: React.ReactNode, warn?: React.ReactNode) => (
    <div className={t.col}>
      {top}
      <div className={t.group}>
        <span className={t.kick}>{x.packs[pack]}</span>
        <h2 className={t.h2}>{x.writeTitle}</h2>
      </div>
      <div className={t.cards}>
        {draft.map((v, k) => (
          <div key={k} className={`${t.paper} ${t.write} ${lie === k ? t.isLie : ""}`}>
            <div className={t.cardHead}>
              <span className={t.cardName}>{x.statement(k + 1)}</span>
              <button
                type="button"
                className={`${t.lieBtn} ${lie === k ? t.on : ""}`}
                aria-pressed={lie === k}
                onClick={() => {
                  vel.sfx.tap();
                  setLie(k);
                }}
              >
                {lie === k ? x.theLie : x.markLie}
              </button>
            </div>
            <textarea
              className={t.typed}
              rows={2}
              value={v}
              maxLength={LINE_MAX}
              placeholder={x.ideas[pack][(k * 5 + 1) % x.ideas[pack].length]}
              aria-label={x.statement(k + 1)}
              onChange={(e) => setDraft(draft.map((w, j) => (j === k ? e.target.value.replace(/\n/g, " ") : w)) as [string, string, string])}
            />
            {v.length > LINE_MAX - 20 && <span className={t.count}>{LINE_MAX - v.length}</span>}
          </div>
        ))}
        <button type="button" className={t.ghost} onClick={idea}>
          <Dice />
          {x.idea}
        </button>
      </div>
      <div className={t.foot}>
        {warn}
        {!ready && <p className={t.note}>{x.needAll}</p>}
        <button type="button" className={t.go} disabled={!ready || lockDisabled} onClick={onLock}>
          {title}
        </button>
      </div>
    </div>
  );
  const pickCards = (lines: Line[], chosen: number | null, onPick: ((k: number) => void) | null) => (
    <div className={t.cards}>
      {lines.map((l, k) => (
        <button
          key={k}
          type="button"
          className={`${t.paper} ${t.pick} ${chosen === k ? t.picked : ""}`}
          aria-pressed={chosen === k}
          disabled={!onPick}
          onClick={() => {
            if (!onPick) return;
            vel.sfx.pick();
            onPick(k);
          }}
        >
          <span className={t.num}>{k + 1}</span>
          <span className={t.line}>{lineText(l)}</span>
        </button>
      ))}
    </div>
  );
  const revealCards = (lines: Line[], lieAt: number, guesses: (number | null)[], teller: number, label: (k: number) => string) => (
    <div className={t.cards}>
      {lines.map((l, k) => {
        const by = guesses.map((v, j) => (v === k && j !== teller ? j : -1)).filter((j) => j >= 0);
        return (
          <div key={k} className={`${t.paper} ${t.reveal} ${k === lieAt ? "" : t.faded}`}>
            <span className={t.num}>{k + 1}</span>
            <div className={t.lines}>
              <span className={t.line}>{lineText(l)}</span>
              {by.length > 0 && (
                <div className={t.marks}>
                  {by.map((j) => (
                    <span key={j} className={t.mark} style={{ background: SEAT_COLORS[j % 8] }} title={label(j)}>
                      {(label(j).trim()[0] ?? "?").toUpperCase()}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <span className={`${t.stamp} ${k === lieAt ? t.stampLie : t.stampTrue}`}>{k === lieAt ? x.lie : x.truth}</span>
          </div>
        );
      })}
    </div>
  );
  const revealHead = (lieAt: number, guesses: (number | null)[], teller: number, label: (k: number) => string) => {
    const gs = guesses.map((v, k) => ({ v, k })).filter(({ v, k }) => k !== teller && v !== null);
    const caught = gs.filter(({ v }) => v === lieAt);
    const all = caught.length === gs.length && gs.length > 0;
    const none = caught.length === 0;
    const gain = scoreTale(lieAt, teller, guesses);
    return (
      <div className={`${t.group} ${t.center}`}>
        <span className={`${t.kick} ${all ? t.red : ""}`}>{all ? x.caught : none ? x.fooled : x.split}</span>
        <h2 className={t.h1} style={{ fontSize: "clamp(26px, 6.6cqi, 36px)" }}>
          {all ? x.caughtTitle(caught.length === 1 ? label(caught[0].k) : caught.map((c) => label(c.k)).join(" & "), label(teller)) : none ? x.fooledTitle(label(teller)) : x.splitTitle(label(teller))}
        </h2>
        <Readout lie={lieAt} truth={x.truth} lieWord={x.lie} />
        <div className={t.gains}>
          {gain.map((p, k) =>
            p > 0 ? (
              <span key={k} className={t.gain}>
                {label(k)} {x.pts(p)}
              </span>
            ) : null,
          )}
        </div>
      </div>
    );
  };
  const scoreRow = (score: number[], label: (k: number) => string) => (
    <div className={t.scores}>
      {score.map((v, k) => (
        <span key={k} className={t.score}>
          {av(k, label(k))}
          {v}
        </span>
      ))}
    </div>
  );
  const share = async () => {
    const url = window.location.href.split("?")[0];
    try {
      if (navigator.share) await navigator.share({ text: x.shareText, url });
      else {
        await navigator.clipboard.writeText(`${x.shareText} ${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* cancelled */
    }
  };
  const endView = (score: number[], turns: Turn[] | OV["turns"], label: (k: number) => string, lines: ((i: number) => Line[] | null) | null, again: React.ReactNode) => {
    const best = Math.max(...score);
    const top = score.map((v, k) => (v === best ? k : -1)).filter((k) => k >= 0);
    const aw = awards(turns, score.length);
    const order = score.map((v, k) => ({ v, k })).sort((a, b) => b.v - a.v);
    const fooledBy = turns.map((tn) => tn.guesses.filter((v, j) => j !== tn.teller && v !== null && v !== tn.lie).length);
    const bi = fooledBy.reduce((b, v, i) => (v > fooledBy[b] ? i : b), 0);
    const bestLines = lines ? lines(bi) : null;
    return (
      <div className={t.col}>
        <div className={`${t.group} ${t.center}`}>
          <span className={t.kick}>{x.closed}</span>
          <h2 className={t.h1}>{top.length === 1 ? x.wins(label(top[0])) : x.tie}</h2>
          <span className={t.dim}>
            {order.map((r) => r.v).join(" · ")} {x.afterTurns(turns.length)}
          </span>
        </div>
        <div className={t.awards}>
          <div className={`${t.paper} ${t.award}`}>
            {av(aw.detector, label(aw.detector), true)}
            <b>{x.detector}</b>
            <span>
              {label(aw.detector)} · {x.detectorBody(aw.caught[aw.detector])}
            </span>
          </div>
          <div className={`${t.paper} ${t.award}`}>
            {av(aw.poker, label(aw.poker), true)}
            <b>{x.poker}</b>
            <span>
              {label(aw.poker)} · {x.pokerBody(aw.fooled[aw.poker])}
            </span>
          </div>
        </div>
        {bestLines && fooledBy[bi] > 0 && (
          <div className={t.group}>
            <span className={t.groupName}>{x.bestLie}</span>
            <div className={`${t.paper} ${t.best}`}>
              <span className={t.line}>{lineText(bestLines[turns[bi].lie])}</span>
              <span className={`${t.stamp} ${t.stampLie}`}>{x.lie}</span>
            </div>
            <span className={t.dim}>{x.bestBy(label(turns[bi].teller), fooledBy[bi])}</span>
          </div>
        )}
        <table className={t.table}>
          <tbody>
            {order.map((r) => (
              <tr key={r.k}>
                <td>
                  <span className={t.who}>
                    {av(r.k, label(r.k))}
                    {label(r.k)}
                  </span>
                </td>
                <td>{r.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={t.foot}>
          {again}
          <button type="button" className={t.ghost} onClick={share}>
            {copied ? x.copied : x.share}
          </button>
        </div>
      </div>
    );
  };

  let body: React.ReactNode = null;

  // the title card, also laid over a round in progress by Menu (VelvetFrame's peek)
  const total = n * laps;
  const titleCard = (
    <div className={t.col}>
      <div className={t.group}>
        <span className={`${t.kick} ${t.red}`}>{x.caseFile}</span>
        <h2 className={t.h1}>{x.title}</h2>
        <p className={t.lead}>{x.tagline}</p>
      </div>
      {!g && modes.some((m) => m.id === "online") && (
        <div className={t.pairBox}>
          <PairStart locale={locale} table={table} name={gameName("twotruths", locale)} options={{ pack, tells: String(laps) }} onSame={start} onJoined={() => toMode("online")} group={8} />
        </div>
      )}
      <Meter wild seed={3} labels={x.meter} />
      <div className={t.group}>
        <span className={t.groupName}>{x.players}</span>
        <div className={t.names}>
          {names.map((nm, k) => (
            <div key={k} className={t.nameRow}>
              {av(k, nm || x.namePh(k + 1))}
              <input value={nm} maxLength={14} placeholder={x.namePh(k + 1)} aria-label={x.namePh(k + 1)} onChange={(e) => setNames(names.map((v, j) => (j === k ? e.target.value : v)))} />
              {names.length > 2 && (
                <button type="button" className={t.x} aria-label={x.remove(nameOf(k))} onClick={() => setNames(names.filter((_, j) => j !== k))}>
                  ×
                </button>
              )}
            </div>
          ))}
          {names.length < 8 && (
            <button type="button" className={t.add} onClick={() => setNames([...names, ""])}>
              + {x.add}
            </button>
          )}
        </div>
      </div>
      <div className={t.group}>
        <span className={t.groupName}>{x.pack}</span>
        <div className={t.chips} role="radiogroup" aria-label={x.pack}>
          {PACKS.map((p) => (
            <button key={p} type="button" role="radio" aria-checked={pack === p} className={`${t.chip} ${pack === p ? t.on : ""}`} onClick={() => setPack(p)}>
              {x.packs[p]}
            </button>
          ))}
        </div>
      </div>
      <div className={t.group}>
        <span className={t.groupName}>{x.length}</span>
        <div className={t.chips} role="radiogroup" aria-label={x.length}>
          {TELLS.map((v) => (
            <button key={v} type="button" role="radio" aria-checked={laps === v} className={`${t.chip} ${laps === v ? t.on : ""}`} onClick={() => setLaps(v)}>
              {x.tells(v)}
            </button>
          ))}
        </div>
      </div>
      <div className={t.foot}>
        <p className={t.note}>{x.about(Math.max(3, Math.round(total * 1.5)))}</p>
        {!g && modes.some((m) => m.id === "online") ? null : (
          <button type="button" className={t.go} onClick={start} data-v-leave>
            {x.start}
          </button>
        )}
      </div>
      {g && <VelvetQuit locale={locale} onClick={() => toMode("same")} />}
    </div>
  );

  if (!online) {
    if (!g) {
      body = titleCard;
    } else if (g.step === "end") {
      body = endView(
        g.score,
        g.turns,
        nameOf,
        (i) => g.turns[i]?.lines ?? null,
        <button type="button" className={t.go} onClick={start}>
          {x.again}
        </button>,
      );
    } else {
      const teller = tellerOf(g.k);
      const tName = nameOf(teller);
      const gs = guessersOf(teller);
      const count = x.turnCount(g.k + 1, n * laps);
      if (g.step === "pass") {
        body = (
          <div className={t.col}>
            <span className={t.kick}>{count}</span>
            <div className={t.pass}>
              {av(teller, tName, true)}
              <h2 className={t.h2}>{x.passTo(tName)}</h2>
              <p className={t.lead}>{x.lookAway(gs.length === 1 ? nameOf(gs[0]) : null)}</p>
            </div>
            <div className={t.foot}>
              <button
                type="button"
                className={t.go}
                onClick={() => {
                  unlock();
                  clearDraft();
                  setG({ ...g, step: "write" });
                }}
              >
                {x.showMe(tName)}
              </button>
            </div>
          </div>
        );
      } else if (g.step === "write") {
        body = writer(
          x.lockIn,
          () => {
            unlock();
            vel.sfx.reveal();
            const tale: Tale = { lines: draft.map((v) => v.trim()) as [string, string, string], lie: lie as 0 | 1 | 2 };
            clearDraft();
            setG({ ...g, step: "handover", tale, guesses: new Array(n).fill(null), gi: 0 });
          },
          false,
          <div className={t.bar}>
            <span className={t.who}>
              {av(teller, tName)}
              {x.turnOf(tName)}
            </span>
            <span className={t.tag}>
              <Eye />
              {x.lookAway(gs.length === 1 ? nameOf(gs[0]) : null)}
            </span>
          </div>,
        );
      } else if (g.step === "handover") {
        const first = nameOf(gs[0]);
        body = (
          <div className={t.col}>
            <span className={t.kick}>{count}</span>
            <div className={t.pass}>
              <span className={t.folder} aria-hidden="true" />
              <h2 className={t.h2}>{x.passTo(gs.length === 1 ? first : gs.map(nameOf).join(", "))}</h2>
              <p className={t.lead}>{x.passBody(tName)}</p>
            </div>
            <div className={t.foot}>
              <button type="button" className={t.go} onClick={() => setG({ ...g, step: "guess" })}>
                {x.showMe(first)}
              </button>
            </div>
          </div>
        );
      } else if (g.step === "guess" && g.tale) {
        const who = gs[g.gi];
        const wName = nameOf(who);
        body = (
          <div className={t.col}>
            <div className={t.bar}>
              <span className={t.who}>
                {av(who, wName)}
                {x.findLie(wName)}
              </span>
              <span className={t.tag}>{count}</span>
            </div>
            <div className={t.group}>
              <span className={t.who}>
                {av(teller, tName)}
                <span>
                  <span className={t.kick} style={{ display: "block" }}>
                    {x.tellerOf(tName)}
                  </span>
                  <span className={t.h2} style={{ fontSize: 22 }}>
                    {x.whichLie}
                  </span>
                </span>
              </span>
            </div>
            <Meter wild={pick !== null} seed={g.k + 7} />
            {gs.length > 1 && (
              <div className={t.pickers}>
                {gs.map((k, i) => (
                  <span key={k} className={`${t.picker} ${i === g.gi ? t.now : ""}`}>
                    {av(k, nameOf(k))}
                    {i < g.gi ? x.locked : nameOf(k)}
                  </span>
                ))}
              </div>
            )}
            {pickCards(g.tale.lines, pick, setPick)}
            <div className={t.foot}>
              <p className={t.note}>{x.askHint(tName)}</p>
              <button
                type="button"
                className={t.go}
                disabled={pick === null}
                onClick={() => {
                  const guesses = g.guesses.slice();
                  guesses[who] = pick;
                  setPick(null);
                  if (g.gi + 1 < gs.length) return setG({ ...g, guesses, gi: g.gi + 1 });
                  const tale = g.tale as Tale;
                  const gain = scoreTale(tale.lie, teller, guesses);
                  const gsv = guesses.filter((v, k) => k !== teller && v !== null);
                  reveal(gsv.every((v) => v === tale.lie), gsv.every((v) => v !== tale.lie));
                  setG({
                    ...g,
                    guesses,
                    step: "reveal",
                    score: g.score.map((v, k) => v + gain[k]),
                    turns: [...g.turns, { teller, lie: tale.lie, guesses, lines: tale.lines }],
                  });
                }}
              >
                {x.thatsLie}
              </button>
            </div>
          </div>
        );
      } else if (g.step === "reveal" && g.tale) {
        const last = g.k + 1 >= n * laps;
        const nextName = nameOf(tellerOf(g.k + 1));
        body = (
          <div className={t.col}>
            <span className={t.kick}>{count}</span>
            {revealHead(g.tale.lie, g.guesses, teller, nameOf)}
            {revealCards(g.tale.lines, g.tale.lie, g.guesses, teller, nameOf)}
            <div className={t.story}>
              <span className={t.groupName}>{x.story}</span>
              {x.storyAsk(tName)}
            </div>
            <div className={t.foot}>
              {scoreRow(g.score, nameOf)}
              <button
                type="button"
                className={t.go}
                onClick={() => {
                  vel.sfx.next();
                  if (last) return endLocal(g);
                  setG({ ...g, k: g.k + 1, step: "pass", tale: null, guesses: [], gi: 0 });
                }}
              >
                {last ? x.seeResults : x.nextWrites(nextName)}
              </button>
            </div>
          </div>
        );
      }
    }
  } else if (ov && view && table.phase === "live") {
    const me = view.you;
    const label = seatName;
    if (ov.done) {
      body = endView(
        ov.score,
        ov.turns,
        label,
        null,
        rematch && (
          <button type="button" className={t.go} onClick={rematch.onClick}>
            {rematch.label}
          </button>
        ),
      );
    } else if (ov.phase === "write") {
      const left = ov.wrote.filter((w) => !w).length;
      if (ov.mine) {
        body = (
          <div className={t.col}>
            <span className={t.kick}>{x.turnCount(ov.lap + 1, ov.laps)}</span>
            <div className={t.pass}>
              <span className={t.folder} aria-hidden="true" />
              <p className={t.wait}>{x.waitWrite(left)}</p>
            </div>
            {scoreRow(ov.score, label)}
          </div>
        );
      } else {
        body = writer(
          x.lockIn,
          () => {
            unlock();
            vel.sfx.reveal();
            table.send({ t: "move", m: { tale: { lines: draft.map((v) => v.trim()), lie } } });
          },
          !round.live,
          <div className={t.bar}>
            <span className={t.kick}>{x.turnCount(ov.lap + 1, ov.laps)}</span>
            <span className={t.tag}>
              <Eye />
              {x.writeOnline}
            </span>
          </div>,
          ov.stop != null && (
            <p className={t.stopNote} role="alert">
              {x.rewrite(ov.stop + 1)}
            </p>
          ),
        );
      }
    } else if (ov.lines) {
      const tName = label(ov.t);
      const mineTale = ov.t === me;
      if (ov.phase === "guess") {
        const sent = ov.myGuess !== null;
        body = (
          <div className={t.col}>
            <div className={t.bar}>
              <span className={t.who}>
                {av(ov.t, tName)}
                {mineTale ? x.yourTale : x.tellerOf(tName)}
              </span>
              <span className={t.tag}>{x.turnCount(ov.lap + 1, ov.laps)}</span>
            </div>
            {!mineTale && <h2 className={t.h2}>{x.whichLie}</h2>}
            <Meter wild={pick !== null || sent} seed={ov.t + ov.lap * 8 + 7} />
            <div className={t.pickers}>
              {ov.guesses.map((v, k) =>
                k === ov.t ? null : (
                  <span key={k} className={`${t.picker} ${v !== null ? t.now : ""}`}>
                    {av(k, label(k))}
                    {v !== null ? x.locked : label(k)}
                  </span>
                ),
              )}
            </div>
            {mineTale
              ? revealCards(ov.lines, ov.lie ?? 0, [], ov.t, label)
              : pickCards(ov.lines, sent ? ov.myGuess : pick, sent ? null : setPick)}
            <div className={t.foot}>
              {mineTale || sent ? (
                <p className={t.wait}>{x.waitGuess}</p>
              ) : (
                <>
                  <p className={t.note}>{x.askHint(tName)}</p>
                  <button type="button" className={t.go} disabled={pick === null || !round.live} onClick={() => table.send({ t: "move", m: { guess: pick } })}>
                    {x.thatsLie}
                  </button>
                </>
              )}
            </div>
          </div>
        );
      } else {
        const lastTale = ov.t + 1 >= ov.n;
        const last = lastTale && ov.lap + 1 >= ov.laps;
        body = (
          <div className={t.col}>
            <span className={t.kick}>{x.turnCount(ov.lap + 1, ov.laps)}</span>
            {revealHead(ov.lie ?? 0, ov.guesses, ov.t, label)}
            {revealCards(ov.lines, ov.lie ?? 0, ov.guesses, ov.t, label)}
            <div className={t.story}>
              <span className={t.groupName}>{x.story}</span>
              {x.storyAsk(tName)}
            </div>
            <div className={t.foot}>
              {scoreRow(ov.score, label)}
              {ov.ready ? (
                <p className={t.wait}>{x.waitNext}</p>
              ) : (
                <button
                  type="button"
                  className={t.go}
                  onClick={() => {
                    vel.sfx.next();
                    table.send({ t: "move", m: { next: true } });
                  }}
                >
                  {last ? x.seeResults : lastTale ? x.writeTitle : x.nextTale(label(ov.t + 1))}
                </button>
              )}
            </div>
          </div>
        );
      }
    }
  }

  return (
    <GameShell
      locale={locale}
      scene="twotruths"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={null}
      help={x.tagline}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ peek: !online && g ? titleCard : null }}
      overlay={online && !ov?.done ? <OnlineOverlay table={table} locale={locale} game="twotruths" intro={x.tagline} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={SEAT_COLORS} /> : undefined}
    >
      <div className={t.root}>{body}</div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
