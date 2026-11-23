"use client";

import { MenuLayer, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber, hashSeed } from "../minesweeper/engine";
import { toggleFull, useBoxVars, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { PIECES, bbox, fit, inside, isSolved, poly, snap, type PieceId, type Place, type Pt } from "./engine";
import puzzles from "./puzzles.json";
import { tgStrings } from "./strings";
import s from "./tangram.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

type Level = "easy" | "medium" | "hard";
type Mode = Level | "daily";
type Phase = "menu" | "play";
const RAW = puzzles as [number, number, number, number, number][][];
const SAVE_DONE = "gl-tangram-done";
const MENU = "gl-tangram-level";
const DAILY_FROM = "2026-11-18";
/** Seconds for three stars. */
const PAR: Record<Level, number> = { easy: 60, medium: 120, hard: 180 };
// board in piece units: the shape on top, the tray of pieces under it
const BW = 12, SHAPE_TOP = 0.3, SHAPE_H = 6.2, TRAY_Y = 7.15, TRAY_H = 2.7, BH = TRAY_Y + TRAY_H + 0.25;
const SNAP = 0.32;
/** Paper colours per piece. */
const PAPER: Record<PieceId, string> = { bigA: "#ef6f50", bigB: "#f2b134", mid: "#3a8fd6", smA: "#8a5cc2", smB: "#e85a8f", sq: "#3cae84", par: "#ffcf3f" };
const KIND: Record<PieceId, keyof (typeof tgStrings)["en"]["pieceNames"]> = { bigA: "big", bigB: "big", mid: "mid", smA: "small", smB: "small", sq: "square", par: "par" };
const same = (a: PieceId, b: PieceId) => KIND[a] === KIND[b];

const levelOf = (m: Mode): Level => (m === "daily" ? "medium" : m);
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const centroid = (pts: Pt[]): Pt => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
const ptsStr = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`).join(" ");
const icon = (d: React.ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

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

function dailyIndex(key: string): number {
  const n = RAW.length;
  const [y, mo, d] = key.split("-").map(Number);
  const [y0, m0, d0] = DAILY_FROM.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y0, m0 - 1, d0)) / 86_400_000));
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = hashSeed(`tangram-round-${Math.floor(day / n)}`);
  for (let i = n - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[day % n];
}

/** The puzzle's own placement, moved to the middle of the shape area. */
function targetOf(i: number): Place[] {
  const pl = RAW[i].map(([k, rot, f, x, y]) => ({ id: PIECES[k], rot, flip: !!f, x, y }));
  const b = bbox(pl.map(poly));
  const ox = (BW - b.w) / 2 - b.x0, oy = SHAPE_TOP + (SHAPE_H - b.h) / 2 - b.y0;
  return pl.map((p) => ({ ...p, x: p.x + ox, y: p.y + oy }));
}

/** The tray: pieces side by side under the shape (Hard turns them a quarter or half turn first). */
function trayOf(turned: boolean, seed: number): Place[] {
  let r = seed >>> 0;
  const rnd = () => ((r = (Math.imul(r, 1103515245) + 12345) >>> 0) / 4294967296);
  const order: PieceId[] = ["bigA", "bigB", "mid", "par", "sq", "smA", "smB"];
  const raw = order.map((id) => {
    const rot = turned ? [0, 2, 4, 6][Math.floor(rnd() * 4)] : id === "mid" ? 1 : 0;
    const flip = turned && id === "par" && rnd() < 0.5;
    const b = bbox([poly({ id, rot, flip, x: 0, y: 0 })]);
    return { id, rot, flip, b };
  });
  const width = raw.reduce((a, p) => a + p.b.w, 0);
  const gap = Math.max(0.08, (BW - 0.3 - width) / (raw.length - 1));
  let x = 0.15;
  return raw.map(({ id, rot, flip, b }) => {
    const p: Place = { id, rot, flip, x: x - b.x0, y: TRAY_Y + (TRAY_H - b.h) / 2 - b.y0 };
    x += b.w + gap;
    return p;
  });
}

const sameSpot = (a: Place, b: Place) => {
  if (!same(a.id, b.id)) return false;
  const pa = poly(a), pb = poly(b);
  return pa.every(([x, y]) => pb.some(([u, v]) => Math.abs(u - x) < 0.06 && Math.abs(v - y) < 0.06));
};

function untilTomorrow(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const min = Math.max(0, Math.round((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(min / 60), min % 60];
}

export function Tangram({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = tgStrings[locale];
  const [phase, setPhase] = useState<Phase>("menu");
  const [level, setLevel] = useState<Level>("easy");
  const [mode, setMode] = useState<Mode>("easy");
  const [idx, setIdx] = useState(0);
  const [pieces, setPieces] = useState<Place[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [status, setStatus] = useState<"playing" | "won">("playing");
  const [elapsed, setElapsed] = useState(0);
  const [teaches, setTeaches] = useState(0);
  const [lesson, setLesson] = useState<{ piece: number; target: Place; text: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [lifted, setLifted] = useState<number | null>(null);
  const full = useFull();
  const boxVars = useBoxVars();
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  const rootRef = useRef<HTMLDivElement>(null);
  const fullH = useFullHeight(rootRef, full);
  const stage = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const started = useRef<number | null>(null);
  const carried = useRef(0);
  const recorded = useRef(false);
  const drag = useRef<{ id: number; i: number; dx: number; dy: number; sx: number; sy: number; px: number; py: number; slop: number; t: number; moved: boolean } | null>(null);

  const target = useMemo(() => (phase === "play" ? targetOf(idx) : []), [idx, phase]);
  const targetPolys = useMemo(() => target.map(poly), [target]);
  const anchorsTarget = useMemo(() => targetPolys.flat(), [targetPolys]);
  const placed = useMemo(
    () => pieces.filter((p) => { const [cx, cy] = centroid(poly(p)); return targetPolys.some((q) => inside(q, cx, cy)); }).length,
    [pieces, targetPolys],
  );

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    const lv = store<Level>(MENU);
    if (lv === "easy" || lv === "medium" || lv === "hard") setLevel(lv);
    setDailyDone(!!store(`gl-tangram-daily-${todayKey()}`));
    if (takeDailyLink()) begin("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const elapsedSec = () => Math.floor((carried.current + (started.current ? Date.now() - started.current : 0)) / 1000);
  useEffect(() => {
    if (phase !== "play" || status !== "playing") return;
    const id = window.setInterval(() => !document.hidden && setElapsed(elapsedSec()), 500);
    const vis = () => {
      if (document.hidden && started.current) {
        carried.current += Date.now() - started.current;
        started.current = null;
      } else if (!document.hidden && !started.current) started.current = Date.now();
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [phase, status]);

  function begin(m: Mode) {
    unlock();
    const lv = levelOf(m);
    let i: number;
    if (m === "daily") i = dailyIndex(todayKey());
    else {
      const done = new Set(store<number[]>(SAVE_DONE) ?? []);
      const open = RAW.map((_, k) => k).filter((k) => !done.has(k));
      i = open.length ? pick(open) : Math.floor(Math.random() * RAW.length);
    }
    setMode(m);
    setIdx(i);
    setPieces(trayOf(lv === "hard", hashSeed(`tray-${i}-${lv}`)));
    setSel(null);
    setStatus("playing");
    setTeaches(0);
    setLesson(null);
    setEnd(null);
    recorded.current = false;
    carried.current = 0;
    started.current = Date.now();
    setElapsed(0);
    setPhase("play");
    if (m !== "daily") store(MENU, m);
    say("idle", t.quip.start);
  }
  const toMenu = () => {
    setEnd(null);
    setPhase("menu");
    setDailyDone(!!store(`gl-tangram-daily-${todayKey()}`));
  };  // Menu lays the menu over the game (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");


  const finish = (sec: number) => {
    if (recorded.current) return;
    recorded.current = true;
    carried.current = sec * 1000;
    started.current = null;
    setElapsed(sec);
    setStatus("won");
    setLesson(null);
    setSel(null);
    const lv = levelOf(mode);
    const stars = Math.max(1, (sec <= PAR[lv] ? 3 : sec <= PAR[lv] * 2 ? 2 : 1) - (teaches > 2 ? 1 : 0));
    const score = Math.max(50, Math.round({ easy: 500, medium: 800, hard: 1100 }[lv] - sec * 1.5 - teaches * 60));
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won: true, score, difficulty: `tangram-${mode === "daily" ? "daily" : lv}`, daily: mode === "daily" ? todayKey() : null });
    setProfile({ ...p });
    const done = new Set(store<number[]>(SAVE_DONE) ?? []);
    done.add(idx);
    store(SAVE_DONE, [...done]);
    if (mode === "daily") {
      store(`gl-tangram-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    say("happy", t.quip.won);
    sfx.win();
    haptic([20, 40, 60]);
    const box = stage.current?.getBoundingClientRect();
    if (box) particles.current?.burst(box.width / 2, box.height / 3);
    window.setTimeout(() => {
      setEnd({
        result: "won",
        title: pick(t.won),
        body: t.wonBody(fmt(sec)),
        stars,
        cells: [
          { label: t.time, value: fmt(sec) },
          { label: c.teachBtn, value: String(teaches) },
          { label: c.score, value: score.toLocaleString(locale) },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: r.newBestScore,
        primary: { label: mode === "daily" ? t.changeLevel : t.next, onClick: () => (mode === "daily" ? toMenu() : begin(mode)) },
        secondary: { label: t.menu, onClick: toMenu },
      });
    }, 1100);
  };

  const check = (next: Place[]) => {
    if (status !== "playing") return;
    const f = fit(targetPolys, next.map(poly));
    if (isSolved(f)) finish(elapsedSec());
    else if (f.filled > 0.985 && f.spill > 0.015) say("nervous", t.quip.close);
  };

  // ---- dragging, turning, flipping ----
  const toUnits = (e: { clientX: number; clientY: number }): Pt => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return [0, 0];
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };
  const others = (k: number, list: Place[]) => list.flatMap((p, j) => (j === k ? [] : poly(p)));
  const clampIn = (p: Place): Place => {
    const b = bbox([poly(p)]);
    const dx = b.x0 < 0 ? -b.x0 : b.x1 > BW ? BW - b.x1 : 0;
    const dy = b.y0 < 0 ? -b.y0 : b.y1 > BH ? BH - b.y1 : 0;
    return { ...p, x: p.x + dx, y: p.y + dy };
  };
  const onDown = (e: RPointerEvent, k: number) => {
    if (status !== "playing") return;
    unlock();
    e.preventDefault();
    svgRef.current?.setPointerCapture(e.pointerId);
    const [x, y] = toUnits(e);
    // the touched piece goes on top
    setPieces((list) => {
      const p = list[k];
      const next = [...list.slice(0, k), ...list.slice(k + 1), p];
      drag.current = { id: e.pointerId, i: next.length - 1, dx: x - p.x, dy: y - p.y, sx: x, sy: y, px: e.clientX, py: e.clientY, slop: e.pointerType === "mouse" ? 4 : 12, t: Date.now(), moved: false };
      return next;
    });
    setSel(pieces.length - 1);
    setLifted(pieces.length - 1);
    // the hinted piece keeps its hint after the pieces are re-stacked
    if (lesson) setLesson({ ...lesson, piece: lesson.piece === k ? pieces.length - 1 : lesson.piece > k ? lesson.piece - 1 : lesson.piece });
  };
  const onMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const [x, y] = toUnits(e);
    // a finger wobbles a few pixels on a tap: only a real move is a drag (it used to eat taps on phones, so pieces wouldn't turn)
    if (!d.moved && Math.hypot(e.clientX - d.px, e.clientY - d.py) < d.slop) return;
    d.moved = true;
    setPieces((list) => list.map((p, j) => (j === d.i ? { ...p, x: x - d.dx, y: y - d.dy } : p)));
  };
  const onUp = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setLifted(null);
    setPieces((list) => {
      let p = list[d.i];
      if (!d.moved) {
        // a tap turns the piece an eighth round its middle
        const [cx, cy] = centroid(poly(p));
        const q = { ...p, rot: (p.rot + 1) % 8 };
        const [nx, ny] = centroid(poly(q));
        p = { ...q, x: q.x + cx - nx, y: q.y + cy - ny };
        sfx.tap();
      } else sfx.snap();
      p = clampIn(snap(p, [...anchorsTarget, ...others(d.i, list)], SNAP));
      const next = list.map((x, j) => (j === d.i ? p : x));
      window.setTimeout(() => check(next), 0);
      return next;
    });
    haptic(8);
  };
  /** Turn the chosen piece an eighth round its middle, either way (a tap turns it to the right). */
  const turnSel = (dir: 1 | -1) => {
    if (sel === null || status !== "playing") return;
    const k = sel;
    setPieces((list) => {
      const p = list[k];
      if (!p) return list;
      const [cx, cy] = centroid(poly(p));
      const q = { ...p, rot: (p.rot + dir + 8) % 8 };
      const [nx, ny] = centroid(poly(q));
      const moved = clampIn(snap({ ...q, x: q.x + cx - nx, y: q.y + cy - ny }, [...anchorsTarget, ...others(k, list)], SNAP));
      const next = list.map((x, j) => (j === k ? moved : x));
      window.setTimeout(() => check(next), 0);
      return next;
    });
    sfx.tap();
  };
  const flipSel = () => {
    const k = sel ?? pieces.findIndex((p) => p.id === "par");
    if (k < 0 || status !== "playing") return;
    setPieces((list) => {
      const p = list[k];
      const [cx, cy] = centroid(poly(p));
      const q = { ...p, flip: !p.flip };
      const [nx, ny] = centroid(poly(q));
      const moved = clampIn(snap({ ...q, x: q.x + cx - nx, y: q.y + cy - ny }, [...anchorsTarget, ...others(k, list)], SNAP));
      const next = list.map((x, j) => (j === k ? moved : x));
      window.setTimeout(() => check(next), 0);
      return next;
    });
    sfx.tap();
  };
  const reset = () => {
    if (status !== "playing") return;
    setPieces(trayOf(levelOf(mode) === "hard", hashSeed(`tray-${idx}-${levelOf(mode)}`)));
    setSel(null);
    setLesson(null);
  };

  // Teach me: the outline of a piece that isn't in a right spot yet, and which piece to take
  const teach = () => {
    if (status !== "playing") return;
    setTeaches((n) => n + 1);
    const usedTargets = new Set<number>();
    pieces.forEach((p) => {
      const j = target.findIndex((tp, k) => !usedTargets.has(k) && sameSpot(p, tp));
      if (j >= 0) usedTargets.add(j);
    });
    // bigger pieces first: they fix the most
    const order = ["big", "mid", "par", "square", "small"];
    const open = target.map((tp, k) => ({ tp, k })).filter(({ k }) => !usedTargets.has(k)).sort((a, b) => order.indexOf(KIND[a.tp.id]) - order.indexOf(KIND[b.tp.id]));
    if (!open.length) return;
    const goal = open[0].tp;
    const piece = pieces.findIndex((p) => same(p.id, goal.id) && !target.some((tp, k) => usedTargets.has(k) && sameSpot(p, tp)));
    const text = `${t.lesson} (${t.pieceNames[KIND[goal.id]]})`;
    setLesson({ piece, target: goal, text });
    setSel(piece);
    say("think", text);
  };

  const lv = levelOf(mode);
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : `${t.levels[lv]} · ${t.shapeNo(idx + 1)}`;

  const skin = (p: EndParts) => {
    const e = p.end;
    return (
      <div className={s.endCard}>
        <svg className={s.endShape} viewBox={`${-0.2} ${SHAPE_TOP - 0.2} ${BW + 0.4} ${SHAPE_H + 0.4}`} aria-hidden="true">
          {pieces.map((pc, k) => (
            <polygon key={k} points={ptsStr(poly(pc))} fill={PAPER[pc.id]} />
          ))}
        </svg>
        <h2 className={s.endTitle}>{e.title}</h2>
        {e.stars !== undefined && (
          <div className={s.endStars} aria-label={`${c.stars}: ${e.stars}`}>
            {[1, 2, 3].map((k) => (
              <svg key={k} viewBox="0 0 24 24" data-on={k <= (e.stars ?? 0) || undefined} aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
            ))}
          </div>
        )}
        {e.body && <p className={s.endBody}>{e.body}</p>}
        <div className={s.endStats}>
          {e.cells.map((x) => (
            <span key={x.label}>
              <small>{x.label}</small>
              <b>{x.value}</b>
            </span>
          ))}
        </div>
        {mode === "daily" && <p className={s.endNote}>{t.newIn(...untilTomorrow())}</p>}
        {p.badges}
        <div className={s.endRewards}>{p.rewards}</div>
        {p.goal && <p className={s.endNote}>{p.goal}</p>}
        <button type="button" className={s.primary} onClick={e.primary.onClick} autoFocus>
          {e.primary.label}
        </button>
        <div className={s.endRow}>
          {p.share}
          {e.secondary && (
            <button type="button" className={s.ghost} onClick={e.secondary.onClick}>
              {e.secondary.label}
            </button>
          )}
        </div>
        {p.foot}
      </div>
    );
  };

  const bar = (
    <div className={s.bar} data-gl-bar>
      <button type="button" className={s.iconBtn} onClick={phase === "play" ? peek.open : undefined} aria-label={t.menu} disabled={phase !== "play"}>
        {icon(<path d="M4 7h16M4 12h16M4 17h16" />)}
      </button>
      <HopChip className={s.hop} quiet />
      <div className={s.barTitle}>
        <b>{t.title}</b>
        {phase === "play" && <small>{modeLabel}</small>}
      </div>
      <AudioMenu locale={locale} className={s.iconBtn} />
      <DndEye locale={locale} className={s.iconBtn} />
      <button type="button" className={s.iconBtn} onClick={() => toggleFull(full, touch)} aria-label={full ? t.fullOff : t.fullOn}>
        {full ? icon(<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />) : icon(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />)}
      </button>
    </div>
  );

  const menuShape = useMemo(() => targetOf(3).map(poly), []);
  const menu = (
    <div className={s.menu}>
      <svg className={s.menuArt} viewBox={`0 ${SHAPE_TOP} ${BW} ${SHAPE_H}`} aria-hidden="true">
        {menuShape.map((pp, k) => (
          <polygon key={k} points={ptsStr(pp)} fill={PAPER[PIECES[k]]} />
        ))}
      </svg>
      <h2 className={s.menuTitle}>{t.title}</h2>
      <p className={s.tagline}>{t.tagline}</p>
      <ol className={s.rules}>
        {t.rules.map((r, k) => (
          <li key={k}>{r}</li>
        ))}
      </ol>
      <div className={s.levels} role="radiogroup" aria-label={c.difficulty}>
        {(["easy", "medium", "hard"] as Level[]).map((l) => (
          <button key={l} type="button" role="radio" aria-checked={level === l} className={s.levelBtn} data-on={level === l || undefined} onClick={() => setLevel(l)}>
            <b>{t.levels[l]}</b>
            <small>{t.levelSub[l]}</small>
          </button>
        ))}
      </div>
      <button type="button" className={s.primary} onClick={() => begin(level)}>
        {t.play}
      </button>
      <button type="button" className={s.dailyBtn} onClick={() => begin("daily")} data-done={dailyDone || undefined}>
        <span className={s.dailyIcon} aria-hidden="true" />
        <span>
          <b>{t.daily}</b>
          <small>{dailyDone ? t.dailyDone : c.dailyTitle(dailyNumber())}</small>
        </span>
      </button>
    </div>
  );

  const seams = lv === "easy" && status === "playing";
  return (
    <GameShell
      locale={locale}
      scene="tangram"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      hopInside
      noAudio
      look={s.look}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={skin}
      help={t.help}
      lesson={lesson?.text ?? null}
      teach={phase === "play" && status === "playing" ? { onClick: teach, disabled: false } : null}
    >
      <div ref={rootRef} className={s.root} data-phase={phase} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        {bar}
        {peek.on && (
          <MenuLayer locale={locale} onClose={peek.close} onLeave={toMenu} className={s.peekLayer} belowPrev>
            {menu}
          </MenuLayer>
        )}
        {phase === "menu" ? (
          menu
        ) : (
          <div className={s.play}>
            <div className={s.stats}>
              <span>
                <small>{t.time}</small>
                <b>{fmt(elapsed)}</b>
              </span>
              <span>
                <b>{t.pieces(placed)}</b>
              </span>
            </div>
            <div className={s.boardBox} ref={boxVars}>
              <svg
                ref={svgRef}
                className={s.board}
                viewBox={`0 0 ${BW} ${BH}`}
                role="img"
                aria-label={t.board}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                style={{ "--ar": `${BW} / ${BH}` } as CSSProperties}
              >
                <defs>
                  <filter id="tgShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0.06" stdDeviation="0.05" floodColor="#503714" floodOpacity="0.35" />
                  </filter>
                  <filter id="tgLift" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="0.18" stdDeviation="0.12" floodColor="#503714" floodOpacity="0.4" />
                  </filter>
                </defs>
                <rect className={s.tray} x={0.05} y={TRAY_Y - 0.15} width={BW - 0.1} height={TRAY_H + 0.3} rx={0.25} />
                <g className={s.shape} data-done={status === "won" || undefined}>
                  {targetPolys.map((pp, k) => (
                    <polygon key={k} points={ptsStr(pp)} />
                  ))}
                </g>
                {seams && (
                  <g className={s.seams}>
                    {targetPolys.map((pp, k) => (
                      <polygon key={k} points={ptsStr(pp)} />
                    ))}
                  </g>
                )}
                {lesson && <polygon className={s.ghostPiece} points={ptsStr(poly(lesson.target))} />}
                {pieces.map((p, k) => (
                  <polygon
                    key={`${p.id}`}
                    className={s.piece}
                    points={ptsStr(poly(p))}
                    fill={PAPER[p.id]}
                    filter={lifted === k ? "url(#tgLift)" : "url(#tgShadow)"}
                    data-sel={sel === k || undefined}
                    data-hint={lesson?.piece === k || undefined}
                    data-lift={lifted === k || undefined}
                    onPointerDown={(e) => onDown(e, k)}
                  />
                ))}
              </svg>
            </div>
            <p className={s.how}>{lesson ? lesson.text : t.how}</p>
            <div className={s.actions}>
              <button type="button" className={`${s.ghost} ${s.turn}`} onClick={() => turnSel(-1)} disabled={status !== "playing" || sel === null} aria-label={t.turnLeft} title={t.turnLeft}>
                {icon(<><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>, 20)}
              </button>
              <button type="button" className={`${s.ghost} ${s.turn}`} onClick={() => turnSel(1)} disabled={status !== "playing" || sel === null} aria-label={t.turnRight} title={t.turnRight}>
                {icon(<><path d="m15 14 5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h3" /></>, 20)}
              </button>
              <button type="button" className={s.ghost} onClick={flipSel} disabled={status !== "playing"}>
                {icon(<><path d="M12 3v18" strokeDasharray="2 3" /><path d="M8 7 3 12l5 5V7zM16 7l5 5-5 5V7z" /></>, 18)}
                {t.flip}
              </button>
              <button type="button" className={s.ghost} onClick={reset} disabled={status !== "playing"}>
                {t.reset}
              </button>
            </div>
          </div>
        )}
        <Particles ref={particles} />
      </div>
      {sideways && !turnHeld &&
        createPortal(
          <div className={s.turnCard} role="dialog" aria-label={t.turnTitle}>
            <svg viewBox="0 0 24 24" className={s.turnIcon} aria-hidden="true">
              <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <b>{t.turnTitle}</b>
            <span>{t.turnSub}</span>
            <TurnExit locale={locale} />
          </div>,
          document.body,
        )}
    </GameShell>
  );
}
