"use client";

import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { UndoIcon } from "../shared/UndoIcon";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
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
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  apply,
  botMove,
  closedMills,
  flying,
  initial,
  isLegal,
  key,
  MILLS,
  MILLS_AT,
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
  type Level,
  type Move,
  type Side,
  type State,
  type Step,
} from "./engine";
import { morrisStrings } from "./strings";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { morrisSfx } from "./sounds";
import s from "./morris.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** Points on the board, in % of its width: an even margin, then six equal steps. */
const PAD = 8;
const GAP = (100 - 2 * PAD) / 6;
const px = (i: number) => PAD + XY[i][0] * GAP;
const py = (i: number) => PAD + XY[i][1] * GAP;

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
};
/** The game on this device: the position, a stable id per piece (so pieces slide), and the repetition history. */
type G = { s: State; ids: number[]; hist: string[] };
type Ghost = { id: number; at: number; v: number };
type Last = { from: number; to: number; take: number };

let pieceSeq = 1;
const idsFor = (b: number[]) => b.map((v) => (v ? pieceSeq++ : -1));
const fresh = (fly: boolean): G => {
  const st = initial(fly);
  return { s: st, ids: idsFor(st.b), hist: [key(st)] };
};
const NO_LAST: Last = { from: -1, to: -1, take: -1 };

