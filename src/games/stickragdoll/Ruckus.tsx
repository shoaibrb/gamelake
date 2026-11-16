"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, isMusicOn, isMuted, setMusic, setMusicIntensity, setMusicTrack, setMuted, unlock } from "../shared/sfx";
import { useAudioSync } from "../shared/useAudioSync";
import { finishVs, readTally } from "../shared/vs";
import { useTableSize } from "../cards/useTableSize";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { play } from "./audio";
import { STAGE_MUSIC } from "./music";
import { Cam, drawPortrait, newCam, render, setRenderDict, StageId, STAGES, tr } from "./draw";
import { Bot, CHARS, Game, Input, mirrorChar, NO_INPUT, STAGE_WEAPONS, STEP } from "./engine";
import { isLiveStage, PICK_MS, RuckusLiveClient, type LiveSnap } from "./live";
import { loadDict } from "./dict";
import { ruckusStrings, type RuckusStrings } from "./strings";
import s from "./ruckus.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Status = "pick" | "vs" | "fight" | "over";
type Hud = { names: [string, string]; colors: [string, string]; hp: [number, number]; chi: [number, number]; wins: [number, number]; time: number; specials: [string, string]; cost: [number, number] };
const LEVEL: Record<Exclude<Mode, "online">, 0 | 1 | 2> = { easy: 0, medium: 1, hard: 2 };
const STAGE_ORDER: StageId[] = ["street", "garden", "dusk", "moon"];
const pickOne = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function keyInput(keys: Set<string>): Input {
  const k = (...c: string[]) => c.some((x) => keys.has(x));
  return {
    left: k("KeyA", "ArrowLeft"), right: k("KeyD", "ArrowRight"), up: k("KeyW", "ArrowUp", "Space"), down: k("KeyS", "ArrowDown"),
    punch: k("KeyJ"), kick: k("KeyK"), launch: k("KeyU"), throw: k("KeyO"), block: k("KeyL"), special: k("KeyI"), run: k("ShiftLeft", "ShiftRight"), taunt: k("KeyE"),
  };
}
function merge(a: Input, b: Input): Input {
  const o = { ...a };
  for (const key of Object.keys(b) as (keyof Input)[]) o[key] = a[key] || b[key];
  return o;
}

