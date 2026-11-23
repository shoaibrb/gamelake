"use client";

import { MenuLayer, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber, hashSeed } from "../minesweeper/engine";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { H, KINDS, RADIUS, TOP, W, canDrop, clampX, drop, newGame, step, teach, type Game } from "./engine";
import { drawFruit, FRUIT_COLOURS } from "./draw";
import { fmStrings } from "./strings";
import s from "./fruitmerge.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

type Mode = "solo" | "daily";
type Phase = "menu" | "play";
const FONTS = "/fonts/hangman.css"; // Lilita One, self-hosted
const BEST = "gl-fruitmerge-best";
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
function untilTomorrow(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const min = Math.max(0, Math.round((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(min / 60), min % 60];
}

type Splash = { k: number; x: number; y: number; t: number };

/** A small fruit as an inline picture (HUD, vine, end card). */
function FruitIcon({ k, size }: { k: number; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = size * dpr;
    cv.height = size * dpr;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);
    drawFruit(ctx, k, size / 2, size / 2 + size * 0.04, size * 0.4, 0, true);
  }, [k, size]);
  return <canvas ref={ref} style={{ width: size, height: size }} aria-hidden="true" />;
}

export function FruitMerge({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = fmStrings[locale];
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("solo");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [next, setNext] = useState(0);
  const [after, setAfter] = useState(0);
  const [biggest, setBiggest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [danger, setDanger] = useState(false);
  const full = useFull();
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  const rootRef = useRef<HTMLDivElement>(null);
  const fullH = useFullHeight(rootRef, full);
  const stage = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const aim = useRef(W / 2);
  const hintX = useRef<number | null>(null);
  const splashes = useRef<Splash[]>([]);
  const teaches = useRef(0);
  const recorded = useRef(false);
  const modeRef = useRef<Mode>("solo");

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  useEffect(() => {
    if (!document.querySelector("link[data-hm-fonts]") && !document.querySelector("link[data-fm-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.fmFonts = "1";
      document.head.appendChild(l);
    }
    setProfile(loadProfile());
    setBest(store<number>(BEST) ?? 0);
    setDailyDone(!!store(`gl-fruitmerge-daily-${todayKey()}`));
    if (takeDailyLink() && !store(`gl-fruitmerge-daily-${todayKey()}`)) begin("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function begin(m: Mode) {
    unlock();
    const g = newGame(m === "daily" ? hashSeed(`fruitmerge-${todayKey()}`) : undefined, store<number>(BEST) ?? 0);
    game.current = g;
    modeRef.current = m;
    setMode(m);
    setScore(0);
    setNext(g.next);
    setAfter(g.after);
    setBiggest(0);
    setEnd(null);
    setLesson(null);
    setDanger(false);
    hintX.current = null;
    splashes.current = [];
    teaches.current = 0;
    recorded.current = false;
    aim.current = W / 2;
    setPhase("play");
    if (m === "daily") store(`gl-fruitmerge-daily-${todayKey()}`, 1);
    say("idle", t.quip.start);
  }
  const toMenu = () => {
    game.current = null;
    setEnd(null);
    setPhase("menu");
    setDailyDone(!!store(`gl-fruitmerge-daily-${todayKey()}`));
  };  // Menu lays the menu over the game (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");


  const finish = (g: Game) => {
    if (recorded.current) return;
    recorded.current = true;
    const m = modeRef.current;
    const p = profile ?? loadProfile();
    const won = g.biggest >= KINDS.length - 1;
    const r = recordGame(p, { won: true, score: g.score, difficulty: `fruitmerge-${m}`, daily: m === "daily" ? todayKey() : null });
    setProfile({ ...p });
    if (g.score > (store<number>(BEST) ?? 0)) {
      store(BEST, g.score);
      setBest(g.score);
    }
    if (m === "daily") setDailyDone(true);
    say(won ? "win" : "lost", won ? t.quip.melon : t.overTitle);
    sfx.boom();
    haptic([40, 30, 40]);
    window.setTimeout(() => {
      setEnd({
        result: "won",
        title: won ? t.melonTitle : t.overTitle,
        body: t.overBody(g.score, t.fruits[g.biggest]),
        cells: [
          { label: t.score, value: g.score.toLocaleString(locale) },
          { label: t.biggest, value: t.fruits[g.biggest] },
          { label: t.merges, value: String(g.merges) },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: r.newBestScore,
        primary: m === "daily" ? { label: t.menu, onClick: toMenu } : { label: t.again, onClick: () => begin("solo") },
        secondary: m === "daily" ? undefined : { label: t.menu, onClick: toMenu },
      });
    }, 900);
  };

  // the loop: physics at 120 Hz, drawing every frame
  useEffect(() => {
    if (phase !== "play") return;
    const cv = cvRef.current, box = boxRef.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let raf = 0, last = performance.now(), scale = 1, dpr = 1;
    const size = () => {
      const r = box.getBoundingClientRect();
      // the crate keeps its shape (W × H) and fills the box, less the crate's 10 px padding
      scale = Math.max(1, Math.min((r.width - 20) / W, (r.height - 20) / H));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * scale * dpr);
      cv.height = Math.round(H * scale * dpr);
      cv.style.width = `${W * scale}px`;
      cv.style.height = `${H * scale}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);
    let shownScore = -1, shownDanger = false, shownNext = -1, shownBig = -1;
    const frame = (now: number) => {
      const g = game.current;
      if (!g) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!g.over) {
        const ev = step(g, dt);
        for (const m of ev.merged) {
          splashes.current.push({ k: Math.min(m.k, KINDS.length - 1), x: m.x, y: m.y, t: now });
          sfx.pop();
          haptic(m.k >= 7 ? [20, 30, 20] : 10);
          if (m.k >= 6 && m.k < KINDS.length) say("happy", m.k === KINDS.length - 1 ? t.quip.melon : t.quip.big(t.fruits[m.k]));
        }
        if (ev.thud > 120) sfx.tap();
        if (g.over) finish(g);
      }
      if (g.score !== shownScore) setScore((shownScore = g.score));
      if (g.next !== shownNext) {
        shownNext = g.next;
        setNext(g.next);
        setAfter(g.after);
      }
      if (g.biggest !== shownBig) setBiggest((shownBig = g.biggest));
      const dz = g.danger > 0.25;
      if (dz !== shownDanger) {
        shownDanger = dz;
        setDanger(dz);
        if (dz && !g.over) say("nervous", t.quip.danger);
      }
      draw(ctx, g, now);
      raf = requestAnimationFrame(frame);
    };
    const draw = (cx: CanvasRenderingContext2D, g: Game, now: number) => {
      const k = scale * dpr;
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.setTransform(k, 0, 0, k, 0, 0);
      // the red line, brighter when the crate is getting full
      cx.save();
      cx.strokeStyle = `rgba(214,52,44,${0.45 + g.danger * 0.5})`;
      cx.lineWidth = 0.5;
      cx.setLineDash([2, 1.6]);
      cx.beginPath();
      cx.moveTo(2, TOP);
      cx.lineTo(W - 2, TOP);
      cx.stroke();
      cx.restore();
      // aim line and the fruit in hand
      if (!g.over) {
        const r = RADIUS[g.next];
        const x = clampX(g.next, aim.current);
        const hx = hintX.current;
        if (hx !== null) {
          cx.save();
          cx.globalAlpha = 0.35 + 0.2 * Math.sin(now / 180);
          drawFruit(cx, g.next, clampX(g.next, hx), TOP - r - 4, r, 0, false);
          cx.restore();
        }
        cx.save();
        cx.strokeStyle = "rgba(255,255,255,0.75)";
        cx.lineWidth = 0.45;
        cx.setLineDash([1.2, 1.4]);
        cx.beginPath();
        cx.moveTo(x, TOP - 2);
        cx.lineTo(x, H - 2);
        cx.stroke();
        cx.restore();
        cx.globalAlpha = canDrop(g) ? 1 : 0.5;
        drawFruit(cx, g.next, x, TOP - r - 4, r, 0, true);
        cx.globalAlpha = 1;
      }
      for (const f of g.fruits) drawFruit(cx, f.k, f.x, f.y, RADIUS[f.k], f.a, true);
      // juice splashes where two fruit merged
      splashes.current = splashes.current.filter((sp) => now - sp.t < 520);
      for (const sp of splashes.current) {
        const u = (now - sp.t) / 520;
        const r = RADIUS[sp.k] * (0.9 + u * 0.9);
        cx.save();
        cx.globalAlpha = 1 - u;
        cx.strokeStyle = FRUIT_COLOURS[sp.k][0];
        cx.lineWidth = 1.2 * (1 - u) + 0.2;
        cx.beginPath();
        cx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        cx.stroke();
        cx.fillStyle = FRUIT_COLOURS[sp.k][0];
        for (let d = 0; d < 8; d++) {
          const a = (Math.PI * 2 * d) / 8 + sp.k;
          cx.beginPath();
          cx.arc(sp.x + Math.cos(a) * r * 1.15, sp.y + Math.sin(a) * r * 1.15 + u * 4, 0.9 * (1 - u) + 0.2, 0, Math.PI * 2);
          cx.fill();
        }
        cx.restore();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // aiming and dropping
  const toX = (clientX: number) => {
    const r = cvRef.current?.getBoundingClientRect();
    if (!r) return W / 2;
    return ((clientX - r.left) / r.width) * W;
  };
  const doDrop = () => {
    const g = game.current;
    if (!g || g.over || end) return;
    if (drop(g, aim.current)) {
      hintX.current = null;
      setLesson(null);
      sfx.tap();
    }
  };
  useEffect(() => {
    if (phase !== "play") return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") aim.current = Math.max(0, aim.current - 3);
      else if (e.key === "ArrowRight") aim.current = Math.min(W, aim.current + 3);
      else if (e.key === " " || e.key === "Enter" || e.key === "ArrowDown") {
        e.preventDefault();
        doDrop();
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  const askTeach = () => {
    const g = game.current;
    if (!g || g.over) return;
    teaches.current++;
    const h = teach(g);
    hintX.current = h.x;
    const text = h.why === "merge" ? t.lesson.merge(t.fruits[g.next]) : h.why === "side" ? t.lesson.side : t.lesson.low;
    setLesson(text);
    say("think", text);
  };

  const skin = (p: EndParts) => {
    const e = p.end;
    return (
      <div className={s.endCard}>
        <div className={s.endTag}>
          <FruitIcon k={biggest} size={72} />
        </div>
        <h2 className={s.endTitle}>{e.title}</h2>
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

  const vine = (
    <div className={s.vine} aria-hidden="true">
      {KINDS.map((_, k) => (
        <span key={k} data-got={k <= biggest || undefined}>
          <FruitIcon k={k} size={14 + k * 1.5} />
        </span>
      ))}
    </div>
  );

  const menu = (
    <div className={s.menu}>
      <div className={s.menuPile} aria-hidden="true">
        {[10, 8, 5, 3, 1].map((k, i) => (
          <span key={k} style={{ left: `${[50, 18, 80, 34, 66][i]}%`, bottom: `${[0, 6, 4, 40, 44][i]}%` }}>
            <FruitIcon k={k} size={[110, 70, 54, 40, 30][i]} />
          </span>
        ))}
      </div>
      <h2 className={s.menuTitle}>{t.title}</h2>
      <p className={s.tagline}>{t.tagline}</p>
      <ol className={s.rules}>
        {t.rules.map((r, k) => (
          <li key={k}>{r}</li>
        ))}
      </ol>
      <button type="button" className={s.primary} onClick={() => begin("solo")}>
        {t.play}
      </button>
      <button type="button" className={s.dailyBtn} onClick={() => !dailyDone && begin("daily")} disabled={dailyDone}>
        <FruitIcon k={10} size={38} />
        <span>
          <b>{t.daily}</b>
          <small>{dailyDone ? `${t.dailyDone} · ${t.newIn(...untilTomorrow())}` : `${c.dailyTitle(dailyNumber())} · ${t.dailySub}`}</small>
        </span>
      </button>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="fruitmerge"
      modes={[{ id: mode, label: mode === "daily" ? t.daily : t.title }]}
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
      lesson={lesson}
      teach={phase === "play" && !end ? { onClick: askTeach, disabled: false } : null}
    >
      <div ref={rootRef} className={s.root} data-phase={phase} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        <div className={s.bar} data-gl-bar>
          <button type="button" className={s.iconBtn} onClick={phase === "play" ? peek.open : undefined} disabled={phase !== "play"} aria-label={t.menu}>
            {icon(<path d="M4 7h16M4 12h16M4 17h16" />)}
          </button>
          <HopChip className={s.hop} quiet />
          {phase === "play" ? (
            <div className={s.tag}>
              <span className={s.tagHole} aria-hidden="true" />
              <b>{score.toLocaleString(locale)}</b>
              <small>
                {t.best} {Math.max(best, score).toLocaleString(locale)}
              </small>
            </div>
          ) : (
            <div className={s.barTitle}>{t.title}</div>
          )}
          {phase === "play" && (
            <div className={s.next} aria-label={`${t.next}: ${t.fruits[next]}`}>
              <small>{t.next}</small>
              <span className={s.basket}>
                <FruitIcon k={next} size={34} />
              </span>
              <span className={s.after}>
                <FruitIcon k={after} size={18} />
              </span>
            </div>
          )}
          <AudioMenu locale={locale} className={s.iconBtn} />
          <DndEye locale={locale} className={s.iconBtn} />
          <button type="button" className={s.iconBtn} onClick={() => toggleFull(full, touch)} aria-label={full ? t.fullOff : t.fullOn}>
            {full ? icon(<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />) : icon(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />)}
          </button>
        </div>
        {peek.on && (
          <MenuLayer locale={locale} onClose={peek.close} onLeave={toMenu} className={s.peekLayer} belowPrev>
            {menu}
          </MenuLayer>
        )}
        {phase === "menu" ? (
          menu
        ) : (
          <div className={s.play}>
            {vine}
            <div
              ref={boxRef}
              className={s.crateBox}
              onPointerMove={(e) => (aim.current = toX(e.clientX))}
              onPointerDown={(e) => {
                unlock();
                aim.current = toX(e.clientX);
              }}
              onPointerUp={(e) => {
                aim.current = toX(e.clientX);
                doDrop();
              }}
            >
              <div className={s.crate} data-danger={danger || undefined}>
                <canvas ref={cvRef} className={s.canvas} role="img" aria-label={t.crate} />
              </div>
            </div>
            {lesson && <p className={s.lesson}>{lesson}</p>}
          </div>
        )}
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
