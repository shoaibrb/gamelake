"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { isMuted, setMuted, unlock } from "../shared/sfx";
import { play } from "./audio";
import { Cam, drawPortrait, newCam, render, StageId, STAGES } from "./draw";
import { Bot, CHARS, Game, Input, NO_INPUT, STAGE_WEAPONS, STEP } from "./engine";
import s from "./stickragdoll.module.css";

type Screen = "menu" | "pick" | "vs" | "play" | "over";
type Hud = { names: [string, string]; colors: [string, string]; hp: [number, number]; chi: [number, number]; wins: [number, number]; time: number; specials: [string, string]; cost: [number, number] };
const LEVELS = ["Easy", "Medium", "Hard"] as const;

const blank = (): Input => ({ ...NO_INPUT });

/** Keyboard: one player can use either hand; two players split the keyboard. */
function keyInput(keys: Set<string>, who: 0 | 1, twoP: boolean): Input {
  const k = (...c: string[]) => c.some((x) => keys.has(x));
  if (!twoP) {
    return {
      left: k("KeyA", "ArrowLeft"), right: k("KeyD", "ArrowRight"), up: k("KeyW", "ArrowUp", "Space"), down: k("KeyS", "ArrowDown"),
      punch: k("KeyJ"), kick: k("KeyK"), launch: k("KeyU"), throw: k("KeyO"), block: k("KeyL"), special: k("KeyI"), run: k("ShiftLeft", "ShiftRight"), taunt: k("KeyE"),
    };
  }
  if (who === 0) return { left: k("KeyA"), right: k("KeyD"), up: k("KeyW", "Space"), down: k("KeyS"), punch: k("KeyF"), kick: k("KeyG"), launch: k("KeyR"), throw: k("KeyT"), block: k("KeyH"), special: k("KeyY"), run: k("ShiftLeft"), taunt: k("KeyE") };
  return { left: k("ArrowLeft"), right: k("ArrowRight"), up: k("ArrowUp"), down: k("ArrowDown"), punch: k("Numpad1", "KeyB"), kick: k("Numpad2", "KeyN"), launch: k("Numpad4", "KeyM"), throw: k("Numpad5", "Comma"), block: k("Numpad3", "Period"), special: k("Numpad6", "Slash"), run: k("ShiftRight", "Numpad0"), taunt: k("Numpad7", "KeyL") };
}
function merge(a: Input, b: Input): Input {
  const o = { ...a };
  for (const key of Object.keys(b) as (keyof Input)[]) o[key] = a[key] || b[key];
  return o;
}

