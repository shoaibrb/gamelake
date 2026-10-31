"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import ms from "../minesweeper/minesweeper.module.css";
import { PeekBar, SeeBoardButton, useEndPeek } from "../shared/EndPeek";
import { GameShell, Stat, StarIcon, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import {
  N,
  canPlaceAnywhere,
  fits,
  isOver,
  place,
  preview,
  start,
  suggest,
  type Lines,
  type Mode,
  type Piece,
  type State,
  type Suggestion,
} from "./engine";
import { bpStrings, describeLines } from "./strings";
import s from "./blockpuzzle.module.css";
import { takeDailyLink } from "../shared/dailies";

/** Score that counts as a win (and fills the progress bar); stars at 1×, 2× and 3×. */
const TARGET: Record<Mode, number> = {
  easy: 1000,
  medium: 1500,
  hard: 1200,
  daily: 1200,
};
const SAVE = "gl-blockpuzzle-save";
const bestKey = (m: Mode) =>
  `gl-blockpuzzle-best-${m === "daily" ? `daily-${todayKey()}` : m}`;

type Save = {
  mode: Mode;
  day: string | null;
  state: State;
  prev: State | null;
  undoUsed: boolean;
  reached: boolean;
};
type Drag = {
  slot: number;
  pointerId: number;
  offX: number;
  offY: number;
  x: number;
  y: number;
  sx: number;
  sy: number;
  moved: boolean;
  grid: DOMRect;
  pitch: number;
};
type Burst = {
  key: number;
  cells: { i: number; color: number; delay: number }[];
};
type Pop = { key: number; r: number; c: number; text: string; hot: boolean };

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Row/column/box references for the lines a move completes. */
function lineRefs(l: Lines) {
  return [
    ...l.rows.map((i) => ({ kind: "row" as const, i })),
    ...l.cols.map((i) => ({ kind: "col" as const, i })),
    ...l.boxes.map((i) => ({ kind: "box" as const, i })),
  ];
}

export function BlockPuzzle({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = bpStrings[locale];
  const [mode, setMode] = useState<Mode>("medium");
  const [state, setState] = useState<State | null>(null);
  const [prev, setPrev] = useState<State | null>(null);
  const [undoUsed, setUndoUsed] = useState(false);
  const [reached, setReached] = useState(false);
  const [over, setOver] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [peekStuck, setPeekStuck] = useEndPeek(stuck);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [lesson, setLesson] = useState<(Suggestion & { text: string }) | null>(
    null,
  );
  const [dragSlot, setDragSlot] = useState<number | null>(null);
  const [ghost, setGhost] = useState<{
    slot: number;
    r: number;
    c: number;
  } | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ r: number; c: number } | null>(null);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [pops, setPops] = useState<Pop[]>([]);
  const [dropped, setDropped] = useState<Set<number>>(new Set());
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!state);
  const stage = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const floatEl = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const drag = useRef<Drag | null>(null);
  const day = useRef<string | null>(null);
  const recorded = useRef(false);
  const fxKey = useRef(1);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const seed =
        m === "daily"
          ? hashSeed(`blockpuzzle-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setState(start(m, seed));
      setPrev(null);
      setUndoUsed(false);
      setReached(false);
      setOver(false);
      setStuck(false);
      setEnd(null);
      setLesson(null);
      setSel(null);
      setGhost(null);
      setBursts([]);
      recorded.current = false;
      setBest(store<number>(bestKey(m)) ?? 0);
      say(
        "idle",
        m === "daily"
          ? `${c.dailyTitle(dailyNumber())} · ${t.hop.daily(TARGET.daily)}`
          : t.hop.start,
      );
    },
    [c, t, say],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-blockpuzzle-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = takeDailyLink();
    if (
      sv &&
      (!deep || sv.mode === "daily") &&
      sv.state?.board?.length === N * N &&
      (sv.mode !== "daily" || sv.day === todayKey()) &&
      !isOver(sv.state)
    ) {
      setMode(sv.mode);
      day.current = sv.day;
      setState(sv.state);
      setPrev(sv.prev);
      setUndoUsed(sv.undoUsed);
      setReached(sv.reached);
      setBest(store<number>(bestKey(sv.mode)) ?? 0);
    } else begin(deep ? "daily" : "medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!state || over) return;
    store<Save>(SAVE, {
      mode,
      day: day.current,
      state,
      prev,
      undoUsed,
      reached,
    });
  }, [state, prev, undoUsed, reached, mode, over]);

  // No page scroll (or pull-to-refresh) while a piece is held.
  useEffect(() => {
    const stop = (e: TouchEvent) => {
      if (drag.current) e.preventDefault();
    };
    document.addEventListener("touchmove", stop, { passive: false });
    return () => document.removeEventListener("touchmove", stop);
  }, []);

  const finish = useCallback(
    (final: State) => {
      setOver(true);
      setStuck(false);
      store(SAVE, null);
      const target = TARGET[mode];
      const won = final.score >= target;
      let r: ReturnType<typeof recordGame> | null = null;
      if (!recorded.current) {
        recorded.current = true;
        const p = profile ?? loadProfile();
        r = recordGame(p, {
          won,
          score: final.score,
          difficulty: `blockpuzzle-${mode === "daily" ? "medium" : mode}`,
          daily: mode === "daily" ? todayKey() : null,
        });
        setProfile({ ...p });
        if (mode === "daily") {
          store(`gl-blockpuzzle-daily-${todayKey()}`, 1);
          setDailyDone(true);
        }
      }
      say(won ? "win" : "lost", t.hop.over);
      if (won) sfx.win();
      else sfx.boom();
      setTimeout(
        () =>
          setEnd({
            result: won ? "won" : "lost",
            title: won ? t.wonTitle : t.overTitle,
            body: won ? t.wonBody(target) : t.overBody,
            stars:
              final.score >= target * 3 ? 3 : final.score >= target * 2 ? 2 : 1,
            cells: [
              { label: c.score, value: final.score.toLocaleString(locale) },
              { label: t.lines, value: String(final.lines) },
              {
                label: t.best,
                value: Math.max(best, final.score).toLocaleString(locale),
              },
            ],
            xp: r?.xpGained ?? 0,
            hats: r?.newHats ?? [],
            leveled: r?.leveledUp ?? false,
            primary: {
              label: c.playAgain,
              onClick: () => begin(mode === "daily" ? "medium" : mode),
            },
          }),
        900,
      );
    },
    [mode, profile, say, t, c, locale, best, begin],
  );

  /** Middle of a board cell, in stage coordinates (for particles). */
  const cellPt = (r: number, cc: number) => {
    const g = grid.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!g || !st) return { x: 0, y: 0 };
    const p = g.width / N;
    return {
      x: g.left - st.left + (cc + 0.5) * p,
      y: g.top - st.top + (r + 0.5) * p,
    };
  };

  const commit = (slot: number, r: number, cc: number): boolean => {
    if (!state || over || stuck || end) return false;
    const piece = state.tray[slot];
    if (!piece) return false;
    const pv = fits(state.board, piece, r, cc)
      ? preview(state.board, piece, r, cc)
      : null;
    const res = place(state, slot, r, cc);
    if (!res || !pv) return false;
    unlock();
    if (mode === "easy" && !undoUsed) setPrev(state);
    setState(res.s);
    setLesson(null);
    setSel(null);
    setGhost(null);
    const own = piece.cells.map(([dr, dc]) => (r + dr) * N + cc + dc);
    setDropped(new Set(own));
    setTimeout(() => setDropped(new Set()), 260);
    const n =
      res.lines.rows.length + res.lines.cols.length + res.lines.boxes.length;
    const cr = r + (piece.h - 1) / 2;
    const ccen = cc + (piece.w - 1) / 2;
    const key = fxKey.current++;
    setPops((ps) => [
      ...ps.slice(-3),
      {
        key,
        r: cr,
        c: ccen,
        text: `+${res.gained}${n > 1 ? ` · ${t.combo(n)}` : res.streak > 1 ? ` · ${t.streak(res.streak)}` : ""}`,
        hot: n > 1 || res.streak > 1,
      },
    ]);
    setTimeout(() => setPops((ps) => ps.filter((x) => x.key !== key)), 1100);
    if (n) {
      const cells = [...res.cleared].map((i) => {
        const d = Math.hypot(Math.floor(i / N) - cr, (i % N) - ccen);
        return { i, color: pv.placed[i], delay: Math.round(d * 28) };
      });
      setBursts((b) => [...b.slice(-2), { key, cells }]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.key !== key)), 900);
      const centers = [
        ...res.lines.rows.map((i) => cellPt(i, 4)),
        ...res.lines.cols.map((i) => cellPt(4, i)),
        ...res.lines.boxes.map((i) =>
          cellPt(Math.floor(i / 3) * 3 + 1, (i % 3) * 3 + 1),
        ),
      ];
      centers
        .slice(0, 5)
        .forEach((p, k) =>
          setTimeout(
            () => particles.current?.splash(p.x, p.y, 1 + n * 0.3),
            k * 60,
          ),
        );
      const pc = cellPt(cr, ccen);
      particles.current?.ripple(pc.x, pc.y, 80 + n * 40, "#C8F53B");
      if (n >= 3) particles.current?.burst(pc.x, pc.y);
      sfx.cascade(res.cleared.size);
      haptic(n > 1 ? [12, 30, 12] : 14);
      if (n >= 3 || res.streak >= 4)
        say(
          "win",
          res.streak >= 4 ? t.hop.streak(res.streak) : pick(t.hop.big),
        );
      else if (n === 2) say("happy", pick(t.hop.double));
      else if (res.streak >= 2) say("happy", t.hop.streak(res.streak));
      else if (Math.random() < 0.5) say("happy", pick(t.hop.nice));
    } else {
      sfx.pop(piece.cells.length);
      haptic(6);
    }
    const sc = res.s.score;
    if (sc > best) {
      setBest(sc);
      store(bestKey(mode), sc);
    }
    if (!reached && sc >= TARGET[mode]) {
      setReached(true);
      setTimeout(() => {
        particles.current?.fireworks();
        sfx.win();
        say("win", t.hop.target);
      }, 350);
    }
    if (isOver(res.s)) {
      if (mode === "easy" && !undoUsed) {
        setStuck(true);
        say("nervous", t.hop.stuck);
        sfx.unflag();
      } else setTimeout(() => finish(res.s), 450);
    } else if (
      !n &&
      res.s.board.filter(Boolean).length >= 52 &&
      Math.random() < 0.35
    )
      say("nervous", t.hop.tight);
    return true;
  };

  const undo = () => {
    if (!prev || mode !== "easy" || undoUsed || over) return;
    setState(prev);
    setPrev(null);
    setUndoUsed(true);
    setStuck(false);
    setLesson(null);
    setSel(null);
    sfx.unflag();
    say("happy", t.hop.undone);
  };

  /* ---------- Teach me ---------- */
  const useTeach = () => {
    if (!state || over || stuck) return;
    const sg = suggest(state);
    if (!sg) return;
    const parts: string[] = [];
    if (sg.why === "clear") {
      const refs = lineRefs(sg.lines);
      parts.push(t.teach.clear(describeLines(t, refs), refs.length > 1));
    } else if (sg.why === "almost" && sg.near)
      parts.push(
        t.teach.almost(
          t.line({ kind: sg.near.kind, i: sg.near.i }),
          sg.near.gaps,
        ),
      );
    else parts.push(t.teach.snug);
    if (sg.bigFirst) parts.push(t.teach.bigFirst);
    else if (sg.middleOpen) parts.push(t.teach.middle);
    const text = parts.join(" ");
    setLesson({ ...sg, text });
    setSel(null);
    say("think", text);
    sfx.flag();
  };

  /* ---------- Dragging ---------- */
  const gridGeom = () => {
    const g = grid.current!.getBoundingClientRect();
    return { g, pitch: g.width / N };
  };

  /** Where the held piece would land, given its top-left corner on screen. */
  const snap = (d: Drag, piece: Piece) => {
    const fr = (d.y - d.offY - d.grid.top) / d.pitch;
    const fc = (d.x - d.offX - d.grid.left) / d.pitch;
    const tol = 0.75;
    if (
      fr < -tol ||
      fc < -tol ||
      fr > N - piece.h + tol ||
      fc > N - piece.w + tol
    )
      return null;
    const r = Math.min(N - piece.h, Math.max(0, Math.round(fr)));
    const cc = Math.min(N - piece.w, Math.max(0, Math.round(fc)));
    return { r, c: cc };
  };

  const moveFloat = (d: Drag) => {
    const el = floatEl.current;
    if (el)
      el.style.transform = `translate3d(${d.x - d.offX}px, ${d.y - d.offY}px, 0)`;
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>, slot: number) => {
    if (!state || over || stuck || end || drag.current) return;
    const piece = state.tray[slot];
    if (!piece || !grid.current) return;
    e.preventDefault();
    unlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    const { g, pitch } = gridGeom();
    const touch = e.pointerType !== "mouse";
    const pw = piece.w * pitch;
    const ph = piece.h * pitch;
    // On a touch screen the piece floats well above the finger so it stays in view.
    const lift = touch ? Math.max(56, pitch * 1.4) : 0;
    drag.current = {
      slot,
      pointerId: e.pointerId,
      offX: pw / 2,
      offY: touch ? ph + lift : ph / 2,
      x: e.clientX,
      y: e.clientY,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      grid: g,
      pitch,
    };
    setDragSlot(slot);
    setSel(null);
    sfx.tap();
    haptic(5);
  };

  // The lifted piece grows out of the tray up to the finger.
  useLayoutEffect(() => {
    const d = drag.current;
    const el = floatEl.current;
    if (dragSlot === null || !d || !el) return;
    const from = slots.current[dragSlot]
      ?.querySelector<HTMLElement>("[data-piece]")
      ?.getBoundingClientRect();
    if (from) {
      el.style.transition = "none";
      el.style.transform = `translate3d(${from.left}px, ${from.top}px, 0) scale(${from.width / el.offsetWidth})`;
      void el.offsetWidth;
    }
    el.style.transition = "transform 120ms cubic-bezier(.2,.8,.3,1)";
    moveFloat(d);
    const tm = setTimeout(() => {
      if (floatEl.current) floatEl.current.style.transition = "none";
    }, 130);
    return () => clearTimeout(tm);
  }, [dragSlot]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId || !state) return;
    d.x = e.clientX;
    d.y = e.clientY;
    if (Math.hypot(d.x - d.sx, d.y - d.sy) > 6) d.moved = true;
    moveFloat(d);
    const piece = state.tray[d.slot]!;
    const sp = snap(d, piece);
    const ok = sp && fits(state.board, piece, sp.r, sp.c);
    setGhost((g) => {
      if (!ok) return g ? null : g;
      if (g && g.r === sp.r && g.c === sp.c && g.slot === d.slot) return g;
      return { slot: d.slot, r: sp.r, c: sp.c };
    });
  };

  const settleBack = (slot: number) => {
    const el = floatEl.current;
    const to = slots.current[slot]
      ?.querySelector<HTMLElement>("[data-piece]")
      ?.getBoundingClientRect();
    if (el && to) {
      el.style.transition =
        "transform 200ms cubic-bezier(.3,.7,.4,1), opacity 200ms";
      el.style.transform = `translate3d(${to.left}px, ${to.top}px, 0) scale(${to.width / el.offsetWidth})`;
      setTimeout(() => setDragSlot(null), 200);
    } else setDragSlot(null);
  };

  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId || !state) return;
    drag.current = null;
    d.x = e.clientX;
    d.y = e.clientY;
    const piece = state.tray[d.slot]!;
    if (!d.moved) {
      // a tap picks the piece up for tap-to-place / the keyboard
      settleBack(d.slot);
      setGhost(null);
      setSel((x) => (x === d.slot ? null : d.slot));
      setCursor(firstFit(state.board, piece));
      return;
    }
    const sp = snap(d, piece);
    setGhost(null);
    if (sp && commit(d.slot, sp.r, sp.c)) setDragSlot(null);
    else {
      if (sp) haptic(10);
      sfx.unflag();
      settleBack(d.slot);
    }
  };

  const onCancel = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setGhost(null);
    settleBack(d.slot);
  };

  /* ---------- Tap / keyboard placement ---------- */
  const anchor = (piece: Piece, r: number, cc: number) => ({
    r: Math.min(N - piece.h, Math.max(0, r - Math.floor((piece.h - 1) / 2))),
    c: Math.min(N - piece.w, Math.max(0, cc - Math.floor((piece.w - 1) / 2))),
  });
  const cellAt = (e: RPointerEvent) => {
    const g = grid.current!.getBoundingClientRect();
    const p = g.width / N;
    const r = Math.floor((e.clientY - g.top) / p);
    const cc = Math.floor((e.clientX - g.left) / p);
    return r >= 0 && cc >= 0 && r < N && cc < N ? { r, c: cc } : null;
  };
  const onBoardMove = (e: RPointerEvent) => {
    if (sel === null || !state || e.pointerType !== "mouse") return;
    const at = cellAt(e);
    const piece = state.tray[sel];
    if (at && piece) setCursor(anchor(piece, at.r, at.c));
  };
  const onBoardUp = (e: RPointerEvent) => {
    if (sel === null || !state) return;
    const at = cellAt(e);
    const piece = state.tray[sel];
    if (!at || !piece) return;
    const a = anchor(piece, at.r, at.c);
    if (!commit(sel, a.r, a.c)) {
      setCursor(a);
      haptic(10);
      sfx.unflag();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!state || over || stuck || end) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (["1", "2", "3"].includes(e.key)) {
        const k = Number(e.key) - 1;
        const piece = state.tray[k];
        if (!piece) return;
        setSel(k);
        setCursor((cu) =>
          cu && cu.r <= N - piece.h && cu.c <= N - piece.w
            ? cu
            : firstFit(state.board, piece),
        );
        return;
      }
      if (sel === null) return;
      const piece = state.tray[sel];
      if (!piece) return;
      const cu = cursor ?? { r: 0, c: 0 };
      const mv: Record<string, [number, number]> = {
        ArrowUp: [-1, 0],
        ArrowDown: [1, 0],
        ArrowLeft: [0, -1],
        ArrowRight: [0, 1],
      };
      if (mv[e.key]) {
        e.preventDefault();
        setCursor({
          r: Math.min(N - piece.h, Math.max(0, cu.r + mv[e.key][0])),
          c: Math.min(N - piece.w, Math.max(0, cu.c + mv[e.key][1])),
        });
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!commit(sel, cu.r, cu.c)) {
          sfx.unflag();
          say("nervous", t.hop.noFit);
        }
      } else if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ---------- What the board shows ---------- */
  const shown = useMemo(() => {
    if (!state) return null;
    let slot: number | null = null;
    let r = 0;
    let cc = 0;
    let kind: "ghost" | "hint" | "aim" = "ghost";
    if (ghost && dragSlot !== null) {
      ({ slot, r, c: cc } = ghost);
    } else if (sel !== null && cursor && state.tray[sel]) {
      slot = sel;
      ({ r, c: cc } = cursor);
      kind = "aim";
    } else if (lesson && state.tray[lesson.slot]) {
      ({ slot, r, c: cc } = lesson);
      kind = "hint";
    }
    if (slot === null) return null;
    const piece = state.tray[slot]!;
    const ok = fits(state.board, piece, r, cc);
    const cells = new Set(
      piece.cells.map(([dr, dc]) => (r + dr) * N + cc + dc),
    );
    const clears = ok
      ? preview(state.board, piece, r, cc).cleared
      : new Set<number>();
    return { kind, ok, cells, clears, color: piece.color };
  }, [state, ghost, dragSlot, sel, cursor, lesson]);

  if (!state) return <div style={{ minHeight: 560 }} />;

  const W = Math.max(260, size.w);
  const phone = W < 560;
  const boardPx = Math.floor(
    Math.min(
      W - 4,
      Math.max(280, size.avail - (phone ? 530 : 400)),
      phone ? 520 : 470,
    ),
  );
  const pitch = boardPx / N;
  const slotW = boardPx / 3;
  const trayPitch = Math.min(pitch * (phone ? 0.5 : 0.56), (slotW - 12) / 5);
  const trayH = Math.round(trayPitch * 5 + 10);
  const target = TARGET[mode];
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];
  const dragPiece = dragSlot !== null ? state.tray[dragSlot] : null;

  return (
    <GameShell
      locale={locale}
      scene="2048"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          <Stat label={c.score} hot={state.streak > 1}>
            <StarIcon />
            <b>{state.score.toLocaleString(locale)}</b>
          </Stat>
          <Stat label={t.best}>
            <span aria-hidden="true">🏆</span>
            <b>{Math.max(best, state.score).toLocaleString(locale)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.min(100, Math.round((state.score / target) * 100))}
      end={end}
      help={t.help}
      coach={{
        id: "blockpuzzle",
        title: t.coachTitle,
        steps: t.coach,
        ok: t.ok,
      }}
      lesson={lesson?.text ?? null}
      overlay={
        stuck && peekStuck ? (
          <PeekBar floating locale={locale} onBack={() => setPeekStuck(false)} />
        ) : stuck ? (
          <div className={ms.end} role="dialog" aria-label={t.stuckTitle}>
            <div className={ms.card} data-result="lost">
              <h2 className={ms.endTitle}>{t.stuckTitle}</h2>
              <p className={ms.endBody}>{t.stuckBody}</p>
              <div className={ms.endActions}>
                <button
                  type="button"
                  className={ms.ghost}
                  onClick={() => finish(state)}
                >
                  {t.finish}
                </button>
                <button
                  type="button"
                  className={ms.play}
                  onClick={undo}
                  autoFocus
                >
                  ↶ {t.undo}
                </button>
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekStuck(true)} />
            </div>
          </div>
        ) : null
      }
      below={
        <div className={sh.controls}>
          <button
            type="button"
            className={`${sh.btn} ${s.ctl}`}
            onClick={useTeach}
            disabled={over || stuck}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ verticalAlign: "-3px", marginRight: 6 }}
            >
              <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
            </svg>
            {c.teachBtn}
          </button>
          {mode === "easy" && (
            <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={undo}
              disabled={!prev || undoUsed || over}
            >
              ↶ {t.undo}
              <small className={s.badge} title={t.undoLeft}>
                {undoUsed ? 0 : 1}
              </small>
            </button>
          )}
          <button
            type="button"
            className={`${sh.btn} ${s.ctl}`}
            onClick={() => begin(mode)}
          >
            {c.newGame}
          </button>
        </div>
      }
    >
      <div ref={wrap} className={s.wrap}>
        {size.w > 0 && (
          <div className={s.play} style={{ width: boardPx }}>
            <div
              className={`${s.board} ${over ? s.stuck : ""}`}
              style={{ width: boardPx, height: boardPx }}
            >
              <div
                ref={grid}
                className={s.grid}
                role="grid"
                aria-label={t.board}
                data-filled={state.board.join("")}
                data-hint={
                  lesson ? `${lesson.slot},${lesson.r},${lesson.c}` : ""
                }
                onPointerMove={onBoardMove}
                onPointerUp={onBoardUp}
              >
                {state.board.map((v, i) => {
                  const r = Math.floor(i / N);
                  const cc = i % N;
                  const dark =
                    (Math.floor(r / 3) + Math.floor(cc / 3)) % 2 === 1;
                  const inShow = shown?.cells.has(i);
                  const ghostCls =
                    inShow && !v
                      ? shown!.kind === "hint"
                        ? s.hint
                        : shown!.ok
                          ? s.ghost
                          : s.bad
                      : "";
                  return (
                    <span
                      key={i}
                      className={`${s.cell} ${dark ? s.dark : ""} ${ghostCls} ${shown?.clears.has(i) ? s.willClear : ""}`}
                      style={
                        inShow && !v
                          ? ({
                              "--c": `var(--bp${shown!.color})`,
                            } as CSSProperties)
                          : undefined
                      }
                      role="gridcell"
                    >
                      {v ? (
                        <i
                          className={`${s.blk} ${dropped.has(i) ? s.drop : ""}`}
                          style={{ "--c": `var(--bp${v})` } as CSSProperties}
                        />
                      ) : null}
                    </span>
                  );
                })}
                {bursts.map((b) =>
                  b.cells.map((x) => (
                    <i
                      key={`${b.key}-${x.i}`}
                      className={`${s.blk} ${s.burst}`}
                      style={
                        {
                          "--c": `var(--bp${x.color})`,
                          left: `${((x.i % N) * 100) / N}%`,
                          top: `${(Math.floor(x.i / N) * 100) / N}%`,
                          animationDelay: `${x.delay}ms`,
                        } as CSSProperties
                      }
                    />
                  )),
                )}
                {pops.map((p) => (
                  <b
                    key={p.key}
                    className={`${s.pop} ${p.hot ? s.popHot : ""}`}
                    style={{
                      left: `${((p.c + 0.5) * 100) / N}%`,
                      top: `${((p.r + 0.5) * 100) / N}%`,
                    }}
                  >
                    {p.text}
                  </b>
                ))}
              </div>
            </div>
            <div className={s.tray} style={{ height: trayH }}>
              {state.tray.map((p, k) => (
                <div
                  key={p ? p.id : `e${k}`}
                  ref={(el) => {
                    slots.current[k] = el;
                  }}
                  className={`${s.slot} ${p && !canPlaceAnywhere(state.board, p) ? s.noFit : ""} ${sel === k ? s.selected : ""} ${lesson?.slot === k && dragSlot === null ? s.teachSlot : ""}`}
                  data-slot={k}
                  data-cells={p ? JSON.stringify(p.cells) : ""}
                  role={p ? "button" : undefined}
                  tabIndex={p ? 0 : -1}
                  aria-label={p ? t.piece(k + 1, p.cells.length) : undefined}
                  aria-pressed={p ? sel === k : undefined}
                  onPointerDown={(e) => onDown(e, k)}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onCancel}
                  onLostPointerCapture={onCancel}
                  onKeyDown={(e) => {
                    if (
                      p &&
                      (e.key === "Enter" || e.key === " ") &&
                      sel !== k
                    ) {
                      e.preventDefault();
                      e.stopPropagation();
                      setSel(k);
                      setCursor(firstFit(state.board, p));
                    }
                  }}
                >
                  {p && (
                    <PieceView
                      piece={p}
                      pitch={trayPitch}
                      hidden={dragSlot === k}
                      className={s.fresh}
                      style={{ animationDelay: `${k * 70}ms` } as CSSProperties}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
      {dragPiece &&
        typeof document !== "undefined" &&
        createPortal(
          <div ref={floatEl} className={s.float} aria-hidden="true">
            <PieceView piece={dragPiece} pitch={pitch} lifted />
          </div>,
          document.body,
        )}
    </GameShell>
  );
}

function PieceView({
  piece,
  pitch,
  hidden,
  lifted,
  className,
  style,
}: {
  piece: Piece;
  pitch: number;
  hidden?: boolean;
  lifted?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      data-piece
      className={`${s.piece} ${lifted ? s.lifted : ""} ${className ?? ""}`}
      style={{
        width: piece.w * pitch,
        height: piece.h * pitch,
        visibility: hidden ? "hidden" : undefined,
        ...style,
      }}
    >
      {piece.cells.map(([r, c]) => (
        <i
          key={`${r},${c}`}
          className={s.blk}
          style={
            {
              "--c": `var(--bp${piece.color})`,
              left: c * pitch,
              top: r * pitch,
              width: pitch,
              height: pitch,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

/** A spot where the piece fits, nearest the middle (start point for tap/keyboard aiming). */
function firstFit(board: number[], piece: Piece): { r: number; c: number } {
  let best = { r: 0, c: 0, d: Infinity };
  for (let r = 0; r <= N - piece.h; r++)
    for (let c = 0; c <= N - piece.w; c++) {
      if (!fits(board, piece, r, c)) continue;
      const d = Math.hypot(r + piece.h / 2 - 4.5, c + piece.w / 2 - 4.5);
      if (d < best.d) best = { r, c, d };
    }
  return { r: best.r, c: best.c };
}
