"use client";

/**
 * Nine Men's Morris "Riverbank slate" (Shoaib approved the canvas "Nine Men's Morris: start, game, online and chat", 30 Nov
 * 2026). Everything lives on the board itself: the slate sits in a thick oak frame on a wet riverbank of pebbles; each
 * player's brass nameplate is set into the frame (theirs in the top rail, yours in the bottom rail) beside a row of nine
 * hollows that hold the stones still to place. The empty middle square of the board is the scoreboard: the phase (Place ·
 * Move · Fly), whose turn it is, "Mill! take a stone", and the result at the end (no end card). Buttons float in the corners as
 * flat river pebbles (the room's `floatBar`).
 *
 * Play finds an opponent (a quick table; a filler takes the seat if nobody comes; without a table server the opponent plays
 * on this device). A friend code is ready on the start screen. Same device = two people on one device, with Hops' hint and
 * Undo. No difficulty picker and no Hops in a match (the hard rule of 29 Nov 2026), no confetti, no loud sound at a loss.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { COZY } from "../shared/cozy/Cozy";
import { chatOpen } from "../shared/roomSlots";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { addFontCss } from "../shared/fontLink";
import type { Rival } from "../streetfootball/rivals";
import { hopsRival } from "../shared/hopsRoom";
import {
  apply,
  botMove,
  flying,
  initial,
  isLegal,
  key,
  MILLS,
  MILLS_AT,
  closedMills,
  nextHist,
  outcome,
  placing,
  pointName,
  steps as legalSteps,
  stepsOf,
  stonesOf,
  targets,
  teach,
  XY,
  type Lesson,
  type Move,
  type Side,
  type State,
  type Step,
} from "./engine";
import { morrisStrings } from "./strings";
import { morrisUi } from "./ui";
import { morrisSfx } from "./sounds";
import { MorrisStart, readFly, saveFly } from "./MorrisStart";
import { Stone, StoneDefs } from "./Stone";
import s from "./morris.module.css";

const ID = "morris";
type Mode = "local" | "2p" | "online";

/** Points on the slate, in % of its width: an even margin, then six equal steps. */
const PAD = 8;
const GAP = (100 - 2 * PAD) / 6;
const px = (i: number) => PAD + XY[i][0] * GAP;
const py = (i: number) => PAD + XY[i][1] * GAP;
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** The game as the table server sends it (tables/src/plugins/morris.ts). */
type OnlineG = {
  b: number[];
  turn: Side;
  hand: [number, number];
  take: boolean;
  quiet: number;
  side: Side;
  last: Step | null;
  ply: number;
  end: string | null;
  mills?: [number, number];
  resigned?: number | null;
};
/** The game on this device: the position, a stable id per piece (so pieces slide), and the repetition history. */
type G = { s: State; ids: number[]; hist: string[] };
type Ghost = { id: number; at: number; v: number };
type Last = { from: number; to: number; take: number };
type Over = { winSide: Side | 0; reason: string; mills: number; moves: number; resigned?: string };

let pieceSeq = 1;
const idsFor = (b: number[]) => b.map((v) => (v ? pieceSeq++ : -1));
const fresh = (fly: boolean): G => {
  const st = initial(fly);
  return { s: st, ids: idsFor(st.b), hist: [key(st)] };
};
const NO_LAST: Last = { from: -1, to: -1, take: -1 };
const stepLast = (m: Step): Last =>
  m.kind === "take" ? { ...NO_LAST, take: m.at } : { from: m.kind === "move" ? m.from : -1, to: m.to, take: -1 };

function Letter({ ch, tone }: { ch: string; tone: "them" | "me" | "wait" }) {
  return (
    <span className={s.letter} data-tone={tone} aria-hidden="true">
      {ch.slice(0, 1).toUpperCase()}
    </span>
  );
}

