"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isMuted, setMuted, unlock } from "../shared/sfx";
import { play } from "./audio";
import { drawPreview, render } from "./draw";
import { Bot, Game, H, Input, NO_INPUT, STICKS, W, WEAPONS } from "./engine";
import s from "./stickragdoll.module.css";

type Screen = "menu" | "pick" | "play" | "over";
type Mode = { cpu: 0 | 1 | 2 | null };
type Hud = { names: [string, string]; colors: [string, string]; bal: [number, number]; score: [number, number]; time: number; sudden: boolean; weapons: [string | null, string | null] };

const STEP = 1 / 120;
const LEVELS = ["Easy", "Medium", "Hard"] as const;

function blank(): Input {
  return { ...NO_INPUT };
}

/** Keyboard: one player uses every key; two players split the keyboard. */
function keyInput(keys: Set<string>, who: 0 | 1, twoP: boolean): Input {
  const k = (...c: string[]) => c.some((x) => keys.has(x));
  if (!twoP) {
    return {
      left: k("KeyA", "ArrowLeft"), right: k("KeyD", "ArrowRight"), jump: k("KeyW", "ArrowUp", "Space"),
      hit: k("KeyJ", "KeyF", "KeyZ"), grab: k("KeyK", "KeyG", "KeyX"), taunt: k("KeyT", "KeyS", "ArrowDown"),
    };
  }
  if (who === 0) return { left: k("KeyA"), right: k("KeyD"), jump: k("KeyW"), hit: k("KeyF"), grab: k("KeyG"), taunt: k("KeyS") };
  return { left: k("ArrowLeft"), right: k("ArrowRight"), jump: k("ArrowUp"), hit: k("KeyK", "Period"), grab: k("KeyL", "Slash"), taunt: k("ArrowDown") };
}
function merge(a: Input, b: Input): Input {
  return { left: a.left || b.left, right: a.right || b.right, jump: a.jump || b.jump, hit: a.hit || b.hit, grab: a.grab || b.grab, taunt: a.taunt || b.taunt };
}

function Preview({ i, big }: { i: number; big?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = big ? 160 : 110, h = big ? 200 : 132;
    cv.width = w * dpr;
    cv.height = h * dpr;
    const c = cv.getContext("2d")!;
    c.scale(dpr, dpr);
    drawPreview(c, STICKS[i], w, h, 0);
  }, [i, big]);
  return <canvas ref={ref} className={big ? s.previewBig : s.preview} aria-hidden="true" />;
}

