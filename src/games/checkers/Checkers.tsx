"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type Tally, type VsMode } from "../shared/vs";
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

type View = { b: number[]; ids: number[] };
type Snap = { state: State; ids: number[]; hist: string[] };
type Ghost = { id: number; sq: number; v: number };

export function Checkers({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = checkersStrings[locale];
  const [mode, setMode] = useState<VsMode>("easy");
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
  const dragRef = useRef<{
    from: number;
    x0: number;
    y0: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("checkers-easy"));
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
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const reset = useCallback(
    (m: VsMode) => {
      reqId.current++;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      const st = initial();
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
      say("idle", m === "2p" ? x.greenTurn : pick(v.hop.idle));
    },
    [say, v, x.greenTurn],
  );

  /** Centre of a square in stage coordinates, for particles. */
  const centerOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return {
      x: b.left - st.left + (colOf(i) + 0.5) * (b.width / 8),
      y: b.top - st.top + (rowOf(i) + 0.5) * (b.height / 8),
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
  const play = (m: Move, by: "human" | "hop") => {
    const id = reqId.current;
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
              side === 1 ? "#C8F53B" : "#FFB36B",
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

  // Hop plays wood (the top side)
  useEffect(() => {
    if (mode === "2p" || state.turn !== -1 || over || busy) return;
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

  const myTurn =
    !over && !busy && !thinking && (mode === "2p" || state.turn === 1);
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
    return row * 8 + col;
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

  const modes: { id: VsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
  ];
  const turnLabel = over
    ? ""
    : mode === "2p"
      ? state.turn === 1
        ? x.greenTurn
        : x.woodTurn
      : state.turn === 1
        ? v.yourTurn
        : v.hopTurn;
  const lessonPath = lesson ? lesson.move.path : [];
  const lastSquares = last ? [last.from, ...last.path] : [];

  return (
    <GameShell
      locale={locale}
      scene="sudoku"
      modes={modes}
      mode={mode}
      onMode={(m) => reset(m as VsMode)}
      stats={
        <>
          <span className={sh.turn}>
            <span
              className={`${sh.turnDot} ${state.turn === 1 ? s.dotG : s.dotW}`}
            />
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
      lesson={lesson?.text}
      below={
        <div className={sh.controls}>
          <button
            type="button"
            className={sh.btn}
            onClick={undo}
            disabled={
              !stack.length || over || busy || thinking || mode === "hard"
            }
          >
            ↶ {v.undo}
          </button>
          <button
            type="button"
            className={`${sh.btn} ${s.teachBtn}`}
            onClick={useTeach}
            disabled={!myTurn}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
            </svg>
            {c.teachBtn}
          </button>
          <button type="button" className={sh.btn} onClick={() => reset(mode)}>
            {c.newGame}
          </button>
        </div>
      }
    >
      <div
        ref={boardRef}
        className={s.board}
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
        {Array.from({ length: 64 }, (_, i) => {
          if (!isDark(i))
            return (
              <span
                key={i}
                className={`${s.sq} ${s.plank}`}
                style={{ "--k": i % 3 } as CSSProperties}
              />
            );
          const t = targets.find((m) => to(m) === i);
          const p = view.b[i];
          const cls = [
            s.sq,
            s.water,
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
                    "--r": rowOf(i),
                    "--c": colOf(i),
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
                { "--r": rowOf(g.sq), "--c": colOf(g.sq) } as CSSProperties
              }
            >
              <Disc v={g.v} seed={g.id} />
            </span>
          ))}
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- Pieces: green lily pads (you) and dark wood discs (Hop) ---------------- */

function Disc({ v, seed }: { v: number; seed: number }) {
  const king = isKing(v);
  const green = v > 0;
  const turn = (seed * 47) % 360;
  return (
    <svg viewBox="0 0 100 100" className={`${s.disc} ${king ? s.king : ""}`}>
      <defs>
        <radialGradient id="gl-ck-pad" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#c6f27a" />
          <stop offset=".55" stopColor="#6cc24a" />
          <stop offset="1" stopColor="#2f8a3a" />
        </radialGradient>
        <radialGradient id="gl-ck-wood" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#a66a3a" />
          <stop offset=".6" stopColor="#6e3f1d" />
          <stop offset="1" stopColor="#45250f" />
        </radialGradient>
        <linearGradient id="gl-ck-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe48a" />
          <stop offset="1" stopColor="#f0a020" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="58" rx="40" ry="38" fill="#06151e" opacity=".35" />
      {green ? (
        <g transform={`rotate(${turn} 50 50)`}>
          <path
            d="M50 54 L56.9 14.6 A40 40 0 1 1 43.1 14.6 Z"
            fill="#256f2e"
            transform="translate(0 4)"
          />
          <path
            d="M50 50 L56.9 10.6 A40 40 0 1 1 43.1 10.6 Z"
            fill="url(#gl-ck-pad)"
            stroke="#1f5e27"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {[40, 100, 160, 220, 280, 330].map((a) => (
            <path
              key={a}
              d={`M50 50 L${50 + 33 * Math.cos(((a - 90) * Math.PI) / 180)} ${50 + 33 * Math.sin(((a - 90) * Math.PI) / 180)}`}
              stroke="#2f8a3a"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity=".55"
            />
          ))}
        </g>
      ) : (
        <g>
          <circle cx="50" cy="54" r="40" fill="#2e180a" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="url(#gl-ck-wood)"
            stroke="#2a1608"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="#3d210c"
            strokeWidth="1.6"
            opacity=".5"
          />
          <circle
            cx="50"
            cy="50"
            r="20"
            fill="none"
            stroke="#3d210c"
            strokeWidth="1.4"
            opacity=".45"
          />
          <circle
            cx="50"
            cy="50"
            r="10"
            fill="none"
            stroke="#3d210c"
            strokeWidth="1.2"
            opacity=".4"
          />
        </g>
      )}
      <path
        d="M26 34 Q34 22 48 19"
        stroke="#fff"
        strokeOpacity={green ? 0.55 : 0.3}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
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