export function Morris({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = morrisStrings[locale];
  const rs = ROOM_STRINGS[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  /** The "no flying" rule (remembered); the game in progress keeps the rule it started with. */
  const [noFly, setNoFly] = useState(false);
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
  /** Pieces just set down (they drop in). */
  const [dropped, setDropped] = useState<number[]>([]);
  /** Mills closed by the last step: they glow brightly for a moment. */
  const [glow, setGlow] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [teaching, setTeaching] = useState(false);
  const [over, setOver] = useState(false);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(x.hop.idle[0]);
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

  const reset = useCallback(
    (m: AnyVsMode, fly?: boolean) => {
      reqId.current++;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      synced.current = "";
      const g = fresh(m === "online" ? true : (fly ?? true));
      gref.current = g;
      turnStart.current = g;
      setGame(g);
      setMode(m);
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
      setOver(false);
      setLesson(null);
      setEnd(null);
      setTally(readTally(`morris-${m}`));
      say("idle", m === "2p" ? x.sidePrompt(1, "place") : m === "online" ? o.pickTitle : x.yourPlace);
    },
    [say, x, o.pickTitle],
  );

  const table = useTable({
    game: "morris",
    locale,
    onNoOpponent: () => {
      reset("medium", !noFly);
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
    game: "morris",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("morris-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  const mySide: Side = online ? (og?.side ?? 1) : 1;

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("morris-easy"));
    let nf = false;
    try {
      nf = localStorage.getItem("gl-morris-nofly") === "1";
    } catch {
      /* storage unavailable */
    }
    setNoFly(nf);
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online");
      void table.join(code.toUpperCase());
    } else if (nf) reset("easy", false);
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

  /** Centre of a point in stage pixels, for particles. */
  const centerOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return { x: b.left - st.left + (px(i) / 100) * b.width, y: b.top - st.top + (py(i) / 100) * b.height };
  };

  /** What the side to move should do now, in Hops' words. */
  const promptFor = (st: State): string => {
    const what = st.take ? "take" : placing(st) ? "place" : flying(st) ? "fly" : "move";
    if (mode === "2p") return x.sidePrompt(st.turn, what);
    if (what === "take") return x.yourTake(online ? x.opp.friend : x.opp.hop);
    return what === "place" ? x.yourPlace : what === "fly" ? x.yourFly : x.yourMove;
  };

  /** The game is over (local games; online the table decides): the result, Hops and the end card. */
  const finish = (g: G) => {
    const out = outcome(g.s, g.hist);
    if (!out.over) return false;
    setOver(true);
    const result: "won" | "lost" | "draw" = out.winner === 0 ? "draw" : mode === "2p" ? "won" : out.winner === 1 ? "won" : "lost";
    const r = finishVs("morris", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (mode !== "2p") say("lost", pick(x.hop.lost));
      else say("happy", out.winner === 1 ? x.whiteWins : x.blackWins);
    } else if (result === "lost") {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(x.hop.win));
    } else say("think", x.drawBody);
    const title =
      out.winner === 0 ? v.draw : mode === "2p" ? (out.winner === 1 ? x.whiteWins : x.blackWins) : out.winner === 1 ? v.youWin : v.hopWins;
    const tail = result === "won" ? (mode === "2p" ? "" : x.winBody) : result === "lost" ? x.loseBody : x.drawBody;
    later(
      () =>
        setEnd({
          result: mode === "2p" && out.winner !== 0 ? "won" : result,
          title,
          body: `${x.reason[out.reason]}. ${tail}`.trim(),
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: v.draws, value: String(r.tally.d) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode, !noFly) },
        }),
      1100,
    );
    return true;
  };

  /** Apply one step to the board with its sound and effects. Returns the new game. */
  const doStep = (st: Step): G => {
    const g = gref.current;
    if (!g.s.take) turnStart.current = g;
    const ids = g.ids.slice();
    const side = g.s.turn;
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
      if (st.kind === "place") {
        const id = pieceSeq++;
        ids[st.to] = id;
        setDropped((d) => [...d.slice(-8), id]);
        later(() => morrisSfx.place(), 150);
        later(() => {
          const pt = centerOf(st.to);
          particles.current?.ripple(pt.x, pt.y, 26, side === 1 ? "#f3ead6" : "#9fb3af");
        }, 200);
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
      const at = st.to;
      const made = MILLS_AT[at].filter((j) => MILLS[j].every((p) => n.b[p] === side));
      if (made.length) {
        setGlow(made);
        later(() => {
          morrisSfx.mill();
          const pt = centerOf(at);
          particles.current?.burst(pt.x, pt.y);
        }, 260);
        if (!n.take) later(() => setGlow([]), 1400);
      }
    }
    const start = turnStart.current;
    if (!n.take) setStack((sk) => [...sk, start]);
    return ng;
  };

  /** After Hops' whole turn: the end, or what you do next. */
  const afterHop = (g: G) => {
    if (finish(g)) return;
    say("idle", promptFor(g.s));
  };

  /** The player makes a step (any mode). */
  const act = (st: Step) => {
    unlock();
    if (online) {
      table.send({ t: "move", m: st });
      if (round.view && og) synced.current = `${round.view.round}:${og.ply + 1}`;
      const ng = doStep(st);
      if (ng.s.take) say("happy", promptFor(ng.s));
      return;
    }
    const ng = doStep(st);
    if (ng.s.take) {
      say(mode === "2p" ? "idle" : "nervous", promptFor(ng.s));
      return;
    }
    if (finish(ng)) return;
    if (mode === "2p") say("idle", promptFor(ng.s));
    else if (st.kind === "take") {
      // Hops just lost a piece: down to three, he says he can fly now
      if (flying(ng.s, -1) && stonesOf(ng.s, -1) === 3) say("nervous", x.hopFlies);
      else say("nervous", pick(x.hop.nervous));
    }
  };

  // Hops plays Black
  useEffect(() => {
    if (mode === "2p" || online || game.s.turn !== -1 || game.s.take || over || busy) return;
    setThinking(true);
    if (mood !== "nervous") say("think", pick(x.hop.think));
    const id = ++reqId.current;
    const level = mode as Level;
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
            afterHop(g);
            return;
          }
          say("happy", x.hopMill);
          later(() => {
            if (id !== reqId.current) return;
            g = doStep(second);
            later(() => {
              if (id !== reqId.current) return;
              setBusy(false);
              if (finish(g)) return;
              // his line about the mill stays; down to three pieces, you hear that you can fly now
              if (flying(g.s) && stonesOf(g.s, 1) === 3) say("idle", x.yourFly);
            }, 380);
          }, 900);
        },
        Math.max(0, 600 - (Date.now() - started)),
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
      w.postMessage({ id, kind: "bot", state: st0, hist: hist0, level });
    } else later(() => done(botMove(st0, level, hist0)), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, mode, over, busy]);

  // ---- online: follow the table's board, animating each new step from the position on screen ----
  useEffect(() => {
    if (!online || busy) return;
    const tv = round.view;
    if (!og || !tv) {
      if (synced.current !== "") {
        synced.current = "";
        const g = fresh(true);
        commit(g);
        setLast(NO_LAST);
        setSel(null);
        setGlow([]);
      }
      return;
    }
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
      if (!ng.s.take && ng.s.turn === mySide && tv.status === "playing") say("idle", promptFor(ng.s));
      else if (ng.s.take && ng.s.turn !== mySide) say("nervous", x.millBy(round.nameOf(tv.turn)));
      return;
    }
    // a new round, a reconnect, or anything unexpected: show the table's board as it is
    const st: State = { b: og.b, turn: og.turn, hand: og.hand, take: og.take, quiet: og.quiet, fly: true };
    reqId.current++;
    const ng: G = { s: st, ids: idsFor(st.b), hist: [key(st)] };
    commit(ng);
    turnStart.current = ng;
    setLast(og.ply && og.last ? stepLast(og.last) : NO_LAST);
    setSel(null);
    setGhosts([]);
    setGlow([]);
    setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, busy, round.view?.round, round.view?.status]);

  // a new round: say which colour you have
  useEffect(() => {
    if (!online || !og || round.view?.status !== "playing" || og.ply !== 0) return;
    say(mySide === 1 ? "idle" : "think", mySide === 1 ? x.onlineWhite : x.onlineBlack);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, round.view?.round, round.view?.status, mySide]);

  const st = game.s;
  const myTurn = online
    ? round.myTurn && !busy && !!og && st.turn === mySide && round.view?.status === "playing"
    : !over && !busy && !thinking && (mode === "2p" || st.turn === 1);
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
      else if (st.b[i] === -st.turn) {
        say("think", x.safeInMill);
        morrisSfx.nope();
      }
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
        say("think", x.stuck);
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
    // dropped somewhere it can't go: back it goes, still picked
    setDrag(null);
    if (to !== d.from) morrisSfx.nope();
  };

  const undo = () => {
    if (over || busy || thinking || online) return;
    const g = gref.current;
    let sk = stack;
    let target: G | null = null;
    if (g.s.take) target = turnStart.current;
    else {
      // back to the start of your previous turn (on one device: the previous turn, whoever played it)
      while (sk.length) {
        const top = sk[sk.length - 1];
        sk = sk.slice(0, -1);
        if (mode === "2p" || top.s.turn === 1) {
          target = top;
          break;
        }
      }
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
    say("idle", promptFor(target.s));
    sfx.unflag();
  };

  const showLesson = (l: Lesson | null) => {
    setTeaching(false);
    if (!l) return;
    const text = x.teach[l.kind](mode === "2p" ? x.opp.friend : x.opp.hop);
    setLesson({ ...l, text });
    if (l.step.kind === "move") setSel(l.step.from);
    say("think", text);
    sfx.flag();
  };
  const canTeach = !online && myTurn;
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

  /** The no-flying house rule, picked on the start card; it applies from the next game. */
  const pickFly = (on: boolean) => {
    setNoFly(on);
    try {
      localStorage.setItem("gl-morris-nofly", on ? "1" : "0");
    } catch {
      /* storage unavailable */
    }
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
        ? st.turn === 1
          ? x.whiteTurn
          : x.blackTurn
        : st.turn === 1
          ? v.yourTurn
          : v.hopTurn;
  // seat colours for the online bar: whoever has White this round shows ivory
  const seat0White = !rv || (rv.you === 0) === (mySide === 1);
  const seatColors = seat0White ? ["#ece6da", "#26292c"] : ["#26292c", "#ece6da"];

  /** Online: each seat's stone and what it has left to place (or on the board), on its plate. */
  const sideOfSeat = (seat: number): Side => (rv && seat === rv.you ? mySide : mySide === 1 ? -1 : 1);
  const plateStone = (seat: number) => <span className={`${s.barStone} ${sideOfSeat(seat) === 1 ? s.white : s.black}`} />;
  const plateLeft = (seat: number) => {
    const sd = sideOfSeat(seat);
    const n = st.hand[sd === 1 ? 0 : 1];
    return n > 0 ? x.toPlace(n) : x.onBoard(stonesOf(st, sd));
  };

  /** A player strip above or below the board: who, what's left to place, how many are on the board. */
  const bar = (side: Side) => {
    let label: string;
    let sub = "";
    if (online) {
      const seat = rv ? (side === mySide ? rv.you : 1 - rv.you) : null;
      label = (rv && round.nameOf(seat)) || (side === 1 ? x.white : x.black);
    } else if (mode === "2p") label = side === 1 ? x.white : x.black;
    else if (side === 1) label = x.you;
    else {
      label = "Hops";
      sub = mode === "easy" ? c.easy : mode === "medium" ? c.medium : c.hard;
    }
    const inHand = st.hand[side === 1 ? 0 : 1];
    const onB = stonesOf(st, side);
    const active = !over && !end && st.turn === side && (!online || rv?.status === "playing");
    const flies = flying(st, side);
    return (
      <div className={`${s.bar} ${active ? s.barOn : ""}`} data-side={side === 1 ? "white" : "black"}>
        <span className={`${s.barStone} ${side === 1 ? s.white : s.black}`} aria-hidden="true" />
        <span className={s.barName}>
          <b>{label}</b>
          {sub && <small>{sub}</small>}
        </span>
        <span className={s.barInfo}>
          {inHand > 0 ? (
            <>
              <span className={s.hand} aria-hidden="true">
                {Array.from({ length: inHand }, (_, k) => (
                  <i key={k} className={side === 1 ? s.white : s.black} />
                ))}
              </span>
              <span className={s.count}>{x.toPlace(inHand)}</span>
            </>
          ) : (
            <span className={s.count}>
              {x.onBoard(onB)}
              {flies && <em className={s.flyTag}>{x.flyingTag}</em>}
            </span>
          )}
        </span>
        {active && thinking && side === -1 && (
          <span className={s.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
    );
  };

  const millsNow = closedMills(st.b);
  const teachFrom = lesson?.step.kind === "move" ? lesson.step.from : -1;
  const teachTo = lesson && lesson.step.kind !== "take" ? lesson.step.to : -1;
  const teachTake = lesson?.step.kind === "take" ? lesson.step.at : -1;
  const removing = myTurn && phase === "take";
  const topSide: Side = online ? (mySide === 1 ? -1 : 1) : -1;
  const dataPhase = over || end ? "over" : !myTurn ? "wait" : phase === "move" && flying(st) ? "fly" : phase;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "morris",
        title: gameName("morris", locale),
        board: true,
        options: online
          ? undefined
          : [
              {
                label: x.noFly,
                items: [
                  { id: "0", label: rs.off },
                  { id: "1", label: rs.on },
                ],
                value: noFly ? "1" : "0",
                onPick: (id) => pickFly(id === "1"),
              },
            ],
        onPlay: online ? undefined : (md) => reset(md as AnyVsMode, !noFly),
        inPlay: !online && !over && !end,
      }}
      scene="morris"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        reset(m as AnyVsMode, !noFly);
      }}
      stats={online ? null : (
        <>
          <span className={sh.turn}>
            <span className={`${sh.turnDot} ${st.turn === 1 ? s.dotW : s.dotB}`} />
            {turnLabel || "—"}
          </span>
          <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
            </span>
          </Stat>
        </>
      )}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="morris" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={seatColors} plates />
        ) : (
          <div className={`${sh.controls} ${s.controls}`}>
            <button aria-label={v.undo} data-tip={v.undo}
              type="button"
              className={sh.btn}
              onClick={undo}
              disabled={!(stack.length || game.s.take) || over || busy || thinking || mode === "hard"}
            >
              <UndoIcon />
            </button>
            <button data-newgame type="button" className={sh.btn} onClick={() => reset(mode, !noFly)}>
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <StoneDefs />
      <div className={s.wrap}>
        {!online && bar(topSide)}
        <PlateStack
          on={online && table.phase === "live"}
          top={<SeatPlates className={s.plates} table={table} locale={locale} colors={seatColors} who="them" piece={plateStone} stat={plateLeft} />}
          bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={seatColors} who="me" piece={plateStone} stat={plateLeft} />}
        >
        <div
          ref={boardRef}
          className={`${s.board} ${online && table.phase === "live" ? s.withPlates : ""} ${drag ? s.dragging : ""} ${removing ? s.removing : ""}`}
          role="group"
          aria-label={x.board}
          data-phase={dataPhase}
          data-turn={st.turn === 1 ? "white" : "black"}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            dragRef.current = null;
            setDrag(null);
          }}
        >
          <svg className={s.lines} viewBox="0 0 100 100" aria-hidden="true">
            <g className={s.grooves}>
              {[0, 1, 2].map((r) => {
                const a = PAD + r * GAP;
                const w = 100 - 2 * a;
                return <rect key={r} x={a} y={a} width={w} height={w} />;
              })}
              <path d={`M50 ${PAD}V${PAD + 2 * GAP}M50 ${100 - PAD}V${100 - PAD - 2 * GAP}M${PAD} 50H${PAD + 2 * GAP}M${100 - PAD} 50H${100 - PAD - 2 * GAP}`} />
            </g>
            {millsNow.map(([j, side]) => {
              const [a, , b] = MILLS[j];
              return (
                <line
                  key={`m${j}`}
                  className={`${s.mill} ${glow.includes(j) ? s.millFresh : ""}`}
                  data-side={side === 1 ? "white" : "black"}
                  x1={px(a)}
                  y1={py(a)}
                  x2={px(b)}
                  y2={py(b)}
                />
              );
            })}
            {teachFrom >= 0 && teachTo >= 0 && (
              <line className={s.teachLine} x1={px(teachFrom)} y1={py(teachFrom)} x2={px(teachTo)} y2={py(teachTo)} />
            )}
            {Array.from({ length: 24 }, (_, i) => (
              <circle key={i} className={s.hole} cx={px(i)} cy={py(i)} r={1.3} />
            ))}
          </svg>
          {Array.from({ length: 24 }, (_, i) => {
            const p = st.b[i];
            const cls = [
              s.pt,
              phase === "place" && myTurn && p === 0 ? s.open : "",
              dests.includes(i) ? s.dest : "",
              last.from === i || last.to === i || last.take === i ? s.last : "",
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
                p === 1 ? s.white : s.black,
                dropped.includes(pid) ? s.drop : "",
                dragging ? s.dragged : "",
                sel === i ? s.lifted : "",
                removing && takeable.has(i) ? s.takeable : "",
                teachFrom === i || teachTake === i ? s.teachSrc : "",
                millsNow.some(([j]) => MILLS[j].includes(i)) ? s.inMill : "",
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
              <span key={`g${g.id}`} className={`${s.piece} ${g.v === 1 ? s.white : s.black} ${s.ghost}`} style={{ left: `${px(g.at)}%`, top: `${py(g.at)}%` }}>
                <Stone v={g.v} />
              </span>
            ))}
          </div>
        </div>
        </PlateStack>
        {!online && bar(topSide === 1 ? -1 : 1)}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

const stepLast = (m: Step): Last =>
  m.kind === "take" ? { ...NO_LAST, take: m.at } : { from: m.kind === "move" ? m.from : -1, to: m.to, take: -1 };

/** A smooth river stone (the "Slate & River Stones" look, 21 Nov 2026): white quartz or black basalt, a little oval, with a sheen. */
function Stone({ v }: { v: number }) {
  const w = v === 1;
  return (
    <svg viewBox="0 0 100 100" className={s.stone}>
      <ellipse cx="52" cy="62" rx="44" ry="30" fill="#000" opacity=".42" />
      <ellipse cx="50" cy="54" rx="44" ry="38" fill={w ? "#a99f90" : "#0b0c0d"} />
      <ellipse cx="50" cy="50" rx="44" ry="38" fill={w ? "url(#gl-mo-w)" : "url(#gl-mo-b)"} />
      <path d="M22 40 Q34 24 54 22" stroke="#fff" strokeOpacity={w ? 0.8 : 0.3} strokeWidth="5" fill="none" strokeLinecap="round" />
      {w && <path d="M60 64 q10 -4 16 -14" stroke="#cfc6b6" strokeWidth="1.6" fill="none" opacity=".6" />}
    </svg>
  );
}

/** The gradients the pieces use, once per page. */
function StoneDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="gl-mo-w" cx=".38" cy=".32" r=".78">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset=".6" stopColor="#e4ddd0" />
          <stop offset="1" stopColor="#a99f90" />
        </radialGradient>
        <radialGradient id="gl-mo-b" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#6d7276" />
          <stop offset=".55" stopColor="#26292c" />
          <stop offset="1" stopColor="#0e0f10" />
        </radialGradient>
      </defs>
    </svg>
  );
}
