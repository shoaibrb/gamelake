"use client";

import { SeatPlates } from "../shared/SeatPlates";
import sp from "../shared/seatPlates.module.css";
import { DominoStart } from "./DominoStart";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { PeekBar, SeeBoardButton, useEndPeek } from "../shared/EndPeek";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { useWornBack } from "../shared/SponsorContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import ms from "../minesweeper/minesweeper.module.css";
import sh from "../shared/shell.module.css";
import {
  botMove,
  deal,
  draw,
  ends,
  isDouble,
  legal,
  mustDraw,
  pass,
  play,
  teach,
  TILES,
  type Level,
  type Move,
  type Placed,
  type Result,
  type State,
} from "./engine";
import { boxH, boxW, fit, layout, type Box } from "./layout";
import { dominoStrings } from "./strings";
import s from "./dominoes.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

const name = (t: number) => `${TILES[t][0]}-${TILES[t][1]}`;
const RULES_KEY = "gl-dominoes-rules";
const targetFor = (m: Level) => (m === "easy" ? 50 : 100);

/** Your hand is kept tidy: high tiles first. */
const sortHand = (st: State): State => ({
  ...st,
  hands: [st.hands[0].slice().sort((a, b) => b - a), st.hands[1]],
});

type Lesson = {
  text: string;
  move?: Move;
  bone?: boolean;
};
type Fresh = { t: number; by: 0 | 1; key: number };

/** What the table server sends this seat (tables/src/plugins/dominoes.ts): the other hand and the boneyard only as counts. */
type OnlineG = {
  hand: number[];
  opp: number;
  bone: number;
  center: number | null;
  cl: number;
  cr: number;
  L: Placed[];
  R: Placed[];
  turn: 0 | 1;
  opening: number | null;
  drew: number;
  score: [number, number];
  deal: number;
  target: number;
  phase: "play" | "between";
  ready: [boolean, boolean];
  last: { t: number; by: 0 | 1 } | null;
  passed: number[];
  recap: { r: Result; hands: [number[], number[]] } | null;
};
/** An empty table: while choosing how to play online or waiting for someone. */
const BLANK: State = {
  hands: [[], []],
  bone: [],
  center: null,
  cl: 0,
  cr: 0,
  L: [],
  R: [],
  turn: 0,
  passes: 0,
  block: false,
  opening: -1,
  lack: [0, 0],
  lackEnds: [null, null],
  drew: 0,
  over: null,
};
type RoundEnd = {
  r: Result;
  state: State;
  score: [number, number];
};

