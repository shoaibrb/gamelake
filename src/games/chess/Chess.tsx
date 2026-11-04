"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import { assess, botMove, colorOf, fromFEN, inCheck, key, kingSq, legal, make, name, outcome, START, teach, type Color, type Lesson, type Move, type State } from "./engine";
import { chessOnline, chessTeach, chessUi } from "./strings";
import s from "./chess.module.css";

/** The board while waiting for an opponent: no pieces at all. */
const BLANK: State = { b: new Array(64).fill(""), turn: "w", castle: "", ep: -1, half: 0, full: 1 };
/** The game as the table server sends it (tables/src/plugins/chess.ts). */
type OnlineG = {
  s: State;
  color: Color;
  last: Move | null;
  check: boolean;
  ply: number;
  /** checkmate, stalemate, fifty, material, repetition, resign, agreed or time */
  end: string | null;
  /** ms left per colour as of `at`; `running` counts down from then (null before Black's first move and once over) */
  clock: { w: number; b: number; running: Color | null; at: number };
  /** a draw offer standing from this player, from the opponent, or none */
  draw: "mine" | "theirs" | null;
};

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const FULL: Record<string, number> = { p: 8, n: 2, b: 2, r: 2, q: 1 };
/** Pieces of `c` no longer on the board (most valuable first), and that side's material. */
function capturedOf(b: string[], c: Color) {
  const left: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  let material = 0;
  for (const p of b) {
    if (!p || colorOf(p) !== c) continue;
    const t = p.toLowerCase();
    if (t in left) left[t]++;
    material += VALUE[t];
  }
  const gone: string[] = [];
  for (const t of ["q", "r", "b", "n", "p"]) for (let k = left[t]; k < FULL[t]; k++) gone.push(c === "w" ? t.toUpperCase() : t);
  return { gone, material };
}

/** A move in standard notation (Nf3, exd5, O-O, e8=Q+, Qh7#). */
function san(s: State, m: Move): string {
  const p = s.b[m.from];
  const t = p.toLowerCase();
  let out: string;
  if (m.castle) out = m.castle === "K" ? "O-O" : "O-O-O";
  else if (t === "p") out = (m.capture ? name(m.from)[0] + "x" : "") + name(m.to) + (m.promo ? "=" + m.promo.toUpperCase() : "");
  else {
    const rivals = legal(s).filter((o) => o.to === m.to && o.from !== m.from && s.b[o.from] === p);
    let dis = "";
    if (rivals.length) {
      const f = name(m.from)[0];
      const r = name(m.from)[1];
      dis = !rivals.some((o) => name(o.from)[0] === f) ? f : !rivals.some((o) => name(o.from)[1] === r) ? r : f + r;
    }
    out = t.toUpperCase() + dis + (m.capture ? "x" : "") + name(m.to);
  }
  const n = make(s, m);
  if (inCheck(n)) out += legal(n).length ? "+" : "#";
  return out;
}

