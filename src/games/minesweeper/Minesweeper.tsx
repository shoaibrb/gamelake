"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { Mascot, type Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { haptic, isMuted, isMusicOn, setMuted, setMusic, sfx, unlock } from "../shared/sfx";
import { configs, emptyBoard, flagsPlaced, reveal, toggleFlag, type Board, type Difficulty } from "./engine";
import { msStrings } from "./strings";
import s from "./minesweeper.module.css";

const LONG_PRESS_MS = 420;

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

function pick<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function readBest(d: Difficulty): number | null {
  try {
    const v = localStorage.getItem(`gl-ms-best-${d}`);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

function writeBest(d: Difficulty, sec: number) {
  try {
    localStorage.setItem(`gl-ms-best-${d}`, String(sec));
  } catch {
    /* storage unavailable */
  }
}

export function Minesweeper({ locale }: { locale: Locale }) {
  const t = msStrings[locale];
  const [diff, setDiff] = useState<Difficulty>("easy");
  const [board, setBoard] = useState<Board>(() => emptyBoard(configs.easy));
  const [mode, setMode] = useState<"dig" | "flag">("dig");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.idle[0]);
  const [elapsed, setElapsed] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [music, setMusicState] = useState(false);
  const [delays, setDelays] = useState<Record<number, number>>({});
  const [boom, setBoom] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [focus, setFocus] = useState(0);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const press = useRef<{ timer: ReturnType<typeof setTimeout> | null; fired: boolean; x: number; y: number; id: number }>({ timer: null, fired: false, x: 0, y: 0, id: -1 });
  const started = useRef<number | null>(null);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    setBest(readBest("easy"));
  }, []);

  // Timer
  useEffect(() => {
    if (board.status !== "playing") return;
    const id = setInterval(() => {
      if (started.current) setElapsed(Math.floor((Date.now() - started.current) / 1000));
    }, 250);
    return () => clearInterval(id);
  }, [board.status]);

  const say = useCallback(
    (m: Mood, settle = true) => {
      setMood(m);
      setQuip(pick(t.hop[m]));
      if (moodTimer.current) clearTimeout(moodTimer.current);
      if (settle && m !== "win" && m !== "lost") {
        moodTimer.current = setTimeout(() => setMood("think"), 1600);
      }
    },
    [t],
  );

  const newGame = useCallback(
    (d: Difficulty = diff) => {
      setDiff(d);
      setBoard(emptyBoard(configs[d]));
      setElapsed(0);
      started.current = null;
      setDelays({});
      setBoom(null);
      setShowEnd(false);
      setNewBest(false);
      setBest(readBest(d));
      setFocus(0);
      say("idle", false);
    },
    [diff, say],
  );

  const centerOf = (i: number) => {
    const el = tiles.current[i];
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };

  const doFlag = (i: number) => {
    if (board.status !== "playing" || board.cells[i].open) return;
    const wasFlag = board.cells[i].flag;
    setBoard(toggleFlag(board, i));
    if (wasFlag) sfx.unflag();
    else sfx.flag();
    haptic(wasFlag ? 8 : [12, 30, 12]);
    const c = centerOf(i);
    particles.current?.ripple(c.x, c.y, 26, "#FF8A57");
  };

  const doDig = (i: number) => {
    if (board.status === "won" || board.status === "lost") return;
    const cell = board.cells[i];
    if (cell.flag) return;
    const res = reveal(board, i);
    if (res.board === board) return;
    if (!started.current) started.current = Date.now();

    // Stagger the flood outward from the tapped tile.
    const origin = { r: Math.floor(i / board.cols), c: i % board.cols };
    const next: Record<number, number> = {};
    res.opened.forEach((k) => {
      const dr = Math.floor(k / board.cols) - origin.r;
      const dc = (k % board.cols) - origin.c;
      next[k] = Math.round(Math.sqrt(dr * dr + dc * dc) * 38);
    });
    setDelays(next);
    setBoard(res.board);

    const c = centerOf(i);
    if (res.boom !== undefined) {
      setBoom(res.boom);
      const bc = centerOf(res.boom);
      sfx.boom();
      haptic([60, 40, 120]);
      particles.current?.burst(bc.x, bc.y);
      setShake(true);
      setTimeout(() => setShake(false), 520);
      say("lost", false);
      setTimeout(() => setShowEnd(true), 1300);
      return;
    }

    const n = res.opened.length;
    if (n > 6) {
      sfx.cascade(n);
      particles.current?.splash(c.x, c.y, 1.6);
      particles.current?.ripple(c.x, c.y, 60 + Math.min(140, n * 3));
      haptic(18);
    } else {
      sfx.pop(res.board.cells[i].adj);
      particles.current?.splash(c.x, c.y, 0.7);
      haptic(6);
    }

    if (res.board.status === "won") {
      const sec = Math.max(1, Math.round((Date.now() - (started.current ?? Date.now())) / 1000));
      setElapsed(sec);
      const prev = readBest(diff);
      if (prev === null || sec < prev) {
        writeBest(diff, sec);
        setBest(sec);
        setNewBest(true);
      }
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 450);
      say("win", false);
      setTimeout(() => setShowEnd(true), 1500);
      return;
    }

    const adj = res.board.cells[i].adj;
    if (n > 12) say("happy");
    else if (adj >= 3) say("nervous");
    else if (Math.random() < 0.25) say("think");
  };

  const primary = (i: number) => {
    if (mode === "flag" && board.status === "playing" && !board.cells[i].open) doFlag(i);
    else doDig(i);
  };

  /*
   * Long-press: a timer started on pointerdown. Phones fire pointercancel for
   * all sorts of reasons during a hold (text-selection gestures, scroll intent),
   * so the timer survives pointercancel and is only dropped if the finger
   * actually moves. The contextmenu Android fires on a hold is suppressed.
   */
  const onDown = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button === 2) return;
    unlock();
    press.current.fired = false;
    press.current.x = e.clientX;
    press.current.y = e.clientY;
    press.current.id = i;
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = setTimeout(() => {
      press.current.timer = null;
      press.current.fired = true;
      haptic(25);
      if (mode === "flag") doDig(i);
      else doFlag(i);
    }, LONG_PRESS_MS);
  };

  const clearTimer = () => {
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = null;
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!press.current.timer) return;
    const dx = e.clientX - press.current.x;
    const dy = e.clientY - press.current.y;
    if (dx * dx + dy * dy > 144) clearTimer();
  };

  const onUp = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button === 2) return;
    const fired = press.current.fired && press.current.id === i;
    clearTimer();
    press.current.fired = false;
    if (!fired) primary(i);
    setFocus(i);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const { rows, cols } = board;
    let f = focus;
    if (e.key === "ArrowRight") f = Math.min(rows * cols - 1, f + 1);
    else if (e.key === "ArrowLeft") f = Math.max(0, f - 1);
    else if (e.key === "ArrowDown") f = Math.min(rows * cols - 1, f + cols);
    else if (e.key === "ArrowUp") f = Math.max(0, f - cols);
    else if (e.key === "f" || e.key === "F") {
      doFlag(focus);
      e.preventDefault();
      return;
    } else if (e.key === "Enter" || e.key === " ") {
      doDig(focus);
      e.preventDefault();
      return;
    } else return;
    e.preventDefault();
    setFocus(f);
    tiles.current[f]?.focus();
  };

  const minesLeft = board.mines - flagsPlaced(board);

  const tileStyle = useMemo(
    () =>
      board.cells.map((_, i) => ({
        "--rot": `${(i * 73) % 360}deg`,
        "--bob": `${((i * 37) % 23) / 10}s`,
        "--hue": `${((i * 13) % 9) - 4}deg`,
      })) as CSSProperties[],
    [board.cells],
  );

  return (
    <div className={s.root}>
      <div className={s.top}>
        <div className={s.seg} role="group" aria-label={t.difficulty}>
          {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
            <button key={d} type="button" aria-pressed={diff === d} className={s.segBtn} onClick={() => newGame(d)}>
              {t[d]}
            </button>
          ))}
        </div>
        <div className={s.stats}>
          <span className={s.stat} title={t.mines}>
            <FlagIcon />
            <span className="sr-only">{t.mines}: </span>
            <b>{minesLeft}</b>
          </span>
          <span className={s.stat} title={t.time}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9 V13 L15 15 M9 2 H15" />
            </svg>
            <span className="sr-only">{t.time}: </span>
            <b>{fmtTime(elapsed)}</b>
          </span>
          <button
            type="button"
            className={s.icon}
            aria-pressed={!muted}
            aria-label={t.sound}
            onClick={() => {
              setMuted(!muted);
              setMutedState(!muted);
            }}
          >
            {muted ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className={s.icon}
            aria-pressed={music}
            aria-label={t.music}
            onClick={() => {
              setMusic(!music);
              setMusicState(!music);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18 V6 L20 4 V16" />
              <circle cx="6.5" cy="18" r="2.5" />
              <circle cx="17.5" cy="16" r="2.5" />
              {!music && <path d="M3 3 L21 21" />}
            </svg>
          </button>
        </div>
      </div>

      <div className={s.hopRow}>
        <Mascot mood={mood} size={104} />
        <p className={s.bubble} aria-live="polite">
          {quip}
        </p>
      </div>

      <div ref={stage} className={`${s.stage} ${shake ? s.shake : ""}`}>
        <div className={s.water} aria-hidden="true">
          <span className={s.caustics} />
          <span className={s.caustics2} />
        </div>
        <div
          className={s.board}
          style={{ "--cols": board.cols, "--rows": board.rows } as CSSProperties}
          role="grid"
          aria-label="Minesweeper"
          aria-rowcount={board.rows}
          aria-colcount={board.cols}
          onKeyDown={onKey}
          onContextMenu={(e) => e.preventDefault()}
        >
          {board.cells.map((cell, i) => {
            const r = Math.floor(i / board.cols) + 1;
            const c = (i % board.cols) + 1;
            const state = cell.open ? (cell.mine ? (boom === i ? "boom" : "mine") : "open") : cell.flag ? "flag" : "pad";
            const label = `${t.cell(r, c)}${cell.flag ? `, ${t.flag}` : ""}${cell.open && !cell.mine ? `, ${cell.adj || "0"}` : ""}`;
            return (
              <button
                key={i}
                ref={(el) => {
                  tiles.current[i] = el;
                }}
                type="button"
                role="gridcell"
                tabIndex={i === focus ? 0 : -1}
                aria-label={label}
                className={s.tile}
                data-state={state}
                data-n={cell.open ? cell.adj : undefined}
                style={{ ...tileStyle[i], "--delay": `${delays[i] ?? 0}ms`, "--mine-delay": `${boom !== null && cell.mine && i !== boom ? 200 + ((i * 53) % 900) : 0}ms` } as CSSProperties}
                onPointerDown={onDown(i)}
                onPointerUp={onUp(i)}
                onPointerMove={onMove}
                onPointerLeave={clearTimer}
                onContextMenu={(e) => {
                  e.preventDefault();
                  doFlag(i);
                }}
              >
                {!cell.open && (
                  <span className={s.padWrap}>
                    <span className={s.pad} />
                  </span>
                )}
                {!cell.open && !cell.flag && (i * 7) % 13 === 5 && (
                  <span className={s.lotus}>
                    <Lotus />
                  </span>
                )}
                {cell.flag && !cell.open && (
                  <span className={s.flag}>
                    <FlagIcon big />
                  </span>
                )}
                {cell.open && !cell.mine && cell.adj > 0 && <span className={s.num}>{cell.adj}</span>}
                {cell.open && cell.mine && (
                  <span className={s.puffer}>
                    <Puffer angry={boom === i} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <Particles ref={particles} />

        {showEnd && (
          <div className={s.end} role="dialog" aria-label={board.status === "won" ? t.won : t.lost}>
            <div className={s.card} data-result={board.status}>
              <Mascot mood={board.status === "won" ? "win" : "lost"} size={110} />
              <h2 className={s.endTitle}>{board.status === "won" ? t.won : t.lost}</h2>
              <p className={s.endBody}>{board.status === "won" ? t.wonBody(fmtTime(elapsed)) : t.lostBody}</p>
              {newBest && <p className={s.best}>{t.newBest}</p>}
              <p className={s.endStats}>
                {t.time} <b>{fmtTime(elapsed)}</b>
                {best !== null && (
                  <>
                    {" · "}
                    {t.best} <b>{fmtTime(best)}</b>
                  </>
                )}
              </p>
              <button type="button" className={s.play} onClick={() => newGame()} autoFocus>
                {t.playAgain}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={s.bottom}>
        <div className={s.modeSwitch} role="group" aria-label={t.mode}>
          <button type="button" aria-pressed={mode === "dig"} className={s.modeBtn} onClick={() => setMode("dig")}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4 L20 10 L17 13 L11 7 Z M12.5 8.5 L4 17 L7 20 L15.5 11.5" />
            </svg>
            {t.dig}
          </button>
          <button type="button" aria-pressed={mode === "flag"} className={s.modeBtn} onClick={() => setMode("flag")}>
            <FlagIcon />
            {t.flag}
          </button>
        </div>
        <button type="button" className={s.newBtn} onClick={() => newGame()}>
          {t.newGame}
        </button>
      </div>
      <p className={s.hint}>{t.hint}</p>
    </div>
  );
}

function FlagIcon({ big }: { big?: boolean }) {
  const sz = big ? "100%" : 18;
  return (
    <svg width={sz} height={sz} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M10 28 V5" stroke="#5E3B1A" strokeWidth="3" strokeLinecap="round" />
      <path d="M11 5 C17 3 19 8 26 6 L24 12 L26 17 C19 19 17 14 11 16 Z" fill="#FF6B2C" stroke="#B83A0B" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M13 7.5 C16 6.5 18 8.5 21 8" stroke="#FFC4A3" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <ellipse cx="10" cy="28" rx="5" ry="1.6" fill="#06151E" opacity=".35" />
    </svg>
  );
}

function Lotus() {
  return (
    <svg viewBox="0 0 40 32" width="100%" aria-hidden="true">
      <path d="M20 28 C10 28 4 22 4 17 C10 18 14 21 20 28 Z" fill="#E85D8E" />
      <path d="M20 28 C30 28 36 22 36 17 C30 18 26 21 20 28 Z" fill="#E85D8E" />
      <path d="M20 28 C12 22 10 12 13 6 C18 10 20 18 20 28 Z" fill="#FF8FB4" />
      <path d="M20 28 C28 22 30 12 27 6 C22 10 20 18 20 28 Z" fill="#FF8FB4" />
      <path d="M20 28 C16 20 16 9 20 2 C24 9 24 20 20 28 Z" fill="#FFC2D6" />
      <path d="M20 6 C21.5 11 21.5 18 20 24" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity=".7" fill="none" />
      <circle cx="20" cy="24" r="2.4" fill="#FFC93C" />
    </svg>
  );
}

/** The "mine": a grumpy pufferfish, puffed and spiky. */
function Puffer({ angry }: { angry: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id={angry ? "pfA" : "pfB"} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor={angry ? "#FFE3A0" : "#FFF1C4"} />
          <stop offset="60%" stopColor={angry ? "#FFB23C" : "#FFC93C"} />
          <stop offset="100%" stopColor={angry ? "#D9640F" : "#C9861A"} />
        </radialGradient>
      </defs>
      {Array.from({ length: 14 }, (_, k) => {
        const a = (k / 14) * Math.PI * 2;
        const x1 = 32 + Math.cos(a) * 18;
        const y1 = 33 + Math.sin(a) * 18;
        const x2 = 32 + Math.cos(a) * 28;
        const y2 = 33 + Math.sin(a) * 28;
        return <path key={k} d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#8A4B0E" strokeWidth="3" strokeLinecap="round" />;
      })}
      <path d="M52 33 l9 -7 v14 z" fill="#E08A1F" />
      <circle cx="32" cy="33" r="20" fill={`url(#${angry ? "pfA" : "pfB"})`} stroke="#8A4B0E" strokeWidth="1.5" />
      <ellipse cx="30" cy="42" rx="11" ry="6" fill="#FFF6DA" opacity=".8" />
      <circle cx="24" cy="27" r="6" fill="#FFFFFF" stroke="#8A4B0E" strokeWidth="1.2" />
      <circle cx="38" cy="27" r="6" fill="#FFFFFF" stroke="#8A4B0E" strokeWidth="1.2" />
      <circle cx="25" cy="28" r="3" fill="#06151E" />
      <circle cx="37" cy="28" r="3" fill="#06151E" />
      <path d="M18 19 l10 4 M44 19 l-10 4" stroke="#5E3B1A" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="31" cy="37" rx="4" ry="3" fill="#B8323C" />
      <circle cx="22" cy="24" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}