function Portrait({ i, size, flip, anim }: { i: number; size: "s" | "l"; flip?: boolean; anim?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = size === "l" ? 260 : 120, h = size === "l" ? 300 : 140;
    cv.width = w * dpr;
    cv.height = h * dpr;
    const c = cv.getContext("2d")!;
    c.scale(dpr, dpr);
    let raf = 0;
    const t0 = performance.now();
    const draw = () => {
      drawPortrait(c, CHARS[i], w, h, (performance.now() - t0) / 1000, flip);
      if (anim) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [i, size, flip, anim]);
  return <canvas ref={ref} className={size === "l" ? s.portraitL : s.portrait} aria-hidden="true" />;
}

/** Touch controls: a stick plus buttons. `side` = one player, or half a screen each for two. */
function Pad({ side, input, chiReady, deck }: { side: "full" | "left" | "right"; input: MutableRefObject<Input>; chiReady: boolean; deck?: boolean }) {
  const stick = useRef<{ id: number; x: number; y: number } | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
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
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        set(k, true);
      }}
      onPointerUp={() => set(k, false)}
      onPointerCancel={() => set(k, false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
    </button>
  );
  const move = (dx: number, dy: number) => {
    const l = Math.hypot(dx, dy);
    const m = l > 42 ? 42 / l : 1;
    setKnob({ x: dx * m, y: dy * m });
    // pushed all the way to the side = run
    input.current = { ...input.current, left: dx < -16, right: dx > 16, up: dy < -30, down: dy > 26, run: Math.abs(dx) > 40 && Math.abs(dy) < 30 };
  };
  const end = () => {
    stick.current = null;
    move(0, 0);
  };
  const joy = (
    <div
      className={s.joy}
      role="img"
      aria-label="Move, jump and crouch"
      onPointerDown={(e) => {
        e.preventDefault();
        unlock();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        stick.current = { id: e.pointerId, x: r.left + r.width / 2, y: r.top + r.height / 2 };
        move(e.clientX - stick.current.x, e.clientY - stick.current.y);
      }}
      onPointerMove={(e) => {
        if (stick.current?.id === e.pointerId) move(e.clientX - stick.current.x, e.clientY - stick.current.y);
      }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className={s.knob} style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  );
  if (side === "full" && deck) {
    // phones: everything lives on the ground strip under the fight; the stick also jumps (up), crouches (down) and blocks (back)
    return (
      <div className={s.deck}>
        <div className={s.deckLeft}>
          {joy}
          <span className={s.deckHint}>up jump · back block</span>
        </div>
        <div className={s.deckRight}>
          {btn("throw", "Grab", s.dBtn, "Grab, or pick up a weapon")}
          {btn("special", "Special", chiReady ? s.dSpecialOn : s.dSpecial, "Special move")}
          {btn("taunt", "Taunt", s.dSmall, "Taunt")}
          {btn("launch", "Launch", `${s.dBtn} ${s.dLaunch}`, "Launcher")}
          {btn("punch", "Punch", `${s.dBtn} ${s.dPunch}`, "Punch")}
          {btn("kick", "Kick", `${s.dBtn} ${s.dKick}`, "Kick")}
        </div>
      </div>
    );
  }
  if (side === "full") {
    return (
      <>
        <div className={s.padLeft}>{joy}</div>
        <div className={s.padRight}>
          {btn("special", "SPECIAL", chiReady ? s.specialOn : s.special, "Special move")}
          <div className={s.cluster}>
            {btn("launch", "Launch", s.launch, "Launcher")}
            {btn("punch", "Punch", s.punch, "Punch")}
            {btn("kick", "Kick", s.kick, "Kick")}
            {btn("throw", "Grab", s.block, "Grab and throw")}
            {btn("block", "Block", s.block, "Block")}
            {btn("up", "Jump", s.jump, "Jump")}
          </div>
          {btn("taunt", "Taunt", s.taunt, "Taunt")}
        </div>
      </>
    );
  }
  return (
    <div className={side === "left" ? s.halfLeft : s.halfRight}>
      {joy}
      <div className={s.halfBtns}>
        {btn("punch", "Pun", s.mini, "Punch")}
        {btn("kick", "Kick", s.mini, "Kick")}
        {btn("launch", "Lau", s.mini, "Launcher")}
        {btn("block", "Blk", s.mini, "Block")}
        {btn("up", "Jump", s.mini, "Jump")}
        {btn("special", "Spc", chiReady ? s.miniOn : s.mini, "Special move")}
        {btn("taunt", "Tnt", s.mini, "Taunt")}
      </div>
    </div>
  );
}

type Keys = { punch: string; kick: string; launch: string; throw: string; block: string; special: string; jump: string; move: string; taunt: string };
const KEYS_1P: Keys = { move: "A / D", jump: "W or Space", punch: "J", kick: "K", launch: "U", throw: "O", block: "S", special: "I", taunt: "E" };
const KEYS_TOUCH: Keys = { move: "Stick", jump: "Jump", punch: "Punch", kick: "Kick", launch: "Launch", throw: "Grab", block: "stick down", special: "Special", taunt: "Taunt" };

function Moves({ k }: { k: Keys }) {
  return (
    <ul className={s.moves}>
      <li><b>{k.punch}</b> mash it: jab, jab, straight, uppercut (launches them)</li>
      <li><b>{k.kick}</b> spinning kick: finishes any string, bounces them off the wall</li>
      <li><b>{k.launch}</b> launcher kick, then keep hitting <b>{k.punch}</b> / <b>{k.kick}</b>: you jump after them and juggle</li>
      <li>In the air: <b>{k.punch}</b>, <b>{k.kick}</b>, and <b>{k.launch}</b> spikes them into the floor</li>
      <li><b>{k.throw}</b> grab: headlock, <b>{k.punch}</b> knees (up to 3), then you throw them toward the way you hold (forward or back). Grabs beat blocking</li>
      <li>Caught in a headlock? Press <b>{k.throw}</b> within 0.6 s to <b>break free</b></li>
      <li>Knocked down? Hold back or forward to <b>roll</b> away. Crouch + <b>{k.kick}</b> sweeps a fighter on the ground (once)</li>
      <li><b>Hold back</b> (away from them) to block · tap back just as a hit lands to <b>parry</b></li>
      <li><b>Crouch</b> ({k.block}) ducks high hits · crouch + back blocks low · crouch + <b>{k.punch}</b> uppercut · crouch + <b>{k.kick}</b> sweep</li>
      <li><b>Double-tap</b> forward or back (or hold Shift) to <b>run</b> · run into a wall to wall-run and backflip over them</li>
      <li><b>{k.special}</b> when chi is full enough: your fighter&apos;s special (Samon&apos;s snack needs 2 bars, and hitting him while he eats gets you belly-bopped)</li>
      <li><b>{k.taunt}</b> taunt: every fighter has their own. Finish it for a little chi, but you can be hit while you show off</li>
      <li><b>Weapons</b> drop onto the stage: stand on one and press <b>{k.throw}</b> to pick it up, <b>{k.punch}</b> / <b>{k.kick}</b> to swing, <b>{k.throw}</b> again to throw it. Watch out for banana peels</li>
      <li>Shrunk by Trickster&apos;s hat? You&apos;re too scared to fight back for 5 s: run!</li>
    </ul>
  );
}

export default function StickRagdoll() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [level, setLevel] = useState<0 | 1 | 2 | null>(1);
  const [stage, setStage] = useState<StageId>("dusk");
  const [picks, setPicks] = useState<[number, number]>([0, 4]);
  const [picking, setPicking] = useState<0 | 1>(0);
  const [hover, setHover] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showMoves, setShowMoves] = useState(false);
  const [weapons, setWeapons] = useState(true);
  useEffect(() => {
    try {
      if (localStorage.getItem("gl-stick-weapons") === "0") setWeapons(false);
    } catch {}
  }, []);
  const weaponsRef = useRef(true);
  useEffect(() => {
    weaponsRef.current = weapons;
    try {
      localStorage.setItem("gl-stick-weapons", weapons ? "1" : "0");
    } catch {}
  }, [weapons]);
  const [hud, setHud] = useState<Hud | null>(null);
  const [winner, setWinner] = useState(-1);
  const [touch, setTouch] = useState(false);
  const [muted, setMutedState] = useState(true);
  const [tall, setTall] = useState(false);
  const [phone, setPhone] = useState(false);

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const bot = useRef<Bot | null>(null);
  const demo = useRef<[Bot, Bot] | null>(null);
  const cam = useRef<Cam>(newCam());
  const keys = useRef(new Set<string>());
  const t1 = useRef<Input>(blank());
  const t2 = useRef<Input>(blank());
  const pausedRef = useRef(false);
  const stageRef = useRef<StageId>("dusk");
  const view = useRef({ cw: 0, ch: 0, dpr: 1 });
  /** Phones in a one-player fight: controls on a strip under the fight instead of over it. */
  const deckRef = useRef(false);
  const twoP = level === null;

  useEffect(() => {
    setMutedState(isMuted());
    const t = !!window.matchMedia?.("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    setTouch(t);
    // two players on one phone is too cramped: that mode is for keyboards and tablets
    if (t && Math.min(window.innerWidth, window.innerHeight) < 600) setPhone(true);
  }, []);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    deckRef.current = phone && !twoP && screen === "play";
  }, [phone, twoP, screen]);
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  // two CPUs fight behind the menus
  const startDemo = useCallback(() => {
    const a = Math.floor(Math.random() * CHARS.length);
    const b = (a + 1 + Math.floor(Math.random() * (CHARS.length - 1))) % CHARS.length;
    game.current = new Game(CHARS[a], CHARS[b], 99);
    game.current.pool = [...STAGE_WEAPONS, ...(STAGES[stageRef.current].extra ?? [])];
    demo.current = [new Bot(2), new Bot(2)];
    cam.current = newCam();
  }, []);
  useEffect(() => {
    startDemo();
  }, [startDemo]);

  const start = useCallback((p: [number, number], lv: 0 | 1 | 2 | null) => {
    unlock();
    game.current = new Game(CHARS[p[0]], CHARS[p[1]], 60, new URLSearchParams(window.location.search).has("fullchi"));
    game.current.weaponsOn = weaponsRef.current;
    game.current.pool = [...STAGE_WEAPONS, ...(STAGES[stageRef.current].extra ?? [])];
    bot.current = lv === null ? null : new Bot(lv);
    demo.current = null;
    cam.current = newCam();
    t1.current = blank();
    t2.current = blank();
    keys.current.clear();
    setWinner(-1);
    setPaused(false);
    setScreen("play");
  }, []);

  const toVs = (p: [number, number]) => {
    setPicks(p);
    setScreen("vs");
    window.setTimeout(() => start(p, level), 1700);
  };

  // keyboard
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (screen !== "play") return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "Escape") {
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

  // game loop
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
      const playing = screen === "play" && !pausedRef.current;
      if (playing || demo.current) {
        acc += dt;
        while (acc >= STEP) {
          acc -= STEP;
          if (demo.current) {
            g.step(STEP, [demo.current[0].think(g, g.f[0], g.f[1], STEP), demo.current[1].think(g, g.f[1], g.f[0], STEP)]);
          } else {
            const two = !bot.current;
            const i1 = merge(keyInput(keys.current, 0, two), t1.current);
            const i2 = bot.current ? bot.current.think(g, g.f[1], g.f[0], STEP) : merge(keyInput(keys.current, 1, true), t2.current);
            g.step(STEP, [i1, i2]);
          }
        }
        if (demo.current) {
          g.events.length = 0;
          if (g.phase === "over" && g.phaseT > 2) startDemo();
        } else {
          for (const e of g.events) play(e);
          g.events.length = 0;
          if (g.phase === "over") {
            if (overT < 0) overT = now;
            if (now - overT > 2600) {
              setWinner(g.winner);
              setScreen("over");
              overT = -1;
            }
          }
        }
      } else last = now;
      hudT -= dt;
      if (hudT <= 0 && !demo.current) {
        hudT = 0.06;
        setHud({
          names: [g.f[0].ch.name, g.f[1].ch.name],
          colors: [g.f[0].ch.color, g.f[1].ch.color],
          hp: [g.f[0].hp, g.f[1].hp],
          chi: [g.f[0].chi, g.f[1].chi],
          wins: [g.f[0].wins, g.f[1].wins],
          time: Math.ceil(g.timer),
          specials: [g.f[0].ch.specialName, g.f[1].ch.specialName],
          cost: [g.f[0].cost, g.f[1].cost],
        });
      }
      const { cw, ch, dpr } = view.current;
      const c = cv.getContext("2d")!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const deck = deckRef.current, port = ch > cw;
      cam.current.minVW = deck ? (port ? 480 : 740) : 960;
      cam.current.pad = deck ? (port ? 380 : 560) : 760;
      cam.current.minH = deck ? 440 : 600;
      render(c, g, stageRef.current, cam.current, cw, ch, dt, deck ? ch * (port ? 0.58 : 0.64) : ch);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [screen, startDemo]);

  const goMenu = () => {
    setScreen("menu");
    startDemo();
  };

  const pick = (i: number) => {
    if (twoP && picking === 0) {
      setPicks([i, picks[1] === i ? (i + 1) % CHARS.length : picks[1]]);
      setPicking(1);
      return;
    }
    if (twoP) {
      toVs([picks[0], i]);
      return;
    }
    let cpu = Math.floor(Math.random() * CHARS.length);
    if (cpu === i) cpu = (cpu + 1) % CHARS.length;
    toVs([i, cpu]);
  };

  const sound = () => {
    unlock();
    setMuted(!muted);
    setMutedState(!muted);
  };

  const shown = CHARS[hover];

  return (
    <div className={s.root} ref={wrap}>
      <canvas ref={canvas} className={s.canvas} />
      <span className={s.badge}>Playtest</span>

      {screen === "play" && hud && (
        <div className={s.hud}>
          {[0, 1].map((i) => (
            <div key={i} className={i === 0 ? s.side : `${s.side} ${s.sideR}`}>
              <div className={s.nameRow}>
                <span className={s.name} style={{ color: hud.colors[i] }}>{hud.names[i]}</span>
                <span className={s.wins} aria-label={`${hud.wins[i]} rounds won`}>
                  {[0, 1].map((k) => (
                    <span key={k} className={s.win} style={{ background: k < hud.wins[i] ? hud.colors[i] : "transparent", borderColor: hud.colors[i] }} />
                  ))}
                </span>
              </div>
              <div className={s.bar}>
                <div className={s.lag} style={{ width: `${hud.hp[i]}%`, [i === 0 ? "left" : "right"]: 0 }} />
                <div className={s.fill} style={{ width: `${hud.hp[i]}%`, [i === 0 ? "left" : "right"]: 0, background: hud.hp[i] < 25 ? "#ff3b3b" : hud.colors[i] }} />
              </div>
              <div className={s.chiRow}>
                <span className={s.chiLabel}>CHI</span>
                {[0, 1, 2].map((k) => (
                  <span key={k} className={hud.chi[i] >= (k + 1) * 100 ? `${s.chi} ${s.chiFull}` : s.chi}>
                    <span style={{ width: `${Math.max(0, Math.min(1, hud.chi[i] / 100 - k)) * 100}%`, [i === 0 ? "left" : "right"]: 0 }} />
                  </span>
                ))}
                {hud.chi[i] >= hud.cost[i] && <span className={s.ready}>{hud.specials[i]}</span>}
              </div>
            </div>
          ))}
          <div className={s.mid}>
            <div className={s.timer}>{hud.time}</div>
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

      {screen === "play" && !touch && !twoP && (
        <div className={s.strip} aria-hidden="true">
          {[["A D", "Move · hold back to block"], ["A A / D D", "Run"], ["W", "Jump"], ["S", "Crouch"], ["J", "Punch"], ["K", "Kick"], ["U", "Launch"], ["O", "Grab"], ["I", "Special"], ["E", "Taunt"], ["Esc", "Pause"]].map(([key, what]) => (
            <span key={what}><kbd>{key}</kbd> {what}</span>
          ))}
        </div>
      )}

      {screen === "play" && touch && hud && (twoP ? (
        <>
          <Pad side="left" input={t1} chiReady={hud.chi[0] >= hud.cost[0]} />
          <Pad side="right" input={t2} chiReady={hud.chi[1] >= hud.cost[1]} />
        </>
      ) : (
        <Pad side="full" input={t1} chiReady={hud.chi[0] >= hud.cost[0]} deck={phone} />
      ))}

      {screen === "play" && paused && (
        <div className={s.overlay}>
          <div className={s.card}>
            <h2 className={s.h2}>Paused</h2>
            <Moves k={touch ? KEYS_TOUCH : KEYS_1P} />
            <div className={s.row}>
              <button type="button" className={s.go} onClick={() => setPaused(false)}>Resume</button>
              <button type="button" className={s.ghost} onClick={goMenu}>Quit</button>
            </div>
          </div>
        </div>
      )}

      {screen === "menu" && (
        <div className={s.overlay}>
          <div className={s.card}>
            <span className={s.kicker}>Stickman Ragdoll</span>
            <h1 className={s.title}>Ink &amp; Fury</h1>
            <p className={s.lead}>1v1 shadow kung fu. Chain combos, launch them, juggle them, slam them. Best of three rounds.</p>
            <div className={s.modes}>
              {LEVELS.map((l, i) => (
                <button key={l} type="button" className={level === i ? s.modeOn : s.mode} onClick={() => setLevel(i as 0 | 1 | 2)}>vs CPU · {l}</button>
              ))}
              {!phone && <button type="button" className={twoP ? s.modeOn : s.mode} onClick={() => setLevel(null)}>{touch ? "2 players · same tablet" : "2 players · one keyboard"}</button>}
            </div>
            <div className={s.stages}>
              {(Object.keys(STAGES) as StageId[]).map((id) => (
                <button key={id} type="button" className={stage === id ? s.stageOn : s.stage} onClick={() => setStage(id)}>{STAGES[id].name}</button>
              ))}
            </div>
            <button type="button" className={weapons ? s.stageOn : s.stage} aria-pressed={weapons} onClick={() => setWeapons((v) => !v)}>Weapons: {weapons ? "On" : "Off"}</button>
            <button type="button" className={s.go} onClick={() => { unlock(); setPicking(0); setScreen("pick"); }}>Choose fighter</button>
            <button type="button" className={s.link} onClick={() => setShowMoves((v) => !v)}>{showMoves ? "Hide moves" : "Moves and controls"}</button>
            {showMoves && (
              <>
                <Moves k={touch ? KEYS_TOUCH : KEYS_1P} />
                <p className={s.keys}>
                  {twoP
                    ? "P1: A/D move (hold back to block) · W jump · S crouch · F punch · G kick · R launch · T grab · Y special · E taunt. P2: arrows · B punch · N kick · M launch · , grab · / special · L taunt (or numpad)."
                    : "Esc pauses."}
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {screen === "pick" && (
        <div className={`${s.overlay} ${s.dark}`}>
          <div className={s.pickWrap}>
            <div className={s.pickTop}>
              <button type="button" className={s.ghostDark} onClick={() => (twoP && picking === 1 ? setPicking(0) : goMenu())}>Back</button>
              <h2 className={s.pickTitle}>{twoP ? `Player ${picking + 1}: choose your fighter` : "Choose your fighter"}</h2>
              <span className={s.chip}>{twoP ? "2 players" : `vs CPU · ${LEVELS[level ?? 1]}`}</span>
            </div>
            <div className={s.pickBody}>
              <div className={s.feature}>
                <Portrait i={hover} size="l" anim />
                <span className={s.fName} style={{ color: shown.color }}>{shown.name}</span>
                <span className={s.fTrait} style={{ color: shown.color }}>{shown.trait}</span>
                <span className={s.fTag}>{shown.tag}</span>
                <span className={s.fQuote}>&ldquo;{shown.lines.intro[0]}&rdquo;</span>
                <span className={s.fSpecial}>Special: {shown.specialName}</span>
              </div>
              <div className={s.grid}>
                {CHARS.map((c, i) => {
                  const p1 = twoP && picking === 1 && picks[0] === i;
                  return (
                    <button key={c.name} type="button" aria-label={c.name} className={hover === i ? `${s.pick} ${s.pickOn}` : s.pick} style={{ borderColor: hover === i || p1 ? c.color : undefined }}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)} onFocus={() => !touch && setHover(i)} onClick={() => (hover === i || !touch ? pick(i) : setHover(i))}>
                      <Portrait i={i} size="s" />
                      <span className={s.pickName}>{c.name}</span>
                      {p1 && <span className={s.p1}>P1</span>}
                    </button>
                  );
                })}
              </div>
            </div>
            {touch && <button type="button" className={s.go} onClick={() => pick(hover)}>Fight as {shown.name}</button>}
          </div>
        </div>
      )}

      {screen === "vs" && (
        <div className={`${s.overlay} ${s.dark}`}>
          <div className={s.vs}>
            <div className={s.vsSide}>
              <Portrait i={picks[0]} size="l" anim />
              <span className={s.fName} style={{ color: CHARS[picks[0]].color }}>{CHARS[picks[0]].name}</span>
              <span className={s.fQuote}>&ldquo;{CHARS[picks[0]].lines.intro[1]}&rdquo;</span>
            </div>
            <span className={s.vsText}>VS</span>
            <div className={s.vsSide}>
              <Portrait i={picks[1]} size="l" flip anim />
              <span className={s.fName} style={{ color: CHARS[picks[1]].color }}>{CHARS[picks[1]].name}</span>
              <span className={s.fQuote}>&ldquo;{CHARS[picks[1]].lines.intro[2]}&rdquo;</span>
            </div>
          </div>
        </div>
      )}

      {screen === "over" && game.current && (
        <div className={s.overlay}>
          <div className={s.card}>
            <Portrait i={picks[winner === 1 ? 1 : 0]} size="l" anim />
            <h2 className={s.title}>{CHARS[picks[winner === 1 ? 1 : 0]].name} wins</h2>
            <p className={s.fQuote}>&ldquo;{game.current.winLine[winner === 1 ? 1 : 0] || CHARS[picks[winner === 1 ? 1 : 0]].lines.win[0]}&rdquo;</p>
            <p className={s.lead}>
              Rounds {game.current.f[0].wins} – {game.current.f[1].wins}
              {bot.current ? (winner === 0 ? " · The CPU has been folded." : " · Shake it off. Run it back?") : ""}
            </p>
            <div className={s.row}>
              <button type="button" className={s.go} onClick={() => start(picks, level)}>Rematch</button>
              <button type="button" className={s.ghost} onClick={() => { setPicking(0); setScreen("pick"); startDemo(); }}>Change fighter</button>
              <button type="button" className={s.ghost} onClick={goMenu}>Menu</button>
            </div>
          </div>
        </div>
      )}

      {tall && screen === "play" && !phone && <div className={s.rotate}>Turn your phone sideways for the full fight</div>}
    </div>
  );
}