export function Chess({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.chess[locale];
  const xo = chessOnline[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [state, setState] = useState<State>(() => fromFEN(START));
  const [stack, setStack] = useState<State[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [last, setLast] = useState<Move | null>(null);
  const [promo, setPromo] = useState<Move[] | null>(null);
  const [over, setOver] = useState(false);
  const [thinking, setThinking] = useState(false);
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
  /** "Teach me": the suggested move and why; cleared by any move, undo or new game. */
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [teaching, setTeaching] = useState(false);
  const teachId = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ui = chessUi[locale];
  /** The moves so far in standard notation (online: built from the moves the table reports). */
  const [sans, setSans] = useState<string[]>([]);
  /** Turn the board round (offline games; online, black always sits at the bottom). */
  const [flipped, setFlipped] = useState(false);
  /** A piece being dragged: where it came from and where the pointer is, in board pixels. */
  const [drag, setDrag] = useState<{ from: number; x: number; y: number } | null>(null);
  const dragRef = useRef<{ from: number; sx: number; sy: number; moved: boolean; pid: number } | null>(null);
  /** A move made by dropping a piece shows at once; tapped moves and Hops' moves slide across. */
  const dropped = useRef(false);
  const suppressTap = useRef(0);
  /** Right-click arrows and marked squares (desktop), cleared by the next left click or move. */
  const [arrows, setArrows] = useState<{ from: number; to: number }[]>([]);
  const [marks, setMarks] = useState<number[]>([]);
  const rightFrom = useRef<number | null>(null);
  const movesBox = useRef<HTMLDivElement>(null);
  const onlinePrev = useRef<{ s: State; ply: number } | null>(null);
  /** The last move's slide across the board (none when it was dropped there by hand). */
  const [anim, setAnim] = useState<{ m: Move; id: number } | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("chess-easy"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online");
      void table.join(code.toUpperCase());
    }
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    return () => worker.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const reset = useCallback(
    (m: AnyVsMode) => {
      reqId.current++;
      teachId.current++;
      setLesson(null);
      setTeaching(false);
      setMode(m);
      setState(fromFEN(START));
      setStack([]);
      setHistory([]);
      setSel(null);
      setLast(null);
      setPromo(null);
      setOver(false);
      setThinking(false);
      setEnd(null);
      setTally(readTally(`chess-${m}`));
      setSans([]);
      setArrows([]);
      setMarks([]);
      setDrag(null);
      setAnim(null);
      dragRef.current = null;
      onlinePrev.current = null;
      say("idle", m === "2p" ? x.white : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, x.white, o.pickTitle],
  );

  const table = useTable({
    game: "chess",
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
    game: "chess",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("chess-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  const myColor: Color = og?.color ?? "w";
  /** Black sees the board turned round, so their own pieces sit at the bottom. */
  const flip = online ? myColor === "b" : flipped;
  /** Board square to screen square (the same mapping works both ways). */
  const disp = (i: number) => (flip ? 63 - i : i);
  const shown: State = online ? (og?.s ?? BLANK) : state;
  const shownLast = online ? (og?.ply ? og.last : null) : last;

  const centerOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const d = disp(i);
    return { x: b.left - st.left + ((d % 8) + 0.5) * (b.width / 8), y: b.top - st.top + (Math.floor(d / 8) + 0.5) * (b.height / 8) };
  };

  const finish = (n: State, hist: string[]) => {
    const o = outcome(n, hist);
    if (!o.over) return false;
    setOver(true);
    const result: "won" | "lost" | "draw" = o.result === "draw" ? "draw" : mode === "2p" ? "won" : o.result === "w" ? "won" : "lost";
    const r = finishVs("chess", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (mode !== "2p") say("lost", pick(v.hop.lost));
    } else if (result === "lost") {
      sfx.boom();
      say("win", pick(v.hop.win));
    } else say("think", v.drawBody);
    const reason = o.reason === "checkmate" ? x.checkmate : o.reason === "stalemate" ? x.stalemate : v.draw;
    const title = o.result === "draw" ? v.draw : mode === "2p" ? `${x.checkmate}: ${o.result === "w" ? x.white : x.black}` : o.result === "w" ? v.youWin : v.hopWins;
    setTimeout(
      () =>
        setEnd({
          result: mode === "2p" && o.result !== "draw" ? "won" : result,
          title,
          body: `${reason}. ${result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody}`,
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

  const apply = (m: Move, by: "human" | "hop") => {
    const n = make(state, m);
    const hist = [...history, key(n)];
    setSans((l) => [...l, san(state, m)]);
    setArrows([]);
    setMarks([]);
    setAnim(dropped.current ? null : { m, id: Date.now() });
    dropped.current = false;
    setStack((st) => [...st, state]);
    setState(n);
    setHistory(hist);
    setLast(m);
    setSel(null);
    teachId.current++;
    setLesson(null);
    setTeaching(false);
    const pt = centerOf(m.to);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      sfx.cascade(6);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, by === "hop" ? "#5FD8F0" : "#C8F53B");
      sfx.pop(by === "hop" ? 5 : 2);
      haptic(8);
    }
    if (finish(n, hist)) return;
    const check = inCheck(n);
    if (mode === "2p") say(check ? "nervous" : "idle", check ? x.check : n.turn === "w" ? x.white : x.black);
    else if (by === "human") {
      if (check) say("nervous", x.check);
      else if (m.capture) say("nervous", pick(v.hop.nervous));
    } else {
      if (check) say("happy", x.check);
      else if (m.capture) say("happy", pick(v.hop.happy));
      else say("idle", v.yourTurn);
    }
  };

  // keep the newest move in view
  useEffect(() => {
    const el = movesBox.current;
    if (el) el.scrollTo({ left: el.scrollWidth, top: el.scrollHeight });
  }, [sans]);

  // Hops plays black
  useEffect(() => {
    if (mode === "2p" || mode === "online" || state.turn !== "b" || over) return;
    setThinking(true);
    say("think", pick(v.hop.think));
    const id = ++reqId.current;
    const level = mode as "easy" | "medium" | "hard";
    const started = Date.now();
    const done = (m: Move) => {
      if (id !== reqId.current) return;
      const wait = Math.max(0, 450 - (Date.now() - started));
      setTimeout(() => {
        if (id !== reqId.current) return;
        setThinking(false);
        apply(m, "hop");
      }, wait);
    };
    const w = worker.current;
    if (w) {
      const onMsg = (e: MessageEvent<{ id: number; move: Move }>) => {
        if (e.data.id === id) {
          w.removeEventListener("message", onMsg);
          done(e.data.move);
        }
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, state, level });
    } else setTimeout(() => done(botMove(state, level)), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, mode, over]);

  // ---- online: the table owns the board; splash and sound for each new move ----
  const seenPly = useRef("");
  useEffect(() => {
    if (!online || !og || !round.view) return;
    const k = `${round.view.round}:${og.ply}`;
    if (k === seenPly.current) return;
    const fresh = seenPly.current !== "";
    seenPly.current = k;
    setSel(null);
    setPromo(null);
    const m = og.last;
    const prev = onlinePrev.current;
    if (!og.ply) setSans([]);
    else if (m && prev && prev.ply === og.ply - 1) setSans((l) => [...l, san(prev.s, m)]);
    else if (prev?.ply !== og.ply) setSans([]);
    onlinePrev.current = { s: og.s, ply: og.ply };
    if (!fresh || !m || !og.ply) return;
    setArrows([]);
    setMarks([]);
    setAnim(dropped.current ? null : { m, id: Date.now() });
    dropped.current = false;
    const mine = colorOf(og.s.b[m.to]) === myColor;
    const pt = centerOf(m.to);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      sfx.cascade(6);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, mine ? "#C8F53B" : "#5FD8F0");
      sfx.pop(mine ? 2 : 5);
      haptic(8);
    }
    if (og.check && !og.end && round.view.status === "playing") say("nervous", x.check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, round.view?.round]);

  // a new round: say which colour you have
  useEffect(() => {
    if (!online || !og || round.view?.status !== "playing" || og.ply !== 0) return;
    say(myColor === "w" ? "idle" : "think", myColor === "w" ? xo.youWhite : xo.youBlack);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, round.view?.round, round.view?.status, myColor]);

  const myTurn = online ? round.myTurn && !!og && shown.turn === myColor : !over && !thinking && (mode === "2p" || state.turn === "w");
  const moves = myTurn ? legal(shown) : [];
  const targets = sel !== null ? moves.filter((m) => m.from === sel) : [];

  /** Play a move: online it goes to the table, which sends the new board back. */
  const choose = (m: Move) => {
    if (online) {
      table.send({ t: "move", m: { from: m.from, to: m.to, ...(m.promo ? { promo: m.promo } : {}) } });
      setSel(null);
      sfx.tap();
    } else apply(m, "human");
  };

  const tap = (i: number) => {
    unlock();
    // the click that ends a drag isn't a tap
    if (Date.now() - suppressTap.current < 80) return;
    if (arrows.length || marks.length) {
      setArrows([]);
      setMarks([]);
    }
    if (!myTurn) return;
    const p = shown.b[i];
    if (sel !== null) {
      const opts = targets.filter((m) => m.to === i);
      if (opts.length > 1) {
        setPromo(opts);
        return;
      }
      if (opts.length === 1) {
        choose(opts[0]);
        return;
      }
    }
    if (p && colorOf(p) === shown.turn && moves.some((m) => m.from === i)) {
      setSel(i === sel ? null : i);
      sfx.tap();
    } else setSel(null);
  };

  /** The board square (board index) under a point on screen, or -1. */
  const squareAt = (cx: number, cy: number) => {
    const r = boardRef.current?.getBoundingClientRect();
    if (!r) return -1;
    const col = Math.floor(((cx - r.left) / r.width) * 8);
    const row = Math.floor(((cy - r.top) / r.height) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
    return disp(row * 8 + col);
  };

  // Drag a piece to its square (the familiar way), or tap it and then the square: both work.
  const onBoardDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button === 2) {
      rightFrom.current = squareAt(e.clientX, e.clientY);
      return;
    }
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (!myTurn || promo) return;
    const i = squareAt(e.clientX, e.clientY);
    if (i < 0 || !moves.some((m) => m.from === i)) return;
    dragRef.current = { from: i, sx: e.clientX, sy: e.clientY, moved: false, pid: e.pointerId };
  };
  const onBoardMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pid !== e.pointerId) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
      d.moved = true;
      unlock();
      boardRef.current?.setPointerCapture(e.pointerId);
      setSel(d.from);
    }
    const r = boardRef.current!.getBoundingClientRect();
    setDrag({ from: d.from, x: e.clientX - r.left, y: e.clientY - r.top });
  };
  const onBoardUp = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button === 2) {
      const a = rightFrom.current;
      rightFrom.current = null;
      const b = squareAt(e.clientX, e.clientY);
      if (a === null || a < 0 || b < 0) return;
      if (a === b) setMarks((l) => (l.includes(a) ? l.filter((q) => q !== a) : [...l, a]));
      else setArrows((l) => (l.some((x) => x.from === a && x.to === b) ? l.filter((x) => !(x.from === a && x.to === b)) : [...l, { from: a, to: b }]));
      return;
    }
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || d.pid !== e.pointerId || !d.moved) return;
    setDrag(null);
    suppressTap.current = Date.now();
    const to = squareAt(e.clientX, e.clientY);
    const opts = moves.filter((m) => m.from === d.from && m.to === to);
    if (opts.length > 1) {
      setPromo(opts);
      return;
    }
    if (opts.length === 1) {
      dropped.current = true;
      choose(opts[0]);
      return;
    }
    // dropped somewhere it can't go: the piece goes back and stays picked
    if (to !== d.from) sfx.unflag();
  };

  const undo = () => {
    if (!stack.length || over || thinking) return;
    const back = mode === "2p" ? 1 : state.turn === "w" ? 2 : 1;
    const n = Math.min(back, stack.length);
    const prev = stack[stack.length - n];
    reqId.current++;
    setStack(stack.slice(0, stack.length - n));
    setHistory(history.slice(0, history.length - n));
    setSans((l) => l.slice(0, Math.max(0, l.length - n)));
    setAnim(null);
    setArrows([]);
    setMarks([]);
    setState(prev);
    setLast(null);
    setSel(null);
    teachId.current++;
    setLesson(null);
    setTeaching(false);
    sfx.unflag();
  };

  // "Teach me" (solo games against Hops only): the bot worker searches, Hops points at the move and says why.
  const canTeach = !online && mode !== "2p" && myTurn && !promo;
  const showLesson = (l: Lesson | null) => {
    setTeaching(false);
    if (!l) return;
    const text = chessTeach[locale](l);
    setLesson({ ...l, text });
    setSel(l.move.from);
    say("think", text);
    sfx.flag();
  };
  const useTeach = () => {
    unlock();
    if (!canTeach || teaching) return;
    const id = ++teachId.current;
    const w = worker.current;
    if (!w) {
      showLesson(teach(state));
      return;
    }
    setTeaching(true);
    say("think", pick(v.hop.think));
    const onMsg = (e: MessageEvent<{ id: number; lesson?: Lesson | null }>) => {
      if (e.data.id !== -id || e.data.lesson === undefined) return;
      w.removeEventListener("message", onMsg);
      if (id === teachId.current) showLesson(e.data.lesson);
    };
    w.addEventListener("message", onMsg);
    w.postMessage({ id: -id, kind: "teach", state });
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const checkSq = online ? (og?.check ? kingSq(shown.b, shown.turn) : -1) : inCheck(state) ? kingSq(state.b, state.turn) : -1;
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
        ? state.turn === "w"
          ? x.white
          : x.black
        : state.turn === "w"
          ? v.yourTurn
          : v.hopTurn;
  // seat colours for the bar: whoever has white this round shows ivory
  const seat0White = !rv || (rv.you === 0) === (myColor === "w");
  const seatColors = seat0White ? ["#f3ead2", "#1d3566"] : ["#1d3566", "#f3ead2"];

  // ---- the frame around the board: player bars, the evaluation bar, the move list, slides ----
  const showEval = !online && mode !== "2p";
  const evalScore = useMemo(() => {
    if (!showEval) return 0;
    const o = outcome(state, history);
    if (o.over) return o.result === "draw" ? 0 : o.result === "w" ? 99 : -99;
    return assess(state);
  }, [showEval, state, history]);
  const evalText = Math.abs(evalScore) >= 99 ? (evalScore > 0 ? "1-0" : "0-1") : `${evalScore >= 0 ? "+" : "−"}${Math.abs(evalScore).toFixed(1)}`;
  /** White's share of the bar: a soft curve so a pawn or two shows but nothing ever fills it before mate. */
  const whiteShare = Math.abs(evalScore) >= 99 ? (evalScore > 0 ? 100 : 0) : Math.round(50 + 45 * Math.tanh(evalScore / 5));

  const top: Color = flip ? "w" : "b";
  const bottom: Color = flip ? "b" : "w";
  const bar = (who: Color) => {
    const other: Color = who === "w" ? "b" : "w";
    const mine = capturedOf(shown.b, who);
    const theirs = capturedOf(shown.b, other);
    const lead = mine.material - theirs.material;
    let label: string;
    let sub = "";
    if (online) {
      const seat = rv ? (who === myColor ? rv.you : 1 - rv.you) : null;
      label = rv ? round.nameOf(seat) || (who === "w" ? x.white : x.black) : who === "w" ? x.white : x.black;
    } else if (mode === "2p") label = who === "w" ? x.white : x.black;
    else if (who === "w") label = ui.you;
    else {
      label = "Hops";
      sub = mode === "easy" ? c.easy : mode === "medium" ? c.medium : c.hard;
    }
    const active = !over && !end && shown.turn === who && (!online || rv?.status === "playing");
    const busy = active && ((!online && mode !== "2p" && who === "b" && thinking) || (online && who !== myColor));
    return (
      <div key={who} className={`${s.player} ${active ? s.playerOn : ""}`} style={{ gridArea: who === top ? "top" : "bot" }}>
        <span className={`${s.avatar} ${who === "w" ? s.avatarW : s.avatarB}`} aria-hidden="true">
          <Piece p={who === "w" ? "K" : "k"} />
        </span>
        <span className={s.pName}>
          <span className={s.pLine}>
            <b>{label}</b>
            {sub && <small>{sub}</small>}
          </span>
          <span className={s.taken} aria-hidden="true">
            {theirs.gone.map((g, k) => (
              <span key={k} className={s.takenPc}>
                <Piece p={g} />
              </span>
            ))}
            {lead > 0 && <em>+{lead}</em>}
          </span>
        </span>
        {busy && <span className={s.dots} aria-hidden="true"><i /><i /><i /></span>}
      </div>
    );
  };

  /** The piece on board square `i` slides in from where it was (the last move, and the rook when castling). */
  const slideFor = (i: number) => {
    if (!anim || drag) return null;
    const m = anim.m;
    let from = -1;
    if (m.to === i) from = m.from;
    else if (m.castle) {
      const rookFrom = m.castle === "K" ? m.to + 1 : m.to - 2;
      const rookTo = m.castle === "K" ? m.to - 1 : m.to + 1;
      if (i === rookTo) from = rookFrom;
    }
    if (from < 0) return null;
    const a = disp(from);
    const b = disp(i);
    return { dx: (a % 8) - (b % 8), dy: Math.floor(a / 8) - Math.floor(b / 8), id: anim.id };
  };

  return (
    <GameShell
      locale={locale}
      scene="chess"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenPly.current = "";
        reset(m as AnyVsMode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={`${sh.turnDot} ${shown.turn === "w" ? s.dotW : s.dotB}`} />
            {turnLabel || "—"}
          </span>
          <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={online || mode === "2p" ? null : (lesson?.text ?? null)}
      teach={!online && mode !== "2p" ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="chess" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={seatColors} />
        ) : (
        <div className={sh.controls}>
          <button type="button" className={sh.btn} onClick={undo} disabled={!stack.length || over || thinking || mode === "hard"}>
            ↶ {v.undo}
          </button>
          <button type="button" className={sh.btn} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
            ⇅ {ui.flip}
          </button>
          <button type="button" className={sh.btn} onClick={() => reset(mode)}>
            {c.newGame}
          </button>
        </div>
        )
      }
    >
      <PieceDefs />
      <div className={s.layout}>
        {showEval && (
          <div className={`${s.evalBar} ${flip ? s.evalFlip : ""}`} role="img" aria-label={ui.evalBar(evalText)}>
            <span className={s.evalBlack} style={{ flexGrow: 100 - whiteShare }} />
            <span className={s.evalWhite} style={{ flexGrow: whiteShare }} />
            <b className={(evalScore >= 0) !== flip ? s.evalLow : s.evalHigh} style={{ color: evalScore >= 0 ? "#14303a" : "#eef6ee" }}>
              {evalText}
            </b>
          </div>
        )}
        {bar(top)}
          <div className={s.boardWrap}>
            <div
              ref={boardRef}
              className={`${s.board} ${drag ? s.dragging : ""}`}
              role="grid"
              aria-label="Chess"
              onPointerDown={onBoardDown}
              onPointerMove={onBoardMove}
              onPointerUp={onBoardUp}
              onPointerCancel={() => {
                dragRef.current = null;
                setDrag(null);
              }}
              onContextMenu={(e) => e.preventDefault()}
            >
              {shown.b.map((_, d) => {
                const i = disp(d);
                const p = shown.b[i];
                const dark = (Math.floor(i / 8) + (i % 8)) % 2 === 1;
                const target = targets.find((m) => m.to === i);
                const slide = slideFor(i);
                return (
                  <button
                    key={i}
                    type="button"
                    role="gridcell"
                    aria-label={`${name(i)} ${p || ""}`}
                    className={`${s.sq} ${dark ? s.dark : s.light} ${sel === i ? s.sel : ""} ${shownLast && (shownLast.from === i || shownLast.to === i) ? s.last : ""} ${marks.includes(i) ? s.mark : ""} ${lesson && !online && lesson.move.from === i ? s.teachSrc : ""} ${lesson && !online && lesson.move.to === i ? s.teachTo : ""}`}
                    onClick={() => tap(i)}
                  >
                    {checkSq === i && <span className={s.check} />}
                    {d % 8 === 0 && <span className={s.rankLbl}>{8 - Math.floor(i / 8)}</span>}
                    {d >= 56 && <span className={s.fileLbl}>{String.fromCharCode(97 + (i % 8))}</span>}
                    {p && (
                      <span
                        key={slide ? `${i}-${slide.id}` : `${i}${p}`}
                        className={`${s.pc} ${slide ? s.slide : ""} ${drag?.from === i ? s.lifted : ""}`}
                        style={slide ? ({ "--fx": `${slide.dx * 100}%`, "--fy": `${slide.dy * 100}%` } as CSSProperties) : undefined}
                      >
                        <Piece p={p} />
                      </span>
                    )}
                    {target && <span className={target.capture ? s.ring : s.dot} />}
                  </button>
                );
              })}
              {(arrows.length > 0 || (lesson && !online)) && (
                <svg className={s.arrows} viewBox="0 0 800 800" aria-hidden="true">
                  {arrows.map((a) => (
                    <Arrow key={`${a.from}-${a.to}`} from={disp(a.from)} to={disp(a.to)} color="#1fd1c1" />
                  ))}
                  {lesson && !online && <Arrow from={disp(lesson.move.from)} to={disp(lesson.move.to)} color="#ff8a3d" />}
                </svg>
              )}
              {drag && (
                <span className={s.ghost} style={{ left: drag.x, top: drag.y }}>
                  <Piece p={shown.b[drag.from]} />
                </span>
              )}
              {promo && (
                <div className={s.promo} role="dialog" aria-label={x.promote}>
                  <p>{x.promote}</p>
                  <div>
                    {promo.map((m) => (
                      <button
                        key={m.promo}
                        type="button"
                        onClick={() => {
                          setPromo(null);
                          choose(m);
                        }}
                      >
                        <Piece p={m.promo!} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        {bar(bottom)}
        <div ref={movesBox} className={`${s.moves} ${sans.length ? "" : s.movesEmpty}`} aria-label={ui.moves}>
            {sans.length === 0 ? (
              <span className={s.noMoves}>{ui.moves}</span>
            ) : (
              sans.map((m, k) => (
                <span key={k} className={s.mv}>
                  {k % 2 === 0 && <i>{k / 2 + 1}.</i>}
                  <b className={k === sans.length - 1 ? s.mvNow : undefined}>{m}</b>
                </span>
              ))
            )}
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- Pieces: an original glossy Staunton-style set, ivory and deep navy ---------------- */

const BASE = "M22 80 Q22 74 30 73 H70 Q78 74 78 80 V84 Q78 89 72 89 H28 Q22 89 22 84 Z";
const collar = (y: number, w = 16) => `M${50 - w} ${y} H${50 + w} Q${52 + w} ${y + 3} ${50 + w} ${y + 6} H${50 - w} Q${48 - w} ${y + 3} ${50 - w} ${y} Z`;
const SHAPES: Record<string, string[]> = {
  p: [
    "M50 14 C58 14 63 20 63 27 C63 33 59 37 55 39 L56 42 H44 L45 39 C41 37 37 33 37 27 C37 20 42 14 50 14 Z",
    collar(41, 11),
    "M43 47 C44 56 38 64 31 72 H69 C62 64 56 56 57 47 Z",
    BASE,
  ],
  r: [
    "M28 16 H37 V23 H45 V16 H55 V23 H63 V16 H72 V31 Q72 34 68 35 H32 Q28 34 28 31 Z",
    "M34 35 H66 L63 40 H37 Z",
    "M37 40 H63 L62 64 Q64 68 68 72 H32 Q36 68 38 64 Z",
    BASE,
  ],
  n: ["M33 72 C31 62 35 55 43 49 C38 49 33 52 28 52 C23 51 22 46 25 42 C31 34 37 28 41 22 C43 16 49 11 55 10 L57 15 C66 18 73 27 74 40 C75 52 70 62 68 72 Z", BASE],
  b: [
    "M50 6 C54 6 56 9 56 12 C56 15 54 17 50 17 C46 17 44 15 44 12 C44 9 46 6 50 6 Z",
    "M50 17 C61 24 66 34 64 43 C63 50 59 53 57 55 H43 C41 53 37 50 36 43 C34 34 39 24 50 17 Z",
    collar(55, 13),
    "M41 61 C43 66 39 69 33 72 H67 C61 69 57 66 59 61 Z",
    BASE,
  ],
  q: ["M24 26 L33 52 H67 L76 26 L64 40 L57 20 L50 39 L43 20 L36 40 Z", collar(52, 16), "M38 58 C40 64 36 68 30 72 H70 C64 68 60 64 62 58 Z", BASE],
  k: [
    "M46.5 6 H53.5 V12 H59 V18 H53.5 V24 H46.5 V18 H41 V12 H46.5 Z",
    "M50 24 C60 24 68 29 68 37 C68 44 63 49 60 53 H40 C37 49 32 44 32 37 C32 29 40 24 50 24 Z",
    collar(53, 15),
    "M39 59 C41 65 37 68 31 72 H69 C63 68 59 65 61 59 Z",
    BASE,
  ],
};
const GLOSS: Record<string, string> = { p: "M44 20 Q41 26 44 32", r: "M33 20 V30", n: "M44 24 Q37 32 31 42", b: "M45 26 Q40 34 41 44", q: "M36 46 L32 36", k: "M40 31 Q36 37 39 45" };
const QUEEN_BALLS: [number, number][] = [[24, 25], [43, 19], [57, 19], [76, 25]];

/** The gradients every piece uses, drawn once per page. */
function PieceDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="gl-pw" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f2ead6" />
          <stop offset="1" stopColor="#cdbf9b" />
        </linearGradient>
        <linearGradient id="gl-pb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a5872" />
          <stop offset=".5" stopColor="#1f2838" />
          <stop offset="1" stopColor="#0b111c" />
        </linearGradient>
        <radialGradient id="gl-psh" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const Piece = memo(function Piece({ p }: { p: string }) {
  const white = p === p.toUpperCase();
  const t = p.toLowerCase();
  const fill = white ? "url(#gl-pw)" : "url(#gl-pb)";
  const stroke = white ? "#5c4a2c" : "#05080f";
  const hl = white ? "#ffffff" : "#9fb4d8";
  return (
    <svg viewBox="0 0 100 100" className={s.piece} aria-hidden="true">
      <ellipse cx="50" cy="90" rx="30" ry="5" fill="url(#gl-psh)" />
      {SHAPES[t].map((d, k) => (
        <path key={k} d={d} fill={fill} stroke={stroke} strokeWidth="2.6" strokeLinejoin="round" />
      ))}
      {t === "q" && QUEEN_BALLS.map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r="4.5" fill={fill} stroke={stroke} strokeWidth="2.4" />)}
      <path d={GLOSS[t]} stroke={hl} strokeOpacity={white ? 0.85 : 0.55} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M30 79 H70" stroke={hl} strokeOpacity={white ? 0.6 : 0.3} strokeWidth="2" strokeLinecap="round" />
      {t === "n" && (
        <>
          <circle cx="55" cy="26" r="2.6" fill={white ? "#2b2217" : "#c8f53b"} />
          <path d="M57 15 C64 22 66 34 64 46" stroke={stroke} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M30 46 L34 44" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {t === "b" && <path d="M54 26 L46 38" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />}
    </svg>
  );
});

/** An arrow between two screen squares (0–63) on the board's 800×800 overlay. */
function Arrow({ from, to, color }: { from: number; to: number; color: string }) {
  const x1 = (from % 8) * 100 + 50;
  const y1 = Math.floor(from / 8) * 100 + 50;
  const x2 = (to % 8) * 100 + 50;
  const y2 = Math.floor(to / 8) * 100 + 50;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = 34;
  const ex = x2 - ux * head;
  const ey = y2 - uy * head;
  const sx = x1 + ux * 22;
  const sy = y1 + uy * 22;
  const px = -uy * 22;
  const py = ux * 22;
  return (
    <g opacity=".82">
      <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={color} strokeWidth="18" strokeLinecap="round" />
      <path d={`M${x2 - ux * 6} ${y2 - uy * 6} L${ex + px} ${ey + py} L${ex - px} ${ey - py} Z`} fill={color} stroke={color} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}
