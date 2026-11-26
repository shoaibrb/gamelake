"use client";

/**
 * The Hardest Game (playtest, 25 Nov 2026): steer the red jelly cube from the green pad to the gold finish, dodging
 * blue orbs that move on fixed patterns, taking every coin on the way. A fail sends you back to the last safe pad
 * (coins taken since then go back too) and leaves a ghost cube where it happened. Fails are counted, never punished.
 * Shoaib's direction (25 Nov 2026): the level IS the game screen (no view from a distance), real rendered graphics
 * (sprites baked in Blender from the approved 3D scene), own frame (Cozy kit). Phones upright see the level turned.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, CozyPeek, useBoxSize, useCozy, useMenuPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { unlock } from "../shared/sfx";
import { FAIL_STEPS, HZ, buildLevel, coinsTaken, newState, starsOf, step, type Level, type State } from "./engine";
import { LEVELS, PER_WORLD } from "./levels";
import { layout, loadSprites, paintFrame, paintStatic, toLevelBits, type Layout, type Sprites } from "./draw";
import { hgSfx } from "./audio";
import { hardestStrings } from "./strings";
import ghostsJson from "./ghosts.json";
import s from "./hardest.module.css";

const GHOSTS = ghostsJson as unknown as Record<string, [number, number][]>;
const SAVE = "gl-hardest";
type Best = { f: number; s: number; st: number };
type Save = { open: number; best: Record<string, Best>; fails: number };
const BUILT: Level[] = LEVELS.map(buildLevel);
const DT = 1 / HZ;

function readSave(): Save {
  try {
    const raw = localStorage.getItem(SAVE);
    if (raw) {
      const v = JSON.parse(raw) as Save;
      if (typeof v.open === "number" && v.best && typeof v.best === "object") return { open: v.open, best: v.best, fails: v.fails | 0 };
    }
  } catch {
    /* storage unavailable */
  }
  return { open: 0, best: {}, fails: 0 };
}
function writeSave(v: Save) {
  try {
    localStorage.setItem(SAVE, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
}
const clockOf = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
const totalStars = (v: Save) => Object.values(v.best).reduce((a, b) => a + b.st, 0);

/** Keys → screen direction bits (1 up, 2 down, 4 left, 8 right). */
function keyBits(keys: Set<string>): number {
  let b = 0;
  if (keys.has("ArrowUp") || keys.has("KeyW")) b |= 1;
  if (keys.has("ArrowDown") || keys.has("KeyS")) b |= 2;
  if (keys.has("ArrowLeft") || keys.has("KeyA")) b |= 4;
  if (keys.has("ArrowRight") || keys.has("KeyD")) b |= 8;
  if ((b & 3) === 3) b &= ~3;
  if ((b & 12) === 12) b &= ~12;
  return b;
}
/** A drag from its start point → screen direction bits (8 ways, a small dead zone). */
function dragBits(dx: number, dy: number): number {
  const len = Math.hypot(dx, dy);
  if (len < 10) return 0;
  let b = 0;
  if (dy < -len * 0.38) b |= 1;
  if (dy > len * 0.38) b |= 2;
  if (dx < -len * 0.38) b |= 4;
  if (dx > len * 0.38) b |= 8;
  return b;
}

export function Hardest({ locale }: { locale: Locale }) {
  const t = hardestStrings[locale];
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [save, setSave] = useState<Save>({ open: 0, best: {}, fails: 0 });
  const [pick, setPick] = useState(0);
  const [li, setLi] = useState(0);
  const [run, setRun] = useState(0);
  const [sprites, setSprites] = useState<Sprites | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [fine, setFine] = useState(false);
  const [hud, setHud] = useState({ fails: 0, coins: 0, secs: 0 });
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play");
  const canvas = useRef<HTMLCanvasElement>(null);
  const joyRing = useRef<HTMLDivElement>(null);
  const joyKnob = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const st = useRef<State | null>(null);
  const ghost = useRef<{ s: State; log: [number, number][]; i: number; bits: number } | null>(null);
  const keys = useRef(new Set<string>());
  const joy = useRef<{ id: number; ox: number; oy: number; x: number; y: number } | null>(null);
  const L = useRef<Layout | null>(null);
  const taught = useRef(false);
  const secs = useRef(0);
  const done = useRef(false);
  const paused = useRef(false);
  const saveRef = useRef(save);
  saveRef.current = save;
  /** Test runs only (window.__GL_TEST__): the solver's inputs drive the cube. */
  const auto = useRef<{ log: [number, number][]; i: number; bits: number } | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  useEffect(() => {
    const v = readSave();
    setSave(v);
    setPick(Math.min(v.open, LEVELS.length - 1));
    setProfile(loadProfile());
    setFine(window.matchMedia?.("(pointer: fine)").matches ?? false);
    loadSprites().then(setSprites, () => undefined);
  }, []);

  /** Start (or restart) level i. `keep` carries the fails and ghost cubes of this level (R, Teach me). */
  const begin = useCallback(
    (i: number, keep = false, teach = false) => {
      const lv = BUILT[i];
      const old = st.current;
      const fresh = newState(lv);
      if (keep && old && old.lv === lv) {
        fresh.fails = old.fails;
        fresh.marks = old.marks;
      } else {
        secs.current = 0;
        taught.current = false;
      }
      st.current = fresh;
      ghost.current = null;
      if (teach && GHOSTS[lv.def.id]) {
        taught.current = true;
        ghost.current = { s: newState(lv), log: GHOSTS[lv.def.id], i: 0, bits: 0 };
      }
      done.current = false;
      auto.current = null;
      setLi(i);
      setEnd(null);
      setRun((r) => r + 1);
      setHud({ fails: fresh.fails, coins: 0, secs: secs.current });
      if (!keep) {
        setLesson(null);
        say("idle", t.hop.start);
      }
    },
    [say, t],
  );

  const play = (i: number) => {
    unlock();
    hgSfx.tap();
    setPhase("play");
    if (!st.current || st.current.lv !== BUILT[i] || done.current) begin(i);
  };
  const toMenu = () => {
    joy.current = null;
    setPhase("menu");
  };
  const peek = useMenuPeek(phase === "play", toMenu);
  paused.current = peek.on || !!end;

  /** The level is cleared: stars, best, the board (stars over every level) and the end card. */
  const finish = useCallback(() => {
    const g = st.current;
    if (!g) return;
    const id = g.lv.def.id;
    const fails = g.fails;
    const time = Math.max(1, Math.round(secs.current));
    const stars = starsOf(fails);
    const prev = saveRef.current;
    const old = prev.best[id];
    const better = !taught.current && (!old || fails < old.f || (fails === old.f && time < old.s));
    const next: Save = {
      open: Math.max(prev.open, Math.min(li + 1, LEVELS.length - 1)),
      best: better ? { ...prev.best, [id]: { f: fails, s: time, st: Math.max(stars, old?.st ?? 0) } } : prev.best,
      fails: prev.fails + fails,
    };
    writeSave(next);
    setSave(next);
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: 100 + stars * 50 + Math.max(0, 120 - time),
      difficulty: "hardest-stars",
      daily: null,
      ...(taught.current ? { practice: true } : { board: totalStars(next) }),
    });
    setProfile({ ...p });
    if (stars === 3) particles.current?.fireworks();
    hgSfx.win();
    say(stars === 3 ? "win" : "happy", t.hop.win);
    const last = li >= LEVELS.length - 1;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: (li + 1) % PER_WORLD === 0 ? t.allClear : t.cleared,
          body: t.endBody(fails),
          stars,
          cells: [
            { label: t.fails, value: String(fails) },
            { label: t.time, value: clockOf(time) },
            { label: t.coins, value: `${g.lv.def.coins.length}/${g.lv.def.coins.length}` },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: better && !!old,
          primary: last ? { label: t.again, onClick: () => begin(li) } : { label: t.next, onClick: () => begin(li + 1) },
          secondary: {
            label: t.pickLevel,
            onClick: () => {
              setEnd(null);
              setPick(last ? li : li + 1);
              toMenu();
            },
          },
        }),
      650,
    );
  }, [li, profile, say, t, begin]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // keys: move while held, R restarts the level
  useEffect(() => {
    if (phase !== "play") return;
    const MOVE = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"]);
    const down = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
      if (MOVE.has(e.code)) {
        e.preventDefault();
        unlock();
        keys.current.add(e.code);
      } else if (e.code === "KeyR" && !paused.current) {
        e.preventDefault();
        begin(li, true);
      }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [phase, li, begin]);

  // the HUD reads the game four times a second
  useEffect(() => {
    if (phase !== "play") return;
    const id = setInterval(() => {
      const g = st.current;
      if (g) setHud({ fails: g.fails, coins: coinsTaken(g), secs: secs.current });
    }, 250);
    return () => clearInterval(id);
  }, [phase, run]);

  // ---- the loop: fixed 60 Hz steps, drawn between the last two -----------------------------------
  useEffect(() => {
    const cv = canvas.current;
    const g0 = st.current;
    if (phase !== "play" || !cv || !g0 || !sprites || size.w <= 0 || size.h <= 0) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const lay = layout(g0.lv, size.w, size.h);
    L.current = lay;
    cv.width = Math.round(size.w * dpr);
    cv.height = Math.round(size.h * dpr);
    cv.style.width = `${size.w}px`;
    cv.style.height = `${size.h}px`;
    const base = paintStatic(g0.lv, lay, dpr, sprites);
    const ctx = cv.getContext("2d")!;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let px = g0.x;
    let py = g0.y;
    let ghostGone = 0;
    const frame = (now: number) => {
      const g = st.current!;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!paused.current && !document.hidden && !done.current) acc += dt;
      const screen = joy.current ? dragBits(joy.current.x - joy.current.ox, joy.current.y - joy.current.oy) : keyBits(keys.current);
      let bits = toLevelBits(lay, screen);
      while (acc >= DT && !done.current) {
        acc -= DT;
        px = g.x;
        py = g.y;
        const au = auto.current;
        if (au) {
          while (au.i < au.log.length && au.log[au.i][0] <= g.n) au.bits = au.log[au.i++][1];
          bits = au.bits;
        }
        const ev = step(g, bits);
        if (g.moved && !g.won) secs.current += DT;
        const gh = ghost.current;
        if (gh && !gh.s.won) {
          while (gh.i < gh.log.length && gh.log[gh.i][0] <= gh.s.n) gh.bits = gh.log[gh.i++][1];
          step(gh.s, gh.bits);
          if (gh.s.won) ghostGone = now + 1200;
        }
        for (const e of ev) {
          if (e === "fail") {
            hgSfx.fail();
            say("lost", t.hop.fail[(g.fails - 1) % t.hop.fail.length]);
          } else if (e === "respawn") {
            px = g.x;
            py = g.y;
            hgSfx.respawn();
          } else if (e === "coin") {
            hgSfx.coin(coinsTaken(g));
            say("happy", t.hop.coin);
          } else if (e === "check") {
            hgSfx.check();
            say("happy", t.hop.check);
          } else if (e === "needCoins") {
            hgSfx.needCoins();
            say("think", t.needCoins(g.coins.length - coinsTaken(g)));
          } else if (e === "win") {
            done.current = true;
            setTimeout(() => finishRef.current(), 250);
          }
        }
      }
      if (ghostGone && now > ghostGone) {
        ghost.current = null;
        ghostGone = 0;
      }
      const a = done.current ? 1 : acc / DT;
      paintFrame(ctx, base, g, lay, dpr, sprites, {
        a,
        px: px + (g.x - px) * a,
        py: py + (g.y - py) * a,
        t: now,
        dead: g.dead > 0 ? g.dead / FAIL_STEPS : 0,
        ghost: ghost.current ? [ghost.current.s.x, ghost.current.s.y] : null,
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, run, sprites, size.w, size.h, say, t]);

  // ---- touch: drag anywhere, the cube goes the way you drag (a ring shows where you started) ------
  const setJoy = (on: boolean) => {
    const r = joyRing.current;
    const k = joyKnob.current;
    const j = joy.current;
    if (!r || !k) return;
    if (!on || !j) {
      r.style.opacity = "0";
      return;
    }
    const dx = j.x - j.ox;
    const dy = j.y - j.oy;
    const len = Math.hypot(dx, dy);
    const m = Math.min(1, 42 / (len || 1));
    r.style.opacity = "1";
    r.style.transform = `translate(${j.ox}px, ${j.oy}px)`;
    k.style.transform = `translate(${dx * m}px, ${dy * m}px)`;
  };
  const pDown = (e: RPointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    unlock();
    const r = wrap.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    joy.current = { id: e.pointerId, ox: x, oy: y, x, y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setJoy(true);
  };
  const pMove = (e: RPointerEvent) => {
    const j = joy.current;
    if (!j || j.id !== e.pointerId) return;
    const r = wrap.current!.getBoundingClientRect();
    j.x = e.clientX - r.left;
    j.y = e.clientY - r.top;
    setJoy(true);
  };
  const pUp = (e: RPointerEvent) => {
    if (joy.current?.id === e.pointerId) joy.current = null;
    setJoy(false);
  };

  // test hook: play the level with the solver's own run (only when the page is under test)
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __hg?: unknown };
    if (!w.__GL_TEST__) return;
    w.__hg = {
      auto: () => {
        begin(li);
        auto.current = { log: GHOSTS[BUILT[li].def.id], i: 0, bits: 0 };
      },
      state: () => st.current && { n: st.current.n, x: st.current.x, y: st.current.y, fails: st.current.fails, won: st.current.won, coins: coinsTaken(st.current) },
    };
  }, [li, begin]);

  // Teach me: back to the pad, and Hops' ghost runs the level beside you
  const teach = () => {
    if (phase !== "play" || done.current) return;
    unlock();
    begin(li, true, true);
    setLesson(t.teach);
    say("think", t.teach);
  };

  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.worlds[Math.floor(li / PER_WORLD)]} · ${t.level} ${li + 1}` }), [t, li]);
  const lv = BUILT[li];

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t.worlds[Math.floor(pick / PER_WORLD)]}
      title={t.title}
      blurb={t.help}
      extra={
        <div className={s.levels} role="radiogroup" aria-label={t.pickLevel}>
          <div className={s.worlds} role="tablist">
            {t.worlds.map((w, k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={Math.floor(pick / PER_WORLD) === k}
                disabled={k * PER_WORLD > save.open}
                title={k * PER_WORLD > save.open ? t.locked : w}
                className={s.world}
                data-on={Math.floor(pick / PER_WORLD) === k || undefined}
                onClick={() => {
                  hgSfx.tap();
                  setPick(Math.min(save.open, k * PER_WORLD + PER_WORLD - 1));
                }}
              >
                {k + 1}
              </button>
            ))}
          </div>
          {LEVELS.map((d, i) => {
            if (Math.floor(i / PER_WORLD) !== Math.floor(pick / PER_WORLD)) return null;
            const b = save.best[d.id];
            const locked = i > save.open;
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={pick === i}
                disabled={locked}
                title={locked ? t.locked : d.name}
                className={s.lvl}
                data-on={pick === i || undefined}
                data-done={b ? true : undefined}
                onClick={() => {
                  hgSfx.tap();
                  setPick(i);
                }}
              >
                <span className={s.num}>{i + 1}</span>
                <span className={s.stars} aria-hidden="true">
                  {[1, 2, 3].map((k) => (
                    <i key={k} data-on={b && k <= b.st ? true : undefined} />
                  ))}
                </span>
                {b && <span className={s.fl}>{b.f}</span>}
              </button>
            );
          })}
          <p className={s.lvlName}>
            {t.level} {pick + 1} · {LEVELS[pick].name}
            {save.best[LEVELS[pick].id] ? ` · ${t.best} ${save.best[LEVELS[pick].id].f} ${t.fails.toLowerCase()}` : ""}
          </p>
        </div>
      }
      cards={[]}
      playLabel={`${t.play} · ${t.level} ${pick + 1}`}
      onPlay={() => play(pick)}
      loading={sprites ? null : 0.3}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="hardest"
      modes={[{ id: "levels", label: t.title }]}
      mode="levels"
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" ? { onClick: teach, disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${t.level} ${li + 1} · ${lv.def.name}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          noMusic
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.fails} value={<i className={s.fails}>{hud.fails}</i>} />
                <CozyStat label={t.coins} value={`${hud.coins}/${lv.def.coins.length}`} />
                <CozyStat label={t.time} value={clockOf(hud.secs)} />
                <button type="button" className={cz.tool} onClick={() => begin(li, true)} aria-label={t.restart} title={t.restart}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12a8 8 0 1 0 2.5-5.8" />
                    <path d="M4 4v5h5" />
                  </svg>
                </button>
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <div
            ref={wrap}
            className={`${cz.body} ${s.field}`}
            onPointerDown={pDown}
            onPointerMove={pMove}
            onPointerUp={pUp}
            onPointerCancel={pUp}
          >
            <canvas ref={canvas} className={s.canvas} role="img" aria-label={`${t.title}: ${t.level} ${li + 1}`} />
            <div ref={joyRing} className={s.joy} aria-hidden="true">
              <div ref={joyKnob} className={s.knob} />
            </div>
            <p className={s.hint}>{fine ? t.keyHint : t.dragHint}</p>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
