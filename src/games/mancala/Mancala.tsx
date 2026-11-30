"use client";

/**
 * Mancala "Village Rain on the mat" (Shoaib approved the canvas "Mancala: start, game, online and chat", 30 Nov 2026). The
 * carved board lies on a woven mat on the plum desk; each player's carved plaque sits beside their own store (theirs top left,
 * yours bottom right), so the store IS the score. Before you sow, the path lights up pit by pit with numbers and the landing
 * pit says what happens ("Free turn", "Takes 4"): pointing at a pit with a mouse, or the first tap on a touch screen (the second
 * tap sows). Phones stand the board upright: their store on top, yours at the bottom, your pits down the right side.
 *
 * Play finds an opponent (a quick table; a filler takes the seat if nobody comes). Without a table server (embeds, offline) the
 * opponent plays on this device. A friend code is ready on the start screen. Friends here = two people on one device, with
 * Hops' hint and Undo; the Daily puzzle = a "win from here" endgame against perfect play. No vs-Hops levels, no Hops in a match
 * (the hard rule of 29 Nov 2026); the end shows on the board itself (no card), no confetti, no loud sound at a loss.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { isDailyDone, takeDailyLink, todayKey } from "../shared/dailies";
import { COZY } from "../shared/cozy/Cozy";
import { chatOpen } from "../shared/roomSlots";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { addFontCss } from "../shared/fontLink";
import { newRival, findMs, type Rival } from "../streetfootball/rivals";
import {
  botMove,
  dailyPuzzle,
  isStore,
  legalMoves,
  ownerOf,
  perfectMove,
  pitNo,
  sideCount,
  sow,
  start,
  storeOf,
  teach,
  winner,
  type Board,
  type Capture,
  type Lesson,
  type Puzzle,
  type Side,
  type Step,
  type Sweep,
} from "./engine";
import { mcStrings } from "./strings";
import { mcUi } from "./ui";
import { mcSfx } from "./audio";
import { MancalaBoard, type Preview } from "./art";
import { MancalaStart } from "./MancalaStart";
import s from "./mancala.module.css";

const ID = "mancala";
type Mode = "local" | "2p" | "daily" | "online";
/** What the table sends (tables/src/plugins/mancala.ts). */
type OnlineGame = {
  board: Board;
  n: number;
  last: { side: Side; pit: number; from: Board; extra: boolean; capture: Capture | null; sweep: Sweep[] } | null;
  st: [number, number][] | null;
  resigned: number | null;
};
/** One picture of the board while stones move (real board order). */
type Frame = { board: Board; hand: { at: number; n: number } | null; drop: { at: number; key: number } | null; hot: number[] };
type Over = { result: "won" | "lost" | "draw"; mine: number; theirs: number; big: number; free: number; winSide: Side | null; resigned?: string };
type Snap = { board: Board; turn: Side; stats: [number, number][] };
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
/** Display order puts the seat at the bottom (or right) on side 0: turning the board round is a shift by 7. */
const turnRound = (i: number, me: Side) => (i + 7 * me) % 14;

