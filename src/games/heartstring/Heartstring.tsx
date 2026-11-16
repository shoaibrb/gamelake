"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { newGame, NO_INPUT, parse, step, STEP, starsOf, type Game, type Input, type Level } from "./engine";
import { BLU, drawLive, drawSky, drawStatic, drawThumb, makeView, ROSA, type View } from "./draw";
import { WORLD1 } from "./levels";
import { hsStrings } from "./strings";
import { useVelvet, velvetCss } from "../shared/velvet/Velvet";
import s from "./heartstring.module.css";

/**
 * Heartstring: a co-op platformer for two. Rosa and Blu are tied by one glowing string; they have to reach
 * the lantern door together. Two players share one keyboard (WASD + arrows) or one phone (a pad set each),
 * or one player switches between the two (Solo). Twelve hand-made levels on the Lantern Rooftops.
 */
type Mode = "duo" | "solo";
type Screen = "levels" | "play";
type Done = { stars: number; time: number; restarts: number; best: boolean };

const SAVE = "gl-heartstring";
const LEVELS: Level[] = WORLD1.map((l) => parse(l.id, l.rows));

function loadSave(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(SAVE) || "{}").stars ?? {};
  } catch {
    return {};
  }
}
function writeSave(stars: Record<string, number>) {
  try {
    localStorage.setItem(SAVE, JSON.stringify({ stars }));
  } catch {
    /* storage unavailable */
  }
}

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

type PadKey = "left" | "right" | "jump" | "pull";

function Arrow({ dir }: { dir: "l" | "r" | "u" }) {
  const d = dir === "l" ? "M15 5 8 12l7 7" : dir === "r" ? "m9 5 7 7-7 7" : "M5 15l7-7 7 7";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
function PullIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20V8" />
      <path d="m7 12 5-5 5 5" />
      <path d="M5 4h14" />
    </svg>
  );
}

function Thumb({ lv }: { lv: Level }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const w = 300;
    const h = 160;
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    if (g) drawThumb(g, lv, w, h);
  }, [lv]);
  return <canvas ref={ref} className={s.thumb} aria-hidden="true" />;
}

