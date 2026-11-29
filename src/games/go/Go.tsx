"use client";

/**
 * Go (囲碁 / 바둑; look C 「白磁と青磁」 of the approved canvas "GameLake Japan games: looks and HUDs", 21 Nov 2026): a pale paulownia
 * board on hanji, flat matte stones, celadon cards, bowls with the prisoners, and move numbers on demand. Boards of 9, 13 or 19
 * lines. Modes: against Hops (Easy / Normal / Hard, searched in a worker), two players on one device and online 1v1. Take back
 * (待った), Pass, Resign; two passes in a row end the game and the board is counted (Japanese rules, komi 6.5). On a touch screen
 * the first tap shows where the stone goes and a second tap places it. Own frame (Cozy kit).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { peekPlayLink } from "../shared/playLink";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { finishVs } from "../shared/vs";
import { BLACK, KOMI, PASS, WHITE, bestMove, colOf, isLegal, newGame, play, resign, rowOf, stars, why, type Level, type Side, type Size, type State } from "./engine";
import { goStrings } from "./strings";
import s from "./go.module.css";

type Mode = Level | "2p" | "online";
type Phase = "menu" | "play";
const PICK = "gl-go-pick";
const SIZE = "gl-go-size";
const NUMS = "gl-go-nums";
/** Board drawing: 10 units between lines and M units of margin round them. */
const U = 10;
const M = 7;
const LETTERS = "ABCDEFGHJKLMNOPQRST";
const LINE = "#7a6142";
const ACCENT = "#3f8f73";

function store<T>(k: string, v?: T): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const mmss = (ms: number) => {
  const sec = Math.floor(ms / 1000);
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
};
const pointName = (n: number, i: number) => `${LETTERS[i % n]}${n - Math.floor(i / n)}`;
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

/** One stone as a picture (bowls, start card, end stamp). */
function StoneArt({ side, size }: { side: Side; size: number }) {
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} aria-hidden="true">
      <circle cx="5.5" cy="5.7" r="4.4" fill="#000" opacity=".22" />
      <circle cx="5" cy="5" r="4.4" fill={side === BLACK ? "url(#go-b)" : "url(#go-w)"} stroke={side === BLACK ? "#111" : "#c9c8c1"} strokeWidth=".2" />
    </svg>
  );
}
/** The stone gradients, once per page. */
function StoneDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="go-b" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#3a3d3f" />
          <stop offset="1" stopColor="#1c1f20" />
        </radialGradient>
        <radialGradient id="go-w" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fdfdfb" />
          <stop offset="1" stopColor="#ecebe6" />
        </radialGradient>
        <linearGradient id="go-bd" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2dfb6" />
          <stop offset="1" stopColor="#e6cb95" />
        </linearGradient>
      </defs>
    </svg>
  );
}
/** A celadon bowl holding up to seven of the prisoners. */
function Bowl({ side, caps }: { side: Side; caps: number }) {
  return (
    <svg viewBox="0 0 100 80" width="88" height="70" aria-hidden="true">
      <ellipse cx="50" cy="48" rx="46" ry="30" fill="#7fa794" />
      <ellipse cx="50" cy="40" rx="46" ry="26" fill="#a9c7b8" />
      <ellipse cx="50" cy="38" rx="36" ry="17" fill="#7fa794" opacity=".55" />
      {Array.from({ length: Math.min(caps, 7) }, (_, i) => (
        <ellipse
          key={i}
          cx={30 + i * 7}
          cy={38 + (i % 2) * 4}
          rx="7"
          ry="5"
          fill={side === BLACK ? "#1c1f20" : "#fdfdfb"}
          stroke="#0004"
          strokeWidth=".6"
        />
      ))}
    </svg>
  );
}