/** Touch buttons. `side` = full layout for one player, or a compact half for two players on one phone. */
function Pad({ side, input }: { side: "full" | "left" | "right"; input: React.MutableRefObject<Input> }) {
  const stick = useRef<{ id: number; x: number } | null>(null);
  const [knob, setKnob] = useState(0);
  const set = (k: keyof Input, v: boolean) => {
    input.current = { ...input.current, [k]: v };
  };
  const btn = (k: keyof Input, label: string, cls: string, aria: string) => (
    <button
      type="button"
      aria-label={aria}
      className={cls}
      onPointerDown={(e) => {
        e.preventDefault();
        unlock();
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        set(k, true);
      }}
      onPointerUp={() => set(k, false)}
      onPointerCancel={() => set(k, false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
    </button>
  );
  const move = (dx: number) => {
    const v = Math.max(-1, Math.min(1, dx / 40));
    setKnob(v);
    input.current = { ...input.current, left: v < -0.3, right: v > 0.3 };
  };
  const joy = (
    <div
      className={s.joy}
      role="img"
      aria-label="Move"
      onPointerDown={(e) => {
        e.preventDefault();
        unlock();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        stick.current = { id: e.pointerId, x: r.left + r.width / 2 };
        move(e.clientX - stick.current.x);
      }}
      onPointerMove={(e) => {
        if (stick.current?.id === e.pointerId) move(e.clientX - stick.current.x);
      }}
      onPointerUp={() => {
        stick.current = null;
        move(0);
      }}
      onPointerCancel={() => {
        stick.current = null;
        move(0);
      }}
    >
      <div className={s.knob} style={{ transform: `translateX(${knob * 34}px)` }} />
    </div>
  );
  if (side === "full") {
    return (
      <>
        <div className={s.padLeft}>{joy}</div>
        <div className={s.padRight}>
          {btn("taunt", "Dance", s.small, "Silly dance")}
          <div className={s.cluster}>
            {btn("jump", "Jump", s.round, "Jump")}
            {btn("hit", "HIT", s.hit, "Hit")}
            {btn("grab", "Grab", s.round, "Grab and throw")}
          </div>
        </div>
      </>
    );
  }
  return (
    <div className={side === "left" ? s.halfLeft : s.halfRight}>
      {joy}
      <div className={s.halfBtns}>
        {btn("jump", "Jump", s.mini, "Jump")}
        {btn("hit", "HIT", s.miniHit, "Hit")}
        {btn("grab", "Grab", s.mini, "Grab and throw")}
      </div>
    </div>
  );
}

export default function StickRagdoll() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [mode, setMode] = useState<Mode>({ cpu: 1 });
  const [picks, setPicks] = useState<[number, number]>([0, 1]);
  const [picking, setPicking] = useState<0 | 1>(0);
  const [paused, setPaused] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [winner, setWinner] = useState(-1);
  const [touch, setTouch] = useState(false);
  const [muted, setMutedState] = useState(true);
  const [tall, setTall] = useState(false);

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const bot = useRef<Bot | null>(null);
  const keys = useRef(new Set<string>());
  const t1 = useRef<Input>(blank());
  const t2 = useRef<Input>(blank());
  const pausedRef = useRef(false);
  const view = useRef({ cw: 0, ch: 0, dpr: 1 });

  useEffect(() => {
    setMutedState(isMuted());
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    setTouch(!!coarse);
  }, []);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const start = useCallback((p: [number, number], m: Mode) => {
    unlock();
    game.current = new Game(STICKS[p[0]], STICKS[p[1]]);
    bot.current = m.cpu === null ? null : new Bot(m.cpu);
    t1.current = blank();
    t2.current = blank();
    keys.current.clear();
    setWinner(-1);
    setPaused(false);
    setScreen("play");
  }, []);

  // keyboard
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (screen !== "play") return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "Escape" || e.code === "KeyP") {
        setPaused((v) => !v);
        return;
      }
      unlock();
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
  }, [screen]);

  // size
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      view.current = { cw: r.width, ch: r.height, dpr };
      const cv = canvas.current;
      if (cv) {
        cv.width = Math.round(r.width * dpr);
        cv.height = Math.round(r.height * dpr);
      }
      setTall(r.height > r.width * 1.05);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudT = 0;
    let overT = -1;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const g = game.current;
      const cv = canvas.current;
      if (!g || !cv) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (screen === "play" && !pausedRef.current) {
        acc += dt;
        const twoP = !bot.current;
        while (acc >= STEP) {
          acc -= STEP;
          const i1 = merge(keyInput(keys.current, 0, twoP), t1.current);
          const i2 = bot.current ? bot.current.think(g, g.f[1], g.f[0], STEP) : merge(keyInput(keys.current, 1, true), t2.current);
          g.step(STEP, [i1, i2]);
        }
        for (const e of g.events) play(e);
        g.events.length = 0;
        if (g.state === "over") {
          if (overT < 0) overT = now;
          if (now - overT > 1800) {
            setWinner(g.winner);
            setScreen("over");
            overT = -1;
          }
        }
      } else last = now;
      hudT -= dt;
      if (hudT <= 0) {
        hudT = 0.08;
        setHud({
          names: [g.f[0].stick.name, g.f[1].stick.name],
          colors: [g.f[0].stick.color, g.f[1].stick.color],
          bal: [g.f[0].bal, g.f[1].bal],
          score: [g.f[0].score, g.f[1].score],
          time: Math.ceil(g.matchT),
          sudden: g.sudden,
          weapons: [g.f[0].weapon ? WEAPONS[g.f[0].weapon].name : null, g.f[1].weapon ? WEAPONS[g.f[1].weapon].name : null],
        });
      }
      const { cw, ch, dpr } = view.current;
      const c = cv.getContext("2d")!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      // the raft fills the screen: the far left/right sea and the top of the sky may be cropped
      const scale = Math.min(cw / 980, ch / 630);
      const ox = (cw - W * scale) / 2;
      const spare = ch - H * scale;
      const oy = spare >= 0 ? spare / 2 : spare;
      render(c, g, cw, ch, scale, ox, oy);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [screen]);

  // a calm scene behind the menus
  useEffect(() => {
    if (!game.current) game.current = new Game(STICKS[0], STICKS[1]);
  }, []);

  const twoP = mode.cpu === null;
  const pick = (i: number) => {
    if (twoP && picking === 0) {
      setPicks([i, picks[1] === i ? (i + 1) % STICKS.length : picks[1]]);
      setPicking(1);
      return;
    }
    if (twoP) {
      const p: [number, number] = [picks[0], i];
      setPicks(p);
      start(p, mode);
      return;
    }
    let cpu = Math.floor(Math.random() * STICKS.length);
    if (cpu === i) cpu = (cpu + 1) % STICKS.length;
    const p: [number, number] = [i, cpu];
    setPicks(p);
    start(p, mode);
  };

  const sound = () => {
    unlock();
    setMuted(!muted);
    setMutedState(!muted);
  };

  return (
    <div className={s.root} ref={wrap}>
      <canvas ref={canvas} className={s.canvas} />
      <span className={s.badge}>Playtest</span>

      {screen === "play" && hud && (
        <div className={s.hud}>
          {[0, 1].map((i) => (
            <div key={i} className={i === 0 ? s.side : `${s.side} ${s.sideR}`}>
              <div className={s.nameRow}>
                <span className={s.name}>{hud.names[i]}</span>
                <span className={s.pips} aria-label={`${hud.score[i]} dunks`}>
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={s.pip} style={{ background: k < hud.score[i] ? hud.colors[i] : "#fff" }} />
                  ))}
                </span>
              </div>
              <div className={s.bar} title="Balance: the lower it is, the further you fly">
                <div className={s.fill} style={{ width: `${hud.bal[i]}%`, background: hud.colors[i], [i === 0 ? "left" : "right"]: 0 }} />
              </div>
              {hud.weapons[i] && <span className={s.weapon}>{hud.weapons[i]}</span>}
            </div>
          ))}
          <div className={s.mid}>
            <div className={s.score}>
              <span style={{ color: "#3f7a00" }}>{hud.score[0]}</span>
              <span>–</span>
              <span style={{ color: "#c2410c" }}>{hud.score[1]}</span>
            </div>
            <span className={s.timer}>{hud.sudden ? "SUDDEN DUNK" : `FIRST TO 3 · ${Math.floor(hud.time / 60)}:${String(hud.time % 60).padStart(2, "0")}`}</span>
            <div className={s.tools}>
              <button type="button" className={s.icon} aria-label={paused ? "Resume" : "Pause"} onClick={() => setPaused((v) => !v)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                  {paused ? <path d="M8 5 L19 12 L8 19 Z" fill="currentColor" /> : <path d="M8 5v14M16 5v14" />}
                </svg>
              </button>
              <button type="button" className={s.icon} aria-label={muted ? "Sound on" : "Sound off"} onClick={sound}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                  {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {screen === "play" && touch && (twoP ? (
        <>
          <Pad side="left" input={t1} />
          <Pad side="right" input={t2} />
        </>
      ) : (
        <Pad side="full" input={t1} />
      ))}

      {screen === "play" && paused && (
        <div className={s.overlay}>
          <div className={s.card}>
            <h2 className={s.h2}>Paused</h2>
            <div className={s.row}>
              <button type="button" className={s.go} onClick={() => setPaused(false)}>Resume</button>
              <button type="button" className={s.ghost} onClick={() => setScreen("menu")}>Quit</button>
            </div>
          </div>
        </div>
      )}

      {screen === "menu" && (
        <div className={s.overlay}>
          <div className={s.card}>
            <span className={s.kicker}>Stickman Ragdoll</span>
            <h1 className={s.h1}>Raft Brawl</h1>
            <p className={s.lead}>Two floppy stickmen, one wobbly raft. Knock the other one into the sea. First to 3 dunks wins.</p>
            <div className={s.modes}>
              {LEVELS.map((l, i) => (
                <button key={l} type="button" className={mode.cpu === i ? s.modeOn : s.mode} onClick={() => setMode({ cpu: i as 0 | 1 | 2 })}>
                  vs CPU · {l}
                </button>
              ))}
              <button type="button" className={twoP ? s.modeOn : s.mode} onClick={() => setMode({ cpu: null })}>
                2 players · same device
              </button>
            </div>
            <button type="button" className={s.go} onClick={() => { unlock(); setPicking(0); setScreen("pick"); }}>
              Pick your stick
            </button>
            <p className={s.keys}>
              {twoP
                ? "Keyboard: P1 A/D move · W jump · F hit · G grab · S dance. P2 ←/→ · ↑ jump · K hit · L grab · ↓ dance."
                : "Keyboard: A/D or ←/→ move · W, ↑ or Space jump · J hit (kick in the air) · K grab & throw · S dance (gets balance back)."}
            </p>
          </div>
        </div>
      )}

      {screen === "pick" && (
        <div className={s.overlay}>
          <div className={`${s.card} ${s.pickCard}`}>
            <div className={s.pickTop}>
              <button type="button" className={s.ghost} onClick={() => (twoP && picking === 1 ? setPicking(0) : setScreen("menu"))}>Back</button>
              <h2 className={s.h2}>{twoP ? `Player ${picking + 1}: pick your stick` : "Pick your stick"}</h2>
              <span className={s.chip}>{twoP ? "2 players" : `vs CPU · ${LEVELS[mode.cpu ?? 1]}`}</span>
            </div>
            <div className={s.grid}>
              {STICKS.map((st, i) => (
                <button key={st.name} type="button" className={s.pick} style={{ borderColor: twoP && picking === 1 && picks[0] === i ? STICKS[i].color : undefined }} onClick={() => pick(i)}>
                  <Preview i={i} />
                  <span className={s.pickName}>{st.name}</span>
                  <span className={s.pickLine}>{st.line}</span>
                  {twoP && picking === 1 && picks[0] === i && <span className={s.p1}>P1</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {screen === "over" && game.current && (
        <div className={s.overlay}>
          <div className={s.card}>
            <Preview i={picks[winner === 1 ? 1 : 0]} big />
            <h2 className={s.h1}>{game.current.f[winner === 1 ? 1 : 0].stick.name} wins!</h2>
            <p className={s.lead}>
              {game.current.f[0].score} – {game.current.f[1].score}
              {bot.current ? (winner === 0 ? " · The sea claims another CPU." : " · Shake it off. Rematch?") : ""}
            </p>
            <div className={s.row}>
              <button type="button" className={s.go} onClick={() => start(picks, mode)}>Rematch</button>
              <button type="button" className={s.ghost} onClick={() => { setPicking(0); setScreen("pick"); }}>Change sticks</button>
              <button type="button" className={s.ghost} onClick={() => setScreen("menu")}>Menu</button>
            </div>
          </div>
        </div>
      )}

      {tall && screen === "play" && (
        <div className={s.rotate}>Turn your phone sideways for a bigger raft</div>
      )}
    </div>
  );
}
