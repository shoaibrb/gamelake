"use client";

import { UndoIcon } from "../shared/UndoIcon";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  botMove,
  colOf,
  initial,
  isDark,
  isKing,
  key,
  legal,
  make,
  outcome,
  rowOf,
  sideOf,
  teach,
  to,
  type Lesson,
  type Level,
  type Move,
  type Side,
  type State,
} from "./engine";
import { checkersStrings } from "./strings";
import s from "./checkers.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** How long each hop of a jump takes on screen. */
const STEP = 320;
const startIds = (st: State) => st.b.map((v, i) => (v ? i : -1));
/** The board while waiting for an opponent: no pieces at all. */
const blank = (): State => ({ b: new Array(64).fill(0), turn: 1, quiet: 0 });
/** The game as the table server sends it (tables/src/plugins/checkers.ts). */
type OnlineG = { b: number[]; turn: Side; side: Side; last: Move | null; ply: number; end: string | null };

type View = { b: number[]; ids: number[] };
const SAVE = "gl-checkers-save";
type Snap = { state: State; ids: number[]; hist: string[] };
type Ghost = { id: number; sq: number; v: number };

export function Checkers({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = checkersStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [state, setState] = useState<State>(initial);
  const [view, setView] = useState<View>(() => {
    const st = initial();
    return { b: st.b, ids: startIds(st) };
  });
  const [hist, setHist] = useState<string[]>(() => [key(initial())]);
  const [stack, setStack] = useState<Snap[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const [last, setLast] = useState<Move | null>(null);
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [over, setOver] = useState(false);
  const [nudge, setNudge] = useState(0);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** "round:ply" of the table position the board shows (or is animating towards). */
  const synced = useRef("");
  const dragRef = useRef<{
    from: number;
    x0: number;
    y0: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("checkers-easy"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online");
      void table.join(code.toUpperCase());
    } else resumeSaved();
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const t = timers.current;
    return () => {
      worker.current?.terminate();
      t.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // An unfinished game against Hops or on one device comes back on the next visit (29 Nov 2026: like Chess, most
  // checkers rounds were left part way). Kept as the position and the repeat history; take-backs start afresh.
  const resumeSaved = () => {
    let sv: { m: AnyVsMode; s: State; h: string[] } | null = null;
    try {
      sv = JSON.parse(localStorage.getItem(SAVE) || "null");
    } catch {
      sv = null;
    }
    const ok =
      sv &&
      sv.m !== "online" &&
      ["easy", "medium", "hard", "2p"].includes(sv.m) &&
      Array.isArray(sv.s?.b) &&
      sv.s.b.length === 64 &&
      sv.s.b.every((v) => [-2, -1, 0, 1, 2].includes(v)) &&
      (sv.s.turn === 1 || sv.s.turn === -1) &&
      Number.isFinite(sv.s.quiet) &&
      Array.isArray(sv.h) &&
      sv.h.length > 1;
    if (!ok || !sv) return;
    const st: State = { b: sv.s.b.slice(), turn: sv.s.turn, quiet: sv.s.quiet };
    const h = sv.h.filter((k) => typeof k === "string").slice(-200);
    if (outcome(st, h).over || !legal(st).length) return;
    setMode(sv.m);
    setTally(readTally(`checkers-${sv.m}`));
    setState(st);
    setView({ b: st.b, ids: startIds(st) });
    setHist(h);
    if (sv.m === "2p") say("idle", st.turn === 1 ? x.greenTurn : x.woodTurn);
    else say("idle", v.yourTurn);
    try {
      localStorage.setItem("gl-room-pick-checkers", sv.m);
    } catch {
      /* not kept */
    }
  };

  useEffect(() => {
    try {
      if (mode === "online" || over || hist.length < 2) localStorage.removeItem(SAVE);
      else localStorage.setItem(SAVE, JSON.stringify({ m: mode, s: state, h: hist.slice(-200) }));
    } catch {
      /* storage blocked */
    }
  }, [state, hist, mode, over]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const reset = useCallback(
    (m: AnyVsMode) => {
      reqId.current++;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      synced.current = "";
      const st = m === "online" ? blank() : initial();
      setMode(m);
      setState(st);
      setView({ b: st.b, ids: startIds(st) });
      setHist([key(st)]);
      setStack([]);
      setSel(null);
      setDrag(null);
      setLast(null);
      setGhosts([]);
      setBusy(false);
      setThinking(false);
      setOver(false);
      setLesson(null);
      setEnd(null);
      setTally(readTally(`checkers-${m}`));
      say("idle", m === "2p" ? x.greenTurn : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, x.greenTurn, o.pickTitle],
  );

  const table = useTable({
    game: "checkers",
    locale,
    onNoOpponent: () => {
      reset("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "checkers",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("checkers-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  const mySide: Side = og?.side ?? 1;
  /** Wood sees the board turned round, so their own pieces sit at the bottom. */
  const flip = online && mySide === -1;
  /** Board square to screen square (the same mapping works both ways). */
  const disp = (i: number) => (flip ? 63 - i : i);

  /** Centre of a square in stage coordinates, for particles. */
  const centerOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const d = disp(i);
    return {
      x: b.left - st.left + (colOf(d) + 0.5) * (b.width / 8),
      y: b.top - st.top + (rowOf(d) + 0.5) * (b.height / 8),
    };
  };

  const finish = (n: State, h: string[]) => {
    const o = outcome(n, h);
    if (!o.over) return false;
    setOver(true);
    const result: "won" | "lost" | "draw" =
      o.winner === 0
        ? "draw"
        : mode === "2p"
          ? "won"
          : o.winner === 1
            ? "won"
            : "lost";
    const r = finishVs("checkers", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (mode !== "2p") say("lost", pick(v.hop.lost));
    } else if (result === "lost") {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(v.hop.win));
    } else say("think", v.drawBody);
    const title =
      o.winner === 0
        ? v.draw
        : mode === "2p"
          ? o.winner === 1
            ? x.greenWins
            : x.woodWins
          : o.winner === 1
            ? v.youWin
            : v.hopWins;
    later(
      () =>
        setEnd({
          result: mode === "2p" && o.winner !== 0 ? "won" : result,
          title,
          body: `${x.reason[o.reason]}. ${result === "won" ? (mode === "2p" ? "" : v.winBody) : result === "lost" ? v.loseBody : v.drawBody}`.trim(),
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: v.draws, value: String(r.tally.d) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
        }),
      1300,
    );
    return true;
  };

  /** Play a move: slide the piece hop by hop, splash each captured piece, then commit. */
  const play = (m: Move, by: "human" | "hop" | "online") => {
    const id = reqId.current;
    if (online && by === "human") {
      table.send({ t: "move", m: { from: m.from, path: m.path } });
      if (round.view) synced.current = `${round.view.round}:${(og?.ply ?? 0) + 1}`;
    }
    setBusy(true);
    setSel(null);
    setDrag(null);
    setLesson(null);
    const side = sideOf(state.b[m.from]);
    const step = m.caps.length ? STEP : 0;
    let vb = view.b.slice();
    let vi = view.ids.slice();
    let cur = m.from;
    m.path.forEach((land, k) => {
      const run = () => {
        if (id !== reqId.current) return;
        vb = vb.slice();
        vi = vi.slice();
        vb[land] = vb[cur];
        vi[land] = vi[cur];
        vb[cur] = 0;
        vi[cur] = -1;
        const cp = m.caps[k];
        if (cp !== undefined) {
          const g = { id: vi[cp], sq: cp, v: vb[cp] };
          setGhosts((gs) => [...gs, g]);
          later(() => setGhosts((gs) => gs.filter((q) => q.id !== g.id)), 450);
          vb[cp] = 0;
          vi[cp] = -1;
          later(() => {
            const pt = centerOf(cp);
            particles.current?.splash(pt.x, pt.y, 0.8 + k * 0.3);
            sfx.cascade(4 + k * 4);
            haptic([10, 30, 10]);
          }, 140);
        } else {
          const pt = centerOf(land);
          later(() => {
            particles.current?.ripple(
              pt.x,
              pt.y,
              30,
              side === 1 ? "#8FF0E4" : "#FFF6E2",
            );
            sfx.pop(side === 1 ? 2 : 5);
            haptic(8);
          }, 160);
        }
        cur = land;
        setView({ b: vb, ids: vi });
      };
      if (k === 0) run();
      else later(run, k * step);
    });
    later(
      () => {
        if (id !== reqId.current) return;
        const n = make(state, m);
        if (online) {
          // the table decides the result and Hops narrates the turns: just settle the board
          setState(n);
          setView({ b: n.b, ids: vi });
          setLast(m);
          setBusy(false);
          if (m.crown) {
            const pt = centerOf(to(m));
            particles.current?.burst(pt.x, pt.y);
            sfx.flag();
            haptic([15, 30, 15]);
          }
          return;
        }
        const h = [...hist, key(n)];
        setStack((st) => [...st, { state, ids: view.ids, hist }]);
        setState(n);
        setHist(h);
        setView({ b: n.b, ids: vi });
        setLast(m);
        setBusy(false);
        const dest = to(m);
        if (m.crown) {
          const pt = centerOf(dest);
          particles.current?.burst(pt.x, pt.y);
          sfx.flag();
          later(() => sfx.cascade(8), 120);
          haptic([15, 30, 15]);
        }
        if (finish(n, h)) return;
        const forced = legal(n)[0]?.caps.length > 0;
        if (mode === "2p") {
          if (m.crown) say("happy", x.crowned);
          else if (m.caps.length > 1) say("happy", x.combo(m.caps.length));
          else if (forced) say("think", x.mustJump);
          else say("idle", n.turn === 1 ? x.greenTurn : x.woodTurn);
        } else if (by === "human") {
          if (m.crown) say("nervous", x.crownYou);
          else if (m.caps.length > 1) say("nervous", x.ouch(m.caps.length));
          else if (m.caps.length) say("nervous", pick(v.hop.nervous));
        } else {
          if (m.crown) say("happy", x.crownHop);
          else if (m.caps.length > 1) say("happy", x.combo(m.caps.length));
          else if (forced) say("think", x.mustJump);
          else if (m.caps.length) say("happy", pick(v.hop.happy));
          else say("idle", v.yourTurn);
        }
      },
      (m.path.length - 1) * step + 240,
    );
  };

  // Hops plays ivory (the top side)
  useEffect(() => {
    if (mode === "2p" || mode === "online" || state.turn !== -1 || over || busy) return;
    setThinking(true);
    if (mood !== "nervous") say("think", pick(v.hop.think));
    const id = ++reqId.current;
    const level = mode as Level;
    const started = Date.now();
    const done = (m: Move) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          play(m, "hop");
        },
        Math.max(0, 550 - (Date.now() - started)),
      );
    };
    const w = worker.current;
    if (w) {
      const onMsg = (e: MessageEvent<{ id: number; move?: Move }>) => {
        if (e.data.id === id && e.data.move) {
          w.removeEventListener("message", onMsg);
          done(e.data.move);
        }
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, kind: "bot", state, level });
    } else later(() => done(botMove(state, level)), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, mode, over, busy]);

  // ---- online: follow the table's board, animating each new move from the position on screen ----
  useEffect(() => {
    if (!online || busy) return;
    const tv = round.view;
    if (!og || !tv) {
      if (synced.current !== "") {
        synced.current = "";
        const st = blank();
        setState(st);
        setView({ b: st.b, ids: startIds(st) });
        setLast(null);
        setSel(null);
      }
      return;
    }
    const k = `${tv.round}:${og.ply}`;
    if (k === synced.current) return;
    const [r0, p0] = synced.current.split(":").map(Number);
    // our own move is still on its way to the table
    if (r0 === tv.round && p0 === og.ply + 1 && tv.status === "playing") return;
    synced.current = k;
    const m = og.last;
    const next =
      r0 === tv.round && p0 === og.ply - 1 && m
        ? legal(state).find((q) => q.from === m.from && q.path.join() === m.path.join())
        : undefined;
    if (next && make(state, next).b.join() === og.b.join()) {
      play(next, "online");
      return;
    }
    // a new round, a reconnect, or anything unexpected: show the table's board as it is
    const st: State = { b: og.b, turn: og.turn, quiet: 0 };
    reqId.current++;
    setState(st);
    setView({ b: st.b, ids: startIds(st) });
    setLast(og.ply ? og.last : null);
    setSel(null);
    setGhosts([]);
    setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, busy, round.view?.round, round.view?.status]);

  // a new round: say which side you have
  useEffect(() => {
    if (!online || !og || round.view?.status !== "playing" || og.ply !== 0) return;
    say(mySide === 1 ? "idle" : "think", mySide === 1 ? x.onlineGreen : x.onlineWood);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, round.view?.round, round.view?.status, mySide]);

  const myTurn = online
    ? round.myTurn && !busy && state.turn === mySide
    : !over && !busy && !thinking && (mode === "2p" || state.turn === 1);
  const moves = myTurn ? legal(state) : [];
  const forced = moves.length > 0 && moves[0].caps.length > 0;
  const movable = new Set(moves.map((m) => m.from));
  const targets = sel !== null ? moves.filter((m) => m.from === sel) : [];
  const destFor = (from: number, sq: number) =>
    moves
      .filter((m) => m.from === from && to(m) === sq)
      .sort((a, b) => b.caps.length - a.caps.length)[0];

  /* ---------- input: tap a piece then a square, or drag it ---------- */

  const sqAt = (cx: number, cy: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    if (!b) return -1;
    const col = Math.floor(((cx - b.left) / b.width) * 8);
    const row = Math.floor(((cy - b.top) / b.height) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
    return disp(row * 8 + col);
  };

  const choose = (i: number): boolean => {
    unlock();
    if (!myTurn || i < 0) return false;
    if (sel !== null) {
      const m = destFor(sel, i);
      if (m) {
        play(m, "human");
        return false;
      }
    }
    const p = state.b[i];
    if (p && sideOf(p) === state.turn) {
      if (movable.has(i)) {
        setSel(i);
        sfx.tap();
        return true;
      }
      setSel(null);
      if (forced) {
        // explain why this piece can't move: someone else has to jump
        say("think", x.mustJump);
        setNudge((k) => k + 1);
        sfx.unflag();
        haptic(20);
      }
      return false;
    }
    setSel(null);
    return false;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const i = sqAt(e.clientX, e.clientY);
    if (choose(i)) {
      dragRef.current = { from: i, x0: e.clientX, y0: e.clientY, moved: false };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) > 8) d.moved = true;
    if (d.moved) setDrag({ dx, dy });
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    setDrag(null);
    if (!d.moved) return;
    const m = destFor(d.from, sqAt(e.clientX, e.clientY));
    if (m) play(m, "human");
  };

  const undo = () => {
    if (!stack.length || over || busy || thinking) return;
    const back = mode === "2p" ? 1 : state.turn === 1 ? 2 : 1;
    const n = Math.min(back, stack.length);
    const prev = stack[stack.length - n];
    reqId.current++;
    setStack(stack.slice(0, stack.length - n));
    setState(prev.state);
    setView({ b: prev.state.b, ids: prev.ids });
    setHist(prev.hist);
    setLast(null);
    setSel(null);
    setLesson(null);
    sfx.unflag();
  };

  const showLesson = (l: Lesson | null) => {
    if (!l) return;
    const o = mode === "2p" ? x.opp.friend : x.opp.hop;
    const text = x.teach[l.kind](o, l.jumps);
    setLesson({ ...l, text });
    setSel(l.move.from);
    say("think", text);
    sfx.flag();
  };
  const useTeach = () => {
    unlock();
    if (!myTurn) return;
    const w = worker.current;
    const id = reqId.current;
    if (!w) {
      showLesson(teach(state));
      return;
    }
    const onMsg = (e: MessageEvent<{ id: number; lesson?: Lesson | null }>) => {
      if (e.data.id !== -id - 1 || e.data.lesson === undefined) return;
      w.removeEventListener("message", onMsg);
      if (id === reqId.current) showLesson(e.data.lesson);
    };
    w.addEventListener("message", onMsg);
    w.postMessage({ id: -id - 1, kind: "teach", state });
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const rv = round.view;
  const turnLabel = online
    ? rv?.status === "playing"
      ? rv.turn === rv.you
        ? v.yourTurn
        : o.theirTurn(round.nameOf(rv.turn))
      : ""
    : over
    ? ""
    : mode === "2p"
      ? state.turn === 1
        ? x.greenTurn
        : x.woodTurn
      : state.turn === 1
        ? v.yourTurn
        : v.hopTurn;
  const lessonPath = lesson ? lesson.move.path : [];
  // seat colours for the bar: whoever has teal this round shows teal
  const seat0Teal = !rv || (rv.you === 0) === (mySide === 1);
  const seatColors = seat0Teal ? ["#22B3A5", "#F1E6CC"] : ["#F1E6CC", "#22B3A5"];
  const lastSquares = last ? [last.from, ...last.path] : [];
  /** Online plates: how many pieces each side has left. */
  const piecesLeft = (seat: number) => {
    const side = seat === rv?.you ? mySide : -mySide;
    return <b>{view.b.filter((p) => sideOf(p) === side).length}</b>;
  };

  return (
    <GameShell
      locale={locale}
      room={{ id: "checkers", title: gameName("checkers", locale), board: true }}
      scene="sudoku"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        reset(m as AnyVsMode);
      }}
      stats={
        online ? null : (
        <>
          <span className={sh.turn}>
            <span
              className={`${sh.turnDot} ${state.turn === 1 ? s.dotT : s.dotI}`}
            />
            {turnLabel || "—"}
          </span>
          <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
            </span>
          </Stat>
        </>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={lesson?.text}
      teach={!online ? { onClick: useTeach, disabled: !myTurn } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="checkers" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={seatColors} plates />
        ) : (
        <div className={sh.controls}>
          <button aria-label={v.undo} data-tip={v.undo}
            type="button"
            className={sh.btn}
            onClick={undo}
            disabled={
              !stack.length || over || busy || thinking || mode === "hard"
            }
          >
            <UndoIcon />
          </button>
                    <button data-newgame type="button" className={sh.btn} onClick={() => reset(mode)}>
            {c.newGame}
          </button>
        </div>
        )
      }
    >
      <PlateStack on={online && table.phase === "live"} top={<SeatPlates className={s.plates} table={table} locale={locale} colors={seatColors} who="them" stat={piecesLeft} />} bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={seatColors} who="me" stat={piecesLeft} />}>
      <div
        ref={boardRef}
        className={`${s.board} ${online && table.phase === "live" ? s.withPlates : ""}`}
        role="grid"
        aria-label={x.board}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          dragRef.current = null;
          setDrag(null);
        }}
      >
        {Array.from({ length: 64 }, (_, d) => {
          const i = disp(d);
          if (!isDark(i))
            return (
              <span
                key={i}
                className={`${s.sq} ${s.light}`}
                style={{ "--k": i % 3 } as CSSProperties}
              />
            );
          const t = targets.find((m) => to(m) === i);
          const p = view.b[i];
          const cls = [
            s.sq,
            s.dark,
            sel === i ? s.sel : "",
            lastSquares.includes(i) ? s.last : "",
            lesson && lesson.move.from === i ? s.teachSrc : "",
            lessonPath.includes(i) ? s.teachTo : "",
          ].join(" ");
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              className={cls}
              aria-label={`${String.fromCharCode(97 + colOf(i))}${8 - rowOf(i)}${p ? ` ${sideOf(p) === 1 ? x.green : x.wood}${isKing(p) ? " ♛" : ""}` : ""}`}
              onClick={(e) => {
                // pointer input is handled on the board; this is for keyboard players
                if (e.detail === 0) choose(i);
              }}
            >
              {t && <span className={t.caps.length ? s.ring : s.dot} />}
              {forced && movable.has(i) && sel !== i && (
                <span key={nudge} className={s.must} />
              )}
            </button>
          );
        })}
        <div className={s.pieces} aria-hidden="true">
          {view.b.map((p, i) => {
            if (!p) return null;
            const pid = view.ids[i];
            const dragging = drag && sel === i;
            return (
              <span
                key={pid}
                className={`${s.piece} ${dragging ? s.dragging : ""} ${sel === i ? s.lifted : ""}`}
                style={
                  {
                    "--r": rowOf(disp(i)),
                    "--c": colOf(disp(i)),
                    "--dx": `${dragging ? drag.dx : 0}px`,
                    "--dy": `${dragging ? drag.dy : 0}px`,
                  } as CSSProperties
                }
              >
                <Disc v={p} seed={pid} />
              </span>
            );
          })}
          {ghosts.map((g) => (
            <span
              key={`g${g.id}`}
              className={`${s.piece} ${s.ghost}`}
              style={
                { "--r": rowOf(disp(g.sq)), "--c": colOf(disp(g.sq)) } as CSSProperties
              }
            >
              <Disc v={g.v} seed={g.id} />
            </span>
          ))}
        </div>
      </div>
      </PlateStack>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- Pieces: ridged checkers, teal (you) and ivory (Hops), as on the cover ---------------- */

const FACE = {
  teal: { top: "#8FF0E4", mid: "#22B3A5", edge: "#127A70", ridge: "#1A968A", hi: 0.75 },
  ivory: { top: "#FFFFFF", mid: "#F1E6CC", edge: "#B9A57E", ridge: "#D9C9A3", hi: 0.9 },
};

function Disc({ v, seed }: { v: number; seed: number }) {
  const king = isKing(v);
  const P = v > 0 ? FACE.teal : FACE.ivory;
  const id = v > 0 ? "gl-ck-teal" : "gl-ck-ivory";
  void seed;
  return (
    <svg viewBox="0 0 100 100" className={`${s.disc} ${king ? s.king : ""}`}>
      <defs>
        <radialGradient id={id} cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor={P.top} />
          <stop offset="1" stopColor={P.mid} />
        </radialGradient>
        <linearGradient id="gl-ck-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe48a" />
          <stop offset="1" stopColor="#f0a020" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="60" rx="41" ry="38" fill="#1b0f2e" opacity=".4" />
      {/* the edge (thickness), with its ridges, then the face with two grooves */}
      <circle cx="50" cy="57" r="40" fill={P.edge} />
      <circle cx="50" cy="54.5" r="40" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <circle cx="50" cy="52" r="40" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <circle cx="50" cy="50" r="40" fill={`url(#${id})`} />
      <circle cx="50" cy="50" r="29" fill="none" stroke={P.ridge} strokeWidth="2.8" />
      <circle cx="50" cy="50" r="19" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <path d="M22 38 A31 31 0 0 1 44 20" stroke="#fff" strokeOpacity={P.hi} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {king && (
        <g>
          <path
            d="M28 62 L24 36 L38 48 L50 30 L62 48 L76 36 L72 62 Z"
            fill="url(#gl-ck-gold)"
            stroke="#8a5300"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="28"
            y="60"
            width="44"
            height="8"
            rx="3"
            fill="url(#gl-ck-gold)"
            stroke="#8a5300"
            strokeWidth="2.5"
          />
          <circle
            cx="50"
            cy="30"
            r="4"
            fill="#ff7aa8"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="36"
            r="3.2"
            fill="#5fd8f0"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
          <circle
            cx="76"
            cy="36"
            r="3.2"
            fill="#5fd8f0"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
}