export function Go({ locale }: { locale: Locale }) {
  const t = goStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [size, setSize] = useState<Size>(9);
  const [g, setG] = useState<State>(() => newGame(9));
  const [pending, setPending] = useState(-1);
  const [hover, setHover] = useState(-1);
  const [hint, setHint] = useState(-2);
  const [nums, setNums] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [now, setNow] = useState(0);
  const [sure, setSure] = useState(false);
  const [coarse, setCoarse] = useState(false);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const ctl = useCozy();
  const { slots, setTools, setChat } = useSlotEls();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const recorded = useRef(false);
  const taught = useRef(false);
  const startAt = useRef(0);
  const past = useRef<State[]>([]);
  const spent = useRef<[number, number]>([0, 0]);
  const turnAt = useRef(0);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sureTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const box = useBoxSize(body, phase === "play");
  const online = mode === "online";
  const level: Level = mode === "easy" || mode === "hard" ? mode : "medium";

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const tick = (prev: State, next: State) => {
    const at = Date.now();
    if (next.ply === prev.ply + 1) spent.current[prev.turn] += at - turnAt.current;
    turnAt.current = at;
  };

  // ---- online --------------------------------------------------------------------------------
  const table = useTable({
    game: "go",
    locale,
    onNoOpponent: () => {
      setPhase("play");
      begin("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "go",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as { g: State; black: number } | undefined) : undefined;
  const mySide: Side = online ? (tv && view && view.you === tv.black ? BLACK : WHITE) : mode === "2p" ? g.turn : BLACK;
  const nameOf = (side: Side) => {
    if (online) return side === mySide ? t.you : round.nameOf(side === BLACK ? (tv?.black ?? 0) : 1 - (tv?.black ?? 0)) || t.side[side];
    if (mode === "2p") return t.side[side];
    return side === BLACK ? t.you : t.hops;
  };
  const isHops = (side: Side) => !online && mode !== "2p" && side === WHITE;

  const sound = (prev: State, next: State) => {
    const l = next.hist[next.hist.length - 1];
    if (l === PASS) return sfx.flag();
    const took = next.cap[prev.turn] - prev.cap[prev.turn];
    if (took > 0) {
      sfx.pop(Math.min(8, 3 + took));
      haptic(12);
    } else sfx.tap();
  };

  useEffect(() => {
    if (!online || !tv) return;
    setG((prev) => {
      if (prev === tv.g) return prev;
      if (tv.g.ply === 0) {
        spent.current = [0, 0];
        turnAt.current = Date.now();
      } else if (tv.g.ply === prev.ply + 1 && tv.g.n === prev.n) {
        tick(prev, tv.g);
        sound(prev, tv.g);
        if (tv.g.hist[tv.g.hist.length - 1] === PASS && !tv.g.over) say("think", `${t.passed(nameOf(prev.turn))}${tv.g.turn === mySide ? ` ${t.passEnds}` : ""}`);
      }
      return tv.g;
    });
    setPending(-1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv?.g, view?.round]);

  useEffect(() => {
    setProfile(loadProfile());
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "2p"].includes(saved)) setPick(saved);
    const sz = store<number>(SIZE);
    if (sz === 9 || sz === 13 || sz === 19) setSize(sz);
    setNums(!!store(NUMS));
    setCoarse(typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches);
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    }
    return () => worker.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) start("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const ask = (st: State, lv: Level): Promise<number> => {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w) return new Promise((res) => setTimeout(() => res(id === reqId.current ? bestMove(st, lv) : -2), 30));
    return new Promise((res) => {
      const onMsg = (e: MessageEvent<{ id: number; move: number }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.move);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, s: st, level: lv });
    });
  };

  // ---- the end -------------------------------------------------------------------------------
  const finish = useCallback(
    (st: State) => {
      if (recorded.current || online || !st.over) return;
      recorded.current = true;
      const w = st.over.winner;
      const youWon = mode === "2p" || w === BLACK;
      const r = finishVs("go", mode === "2p" ? "2p" : level, youWon ? "won" : "lost", profile, taught.current);
      setProfile(r.profile);
      if (youWon) {
        particles.current?.fireworks();
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      } else sfx.unflag();
      const title = mode === "2p" ? t.winner(t.side[w]) : w === BLACK ? t.won : t.lost;
      const sc = st.over.score;
      const bodyText =
        st.over.why === "resign" ? t.resigned(nameOf((1 - w) as Side)) : st.over.why === "time" ? t.timeout(nameOf((1 - w) as Side)) : sc ? `${t.byScore(fmt(sc[0]), fmt(sc[1]))} ${t.territory}` : "";
      say(youWon ? "win" : "lost", title);
      const sec = Math.round((Date.now() - startAt.current) / 1000);
      const who: Side = mode === "2p" ? w : BLACK;
      setTimeout(
        () =>
          setEnd({
            result: youWon ? "won" : "lost",
            title,
            body: bodyText,
            cells: [
              { label: t.moves, value: String(st.ply) },
              sc ? { label: t.margin, value: fmt(Math.abs(sc[0] - sc[1])) } : { label: t.prisoners, value: String(st.cap[who]) },
              { label: t.time, value: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` },
            ],
            xp: r.xp,
            hats: r.hats,
            leveled: r.leveled,
            primary: { label: t.next, onClick: () => begin(mode) },
          }),
        st.over.why === "score" ? 1400 : 700,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [online, mode, level, profile, t, say],
  );

  const commit = useCallback(
    (prev: State, at: number) => {
      const next = play(prev, at);
      if (!next) return false;
      past.current.push(prev);
      tick(prev, next);
      sound(prev, next);
      setG(next);
      setPending(-1);
      setHint(-2);
      setLesson(null);
      if (next.over) {
        say("think", t.counting);
        finish(next);
      } else if (at === PASS) {
        say(isHops(prev.turn) ? "happy" : "think", isHops(prev.turn) ? `${t.hop.passes} ${t.passEnds}` : t.passed(nameOf(prev.turn)));
      } else if (next.cap[prev.turn] > prev.cap[prev.turn] && isHops(next.turn)) say("lost", t.hop.ouch);
      else if (mode === "2p") say("idle", t.turnOf(t.side[next.turn]));
      return true;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [finish, t, say, mode],
  );

  // Hops moves
  useEffect(() => {
    if (online || phase !== "play" || end || g.over || !isHops(g.turn)) return;
    let live = true;
    setThinking(true);
    say("think", t.hop.thinking);
    const t0 = Date.now();
    void ask(g, level).then((m) => {
      if (!live || m === -2) return;
      setTimeout(
        () => {
          if (!live) return;
          setThinking(false);
          const at = m >= 0 && isLegal(g, m) ? m : PASS;
          if (commit(g, at) && at >= 0 && !play(g, at)?.over) say("idle", t.hop.nice[g.ply % t.hop.nice.length]);
        },
        Math.max(0, 450 - (Date.now() - t0)),
      );
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, end, g, level]);

  // the clocks
  useEffect(() => {
    if (phase !== "play" || end || g.over) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase, end, g.over]);

  const begin = useCallback(
    (m: Mode, n: Size = size) => {
      setMode(m);
      setEnd(null);
      setPending(-1);
      setHint(-2);
      setLesson(null);
      setThinking(false);
      setSure(false);
      reqId.current++;
      recorded.current = false;
      taught.current = false;
      past.current = [];
      spent.current = [0, 0];
      startAt.current = Date.now();
      turnAt.current = Date.now();
      setNow(Date.now());
      if (m === "online") return;
      setG(newGame(n));
      say("idle", m === "2p" ? t.turnOf(t.side[BLACK]) : t.hop.start);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, say, size],
  );
  const start = (m: Mode) => {
    unlock();
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setPhase("play");
    begin(m);
  };
  const choose = (m: Mode) => {
    setPick(m);
    store(PICK, m);
    sfx.tap();
  };
  const toMenu = () => {
    if (online) table.leave();
    reqId.current++;
    setPhase("menu");
  };

  // ---- playing -------------------------------------------------------------------------------
  const live = phase === "play" && !end && !g.over && (!online || (view?.status === "playing" && table.phase === "live"));
  const canAct = live && !thinking && !isHops(g.turn) && (!online || g.turn === mySide);
  const place = (at: number) => {
    if (!canAct) return;
    unlock();
    if (at !== PASS && !isLegal(g, at)) {
      sfx.unflag();
      setPending(-1);
      return;
    }
    if (online) {
      table.send({ t: "move", m: { at } });
      setPending(-1);
    } else commit(g, at);
  };
  const tapPoint = (i: number) => {
    if (!canAct || g.b[i]) return;
    if (coarse && pending !== i) {
      if (!isLegal(g, i)) return sfx.unflag();
      setPending(i);
      sfx.tap();
      return;
    }
    place(i);
  };
  const teach = async () => {
    if (!canAct || online) return;
    unlock();
    setThinking(true);
    const m = await ask(g, "medium");
    setThinking(false);
    if (m === -2) return;
    taught.current = true;
    const w = why(g, m);
    const line = t.why[w.k](w.n);
    setHint(m);
    if (m >= 0) setPending(m);
    setLesson(line);
    say("think", line);
    sfx.flag();
  };
  const canUndo = !online && phase === "play" && !end && !g.over && !thinking && past.current.length > 0 && !(mode !== "2p" && past.current.length < 2 && g.turn === WHITE);
  const undo = () => {
    if (!canUndo) return;
    reqId.current++;
    setThinking(false);
    let back = past.current.pop() as State;
    while (mode !== "2p" && back.turn !== BLACK && past.current.length) back = past.current.pop() as State;
    taught.current = true;
    turnAt.current = Date.now();
    setG(back);
    setPending(-1);
    setHint(-2);
    setLesson(null);
    say("idle", t.yourTurn);
    sfx.tap();
  };
  const doResign = () => {
    if (!live) return;
    if (!sure) {
      setSure(true);
      if (sureTimer.current) clearTimeout(sureTimer.current);
      sureTimer.current = setTimeout(() => setSure(false), 3000);
      return;
    }
    setSure(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    const n = resign(g, mode === "2p" ? g.turn : BLACK);
    reqId.current++;
    setThinking(false);
    setG(n);
    finish(n);
  };
  const toggleNums = () => {
    setNums((v) => {
      store(NUMS, !v ? 1 : 0);
      return !v;
    });
    sfx.tap();
  };
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPending(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  // ---- drawing -------------------------------------------------------------------------------
  const n = g.n;
  const BW = (n - 1) * U + 2 * M;
  const px = (i: number) => M + colOf(g, i) * U;
  const py = (i: number) => M + rowOf(g, i) * U;
  // wide frames: player cards and bowls on the left, the game panel on the right, as in the mockup; narrow ones stack
  const wideBoard = Math.min(box.h - 12, box.w - 2 * 200 - 2 * 18, 720);
  const wide = !online && box.w >= 700 && wideBoard >= 300;
  const sideW = Math.max(200, Math.min(270, (box.w - wideBoard) / 2 - 18));
  const stripH = 54;
  // online: the players' plates (52 px each) sit on the board's edges
  const narrowBoard = Math.max(220, Math.min(box.w - 4, online ? box.h - 2 * 52 - 8 : box.h - stripH * 2 - 24 - 56));
  const boardW = wide ? wideBoard : narrowBoard;
  // when each stone on the board was played (for move numbers and stable keys)
  const placed = useMemo(() => {
    const a = new Array<number>(g.n * g.n).fill(-1);
    g.hist.forEach((m, k) => m >= 0 && (a[m] = k));
    return a;
  }, [g.hist, g.n]);
  const lastAt = g.hist.length ? g.hist[g.hist.length - 1] : -2;
  const dead = useMemo(() => new Set(g.over?.dead ?? []), [g.over]);
  const clock = (side: Side) => spent.current[side] + (live && g.turn === side ? Math.max(0, now - turnAt.current) : 0);
  const ghost = canAct ? (pending >= 0 ? pending : !coarse && hover >= 0 && !g.b[hover] ? hover : -1) : -1;
  const rr = U * 0.47;

  const card = (side: Side, strip: boolean) => (
    <div className={strip ? s.strip : s.card} data-turn={(g.turn === side && !g.over) || undefined}>
      {strip && <StoneArt side={side} size={22} />}
      <div className={s.who}>
        <b>{nameOf(side)}</b>
        <small>
          {strip ? `${t.prisoners} ${g.cap[side]}` : `${t.side[side]} ${side === BLACK ? "●" : "○"}${side === WHITE ? ` · ${t.komi} ${KOMI}` : ""}`}
          {g.turn === side && !g.over && !strip ? ` · ${side === mySide || mode === "2p" ? t.yourTurn : t.turnOf(nameOf(side))}` : ""}
        </small>
        {!strip && (
          <small className={s.caps}>
            {t.prisoners} {g.cap[side]}
          </small>
        )}
      </div>
      {!(strip && online) && <span className={s.clock}>{mmss(clock(side))}</span>}
      {strip && online && side === mySide && (
        <>
          <button type="button" className={`${s.soft} ${s.mini}`} onClick={() => place(PASS)} disabled={!canAct}>
            {t.pass}
          </button>
          <button type="button" className={`${s.resign} ${s.mini}`} onClick={doResign} disabled={!live}>
            {sure ? `${t.resign}?` : t.resign}
          </button>
        </>
      )}
    </div>
  );
  const resignBtn = (
    <button type="button" className={s.resign} onClick={doResign} disabled={!live}>
      {sure ? `${t.resign}?` : t.resign}
    </button>
  );
  const passBtn = (
    <button type="button" className={s.dark} onClick={() => place(PASS)} disabled={!canAct}>
      {t.pass}
    </button>
  );
  const undoBtn = !online && (
    <button type="button" className={s.soft} onClick={undo} disabled={!canUndo}>
      {t.undo}
    </button>
  );
  const top: Side = online && mySide === WHITE ? BLACK : WHITE;
  const bottom: Side = (1 - top) as Side;

  const boardSvg = (
    <div className={s.frame} style={{ width: boardW }}>
      <svg
        className={s.board}
        viewBox={`0 0 ${BW} ${BW}`}
        style={{ width: boardW, height: boardW }}
        role="grid"
        aria-label={t.title}
        onMouseLeave={() => setHover(-1)}
      >
        <rect width={BW} height={BW} fill="url(#go-bd)" />
        {Array.from({ length: Math.ceil(BW / 1.6) }, (_, i) => (
          <path
            key={`w${i}`}
            d={`M0 ${i * 1.6} Q ${BW / 2} ${i * 1.6 - 0.5 + (i % 7) * 0.12} ${BW} ${i * 1.6 + 0.3}`}
            stroke="#d8bd86"
            strokeWidth=".1"
            fill="none"
            opacity=".35"
          />
        ))}
        <g stroke={LINE} strokeWidth={n === 19 ? 0.12 : 0.15}>
          {Array.from({ length: n }, (_, k) => (
            <g key={k}>
              <line x1={M} y1={M + k * U} x2={M + (n - 1) * U} y2={M + k * U} />
              <line x1={M + k * U} y1={M} x2={M + k * U} y2={M + (n - 1) * U} />
            </g>
          ))}
        </g>
        {stars(n).map((i) => (
          <circle key={`h${i}`} cx={px(i)} cy={py(i)} r={U * 0.11} fill={LINE} />
        ))}
        {/* territory at the end: small squares in each side's colour */}
        {g.over?.terr?.map((pts, side) =>
          pts.map((i) => (
            <rect
              key={`t${side}${i}`}
              x={px(i) - U * 0.13}
              y={py(i) - U * 0.13}
              width={U * 0.26}
              height={U * 0.26}
              rx=".3"
              fill={side === BLACK ? "#1c1f20" : "#fdfdfb"}
              stroke={side === BLACK ? "none" : "#9a998f"}
              strokeWidth=".12"
            />
          )),
        )}
        {g.b.map((v, i) =>
          v ? (
            <g key={`s${i}-${placed[i]}`} className={s.stone} opacity={dead.has(i) ? 0.38 : 1}>
              <circle cx={px(i) + rr * 0.12} cy={py(i) + rr * 0.16} r={rr} fill="#000" opacity=".26" />
              <circle cx={px(i)} cy={py(i)} r={rr} fill={v === 1 ? "url(#go-b)" : "url(#go-w)"} stroke={v === 1 ? "#111" : "#c9c8c1"} strokeWidth=".1" />
              {nums && placed[i] >= 0 && (
                <text
                  x={px(i)}
                  y={py(i) + rr * 0.36}
                  textAnchor="middle"
                  className={s.num}
                  style={{ fontSize: placed[i] >= 99 ? rr * 0.72 : rr * 0.95 }}
                  fill={v === 1 ? "#fff" : "#222"}
                >
                  {placed[i] + 1}
                </text>
              )}
            </g>
          ) : null,
        )}
        {lastAt >= 0 && g.b[lastAt] !== 0 && !nums && (
          <circle cx={px(lastAt)} cy={py(lastAt)} r={rr * 0.42} fill="none" stroke={ACCENT} strokeWidth={Math.max(0.8, U * 0.08)} />
        )}
        {ghost >= 0 && <circle cx={px(ghost)} cy={py(ghost)} r={rr} fill={g.turn === BLACK ? "#1c1f20" : "#fdfdfb"} opacity={pending === ghost ? 0.6 : 0.35} />}
        {hint >= 0 && (
          <circle cx={px(hint)} cy={py(hint)} r={rr * 1.05} fill="none" stroke={ACCENT} strokeWidth={U * 0.09} strokeDasharray="1.6 1.1" />
        )}
        {/* tap areas over every point */}
        {g.b.map((v, i) => (
          <rect
            key={`a${i}`}
            x={px(i) - U / 2}
            y={py(i) - U / 2}
            width={U}
            height={U}
            fill="transparent"
            onClick={() => tapPoint(i)}
            onMouseEnter={() => setHover(i)}
            className={canAct && !v ? s.hit : undefined}
            role="gridcell"
            aria-label={`${pointName(n, i)}${v ? ` ${t.side[(v - 1) as Side]}` : ""}`}
          />
        ))}
      </svg>
    </div>
  );

  const modeLabel = online ? `${o.online} · ${t.size(n)}` : mode === "2p" ? `${t.two} · ${t.size(n)}` : `vs Hops · ${t[mode]} · ${t.size(n)}`;
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        stamp: (
          <span className={s.stamp}>
            <StoneArt side={BLACK} size={34} />
            <StoneArt side={WHITE} size={34} />
          </span>
        ),
      }),
    [modeLabel],
  );
  const lastText = lastAt === -2 ? t.none : lastAt === PASS ? t.pass : pointName(n, lastAt);

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${pick === "2p" ? t.two : t[pick === "easy" || pick === "hard" ? pick : "medium"]} · ${t.size(size)}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          <StoneArt side={BLACK} size={58} />
          <StoneArt side={WHITE} size={58} />
        </div>
      }
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={pick === "2p" ? undefined : pick}
      onDiff={(id) => choose(id as Mode)}
      extra={
        <div className={s.sizes}>
          <span className={cz.label}>{t.board}</span>
          <div className={cz.diffs} role="radiogroup" aria-label={t.board}>
            {([9, 13, 19] as Size[]).map((z, i) => (
              <button
                key={z}
                type="button"
                role="radio"
                aria-checked={size === z}
                className={cz.diff}
                data-on={size === z || undefined}
                onClick={() => {
                  setSize(z);
                  store(SIZE, z);
                  sfx.tap();
                }}
              >
                <b>{t.size(z)}</b>
                <small>{t.sizeSub[i]}</small>
              </button>
            ))}
          </div>
        </div>
      }
      cards={[
        {
          id: "2p",
          icon: <Icon d={ICONS.users} />,
          title: t.two,
          sub: t.twoSub,
          onClick: () => (choose("2p"), start("2p")),
        },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [
              {
                id: "online",
                icon: <Icon d={ICONS.play} />,
                title: o.online,
                sub: t.onlineSub,
                badge: "1:1",
                onClick: () => start("online"),
              },
            ]
          : []),
      ]}
      onPlay={() => start(pick === "2p" ? "medium" : pick)}
    />
  );

  // online: each seat's stone and prisoners on its plate
  const sideOfSeat = (seat: number): Side => (tv && seat === tv.black ? BLACK : WHITE);
  const plateStone = (seat: number) => <StoneArt side={sideOfSeat(seat)} size={20} />;
  const plateCaps = (seat: number) => `${t.prisoners} ${g.cap[sideOfSeat(seat)]}`;

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="go"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" && !online && mode !== "2p" ? { onClick: () => void teach(), disabled: !canAct } : null}
      overlay={
        online && phase === "play" && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="go" look={cz.online} /> : undefined
      }
    >
      <StoneDefs />
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          slot={online && phase === "play" ? setTools : undefined}
          stats={phase === "play" && wide ? <CozyStat label={t.moves} value={g.ply} /> : undefined}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div className={cz.body}>
              <div className={cz.olRow}>
              <div ref={body} className={s.field}>
              {box.w > 0 &&
                (wide ? (
                  <div className={s.wide}>
                    <div className={s.side} style={{ height: boardW, width: sideW }}>
                      <div className={s.sideTop}>
                        {card(top, false)}
                        <div className={s.bowl}>
                          <Bowl side={bottom} caps={g.cap[top]} />
                        </div>
                      </div>
                      <div className={s.sideBottom}>
                        <div className={s.bowl}>
                          <Bowl side={top} caps={g.cap[bottom]} />
                        </div>
                        {card(bottom, false)}
                      </div>
                    </div>
                    {boardSvg}
                    <aside className={s.panel} style={{ height: boardW, width: sideW }} aria-label={t.game}>
                      <b>{t.game}</b>
                      <dl className={s.facts}>
                        <dt>{t.moves}</dt>
                        <dd>{g.ply}</dd>
                        <dt>{t.komi}</dt>
                        <dd>{KOMI}</dd>
                        <dt>{t.board}</dt>
                        <dd>{t.size(n)}</dd>
                        <dt>{t.last}</dt>
                        <dd>{lastText}</dd>
                      </dl>
                      <small className={s.caps}>{t.rules}</small>
                      <button type="button" className={s.toggle} aria-pressed={nums} onClick={toggleNums}>
                        {t.numbers}
                        <i />
                      </button>
                      <div className={s.grow} />
                      <div className={s.ink}>{lesson ?? (thinking ? `${t.hops}: ${t.hop.thinking}` : `${t.hops}: ${quip}`)}</div>
                      <div className={s.btns}>
                        {undoBtn}
                        {passBtn}
                      </div>
                      <div className={s.btns}>{resignBtn}</div>
                    </aside>
                  </div>
                ) : (
                  online ? (
                    <PlateStack
                      top={<SeatPlates className={cz.plates} table={table} locale={locale} colors={["#1c1f20", "#fdfdfb"]} who="them" piece={plateStone} stat={plateCaps} />}
                      bottom={
                        <SeatPlates className={cz.plates} table={table} locale={locale} colors={["#1c1f20", "#fdfdfb"]} who="me" piece={plateStone} stat={plateCaps}>
                          <button type="button" className={`${s.soft} ${s.mini}`} onClick={() => place(PASS)} disabled={!canAct}>
                            {t.pass}
                          </button>
                          <button type="button" className={`${s.resign} ${s.mini}`} onClick={doResign} disabled={!live}>
                            {sure ? `${t.resign}?` : t.resign}
                          </button>
                        </SeatPlates>
                      }
                    >
                      {boardSvg}
                    </PlateStack>
                  ) : (
                  <div className={s.narrow} style={{ width: boardW }}>
                    {card(top, true)}
                    {boardSvg}
                    {card(bottom, true)}
                    {!online && (
                      <div className={s.btns}>
                        {undoBtn}
                        {passBtn}
                        {resignBtn}
                      </div>
                    )}
                  </div>
                  )
                ))}
              </div>
              {online && <aside ref={setChat} className={cz.olChat} />}
              </div>
            </div>
            {online && (
              <div className={cz.dock}>
                <OnlineBar table={table} locale={locale} colors={["#1c1f20", "#fdfdfb"]} plates />
              </div>
            )}
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