export function Dominoes({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = dominoStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Level>("easy");
  const [online, setOnline] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [block, setBlock] = useState(false);
  // the rules picked on the start screen, dealt by its Play
  const [nextBlock, setNextBlock] = useState(false);
  // a phone's bar (the mockup) puts the match score in the line under the name instead of the boneyard
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 640px)");
    const on = () => setNarrow(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  // a fixed deal for the server render (so hydration matches); the real one is dealt on mount
  const [localSt, setSt] = useState<State>(() => sortHand(deal(false, () => 0.5)));
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [round, setRound] = useState(1);
  const [roundEnd, setRoundEnd] = useState<RoundEnd | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<{
    t: number;
    dx: number;
    dy: number;
  } | null>(null);
  const [fresh, setFresh] = useState<Fresh | null>(null);
  const [freshHand, setFreshHand] = useState<number | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [size, setSize] = useState({ w: 340, h: 300, hand: 340 });
  const [ready, setReady] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef<number | undefined>(undefined);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const gen = useRef(0);
  const dragRef = useRef<{
    t: number;
    x0: number;
    y0: number;
    moved: boolean;
  } | null>(null);
  const freshKey = useRef(0);

  const later = (fn: () => void, msDelay: number) => {
    const g = gen.current;
    timers.current.push(
      setTimeout(() => {
        if (g === gen.current) fn();
      }, msDelay),
    );
  };

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const opening = useCallback(
    (n: State) => {
      const t = name(n.opening);
      if (n.turn === 0) say("idle", x.youStart(t));
      else say("think", x.hopStart(t));
    },
    [say, x],
  );

  const newMatch = useCallback(
    (m: Level, b: boolean) => {
      gen.current++;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      const n = sortHand(deal(b));
      setOnline(false);
      setMode(m);
      setBlock(b);
      setSt(n);
      setScore([0, 0]);
      setRound(1);
      setRoundEnd(null);
      setSel(null);
      setDrag(null);
      setFresh(null);
      setFreshHand(null);
      setLesson(null);
      setEnd(null);
      widthRef.current = undefined;
      opening(n);
    },
    [opening],
  );

  useEffect(() => {
    setProfile(loadProfile());
    let b = false;
    try {
      b = localStorage.getItem(RULES_KEY) === "block";
    } catch {
      /* storage unavailable */
    }
    newMatch("easy", b);
    setNextBlock(b);
    setReady(true);
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      goOnline();
      void table.join(code.toUpperCase());
    }
    const t = timers.current;
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // measure the table and the hand
  useLayoutEffect(() => {
    const tb = tableRef.current;
    const hd = handRef.current;
    if (!tb || !hd) return;
    const measure = () => {
      const w = tb.clientWidth;
      const h = tb.clientHeight;
      const hand = hd.clientWidth;
      setSize((o) =>
        o.w === w && o.h === h && o.hand === hand ? o : { w, h, hand },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tb);
    ro.observe(hd);
    return () => ro.disconnect();
  }, []);

  /* ------------------------------ online ------------------------------ */

  const table = useTable({
    game: "dominoes",
    locale,
    onNoOpponent: () => {
      newMatch("medium", block);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const me = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: me, key: Date.now() });
      if (!me) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });

  function goOnline() {
    gen.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setOnline(true);
    setRoundEnd(null);
    setSel(null);
    setDrag(null);
    setFresh(null);
    setFreshHand(null);
    setLesson(null);
    setEnd(null);
    widthRef.current = undefined;
    say("idle", o.pickTitle);
  }

  const tableRound = useOnlineRound({
    table,
    locale,
    game: "dominoes",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = tableRound.view;
  const og = view?.g as OnlineG | undefined;
  const live = online && !!view && !!og && table.phase === "live";
  const me = view?.you ?? 0;
  /** Seat → this screen's side: 0 is you, 1 is the other player. */
  const rel = (seat: number): 0 | 1 => (seat === me ? 0 : 1);
  const them = view ? tableRound.nameOf(1 - me) : "";
  const oppName = online ? them || "…" : x.hop;

  // the table as this seat sees it, in the engine's shape so the board below draws it unchanged
  const st: State = !online
    ? localSt
    : !live
      ? BLANK
      : {
          ...BLANK,
          hands: [
            og.hand.slice().sort((a, b) => b - a),
            // the other hand is only a count: placeholders for the backs
            Array.from({ length: og.opp }, (_, i) => 100 + i),
          ],
          bone: new Array(og.bone).fill(-1),
          center: og.center,
          cl: og.cl,
          cr: og.cr,
          L: og.L,
          R: og.R,
          turn: rel(og.turn),
          opening: og.opening ?? -1,
          drew: og.turn === me ? og.drew : 0,
        };
  const onlineRoundEnd: RoundEnd | null =
    live && og.phase === "between" && og.recap && view.status === "playing"
      ? {
          r: {
            ...og.recap.r,
            winner: og.recap.r.winner === -1 ? -1 : rel(og.recap.r.winner),
            pips: [og.recap.r.pips[me], og.recap.r.pips[1 - me]],
          },
          state: { ...BLANK, hands: [og.recap.hands[me], og.recap.hands[1 - me]] },
          score: [og.score[me], og.score[1 - me]],
        }
      : null;
  const re = online ? onlineRoundEnd : roundEnd;
  // keyed by the deal, so a recomputed round summary doesn't undo peeking
  const [peekRound, setPeekRound] = useEndPeek(re ? (online ? (og?.deal ?? 1) : round) : null);

  /* ------------------------------ geometry ------------------------------ */

  const pad = 10;
  const maxUnit = size.w > 600 ? 42 : 36;
  const f = fit(
    st,
    Math.max(60, size.w - pad * 2),
    Math.max(60, size.h - pad * 2),
    maxUnit,
    widthRef.current,
  );
  useEffect(() => {
    widthRef.current = f.width;
  });
  const u = f.unit;
  const boxes = layout(st, f.width);
  const rect = (b: Box) => ({
    left: pad + f.ox + (b.x - boxW(b) / 2) * u,
    top: pad + f.oy + (b.y - boxH(b) / 2) * u,
    w: boxW(b) * u,
    h: boxH(b) * u,
  });

  /** Where tile t would land on a given side (for the end markers). */
  const ghostBox = (m: Move): Box | null => {
    if (m.side === "C") {
      const [a, b] = TILES[m.t];
      return { t: m.t, x: 0, y: 0, vert: a === b, v1: a, v2: b, arm: "C" };
    }
    const e = ends(st)!;
    const val = m.side === "L" ? e[0] : e[1];
    const [a, b] = TILES[m.t];
    const pl = { t: m.t, inner: val, outer: a === val ? b : a };
    const bx = layout(st, f.width, m.side === "L" ? { L: [pl] } : { R: [pl] });
    return bx.filter((q) => q.arm === m.side).pop() ?? null;
  };

  const centerOf = (b: Box) => {
    const tb = tableRef.current?.getBoundingClientRect();
    const sg = stage.current?.getBoundingClientRect();
    const r = rect(b);
    if (!tb || !sg) return { x: 0, y: 0 };
    return {
      x: tb.left - sg.left + r.left + r.w / 2,
      y: tb.top - sg.top + r.top + r.h / 2,
    };
  };

  /* ------------------------------ flow ------------------------------ */

  const myTurn =
    ready && !st.over && !re && !end && st.turn === 0 && (!online || (tableRound.live && og?.phase === "play"));
  const moves = myTurn ? legal(st, 0) : [];
  const canPlay = new Set(moves.map((m) => m.t));
  const needDraw = myTurn && !moves.length && mustDraw(st);

  const finishRound = (n: State) => {
    const r = n.over!;
    const sc: [number, number] = [score[0], score[1]];
    if (r.winner !== -1) sc[r.winner] += r.pts;
    setScore(sc);
    const target = targetFor(mode);
    const matchOver = sc[0] >= target || sc[1] >= target;
    if (r.winner === 0) {
      sfx.win();
      haptic([20, 40, 20]);
      say("lost", r.reason === "domino" ? pick(v.hop.nervous) : x.blocked);
    } else if (r.winner === 1) {
      sfx.unflag();
      say("happy", r.reason === "domino" ? x.domino : x.blocked);
    } else say("think", x.roundTie);
    if (!matchOver) {
      later(() => setRoundEnd({ r, state: n, score: sc }), 900);
      return;
    }
    const won = sc[0] >= target;
    const res = finishVs("dominoes", mode, won ? "won" : "lost", profile);
    setProfile(res.profile);
    if (won) {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 400);
      say("lost", pick(v.hop.lost));
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(v.hop.win));
    }
    const why =
      r.reason === "domino"
        ? x.leftWith(r.winner === 0, r.pts)
        : x.pipsCompare(r.pips[0], r.pips[1]);
    later(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? x.matchWon : x.matchLost,
          body: `${why} ${won ? v.winBody : v.loseBody}`,
          cells: [
            { label: x.you, value: String(sc[0]) },
            { label: x.hop, value: String(sc[1]) },
            { label: x.rounds, value: String(round) },
          ],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          primary: { label: c.playAgain, onClick: () => newMatch(mode, block) },
        }),
      1500,
    );
  };

  const commit = (n: State) => {
    setSt(n);
    if (n.over) finishRound(n);
  };

  const doPlay = (m: Move, by: 0 | 1, drew = 0) => {
    unlock();
    if (online) {
      // the table checks it and sends the new board back
      setSel(null);
      setDrag(null);
      table.send({ t: "move", m: { play: m } });
      return;
    }
    setSel(null);
    setDrag(null);
    setLesson(null);
    const n = play(st, m);
    freshKey.current++;
    setFresh({ t: m.t, by, key: freshKey.current });
    sfx.snap();
    haptic(10);
    // a ripple where it lands
    later(() => {
      const b = layout(n, widthRef.current ?? f.width).find((q) => q.t === m.t);
      if (!b) return;
      const pt = centerOf(b);
      if (isDouble(m.t)) particles.current?.burst(pt.x, pt.y);
      else
        particles.current?.ripple(
          pt.x,
          pt.y,
          34,
          by === 0 ? "#C8F53B" : "#FFB36B",
        );
    }, 260);
    if (!n.over) {
      if (by === 0) {
        if (isDouble(m.t) && st.center !== null) say("nervous", x.youDouble);
        else if (n.hands[0].length === 1) say("nervous", pick(v.hop.nervous));
        else say("think", pick(v.hop.think));
      } else {
        if (drew) say("think", x.hopDrew(drew));
        else if (n.hands[1].length === 1) say("happy", x.hopLast);
        else if (pick([0, 1, 2]) === 0) say("happy", pick(v.hop.happy));
        else say("idle", v.yourTurn);
      }
    }
    commit(n);
  };

  const doDraw = (by: 0 | 1) => {
    if (online) {
      table.send({ t: "move", m: { draw: true } });
      return;
    }
    const n = draw(st);
    const t = n.hands[by][n.hands[by].length - 1];
    if (by === 0) {
      setFreshHand(t);
      sfx.pop(3);
      haptic(8);
      setLesson(null);
      const still = !legal(n, 0).length;
      if (still && mustDraw(n)) say("think", x.mustDraw);
      else if (still) say("think", x.youPass);
      else say("idle", v.yourTurn);
    } else sfx.pop(6);
    setSt(n);
  };

  // Hops' turn: play, or draw one tile at a time, or pass
  useEffect(() => {
    if (online || !ready || st.over || roundEnd || end || st.turn !== 1) return;
    const ms0 = st.drew ? 420 : st.center === null ? 1100 : 800;
    const id = setTimeout(() => {
      const m = botMove(st, mode);
      if (m) doPlay(m, 1, st.drew);
      else if (mustDraw(st)) doDraw(1);
      else {
        say("think", x.hopPass);
        sfx.unflag();
        commit(pass(st));
      }
    }, ms0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, ready, roundEnd, end]);

  // you can't play and there's nothing to draw: pass for you
  useEffect(() => {
    // online the table passes for whoever is stuck
    if (online || !myTurn || moves.length || mustDraw(st)) return;
    if (st.center === null) return;
    say("think", x.youPass);
    const id = setTimeout(() => commit(pass(st)), 1300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, myTurn]);

  useEffect(() => {
    if (needDraw) say("think", x.mustDraw);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needDraw]);

  // online: a tile went down (either side): land it with a snap and a ripple
  const placedCount = st.L.length + st.R.length + (st.center !== null ? 1 : 0);
  useEffect(() => {
    if (!live || !og.last || placedCount === 0) return;
    const by = rel(og.last.by);
    const t = og.last.t;
    freshKey.current++;
    setFresh({ t, by, key: freshKey.current });
    setFreshHand(null);
    sfx.snap();
    haptic(10);
    later(() => {
      const b = layout(st, widthRef.current ?? f.width).find((q) => q.t === t);
      if (!b) return;
      const pt = centerOf(b);
      if (isDouble(t)) particles.current?.burst(pt.x, pt.y);
      else particles.current?.ripple(pt.x, pt.y, 34, by === 0 ? "#C8F53B" : "#FFB36B");
    }, 260);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, placedCount, view?.round, og?.deal]);

  // online: a new deal re-fits the table; a tile you drew lifts up in your hand
  const prevHand = useRef<number[]>([]);
  useEffect(() => {
    if (!live) return;
    const h = og.hand;
    const prev = prevHand.current;
    prevHand.current = h;
    if (og.phase === "play" && og.turn === me && og.drew > 0 && h.length === prev.length + 1) {
      const t = h.find((q) => !prev.includes(q));
      if (t !== undefined) {
        setFreshHand(t);
        sfx.pop(3);
        haptic(8);
      }
    } else if (og.turn !== me && og.drew > 0) sfx.pop(6);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, og?.hand?.length, og?.drew]);
  useEffect(() => {
    widthRef.current = undefined;
    setFresh(null);
    setFreshHand(null);
    setSel(null);
  }, [og?.deal, view?.round]);

  // online: Hops narrates the table
  const announced = useRef("");
  useEffect(() => {
    if (!live || view.status !== "playing") return;
    if (og.phase === "between") {
      const r = og.recap?.r;
      const first = announced.current !== `${view.round}:${og.deal}`;
      announced.current = `${view.round}:${og.deal}`;
      if (og.ready[me]) say("think", x.waitNext(them));
      else if (!r || r.winner === -1) say("think", x.roundTie);
      else if (r.winner === me) {
        if (first) {
          sfx.win();
          haptic([20, 40, 20]);
        }
        say("happy", x.roundWon);
      } else {
        if (first) sfx.unflag();
        say("think", x.theyWinRound(them));
      }
      return;
    }
    const mine = og.turn === me;
    const lastPass = og.passed[og.passed.length - 1];
    if (og.center === null) {
      if (mine && og.opening !== null) say("idle", x.youLead(name(og.opening)));
      else say("think", x.theyLead(them));
    } else if (mine) {
      if (lastPass !== undefined && lastPass !== me) say("think", x.theyPass(them));
      else if (og.opp === 1) say("nervous", x.theyLast(them));
      else if (!legal(st, 0).length && og.bone > 0) say("think", x.mustDraw);
      else say("idle", v.yourTurn);
    } else if (lastPass === me) say("think", x.youPass);
    else if (og.drew > 0) say("think", x.theyDrew(them, og.drew));
    else say("think", o.theirTurn(them));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, view?.status, og?.phase, og?.turn, og?.drew, og?.deal, placedCount, og?.passed?.length, og?.ready?.join()]);

  const nextRound = () => {
    unlock();
    if (online) {
      table.send({ t: "move", m: { next: true } });
      return;
    }
    const n = sortHand(deal(block));
    setRoundEnd(null);
    setRound((r) => r + 1);
    setFresh(null);
    setFreshHand(null);
    widthRef.current = undefined;
    setSt(n);
    opening(n);
  };

  /* ------------------------------ input ------------------------------ */

  const options = (t: number) => moves.filter((m) => m.t === t);

  const tap = (t: number) => {
    unlock();
    if (!myTurn) return;
    const o = options(t);
    if (!o.length) {
      setSel(null);
      say("think", needDraw ? x.mustDraw : x.noFit);
      sfx.unflag();
      haptic(15);
      return;
    }
    if (o.length === 1) {
      doPlay(o[0], 0);
      return;
    }
    if (sel === t) {
      setSel(null);
      return;
    }
    setSel(t);
    sfx.tap();
    say("think", x.chooseEnd);
  };

  const onDown = (e: RPointerEvent<HTMLButtonElement>, t: number) => {
    if (e.button !== 0 || !myTurn) return;
    dragRef.current = { t, x0: e.clientX, y0: e.clientY, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
  };
  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) > 10 && canPlay.has(d.t)) {
      d.moved = true;
      setSel(d.t);
    }
    if (d.moved) setDrag({ t: d.t, dx, dy });
  };
  const onUp = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (!d.moved) {
      tap(d.t);
      return;
    }
    setDrag(null);
    const tb = tableRef.current?.getBoundingClientRect();
    const o = options(d.t);
    if (!tb || !o.length) return;
    const px = e.clientX - tb.left;
    const py = e.clientY - tb.top;
    if (px < -30 || py < -30 || px > tb.width + 30 || py > tb.height + 40) {
      setSel(null);
      return;
    }
    let best = o[0];
    let bd = Infinity;
    for (const m of o) {
      const g = ghostBox(m);
      if (!g) continue;
      const r = rect(g);
      const dd = Math.hypot(r.left + r.w / 2 - px, r.top + r.h / 2 - py);
      if (dd < bd) {
        bd = dd;
        best = m;
      }
    }
    doPlay(best, 0);
  };

  const useTeach = () => {
    unlock();
    if (!myTurn || online) return;
    const l = teach({ ...st, turn: 0 });
    if (!l) return;
    let text: string;
    if (st.center === null && "move" in l) text = x.teach.start(name(l.move.t));
    else if (!("move" in l)) text = x.teach[l.kind](l.ends[0], l.ends[1]);
    else {
      const t = name(l.move.t);
      switch (l.kind) {
        case "only":
        case "out":
        case "safe":
          text = x.teach[l.kind](t);
          break;
        case "block":
          text = x.teach.block(t, l.n!, l.ends?.[0], l.ends?.[1]);
          break;
        case "double":
          text = x.teach.double(t, l.n!);
          break;
        case "heavy":
          text = x.teach.heavy(t, l.heavy);
          break;
        case "keep":
          text = x.teach.keep(t, l.n!, l.count!);
          break;
      }
    }
    const les: Lesson =
      "move" in l ? { text, move: l.move } : { text, bone: l.kind === "draw" };
    setLesson(les);
    setSel(les.move && options(les.move.t).length > 1 ? les.move.t : null);
    say("think", text);
    sfx.flag();
  };



  /* ------------------------------ view ------------------------------ */

  const hand = st.hands[0];
  // two rows when the hand gets long
  const gap = 6;
  const perRow =
    hand.length > 9 ? Math.ceil(hand.length / 2) : Math.max(hand.length, 7);
  const tw = Math.max(
    28,
    Math.min(
      // a big table (full screen, a tall window) gets bigger tiles
      size.w > 600 ? (size.h > 480 ? 84 : 60) : 46,
      // a short table keeps its room: the hand never takes more than about a quarter of it
      Math.max(36, Math.floor(size.h / 4)),
      Math.floor((size.hand - gap * (perRow - 1)) / perRow),
    ),
  );

  const ghosts: Move[] = sel !== null ? options(sel) : [];
  const target = online ? (og?.target ?? 100) : targetFor(mode);
  const shownScore: [number, number] = online ? (live ? [og.score[me], og.score[1 - me]] : [0, 0]) : score;
  const turnLabel = online
    ? live && view.status === "playing" && og.phase === "play"
      ? st.turn === 0
        ? v.yourTurn
        : o.theirTurn(them)
      : "—"
    : st.over || roundEnd || end
      ? "—"
      : st.turn === 0
        ? v.yourTurn
        : v.hopTurn;
  const e = ends(st);

  const modes: { id: Level; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...(onlineMode(table, embedded, "online", o.online) as { id: Level; label: string }[]),
  ];
  const deal_ = online ? (og?.deal ?? 1) : round;
  const waitingNext = live && og.phase === "between" && og.ready[me];

  // online: a domino back and how many each seat holds, on its plate
  const plateTile = () => <Tile a={0} b={0} vert back className={s.plateTile} />;
  const handCount = (n: number) => (
    <>
      <span className={s.handFull}>{x.inHand(n)}</span>
      <span className={s.handNum} aria-hidden="true">{n}</span>
    </>
  );
  const plateHand = (seat: number) => handCount(st.hands[seat === view?.you ? 0 : 1].length);

  const handEl = (
        <div ref={handRef} className={s.hand} role="group" aria-label={x.hand}>
          {hand.map((t) => {
            const can = canPlay.has(t);
            const dragging = drag && drag.t === t;
            const teachIt = lesson?.move?.t === t;
            return (
              <button
                key={t}
                type="button"
                className={[
                  s.handTile,
                  can ? s.can : "",
                  sel === t ? s.sel : "",
                  teachIt ? s.teach : "",
                  dragging ? s.dragging : "",
                  freshHand === t ? s.drawn : "",
                ].join(" ")}
                style={
                  {
                    width: tw,
                    height: tw * 2,
                    "--dx": `${dragging ? drag.dx : 0}px`,
                    "--dy": `${dragging ? drag.dy : 0}px`,
                  } as CSSProperties
                }
                aria-label={name(t)}
                aria-disabled={!can}
                onPointerDown={(ev) => onDown(ev, t)}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => {
                  dragRef.current = null;
                  setDrag(null);
                }}
                onClick={(ev) => {
                  // pointer input is handled above; this is for keyboard players
                  if (ev.detail === 0) tap(t);
                }}
              >
                <Tile a={TILES[t][0]} b={TILES[t][1]} vert />
              </button>
            );
          })}
        </div>
  );
  // the boneyard sits in the table's top-right corner (the approved mockups), the "Block" tag there in block games
  const boneEl = !block ? (
            <button
              type="button"
              className={`${s.bone} ${needDraw ? s.boneGo : ""} ${lesson?.bone ? s.boneTeach : ""}`}
              onClick={() => {
                unlock();
                if (needDraw) doDraw(0);
              }}
              disabled={!needDraw}
              aria-label={`${x.boneyard}: ${x.boneLeft(st.bone.length)}`}
            >
              <span className={s.pile} aria-hidden="true">
                {st.bone.length > 0 && (
                  <Tile a={0} b={0} back className={s.pileTile} />
                )}
                {st.bone.length > 1 && (
                  <Tile a={0} b={0} back className={s.pileTile} />
                )}
              </span>
              <span className={s.boneText}>
                <small>{x.boneyard}</small>
                <b>{st.bone.length}</b>
              </span>
            </button>
          ) : (
            <span className={s.blockTag}>{x.blockRules}</span>
          );
  // against Hops: his strip on top (his tiles face down) and yours under the hand, built like the online plates
  const myTurnNow = !online && !st.over && !roundEnd && !end && st.turn === 0;
  const hopStrip = (
    <div className={`${sp.row} ${s.strip}`} data-who="them">
      <div className={sp.plate} data-active={!online && !st.over && !roundEnd && !end && st.turn === 1 ? true : undefined}>
        <span className={sp.face} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hop/face-idle.svg" alt="" width={36} height={36} className={s.hopFace} />
        </span>
        <span className={sp.who}>
          <span className={sp.name}>
            <b>{x.hop}</b>
          </span>
          <small className={sp.lv}>{modes.find((m) => m.id === mode)?.label}</small>
        </span>
        <span
          className={s.hopBacks}
          aria-label={x.hopHand(st.hands[1].length)}
          role="img"
        >
          {st.hands[1].map((tt, i) => (
            <span key={tt} className={s.backSlot} style={{ "--i": i } as CSSProperties}>
              <Tile a={0} b={0} vert back className={s.back} />
            </span>
          ))}
        </span>
        <span className={sp.stat}>{handCount(st.hands[1].length)}</span>
      </div>
    </div>
  );
  const youStrip = (
    <div className={`${sp.row} ${s.strip}`} data-who="me">
      <div className={sp.plate} data-active={myTurnNow || undefined}>
        <span className={sp.face} aria-hidden="true">
          <span className={sp.disc} style={{ background: "#e9a46a" }} />
        </span>
        <span className={sp.who}>
          <span className={sp.name}>
            <b>{x.you}</b>
          </span>
          {myTurnNow ? <small className={sp.turn}>{turnLabel}</small> : <small className={sp.lv}>{turnLabel}</small>}
        </span>
        <span className={sp.piece}>{plateTile()}</span>
        <span className={sp.stat}>{handCount(st.hands[0].length)}</span>
      </div>
    </div>
  );
  return (
    <GameShell
      locale={locale}
      room={{
        id: "dominoes",
        title: gameName("dominoes", locale),
        board: true,
        flat: true,
        modeSub: online
          ? narrow
            ? `${shownScore[0]}–${shownScore[1]} · ${x.target(target).toLowerCase()}`
            : `${x.target(target).toLowerCase()} · ${x.boneyard.toLowerCase()} ${st.bone.length}`
          : `${block ? x.blockRules : x.drawRules} · ${x.target(target).toLowerCase()}`,
        onPlay: (m) => {
          setBlock(nextBlock);
          try {
            localStorage.setItem(RULES_KEY, nextBlock ? "block" : "draw");
          } catch {
            /* storage unavailable */
          }
          newMatch(m as Level, nextBlock);
        },
        inPlay: !online && !end && nextBlock === block,
        startScreen: (api) => (
          <DominoStart
            api={api}
            locale={locale}
            title={gameName("dominoes", locale)}
            target={targetFor((api.pick as Level) ?? mode)}
            block={nextBlock}
            onRules={setNextBlock}
            Tile={Tile}
          />
        ),
      }}
      scene="mahjong"
      modes={modes}
      mode={online ? "online" : mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") {
          table.setProblem(null);
          goOnline();
        } else newMatch(m as Level, block);
      }}
      stats={online ? null : (
        <Stat label={`${x.you} / ${oppName} · ${x.target(target)}`}>
          <span className={`${sh.score3} ${s.score}`}>
            <span className={s.scoreName}>{x.you}</span>
            <b>{shownScore[0]}</b>–<b>{shownScore[1]}</b>
            <span className={s.scoreName}>{oppName}</span>
          </span>
        </Stat>
      )}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={lesson?.text}
      teach={!online ? { onClick: useTeach, disabled: !myTurn } : null}
      overlay={
        online && table.phase !== "live" && !end ? (
          <OnlineOverlay table={table} locale={locale} game="dominoes" />
        ) : re && peekRound ? (
          <PeekBar floating locale={locale} onBack={() => setPeekRound(false)} />
        ) : (
          re && (
          <div className={ms.end} role="dialog" aria-label={x.round(deal_)}>
            <div
              className={`${ms.card} ${s.roundCard}`}
              data-result={re.r.winner === 0 ? "won" : "lost"}
            >
              <small className={s.kicker}>{x.round(deal_)}</small>
              <h2 className={s.roundTitle}>
                {re.r.winner === 0
                  ? x.roundWon
                  : re.r.winner === 1
                    ? online
                      ? x.theyWinRound(oppName)
                      : x.roundLost
                    : x.roundTie}
              </h2>
              <p className={ms.endBody}>
                {re.r.reason === "domino"
                  ? `${x.domino} ${online && re.r.winner === 0 ? x.theyLeftWith(oppName, re.r.pts) : x.leftWith(re.r.winner === 0, re.r.pts)}`
                  : `${x.blocked} ${online ? x.pipsVs(oppName, re.r.pips[0], re.r.pips[1]) : x.pipsCompare(re.r.pips[0], re.r.pips[1])}`}
              </p>
              {re.r.winner >= 0 && (
                <p className={s.gain}>
                  {x.gain(
                    re.r.winner === 0 ? x.you : oppName,
                    re.r.pts,
                  )}
                </p>
              )}
              {re.state.hands[1].length > 0 && (
                <div
                  className={s.reveal}
                  aria-label={online ? x.theirHand(oppName, re.state.hands[1].length) : x.hopHand(re.state.hands[1].length)}
                >
                  <span>{oppName}</span>
                  <div>
                    {re.state.hands[1].map((t) => (
                      <Tile
                        key={t}
                        a={TILES[t][0]}
                        b={TILES[t][1]}
                        vert
                        className={s.mini}
                      />
                    ))}
                  </div>
                </div>
              )}
              {re.state.hands[0].length > 0 && (
                <div className={s.reveal}>
                  <span>{x.you}</span>
                  <div>
                    {re.state.hands[0].map((t) => (
                      <Tile
                        key={t}
                        a={TILES[t][0]}
                        b={TILES[t][1]}
                        vert
                        className={s.mini}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div className={s.bars}>
                {([0, 1] as const).map((p) => (
                  <div key={p} className={s.bar}>
                    <span>{p === 0 ? x.you : oppName}</span>
                    <span className={s.track}>
                      <span
                        className={p === 0 ? s.fillYou : s.fillHop}
                        style={{
                          width: `${Math.min(100, (re.score[p] / target) * 100)}%`,
                        }}
                      />
                    </span>
                    <b>{re.score[p]}</b>
                  </div>
                ))}
                <small>{x.target(target)}</small>
              </div>
              <button
                type="button"
                className={ms.play}
                onClick={nextRound}
                disabled={waitingNext}
                autoFocus
              >
                {waitingNext ? x.waitNext(oppName) : x.nextRound}
              </button>
              <SeeBoardButton locale={locale} onClick={() => setPeekRound(true)} />
            </div>
          </div>
        )
        )
      }
      below={online ? <OnlineBar table={table} locale={locale} colors={["#C8F53B", "#FFB36B"]} plates /> : null}
    >
      <div className={s.game}>
        {online ? (
          <SeatPlates className={s.strip} table={table} locale={locale} colors={["#C8F53B", "#FFB36B"]} who="them" piece={plateTile} stat={plateHand} />
        ) : (
          hopStrip
        )}
        <div
          ref={tableRef}
          className={s.table}
          role="group"
          aria-label={`${x.table}${e ? `: ${e[0]} · ${e[1]}` : ""}`}
        >
          {boxes.map((b) => {
            const r = rect(b);
            const isFresh = fresh && fresh.t === b.t;
            return (
              <span
                key={b.t}
                className={s.placed}
                style={
                  {
                    width: r.w,
                    height: r.h,
                    transform: `translate(${r.left}px, ${r.top}px)`,
                  } as CSSProperties
                }
              >
                <span
                  key={isFresh ? fresh.key : 0}
                  className={
                    isFresh ? (fresh.by === 0 ? s.landYou : s.landHop) : s.still
                  }
                  style={
                    {
                      "--fx": `${size.w / 2 - r.left - r.w / 2}px`,
                      "--fy":
                        fresh?.by === 0
                          ? `${size.h + 40 - r.top}px`
                          : `${-60 - r.top}px`,
                    } as CSSProperties
                  }
                >
                  <Tile a={b.v1} b={b.v2} vert={b.vert} />
                </span>
              </span>
            );
          })}
          {ghosts.map((m) => {
            const g = ghostBox(m);
            if (!g) return null;
            const r = rect(g);
            const teachIt =
              lesson?.move &&
              lesson.move.t === m.t &&
              lesson.move.side === m.side;
            return (
              <button
                key={m.side}
                type="button"
                className={`${s.ghost} ${teachIt ? s.ghostTeach : ""}`}
                style={{
                  width: r.w,
                  height: r.h,
                  transform: `translate(${r.left}px, ${r.top}px)`,
                }}
                onClick={() => doPlay(m, 0)}
                aria-label={m.side === "L" ? x.left : x.right}
              >
                <Tile a={g.v1} b={g.v2} vert={g.vert} />
              </button>
            );
          })}
          <div className={s.boneCorner}>{boneEl}</div>
        </div>
        <div className={s.ledge}>{handEl}</div>
        {online ? (
          <SeatPlates className={s.strip} table={table} locale={locale} colors={["#C8F53B", "#FFB36B"]} who="me" piece={plateTile} stat={plateHand} />
        ) : (
          youStrip
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- Tiles: ivory faces on a wooden back, lake-blue pips ---------------- */

const SPOTS: Record<number, [number, number][]> = {
  0: [],
  1: [[25, 25]],
  2: [
    [14, 14],
    [36, 36],
  ],
  3: [
    [13, 13],
    [25, 25],
    [37, 37],
  ],
  4: [
    [14, 14],
    [36, 14],
    [14, 36],
    [36, 36],
  ],
  5: [
    [13, 13],
    [37, 13],
    [25, 25],
    [13, 37],
    [37, 37],
  ],
  6: [
    [14, 12],
    [36, 12],
    [14, 25],
    [36, 25],
    [14, 38],
    [36, 38],
  ],
};

function Pips({
  n,
  ox,
  oy,
  swap,
}: {
  n: number;
  ox: number;
  oy: number;
  swap: boolean;
}) {
  return (
    <>
      {SPOTS[n].map(([px, py], i) => {
        const cx = ox + (swap ? py : px);
        const cy = oy + (swap ? px : py);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy + 0.8} r="5" fill="#fff" opacity=".7" />
            <circle cx={cx} cy={cy} r="5" fill="url(#gl-dm-pip)" />
          </g>
        );
      })}
    </>
  );
}

export function Tile({
  a,
  b,
  vert,
  back,
  className,
}: {
  a: number;
  b: number;
  vert?: boolean;
  back?: boolean;
  className?: string;
}) {
  const W = vert ? 50 : 100;
  const H = vert ? 100 : 50;
  // the sponsor's tile back (gamelake.com only), drawn inside the tile's border in place of the lily pad
  const sponsorBack = useWornBack();
  const clipId = `gl-dmb-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox={`-2 -2 ${W + 4} ${H + 5}`}
      className={`${s.tile} ${className ?? ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gl-dm-ivory" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".6" stopColor="#f6ead0" />
          <stop offset="1" stopColor="#e6d3ad" />
        </linearGradient>
        <linearGradient id="gl-dm-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b47a45" />
          <stop offset=".55" stopColor="#8a5530" />
          <stop offset="1" stopColor="#5e3518" />
        </linearGradient>
        <radialGradient id="gl-dm-pip" cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor="#3fc4cf" />
          <stop offset=".6" stopColor="#13798a" />
          <stop offset="1" stopColor="#0b4f5e" />
        </radialGradient>
      </defs>
      {/* wooden body, showing under the face */}
      <rect x="0" y="2.5" width={W} height={H} rx="8" fill="#5e3518" />
      {back ? (
        <g>
          <rect
            x="0"
            y="0"
            width={W}
            height={H}
            rx="8"
            fill="url(#gl-dm-wood)"
            stroke="#4a2810"
            strokeWidth="1.5"
          />
          <rect
            x="5"
            y="5"
            width={W - 10}
            height={H - 10}
            rx="5"
            fill="none"
            stroke="#c99560"
            strokeOpacity=".45"
            strokeWidth="1.5"
          />
          {back && sponsorBack ? (
            <>
              <clipPath id={clipId}>
                <rect x="6" y="6" width={W - 12} height={H - 12} rx="4" />
              </clipPath>
              {/* the picture is portrait (1:2); lying tiles turn it a quarter */}
              <g clipPath={`url(#${clipId})`}>
                <image
                  href={sponsorBack}
                  preserveAspectRatio="xMidYMid slice"
                  {...(vert
                    ? { x: 6, y: 6, width: W - 12, height: H - 12 }
                    : { x: W / 2 - (H - 12) / 2, y: H / 2 - (W - 12) / 2, width: H - 12, height: W - 12, transform: `rotate(-90 ${W / 2} ${H / 2})` })}
                />
              </g>
            </>
          ) : (
            <path
              d={`M${W / 2} ${H / 2} L${W / 2 + 3} ${H / 2 - 9} A10 10 0 1 1 ${W / 2 - 3} ${H / 2 - 9} Z`}
              fill="#6cc24a"
              stroke="#2f6d22"
              strokeWidth="1.2"
            />
          )}
        </g>
      ) : (
        <g>
          <rect
            x="0"
            y="0"
            width={W}
            height={H}
            rx="8"
            fill="url(#gl-dm-ivory)"
            stroke="#b08a5a"
            strokeWidth="1.5"
          />
          {vert ? (
            <path
              d="M7 50 H43"
              stroke="#a88457"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M50 7 V43"
              stroke="#a88457"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
          <circle
            cx={W / 2}
            cy={H / 2}
            r="2.6"
            fill="#c9a24a"
            stroke="#8a6a26"
            strokeWidth=".8"
          />
          <Pips n={a} ox={0} oy={0} swap={!vert} />
          <Pips n={b} ox={vert ? 0 : 50} oy={vert ? 50 : 0} swap={!vert} />
          <path
            d={`M6 4 H${W - 6}`}
            stroke="#fff"
            strokeOpacity=".8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