function Portrait({ i, big, anim, flip, alt }: { i: number; big?: boolean; anim?: boolean; flip?: boolean; alt?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = big ? 220 : 96, h = big ? 250 : 110;
    cv.width = w * dpr;
    cv.height = h * dpr;
    const c = cv.getContext("2d")!;
    c.scale(dpr, dpr);
    let raf = 0;
    const t0 = performance.now();
    const draw = () => {
      drawPortrait(c, alt ? mirrorChar(CHARS[i]) : CHARS[i], w, h, (performance.now() - t0) / 1000, flip);
      if (anim) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [i, big, anim, flip, alt]);
  return <canvas ref={ref} className={big ? s.portraitL : s.portrait} aria-hidden="true" />;
}

/** Touch controls. On phones they sit on the ground strip under the fight (`deck`); bigger screens get the overlay. */
/** Height of the phone control deck under the fight: a share of the field, capped so tall screens give the fight the rest. */
function deckPx(w: number, h: number) {
  return h > w ? Math.min(h * 0.42, 290) : Math.min(h * 0.36, 190);
}

function Pad({ input, chiReady, deck, t }: { input: MutableRefObject<Input>; chiReady: boolean; deck: boolean; t: (typeof ruckusStrings)["en"]["deck"] }) {
  const stick = useRef<{ id: number; x: number; y: number } | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const set = (k: keyof Input, v: boolean) => {
    input.current = { ...input.current, [k]: v };
  };
  const btn = (k: keyof Input, label: string, cls: string) => (
    <button
      type="button"
      className={cls}
      data-pad=""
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
  return (
    <div className={deck ? s.deck : s.pads}>
      <div className={s.deckLeft}>
        <div
          className={s.joy}
          data-pad=""
          role="img"
          aria-label={t.hint}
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
        {deck && <span className={s.deckHint}>{t.hint}</span>}
      </div>
      <div className={s.deckRight}>
        {btn("throw", t.grab, s.dBtn)}
        {btn("special", t.special, chiReady ? s.dSpecialOn : s.dSpecial)}
        {btn("taunt", t.taunt, s.dSmall)}
        {btn("launch", t.launch, `${s.dBtn} ${s.dLaunch}`)}
        {btn("punch", t.punch, `${s.dBtn} ${s.dPunch}`)}
        {btn("kick", t.kick, `${s.dBtn} ${s.dKick}`)}
      </div>
    </div>
  );
}

export function Ruckus({ locale }: { locale: Locale }) {
  const t = ruckusStrings[locale];
  const c = chrome(locale);
  const v = vsStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("medium");
  const [status, setStatusState] = useState<Status>("pick");
  const [me, setMe] = useState(0);
  const [hover, setHover] = useState(0);
  const [stage, setStageState] = useState<StageId>("street");
  const [weapons, setWeapons] = useState(true);
  const [hud, setHud] = useState<Hud | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [touch, setTouch] = useState(false);
  const [full, setFull] = useState(false);
  const [paused, setPaused] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [showMoves, setShowMoves] = useState(false);
  // app mode: in the phone app (or the installed web app) the game takes the whole screen with its own menu
  const [arcade, setArcade] = useState(false);
  const [app, setApp] = useState(false);
  const [menu, setMenu] = useState(true);
  const [vp, setVp] = useState({ w: 0, h: 0 });
  const [muted, setMutedState] = useState(false);
  const [musicOn, setMusicState] = useState(false);
  useAudioSync(setMutedState, setMusicState);
  const [livePick, setLivePick] = useState<{ left: number; mine: number; theirs: boolean } | null>(null);

  const wrap = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, true);
  const g = useRef({
    game: null as Game | null,
    bot: null as Bot | null,
    demo: null as [Bot, Bot] | null,
    cam: newCam() as Cam,
    keys: new Set<string>(),
    pad: { ...NO_INPUT } as Input,
    view: { cw: 0, ch: 0, dpr: 1 },
    status: "pick" as Status,
    mode: "medium" as Mode,
    stage: "street" as StageId,
    weapons: true,
    paused: false,
    picks: [0, 4] as [number, number],
    coached: false,
    teach: false,
    hintAt: 0,
    best: 0,
    finished: false,
    deck: false,
    live: null as RuckusLiveClient | null,
    liveRound: 0,
    overAt: -1,
  });
  const padRef = useRef<Input>({ ...NO_INPUT });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const setStatus = (st: Status) => {
    g.current.status = st;
    setStatusState(st);
  };

  // the canvas's own words (shouts, bubbles, banners) in this language
  useEffect(() => {
    let alive = true;
    void loadDict(locale).then((d) => alive && setRenderDict(d));
    return () => {
      alive = false;
    };
  }, [locale]);

  // two CPUs spar behind the menus
  const startDemo = useCallback(() => {
    const gg = g.current;
    const a = Math.floor(Math.random() * CHARS.length);
    const b = (a + 1 + Math.floor(Math.random() * (CHARS.length - 1))) % CHARS.length;
    gg.game = new Game(CHARS[a], CHARS[b], 99);
    gg.game.pool = [...STAGE_WEAPONS, ...(STAGES[gg.stage].extra ?? [])];
    gg.demo = [new Bot(2), new Bot(2)];
    gg.cam = newCam();
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const gg = g.current;
      gg.mode = m;
      setModeState(m);
      setEnd(null);
      setOnlineEnd(null);
      setPaused(false);
      gg.paused = false;
      gg.live = null;
      gg.liveRound = 0;
      setLivePick(null);
      setHud(null);
      setStatus("pick");
      startDemo();
      say("idle", m === "online" ? o.go : pickOne(t.quips.start));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [startDemo, say, locale],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const fight = useCallback((mine: number) => {
    const gg = g.current;
    let cpu = Math.floor(Math.random() * CHARS.length);
    if (cpu === mine) cpu = (cpu + 1) % CHARS.length;
    gg.picks = [mine, cpu];
    setMe(mine);
    setStatus("vs");
    unlock();
    window.setTimeout(() => {
      if (g.current.status !== "vs") return;
      const game = new Game(CHARS[gg.picks[0]], CHARS[gg.picks[1]], 60);
      game.weaponsOn = gg.weapons;
      game.pool = [...STAGE_WEAPONS, ...(STAGES[gg.stage].extra ?? [])];
      gg.game = game;
      gg.demo = null;
      gg.bot = new Bot(LEVEL[gg.mode as Exclude<Mode, "online">] ?? 1);
      gg.cam = newCam();
      gg.keys.clear();
      padRef.current = { ...NO_INPUT };
      gg.finished = false;
      gg.coached = gg.teach;
      gg.best = 0;
      gg.overAt = -1;
      setStatus("fight");
      say("happy", pickOne(t.quips.start));
    }, 1500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [say, locale]);

  /* ---------- online: a live table, 1v1 ---------- */
  const table = useTable({
    game: "stickragdoll",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onLive: (d) => {
      const sn0 = d as LiveSnap;
      const gg = g.current;
      // follow the table itself: a snapshot of a match this screen isn't showing (a rematch whose notice is
      // late or was missed) starts showing that match
      if (gg.mode === "online" && sn0?.k === "s" && sn0.id && (!gg.live || (gg.live.id && gg.live.id !== sn0.id))) {
        const vw = viewRef.current;
        if (vw && vw.status === "playing") {
          gg.liveRound = vw.round;
          gg.live = new RuckusLiveClient(vw.you === 1 ? 1 : 0);
          gg.demo = null;
          gg.cam = newCam();
          setOnlineEnd(null);
          setStatus("pick");
          setLivePick(sn0.ph === "pick" ? { left: Math.ceil(sn0.left / 1000), mine: -1, theirs: false } : null);
        }
      }
      const lc = gg.live;
      if (!lc) return;
      lc.onMsg(sn0);
      const sn = lc.snap;
      if (sn && sn.ph === "pick") setLivePick((cur) => ({ left: Math.ceil(sn.left / 1000), mine: cur?.mine ?? -1, theirs: sn.picks[1 - lc.me] >= 0 }));
      else if (sn && sn.ph !== "pick" && g.current.status === "pick") {
        setLivePick(null);
        setStatus("fight");
        say("happy", o.go);
      }
    },
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "stickragdoll",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const viewRef = useRef(view);
  viewRef.current = view;
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || view.round === g.current.liveRound) return;
    const gg = g.current;
    gg.liveRound = view.round;
    gg.live = new RuckusLiveClient(view.you === 1 ? 1 : 0);
    gg.demo = null;
    gg.cam = newCam();
    const st = view.options?.stage;
    gg.stage = isLiveStage(st) ? st : "street";
    setStageState(gg.stage);
    setLivePick({ left: Math.ceil(PICK_MS / 1000), mine: -1, theirs: false });
    setStatus("pick");
    unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") setStatus("over");
  }, [online, view?.status]);
  const pickOnline = (i: number) => {
    setLivePick((cur) => (cur ? { ...cur, mine: i } : cur));
    sendRef.current({ t: "live", d: { k: "pick", c: i } });
  };

  useEffect(() => {
    setProfile(loadProfile());
    const tc = !!window.matchMedia?.("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    setTouch(tc);
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    try {
      if (localStorage.getItem("gl-stick-weapons") === "0") {
        setWeapons(false);
        g.current.weapons = false;
      }
      const st = localStorage.getItem("gl-stick-stage");
      if (st && st in STAGES) {
        g.current.stage = st as StageId;
        setStageState(st as StageId);
      }
      const f = Number(localStorage.getItem("gl-stick-fighter"));
      if (Number.isInteger(f) && f >= 0 && f < CHARS.length) setHover(f);
    } catch {
      /* storage unavailable */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("online");
      void table.join(code.toUpperCase());
    } else begin("medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseStage = (id: StageId) => {
    g.current.stage = id;
    setStageState(id);
    if (g.current.game) g.current.game.pool = [...STAGE_WEAPONS, ...(STAGES[id].extra ?? [])];
    try {
      localStorage.setItem("gl-stick-stage", id);
    } catch {}
  };
  const toggleWeapons = () => {
    const w = !g.current.weapons;
    g.current.weapons = w;
    setWeapons(w);
    try {
      localStorage.setItem("gl-stick-weapons", w ? "1" : "0");
    } catch {}
  };
  const choose = (i: number) => {
    setHover(i);
    try {
      localStorage.setItem("gl-stick-fighter", String(i));
    } catch {}
    if (g.current.mode === "online") pickOnline(i);
    else fight(i);
  };

  // full screen: the shell adds gl-full; the fight takes the room under the top bar
  const [roomH, setRoomH] = useState(0);
  const [pageTop, setPageTop] = useState(0);
  useEffect(() => {
    const html = document.documentElement;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setFull(html.classList.contains("gl-full"));
        const el = stageEl.current;
        if (!el || !html.classList.contains("gl-full")) return setRoomH(0);
        // in full screen the shell gives the frame all the room that's left (flex 1 1 0, content doesn't change it),
        // so the frame's own height is the room for the field
        const cs = getComputedStyle(el);
        const h = Math.floor(el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 1);
        setRoomH((cur) => (Math.abs(cur - h) < 3 ? cur : h));
      });
    };
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", measure);
    window.addEventListener("gl-relayout", measure);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("gl-relayout", measure);
    };
  }, []);

  // keyboard
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (g.current.status !== "fight") return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA")) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "Escape" && g.current.mode !== "online") {
        g.current.paused = !g.current.paused;
        setPaused(g.current.paused);
        return;
      }
      unlock();
      g.current.keys.add(e.code);
    };
    const up = (e: KeyboardEvent) => g.current.keys.delete(e.code);
    const blur = () => g.current.keys.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  // canvas size follows the field
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      g.current.view = { cw: r.width, ch: r.height, dpr };
      const cv = canvas.current;
      if (cv) {
        cv.width = Math.round(r.width * dpr);
        cv.height = Math.round(r.height * dpr);
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- end of an offline fight ---------- */
  const finish = useCallback(() => {
    const gg = g.current;
    const game = gg.game;
    if (!game || gg.finished || gg.mode === "online") return;
    gg.finished = true;
    setStatus("over");
    const m = gg.mode as Exclude<Mode, "online">;
    const won = game.winner === 0;
    const result: "won" | "lost" = won ? "won" : "lost";
    let xp = 0;
    let hats: EndCard["hats"] = [];
    let leveled = false;
    let tl = readTally(`stickragdoll-${m}`);
    if (gg.coached) {
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: false, score: 0, difficulty: `stickragdoll-${m}`, practice: true });
      setProfile({ ...p });
      xp = r.xpGained;
      hats = r.newHats;
      leveled = r.leveledUp;
      say(won ? "win" : "lost", t.teach.practice);
      setLesson(t.teach.practice);
    } else {
      const r = finishVs("stickragdoll", m, result, profile);
      setProfile(r.profile);
      xp = r.xp;
      hats = r.hats;
      leveled = r.leveled;
      tl = r.tally;
      say(won ? "win" : "lost", pickOne(won ? t.quips.won : t.quips.lost));
    }
    if (won) {
      haptic([20, 40, 20, 40, 60]);
      setTimeout(() => particles.current?.fireworks(), 300);
    } else haptic([60, 40, 120]);
    const quote = tr(game.winLine[won ? 0 : 1] || "");
    setEnd({
      result,
      title: won ? v.youWin : t.beats(CHARS[gg.picks[1]].name),
      body: gg.coached ? t.teach.practice : quote ? `${CHARS[gg.picks[won ? 0 : 1]].name}: “${quote}”` : won ? v.winBody : v.loseBody,
      cells: [
        { label: t.rounds, value: `${game.f[0].wins}–${game.f[1].wins}` },
        { label: t.bestCombo, value: String(gg.best) },
        ...(gg.coached
          ? []
          : [
              { label: v.wins, value: String(tl.w) },
              { label: v.losses, value: String(tl.l) },
            ]),
      ],
      xp,
      hats,
      leveled,
      primary: { label: c.playAgain, onClick: () => fightRef.current(gg.picks[0]) },
      secondary: { label: t.pick, onClick: () => beginRef.current(gg.mode) },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, say, locale]);
  const finishRef = useRef(finish);
  finishRef.current = finish;
  const fightRef = useRef(fight);
  fightRef.current = (i: number) => {
    setEnd(null);
    fight(i);
  };

  /* ---------- Teach me: Hops calls out what to do ---------- */
  const coach = (game: Game, now: number) => {
    const gg = g.current;
    if (!gg.teach || now - gg.hintAt < 2600) return;
    const [m0, op] = game.f;
    const dist = Math.abs(op.x - m0.x);
    let tip: string | null = null;
    if (m0.state === "held") tip = t.teach.grabbed;
    else if (m0.shrinkT > 0) tip = t.teach.shrunk;
    else if ((op.state === "atk" || op.special) && dist < 260) tip = op.move?.low ? t.teach.low : t.teach.block;
    else if (op.state === "down" && !op.otg && dist < 220) tip = t.teach.sweep;
    else if (m0.chi >= m0.cost) tip = t.teach.special;
    else if (!m0.weapon && game.items.some((it) => it.state === "floor" && !it.peel && !it.trap && Math.abs(it.x - m0.x) < 300)) tip = t.teach.weapon;
    else if (dist > 520) tip = t.teach.run;
    else if (dist < 150) tip = t.teach.combo;
    if (tip && tip !== lesson) {
      gg.hintAt = now;
      setLesson(tip);
      say("think", tip);
    }
  };
  const toggleTeach = () => {
    const gg = g.current;
    gg.teach = !gg.teach;
    if (gg.teach) gg.coached = gg.status === "fight" || gg.coached;
    setTeachOn(gg.teach);
    if (gg.teach) {
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else setLesson(null);
  };

  /* ---------- the game's own screens; full screen (and the app) = the whole screen ---------- */
  useEffect(() => {
    const html = document.documentElement;
    const check = () => {
      const w = window.visualViewport?.width ?? window.innerWidth, h = window.visualViewport?.height ?? window.innerHeight;
      setApp(!!html.dataset.app);
      setArcade(html.classList.contains("gl-full"));
      setVp({ w: Math.round(w), h: Math.round(h) });
    };
    check();
    const mo = new MutationObserver(check);
    mo.observe(html, { attributes: true, attributeFilter: ["class", "data-app"] });
    window.addEventListener("resize", check);
    window.visualViewport?.addEventListener("resize", check);
    return () => {
      mo.disconnect();
      window.removeEventListener("resize", check);
      window.visualViewport?.removeEventListener("resize", check);
    };
  }, []);
  /** In and out of the player's full screen: its own button does it (Esc also leaves). */
  const toggleFull = () => {
    const btn = document.querySelector<HTMLButtonElement>("[data-full-toggle]");
    if (btn) btn.click();
    else window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  };
  useEffect(() => {
    if (!arcade) return;
    const h = document.documentElement;
    const b = document.body;
    const keep = [h.style.overflow, b.style.overflow, b.style.overscrollBehavior];
    h.classList.add("gl-arcade");
    h.style.overflow = "hidden";
    b.style.overflow = "hidden";
    b.style.overscrollBehavior = "none";
    return () => {
      h.classList.remove("gl-arcade");
      [h.style.overflow, b.style.overflow, b.style.overscrollBehavior] = keep;
    };
  }, [arcade]);
  const toMenu = () => {
    if (g.current.mode === "online") {
      table.leave();
      begin("medium");
    } else begin(g.current.mode);
    setMenu(true);
  };
  const toLibrary = () => {
    if (document.referrer.startsWith(location.origin) && history.length > 1) history.back();
    else location.href = localePath(locale);
  };

  /* ---------- music: each stage has its own track ---------- */
  useEffect(() => {
    setMusicTrack(STAGE_MUSIC[stage]);
  }, [stage]);
  useEffect(
    () => () => {
      setMusicIntensity(0);
      setMusicTrack(null);
    },
    [],
  );

  /* ---------- the loop ---------- */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let hudT = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const cv = canvas.current;
      if (!cv) return;
      let dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // screens that refresh about as often as the fight steps (120 Hz MacBooks): a frame that comes a hair early or
      // late would take 0 steps and the next 2 (a stutter), so a frame within 1 ms of whole steps counts as exactly that
      const whole = Math.round(dt / STEP);
      if (whole >= 1 && Math.abs(dt - whole * STEP) < 0.001) dt = whole * STEP;
      let game = gg.game;
      const lc = gg.live;
      // online, the screen only ever shows the table's fight: never the menu's demo or an old fight against the computer
      if (gg.mode === "online" && !lc?.g) return;
      if (gg.mode === "online" && lc?.g) {
        // online: the table runs the fight; this screen shows it and sends my buttons
        game = lc.g;
        const mineIn = gg.status === "fight" ? merge(keyInput(gg.keys), padRef.current) : NO_INPUT;
        if (gg.status === "fight") lc.send(mineIn, now, (d) => sendRef.current({ t: "live", d }));
        lc.frame(dt, mineIn);
        for (const e of game.events) play(e);
        game.events.length = 0;
      } else if (game && (gg.demo || (gg.status === "fight" && !gg.paused))) {
        acc += dt;
        while (acc >= STEP) {
          acc -= STEP;
          if (gg.demo) game.step(STEP, [gg.demo[0].think(game, game.f[0], game.f[1], STEP), gg.demo[1].think(game, game.f[1], game.f[0], STEP)]);
          else game.step(STEP, [merge(keyInput(gg.keys), padRef.current), gg.bot!.think(game, game.f[1], game.f[0], STEP)]);
        }
        if (gg.demo) {
          game.events.length = 0;
          if (game.phase === "over" && game.phaseT > 2) startDemo();
        } else {
          for (const e of game.events) {
            play(e);
            if (e === "ko") say(game.f[1].hp <= 0 ? "happy" : "nervous", pickOne(t.quips.ko));
          }
          game.events.length = 0;
          gg.best = Math.max(gg.best, game.f[0].combo);
          coach(game, now);
          if (game.phase === "over") {
            if (gg.overAt < 0) gg.overAt = now;
            if (now - gg.overAt > 2600) finishRef.current();
          }
        }
      } else last = now;
      if (!game) return;
      hudT -= dt;
      if (hudT <= 0 && (gg.status === "fight" || gg.status === "over") && !gg.demo) {
        hudT = 0.06;
        // online I'm always on the left of the bars
        const mine = gg.mode === "online" && lc ? lc.me : 0;
        const a = game.f[mine], b = game.f[1 - mine];
        // the music gets busier: deciding round, low health, the last seconds, a big combo
        if (game.phase === "fight") {
          const low = Math.min(a.hp, b.hp) < 35 ? 0.35 : 0;
          const decider = a.wins > 0 && b.wins > 0 ? 0.3 : 0;
          const late = game.timer < 15 ? 0.25 : 0;
          const combo = Math.max(a.combo, b.combo) >= 3 ? 0.3 : 0;
          setMusicIntensity(Math.min(1, 0.15 + low + decider + late + combo));
        } else setMusicIntensity(0.1);
        setHud({
          names: [a.ch.name, b.ch.name],
          colors: [a.ch.color, b.ch.color],
          hp: [a.hp, b.hp],
          chi: [a.chi, b.chi],
          wins: [a.wins, b.wins],
          time: Math.ceil(game.timer),
          specials: [tr(a.ch.specialName), tr(b.ch.specialName)],
          cost: [a.cost, b.cost],
        });
      }
      const { cw, ch, dpr } = gg.view;
      if (!cw || !ch) return;
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const deck = gg.deck && gg.status === "fight";
      const port = ch > cw;
      gg.cam.minVW = deck ? (port ? 350 : 700) : 820;
      gg.cam.pad = deck ? (port ? 290 : 520) : 640;
      // a phone on its side: the floor sits low (the stick and buttons overlap the street) and there's room above for jumps and words
      gg.cam.minH = deck ? (port ? 440 : 430) : 600;
      // behind the fighter pick and the title screen the scene plays without its words
      if (gg.status === "pick" && game.banner) game.banner = null;
      render(ctx, game, gg.stage, gg.cam, cw, ch, dt, deck ? ch - deckPx(cw, ch) * (port ? 1 : 0.5) : ch);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDemo, locale]);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 640;
  useEffect(() => {
    const el = wrap.current;
    if (el) setPageTop(el.getBoundingClientRect().top + window.scrollY);
  }, [size.w, size.avail, full]);
  const fieldW = arcade && vp.w ? vp.w : size.w || 360;
  const fieldH = arcade && vp.h ? vp.h : Math.round(
    full ? (roomH > 0 ? Math.max(220, roomH) : Math.max(320, size.avail - (phone ? 120 : 150))) : phone ? Math.max(fieldW * 1.15, Math.min(fieldW * 1.6, size.avail - (pageTop > 0 ? pageTop + 84 : 160))) : Math.min(fieldW * 0.5625, size.avail - 200),
  );
  const deck = touch && (phone || fieldH < 460 || arcade);
  g.current.deck = deck;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const shown = CHARS[hover];
  const mineHud = hud;
  const tableWaiting = online && table.phase !== "live";

  return (
    <GameShell
      locale={locale}
      edge
      noCoach
      hideModes
      noAudio
      stats={null}
      look={s.look}
      scene="stickragdoll"
      modes={modes}
      mode={mode}
      onMode={(md) => {
        if (online && md !== "online") table.leave();
        if (md === "online") table.setProblem(null);
        begin(md as Mode);
      }}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stageEl}
      end={arcade ? null : online ? onlineEnd : end}
      overlay={online && !onlineEnd && !arcade ? <OnlineOverlay table={table} locale={locale} game="stickragdoll" look={s.poster} peopleOnly heading={t.app.onlineTitle} /> : undefined}
      help={touch ? t.helpTouch : t.help}
      lesson={teachOn && !online ? lesson : null}
      teach={null}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={[shown.color, "#ff7a3c"]} showTurn={false} />
        ) : !touch ? (
          <div className={s.strip} aria-hidden="true">
            {t.keys.map(([key, what]) => (
              <span key={what}>
                <kbd>{key}</kbd> {what}
              </span>
            ))}
          </div>
        ) : undefined
      }
    >
      <div ref={wrap} className={s.wrap}>
        <div className={arcade ? `${s.field} ${s.arcade}` : s.field} style={{ height: fieldH, ["--deck-h" as string]: `${deckPx(fieldW, fieldH)}px` }} ref={field} data-gl-whole={arcade ? "" : undefined} data-deck={deck && status === "fight" ? "" : undefined} onContextMenu={(e) => e.preventDefault()}>
          <canvas ref={canvas} className={s.canvas} role="img" aria-label={mineHud ? `${mineHud.names[0]} ${Math.round(mineHud.hp[0])} – ${mineHud.names[1]} ${Math.round(mineHud.hp[1])}` : t.pick} />

          {(status === "fight" || status === "over") && mineHud && (
            <div className={s.hud} aria-hidden="true">
              {[0, 1].map((i) => (
                <div key={i} className={i === 0 ? s.side : `${s.side} ${s.sideR}`}>
                  <div className={s.nameRow}>
                    <span className={s.name} style={{ color: mineHud.colors[i] }}>
                      {mineHud.names[i]}
                    </span>
                    <span className={s.wins}>
                      {[0, 1].map((k) => (
                        <span key={k} className={s.win} style={{ background: k < mineHud.wins[i] ? mineHud.colors[i] : "transparent", borderColor: mineHud.colors[i] }} />
                      ))}
                    </span>
                  </div>
                  <div className={s.bar}>
                    <div className={s.fill} style={{ width: `${Math.max(0, mineHud.hp[i])}%`, [i === 0 ? "left" : "right"]: 0, background: mineHud.hp[i] < 25 ? "#ff3b3b" : mineHud.colors[i] }} />
                  </div>
                  <div className={s.chiRow}>
                    <span className={s.chiLabel}>{t.chi}</span>
                    {[0, 1, 2].map((k) => (
                      <span
                        key={k}
                        className={[
                          s.chi,
                          // a full bar only glows once the special can be used (Samon's snack needs two)
                          mineHud.chi[i] >= (k + 1) * 100 && mineHud.chi[i] >= mineHud.cost[i] ? s.chiFull : "",
                          // a special that costs more than one bar: its bars are marked as one
                          mineHud.cost[i] > 100 && k < mineHud.cost[i] / 100 && mineHud.chi[i] < mineHud.cost[i] ? s.chiNeed : "",
                        ].join(" ")}
                      >
                        <span style={{ width: `${Math.max(0, Math.min(1, mineHud.chi[i] / 100 - k)) * 100}%`, [i === 0 ? "left" : "right"]: 0 }} />
                      </span>
                    ))}
                    {mineHud.chi[i] >= mineHud.cost[i] && <span className={s.ready}>{mineHud.specials[i]}</span>}
                  </div>
                </div>
              ))}
              <div className={s.mid}>
                <div className={s.timer}>{mineHud.time}</div>
                {!online && status === "fight" && (
                  <button
                    type="button"
                    className={s.icon}
                    aria-label={paused ? t.resume : t.pause}
                    onClick={() => {
                      g.current.paused = !g.current.paused;
                      setPaused(g.current.paused);
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
                      {paused ? <path d="M8 5 L19 12 L8 19 Z" fill="currentColor" /> : <path d="M8 5v14M16 5v14" />}
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}

          {menu && status === "pick" && !online && (
            <div className={s.appTitle}>
              <h1 className={s.logo}>
                <span>RAGDOLL</span>
                <span>RUCKUS</span>
              </h1>
              <div className={s.titleBtns}>
                <button
                  type="button"
                  className={s.go}
                  onClick={() => {
                    unlock();
                    setMenu(false);
                  }}
                >
                  {t.app.play}
                </button>
                <div className={s.opts} role="group" aria-label={t.app.difficulty}>
                  {(["easy", "medium", "hard"] as const).map((md) => (
                    <button key={md} type="button" className={mode === md ? s.chipOn : s.chip} aria-pressed={mode === md} onClick={() => begin(md)}>
                      {c[md]}
                    </button>
                  ))}
                </div>
                <button type="button" className={teachOn ? s.chipOn : s.chip} aria-pressed={teachOn} onClick={toggleTeach}>
                    {t.app.coach}: {teachOn ? t.on : t.off}
                </button>
                {table.available !== false && (
                  <button
                    type="button"
                    className={s.ghostBtn}
                    onClick={() => {
                      unlock();
                      table.setProblem(null);
                      begin("online");
                      setMenu(false);
                    }}
                  >
                    {t.app.online}
                  </button>
                )}
                <button type="button" className={s.link} onClick={() => setShowMoves(true)}>
                  {t.movesTitle}
                </button>
              </div>
              {showMoves && <MovesCard t={t} touch={touch} onClose={() => setShowMoves(false)} />}
              <div className={s.titleBar}>
                <button type="button" className={s.roundBtn} aria-pressed={!muted} aria-label={t.app.sound} onClick={() => setMuted(!muted)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                    {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />}
                  </svg>
                </button>
                <button type="button" className={s.roundBtn} aria-pressed={musicOn} aria-label={t.app.music} onClick={() => setMusic(!musicOn)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18V5l11-2v13" />
                    <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
                    <circle cx="17.5" cy="16" r="2.5" fill="currentColor" />
                    {!musicOn && <path d="M3 3l18 18" />}
                  </svg>
                </button>
                {app ? (
                  <button type="button" className={s.backBtn} onClick={toLibrary}>
                    ‹ {t.app.back}
                  </button>
                ) : (
                  <button type="button" className={s.backBtn} onClick={toggleFull}>
                    <FullIcon on={arcade} /> {arcade ? t.app.exitFull : t.app.full}
                  </button>
                )}
              </div>
            </div>
          )}

          {arcade && online && !onlineEnd && status === "pick" && !livePick && (
            <div className={s.arcadeOverlay}>
              <OnlineOverlay table={table} locale={locale} game="stickragdoll" look={s.poster} peopleOnly heading={t.app.onlineTitle} />
              <button type="button" className={s.backBtn} onClick={toMenu}>
                ‹ {t.app.menu}
              </button>
            </div>
          )}

          {arcade && (online ? onlineEnd : end) && (() => {
            const e = (online ? onlineEnd : end)!;
            return (
              <div className={s.arcadeEnd} role="dialog" aria-label={e.title}>
                <div className={s.endCard}>
                  <h2 className={e.result === "won" ? `${s.endTitle} ${s.endWon}` : s.endTitle}>{e.title}</h2>
                  {e.body && <p className={s.endBody}>{e.body}</p>}
                  <div className={s.endCells}>
                    {e.cells.map((cl) => (
                      <div key={cl.label} className={s.endCell}>
                        <span>{cl.label}</span>
                        <b>{cl.value}</b>
                      </div>
                    ))}
                  </div>
                  {e.xp > 0 && <p className={s.endXp}>+{e.xp} XP</p>}
                  <div className={s.endBtns}>
                    <button type="button" className={s.go} onClick={e.primary.onClick}>
                      {e.primary.label}
                    </button>
                    {e.secondary && (
                      <button type="button" className={s.ghostBtn} onClick={e.secondary.onClick}>
                        {e.secondary.label}
                      </button>
                    )}
                    <button type="button" className={s.ghostBtn} onClick={toMenu}>
                      {t.app.menu}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {status === "pick" && !tableWaiting && !(menu && !online) && !(arcade && online && !livePick) && (
            <div className={s.pickWrap}>
              <button type="button" className={`${s.backBtn} ${s.pickBack}`} onClick={toMenu}>
                ‹ {t.app.menu}
              </button>
              <div className={s.pickBody}>
                <div className={s.feature}>
                  <Portrait i={hover} big anim />
                  <span className={s.fName} style={{ color: shown.color }}>
                    {shown.name}
                  </span>
                  <span className={s.fTrait} style={{ color: shown.color }}>
                    {tr(shown.trait)}
                  </span>
                  <span className={s.fTag}>{tr(shown.tag)}</span>
                  <span className={s.fSpecial}>
                    {t.special}: {tr(shown.specialName)}
                  </span>
                </div>
                <div className={s.right}>
                  <h2 className={s.pickTitle}>{online && livePick ? t.pickOnline(livePick.left) : t.pick}</h2>
                  <div className={s.grid}>
                    {CHARS.map((ch, i) => (
                      <button
                        key={ch.name}
                        type="button"
                        aria-label={ch.name}
                        className={hover === i ? `${s.pick} ${s.pickOn}` : s.pick}
                        style={{ borderColor: hover === i ? ch.color : undefined }}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
                        onFocus={() => setHover(i)}
                        onClick={() => (hover === i || !touch ? choose(i) : setHover(i))}
                        disabled={online && !!livePick && livePick.mine >= 0}
                      >
                        <Portrait i={i} />
                        <span className={s.pickName}>{ch.name}</span>
                      </button>
                    ))}
                  </div>
                  {!online && (
                    <div className={s.opts}>
                      <span className={s.optLabel}>{t.stage}</span>
                      {STAGE_ORDER.map((id) => (
                        <button key={id} type="button" className={stage === id ? s.chipOn : s.chip} onClick={() => chooseStage(id)}>
                          {o.opt.stage.names[id]}
                        </button>
                      ))}
                      <button type="button" className={weapons ? s.chipOn : s.chip} aria-pressed={weapons} onClick={toggleWeapons}>
                        {t.weapons}: {weapons ? t.on : t.off}
                      </button>
                    </div>
                  )}
                  {online && livePick && livePick.mine >= 0 ? (
                    <p className={s.waiting}>{t.waitPick}</p>
                  ) : (
                    <button type="button" className={s.go} onClick={() => choose(hover)}>
                      {t.fight}
                    </button>
                  )}
                  <button type="button" className={s.link} onClick={() => setShowMoves((x) => !x)}>
                    {t.movesTitle}
                  </button>
                </div>
              </div>
              {showMoves && <MovesCard t={t} touch={touch} onClose={() => setShowMoves(false)} />}
            </div>
          )}

          {status === "vs" && (
            <div className={s.vs}>
              <div className={s.vsSide}>
                <Portrait i={g.current.picks[0]} big anim />
                <span className={s.fName} style={{ color: CHARS[g.current.picks[0]].color }}>
                  {CHARS[g.current.picks[0]].name}
                </span>
              </div>
              <span className={s.vsText}>VS</span>
              <div className={s.vsSide}>
                <Portrait i={g.current.picks[1]} big anim flip alt={g.current.picks[1] === g.current.picks[0]} />
                <span className={s.fName} style={{ color: (g.current.picks[1] === g.current.picks[0] ? mirrorChar(CHARS[g.current.picks[1]]) : CHARS[g.current.picks[1]]).color }}>
                  {CHARS[g.current.picks[1]].name}
                </span>
              </div>
            </div>
          )}

          {paused && status === "fight" && !online && (
            <div className={s.pausedCard}>
              <b>{t.paused}</b>
              <button
                type="button"
                className={s.go}
                onClick={() => {
                  g.current.paused = false;
                  setPaused(false);
                }}
              >
                {t.resume}
              </button>
              {(
                <>
                  <div className={s.titleBar}>
                    <button type="button" className={s.roundBtn} aria-pressed={!muted} aria-label={t.app.sound} onClick={() => setMuted(!muted)}>
                      {t.app.sound}: {muted ? t.off : t.on}
                    </button>
                    <button type="button" className={s.roundBtn} aria-pressed={musicOn} aria-label={t.app.music} onClick={() => setMusic(!musicOn)}>
                      {t.app.music}: {musicOn ? t.on : t.off}
                    </button>
                    {!online && (
                      <button type="button" className={s.roundBtn} aria-pressed={teachOn} onClick={toggleTeach}>
                        {t.app.coach}: {teachOn ? t.on : t.off}
                      </button>
                    )}
                  </div>
                  <button type="button" className={s.ghostBtn} onClick={toMenu}>
                    {t.app.menu}
                  </button>
                  {arcade && !app && (
                    <button type="button" className={s.ghostBtn} onClick={toggleFull}>
                      {t.app.exitFull}
                    </button>
                  )}
                </>
              )}
            </div>
          )}

          {teachOn && !online && status === "fight" && lesson && !paused && (
            <div key={lesson} className={s.tip} role="status">
              {lesson}
            </div>
          )}

          {touch && status === "fight" && mineHud && <Pad input={padRef} chiReady={mineHud.chi[0] >= mineHud.cost[0]} deck={deck} t={t.deck} />}
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/** "Moves and controls": a centred card with the keys (keyboard only) and the moves. */
function MovesCard({ t, touch, onClose }: { t: RuckusStrings; touch: boolean; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  // the game re-renders many times a second: keep the latest onClose in a ref so this runs once, when the card opens
  // (it used to focus the card on every render, and Safari scrolled the page to it each time: the page shook)
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close.current();
      }
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, []);
  return (
    <div className={s.movesLayer} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} tabIndex={-1} className={s.movesCard} role="dialog" aria-modal="true" aria-label={t.movesTitle} data-own-scroll>
        <div className={s.movesHead}>
          <h3>{t.movesTitle}</h3>
          <button type="button" className={s.movesX} aria-label="OK" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {!touch && (
          <div className={s.keyGrid}>
            {t.keys.map(([k, what]) => (
              <div key={k} className={s.keyRow}>
                <span className={s.keyCaps}>
                  {k.split(" ").map((c, i) => (c === "/" ? <i key={i}>/</i> : <kbd key={i}>{c}</kbd>))}
                </span>
                <span>{what}</span>
              </div>
            ))}
          </div>
        )}
        <ul className={s.moveList}>
          {t.moves.map((mv) => (
            <li key={mv}>{mv}</li>
          ))}
        </ul>
        <button type="button" className={`${s.go} ${s.movesOk}`} onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

function FullIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-3px" }}>
      {on ? <path d="M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5" /> : <path d="M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5" />}
    </svg>
  );
}