/** A brass nameplate set into the oak rail, and the nine hollows beside it (stones still to place). */
function Rail({
  where,
  name,
  sub,
  face,
  flag,
  active,
  stamp,
  dots,
  hand,
  side,
}: {
  where: "top" | "bottom";
  name: string;
  sub: string;
  face: ReactNode;
  flag?: string;
  active?: boolean;
  stamp?: string;
  dots?: boolean;
  hand: number;
  side: Side;
}) {
  return (
    <div className={s.rail} data-where={where}>
      <div className={s.plate} data-active={active || undefined}>
        <span className={s.face}>{face}</span>
        <span className={s.who}>
          <span className={s.name}>
            <b>{name}</b>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {flag && <img className={s.flag} src={`/flags/${flag.toLowerCase()}.svg`} alt={flag} width={18} height={13} loading="lazy" />}
          </span>
          <small>{sub}</small>
        </span>
        {dots && (
          <span className={s.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
        {stamp && <span className={s.stamp}>{stamp}</span>}
      </div>
      <span className={s.hollows} aria-hidden="true">
        {Array.from({ length: 9 }, (_, k) => (
          <i key={k} className={s.hollow}>
            {k < hand && <Stone v={side} />}
          </i>
        ))}
      </span>
    </div>
  );
}

export function Morris({ locale }: { locale: Locale }) {
  const x = morrisStrings[locale];
  const u = morrisUi[locale];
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
  const [fly, setFly] = useState(true);
  const [game, setGame] = useState<G>(() => fresh(true));
  const gref = useRef(game);
  const [stack, setStack] = useState<G[]>([]);
  /** The position at the start of the turn being played (a mill makes a turn two steps). */
  const turnStart = useRef<G>(game);
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ from: number; dx: number; dy: number } | null>(null);
  const dragRef = useRef<{ from: number; x0: number; y0: number; moved: boolean; pid: number } | null>(null);
  const suppressTap = useRef(0);
  const [last, setLast] = useState<Last>(NO_LAST);
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [dropped, setDropped] = useState<number[]>([]);
  /** Mills closed by the last step: they glow brightly for a moment. */
  const [glow, setGlow] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [teaching, setTeaching] = useState(false);
  const [over, setOver] = useState<Over | null>(null);
  const [rival, setRival] = useState<Rival | null>(null);
  const [finding, setFinding] = useState<{ local: boolean } | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [openStart, setOpenStart] = useState(0);
  const [armed, setArmed] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  /** Mills closed and stones moved by each side this game ([you/white, them/black]). */
  const tallies = useRef({ mills: [0, 0], moves: [0, 0] });
  /** "round:ply" of the table position the board shows (or is on its way to). */
  const synced = useRef("");

  const commit = (g: G) => {
    gref.current = g;
    setGame(g);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<string | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) {
        morrisSfx.knock();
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
    sounds: { won: morrisSfx.won, lost: morrisSfx.lost },
    narrate: false,
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  const mySide: Side = online ? (og?.side ?? 1) : 1;
  const view = online ? table.view : null;
  const themSeat = view ? (view.seats[1 - view.you] ?? null) : null;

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

  const clearAll = () => {
    reqId.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const freshBoard = (flyRule: boolean) => {
    clearAll();
    synced.current = "";
    const g = fresh(flyRule);
    gref.current = g;
    turnStart.current = g;
    setGame(g);
    setStack([]);
    setSel(null);
    setDrag(null);
    dragRef.current = null;
    setLast(NO_LAST);
    setGhosts([]);
    setDropped([]);
    setGlow([]);
    setBusy(false);
    setThinking(false);
    setTeaching(false);
    setOver(null);
    setLesson(null);
    setEnd(null);
    setArmed(false);
    tallies.current = { mills: [0, 0], moves: [0, 0] };
    say("idle", "");
  };

  useEffect(() => {
    addFontCss("/fonts/boardroom.css");
    addFontCss("/fonts/velvet.css");
    setProfile(loadProfile());
    setFly(readFly());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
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

  /* ---------------- starting things ---------------- */
  function startMatch() {
    unlock();
    if (table.phase !== "idle") table.leave();
    freshBoard(fly);
    if (!embedded && table.available !== false) {
      setMode("online");
      setFinding({ local: false });
      table.setProblem(null);
      void table.quickMatch(false, 2);
    } else {
      // no table server (no internet, or an embed): Hops plays, at Easy, straight away
      setMode("local");
      setFinding(null);
      setRival(hopsRival(locale));
    }
  }
  function beginTwo() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(null);
    setMode("2p");
    freshBoard(fly);
  }
  // the quick table started: the looking turns into the opponent's name
  useEffect(() => {
    if (finding && !finding.local && view?.status === "playing") {
      setFinding(null);
      morrisSfx.knock();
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

  /* ---------------- the end (on this device) ---------------- */
  const finish = (g: G, resigned = false) => {
    const out = resigned ? ({ over: true, winner: -1 as Side, reason: "stones" as const } as const) : outcome(g.s, g.hist);
    if (!out.over) return false;
    const m = modeRef.current;
    const w = out.winner;
    const result: "won" | "lost" | "draw" = w === 0 ? "draw" : m === "2p" ? "won" : w === 1 ? "won" : "lost";
    const r = finishVs(ID, m === "2p" ? "2p" : "easy", result, profile);
    setProfile(r.profile);
    if (result === "lost") morrisSfx.lost();
    else morrisSfx.won();
    haptic(result === "lost" ? 30 : [20, 40, 20]);
    const k = w === -1 ? 1 : 0;
    later(
      () =>
        setOver({
          winSide: w,
          reason: x.reason[out.reason],
          mills: tallies.current.mills[m === "2p" ? k : 0],
          moves: tallies.current.moves[m === "2p" ? k : 0],
          resigned: resigned ? u.youResigned : undefined,
        }),
      350,
    );
    return true;
  };
  function setOnlineEnd(_result: "won" | "lost" | "draw") {
    const g = table.view?.g as OnlineG | undefined;
    const tv = table.view;
    if (!g || !tv) return;
    const myS = g.side;
    const fin = outcome({ b: g.b, turn: g.turn, hand: g.hand, take: g.take, quiet: g.quiet, fly: true }, []);
    let winSide: Side | 0 = _result === "draw" ? 0 : _result === "won" ? myS : ((myS === 1 ? -1 : 1) as Side);
    if (fin.over && fin.winner !== 0 && _result !== "draw") winSide = fin.winner;
    const otherName = round.nameOf(1 - tv.you) || "…";
    const mi = myS === 1 ? 0 : 1;
    setOver({
      winSide,
      reason: g.end && g.end in x.reason ? x.reason[g.end as keyof typeof x.reason] : "",
      mills: g.mills?.[mi] ?? tallies.current.mills[mi],
      moves: tallies.current.moves[mi],
      resigned: g.resigned === null || g.resigned === undefined ? undefined : g.resigned === tv.you ? u.youResigned : u.resigned(otherName),
    });
  }
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- one step on the board ---------------- */
  const doStep = (st: Step): G => {
    const g = gref.current;
    if (!g.s.take) turnStart.current = g;
    const ids = g.ids.slice();
    const side = g.s.turn;
    const si = side === 1 ? 0 : 1;
    if (st.kind === "take") {
      const ghost: Ghost = { id: ids[st.at], at: st.at, v: g.s.b[st.at] };
      setGhosts((gs) => [...gs, ghost]);
      later(() => setGhosts((gs) => gs.filter((q) => q.id !== ghost.id)), 520);
      ids[st.at] = -1;
      morrisSfx.take();
      haptic([10, 30, 10]);
      setLast((l) => ({ ...l, take: st.at }));
      setGlow([]);
    } else {
      tallies.current.moves[si]++;
      if (st.kind === "place") {
        const id = pieceSeq++;
        ids[st.to] = id;
        setDropped((d) => [...d.slice(-8), id]);
        later(() => morrisSfx.place(), 150);
      } else {
        ids[st.to] = ids[st.from];
        ids[st.from] = -1;
        morrisSfx.slide();
      }
      haptic(8);
      setLast({ from: st.kind === "move" ? st.from : -1, to: st.to, take: -1 });
    }
    const n = apply(g.s, st);
    const ng: G = { s: n, ids, hist: nextHist(g.hist, st, n) };
    commit(ng);
    setSel(null);
    setDrag(null);
    setLesson(null);
    if (st.kind !== "take") {
      const made = MILLS_AT[st.to].filter((j) => MILLS[j].every((p) => n.b[p] === side));
      if (made.length) {
        tallies.current.mills[si]++;
        setGlow(made);
        later(() => morrisSfx.mill(), 260);
        if (!n.take) later(() => setGlow([]), 1400);
      }
    }
    const start = turnStart.current;
    if (!n.take) setStack((sk) => [...sk, start]);
    return ng;
  };

  /** The player makes a step (any mode). */
  const act = (st: Step) => {
    unlock();
    if (online) {
      table.send({ t: "move", m: st });
      if (round.view && og) synced.current = `${round.view.round}:${og.ply + 1}`;
      doStep(st);
      return;
    }
    const ng = doStep(st);
    if (ng.s.take) return;
    finish(ng);
  };

  // the opponent on this device plays the dark stones
  useEffect(() => {
    if (mode !== "local" || !rival || finding || game.s.turn !== -1 || game.s.take || over || busy) return;
    setThinking(true);
    const id = ++reqId.current;
    const started = Date.now();
    const st0 = game.s;
    const hist0 = game.hist;
    const done = (m: Move) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          setBusy(true);
          const [first, second] = stepsOf(m);
          let g = doStep(first);
          if (!second) {
            setBusy(false);
            finish(g);
            return;
          }
          later(() => {
            if (id !== reqId.current) return;
            g = doStep(second);
            later(() => {
              if (id !== reqId.current) return;
              setBusy(false);
              finish(g);
            }, 380);
          }, 900);
        },
        Math.max(0, 700 + Math.random() * 500 - (Date.now() - started)),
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
      w.postMessage({ id, kind: "bot", state: st0, hist: hist0, level: "easy" });
    } else later(() => done(botMove(st0, "easy", hist0)), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, mode, over, busy, rival, finding]);

  // ---- online: follow the table's board, animating each new step from the position on screen ----
  useEffect(() => {
    if (!online || busy) return;
    const tv = round.view;
    if (!og || !tv) return;
    const k = `${tv.round}:${og.ply}`;
    if (k === synced.current) return;
    const [r0, p0] = synced.current.split(":").map(Number);
    // our own step is still on its way to the table
    if (r0 === tv.round && p0 === og.ply + 1 && tv.status === "playing") return;
    synced.current = k;
    const g = gref.current;
    const m = og.last;
    if (r0 === tv.round && p0 === og.ply - 1 && m && isLegal(g.s, m) && apply(g.s, m).b.join() === og.b.join()) {
      const ng = doStep(m);
      if (!ng.s.take && ng.s.turn === mySide && tv.status === "playing") morrisSfx.knock();
      return;
    }
    // a new round, a reconnect, or anything unexpected: show the table's board as it is
    const st: State = { b: og.b, turn: og.turn, hand: og.hand, take: og.take, quiet: og.quiet, fly: true };
    reqId.current++;
    const ng: G = { s: st, ids: idsFor(st.b), hist: [key(st)] };
    commit(ng);
    turnStart.current = ng;
    if (og.ply === 0) tallies.current = { mills: [0, 0], moves: [0, 0] };
    setLast(og.ply && og.last ? stepLast(og.last) : NO_LAST);
    setSel(null);
    setGhosts([]);
    setGlow([]);
    setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, busy, round.view?.round, round.view?.status]);

  /* ---------------- what can be done now ---------------- */
  useTick(online && view?.status === "playing", 1000);
  const st = game.s;
  const localReady = mode === "local" ? !!rival && !finding : true;
  const myTurn = online
    ? round.myTurn && !busy && !!og && st.turn === mySide && round.view?.status === "playing" && !finding
    : !over && !busy && !thinking && localReady && (mode === "2p" || st.turn === 1);
  const all = myTurn ? legalSteps(st) : [];
  const phase = st.take ? "take" : placing(st) ? "place" : "move";
  const takeable = new Set(phase === "take" ? all.map((q) => (q.kind === "take" ? q.at : -1)) : []);
  const movable = new Set(phase === "move" ? all.map((q) => (q.kind === "move" ? q.from : -1)) : []);
  const dests = sel !== null && phase === "move" ? targets(st, sel) : [];

  /* ---------- input: tap a point, or drag a piece ---------- */
  const pointAt = (cx: number, cy: number) => {
    const r = boardRef.current?.getBoundingClientRect();
    if (!r) return -1;
    const fx = ((cx - r.left) / r.width) * 100;
    const fy = ((cy - r.top) / r.height) * 100;
    let best = -1;
    let bd = GAP * 0.55;
    for (let i = 0; i < 24; i++) {
      const d = Math.hypot(fx - px(i), fy - py(i));
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  };
  const tap = (i: number) => {
    unlock();
    if (Date.now() - suppressTap.current < 120) return;
    if (!myTurn || i < 0) return;
    if (phase === "place") {
      if (st.b[i] === 0) act({ kind: "place", to: i });
      return;
    }
    if (phase === "take") {
      if (takeable.has(i)) act({ kind: "take", at: i });
      else if (st.b[i] === -st.turn) morrisSfx.nope();
      return;
    }
    if (sel !== null && dests.includes(i)) {
      act({ kind: "move", from: sel, to: i });
      return;
    }
    if (st.b[i] === st.turn) {
      if (movable.has(i)) {
        setSel(i === sel ? null : i);
        sfx.tap();
      } else {
        setSel(null);
        morrisSfx.nope();
      }
      return;
    }
    setSel(null);
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (!myTurn || phase !== "move") return;
    const i = pointAt(e.clientX, e.clientY);
    if (i < 0 || !movable.has(i)) return;
    dragRef.current = { from: i, x0: e.clientX, y0: e.clientY, moved: false, pid: e.pointerId };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pid !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      d.moved = true;
      unlock();
      try {
        boardRef.current?.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
      setSel(d.from);
    }
    setDrag({ from: d.from, dx, dy });
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || d.pid !== e.pointerId || !d.moved) return;
    suppressTap.current = Date.now();
    const to = pointAt(e.clientX, e.clientY);
    if (to >= 0 && targets(st, d.from).includes(to)) {
      act({ kind: "move", from: d.from, to });
      return;
    }
    setDrag(null);
    if (to !== d.from) morrisSfx.nope();
  };

  /* ---------------- buttons ---------------- */
  const undo = () => {
    if (over || busy || mode !== "2p") return;
    const g = gref.current;
    let sk = stack;
    let target: G | null = null;
    if (g.s.take) target = turnStart.current;
    else if (sk.length) {
      target = sk[sk.length - 1];
      sk = sk.slice(0, -1);
    }
    if (!target) return;
    reqId.current++;
    setStack(sk);
    commit(target);
    turnStart.current = target;
    setLast(NO_LAST);
    setSel(null);
    setLesson(null);
    setGlow([]);
    setTeaching(false);
    sfx.unflag();
  };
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
    clearAll();
    setBusy(false);
    setThinking(false);
    finish(gref.current, true);
  };
  const toMenu = () => {
    clearAll();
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
    freshBoard(fly);
  };
  const newOpponent = () => {
    if (online) table.leave();
    startMatch();
  };
  const cancelFind = () => {
    clearAll();
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setMode("local");
    setOpenStart((n) => n + 1);
  };

  /* ---------------- Hops' hint (Same device only) ---------------- */
  const showLesson = (l: Lesson | null) => {
    setTeaching(false);
    if (!l) return;
    const text = x.teach[l.kind](x.opp.friend);
    setLesson({ ...l, text });
    if (l.step.kind === "move") setSel(l.step.from);
    say("think", text);
    sfx.flag();
  };
  const canTeach = mode === "2p" && myTurn;
  const useTeach = () => {
    unlock();
    if (!canTeach || teaching) return;
    const g = gref.current;
    const w = worker.current;
    const id = reqId.current;
    if (!w) {
      showLesson(teach(g.s, g.hist));
      return;
    }
    setTeaching(true);
    const onMsg = (e: MessageEvent<{ id: number; lesson?: Lesson | null }>) => {
      if (e.data.id !== -id - 1 || e.data.lesson === undefined) return;
      w.removeEventListener("message", onMsg);
      if (id === reqId.current) showLesson(e.data.lesson);
      else setTeaching(false);
    };
    w.addEventListener("message", onMsg);
    w.postMessage({ id: -id - 1, kind: "teach", state: g.s, hist: g.hist });
  };

  /* ---------------- the people ---------------- */
  const themName = mode === "2p" ? u.p2 : online ? (themSeat ? round.nameOf(1 - (view?.you ?? 0)) || "…" : "…") : (rival?.name ?? "…");
  const themLevel = online ? (themSeat?.level ?? 1) : (rival?.level ?? 1);
  const themCc = online ? (themSeat?.cc && /^[A-Z]{2}$/.test(themSeat.cc) ? themSeat.cc : undefined) : mode === "local" ? rival?.cc : undefined;
  const themFlair = online && themSeat ? parseFlair(themSeat.hat) : null;
  const themFace: ReactNode = finding ? (
    <Letter ch="?" tone="wait" />
  ) : online ? (
    themSeat && themFlair ? (
      <FramedAvatar name={themSeat.name} frame={themFlair.frame} avatar={themFlair.avatar} size="sm" />
    ) : (
      <Letter ch={themName} tone="them" />
    )
  ) : mode === "local" && rival ? (
    <FramedAvatar name={rival.name} frame={rival.frame} avatar={rival.avatar} size="sm" />
  ) : (
    <Letter ch={mode === "2p" ? "2" : "?"} tone="them" />
  );
  const mySeat = online && view ? view.seats[view.you] : null;
  const myFlair = mySeat ? parseFlair(mySeat.hat) : null;
  const myName = mode === "2p" ? u.p1 : u.you;
  const myFace: ReactNode = myFlair ? <FramedAvatar name={mySeat?.name ?? myName} frame={myFlair.frame} avatar={myFlair.avatar} size="sm" /> : <Letter ch={mode === "2p" ? "1" : myName} tone="me" />;
  const myCc = mySeat?.cc && /^[A-Z]{2}$/.test(mySeat.cc) ? mySeat.cc : undefined;
  const myLv = online ? (mySeat?.level ?? 1) : profile ? levelFromXp(profile.xp ?? 0).level : 1;
  const secs = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  const themSide: Side = mySide === 1 ? -1 : 1;
  const playing = !over && !finding && (online ? view?.status === "playing" : mode !== "local" || !!rival);
  const topSide: Side = mode === "2p" ? -1 : themSide;
  const botSide: Side = mode === "2p" ? 1 : mySide;
  const topActive = playing && st.turn === topSide;
  const botActive = playing && st.turn === botSide;
  const handOf = (sd: Side) => st.hand[sd === 1 ? 0 : 1];
  const sideSub = (sd: Side, lv: string) => {
    const n = handOf(sd);
    return `${lv} · ${n > 0 ? x.toPlace(n) : x.onBoard(stonesOf(st, sd))}`;
  };
  const winStampFor = (sd: Side) => (over && over.winSide === sd ? "WIN" : undefined);
  const theirLv = mode === "2p" ? u.sameDevice : `Lv ${themLevel}`;
  const theirSub = finding
    ? u.lookingSub
    : topActive && mode !== "2p" && (thinking || online)
      ? `${theirLv} · ${u.thinking}${secs !== null ? ` ${fmt(secs)}` : ""}`
      : sideSub(topSide, theirLv);
  const mySub = sideSub(botSide, mode === "2p" ? u.sameDevice : `Lv ${myLv}`);

  /* ---------------- the middle square and the line ---------------- */
  const phaseKey = phase === "move" && flying(st) ? "fly" : phase === "take" ? "place" : phase;
  let big = "";
  let small = "";
  let bigTone: "chalk" | "copper" = "chalk";
  if (over) {
    big = over.winSide === 0 ? u.draw : mode === "2p" ? u.wins(over.winSide === 1 ? u.p1 : u.p2) : over.winSide === mySide ? u.youWin : u.wins(themName);
    small = u.endSub(over.mills, over.moves);
  } else if (finding) {
    big = u.finding;
  } else if (st.take) {
    big = u.mill;
    small = u.takeStone;
    bigTone = "copper";
  } else if (mode === "2p") big = u.turnOf(st.turn === 1 ? u.p1 : u.p2);
  else big = st.turn === botSide ? u.yourTurn : u.turnOf(themName);

  let lineT = "";
  let lineS = "";
  if (over) {
    lineT = big;
    lineS = over.resigned ?? over.reason;
  } else if (finding) {
    // the board's middle square already says it; the line under the board stays empty (Cancel only)
  } else if (myTurn) {
    if (phase === "take") {
      lineT = u.lineTake;
      lineS = u.lineTakeSub(mode === "2p" ? (st.turn === 1 ? u.p2 : u.p1) : themName);
    } else if (phase === "place") lineT = u.linePlace;
    else if (sel !== null) lineT = u.lineSel;
    else if (flying(st)) lineT = u.lineFly;
    else lineT = u.lineMove;
    if (mode === "2p") lineS = lesson ? `${u.hint} · ${lesson.text}` : lineS || u.turnOf(st.turn === 1 ? u.p1 : u.p2);
  } else if (playing) {
    lineT = mode === "2p" ? u.turnOf(st.turn === 1 ? u.p1 : u.p2) : u.turnOf(themName);
    lineS = online && secs !== null ? u.toMove(fmt(secs)) : u.lineWait;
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
        <button type="button" className={`${s.pebbleBtn} ${s.big}`} onClick={again}>
          {online ? o.rematch : u.playAgain}
        </button>
        {mode !== "2p" && (
          <button type="button" className={s.ghost} onClick={newOpponent}>
            {u.newOpponent}
          </button>
        )}
        <button type="button" className={s.ghost} onClick={toMenu}>
          {cz.menu}
        </button>
      </div>
    );
  } else if (finding) {
    buttons = (
      <div className={s.btns}>
        <button type="button" className={s.ghost} onClick={cancelFind}>
          {o.cancel}
        </button>
      </div>
    );
  } else {
    buttons = (
      <div className={s.btns}>
        {mode === "2p" ? (
          <button type="button" className={s.ghost} onClick={undo} disabled={!(stack.length || game.s.take) || busy}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />
            </svg>
            {u.undo}
          </button>
        ) : (
          <button type="button" className={s.ghost} data-armed={armed || undefined} onClick={resign} disabled={!playing}>
            {flagIcon}
            {armed ? `${u.resign}?` : u.resign}
          </button>
        )}
      </div>
    );
  }

  const millsNow = closedMills(st.b);
  const teachFrom = lesson?.step.kind === "move" ? lesson.step.from : -1;
  const teachTo = lesson && lesson.step.kind !== "take" ? lesson.step.to : -1;
  const teachTake = lesson?.step.kind === "take" ? lesson.step.at : -1;
  const removing = myTurn && phase === "take";

  const frame = (
    <div className={s.frame} data-finding={finding ? "" : undefined}>
      <Rail
        where="top"
        name={finding ? u.looking : themName}
        sub={theirSub}
        face={themFace}
        flag={finding ? undefined : themCc}
        active={topActive}
        stamp={winStampFor(topSide)}
        dots={!!finding}
        hand={finding ? 9 : handOf(topSide)}
        side={topSide}
      />
      <div
        ref={boardRef}
        className={`${s.slate} ${drag ? s.dragging : ""} ${removing ? s.removing : ""}`}
        role="group"
        aria-label={x.board}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          dragRef.current = null;
          setDrag(null);
        }}
      >
        <svg className={s.lines} viewBox="0 0 100 100" aria-hidden="true">
          <g className={s.chalk}>
            {[0, 1, 2].map((r) => {
              const a = PAD + r * GAP;
              const w = 100 - 2 * a;
              return <rect key={r} x={a} y={a} width={w} height={w} />;
            })}
            <path d={`M50 ${PAD}V${PAD + 2 * GAP}M50 ${100 - PAD}V${100 - PAD - 2 * GAP}M${PAD} 50H${PAD + 2 * GAP}M${100 - PAD} 50H${100 - PAD - 2 * GAP}`} />
          </g>
          {millsNow.map(([j]) => {
            const [a, , b] = MILLS[j];
            return <line key={`m${j}`} className={`${s.mill} ${glow.includes(j) ? s.millFresh : ""}`} x1={px(a)} y1={py(a)} x2={px(b)} y2={py(b)} />;
          })}
          {teachFrom >= 0 && teachTo >= 0 && <line className={s.teachLine} x1={px(teachFrom)} y1={py(teachFrom)} x2={px(teachTo)} y2={py(teachTo)} />}
          {last.from >= 0 && last.to >= 0 && <line className={s.lastLine} x1={px(last.from)} y1={py(last.from)} x2={px(last.to)} y2={py(last.to)} />}
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} className={s.hole} cx={px(i)} cy={py(i)} r={1.1} />
          ))}
        </svg>
        <div className={s.middle} data-tone={bigTone} aria-live="polite">
          {!finding && (
            <span className={s.phases} aria-hidden="true">
              {(["place", "move", "fly"] as const).map((p) => (
                <i key={p} data-on={(!over && phaseKey === p) || undefined}>
                  {u.phase[p]}
                </i>
              ))}
            </span>
          )}
          <b>{big}</b>
          {small && <small>{small}</small>}
        </div>
        {Array.from({ length: 24 }, (_, i) => {
          const p = st.b[i];
          const cls = [
            s.pt,
            phase === "place" && myTurn && p === 0 ? s.open : "",
            dests.includes(i) ? s.dest : "",
            last.to === i || last.take === i ? s.last : "",
            teachTo === i ? s.teachTo : "",
          ].join(" ");
          return (
            <button
              key={i}
              type="button"
              className={cls}
              style={{ left: `${px(i)}%`, top: `${py(i)}%` } as CSSProperties}
              aria-label={`${pointName(i)} ${p === 1 ? x.white : p === -1 ? x.black : x.empty}`}
              data-point={i}
              data-teach={teachTo === i || teachFrom === i || teachTake === i ? "1" : undefined}
              data-takeable={removing && takeable.has(i) ? "1" : undefined}
              onClick={() => tap(i)}
            />
          );
        })}
        <div className={s.pieces} aria-hidden="true">
          {st.b.map((p, i) => {
            if (!p) return null;
            const pid = game.ids[i];
            const dragging = drag && drag.from === i;
            const cls = [
              s.piece,
              dropped.includes(pid) ? s.drop : "",
              dragging ? s.dragged : "",
              sel === i ? s.lifted : "",
              removing && takeable.has(i) ? s.takeable : "",
              teachFrom === i || teachTake === i ? s.teachSrc : "",
            ].join(" ");
            return (
              <span
                key={pid}
                className={cls}
                style={
                  {
                    left: `${px(i)}%`,
                    top: `${py(i)}%`,
                    "--dx": `${dragging ? drag.dx : 0}px`,
                    "--dy": `${dragging ? drag.dy : 0}px`,
                  } as CSSProperties
                }
              >
                <Stone v={p} />
              </span>
            );
          })}
          {ghosts.map((g) => (
            <span key={`g${g.id}`} className={`${s.piece} ${s.ghost}`} style={{ left: `${px(g.at)}%`, top: `${py(g.at)}%` }}>
              <Stone v={g.v} />
            </span>
          ))}
        </div>
      </div>
      <Rail
        where="bottom"
        name={myName}
        sub={mySub}
        face={myFace}
        flag={myCc}
        active={botActive}
        stamp={winStampFor(botSide)}
        hand={handOf(botSide)}
        side={botSide}
      />
      {bubble && (
        <p className={s.bubble} role="status">
          {bubble}
        </p>
      )}
    </div>
  );

  const hopsHere = mode === "2p";
  const vs = mode === "2p" ? u.sameDevice : finding ? u.finding : `vs ${themName}`;
  return (
    <GameShell
      locale={locale}
      room={{
        id: ID,
        title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: !hopsHere,
        modeSub: vs,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <MorrisStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            fly={fly}
            onFly={(on) => {
              setFly(on);
              saveFly(on);
            }}
            onPlay={() => api.play()}
            onSame={() => {
              beginTwo();
              api.close();
            }}
            onJoined={() => {
              freshBoard(true);
              setFinding(null);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="morris"
      modes={[{ id: "play", label: "" }]}
      mode="play"
      onMode={() => startMatch()}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={x.help}
      lesson={hopsHere ? (lesson?.text ?? null) : null}
      teach={hopsHere ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={mySide === 1 ? ["#ece6da", "#26292c"] : ["#26292c", "#ece6da"]} plates /> : undefined}
    >
      <StoneDefs />
      <div className={s.desk} data-mode={mode}>
        <div className={s.game}>
          <div className={s.boardCell}>{frame}</div>
          <div className={s.lower}>
            <div className={s.line} role="status" aria-live="polite">
              {lineT && <b>{lineT}</b>}
              {lineS && <small>{lineS}</small>}
            </div>
            {buttons}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
