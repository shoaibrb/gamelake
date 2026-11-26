"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { CARDS } from "./cards";
import { bandOf, CLUE_MAX, deal, GAME_LENGTHS, giverOf, MAX_POINTS, pointsFor, ZONES, type Deal } from "./engine";
import { mdStrings } from "./strings";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { gameName } from "@/lib/gameNames";
import { PairStart } from "../shared/velvet/PairStart";
import d from "./minddial.module.css";

/**
 * Mind Dial: one player sees a hidden target on a half-moon dial and gives a clue; everyone else turns the
 * needle. Cooperative: the team scores together. Same device (2–8 names, the phone goes round) or online
 * (invite link, 2–8 phones). The dial is the whole frame's centrepiece: beside the card on wide screens,
 * under it on phones.
 */
type Mode = "same" | "online";
type Local = { deals: Deal[]; i: number; step: "pass" | "secret" | "guess" | "reveal" | "end"; clue: string; guess: number; pts: number[]; clues: string[]; guesses: number[] };
type OV = {
  n: number;
  cards: number[];
  len: number;
  i: number;
  phase: "clue" | "guess" | "reveal";
  giver: number;
  clue: string | null;
  target: number | null;
  mine: number | null;
  guesses: (number | null)[];
  ready: boolean;
  pts: number[];
  done: boolean;
};

const NAMES_KEY = "gl-md-names";
const SEAT_COLORS = ["#ffd166", "#9ed9ff", "#ff8fb1", "#b9f0c4", "#c9a8ff", "#ffb38a", "#8ff0e4", "#f0f0f0"];
const CX = 200;
const CY = 212;
const R = 186;