export function Heartstring({ locale }: { locale: Locale }) {
  const vel = useVelvet("heartstring");
  const x = hsStrings(locale);
  const [mode, setMode] = useState<Mode>("duo");
  const [screen, setScreen] = useState<Screen>("levels");
  const [idx, setIdx] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});
  const [active, setActive] = useState(0);
  const [hud, setHud] = useState({ stars: 0, time: 0 });
  const [done, setDone] = useState<Done | null>(null);
  const [coarse, setCoarse] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const keys = useRef(new Set<string>());
  const pads = useRef<[Input, Input]>([{ ...NO_INPUT }, { ...NO_INPUT }]);
  const activeRef = useRef(0);
  const modeRef = useRef<Mode>("duo");
  const view = useRef<View | null>(null);
  const skyCache = useRef<{ c: HTMLCanvasElement; w: number; h: number } | null>(null);
  const staticCache = useRef<{ c: HTMLCanvasElement; id: string; t: number } | null>(null);
  const finishRef = useRef<(g: Game) => void>(() => undefined);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    setBest(loadSave());
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const lv = LEVELS[idx];
  const totalStars = useMemo(() => Object.values(best).reduce((a, b) => a + b, 0), [best]);
  const unlocked = (i: number) => i === 0 || best[LEVELS[i - 1].id] !== undefined;

  const start = useCallback(
    (i: number) => {
      unlock();
      setIdx(i);
      game.current = newGame(LEVELS[i]);
      view.current = null;
      setDone(null);
      setHud({ stars: 0, time: 0 });
      setActive(0);
      setScreen("play");
      setLesson(null);
      say("happy", i === 0 ? x.hopsStart : x.hints[i]);
      pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
      keys.current.clear();
    },
    [say, x],
  );

  const restart = useCallback(() => {
    if (!game.current) return;
    const g = game.current;
    const deaths = g.deaths + 1;
    game.current = newGame(g.lv);
    game.current.deaths = deaths;
    setDone(null);
    setHud({ stars: 0, time: 0 });
  }, []);

  finishRef.current = (g: Game) => {
    const st = starsOf(g);
    const id = g.lv.id;
    const prev = best[id];
    const isBest = prev === undefined || st > prev;
    const next = { ...best, [id]: Math.max(prev ?? 0, st) };
    setBest(next);
    writeSave(next);
    setDone({ stars: st, time: g.t, restarts: g.deaths, best: isBest && prev !== undefined });
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: 100 + st * 50 + Math.max(0, Math.round(120 - g.t)), difficulty: `heartstring-${modeRef.current}`, daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    haptic(30);
    particles.current?.fireworks();
    const all = LEVELS.every((l) => next[l.id] !== undefined);
    say("win", idx === LEVELS.length - 1 && all ? x.hopsAll : x.hopsWin);
  };

  // keyboard
  useEffect(() => {
    if (screen !== "play") return;
    const GAME_KEYS = new Set(["KeyA", "KeyD", "KeyW", "KeyS", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "Tab", "KeyR"]);
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (!GAME_KEYS.has(e.code)) return;
      e.preventDefault();
      if (e.code === "Tab" && !e.repeat) {
        if (modeRef.current === "solo") setActive((a) => 1 - a);
        return;
      }
      if (e.code === "KeyR" && !e.repeat) {
        restart();
        return;
      }
      keys.current.add(e.code);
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
  }, [screen, restart]);

  // the loop: fixed 60 Hz steps, drawn every frame
  useEffect(() => {
    if (screen !== "play") return;
    const cv = canvasRef.current;
    const stage = stageRef.current;
    if (!cv || !stage) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudAt = 0;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = stage.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    const k = keys.current;
    const read = (): [Input, Input] => {
      const pa = pads.current[0];
      const pb = pads.current[1];
      const wasd: Input = { left: k.has("KeyA"), right: k.has("KeyD"), jump: k.has("KeyW"), pull: k.has("KeyS") };
      const arrows: Input = { left: k.has("ArrowLeft"), right: k.has("ArrowRight"), jump: k.has("ArrowUp"), pull: k.has("ArrowDown") };
      if (modeRef.current === "solo") {
        const one: Input = {
          left: wasd.left || arrows.left || pa.left,
          right: wasd.right || arrows.right || pa.right,
          jump: wasd.jump || arrows.jump || k.has("Space") || pa.jump,
          pull: wasd.pull || arrows.pull || pa.pull,
        };
        return activeRef.current === 0 ? [one, NO_INPUT] : [NO_INPUT, one];
      }
      return [
        { left: wasd.left || pa.left, right: wasd.right || pa.right, jump: wasd.jump || pa.jump, pull: wasd.pull || pa.pull },
        { left: arrows.left || pb.left, right: arrows.right || pb.right, jump: arrows.jump || k.has("Space") || pb.jump, pull: arrows.pull || pb.pull },
      ];
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      if (!g) return;
      acc = Math.min(0.25, acc + (now - last) / 1000);
      last = now;
      if (!g.done) {
        while (acc >= STEP) {
          acc -= STEP;
          step(g, read());
          for (const ev of g.events) {
            if (ev === "star") {
              vel.sfx.reveal();
              haptic(15);
              setQuip(x.hopsStar);
            } else if (ev === "ouch") {
              vel.sfx.miss();
              haptic(40);
              say("nervous", x.hopsOuch);
            } else if (ev === "plate") vel.sfx.tap();
            else if (ev === "win") finishRef.current(g);
          }
          if (g.done) break;
        }
      }
      if (now - hudAt > 200) {
        hudAt = now;
        setHud((h) => {
          const st = starsOf(g);
          const tm = Math.floor(g.t);
          return h.stars === st && h.time === tm ? h : { stars: st, time: tm };
        });
      }
      const c = cv.getContext("2d");
      if (!c) return;
      const w = cv.width / dpr;
      const h = cv.height / dpr;
      const v = makeView(w, h, g.lv, g, view.current);
      view.current = v;
      c.setTransform(1, 0, 0, 1, 0, 0);
      // sky (cached per size)
      if (!skyCache.current || skyCache.current.w !== cv.width || skyCache.current.h !== cv.height) {
        const sc = document.createElement("canvas");
        sc.width = cv.width;
        sc.height = cv.height;
        const sg = sc.getContext("2d");
        if (sg) {
          sg.scale(dpr, dpr);
          drawSky(sg, w, h, 7);
        }
        skyCache.current = { c: sc, w: cv.width, h: cv.height };
      }
      c.drawImage(skyCache.current.c, 0, 0);
      // stone, spikes and door (cached per level and tile size)
      const tt = v.t * dpr;
      if (!staticCache.current || staticCache.current.id !== g.lv.id || Math.abs(staticCache.current.t - tt) > 0.01) {
        const sc = document.createElement("canvas");
        sc.width = Math.ceil(g.lv.w * tt);
        sc.height = Math.ceil(g.lv.h * tt);
        const sg = sc.getContext("2d");
        if (sg) drawStatic(sg, g.lv, tt);
        staticCache.current = { c: sc, id: g.lv.id, t: tt };
      }
      const sc = staticCache.current.c;
      const sx = Math.round(v.ox * dpr);
      const sy = Math.round(v.oy * dpr);
      c.drawImage(sc, sx, sy);
      // past the level's sides the edge walls carry on to the frame's edges
      const col = Math.ceil(tt);
      for (let px = sx - col; px > -col; px -= col) c.drawImage(sc, 0, 0, col, sc.height, px, sy, col, sc.height);
      for (let px = sx + sc.width; px < cv.width; px += col) c.drawImage(sc, sc.width - col, 0, col, sc.height, px, sy, col, sc.height);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawLive(c, g, v, now, modeRef.current === "solo" ? activeRef.current : -1);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [screen, say, x]);

  const setPad = (k: number, key: PadKey, on: boolean) => {
    const who = mode === "solo" ? 0 : k;
    pads.current[who] = { ...pads.current[who], [key]: on };
    if (on) haptic(6);
  };
  const padBtn = (k: number, key: PadKey, label: string, icon: React.ReactNode, cls: string) => (
    <button
      type="button"
      className={`${s.pad} ${cls}`}
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        setPad(k, key, true);
      }}
      onPointerUp={() => setPad(k, key, false)}
      onPointerCancel={() => setPad(k, key, false)}
      onLostPointerCapture={() => setPad(k, key, false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {icon}
    </button>
  );
  const padSet = (k: number, who: string, col: { core: string; glow: string }) => (
    <div className={s.padSet} style={{ ["--pc" as string]: col.core, ["--pg" as string]: col.glow }} aria-label={who} role="group">
      <div className={s.padPair}>
        {padBtn(k, "left", x.left, <Arrow dir="l" />, "")}
        {padBtn(k, "right", x.right, <Arrow dir="r" />, "")}
      </div>
      <div className={s.padPair}>
        {padBtn(k, "pull", x.pull, <PullIcon />, s.padSmall)}
        {padBtn(k, "jump", x.jump, <Arrow dir="u" />, s.padJump)}
      </div>
    </div>
  );

  const toMode = (m: Mode) => {
    setMode(m);
    setActive(0);
    pads.current = [{ ...NO_INPUT }, { ...NO_INPUT }];
  };

  const levelsScreen = (
    <div className={s.levels}>
      <div className={s.levelsHead}>
        <div>
          <span className={s.kicker}>{x.world}</span>
          <h2 className={s.worldTitle}>{x.worldName}</h2>
          <p className={s.intro}>{x.help}</p>
        </div>
        <span className={s.total}>
          <b>★</b> {x.starsOf(totalStars, LEVELS.length * 3)}
        </span>
      </div>
      <div className={s.grid}>
        {LEVELS.map((l, i) => {
          const open = unlocked(i);
          const got = best[l.id];
          return (
            <button key={l.id} type="button" className={s.card} disabled={!open} onClick={() => start(i)} title={open ? undefined : x.locked}>
              <Thumb lv={l} />
              <span className={s.cardNum}>{i + 1}</span>
              <span className={s.cardName}>{x.names[i]}</span>
              <span className={s.cardStars} aria-label={x.starsOf(got ?? 0, 3)}>
                {[0, 1, 2].map((k) => (
                  <i key={k} className={got !== undefined && k < got ? s.on : ""}>
                    ★
                  </i>
                ))}
              </span>
              {!open && (
                <span className={s.lock} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className={s.soonRow}>
        {x.worlds2.map((n, k) => (
          <div key={n} className={s.soon} data-w={k}>
            <span className={s.kicker}>{`${x.world.replace(/1/, String(k + 2))}`}</span>
            <b>{n}</b>
            <em>{x.soon}</em>
          </div>
        ))}
      </div>
      <p className={s.keys}>{mode === "solo" ? x.keysSolo : `${x.keysRosa} · ${x.keysBlu}`}</p>
    </div>
  );

  const nextOpen = idx + 1 < LEVELS.length;
  const playScreen = (
    <div className={s.play}>
      <div className={s.hud}>
        <button type="button" className={s.hudBtn} onClick={() => setScreen("levels")} aria-label={x.levels}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1.5" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" />
          </svg>
        </button>
        <div className={s.hudTitle}>
          <span>{x.levelN(idx + 1)}</span>
          <b>{x.names[idx]}</b>
        </div>
        <div className={s.hudStars} aria-label={x.starsOf(hud.stars, lv.stars.length)}>
          {lv.stars.map((_, k) => (
            <i key={k} className={k < hud.stars ? s.on : ""}>
              ★
            </i>
          ))}
        </div>
        <span className={s.clock}>{fmt(hud.time)}</span>
        {mode === "solo" && (
          <button type="button" className={`${s.hudBtn} ${s.switch}`} data-who={active} onClick={() => setActive((a) => 1 - a)} aria-label={x.switchTo(active ? x.rosa : x.blu)}>
            <span style={{ background: active ? BLU.core : ROSA.core }} />
            {active ? x.blu : x.rosa}
          </button>
        )}
        <button type="button" className={s.hudBtn} onClick={restart} aria-label={x.retry}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 2.5-5.8" />
            <path d="M4 4v5h5" />
          </svg>
        </button>
      </div>
      <div className={s.stage} ref={stageRef}>
        <canvas ref={canvasRef} className={s.canvas} />
        {done && (
          <div className={s.done} role="dialog" aria-live="polite">
            <div className={s.doneCard}>
              <h3>{x.doneTitle}</h3>
              <div className={s.bigStars}>
                {[0, 1, 2].map((k) => (
                  <i key={k} className={k < done.stars ? s.on : ""} style={{ animationDelay: `${0.15 + k * 0.18}s` }}>
                    ★
                  </i>
                ))}
              </div>
              <p>{x.doneBody(done.stars)}</p>
              <dl className={s.doneStats}>
                <div>
                  <dt>{x.time}</dt>
                  <dd>{fmt(done.time)}</dd>
                </div>
                <div>
                  <dt>{x.restarts}</dt>
                  <dd>{done.restarts}</dd>
                </div>
              </dl>
              <div className={s.doneBtns}>
                {nextOpen ? (
                  <button type="button" className={s.go} onClick={() => start(idx + 1)}>
                    {x.next}
                  </button>
                ) : (
                  <button type="button" className={s.go} onClick={() => setScreen("levels")}>
                    {x.levels}
                  </button>
                )}
                <div className={s.two}>
                  <button type="button" className={s.ghost} onClick={() => start(idx)}>
                    {x.again}
                  </button>
                  <button type="button" className={s.ghost} onClick={() => setScreen("levels")}>
                    {x.levels}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {coarse && (
        <div className={s.pads} data-mode={mode}>
          {mode === "solo" ? (
            <>
              <div className={s.padSet} style={{ ["--pc" as string]: active ? BLU.core : ROSA.core, ["--pg" as string]: active ? BLU.glow : ROSA.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "left", x.left, <Arrow dir="l" />, "")}
                  {padBtn(0, "right", x.right, <Arrow dir="r" />, "")}
                </div>
              </div>
              <div className={s.padSet} style={{ ["--pc" as string]: active ? BLU.core : ROSA.core, ["--pg" as string]: active ? BLU.glow : ROSA.glow }}>
                <div className={s.padPair}>
                  {padBtn(0, "pull", x.pull, <PullIcon />, s.padSmall)}
                  {padBtn(0, "jump", x.jump, <Arrow dir="u" />, s.padJump)}
                </div>
              </div>
            </>
          ) : (
            <>
              {padSet(0, x.rosa, ROSA)}
              {padSet(1, x.blu, BLU)}
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="heartstring"
      modes={[
        { id: "duo", label: x.duo },
        { id: "solo", label: x.solo },
      ]}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={
        <span className={s.stat}>
          ★ {totalStars}/{LEVELS.length * 3}
        </span>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.help}
      lesson={lesson}
      teach={
        screen === "play" && !done
          ? {
              onClick: () => {
                const hint = x.hints[idx];
                say("think", hint);
                setLesson(hint);
              },
            }
          : null
      }
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
    >
      <div className={s.root} data-screen={screen} data-coarse={coarse ? "1" : undefined}>
        {screen === "levels" ? levelsScreen : playScreen}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

