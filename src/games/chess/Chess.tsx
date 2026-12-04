"use client";

import { gameName } from "@/lib/gameNames";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { ChessStart } from "./ChessStart";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { analyse, assess, botMove, colorOf, explain, fromFEN, inCheck, key, kingSq, legal, make, name, outcome, START, teach, type Color, type Lesson, type Move, type State } from "./engine";
import { chessOnline, chessTeach, chessUi, chessWhy } from "./strings";
import { stockfishReview, type SfEval } from "./stockfish";
import { reasonFor } from "./why";
import { inBook, openingName } from "./openings";
import { chessSfx } from "./sounds";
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
  /** the table's time control, ms (older tables don't send it) */
  tc?: { base: number; inc: number };
  /** a draw offer standing from this player, from the opponent, or none */
  draw: "mine" | "theirs" | null;
};

/** Clock choices for games on this device: none, 3 + 2, 5 minutes, 10 minutes. */
const TCS: ({ base: number; inc: number } | null)[] = [null, { base: 180_000, inc: 2000 }, { base: 300_000, inc: 0 }, { base: 600_000, inc: 0 }];
const fullClock = (t: number) => ({ w: TCS[t]?.base ?? 0, b: TCS[t]?.base ?? 0, at: 0 });
/** 9:41, or 0:08.4 under twenty seconds. */
function fmtClock(ms: number) {
  const t = Math.max(0, ms);
  if (t < 20_000) return `0:${String(Math.floor(t / 1000)).padStart(2, "0")}.${Math.floor((t % 1000) / 100)}`;
  const sec = Math.ceil(t / 1000);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

type Grade = "best" | "good" | "inaccuracy" | "mistake" | "blunder";
const GRADE_MARK: Record<Grade, string> = { best: "★", good: "✓", inaccuracy: "?!", mistake: "?", blunder: "??" };
const bad = (g: Grade) => g === "inaccuracy" || g === "mistake" || g === "blunder";
type Ending = { result: "w" | "b" | "draw"; reason: "checkmate" | "stalemate" | "fifty" | "material" | "repetition" | "resign" | "agreed" | "time" };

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

const SAVE = "gl-chess-save";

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
  /** The game so far: every position and the move that led to it (index 0: the start). Online, `lineBase`
   *  numbers the first one when the game was joined midway. */
  const [line, setLine] = useState<{ s: State; m: Move | null; san: string }[]>(() => [{ s: fromFEN(START), m: null, san: "" }]);
  const [lineBase, setLineBase] = useState(0);
  const lineRef = useRef(line);
  lineRef.current = line;
  const sans = useMemo(() => line.slice(1).map((p) => p.san), [line]);
  /** Looking back at an earlier position (null: the live one). */
  const [viewPly, setViewPly] = useState<number | null>(null);
  /** A move queued while the other side thinks, played the moment it's this side's turn (if still legal). */
  const [premove, setPremove] = useState<{ from: number; to: number } | null>(null);
  /** Clock for games on this device (index into TCS, 0 = none, remembered), and the time left. */
  const [tc, setTc] = useState(0);
  const [clock, setClock] = useState(() => fullClock(0));
  const [now, setNow] = useState(0);
  const lowWarned = useRef(false);
  /** Resigning takes a second tap; a 2-player draw offer waits for the other player's answer. */
  const [resignArmed, setResignArmed] = useState(false);
  const [drawAsk, setDrawAsk] = useState<Color | null>(null);
  const drawTriedAt = useRef(-99);
  const onlineOffered = useRef(false);
  /** Game review: Hops' look at every position (best move and score), filled in as he goes. */
  const [review, setReview] = useState<{ pct: number; evals: SfEval[] | null } | null>(null);
  const reviewId = useRef(0);
  /** When the table last reported the clocks (online), to count down between reports. */
  const clockSeen = useRef(0);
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
    } else resumeSaved();
    try {
      const t = Number(localStorage.getItem("gl-chess-clock"));
      if (t > 0 && t < TCS.length) {
        setTc(t);
        setClock(fullClock(t));
      }
    } catch {}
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

  // An unfinished game against Hops or on one device comes back on the next visit (28 Nov 2026: most chess rounds were left
  // part way; a game is long). Only untimed games: a clock can't be paused fairly. Kept as the moves from the start.
  const resumeSaved = () => {
    let sv: { m: AnyVsMode; mv: [number, number, string?][] } | null = null;
    try {
      sv = JSON.parse(localStorage.getItem(SAVE) || "null");
    } catch {
      sv = null;
    }
    if (!sv || !Array.isArray(sv.mv) || !sv.mv.length || sv.m === "online") return;
    let st = fromFEN(START);
    const ln: { s: State; m: Move | null; san: string }[] = [{ s: st, m: null, san: "" }];
    const stk: State[] = [];
    const hist: string[] = [];
    for (const [f, t, pr] of sv.mv) {
      const m = legal(st).find((x) => x.from === f && x.to === t && (x.promo ?? "") === (pr ?? ""));
      if (!m) return;
      const n = make(st, m);
      ln.push({ s: n, m, san: san(st, m) });
      stk.push(st);
      hist.push(key(n));
      st = n;
    }
    if (outcome(st, hist).over) return;
    setMode(sv.m);
    setTally(readTally(`chess-${sv.m}`));
    setState(st);
    setStack(stk);
    setHistory(hist);
    setLine(ln);
    setLast(ln[ln.length - 1].m);
    try {
      localStorage.setItem("gl-room-pick-chess", sv.m);
    } catch {
      /* not kept */
    }
  };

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
      setLine([{ s: fromFEN(START), m: null, san: "" }]);
      setLineBase(0);
      setViewPly(null);
      setPremove(null);
      setClock(fullClock(tc));
      lowWarned.current = false;
      setResignArmed(false);
      setDrawAsk(null);
      drawTriedAt.current = -99;
      reviewId.current++;
      setReview(null);
      setArrows([]);
      setMarks([]);
      setDrag(null);
      setAnim(null);
      dragRef.current = null;
      onlinePrev.current = null;
      say("idle", m === "2p" ? x.white : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, x.white, o.pickTitle, tc],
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
  useEffect(() => {
    try {
      if (online || over || tc !== 0 || line.length < 2) localStorage.removeItem(SAVE);
      else localStorage.setItem(SAVE, JSON.stringify({ m: mode, mv: line.slice(1).map((e) => (e.m!.promo ? [e.m!.from, e.m!.to, e.m!.promo] : [e.m!.from, e.m!.to])) }));
    } catch {
      /* storage blocked */
    }
  }, [line, mode, over, online, tc]);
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
    setEnd: (e) => onlineEnd(e),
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

  /** The game is over (checkmate, a draw by the rules, a resignation, an agreed draw or a flag): result, Hops and the end card. */
  const endGame = (o: Ending) => {
    setOver(true);
    setThinking(false);
    reqId.current++;
    setPremove(null);
    setDrawAsk(null);
    setResignArmed(false);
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
    const colour = (c: Color) => (c === "w" ? x.white : x.black);
    const loser: Color = o.result === "w" ? "b" : "w";
    const reason =
      o.reason === "checkmate"
        ? x.checkmate
        : o.reason === "stalemate"
          ? x.stalemate
          : o.reason === "resign"
            ? mode === "2p"
              ? ui.resigned(colour(loser))
              : ui.youResigned
            : o.reason === "agreed"
              ? ui.drawAgreed
              : o.reason === "time"
                ? mode === "2p"
                  ? ui.outOfTime(colour(loser))
                  : loser === "w"
                    ? ui.youOutOfTime
                    : ui.outOfTime("Hops")
                : v.draw;
    const title = o.result === "draw" ? v.draw : mode === "2p" ? ui.wins(colour(o.result)) : o.result === "w" ? v.youWin : v.hopWins;
    setTimeout(
      () =>
        setEnd({
          result: mode === "2p" && o.result !== "draw" ? "won" : result,
          title,
          body: `${reason}. ${result === "won" ? (mode === "2p" ? "" : v.winBody) : result === "lost" ? v.loseBody : v.drawBody}`.trim(),
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: v.draws, value: String(r.tally.d) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
          secondary: lineRef.current.length > 2 ? { label: ui.review, onClick: () => startReview() } : undefined,
        }),
      o.reason === "checkmate" ? 1300 : 600,
    );
  };
  const finish = (n: State, hist: string[]) => {
    const o = outcome(n, hist);
    if (!o.over) return false;
    endGame(o);
    return true;
  };

  /** The sound for a move: castle, promotion, check, capture or a plain move. */
  const moveSound = (m: Move, check: boolean) => {
    if (check) chessSfx.check();
    else if (m.promo) chessSfx.promote();
    else if (m.castle) chessSfx.castle();
    else if (m.capture) chessSfx.capture();
    else chessSfx.move();
  };

  const apply = (m: Move, by: "human" | "hop") => {
    const n = make(state, m);
    const hist = [...history, key(n)];
    const plies = line.length - 1;
    const t = TCS[tc];
    if (t) {
      const at = Date.now();
      const mover = state.turn;
      // the clocks start once both sides have moved; then each move takes the time used and adds the increment
      setClock((ck) => (plies < 1 ? ck : plies === 1 ? { ...ck, at } : { ...ck, [mover]: ck[mover] - (at - ck.at) + t.inc, at }));
    }
    setLine((l) => [...l, { s: n, m, san: san(state, m) }]);
    setViewPly(null);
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
    const check = inCheck(n);
    moveSound(m, check);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, by === "hop" ? "#C9A06A" : "#E2B464");
      haptic(8);
    }
    if (finish(n, hist)) return;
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
    if (!og.ply) {
      setLine([{ s: og.s, m: null, san: "" }]);
      setLineBase(0);
      reviewId.current++;
      setReview(null);
      setViewPly(null);
    } else if (m && prev && prev.ply === og.ply - 1) setLine((l) => [...l, { s: og.s, m, san: san(prev.s, m) }]);
    else if (prev?.ply !== og.ply) {
      // joined (or came back) midway: the list starts here
      setLine([{ s: og.s, m: og.last, san: "" }]);
      setLineBase(og.ply);
      reviewId.current++;
      setReview(null);
      setViewPly(null);
    }
    onlinePrev.current = { s: og.s, ply: og.ply };
    if (!fresh || !m || !og.ply) return;
    setViewPly(null);
    setArrows([]);
    setMarks([]);
    setAnim(dropped.current ? null : { m, id: Date.now() });
    dropped.current = false;
    const mine = colorOf(og.s.b[m.to]) === myColor;
    const pt = centerOf(m.to);
    moveSound(m, og.check);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, mine ? "#E2B464" : "#C9A06A");
      haptic(8);
    }
    if (og.check && !og.end && round.view.status === "playing") say("nervous", x.check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, round.view?.round]);

  // a new round: say which colour you have
  useEffect(() => {
    if (!online || !og || round.view?.status !== "playing" || og.ply !== 0) return;
    const tcAbout = og.tc ? o.opt.tc.about(og.tc.base / 60000, og.tc.inc / 1000) : "";
    say(myColor === "w" ? "idle" : "think", `${myColor === "w" ? xo.youWhite : xo.youBlack}${tcAbout ? ` ${o.opt.tc.label}: ${tcAbout}.` : ""}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, round.view?.round, round.view?.status, myColor]);

  /** Looking back at an earlier move, or reviewing the game: the board is read-only. */
  const atPly = Math.min(viewPly ?? line.length - 1, line.length - 1);
  const browsing = !!review || (viewPly !== null && viewPly < line.length - 1);
  const myTurn =
    !browsing && (online ? round.myTurn && !!og && shown.turn === myColor : !over && !thinking && (mode === "2p" || state.turn === "w"));
  const moves = myTurn ? legal(shown) : [];
  /** Premoves: against Hops or online, while the other side is to move. */
  const meColor: Color = online ? myColor : "w";
  const canPremove =
    !browsing &&
    !promo &&
    (online ? !!og && round.view?.status === "playing" && shown.turn !== myColor : mode !== "2p" && !over && state.turn === "b");
  const preMoves = useMemo(() => (canPremove ? legal({ ...shown, turn: meColor, ep: -1 }) : []), [canPremove, shown, meColor]);
  const pool = myTurn ? moves : preMoves;
  const targets = sel !== null ? pool.filter((m) => m.from === sel) : [];

  // the queued premove plays the moment it's this side's turn, if it's legal then
  useEffect(() => {
    if (!premove || !myTurn) return;
    const opts = moves.filter((m) => m.from === premove.from && m.to === premove.to);
    setPremove(null);
    if (!opts.length) return;
    choose(opts.find((m) => !m.promo || m.promo.toLowerCase() === "q") ?? opts[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myTurn, shown]);
  /** Queue a premove (a later one replaces it). */
  const queue = (from: number, to: number) => {
    setPremove({ from, to });
    setSel(null);
    chessSfx.premove();
  };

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
    if (review) return;
    // looking back at an earlier move: a tap on the board returns to the game
    if (browsing) {
      goTo(line.length - 1);
      return;
    }
    if (arrows.length || marks.length) {
      setArrows([]);
      setMarks([]);
    }
    if (!myTurn && !canPremove) return;
    const p = shown.b[i];
    if (sel !== null) {
      const opts = targets.filter((m) => m.to === i);
      if (opts.length && !myTurn) {
        queue(sel, i);
        return;
      }
      if (opts.length > 1) {
        setPromo(opts);
        return;
      }
      if (opts.length === 1) {
        choose(opts[0]);
        return;
      }
    }
    if (premove && !myTurn) setPremove(null);
    if (p && colorOf(p) === (myTurn ? shown.turn : meColor) && pool.some((m) => m.from === i)) {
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
    if ((!myTurn && !canPremove) || promo) return;
    const i = squareAt(e.clientX, e.clientY);
    if (i < 0 || !pool.some((m) => m.from === i)) return;
    dragRef.current = { from: i, sx: e.clientX, sy: e.clientY, moved: false, pid: e.pointerId };
  };
  const onBoardMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pid !== e.pointerId) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
      d.moved = true;
      // the last move's slide has played: drop it, or the piece would slide in again when this drag ends
      setAnim(null);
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
      // a right-click takes a queued premove back
      if (premove) {
        setPremove(null);
        return;
      }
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
    const opts = pool.filter((m) => m.from === d.from && m.to === to);
    if (opts.length && !myTurn) {
      queue(d.from, to);
      return;
    }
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
    if (to !== d.from) chessSfx.illegal();
  };

  const undo = () => {
    if (!stack.length || over || thinking) return;
    const back = mode === "2p" ? 1 : state.turn === "w" ? 2 : 1;
    const n = Math.min(back, stack.length);
    const prev = stack[stack.length - n];
    reqId.current++;
    setStack(stack.slice(0, stack.length - n));
    setHistory(history.slice(0, history.length - n));
    setLine((l) => l.slice(0, Math.max(1, l.length - n)));
    setViewPly(null);
    setPremove(null);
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
  const canTeach = !online && mode !== "2p" && myTurn && !promo && !browsing;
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

  // ---- clocks ----
  const plies = lineBase + line.length - 1;
  const oc = online ? og?.clock : undefined;
  const clockOn = online ? !!oc && (round.view?.status === "playing" || round.view?.status === "over") : !!TCS[tc];
  const running: Color | null = online
    ? round.view?.status === "playing"
      ? (oc?.running ?? null)
      : null
    : TCS[tc] && !over && !review && line.length - 1 >= 2
      ? state.turn
      : null;
  const timeLeft = (c: Color) => {
    if (online) return oc ? oc[c] - (oc.running === c && running === c ? Math.max(0, now - clockSeen.current) : 0) : 0;
    return clock[c] - (running === c ? Math.max(0, now - clock.at) : 0);
  };
  useEffect(() => {
    clockSeen.current = Date.now();
    setNow(Date.now());
  }, [og]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [running]);
  // a flag falls (games on this device; online the table decides); and a warning at ten seconds
  useEffect(() => {
    if (!running) return;
    const left = timeLeft(running);
    const mine = online ? running === myColor : mode === "2p" || running === "w";
    if (mine && left < 10_000 && left > 0 && !lowWarned.current) {
      lowWarned.current = true;
      chessSfx.lowTime();
    }
    if (left > 10_000 && mine) lowWarned.current = false;
    if (!online && left <= 0) endGame({ result: running === "w" ? "b" : "w", reason: "time" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);
  /** Before the first move: tap the clock to pick none, 3 + 2, 5 or 10 minutes. */
  const canPickClock = !online && !over && line.length === 1;
  /** Online, before the first move: the table's time control where the picker would be. */
  const onlineTc = online && og?.tc && og.ply === 0 && round.view?.status === "playing" ? og.tc : null;
  const pickClock = (t: number) => {
    setTc(t);
    setClock(fullClock(t));
    try {
      localStorage.setItem("gl-chess-clock", String(t));
    } catch {}
  };
  const cycleClock = () => {
    const t = (tc + 1) % TCS.length;
    setTc(t);
    setClock(fullClock(t));
    sfx.tap();
    try {
      localStorage.setItem("gl-chess-clock", String(t));
    } catch {}
  };
  const clockName = TCS[tc] ? ui.clock(TCS[tc]!.base / 60000, TCS[tc]!.inc / 1000) : ui.noClock;

  // ---- resign and draw ----
  const playing = online ? round.view?.status === "playing" && !!og : !over && !review;
  const resign = () => {
    unlock();
    if (!playing) return;
    if (!resignArmed) {
      setResignArmed(true);
      setTimeout(() => setResignArmed(false), 3000);
      return;
    }
    setResignArmed(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    endGame({ result: mode === "2p" ? (state.turn === "w" ? "b" : "w") : "b", reason: "resign" });
  };
  const offerDraw = () => {
    unlock();
    if (!playing) return;
    if (online) {
      onlineOffered.current = true;
      table.send({ t: "act", d: { draw: og?.draw === "theirs" ? "accept" : "offer" } });
      sfx.tap();
      return;
    }
    if (mode === "2p") {
      setDrawAsk(state.turn);
      return;
    }
    drawTriedAt.current = sans.length;
    if (sans.length < 20) {
      say("think", ui.hopTooEarly);
      return;
    }
    // Hops (black) takes a draw when he isn't better
    if (-assess(state) <= 0.5) {
      endGame({ result: "draw", reason: "agreed" });
      say("happy", ui.hopAccepts);
    } else say("happy", ui.hopDeclines);
  };
  /** Don't pester Hops: one offer every few moves. */
  const drawWait = !online && mode !== "2p" && sans.length - drawTriedAt.current < 6;
  const answerDraw = (yes: boolean) => {
    if (online) {
      table.send({ t: "act", d: { draw: yes ? "accept" : "decline" } });
      return;
    }
    setDrawAsk(null);
    if (yes) endGame({ result: "draw", reason: "agreed" });
  };
  // online: the opponent offers a draw, or Hops answered ours
  const prevDraw = useRef<string | null>(null);
  useEffect(() => {
    if (!online || !og) return;
    const d = og.draw ?? null;
    if (d === "theirs" && prevDraw.current !== "theirs") {
      say("think", ui.drawOfferFrom(round.nameOf(round.view ? 1 - round.view.you : null)));
      sfx.flag();
    }
    if (onlineOffered.current && d === null && !og.end) {
      // an offer to a seat Hops plays is answered at once: back with no offer standing means no
      const them = round.view?.seats[1 - (round.view?.you ?? 0)];
      if (them?.bot) say("happy", ui.hopDeclines);
    }
    onlineOffered.current = false;
    prevDraw.current = d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og]);
  /** Online end card: say why when it was a resignation, an agreed draw or a flag the move noticed. */
  const ogRef = useRef(og);
  ogRef.current = og;
  const onlineEnd = (e: EndCard | null) => {
    const why = ogRef.current?.end;
    const rv0 = round.view;
    if (!e || !rv0 || !why) return setEnd(e);
    const won = e.result === "won";
    const them = round.nameOf(1 - rv0.you);
    const body =
      why === "resign" ? (won ? ui.resigned(them) : ui.youResigned) : why === "agreed" ? ui.drawAgreed : why === "time" ? (won ? ui.outOfTime(them) : ui.youOutOfTime) : null;
    setEnd(body ? { ...e, body } : e);
  };

  // ---- looking back, and the game review ----
  const goTo = (k: number) => {
    const n = Math.max(0, Math.min(line.length - 1, k));
    setAnim(n === atPly + 1 && line[n].m ? { m: line[n].m!, id: Date.now() } : null);
    setViewPly(n >= line.length - 1 && !review ? null : n);
    setSel(null);
    if (n !== atPly) chessSfx.move();
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") goTo(atPly - 1);
      else if (e.key === "ArrowRight") goTo(atPly + 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const startReview = () => {
    const l = lineRef.current;
    if (l.length < 2) return;
    setEnd(null);
    setPremove(null);
    const id = ++reviewId.current;
    setReview({ pct: 0, evals: null });
    setViewPly(0);
    setAnim(null);
    say("think", ui.reviewing(0));
    const states = l.map((p) => p.s);
    // the built-in search: used when Stockfish can't be loaded (no connection, an old browser)
    const fallback = () => {
      const w = worker.current;
      if (!w) {
        setReview({ pct: 100, evals: states.map((st) => analyse(st, 2)) });
        return;
      }
      const tag = -1_000_000 - id;
      const onMsg = (e: MessageEvent<{ id: number; k?: number; of?: number; review?: SfEval[] }>) => {
        if (e.data.id !== tag) return;
        if (id !== reviewId.current) {
          w.removeEventListener("message", onMsg);
          return;
        }
        if (e.data.review) {
          w.removeEventListener("message", onMsg);
          setReview({ pct: 100, evals: e.data.review });
          return;
        }
        const pct = Math.round((((e.data.k ?? 0) + 1) / (e.data.of ?? 1)) * 100);
        setReview((r) => (r && !r.evals ? { ...r, pct } : r));
        say("think", ui.reviewing(pct));
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id: tag, kind: "review", state: states[0], states });
    };
    // Stockfish looks at every position (loaded only now, in its own worker)
    stockfishReview(
      states,
      (done, total) => {
        if (id !== reviewId.current) return;
        const pct = Math.round((done / total) * 100);
        setReview((r) => (r && !r.evals ? { ...r, pct } : r));
        say("think", ui.reviewing(pct));
      },
      () => id !== reviewId.current,
    )
      .then((evals) => {
        if (id === reviewId.current) setReview({ pct: 100, evals });
      })
      .catch(() => {
        if (id === reviewId.current) fallback();
      });
  };
  const endReview = () => {
    reviewId.current++;
    setReview(null);
    setViewPly(null);
    setAnim(null);
    say("idle", pick(v.hop.idle));
  };
  /** Each move's grade (from the mover's point of view), and the accuracy per side, once Hops has looked. */
  const grades = useMemo(() => {
    const ev = review?.evals;
    if (!ev || ev.length !== line.length) return null;
    const winPct = (pawns: number) => 50 + 50 * (2 / (1 + Math.exp(-0.368 * pawns)) - 1);
    const sanList = line.slice(1).map((p) => p.san);
    return line.slice(1).map((p, k) => {
      const before = ev[k];
      const after = ev[k + 1];
      const mover = line[k].s.turn;
      const sign = mover === "w" ? 1 : -1;
      const loss = Math.max(0, sign * (before.score - after.score));
      const same = !!before.move && !!p.m && before.move.from === p.m.from && before.move.to === p.m.to;
      // known opening moves are fine whatever a short search thinks of them
      const book = lineBase === 0 && inBook(sanList.slice(0, k + 1));
      const grade: Grade = same || loss <= 0.2 ? "best" : book || loss <= 0.7 ? "good" : loss <= 1.5 ? "inaccuracy" : loss <= 3 ? "mistake" : "blunder";
      const drop = Math.max(0, winPct(sign * before.score) - winPct(sign * after.score));
      const acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * drop) - 3.1669));
      return { grade, acc: book ? Math.max(acc, 95) : acc, mover, best: same ? null : before.move };
    });
  }, [review, line, lineBase]);
  const accuracy = (c: Color) => {
    const l = grades?.filter((g) => g.mover === c) ?? [];
    return l.length ? Math.round(l.reduce((a, g) => a + g.acc, 0) / l.length) : 0;
  };
  const counts = (c: Color) => {
    const out: Record<Grade, number> = { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
    for (const g of grades ?? []) if (g.mover === c) out[g.grade]++;
    return out;
  };
  const viewGrade = review && grades && atPly > 0 ? grades[atPly - 1] : null;
  // Hops says a word about each move as the review steps through it
  useEffect(() => {
    if (!review || !grades) return;
    if (atPly === 0) {
      say("happy", `${ui.accuracy}: ${accuracy("w")} / ${accuracy("b")}`);
      return;
    }
    const g = grades[atPly - 1];
    const num = `${Math.floor((lineBase + atPly - 1) / 2) + 1}.${line[atPly - 1].s.turn === "b" ? ".." : ""} ${line[atPly].san}`;
    let text = ui.said[g.grade](num);
    const ev = review.evals;
    const why = ev ? reasonFor(line[atPly - 1].s, line[atPly].s, ev[atPly - 1], ev[atPly], g.mover, !g.best) : null;
    const reasonText = why ? chessWhy[locale][why.kind === "mate" ? "mate" : why.kind === "allowed" ? "allowed" : why.kind === "wins" ? "wins" : "loses"](why.kind === "mate" || why.kind === "allowed" ? why.n : why.p) : "";
    if (g.best && bad(g.grade)) {
      const before = line[atPly - 1].s;
      text += ` ${ui.better(san(before, g.best))}`;
      // say why, in plain words: a forced mate, a lost piece, or what the better move does
      if (reasonText) text += ` ${reasonText}`;
      else if (mode === "2p" || g.mover === meColor) text += ` ${chessTeach[locale](explain(before, g.best))}`;
    } else if (reasonText && why?.kind === "mate") text += ` ${reasonText}`;
    say(g.grade === "blunder" || g.grade === "mistake" ? "nervous" : g.grade === "best" ? "happy" : "idle", text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [review?.evals, atPly]);
  const opening = useMemo(() => (lineBase === 0 ? openingName(sans, locale) : null), [sans, lineBase, locale]);

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  /** The position on the board: the live game, or an earlier one while looking back or reviewing. */
  const board: State = browsing ? line[atPly].s : shown;
  const boardLast = browsing ? line[atPly].m : shownLast;
  const checkSq = board.b.some(Boolean) && inCheck(board) ? kingSq(board.b, board.turn) : -1;
  const rv = round.view;
  // seat colours for the bar: whoever has white this round shows ivory
  const seat0White = !rv || (rv.you === 0) === (myColor === "w");
  const seatColors = seat0White ? ["#f3ead2", "#3d3935"] : ["#3d3935", "#f3ead2"];

  // ---- the frame around the board: player bars, the evaluation bar, the move list, slides ----
  const showEval = (!online && mode !== "2p") || !!review?.evals;
  const evalScore = useMemo(() => {
    if (review?.evals) return review.evals[atPly]?.score ?? 0;
    if (!showEval) return 0;
    const o = outcome(state, history);
    if (o.over) return o.result === "draw" ? 0 : o.result === "w" ? 99 : -99;
    return assess(state);
  }, [showEval, state, history, review, atPly]);
  const evalText = Math.abs(evalScore) >= 99 ? (evalScore > 0 ? "1-0" : "0-1") : `${evalScore >= 0 ? "+" : "−"}${Math.abs(evalScore).toFixed(1)}`;
  /** White's share of the bar: a soft curve so a pawn or two shows but nothing ever fills it before mate. */
  const whiteShare = Math.abs(evalScore) >= 99 ? (evalScore > 0 ? 100 : 0) : Math.round(50 + 45 * Math.tanh(evalScore / 5));

  const top: Color = flip ? "w" : "b";
  const bottom: Color = flip ? "b" : "w";
  const bar = (who: Color) => {
    const other: Color = who === "w" ? "b" : "w";
    // no pieces yet (online, waiting for a table): nothing has been captured
    const empty = !board.b.some(Boolean);
    const mine = capturedOf(board.b, who);
    const theirs = empty ? { gone: [] as string[], material: mine.material } : capturedOf(board.b, other);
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
    const active = !over && !end && !review && shown.turn === who && (!online || rv?.status === "playing");
    const busy = active && ((!online && mode !== "2p" && who === "b" && thinking) || (online && who !== myColor));
    const left = timeLeft(who);
    const picker = canPickClock && who === bottom;
    return (
      <div key={who} className={`${s.player} ${active ? s.playerOn : ""}`} data-who={who === top ? "them" : "me"}>
        <span className={`${s.avatar} ${who === "w" ? s.avatarW : s.avatarB}`} aria-hidden="true">
          <Piece p={who === "w" ? "K" : "k"} />
        </span>
        <span className={s.pName}>
          <span className={s.pLine}>
            <b>{label}</b>
          </span>
          {active && !busy && mode !== "2p" && !online ? <small className={s.pTurn}>{v.yourTurn}</small> : sub ? <small className={s.pSub}>{sub}</small> : null}
        </span>
        <span className={s.taken} aria-hidden="true">
            {theirs.gone.map((g, k) => (
              <span key={k} className={s.takenPc}>
                <Piece p={g} />
              </span>
            ))}
            {lead > 0 && <em>+{lead}</em>}
        </span>
        {busy && <span className={s.dots} aria-hidden="true"><i /><i /><i /></span>}
        {picker ? (
          <button type="button" className={s.clockPick} onClick={cycleClock} aria-label={clockName}>
            <ClockIcon /> {clockName}
          </button>
        ) : onlineTc && who === bottom ? (
          <span className={`${s.clockPick} ${s.clockTag}`} title={o.opt.tc.about(onlineTc.base / 60000, onlineTc.inc / 1000)}>
            <ClockIcon /> {ui.clock(onlineTc.base / 60000, onlineTc.inc / 1000)}
          </span>
        ) : (
          clockOn && (
            <span className={`${s.clock} ${running === who ? s.clockOn : ""} ${running === who && left < 20_000 ? s.clockLow : ""}`}>{fmtClock(left)}</span>
          )
        )}
      </div>
    );
  };

  /** Online, between the board and the review: the players' plates (avatar, flag, level, king, captures, clock). */
  const seatColor = (seat: number): Color => (rv && seat === rv.you ? myColor : myColor === "w" ? "b" : "w");
  const plates =
    online && rv && !review
      ? (who: "them" | "me") => (
          <SeatPlates
            className={s.strip}
            table={table}
            locale={locale}
            colors={seatColors}
            who={who}
            piece={(seat) => (
              <span className={`${s.avatar} ${s.plateKing} ${seatColor(seat) === "w" ? s.avatarW : s.avatarB}`}>
                <Piece p={seatColor(seat) === "w" ? "K" : "k"} />
              </span>
            )}
            stat={(seat) => {
              const c1 = seatColor(seat);
              const empty = !board.b.some(Boolean);
              const mine = capturedOf(board.b, c1);
              const theirs = empty ? { gone: [] as string[], material: mine.material } : capturedOf(board.b, c1 === "w" ? "b" : "w");
              const lead = mine.material - theirs.material;
              return (
                <span className={s.taken} aria-hidden="true">
                  {theirs.gone.map((g, k) => (
                    <span key={k} className={s.takenPc}>
                      <Piece p={g} />
                    </span>
                  ))}
                  {lead > 0 && <em>+{lead}</em>}
                </span>
              );
            }}
            clock={(seat) => (clockOn ? fmtClock(timeLeft(seatColor(seat))) : null)}
          />
        )
      : null;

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

  const nav = (
    <>
      <button type="button" className={s.navBtn} onClick={() => goTo(0)} disabled={atPly === 0} aria-label={ui.first}>
        <NavIcon d="M7 5v14M18 6l-7 6 7 6" />
      </button>
      <button type="button" className={s.navBtn} onClick={() => goTo(atPly - 1)} disabled={atPly === 0} aria-label={ui.prev}>
        <NavIcon d="M15 6l-7 6 7 6" />
      </button>
      <button type="button" className={s.navBtn} onClick={() => goTo(atPly + 1)} disabled={atPly >= line.length - 1} aria-label={ui.next}>
        <NavIcon d="M9 6l7 6-7 6" />
      </button>
      <button type="button" className={s.navBtn} onClick={() => goTo(line.length - 1)} disabled={atPly >= line.length - 1} aria-label={ui.last}>
        <NavIcon d="M17 5v14M6 6l7 6-7 6" />
      </button>
    </>
  );
  const ctl = (label: string, icon: string, onClick: () => void, opts: { disabled?: boolean; on?: boolean; main?: boolean } = {}) => (
    <button type="button" className={`${s.ctl} ${opts.on ? s.ctlOn : ""} ${opts.main ? s.ctlMain : ""}`} onClick={onClick} disabled={opts.disabled}>
      <NavIcon d={icon} />
      <span>{label}</span>
    </button>
  );
  const I_UNDO = "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3";
  const I_FLIP = "M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4";
  const I_DRAW = "M4 20V4l8 4 8-4v16";
  const I_RESIGN = "M5 21V4h11l-2 4 2 4H5";
  const I_NEW = "M3 12a9 9 0 1 0 3-6.7M3 4v5h5";
  const I_REVIEW = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4";
  const drawLabel = online && og?.draw === "mine" ? ui.drawOffered : online && og?.draw === "theirs" ? ui.accept : ui.offerDraw;
  const drawCtl = ctl(drawLabel, I_DRAW, offerDraw, { disabled: !playing || drawWait || (online && og?.draw === "mine") || plies < 2 });
  const resignCtl = ctl(resignArmed ? ui.sure : ui.resign, I_RESIGN, resign, { disabled: !playing || plies < 1, on: resignArmed });
  /** The buttons at the foot of the side column (phones: the row under the board): no dock under the game. */
  const ctls = review ? (
    <div className={`${s.ctls} ${s.ctlsReview}`}>
      {nav}
      {ctl(ui.done, "M5 12l5 5L20 7", endReview, { main: true })}
    </div>
  ) : online ? (
    rv?.status === "playing" && og ? (
      <div className={`${s.ctls} ${s.ctls2}`}>
        {drawCtl}
        {resignCtl}
      </div>
    ) : rv?.status === "over" && line.length > 2 ? (
      <div className={`${s.ctls} ${s.ctls2}`}>{ctl(ui.review, I_REVIEW, startReview, { main: true })}</div>
    ) : null
  ) : (
    <div className={s.ctls}>
      {ctl(v.undo, I_UNDO, undo, { disabled: !stack.length || over || thinking || mode === "hard" || !!TCS[tc] })}
      {ctl(ui.flip, I_FLIP, () => setFlipped((f) => !f))}
      {over && line.length > 2 ? ctl(ui.review, I_REVIEW, startReview) : drawCtl}
      {resignCtl}
      {ctl(c.newGame, I_NEW, () => reset(mode), { main: over })}
    </div>
  );
  const below = online ? <OnlineBar table={table} locale={locale} colors={seatColors} plates /> : null;
  /** Move-list entries: a move number before each white move (and before a black first move when joined midway). */
  const listEntries = sans.map((m, k) => {
    const ply = lineBase + k;
    const g = review && grades ? grades[k] : null;
    return (
      <span key={k} className={s.mv}>
        {(ply % 2 === 0 || k === 0) && <i>{Math.floor(ply / 2) + 1}.{ply % 2 === 1 ? ".." : ""}</i>}
        {k === 0 && ply % 2 === 1 && <i className={s.mvGap} />}
        <button
          type="button"
          className={`${s.mvBtn} ${k + 1 === atPly ? s.mvNow : ""} ${g ? s[`g_${g.grade}`] : ""}`}
          onClick={() => goTo(k + 1)}
        >
          {m}
          {g && g.grade !== "good" && <sup>{GRADE_MARK[g.grade]}</sup>}
        </button>
      </span>
    );
  });
  const summary = review ? (
    <div className={s.summary}>
      {!review.evals ? (
        <div className={s.progress}>
          <span style={{ width: `${review.pct}%` }} />
        </div>
      ) : (
        <>
          <div className={s.accRow}>
            {(["w", "b"] as Color[]).map((c2) => (
              <div key={c2} className={s.acc}>
                <b>{accuracy(c2)}</b>
                <small>{mode === "2p" || online ? (c2 === "w" ? x.white : x.black) : c2 === "w" ? ui.you : "Hops"}</small>
              </div>
            ))}
            <span className={s.accLbl}>{ui.accuracy}</span>
          </div>
          <div className={s.kinds}>
            {(Object.keys(GRADE_MARK) as Grade[]).map((g) => (
              <div key={g} className={s.kind}>
                <span className={`${s.badge} ${s[`g_${g}`]}`}>{GRADE_MARK[g]}</span>
                <b>{counts(meColor)[g]}</b>
                <small>{ui.kinds[g]}</small>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  ) : null;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "chess",
        title: gameName("chess", locale),
        board: true,
        flat: true,
        modeSub: online ? [og?.tc ? ui.clock(og.tc.base / 60000, og.tc.inc / 1000) : "", opening ?? ""].filter(Boolean).join(" · ") : clockName,
        startScreen: (api) => (
          <ChessStart api={api} locale={locale} title={gameName("chess", locale)} tc={tc} clockName={clockName} onClock={pickClock} />
        ),
      }}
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
        online || mode === "2p" ? null : (
          <span className={s.tally} aria-label={`${v.wins} ${tally.w}, ${v.losses} ${tally.l}, ${v.draws} ${tally.d}`}>
            <small>{v.wins}</small>
            <b>{tally.w}</b>
            <small>· {v.losses}</small>
            <b>{tally.l}</b>
            <small>· {v.draws}</small>
            <b>{tally.d}</b>
          </span>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={online || mode === "2p" ? null : (lesson?.text ?? null)}
      teach={!online && mode !== "2p" && !review ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !end && !review ? <OnlineOverlay table={table} locale={locale} game="chess" /> : undefined}
      below={below}
    >
      <div className={`${s.layout} ${showEval ? s.withEval : ""}`}>
       <div className={s.game}>
        <div className={s.col}>
        {plates ? plates("them") : bar(top)}
        <div className={s.boardRow}>
        {showEval && (
          <div className={`${s.evalBar} ${flip ? s.evalFlip : ""}`} role="img" aria-label={ui.evalBar(evalText)}>
            <span className={s.evalBlack} style={{ flexGrow: 100 - whiteShare }} />
            <span className={s.evalWhite} style={{ flexGrow: whiteShare }} />
            <b className={(evalScore >= 0) !== flip ? s.evalLow : s.evalHigh} style={{ color: evalScore >= 0 ? "#2a1a10" : "#f2e6cd" }}>
              {evalText}
            </b>
          </div>
        )}
        <div className={s.boardWrap}>
          <div
            ref={boardRef}
            className={`${s.board} ${drag ? s.dragging : ""}`}
            role="grid"
            aria-label={gameName("chess", locale)}
            onPointerDown={onBoardDown}
            onPointerMove={onBoardMove}
            onPointerUp={onBoardUp}
            onPointerCancel={() => {
              dragRef.current = null;
              setDrag(null);
            }}
            onContextMenu={(e) => e.preventDefault()}
          >
            {board.b.map((_, d) => {
              const i = disp(d);
              const p = board.b[i];
              const dark = (Math.floor(i / 8) + (i % 8)) % 2 === 1;
              const target = targets.find((m) => m.to === i);
              const slide = slideFor(i);
              const pre = !!premove && (premove.from === i || premove.to === i);
              const graded = viewGrade && boardLast && boardLast.to === i ? viewGrade.grade : null;
              const gradedSq = viewGrade && boardLast && (boardLast.from === i || boardLast.to === i) ? viewGrade.grade : null;
              return (
                <button
                  key={i}
                  type="button"
                  role="gridcell"
                  aria-label={`${name(i)} ${p || ""}`}
                  className={`${s.sq} ${dark ? s.dark : s.light} ${sel === i ? s.sel : ""} ${boardLast && (boardLast.from === i || boardLast.to === i) ? s.last : ""} ${gradedSq ? s[`sq_${gradedSq}`] : ""} ${pre ? s.pre : ""} ${marks.includes(i) ? s.mark : ""} ${lesson && !online && lesson.move.from === i ? s.teachSrc : ""} ${lesson && !online && lesson.move.to === i ? s.teachTo : ""}`}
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
                      onAnimationEnd={slide ? () => setAnim((a) => (a?.id === slide.id ? null : a)) : undefined}
                    >
                      <Piece p={p} />
                    </span>
                  )}
                  {target && <span className={target.capture ? s.ring : s.dot} />}
                  {graded && graded !== "good" && <span className={`${s.badge} ${s.sqBadge} ${s[`g_${graded}`]}`}>{GRADE_MARK[graded]}</span>}
                </button>
              );
            })}
            {(arrows.length > 0 || (lesson && !online) || (viewGrade?.best && bad(viewGrade.grade))) && (
              <svg className={s.arrows} viewBox="0 0 800 800" aria-hidden="true">
                {arrows.map((a) => (
                  <Arrow key={`${a.from}-${a.to}`} from={disp(a.from)} to={disp(a.to)} color="#e2b464" />
                ))}
                {lesson && !online && <Arrow from={disp(lesson.move.from)} to={disp(lesson.move.to)} color="#ff8a3d" />}
                {viewGrade?.best && bad(viewGrade.grade) && <Arrow from={disp(viewGrade.best.from)} to={disp(viewGrade.best.to)} color="#5fcf6a" />}
              </svg>
            )}
            {/* the board can change mid-drag (Hops moves, Undo, an online update): an empty square drew /chess/celtic/wundefined.svg */}
            {drag && board.b[drag.from] && (
              <span className={s.ghost} style={{ left: drag.x, top: drag.y }}>
                <Piece p={board.b[drag.from]} />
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
            {(drawAsk || (online && og?.draw === "theirs" && rv?.status === "playing")) && (
              <div className={s.promo} role="dialog" aria-label={ui.offerDraw}>
                <p>{ui.drawOfferFrom(drawAsk ? (drawAsk === "w" ? x.white : x.black) : round.nameOf(rv ? 1 - rv.you : null))}</p>
                <div className={s.askBtns}>
                  <button type="button" onClick={() => answerDraw(true)}>
                    {ui.accept}
                  </button>
                  <button type="button" onClick={() => answerDraw(false)}>
                    {ui.decline}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
        {plates ? plates("me") : bar(bottom)}
        </div>
        <aside className={s.side} aria-label={ui.moves}>
          {summary}
          <div className={s.sideHead}>
            <small>{opening ? ui.opening : ui.moves}</small>
            {opening && <b>{opening}</b>}
          </div>
          <div ref={movesBox} className={s.moves}>
            {sans.length === 0 ? <span className={s.noMoves}>{ui.moves}</span> : listEntries}
          </div>
          {!review && sans.length > 0 && <div className={s.navRow}>{nav}</div>}
          {ctls}
        </aside>
       </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

function NavIcon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2M10 2h4" />
    </svg>
  );
}

/* ---------------- Pieces: an original glossy Staunton-style set, ivory and deep navy ---------------- */

const PIECE_FILE: Record<string, string> = { p: "P", n: "N", b: "B", r: "R", q: "Q", k: "K" };

/** One Celtic piece (lichess-org/lila, MIT, Maurizio Monge), filled solid white and black for GameLake. */
const Piece = memo(function Piece({ p }: { p: string }) {
  const white = p === p.toUpperCase();
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={s.piece} src={`/chess/celtic/${white ? "w" : "b"}${PIECE_FILE[p.toLowerCase()]}.svg`} alt="" draggable={false} />;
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