const polar = (v: number, r: number) => {
  const a = Math.PI - (Math.max(0, Math.min(100, v)) / 100) * Math.PI;
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const;
};
const wedge = (a: number, b: number, r: number) => {
  const [x1, y1] = polar(a, r);
  const [x2, y2] = polar(b, r);
  return `M${CX} ${CY} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
};

function Dial({
  value,
  target,
  needles,
  onChange,
  label,
}: {
  value: number | null;
  target: number | null;
  needles?: { v: number; c: string }[];
  onChange?: (v: number) => void;
  label: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const fromPointer = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !onChange) return;
    const x = ((e.clientX - r.left) * 400) / r.width;
    const y = ((e.clientY - r.top) * 232) / r.height;
    let a = Math.atan2(CY - y, x - CX);
    if (a < 0) a = x < CX ? Math.PI : 0;
    onChange(Math.round(100 * (1 - a / Math.PI)));
  };
  const zones = target !== null && (
    <g className={d.zones}>
      <path d={wedge(target - ZONES[2], target + ZONES[2], R - 6)} fill="#ffd166" />
      <path d={wedge(target - ZONES[1], target + ZONES[1], R - 6)} fill="#ff9a5c" />
      <path d={wedge(target - ZONES[0], target + ZONES[0], R - 6)} fill="#ff4f6d" />
      {[4, 3, 2].map((p, k) => {
        const [x, y] = polar(target + (k === 0 ? 0 : k === 1 ? (ZONES[0] + ZONES[1]) / 2 : (ZONES[1] + ZONES[2]) / 2), R - 24);
        return (
          <text key={p} x={x} y={y + 5} textAnchor="middle" className={d.zoneNum}>
            {p}
          </text>
        );
      })}
      {[-1, 1].map((s) =>
        [1, 2].map((k) => {
          const [x, y] = polar(target + s * (k === 1 ? (ZONES[0] + ZONES[1]) / 2 : (ZONES[1] + ZONES[2]) / 2), R - 24);
          return (
            <text key={`${s}${k}`} x={x} y={y + 5} textAnchor="middle" className={d.zoneNum}>
              {k === 1 ? 3 : 2}
            </text>
          );
        }),
      )}
    </g>
  );
  const needle = (v: number, c: string, main: boolean, key: string | number) => {
    const [x, y] = polar(v, R - 14);
    return (
      <g key={key} className={main ? d.needleMain : d.needleOther}>
        <line x1={CX} y1={CY} x2={x} y2={y} stroke={c} strokeWidth={main ? 8 : 5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={main ? 11 : 8} fill={c} stroke="#16122a" strokeWidth={3} />
      </g>
    );
  };
  return (
    <svg
      ref={ref}
      className={`${d.dial} ${onChange ? d.live : ""}`}
      viewBox="0 0 400 232"
      role={onChange ? "slider" : "img"}
      aria-label={label}
      aria-valuemin={onChange ? 0 : undefined}
      aria-valuemax={onChange ? 100 : undefined}
      aria-valuenow={onChange && value !== null ? value : undefined}
      tabIndex={onChange ? 0 : undefined}
      onPointerDown={(e) => {
        if (!onChange) return;
        drag.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => drag.current && fromPointer(e)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
      onKeyDown={(e) => {
        if (!onChange || value === null) return;
        const step = e.shiftKey ? 5 : 1;
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") onChange(Math.max(0, value - step));
        else if (e.key === "ArrowRight" || e.key === "ArrowUp") onChange(Math.min(100, value + step));
        else return;
        e.preventDefault();
      }}
    >
      <defs>
        <linearGradient id="mdArc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3d8fd1" />
          <stop offset="0.5" stopColor="#b37ad6" />
          <stop offset="1" stopColor="#ff9a5c" />
        </linearGradient>
      </defs>
      <path d={wedge(0, 100, R + 10)} fill="url(#mdArc)" />
      <path d={wedge(0, 100, R - 4)} fill="#221a3c" />
      {zones}
      <path d={wedge(0, 100, 92)} fill="#2d2450" />
      {Array.from({ length: 21 }, (_, k) => {
        const [x1, y1] = polar(k * 5, 96);
        const [x2, y2] = polar(k * 5, k % 5 === 0 ? 112 : 104);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8f80b8" strokeWidth={k % 5 === 0 ? 3 : 1.5} strokeLinecap="round" />;
      })}
      {needles?.map((n, k) => needle(n.v, n.c, false, k))}
      {value !== null && needle(value, "#d8ff7a", true, "me")}
      <circle cx={CX} cy={CY} r={18} fill="#d8ff7a" stroke="#16122a" strokeWidth={5} />
    </svg>
  );
}

export function MindDial({ locale }: { locale: Locale }) {
  const vel = useVelvet("minddial");
  const x = mdStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("same");
  const [names, setNames] = useState<string[]>(["", ""]);
  const [len, setLen] = useState<number>(GAME_LENGTHS[1]);
  const [g, setG] = useState<Local | null>(null);
  const [needle, setNeedle] = useState(50);
  const [clue, setClue] = useState("");
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [copied, setCopied] = useState(false);
  const [rematch, setRematch] = useState<EndCard["primary"] | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seen = useRef<number[]>([]);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const ends = (card: number) => CARDS[card][locale] ?? CARDS[card].en;

  const table = useTable({
    game: "minddial",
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
  const celebrate = (p: number) => {
    if (p >= 3) {
      vel.sfx.done();
      const b = stage.current?.getBoundingClientRect();
      particles.current?.ripple((b?.width ?? 400) / 2, (b?.height ?? 400) / 2, 110, "#FFD166");
    } else if (p > 0) vel.sfx.pick();
    else vel.sfx.tap();
    haptic(p >= 3 ? [20, 30, 20] : 10);
    say(p >= 3 ? "win" : "happy", p >= 3 ? x.hopsGood : x.hopsMeh);
  };

  /* ---------------- same device ---------------- */
  const start = () => {
    unlock();
    const n = names.length;
    try {
      localStorage.setItem(NAMES_KEY, JSON.stringify(names));
    } catch {
      /* fine */
    }
    const deals = deal(len, Math.random, seen.current);
    seen.current = [...deals.map((q) => q.card), ...seen.current].slice(0, 30);
    setG({ deals, i: 0, step: "pass", clue: "", guess: 50, pts: [], clues: [], guesses: [] });
    void n;
    setClue("");
    setNeedle(50);
    say("happy", x.hopsStart);
  };

  const endLocal = (gg: Local) => {
    const total = gg.pts.reduce((a, b) => a + b, 0);
    recordGame(profile ?? loadProfile(), { won: true, score: 100 + total * 10, difficulty: "minddial-same", daily: null, practice: false });
    setProfile(loadProfile());
    particles.current?.fireworks();
    setG({ ...gg, step: "end" });
  };

  /* ---------------- online ---------------- */
  const setOnlineEnd = useCallback((e: EndCard | null) => setRematch(e ? e.primary : null), []);
  const round = useOnlineRound({
    table,
    locale,
    game: "minddial",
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
    if (!ov || ov.phase !== "reveal") return;
    const key = `${view?.round}:${ov.i}`;
    if (lastRev.current === key) return;
    lastRev.current = key;
    celebrate(ov.pts[ov.i] ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.i, view?.round]);
  useEffect(() => {
    setNeedle(50);
    setClue("");
  }, [ov?.i, view?.round]);

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setRematch(null);
    say("happy", m === "online" ? o.pickTitle : x.hopsStart);
  };
  const modes = [{ id: "same", label: x.same }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  /* ---------------- pieces ---------------- */
  const endsBar = (card: number) => {
    const [a, b] = ends(card);
    return (
      <div className={d.ends}>
        <span className={d.endA}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {a}
        </span>
        <span className={d.endB}>
          {b}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    );
  };
  const head = (i: number, n: number, pts: number[]) => (
    <div className={d.head}>
      <span className={d.pill}>{x.card(i + 1, n)}</span>
      <span className={`${d.pill} ${d.pillGold}`}>{x.team(pts.reduce((a, b) => a + b, 0))}</span>
    </div>
  );
  const share = async (p: number, m: number) => {
    const text = x.shareText(p, m);
    const url = window.location.href.split("?")[0];
    try {
      if (navigator.share) await navigator.share({ text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* cancelled */
    }
  };
  const endView = (deals: { card: number; target: number }[], pts: number[], clues: (string | null)[], again: React.ReactNode) => {
    const total = pts.reduce((a, b) => a + b, 0);
    const max = deals.length * MAX_POINTS;
    const band = x.bands[bandOf(total, deals.length)];
    return (
      <div className={d.end}>
        <div className={d.endTop}>
          <span className={d.big}>
            {total}
            <small>/{max}</small>
          </span>
          <h2 className={d.title}>{band[0]}</h2>
          <p className={d.muted}>{band[1]}</p>
          <div className={d.actions}>
            {again}
            <button type="button" className={d.ghost} onClick={() => share(total, max)}>
              {copied ? x.copied : x.share}
            </button>
          </div>
        </div>
        <ol className={d.recap}>
          {deals.map((q, k) => {
            const [a, b] = ends(q.card);
            return (
              <li key={k}>
                <span className={d.recapEnds}>
                  {a} ↔ {b}
                </span>
                {clues[k] && <b>“{clues[k]}”</b>}
                <span className={`${d.recapPts} ${pts[k] >= 3 ? d.hot : ""}`}>{x.pts(pts[k] ?? 0)}</span>
              </li>
            );
          })}
        </ol>
      </div>
    );
  };

  let body: React.ReactNode = null;

  // the title card, also laid over a round in progress by Menu (VelvetFrame's peek)
  const titleCard = (
    <div className={d.setup}>
      <div className={d.setupText}>
        <h2 className={d.title}>{x.setupTitle}</h2>
        <p className={d.muted}>{x.setupBody}</p>
        {!g && modes.some((m) => m.id === "online") && (
          <PairStart locale={locale} table={table} name={gameName("minddial", locale)} options={{ cards: String(len) }} onSame={start} onJoined={() => toMode("online")} group={8} />
        )}
        <span className={d.group}>{x.players}</span>
        <div className={d.names}>
          {names.map((nm, k) => (
            <div key={k} className={d.nameRow}>
              <span className={d.dot} style={{ background: SEAT_COLORS[k] }} />
              <input
                value={nm}
                maxLength={14}
                placeholder={x.namePh(k + 1)}
                aria-label={x.namePh(k + 1)}
                onChange={(e) => setNames(names.map((v, j) => (j === k ? e.target.value : v)))}
              />
              {names.length > 2 && (
                <button type="button" className={d.remove} aria-label={x.remove(nameOf(k))} onClick={() => setNames(names.filter((_, j) => j !== k))}>
                  ×
                </button>
              )}
            </div>
          ))}
          {names.length < 8 && (
            <button type="button" className={d.addBtn} onClick={() => setNames([...names, ""])}>
              + {x.add}
            </button>
          )}
        </div>
        <span className={d.group}>{x.length}</span>
        <div className={d.lengths}>
          {GAME_LENGTHS.map((n) => (
            <button key={n} type="button" className={`${d.choice} ${len === n ? d.on : ""}`} aria-pressed={len === n} onClick={() => setLen(n)}>
              {x.cards(n)}
            </button>
          ))}
        </div>
        {!(!g && modes.some((m) => m.id === "online")) && (
          <button type="button" className={d.go} onClick={start} data-v-leave>
            {x.start}
          </button>
        )}
        {g && <VelvetQuit locale={locale} onClick={() => toMode("same")} />}
      </div>
      <div className={d.setupDial}>
        {endsBar(1)}
        <Dial value={62} target={58} label={x.setupTitle} />
      </div>
    </div>
  );

  if (!online) {
    if (!g) {
      body = titleCard;
    } else if (g.step === "end") {
      body = endView(
        g.deals,
        g.pts,
        g.clues,
        <button type="button" className={d.go} onClick={start}>
          {x.again}
        </button>,
      );
    } else {
      const q = g.deals[g.i];
      const giver = giverOf(g.i, names.length);
      const gName = nameOf(giver);
      const guessers = names.map((_, k) => k).filter((k) => k !== giver).map(nameOf).join(", ");
      let side: React.ReactNode = null;
      let dial: React.ReactNode = null;
      if (g.step === "pass") {
        side = (
          <div className={d.pass}>
            <span className={d.dotBig} style={{ background: SEAT_COLORS[giver] }} />
            <h2 className={d.title}>{x.passTo(gName)}</h2>
            <p className={d.muted}>{x.passBody(gName)}</p>
            <button type="button" className={d.go} onClick={() => setG({ ...g, step: "secret" })}>
              {x.showMe(gName)}
            </button>
          </div>
        );
        dial = <Dial value={null} target={null} label={x.turnNeedle} />;
      } else if (g.step === "secret") {
        side = (
          <div className={d.block}>
            <span className={d.kick}>{x.secret}</span>
            <p className={d.muted}>{x.giverHint}</p>
            <input className={d.clueIn} value={clue} maxLength={CLUE_MAX} placeholder={x.cluePh} aria-label={x.cluePh} onChange={(e) => setClue(e.target.value)} />
            <button
              type="button"
              className={d.go}
              onClick={() => {
                unlock();
                setNeedle(50);
                setG({ ...g, step: "guess", clue: clue.trim() });
                say("think", x.turnNeedle);
              }}
            >
              {x.handOver}
            </button>
          </div>
        );
        dial = <Dial value={null} target={q.target} label={x.secret} />;
      } else if (g.step === "guess") {
        side = (
          <div className={d.block}>
            <div className={d.clueCard}>
              <span>{g.clue ? x.clueOf(gName) : x.listen(gName)}</span>
              {g.clue && <b>“{g.clue}”</b>}
            </div>
            <p className={d.muted}>
              <b>{guessers}</b> · {x.dragHint}
            </p>
            <button
              type="button"
              className={d.go}
              onClick={() => {
                const p = pointsFor(q.target, needle);
                celebrate(p);
                setG({ ...g, step: "reveal", pts: [...g.pts, p], clues: [...g.clues, g.clue], guesses: [...g.guesses, needle] });
              }}
            >
              {x.lockIn}
            </button>
          </div>
        );
        dial = <Dial value={needle} target={null} onChange={setNeedle} label={x.turnNeedle} />;
      } else {
        const p = g.pts[g.i];
        side = (
          <div className={d.block}>
            <h2 className={`${d.title} ${p >= 3 ? d.hotTitle : ""}`}>{x.hits[p === 4 ? 0 : p === 3 ? 1 : p === 2 ? 2 : 3]}</h2>
            <span className={d.gain}>{x.pts(p)}</span>
            {g.clue && <p className={d.muted}>“{g.clue}”</p>}
            <button
              type="button"
              className={d.go}
              onClick={() => {
                if (g.i + 1 >= g.deals.length) return endLocal(g);
                setClue("");
                setG({ ...g, i: g.i + 1, step: "pass", clue: "" });
              }}
            >
              {g.i + 1 >= g.deals.length ? x.seeEnd : x.next}
            </button>
          </div>
        );
        dial = <Dial value={g.guesses[g.i]} target={q.target} label={x.hits[0]} />;
      }
      body = (
        <div className={d.play}>
          <div className={d.side}>
            {head(g.i, g.deals.length, g.pts)}
            {side}
          </div>
          <div className={d.board}>
            {endsBar(q.card)}
            {dial}
            <div className={d.legend} aria-hidden="true">
              {x.legend.map((t, k) => (
                <span key={t}>
                  <i style={{ background: ["#ff4f6d", "#ff9a5c", "#ffd166"][k] }} />
                  {4 - k} {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }
  } else if (ov && view && table.phase === "live") {
    const card = ov.cards[ov.i];
    const me = view.you;
    const isGiver = ov.giver === me;
    const gName = seatName(ov.giver);
    if (ov.done) {
      body = endView(
        ov.cards.map((c2) => ({ card: c2, target: 0 })),
        ov.pts,
        [],
        rematch && (
          <button type="button" className={d.go} onClick={rematch.onClick}>
            {rematch.label}
          </button>
        ),
      );
    } else {
      let side: React.ReactNode;
      let dial: React.ReactNode;
      if (ov.phase === "clue") {
        if (isGiver) {
          side = (
            <div className={d.block}>
              <span className={d.kick}>{x.youGive}</span>
              <p className={d.muted}>{x.giverHint}</p>
              <input className={d.clueIn} value={clue} maxLength={CLUE_MAX} placeholder={x.cluePh} aria-label={x.cluePh} onChange={(e) => setClue(e.target.value)} />
              <button
                type="button"
                className={d.go}
                disabled={!clue.trim() || !round.live}
                onClick={() => {
                  unlock();
                  table.send({ t: "move", m: { clue: clue.trim() } });
                }}
              >
                {clue.trim() ? x.sendClue : x.clueNeeded}
              </button>
            </div>
          );
          dial = <Dial value={null} target={ov.target} label={x.secret} />;
        } else {
          side = (
            <div className={d.block}>
              <span className={d.dotBig} style={{ background: SEAT_COLORS[ov.giver] }} />
              <p className={d.waitBig}>{x.waitClue(gName)}</p>
            </div>
          );
          dial = <Dial value={null} target={null} label={x.turnNeedle} />;
        }
      } else if (ov.phase === "guess") {
        const sent = ov.mine !== null;
        side = (
          <div className={d.block}>
            <div className={d.clueCard}>
              <span>{x.clueOf(gName)}</span>
              <b>“{ov.clue}”</b>
            </div>
            {isGiver || sent ? (
              <p className={d.waitBig}>{x.waitGuess}</p>
            ) : (
              <>
                <p className={d.muted}>{x.dragHint}</p>
                <button
                  type="button"
                  className={d.go}
                  disabled={!round.live}
                  onClick={() => {
                    unlock();
                    vel.sfx.pick();
                    table.send({ t: "move", m: { guess: needle } });
                  }}
                >
                  {x.lockIn}
                </button>
              </>
            )}
          </div>
        );
        dial = isGiver ? (
          <Dial value={null} target={ov.target} label={x.secret} />
        ) : (
          <Dial value={sent ? (ov.mine as number) : needle} target={null} onChange={sent ? undefined : setNeedle} label={x.turnNeedle} />
        );
      } else {
        const p = ov.pts[ov.i] ?? 0;
        side = (
          <div className={d.block}>
            <h2 className={`${d.title} ${p >= 3 ? d.hotTitle : ""}`}>{x.hits[p === 4 ? 0 : p === 3 ? 1 : p === 2 ? 2 : 3]}</h2>
            <span className={d.gain}>{x.pts(p)}</span>
            <p className={d.muted}>“{ov.clue}”</p>
            <ul className={d.who}>
              {ov.guesses.map((v, k) =>
                v === null || k === ov.giver ? null : (
                  <li key={k}>
                    <span className={d.dot} style={{ background: SEAT_COLORS[k] }} />
                    {seatName(k)}
                    <b>{x.pts(pointsFor(ov.target ?? 0, v))}</b>
                  </li>
                ),
              )}
            </ul>
            {ov.ready ? (
              <p className={d.muted}>{x.waitNext}</p>
            ) : (
              <button type="button" className={d.go} onClick={() => table.send({ t: "move", m: { next: true } })}>
                {ov.i + 1 >= ov.len ? x.seeEnd : x.next}
              </button>
            )}
          </div>
        );
        dial = (
          <Dial
            value={null}
            target={ov.target}
            needles={ov.guesses.map((v, k) => (v === null || k === ov.giver ? null : { v, c: SEAT_COLORS[k] })).filter((n): n is { v: number; c: string } => !!n)}
            label={x.hits[0]}
          />
        );
      }
      body = (
        <div className={d.play}>
          <div className={d.side}>
            {head(ov.i, ov.len, ov.pts)}
            {side}
          </div>
          <div className={d.board}>
            {endsBar(card)}
            {dial}
          </div>
        </div>
      );
    }
  }

  return (
    <GameShell
      locale={locale}
      scene="minddial"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={g && !online && g.step !== "end" ? <span className={d.stat}>{x.card(g.i + 1, g.deals.length)}</span> : null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={null}
      help={x.setupBody}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ peek: !online && g ? titleCard : null }}
      overlay={online && !ov?.done ? <OnlineOverlay table={table} locale={locale} game="minddial" intro={x.setupBody} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={SEAT_COLORS} /> : undefined}
    >
      <div className={d.root}>{body}</div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