function Letter({ ch, tone }: { ch: string; tone: "them" | "me" | "wait" }) {
  return (
    <span className={s.letter} data-tone={tone} aria-hidden="true">
      {ch.slice(0, 1).toUpperCase()}
    </span>
  );
}
/** A carved name plaque. */
function Plaque({
  name,
  sub,
  subShort,
  face,
  flag,
  active,
  store,
  stamp,
  dots,
  className,
}: {
  name: string;
  sub: string;
  subShort?: string;
  face: ReactNode;
  flag?: string;
  active?: boolean;
  store?: number;
  stamp?: string;
  dots?: boolean;
  className?: string;
}) {
  return (
    <div className={`${s.plaque} ${className ?? ""}`} data-active={active || undefined}>
      <span className={s.face}>{face}</span>
      <span className={s.who}>
        <span className={s.name}>
          <b>{name}</b>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {flag && <img className={s.flag} src={`/flags/${flag.toLowerCase()}.svg`} alt={flag} width={18} height={13} loading="lazy" />}
        </span>
        <small>
          <span data-long="">{sub}</span>
          <span data-short="">{subShort ?? sub}</span>
        </small>
      </span>
      {dots && (
        <span className={s.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      {stamp && <span className={s.stamp}>{stamp}</span>}
      {store !== undefined && !stamp && (
        <span className={s.storeN} aria-hidden="true">
          {store}
        </span>
      )}
    </div>
  );
}

export function Mancala({ locale }: { locale: Locale }) {
  const t = mcStrings[locale];
  const u = mcUi[locale];
  const o = onlineStrings[locale];
  const cz = COZY[locale];
  const title = gameName(ID, locale);
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("local");
  const modeRef = useRef<Mode>("local");
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const [board, setBoard] = useState<Board>(start);
  const [turn, setTurn] = useState<Side>(0);
  const [busy, setBusy] = useState(false);
  const [frame, setFrame] = useState<Frame | null>(null);
  const [lastPit, setLastPit] = useState<number | null>(null);
  const [over, setOver] = useState<Over | null>(null);
  const [rival, setRival] = useState<Rival | null>(null);
  const [finding, setFinding] = useState<{ local: boolean } | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [pend, setPend] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [openStart, setOpenStart] = useState(0);
  const [dailyDone, setDailyDone] = useState(false);
  const [touch, setTouch] = useState(false);
  const [history, setHistory] = useState<Snap[]>([]);
  const stats = useRef<[number, number][]>([
    [0, 0],
    [0, 0],
  ]);
  const coached = useRef(false);
  const gen = useRef(0);
  const dropKey = useRef(0);
  const reduced = useRef(false);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const puzzleCache = useRef<{ day: string; p: Puzzle } | null>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    const g = gen.current;
    timers.current.push(
      window.setTimeout(() => {
        if (gen.current === g) fn();
      }, ms),
    );
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /** The bot, the coach and the puzzle maker run off the main thread when they can. */
  const ask = <R,>(msg: Record<string, unknown>, fallback: () => R): Promise<R> => {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w) return new Promise((res) => setTimeout(() => res(fallback()), 30));
    return new Promise((res) => {
      const onMsg = (e: MessageEvent<{ id: number; result: R }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.result);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, ...msg });
    });
  };

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<string | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) {
        mcSfx.ping();
        setBubble(o.emotes[id] ?? "");
      }
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: ID,
    active: online,
    profile,
    setProfile,
    // the end shows on the board (the approved canvas: no separate card)
    setEnd: (e) => {
      if (e) setOnlineEnd(e.result ?? "draw");
    },
    say,
    sounds: { won: mcSfx.won, lost: mcSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const g = online && view?.g ? (view.g as OnlineGame) : null;
  const me: Side = online && view?.you === 1 ? 1 : 0;
  const themSeat = view?.seats[1 - me] ?? null;

  const lastChat = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!lastChat || lastChat.seat === table.view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble(lastChat.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 3800);
    return () => clearTimeout(id);
  }, [bubble]);

  useEffect(() => {
    addFontCss("/fonts/boardroom.css");
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, ID));
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTouch(window.matchMedia("(hover: none)").matches);
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) beginDaily();
    return () => {
      clearTimers();
      worker.current?.terminate();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- starting things ---------------- */
  function freshBoard(b: Board = start(), first: Side = 0) {
    gen.current++;
    clearTimers();
    stats.current = [
      [0, 0],
      [0, 0],
    ];
    coached.current = false;
    setBoard(b);
    setTurn(first);
    setBusy(false);
    setFrame(null);
    setLastPit(null);
    setOver(null);
    setEnd(null);
    setLesson(null);
    setHover(null);
    setPend(null);
    setArmed(false);
    setHistory([]);
    say("idle", "");
  }
  function startMatch() {
    unlock();
    if (table.phase !== "idle") table.leave();
    freshBoard();
    if (!embedded && table.available !== false) {
      setMode("online");
      setFinding({ local: false });
      table.setProblem(null);
      void table.quickMatch(false, 2);
    } else {
      setMode("local");
      setRival(null);
      setFinding({ local: true });
      const r = newRival(locale, rival?.name);
      later(() => {
        setRival(r);
        setFinding(null);
        mcSfx.knock();
        // whoever goes first changes from match to match
        const first: Side = Math.random() < 0.5 ? 0 : 1;
        setTurn(first);
        if (first === 1) {
          setBusy(true);
          later(() => theirMove(start()), 900);
        }
      }, findMs());
    }
  }
  function beginTwo() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(null);
    setMode("2p");
    freshBoard();
  }
  function beginDaily() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(null);
    setMode("daily");
    freshBoard(start().map(() => 0));
    setBusy(true);
    const gg = gen.current;
    const day = todayKey();
    const cached = puzzleCache.current?.day === day ? puzzleCache.current.p : null;
    const made = cached ? Promise.resolve(cached) : ask<Puzzle>({ kind: "daily", day }, () => dailyPuzzle(day));
    void made.then((p) => {
      if (gen.current !== gg) return;
      puzzleCache.current = { day, p };
      setBoard(p.board);
      setBusy(false);
    });
  }
  // the quick table started: the looking turns into the opponent's name
  useEffect(() => {
    if (finding && !finding.local && view?.status === "playing") {
      setFinding(null);
      mcSfx.knock();
    }
  }, [finding, view?.status]);
  // the table is gone (Leave, or it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding) {
      wasAtTable.current = false;
      setOver(null);
      setMode("local");
      setOpenStart((n) => n + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);

  /* ---------------- sowing on screen ---------------- */
  const animate = (from: Board, side: Side, pit: number, st: Step, done: () => void) => {
    const n = from[pit];
    const fast = reduced.current;
    const step = fast ? 45 : n <= 5 ? 240 : n <= 10 ? 180 : 130;
    const b = from.slice();
    b[pit] = 0;
    setLastPit(pit);
    setLesson(null);
    setHover(null);
    setPend(null);
    setFrame({ board: b.slice(), hand: { at: pit, n }, drop: null, hot: [] });
    mcSfx.lift();
    haptic(8);
    st.path.forEach((at, k) => {
      later(() => {
        b[at]++;
        dropKey.current++;
        setFrame({ board: b.slice(), hand: k < n - 1 ? { at, n: n - k - 1 } : null, drop: { at, key: dropKey.current }, hot: [] });
        if (isStore(at)) mcSfx.store();
        else mcSfx.drop(k);
      }, step * (k + 1));
    });
    let tEnd = step * (st.path.length + 1);
    if (st.extra) later(() => mcSfx.free(), tEnd - step / 2);
    if (st.capture) {
      const cap = st.capture;
      later(() => setFrame({ board: b.slice(), hand: null, drop: null, hot: [cap.pit, cap.opp] }), tEnd);
      tEnd += fast ? 120 : 520;
      later(() => {
        b[storeOf(side)] += b[cap.pit] + b[cap.opp];
        b[cap.pit] = 0;
        b[cap.opp] = 0;
        setFrame({ board: b.slice(), hand: null, drop: { at: storeOf(side), key: ++dropKey.current }, hot: [storeOf(side)] });
        mcSfx.take(cap.n);
        haptic(25);
      }, tEnd);
      tEnd += fast ? 120 : 420;
    }
    if (st.sweep.length) {
      later(() => setFrame({ board: b.slice(), hand: null, drop: null, hot: st.sweep.flatMap((w) => w.pits) }), tEnd);
      tEnd += fast ? 120 : 600;
      later(() => {
        for (const w of st.sweep) {
          for (const p of w.pits) b[p] = 0;
          b[storeOf(w.side)] += w.n;
        }
        setFrame({ board: b.slice(), hand: null, drop: null, hot: st.sweep.map((w) => storeOf(w.side)) });
        mcSfx.take(12);
      }, tEnd);
      tEnd += fast ? 120 : 500;
    }
    later(() => {
      setFrame(null);
      done();
    }, tEnd + (fast ? 0 : 120));
  };

  /* ---------------- play on this device ---------------- */
  const theyName = () => (modeRef.current === "2p" ? t.p2 : modeRef.current === "daily" ? u.dailyName : (rival?.name ?? "…"));
  function finishLocal(b: Board, resigned = false) {
    setBusy(false);
    const m = modeRef.current;
    const w = resigned ? 1 : winner(b);
    const practice = coached.current;
    let result: Over["result"] = w === "draw" ? "draw" : w === 0 ? "won" : "lost";
    if (m === "daily") {
      const p = profile ?? loadProfile();
      const won = w === 0;
      recordGame(p, { won, score: won ? 600 + (b[6] - b[13]) * 20 : 0, difficulty: "mancala-daily", daily: won && !practice ? todayKey() : null, practice });
      setProfile({ ...p });
      if (won && !practice) setDailyDone(true);
    } else if (m === "2p") {
      const r = finishVs(ID, "2p", w === "draw" ? "draw" : "won", profile, practice);
      setProfile(r.profile);
      if (w !== "draw") result = "won";
    } else {
      const r = finishVs(ID, "medium", result, profile, practice);
      setProfile(r.profile);
    }
    const two = m === "2p";
    if (w === "draw") mcSfx.draw();
    else if (two || w === 0) mcSfx.won();
    else mcSfx.lost();
    haptic(w === 0 || two ? [20, 40, 20] : 30);
    // in Friends here the line says who won; the numbers are player 1's
    const winSide: Side | null = w === "draw" ? null : w;
    later(
      () =>
        setOver({
          result,
          mine: b[6],
          theirs: b[13],
          big: stats.current[0][0],
          free: stats.current[0][1],
          winSide,
          resigned: resigned ? u.youResigned : undefined,
        }),
      250,
    );
  }
  const play = (b: Board, side: Side, pit: number) => {
    const st = sow(b, side, pit);
    stats.current[side] = [Math.max(stats.current[side][0], st.capture?.n ?? 0), stats.current[side][1] + (st.extra ? 1 : 0)];
    if (modeRef.current === "2p") setHistory((h) => [...h, { board: b, turn: side, stats: stats.current.map((x) => [...x]) as [number, number][] }].slice(-60));
    setBusy(true);
    animate(b, side, pit, st, () => {
      setBoard(st.board);
      setTurn(st.next);
      if (st.over) {
        later(() => finishLocal(st.board), st.sweep.length ? 500 : 150);
        return;
      }
      const m = modeRef.current;
      if (m !== "2p" && st.next === 1) later(() => theirMove(st.board), st.extra || st.capture ? 700 : 250);
      else {
        setBusy(false);
        if (m !== "2p") mcSfx.knock();
      }
    });
  };
  function theirMove(b: Board) {
    setBusy(true);
    const gg = gen.current;
    const t0 = Date.now();
    const daily = modeRef.current === "daily";
    const pending = daily
      ? ask<number>({ kind: "perfect", board: b, who: 1 }, () => perfectMove(b, 1))
      : ask<number>({ kind: "bot", board: b, who: 1, level: "medium" }, () => botMove(b, 1, "medium"));
    void pending.then((m) => {
      if (gen.current !== gg || m < 0) return;
      later(() => play(b, 1, m), Math.max(0, 650 + Math.random() * 600 - (Date.now() - t0)));
    });
  }

  /* ---------------- online: the table owns the board; each move it sends is sown on screen ---------------- */
  const seenMove = useRef<string | null>(null);
  useEffect(() => {
    if (!online || !g || !view) return;
    const key = `${view.round}:${g.n}`;
    if (key === seenMove.current) return;
    const first = seenMove.current === null || !seenMove.current.startsWith(`${view.round}:`);
    seenMove.current = key;
    const last = g.last;
    if (!last || (first && g.n > 1)) {
      setFrame(null);
      if (!last) {
        setLastPit(null);
        setOver(null);
      }
      return;
    }
    gen.current++;
    const st = sow(last.from, last.side, last.pit);
    animate(last.from, last.side, last.pit, st, () => {
      if (view.status === "playing" && st.next === me) mcSfx.knock();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.n, view?.round]);
  function setOnlineEnd(result: "won" | "lost" | "draw") {
    const gg = table.view?.g as OnlineGame | undefined;
    const you = (table.view?.you ?? 0) as Side;
    if (!gg) return;
    const b = gg.board;
    const st = gg.st ?? [
      [0, 0],
      [0, 0],
    ];
    const otherName = round.nameOf(1 - you) || "…";
    setOver({
      result,
      mine: b[storeOf(you)],
      theirs: b[storeOf((1 - you) as Side)],
      big: st[you][0],
      free: st[you][1],
      winSide: result === "draw" ? null : result === "won" ? you : ((1 - you) as Side),
      resigned: gg.resigned === null || gg.resigned === undefined ? undefined : gg.resigned === you ? u.youResigned : u.resigned(otherName),
    });
  }
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- what's on screen ---------------- */
  useTick(online && view?.status === "playing", 1000);
  const base: Board = online ? (g?.board?.length === 14 ? g.board : start()) : board;
  const shown = frame?.board ?? base;
  const shownTurn: Side = online ? (view?.turn === 1 ? 1 : 0) : turn;
  const localReady = mode === "local" ? !!rival && !finding : true;
  const canPlay = !frame && !over && (online ? !!g && view?.status === "playing" && view.turn === view.you && !finding : !busy && localReady && (mode === "2p" || turn === 0));
  const mover: Side = online ? me : mode === "2p" ? turn : 0;
  const moves = useMemo(() => (canPlay ? new Set(legalMoves(shown, mover)) : new Set<number>()), [canPlay, shown, mover]);
  const disp = (i: number) => turnRound(i, me);
  const real = (d: number) => turnRound(d, me);
  const pitWord = (i: number) => pitNo(i) + 1;

  // the preview: a pit pointed at, tapped once, or Hops' hint
  const pvPit = canPlay ? (pend ?? hover ?? (lesson ? lesson.pit : null)) : null;
  const pvStep = pvPit !== null && moves.has(pvPit) ? sow(shown, mover, pvPit) : null;
  const preview: Preview | null =
    pvPit !== null && pvStep
      ? { src: disp(pvPit), path: pvStep.path.map(disp), label: pvStep.extra ? u.free : pvStep.capture ? u.takes(pvStep.capture.n) : null }
      : null;

  const sowNow = (i: number) => {
    unlock();
    setPend(null);
    if (online) {
      table.send({ t: "move", m: { pit: i } });
      return;
    }
    play(board, mover, i);
  };
  const onPit = (d: number) => {
    const i = real(d);
    if (!canPlay || !moves.has(i)) return;
    if (!touch || pend === i) sowNow(i);
    else {
      unlock();
      setPend(i);
      mcSfx.tick();
    }
  };
  const onHover = (d: number | null) => {
    if (touch) return;
    const i = d === null ? null : real(d);
    if (i !== null && moves.has(i) && i !== hover) mcSfx.tick();
    setHover(i !== null && moves.has(i) ? i : null);
  };

  // keys 1–6 pick your pits from your left
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = Number(e.key);
      if (!(k >= 1 && k <= 6)) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const i = (mover === 0 ? 0 : 7) + k - 1;
      if (canPlay && moves.has(i)) {
        e.preventDefault();
        sowNow(i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ---------------- Hops' hint (Friends here, the puzzle) ---------------- */
  const lessonText = (l: Lesson) => {
    const x = t.teach;
    const foe = mode === "2p" ? t.foe2p : u.dailyName;
    switch (l.kind) {
      case "extra":
        return x.extra;
      case "chain":
        return x.chain;
      case "capture":
        return x.capture(l.n);
      case "protect":
        return x.protect(l.n, foe);
      case "block":
        return x.block(l.n, foe);
      case "finish":
        return x.finish(l.n);
      case "setup":
        return x.setup;
      case "safe":
        return x.safe(foe);
      default:
        return x.keep(foe);
    }
  };
  const useTeach = () => {
    unlock();
    if (!canPlay || online) return;
    const gg = gen.current;
    const b = board;
    const who = mover;
    void ask<Lesson | null>({ kind: "teach", board: b, who }, () => teach(b, who)).then((l) => {
      if (!l || gen.current !== gg) return;
      coached.current = true;
      const text = lessonText(l);
      setLesson({ ...l, text });
      setPend(null);
      say("think", text);
      mcSfx.tick();
    });
  };

  /* ---------------- buttons ---------------- */
  const resign = () => {
    if (!armed) {
      setArmed(true);
      window.setTimeout(() => setArmed(false), 3000);
      return;
    }
    setArmed(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    gen.current++;
    clearTimers();
    setFrame(null);
    finishLocal(board, true);
  };
  const undo = () => {
    unlock();
    if (busy || frame || !history.length) return;
    const h = history[history.length - 1];
    gen.current++;
    clearTimers();
    setHistory(history.slice(0, -1));
    setBoard(h.board);
    setTurn(h.turn);
    stats.current = h.stats.map((x) => [...x]) as [number, number][];
    setOver(null);
    setLastPit(null);
    setLesson(null);
    setPend(null);
    mcSfx.knock();
  };
  const toMenu = () => {
    gen.current++;
    clearTimers();
    if (online || table.phase !== "idle") table.leave();
    setFinding(null);
    setOver(null);
    setMode("local");
    setOpenStart((n) => n + 1);
  };
  const again = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    if (mode === "2p") return beginTwo();
    if (mode === "daily") return beginDaily();
    freshBoard();
    const first: Side = Math.random() < 0.5 ? 0 : 1;
    setTurn(first);
    if (first === 1) {
      setBusy(true);
      later(() => theirMove(start()), 900);
    }
  };
  const newOpponent = () => {
    if (online) table.leave();
    startMatch();
  };
  const cancelFind = () => {
    gen.current++;
    clearTimers();
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setMode("local");
    setOpenStart((n) => n + 1);
  };

  /* ---------------- the people ---------------- */
  const myStore = shown[storeOf(me)];
  const theirStore = shown[storeOf((1 - me) as Side)];
  const them = online ? (themSeat ? round.nameOf(1 - me) || "…" : "…") : theyName();
  const themLevel = online ? (themSeat?.level ?? 1) : (rival?.level ?? 1);
  const themCc = online ? (themSeat?.cc && /^[A-Z]{2}$/.test(themSeat.cc) ? themSeat.cc : undefined) : mode === "local" ? rival?.cc : undefined;
  const themFlair = online && themSeat ? parseFlair(themSeat.hat) : null;
  const themFace: ReactNode = online ? (
    themSeat ? (
      themFlair ? (
        <FramedAvatar name={themSeat.name} frame={themFlair.frame} avatar={themFlair.avatar} size="sm" />
      ) : (
        <Letter ch={themSeat.name} tone="them" />
      )
    ) : (
      <Letter ch="?" tone="wait" />
    )
  ) : mode === "local" ? (
    rival ? (
      <FramedAvatar name={rival.name} frame={rival.frame} avatar={rival.avatar} size="sm" />
    ) : (
      <Letter ch="?" tone="wait" />
    )
  ) : (
    <Letter ch={mode === "2p" ? "2" : "★"} tone="them" />
  );
  const mySeat = online ? view?.seats[me] : null;
  const myFlair = mySeat ? parseFlair(mySeat.hat) : null;
  const myName = mode === "2p" ? t.p1 : u.you;
  const myFace: ReactNode = myFlair ? <FramedAvatar name={mySeat?.name ?? myName} frame={myFlair.frame} avatar={myFlair.avatar} size="sm" /> : <Letter ch={mode === "2p" ? "1" : myName} tone="me" />;
  const myCc = mySeat?.cc && /^[A-Z]{2}$/.test(mySeat.cc) ? mySeat.cc : undefined;
  const myLv = online ? (mySeat?.level ?? 1) : profile ? levelFromXp(profile.xp ?? 0).level : 1;
  const secs = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  const theirTurnNow = !over && !finding && shownTurn !== me && (online ? view?.status === "playing" : mode !== "2p" && (mode !== "local" || !!rival));
  const myTurnNow = !over && !finding && (mode === "2p" ? shownTurn === 0 : shownTurn === me) && (online ? view?.status === "playing" : mode !== "local" || !!rival);
  const thinking = theirTurnNow && mode !== "2p" ? ` · ${u.thinking}${secs !== null ? ` ${fmt(secs)}` : ""}` : "";
  const theirLvl = mode === "2p" ? u.friendsHere : mode === "daily" ? u.dailySub : `Lv ${themLevel}`;
  const theirSub = finding ? u.lookingSub : `${theirLvl}${thinking || ` · ${u.store(theirStore)}`}`;
  const theirSubShort = finding ? u.lookingSub : `${theirLvl}${thinking}`;
  const mySub = `${mode === "2p" ? u.friendsHere : `Lv ${myLv}`} · ${u.store(myStore)}`;
  const mySubShort = mode === "2p" ? u.friendsHere : `Lv ${myLv}`;
  const winStampFor = (sd: Side) => (over && over.winSide === sd ? u.winStamp : undefined);
  // in Friends here the top plaque is player 2's and lights on their turn
  const topActive = mode === "2p" ? !over && shownTurn === 1 : theirTurnNow;
  const botActive = mode === "2p" ? !over && shownTurn === 0 : myTurnNow;

  const theirPlaque = finding ? (
    <Plaque name={u.looking} sub={u.lookingSub} face={<Letter ch="?" tone="wait" />} dots className={s.top} />
  ) : (
    <Plaque
      name={mode === "2p" ? t.p2 : them}
      sub={theirSub}
      subShort={theirSubShort}
      face={themFace}
      flag={themCc}
      active={topActive}
      store={theirStore}
      stamp={winStampFor(mode === "2p" ? 1 : ((1 - me) as Side))}
      className={s.top}
    />
  );
  const myPlaque = (
    <Plaque
      name={myName}
      sub={finding ? `Lv ${myLv}` : mySub}
      subShort={finding ? `Lv ${myLv}` : mySubShort}
      face={myFace}
      flag={myCc}
      active={botActive}
      store={finding ? undefined : myStore}
      stamp={winStampFor(mode === "2p" ? 0 : me)}
      className={s.bottom}
    />
  );

  /* ---------------- the line under the board ---------------- */
  let lineTitle = "";
  let lineSub = "";
  if (over) {
    const a = over.mine;
    const b2 = over.theirs;
    if (mode === "2p") lineTitle = over.winSide === null ? u.draw(a) : over.winSide === 0 ? u.pWins(1, a, b2) : u.pWins(2, b2, a);
    else if (mode === "daily") lineTitle = over.result === "won" ? u.solved(a, b2) : u.notSolved(a, b2);
    else lineTitle = over.result === "draw" ? u.draw(a) : over.result === "won" ? u.win(a, b2) : u.lose(them, b2, a);
    lineSub = over.resigned ?? (mode === "2p" ? "" : u.endSub(over.big, over.free));
  } else if (canPlay) {
    lineTitle = pend !== null ? u.tapAgain : mode === "2p" ? u.pTurn((turn + 1) as 1 | 2) : u.yourTurn;
    if (pvPit !== null && pvStep) {
      const no = pitWord(pvPit);
      lineSub = pvStep.extra ? u.seeFree(no) : pvStep.capture ? u.seeTake(no, pvStep.capture.n) : u.seePlain(no, shown[pvPit]);
      if (lesson && pend === null && hover === null) lineSub = `${u.hint(no)} · ${lineSub}`;
    } else lineSub = mode === "daily" ? u.dailyLine : touch ? u.hintTouch : u.hintMouse;
  } else if (!finding) {
    const who = mode === "2p" ? u.pTurn((shownTurn + 1) as 1 | 2) : shownTurn === me ? u.yourTurn : u.theirTurn(them);
    lineTitle = who;
    const mineLeft = sideCount(shown, me);
    const theirsLeft = sideCount(shown, (1 - me) as Side);
    lineSub = online && secs !== null && shownTurn !== me ? `${u.left(mineLeft, theirsLeft)} · ${u.toMove(fmt(secs))}` : u.left(mineLeft, theirsLeft);
  }

  const flagIcon = (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 21V4h11l-2 4 2 4H5" />
    </svg>
  );
  let buttons: ReactNode = null;
  if (over) {
    buttons = (
      <div className={s.btns}>
        <button type="button" className={`${s.brass} ${s.big}`} onClick={again}>
          {online ? o.rematch : mode === "daily" && over.result !== "won" ? t.daily.retry : u.playAgain}
        </button>
        {(online || mode === "local") && (
          <button type="button" className={s.ghost} onClick={newOpponent}>
            {u.newOpponent}
          </button>
        )}
        <button type="button" className={s.ghost} onClick={toMenu}>
          {cz.menu}
        </button>
      </div>
    );
  } else if (!finding) {
    buttons = (
      <div className={s.btns}>
        {mode === "2p" ? (
          <button type="button" className={s.ghost} onClick={undo} disabled={!history.length || busy || !!frame}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />
            </svg>
            {u.undo}
          </button>
        ) : mode === "daily" ? (
          <button type="button" className={s.ghost} onClick={beginDaily}>
            {t.daily.retry}
          </button>
        ) : (
          <button type="button" className={s.ghost} data-armed={armed || undefined} onClick={resign}>
            {flagIcon}
            {armed ? `${u.resign}?` : u.resign}
          </button>
        )}
      </div>
    );
  }

  const labels = (d: number) => {
    const i = real(d);
    const owner = ownerOf(i);
    const who = mode === "2p" ? (owner === 0 ? t.p1 : t.p2) : owner === me ? u.you : them;
    return isStore(i) ? t.store(who, shown[i]) : `${who} · ${t.pitLabel(pitNo(i) + 1, shown[i])}`;
  };
  const dispBoard = Array.from({ length: 14 }, (_, d) => shown[real(d)]);
  const legalD = new Set([...moves].map(disp));
  const hot = new Set<number>((frame?.hot ?? []).map(disp));
  if (over && over.winSide !== null && !frame) hot.add(disp(storeOf(over.winSide)));
  const boardProps = {
    b: dispBoard,
    legal: legalD,
    last: !frame && lastPit !== null ? disp(lastPit) : null,
    hot,
    preview: frame ? null : preview,
    drop: frame?.drop ? { at: disp(frame.drop.at), key: frame.drop.key } : null,
    hand: frame?.hand ? { at: disp(frame.hand.at), n: frame.hand.n } : null,
    mark: lesson?.mark !== undefined && !frame ? disp(lesson.mark) : null,
    labels,
    onPit,
    onHover,
  };

  const body = (
    <div className={s.game} data-finding={finding ? "" : undefined} data-over={over ? "" : undefined}>
      <div className={s.topRow}>
        {theirPlaque}
        {bubble && (
          <p className={s.bubble} role="status">
            {bubble}
          </p>
        )}
      </div>
      <div className={s.mat}>
        <div className={s.matIn}>
          <div className={s.boardH}>
            <MancalaBoard orient="h" uid="gh" {...boardProps} />
          </div>
          <div className={s.boardV}>
            <MancalaBoard orient="v" uid="gv" {...boardProps} />
          </div>
        </div>
        {finding && (
          <div className={s.findPanel} role="status">
            <b>{u.finding}</b>
            <small>{u.findingSub}</small>
            <button type="button" className={s.ghost} onClick={cancelFind}>
              {o.cancel}
            </button>
          </div>
        )}
      </div>
      <div className={s.lower}>
        <div className={s.line} role="status" aria-live="polite">
          {lineTitle && <b>{lineTitle}</b>}
          {lineSub && <small>{lineSub}</small>}
        </div>
        {myPlaque}
        {buttons}
      </div>
    </div>
  );

  const vs = mode === "2p" ? u.friendsHere : mode === "daily" ? u.daily : finding ? u.finding : `vs ${them}`;
  const hopsHere = mode === "2p" || mode === "daily";
  return (
    <GameShell
      locale={locale}
      room={{
        id: ID,
        title,
        board: true,
        flat: true,
        hopInGame: !hopsHere,
        modeSub: vs,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <MancalaStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            dailyDone={dailyDone}
            onPlay={() => api.play()}
            onFriends={() => {
              beginTwo();
              api.close();
            }}
            onDaily={() => {
              beginDaily();
              api.close();
            }}
            onJoined={() => {
              seenMove.current = null;
              freshBoard();
              setFinding(null);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="mancala"
      modes={[{ id: "play", label: "" }]}
      mode="play"
      onMode={() => startMatch()}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={u.help}
      lesson={hopsHere ? (lesson?.text ?? null) : null}
      teach={hopsHere ? { onClick: useTeach, disabled: !canPlay } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#f0b44a", "#3fa9a1"]} plates /> : undefined}
    >
      <div className={s.desk} data-mode={mode}>
        {body}
      </div>
    </GameShell>
  );
}
