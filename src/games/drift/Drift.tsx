"use client";

/**
 * Drift Racing: eight cars, two laps of Midnight Circuit at night. Drift the bends to score and fill your
 * Nitro, boost on the straights, and keep off the walls and other cars: hits cost speed and your combo.
 * Physics in engine.ts, the circuit in track.ts, the 3D picture in scene.ts, the cars in car.ts.
 */
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
import { No3d } from "@/games/shared/No3d";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, cozyEnd, cz, COZY, useBoxSize, useCozy } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import { peekPlayLink } from "../shared/playLink";
import { addFontCss } from "../shared/fontLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { driftMusic, driftSfx, EngineSound, sakuraMusic } from "./audio";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { DriftLiveClient, isCircuit, seatSpec, stepMine, type LiveOut } from "./live";
import { bendAhead, BOT_SKILL, FIRE_MULT, botInput, kmh, newRace, SPECS, speedOf, STEP, stepRace, LAPS, type Bot, type Input, type Race } from "./engine";
import { guessQuality, saveQuality, type Quality } from "./quality";
import { buildTrack, CIRCUITS, type CircuitId, type Track } from "./track";
import { CAR_BODIES, CAR_PAINTS, freePaints, loadPick, lookOf, packPick, savePick, seatPick, unpackPick, type CarPick } from "./carPick";
import { Garage } from "./Garage";
import type { CarLook } from "./car";
import { driftStrings } from "./strings";
import { gameName } from "@/lib/gameNames";
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { useLoadProgress } from "../shared/loadProgress";
import s from "./drift.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Status = "ready" | "count" | "racing" | "over";
type Hud = {
  place: number;
  lap: number;
  kmh: number;
  combo: number;
  mult: number;
  score: number;
  nitro: number;
  boosting: boolean;
  drifting: boolean;
  wrong: boolean;
  total: number;
  /** race clock (s) and the drift angle (degrees, + = sliding left) */
  time: number;
  angle: number;
  fire: boolean;
  board: { id: number; name: string; score: number; color: string }[];
  dots: { x: number; y: number; me: boolean }[];
};

const NAMES = ["Hops", "Nova", "Blaze", "Kite", "Rex", "Juno", "Vex"];
/** Hops' drivers' own paints (indexes into CAR_PAINTS); they give way to yours (`soloPaints`). */
const PAINTS = [1, 2, 3, 4, 5, 6, 7];
const BODIES = ["hatch", "muscle", "gt", "hatch", "muscle", "gt", "hatch"] as const;
const ME = 5; // grid slot: the player starts sixth of eight
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export function Drift({ locale }: { locale: Locale }) {
  const t = driftStrings[locale];
  const c = chrome(locale);
  const [mode, setMode] = useState<Mode>("medium");
  const [status, setStatusState] = useState<Status>("ready");
  const [count, setCount] = useState(0);
  const [circuit, setCircuitState] = useState<CircuitId>("midnight");
  const [carPick, setPickState] = useState<CarPick>({ b: 0, p: 0 });
  const [hud, setHud] = useState<Hud | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [touch, setTouch] = useState(false);
  /** One car for everyone (the model car): no body choice, paints only, same handling. */
  const [oneCar, setOneCar] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [pop, setPop] = useState<{ text: string; good: boolean; key: number } | null>(null);
  const [failed, setFailed] = useState(false);
  // the 3D scene's code (three.js + the scene): Race waits for it, filling with how much has arrived;
  // a Race pressed before it is in starts the countdown as soon as it is
  const [sceneIn, setSceneIn] = useState(false);
  const [raceQueued, setRaceQueued] = useState(false);
  const loadFrac = useLoadProgress({ game: "drift", on: !sceneIn });
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [endPlace, setEndPlace] = useState(0);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  // the room under the game's own bar: the 3D view fills it edge to edge (no box round it)
  const ctl = useCozy();
  const size = useBoxSize(wrap);
  useEffect(() => addFontCss("/fonts/drift.css"), []);
  const g = useRef({
    T: null as Track | null,
    circuit: "midnight" as CircuitId,
    pick: { b: 0, p: 0 } as CarPick,
    one: true,
    /** The online seats' cars as last drawn (from the table's snapshot). */
    lkKey: "",
    q: 2 as Quality,
    sizeKey: "",
    sizeAt: 0,
    /** Frame-time average (ms) and how long it has been slow / fast, for automatic quality. */
    ft: 16.7,
    slowFor: 0,
    noWatch: false,
    qSaved: false,
    fastFor: 0,
    SceneCls: null as typeof import("./scene").DriftScene | null,
    R: null as Race | null,
    scene: null as import("./scene").DriftScene | null,
    sceneFor: "solo" as string,
    bots: [] as Bot[],
    mode: "medium" as Mode,
    status: "ready" as Status,
    keys: { left: false, right: false, up: false, down: false, drift: false, nitro: false },
    pads: { left: false, right: false, drift: false, nitro: false },
    touch: false,
    acc: 0,
    last: 0,
    countAt: 0,
    place: ME + 1,
    me: ME,
    live: null as DriftLiveClient | null,
    liveRound: 0,
    quipAt: 0,
    engine: null as EngineSound | null,
    lastCount: -1,
    cnt: 0,
    wasBoost: false,
    wasFire: false,
    lastLap: 0,
    musicAt: 0,
    teach: false,
    coached: false,
    lessonKey: "",
    finished: false,
    reduced: false,
    /** the garage is open over a race from Menu: nothing moves until ✕ */
    paused: false,
    /** a phone held upright: the race waits behind the turn card (offline) */
    upright: false,
    pausedAt: 0,
  });

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
    g.current.quipAt = performance.now();
  }, []);
  const setStatus = (st: Status) => {
    g.current.status = st;
    setStatusState(st);
  };

  /** A new race: eight cars on the grid, the camera behind yours. */
  const begin = useCallback(
    (md: Mode) => {
      const gg = g.current;
      gg.mode = md;
      gg.finished = false;
      gg.coached = gg.teach;
      gg.place = ME + 1;
      gg.me = ME;
      gg.live = null;
      gg.liveRound = 0;
      setOnlineEnd(null);
      setMode(md);
      setEnd(null);
      setStatus("ready");
      setLesson(null);
      if (!gg.T) gg.T = buildTrack(CIRCUITS[gg.circuit]);
      if (md === "online") {
        // the table starts the race; until then the grid waits behind the online screens
        gg.R = newRace(gg.T, Array.from({ length: 8 }, (_, k) => seatSpec(k)));
        gg.bots = [];
        syncHud();
        return;
      }
      if (gg.scene && gg.sceneFor !== "solo") {
        soloLooks().forEach((lk, k) => gg.scene?.setCarLook(k, lk, true));
        gg.sceneFor = "solo";
        gg.lkKey = "";
      }
      const specs = Array.from({ length: 8 }, (_, i) => (i === ME ? SPECS[CAR_BODIES[gg.pick.b]] : SPECS[gg.one ? "gt" : BODIES[i < ME ? i : i - 1]]));
      gg.R = newRace(gg.T, specs);
      let seed = (Date.now() >>> 0) || 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const skill = BOT_SKILL[md];
      gg.bots = gg.R.cars.map((_, i) => ({
        // the front of the grid is quicker; easy fields are slower all round
        skill: { ...skill, pace: skill.pace * (1.02 - i * 0.012) },
        lane: (rand() - 0.5) * 6,
        wobble: 0,
        rand,
      }));
      say("idle", pick(t.quips.start));
      syncHud();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [say, t],
  );

  /** Every car's paint in a race against Hops: yours as picked, his drivers never in the same colour as you or each other. */
  const soloPaints = (): number[] => {
    const me = g.current.pick;
    const picks = Array.from({ length: 8 }, (_, i) => (i === ME ? me : { b: 0, p: PAINTS[i < ME ? i : i - 1] }));
    return freePaints(picks, picks.map((_, i) => i === ME)).map((pk) => CAR_PAINTS[pk.p]);
  };
  const soloLooks = (): CarLook[] => {
    const paints = soloPaints();
    return Array.from({ length: 8 }, (_, i) => {
      if (i === ME) return lookOf(g.current.pick);
      const k = i < ME ? i : i - 1;
      return { body: g.current.one ? "gt" : BODIES[k], paint: paints[i], caliper: 0xff2d6f };
    });
  };
  const nameOf = (id: number) => (id === g.current.me ? t.you : g.current.mode === "online" ? roundRef.current?.nameOf(id) || "—" : NAMES[id < ME ? id : id - 1]);

  /** Each car's paint as CSS, for the standings' chips. */
  const colorOf = (id: number) => {
    const gg = g.current;
    const lk = gg.live?.snap?.lk?.[id];
    const n =
      id === gg.me
        ? CAR_PAINTS[gg.pick.p]
        : gg.mode === "online"
          ? lookOf((lk !== undefined && unpackPick(lk)) || seatPick(id)).paint
          : soloPaints()[id];
    return `#${n.toString(16).padStart(6, "0")}`;
  };
  const syncHud = () => {
    const gg = g.current;
    const R = gg.R;
    if (!R) return;
    const ME = gg.me;
    const me = R.cars[ME];
    if (gg.live) R.order = gg.live.order(me);
    const place = (R.order.indexOf(ME) + 1) || 1;
    const T = R.T;
    const p = T.S[me.ti];
    // wrong way: driving against the track direction for a while
    const wrong = speedOf(me) > 6 && Math.sin(me.h) * p.tx + Math.cos(me.h) * p.tz < -0.4;
    setHud({
      place,
      lap: Math.min(LAPS, me.lap + 1),
      kmh: kmh(speedOf(me)),
      combo: Math.round(me.combo * me.mult),
      mult: me.mult,
      score: me.score,
      nitro: me.nitro,
      boosting: me.boosting,
      drifting: me.drifting,
      wrong,
      total: gg.mode === "online" ? gg.live?.snap?.cars.length ?? 8 : 8,
      time: me.done ?? R.time,
      angle: Math.round((me.slip * 180) / Math.PI),
      fire: me.fire,
      board: R.order.slice(0, 4).concat(R.order.slice(0, 4).includes(ME) ? [] : [ME]).map((id) => ({ id, name: nameOf(id), score: R.cars[id].score, color: colorOf(id) })),
      dots: R.cars.slice(0, gg.mode === "online" ? gg.live?.snap?.cars.length ?? 0 : 8).map((car) => ({ x: car.x, y: car.z, me: car.id === ME })),
    });
    if (gg.status === "racing" && place < gg.place && performance.now() - gg.quipAt > 2500) say("happy", pick(t.quips.pass));
    gg.place = place;
  };
  const syncRef = useRef(syncHud);
  syncRef.current = syncHud;

  /* ---------- online: a live table, up to 8 cars ---------- */
  const beginRef = useRef(begin);
  beginRef.current = begin;
  const table = useTable({
    game: "drift",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onLive: (d) => g.current.live?.onMsg(d as LiveOut, performance.now()),
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "drift",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const roundRef = useRef(round);
  roundRef.current = round;
  const view = round.view;
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || view.round === g.current.liveRound) return;
    const gg = g.current;
    const n = view.seats.length;
    const me = view.you ?? 0;
    gg.liveRound = view.round;
    gg.me = me;
    gg.live = new DriftLiveClient(me, packPick(gg.pick));
    // the table's circuit (picked by the host)
    const want = isCircuit(view.options?.circuit) ? view.options.circuit : "midnight";
    if (want !== gg.circuit || !gg.T) switchCircuitRef.current(want, false);
    gg.R = newRace(gg.T!, Array.from({ length: n }, (_, k) => (k === me ? SPECS[CAR_BODIES[gg.pick.b]] : seatSpec(k))));
    gg.finished = false;
    gg.acc = 0;
    gg.last = performance.now();
    // the same eight cars: one per seat (each driver's own pick), the rest hidden
    gg.lkKey = "";
    applyLooksRef.current(undefined);
    gg.sceneFor = "online";
    setStatus("count");
    setCnt(3);
    unlock();
    say("happy", o.go);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") setStatus("over");
  }, [online, view?.status]);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      beginRef.current("online");
      void table.join(code.toUpperCase());
    } else if (peekPlayLink()) beginRef.current("online"); // Together's Invite / Quick match: the online card takes it from here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = (place: number) => {
    const gg = g.current;
    const R = gg.R;
    if (!R || gg.finished || gg.mode === "online") return;
    gg.finished = true;
    setStatus("over");
    setEndPlace(place);
    const me = R.cars[gg.me];
    const won = place === 1;
    const p = profile ?? loadProfile();
    // only a podium finish (top 3) reaches the leaderboard (Shoaib, 23 Nov 2026: an 8th place that drifted all race
    // topped it); 4th–8th still earn XP, like a coached race
    const offPodium = place > 3;
    const r = recordGame(p, { won, score: me.score, difficulty: `drift-${gg.mode}`, daily: null, practice: gg.coached || offPodium, secs: Math.round(R.time) });
    setProfile({ ...p });
    if (won) {
      particles.current?.fireworks();
      haptic([20, 40, 20, 40, 60]);
      say("win", pick(t.quips.win));
    } else say(place <= 3 ? "happy" : "lost", pick(t.quips.lose));
    const time = me.done ?? R.time;
    const mm = Math.floor(time / 60);
    const ss = (time % 60).toFixed(2).padStart(5, "0");
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? t.winTitle : place <= 3 ? t.podiumTitle(t.place(place)) : t.loseTitle(t.place(place)),
          body: `${won ? t.winBody : t.loseBody}${gg.coached ? ` ${t.teach.practice}` : offPodium ? ` ${t.podiumBoard}` : ""}`,
          stars: place === 1 ? 3 : place === 2 ? 2 : place === 3 ? 1 : 0,
          cells: [
            { label: t.cPlace, value: `${t.place(place)} / 8` },
            { label: t.cTime, value: `${mm}:${ss}` },
            { label: t.cScore, value: me.score.toLocaleString(locale) },
            { label: t.cBest, value: me.best.toLocaleString(locale) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest: r.newBestScore,
          primary: { label: c.playAgain, onClick: () => begin(gg.mode) },
        }),
      1400,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- set up: profile, the 3D scene, the first race ----
  useEffect(() => {
    const gg = g.current;
    setProfile(loadProfile());
    gg.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tch = window.matchMedia("(pointer: coarse)").matches;
    gg.touch = tch;
    setTouch(tch);
    gg.q = guessQuality(tch);
    setOneCar(gg.one);
    try {
      const saved = loadPick();
      const pk = gg.one ? { ...saved, b: 0 } : saved;
      gg.pick = pk;
      setPickState(pk);
      const pref = localStorage.getItem("gl-drift-circuit");
      if (isCircuit(pref)) {
        gg.circuit = pref;
        setCircuitState(pref);
      }
    } catch {
      /* private mode */
    }
    // a ?table= link opens online play (set up by the effect above); otherwise a race against Hops
    if (!new URLSearchParams(window.location.search).get("table") && !peekPlayLink()) begin("medium");
    else if (!gg.T) gg.T = buildTrack(CIRCUITS[gg.circuit]);
    let off = false;
    // the model car loads before the first scene, so the grid is built with it (the code-built cars only if it fails)
    void import("./modelCars")
      .then((mc) => mc.loadCarModels())
      .catch(() => false)
      .then(() => import("./scene"))
      .then(({ DriftScene }) => {
        gg.SceneCls = DriftScene;
        if (off || !canvas.current || !gg.T) return;
        try {
          gg.scene = new DriftScene(canvas.current, gg.T, soloLooks(), sceneOpts());
          setSceneIn(true);
          // an online race already under way: colour the seats
          if (gg.mode === "online" && gg.live) {
            gg.lkKey = "";
            applyLooksRef.current(gg.live.snap?.lk);
          }
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      off = true;
      gg.scene?.dispose();
      gg.scene = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // a long press on the thumb pads must never start a text selection, the magnifier or the system menu
  // (a native listener: React's touch listeners are passive, so they can't cancel it)
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const stop = (e: TouchEvent) => {
      if ((e.target as HTMLElement).closest("[data-pad]")) e.preventDefault();
    };
    el.addEventListener("touchstart", stop, { passive: false });
    el.addEventListener("touchmove", stop, { passive: false });
    return () => {
      el.removeEventListener("touchstart", stop);
      el.removeEventListener("touchmove", stop);
    };
  }, []);

  // test hook
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __drift?: () => unknown; __driftEnd?: (place: number) => void };
    if (!w.__GL_TEST__) return;
    // end the race at a place, for end-card tests (a software-drawn browser races ~10× slower than real time)
    w.__driftEnd = (place) => finishRef.current(place);
    // screenshots in a software-drawn browser: keep the resolution where it starts
    (w as unknown as { __driftNoWatch?: () => void }).__driftNoWatch = () => (g.current.noWatch = true);
    w.__drift = () => {
      const gg = g.current;
      const R = gg.R;
      return R && { status: gg.status, mode: gg.mode, me: gg.me, started: R.started, time: R.time, cars: R.cars.map((c) => [Math.round(c.x), Math.round(c.z), Math.round(c.dist)]), order: R.order, snapPh: gg.live?.snap?.ph };
    };
  }, []);

  // ---- the frame loop ----
  useEffect(() => {
    let raf = 0;
    let hudAt = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const R = gg.R;
      const sc = gg.scene;
      const dt = Math.min(0.05, Math.max(0, (now - (gg.last || now)) / 1000));
      gg.last = now;
      if (!R) return;
      if (gg.paused) {
        sc?.render();
        return;
      }
      // a phone turned upright mid-race: everything waits (the clock and the countdown shift on) until it's sideways
      if (gg.upright && gg.mode !== "online" && (gg.status === "count" || gg.status === "racing")) {
        gg.countAt += dt * 1000;
        sc?.render();
        return;
      }
      const lc = gg.mode === "online" ? gg.live : null;
      if (lc && lc.snap && (gg.status === "count" || gg.status === "racing")) {
        const left = Math.ceil((lc.snap.t0 - lc.serverNow(now)) / 1000);
        if (left > 0) {
          if (gg.status !== "count") setStatus("count");
          setCnt(Math.min(3, left));
        } else if (gg.status !== "racing") {
          R.started = true;
          setStatus("racing");
          setCnt(0);
        }
      } else if (gg.status === "count" && gg.mode !== "online") {
        const left = 3 - Math.floor((now - gg.countAt) / 1000);
        if (left <= 0) {
          R.started = true;
          setStatus("racing");
          setCnt(0);
        } else setCnt(left);
      }
      // countdown beeps (3, 2, 1, GO)
      {
        const cNow = gg.status === "count" ? gg.cnt : gg.status === "racing" ? 0 : -1;
        if (cNow !== gg.lastCount) {
          if (cNow > 0) driftSfx.count(false);
          else if (cNow === 0 && gg.lastCount > 0) driftSfx.count(true);
          gg.lastCount = cNow;
        }
      }
      if (gg.status === "count" || gg.status === "racing" || gg.status === "over") {
        gg.acc += dt;
        let k = 0;
        const ME = gg.me;
        if (lc) {
          lc.place(now, R.cars, dt);
          if (lc.snap?.lk) applyLooks(lc.snap.lk);
        }
        while (gg.acc >= STEP && k < 12) {
          gg.acc -= STEP;
          k++;
          if (lc) {
            const mine = R.cars[ME];
            stepMine(R, ME, mine.done !== null || gg.status === "over" ? { steer: 0, throttle: 0.3, brake: 0, drift: false, nitro: false } : playerInput());
            continue;
          }
          const inputs: Input[] = R.cars.map((car, i) => (i === ME ? (gg.status === "over" || car.done !== null ? botInput(R, car, gg.bots[i]) : playerInput()) : botInput(R, car, gg.bots[i])));
          stepRace(R, inputs);
        }
        if (lc) {
          lc.pump(now, R.cars[ME]);
          for (const d of lc.out.splice(0)) sendRef.current({ t: "live", d });
        }
        if (R.ev.length) {
          for (const e of R.ev) {
            if (e.t === "bank" && e.id === gg.me) {
              setPop({ text: `+${e.points.toLocaleString()}${e.mult > 1 ? ` ×${e.mult}` : ""}`, good: true, key: now });
              driftSfx.bank(e.mult);
              if (e.points > 1500 && now - gg.quipAt > 3000) say("happy", pick(t.quips.drift));
            } else if (e.t === "lost" && e.id === gg.me) {
              setPop({ text: t.lost, good: false, key: now });
              driftSfx.lost();
              haptic(30);
            } else if ((e.t === "wall" && e.id === gg.me) || (e.t === "bump" && (e.a === gg.me || e.b === gg.me) && e.power > 7)) {
              haptic(e.t === "wall" ? [30, 20, 30] : 20);
              if (e.t === "wall") driftSfx.wall(e.power);
              else driftSfx.bump(e.power);
              if (now - gg.quipAt > 2500) say("nervous", pick(t.quips.crash));
            } else if (e.t === "reset" && e.id === gg.me) {
              driftSfx.reset();
              haptic(20);
            } else if (e.t === "lap" && e.id === gg.me && e.lap > 0) {
              driftSfx.lap();
            } else if (e.t === "finish" && e.id === gg.me) {
              finishRef.current(e.place);
            }
          }
          R.ev.length = 0;
        }
        // Teach me: call the bends ahead
        if (gg.teach && gg.status === "racing") teachTick(R);
      }
      if (sc && canvas.current) {
        const cv = canvas.current;
        const w = cv.clientWidth;
        const h = cv.clientHeight;
        // resize the 3D view only once the size has settled: while a phone animates into full screen (or its
        // browser bar slides) the size changes every frame, and re-allocating the buffers each frame flickers
        const key = `${Math.round(w)}x${Math.round(h)}`;
        if (cv.dataset.w !== key) {
          if (gg.sizeKey !== key) {
            gg.sizeKey = key;
            gg.sizeAt = now;
          }
          if (!cv.dataset.w || now - gg.sizeAt > 160) {
            cv.dataset.w = key;
            sc.resize(w, h);
          }
        }
        sc.update(R, gg.me, dt);
        // engine, tyres and the music's energy follow the player's car
        const mc = R.cars[gg.me];
        if (mc && gg.status === "ready") {
          gg.engine?.stop();
        } else if (mc) {
          const sp = Math.hypot(mc.vx, mc.vz);
          const inp = gg.status === "racing" && mc.done === null ? playerInput() : null;
          const slide = mc.drifting ? Math.min(1, Math.abs(mc.slip) / 0.6) : Math.max(0, Math.abs(mc.slip) - 0.2) * 1.5;
          if (!gg.engine) gg.engine = new EngineSound();
          gg.engine.update(sp, inp ? inp.throttle : 0, sp > 6 ? slide : 0, mc.boosting, gg.status === "racing" || gg.status === "over", mc.rub > 0.05);
          if (mc.fire && !gg.wasFire) {
            driftSfx.fire();
            setPop({ text: t.fire, good: true, key: now });
            haptic(25);
          }
          gg.wasFire = mc.fire;
          if (mc.boosting && !gg.wasBoost) driftSfx.boost();
          gg.wasBoost = mc.boosting;
          if (now - gg.musicAt > 250) {
            gg.musicAt = now;
            setMusicIntensity(gg.status === "racing" ? Math.min(1, (mc.drifting ? 0.55 : 0.15) + (mc.boosting ? 0.4 : 0) + mc.mult * 0.06) : 0);
          }
        }
        sc.render();
        // automatic quality: while racing, watch the frame time; draw fewer pixels when frames drag, and if
        // that isn't enough step down a quality level (remembered for next time); come back up when it's smooth
        if (gg.status === "racing" && dt > 0 && dt < 0.25 && !gg.noWatch) {
          gg.ft += (dt * 1000 - gg.ft) * 0.05;
          if (gg.ft > 21) {
            gg.slowFor += dt;
            gg.fastFor = 0;
          } else if (gg.ft < 15) {
            gg.fastFor += dt;
            gg.slowFor = 0;
          } else gg.slowFor = gg.fastFor = 0;
          if (gg.slowFor > 1.5) {
            gg.slowFor = 0;
            gg.ft = 16.7;
            // only the resolution changes mid-race (a quality swap recompiles every shader = a freeze), and never
            // far below the screen's own pixels; still too slow there = the next race starts a level lower
            if (sc.ratio > sc.minRatio + 0.01) sc.setRatio(sc.ratio * 0.9);
            else if (gg.q > 0 && !gg.qSaved) {
              gg.qSaved = true;
              saveQuality((gg.q - 1) as Quality);
            }
          } else if (gg.fastFor > 2 && sc.ratio < sc.maxRatio) {
            gg.fastFor = 0;
            sc.setRatio(sc.ratio * 1.12);
          }
        }
      }
      if (now - hudAt > 90) {
        hudAt = now;
        syncRef.current();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Change circuit: a new track and a new 3D world (the old one is thrown away), then a fresh race
   *  unless an online table is starting one. `save` remembers the pick for next time. */
  function sceneOpts() {
    return { phone: window.innerWidth < 640, reduced: g.current.reduced, q: g.current.q };
  }
  const switchCircuit = (id: CircuitId, save: boolean) => {
    const gg = g.current;
    gg.circuit = id;
    gg.T = buildTrack(CIRCUITS[id]);
    setCircuitState(id);
    if (save)
      try {
        localStorage.setItem("gl-drift-circuit", id);
      } catch {
        /* private mode */
      }
    rebuildScene();
    if (save && gg.mode !== "online") begin(gg.mode);
  };
  /** Throw the 3D world away and build it again (new circuit or new quality). */
  function rebuildScene() {
    const gg = g.current;
    if (!gg.scene || !gg.SceneCls || !canvas.current || !gg.T) return;
    gg.scene.dispose();
    gg.scene = null;
    try {
      gg.scene = new gg.SceneCls(canvas.current, gg.T, soloLooks(), sceneOpts());
      delete canvas.current.dataset.w;
      if (gg.mode === "online" && gg.live) {
        gg.lkKey = "";
        applyLooks(gg.live.snap?.lk);
        gg.sceneFor = "online";
      } else gg.sceneFor = "solo";
    } catch {
      setFailed(true);
    }
  }
  const rebuildRef = useRef(rebuildScene);
  rebuildRef.current = rebuildScene;
  const switchCircuitRef = useRef(switchCircuit);
  switchCircuitRef.current = switchCircuit;

  /** Online: draw each seat's car as its driver picked it (mine from my garage), hide empty seats. */
  function applyLooks(lk: number[] | undefined) {
    const gg = g.current;
    if (!gg.scene) return;
    const n = gg.R?.cars.length ?? 8;
    const key = `${n}|${gg.me}|${packPick(gg.pick)}|${(lk ?? []).join(",")}`;
    if (key === gg.lkKey) return;
    const prev = gg.lkKey ? gg.lkKey.split("|")[3].split(",").map(Number) : [];
    const first = !gg.lkKey;
    gg.lkKey = key;
    for (let k = 0; k < 8; k++) {
      const pk = k === gg.me ? gg.pick : (lk && unpackPick(lk[k])) || seatPick(k);
      if (first || k === gg.me || prev[k] !== lk?.[k]) gg.scene.setCarLook(k, lookOf(pk), k < n);
      else gg.scene.setCar(k, lookOf(pk).paint, k < n);
    }
  }
  const applyLooksRef = useRef(applyLooks);
  applyLooksRef.current = applyLooks;

  /** The garage: a new car (body or paint). Before a race it swaps your car on the grid at once. */
  const choosePick = (part: Partial<CarPick>) => {
    const gg = g.current;
    const pk = { ...gg.pick, ...part, ...(gg.one ? { b: 0 } : null) };
    gg.pick = pk;
    setPickState(pk);
    savePick(pk);
    // on the grid, and over a paused race (the Menu's garage): the paint shows on your car at once; the body only
    // changes before a race starts
    if (gg.mode !== "online" && (gg.status === "ready" || gg.paused) && gg.R) {
      if (gg.status === "ready") gg.R.cars[gg.me].spec = SPECS[CAR_BODIES[pk.b]];
      gg.scene?.setCarLook(gg.me, lookOf(pk), true);
      // a bot wearing your new colour gives it up
      const paints = soloPaints();
      for (let k = 0; k < 8; k++) if (k !== gg.me) gg.scene?.setCar(k, paints[k], true);
    }
  };

  const setCnt = (n: number) => {
    g.current.cnt = n;
    setCount(n);
  };

  // each circuit has its own soundtrack
  useEffect(() => {
    setMusicTrack(circuit === "sakura" ? sakuraMusic : driftMusic);
  }, [circuit]);
  useEffect(() => {
    const gg = g.current;
    return () => {
      setMusicTrack(null);
      gg.engine?.stop();
      gg.engine = null;
    };
  }, []);

  const playerInput = (): Input => {
    const gg = g.current;
    const k = gg.keys;
    const p = gg.pads;
    let steer = (k.left || p.left ? 1 : 0) - (k.right || p.right ? 1 : 0);
    let gas = gg.touch ? (k.down ? 0 : 1) : k.up ? 1 : 0;
    const drift = k.drift || p.drift;
    let soft = false;
    // holding the arrow toward a bend at speed asks for a gentle slide (phones and keyboards alike); the
    // Drift button gives the deep, high-scoring one. On phones the car also follows the road by itself
    // and the arrows steer on top of that (thumbs only press on/off buttons).
    const R = gg.R;
    const c = R?.cars[gg.me];
    if (R && c && c.done === null) {
      const S = R.T.S;
      const sp = Math.hypot(c.vx, c.vz);
      const vdir = sp > 3 ? Math.atan2(c.vx, c.vz) : c.h;
      const ahead = S[(c.ti + Math.round(8 + sp * 0.45)) % S.length];
      const bend = wrapA(Math.atan2(ahead.tx, ahead.tz) - vdir);
      if (steer !== 0 && sp > 16 && Math.sign(bend) === steer && Math.abs(bend) > 0.22) soft = true;
      if (gg.touch) {
        // c.off: + = right of travel
        const auto = Math.max(-1, Math.min(1, bend * 1.6 + (c.off / R.T.hw) * 0.5));
        steer = steer !== 0 ? Math.max(-1, Math.min(1, auto * 0.6 + steer * 0.6)) : auto;
        // the automatic gas lifts for a tight bend you're too fast for (unless you're sliding through it)
        const kA = bendAhead(R.T, c.ti, 10 + sp * 1.4);
        if (!c.drifting && !soft && !drift && sp > Math.sqrt(17 / Math.max(1e-4, kA))) gas = 0;
      }
    }
    return { steer, throttle: gas, brake: k.down ? 1 : 0, drift, soft, nitro: k.nitro || p.nitro };
  };

  const teachTick = (R: Race) => {
    const gg = g.current;
    const me = R.cars[gg.me];
    const S = R.T.S;
    const n = S.length;
    let kMax = 0;
    for (let i = 20; i < 70; i += 5) kMax = Math.max(kMax, Math.abs(S[(me.ti + i) % n].k));
    let key = "";
    let text = "";
    if (kMax > 1 / 45 && speedOf(me) > 18) {
      key = `bend${Math.floor(me.dist / 150)}`;
      text = t.teach.bend;
    } else if (kMax < 1 / 400 && me.nitro > 0.5) {
      key = `str${Math.floor(me.dist / 300)}`;
      text = t.teach.straight;
    }
    if (key && key !== gg.lessonKey) {
      gg.lessonKey = key;
      setLesson(text);
      say("think", text);
    }
  };

  const start = () => {
    unlock();
    const gg = g.current;
    if (gg.mode === "online") return;
    if (gg.status === "over") return begin(gg.mode);
    if (gg.status !== "ready") return;
    // phones race in full screen (asked from the tap itself: iPhones have no browser full screen, so
    // the page view would cut the pads off below the screen)
    if (window.matchMedia("(pointer: coarse)").matches) {
      if (!ctl.full) ctl.toggleFull();
      lockLandscape();
    }
    gg.countAt = performance.now();
    gg.acc = 0;
    gg.last = performance.now();
    setStatus("count");
    setCnt(3);
  };
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    if (sceneIn && raceQueued) {
      setRaceQueued(false);
      startRef.current();
    }
  }, [sceneIn, raceQueued]);

  // keyboard
  useEffect(() => {
    const map: Record<string, keyof typeof g.current.keys> = {
      ArrowLeft: "left", a: "left", A: "left",
      ArrowRight: "right", d: "right", D: "right",
      ArrowUp: "up", w: "up", W: "up",
      ArrowDown: "down", s: "down", S: "down",
      " ": "drift", Shift: "nitro", n: "nitro", N: "nitro",
    };
    const down = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Enter" && g.current.status === "ready") {
        startRef.current();
        e.preventDefault();
        return;
      }
      const k = map[e.key];
      if (!k) return;
      if (g.current.status === "ready" && (k === "up" || k === "drift")) startRef.current();
      g.current.keys[k] = true;
      e.preventDefault();
    };
    const up = (e: KeyboardEvent) => {
      const k = map[e.key];
      if (k) g.current.keys[k] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    const blur = () => Object.keys(g.current.keys).forEach((k) => (g.current.keys[k as keyof typeof g.current.keys] = false));
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  const pad = (k: keyof typeof g.current.pads, on: boolean) => (e: RPointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (on) {
      unlock();
      if (g.current.status === "ready") startRef.current();
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        /* not capturable */
      }
    }
    g.current.pads[k] = on;
  };

  const toggleTeach = () => {
    const gg = g.current;
    gg.teach = !gg.teach;
    setTeachOn(gg.teach);
    if (gg.teach) {
      gg.coached = true;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else setLesson(null);
  };

  /* ---------- the menu over a race: the garage with a ✕ back to it (the race waits) ---------- */
  const [peek, setPeek] = useState(false);
  const openPeek = () => {
    const gg = g.current;
    if (gg.mode === "online" || (gg.status !== "racing" && gg.status !== "count")) return begin(gg.mode);
    gg.paused = true;
    gg.pausedAt = performance.now();
    gg.engine?.stop();
    Object.keys(gg.keys).forEach((k) => (gg.keys[k as keyof typeof gg.keys] = false));
    Object.keys(gg.pads).forEach((k) => (gg.pads[k as keyof typeof gg.pads] = false));
    setPeek(true);
  };
  const resume = () => {
    const gg = g.current;
    if (!gg.paused) return setPeek(false);
    const now = performance.now();
    gg.countAt += now - gg.pausedAt;
    gg.last = now;
    gg.acc = 0;
    gg.paused = false;
    setPeek(false);
  };
  /** A garage choice that starts something new: the paused race is dropped first. */
  const leavePeek = () => {
    g.current.paused = false;
    setPeek(false);
  };
  const lastSolo = useRef<Mode>("medium");
  if (mode !== "online") lastSolo.current = mode;
  const pickMode = (md: Mode) => {
    leavePeek();
    if (online && md !== "online") table.leave();
    if (md === "online") table.setProblem(null);
    begin(md);
  };
  // the online card's × goes back to the garage
  useOnlineClose(() => pickMode(lastSolo.current));

  /* ---------- phones play sideways only (Shoaib, 23 Nov 2026) ---------- */
  const [upright, setUpright] = useState(false);
  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)");
    const port = window.matchMedia("(orientation: portrait)");
    const read = () => {
      const u = touch.matches && port.matches;
      const gg = g.current;
      if (u && !gg.upright) {
        gg.engine?.stop();
        Object.keys(gg.keys).forEach((k) => (gg.keys[k as keyof typeof gg.keys] = false));
        Object.keys(gg.pads).forEach((k) => (gg.pads[k as keyof typeof gg.pads] = false));
      }
      gg.upright = u;
      setUpright(u);
    };
    read();
    port.addEventListener("change", read);
    touch.addEventListener("change", read);
    return () => {
      port.removeEventListener("change", read);
      touch.removeEventListener("change", read);
    };
  }, []);
  const playing = status === "count" || status === "racing";

  /* ---------- layout ---------- */
  const phone = size.w > 0 && (size.w < 640 || size.h < 420);
  const short = size.h > 0 && size.h < 430;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const modeLabel = modes.find((m) => m.id === mode)?.label ?? "";
  const circuitName = o.opt.circuit.names[circuit] ?? circuit;
  const czs = COZY[locale];
  // the mini-map: the track outline once, scaled into a 100×100 box
  const T = g.current.T;
  const mapBox = useMemo(() => {
    if (!T) return null;
    const xs = T.S.map((p) => p.x);
    const zs = T.S.map((p) => p.z);
    const x0 = Math.min(...xs);
    const z0 = Math.min(...zs);
    const span = Math.max(Math.max(...xs) - x0, Math.max(...zs) - z0) || 1;
    const k = 88 / span;
    return { k, x0, z0, d: T.S.filter((_, i) => i % 6 === 0).map((p, i) => `${i ? "L" : "M"}${(6 + (p.x - x0) * k).toFixed(1)} ${(6 + (p.z - z0) * k).toFixed(1)}`).join(" ") + "Z" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [T, circuit]);
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: circuitName,
        stamp:
          endPlace && !online ? (
            <b className={s.endPos}>
              {endPlace}
              <small>/8</small>
            </b>
          ) : undefined,
      }),
    [circuitName, endPlace, online],
  );
  const clock = (sec: number) => `${Math.floor(sec / 60)}:${(sec % 60).toFixed(1).padStart(4, "0")}`;
  const lit = hud && hud.combo > 0 ? Math.min(5, hud.mult) : 0;
  const ang = hud ? Math.max(-60, Math.min(60, hud.angle)) : 0;
  const showAngle = !!hud && !phone && !short && status === "racing";
  const garageOn = (status === "ready" && !online) || peek;

  return (
    <GameShell
      locale={locale}
      scene="drift"
      modes={modes}
      mode={mode}
      onMode={(md) => pickMode(md as Mode)}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={online ? onlineEnd : end}
      endSkin={endSkin}
      overlay={online && !onlineEnd ? <OnlineOverlay table={table} locale={locale} game="drift" look={cz.online} /> : undefined}
      help={touch ? t.help : t.helpDesk}
      lesson={teachOn && !online ? lesson : null}
      teach={online ? null : { onClick: toggleTeach, on: teachOn }}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`}>
        <CozyBar
          locale={locale}
          title={gameName("drift", locale)}
          mode={online ? `${circuitName} · ${o.online}` : `${circuitName} · ${modeLabel}`}
          onMenu={online || status === "ready" ? undefined : openPeek}
          ctl={ctl}
        />
        <div ref={wrap} className={`${cz.body} ${s.body}`}>
          <div
            className={s.field}
            data-phone={phone ? "" : undefined}
            data-short={short ? "" : undefined}
            data-touch={touch ? "" : undefined}
            ref={field}
            onContextMenu={(e) => e.preventDefault()}
          >
            <canvas ref={canvas} className={s.canvas} role="img" aria-label={hud ? `${t.cPlace} ${hud.place}/${hud.total}, ${t.lap} ${hud.lap}/${LAPS}` : t.tapStart} />
            {failed && <No3d locale={locale} />}
            {hud && !garageOn && (
              <div className={s.hud} aria-hidden="true">
                <div className={s.pos}>
                  <b>
                    {hud.place}
                    <span>/{hud.total}</span>
                  </b>
                  <small>
                    {t.lap} {hud.lap}/{LAPS} · {clock(hud.time)}
                  </small>
                </div>
                <div className={s.combo} data-fire={hud.fire || (lit >= FIRE_MULT) || undefined} data-off={hud.combo > 0 ? undefined : ""}>
                  <b>{(hud.combo > 0 ? hud.combo : hud.score).toLocaleString(locale)}</b>
                  <span className={s.flames}>
                    {[0, 1, 2, 3, 4].map((k) => (
                      <svg key={k} viewBox="0 0 24 30" data-on={k < lit || undefined}>
                        <path d="M12 2c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 2 2 3 4 3 7 2-3 3-8 2-13z" />
                      </svg>
                    ))}
                  </span>
                  <small>{hud.combo > 0 ? (lit >= FIRE_MULT ? `${t.fire} ×${hud.mult}` : `${t.drift} ×${hud.mult}`) : t.cScore}</small>
                </div>
                {pop && (
                  <div key={pop.key} className={`${s.pop} ${pop.good ? s.good : s.bad}`}>
                    {pop.text}
                  </div>
                )}
                {hud.wrong && <div className={s.wrong}>{t.wrongWay}</div>}
                {!phone && (
                  <ol className={s.board}>
                    {hud.board.map((b) => (
                      <li key={b.id} className={b.id === g.current.me ? s.meRow : undefined}>
                        <i>{(g.current.R?.order.indexOf(b.id) ?? 0) + 1}</i>
                        <u style={{ background: b.color, boxShadow: `0 0 6px ${b.color}88` }} />
                        <span>{b.name}</span>
                        <em>{b.score >= 1000 ? `${(b.score / 1000).toFixed(1)}K` : b.score}</em>
                      </li>
                    ))}
                  </ol>
                )}
                {showAngle && (
                  <svg className={s.angle} viewBox="0 0 300 92">
                    <path className={s.arcBack} d="M24 88 A140 140 0 0 1 276 88" />
                    {ang !== 0 && <path className={s.arcOn} d={`M150 12 A138 138 0 0 ${ang > 0 ? 0 : 1} ${(150 - 138 * Math.sin((ang * Math.PI) / 180)).toFixed(1)} ${(150 - 138 * Math.cos((ang * Math.PI) / 180)).toFixed(1)}`} />}
                    <line className={s.needle} x1="150" y1="150" x2="150" y2="4" style={{ transform: `rotate(${-ang}deg)` }} />
                    <text x="150" y="62">{Math.abs(ang)}°</text>
                  </svg>
                )}
                <div className={s.speed}>
                  <b>
                    {hud.kmh}
                    <small>{t.kmh}</small>
                  </b>
                  <span className={s.nitroRow}>
                    <small>{t.nitro}</small>
                    <span className={s.nitro}>
                      <i style={{ width: `${Math.round(hud.nitro * 100)}%` }} className={hud.boosting ? s.burn : undefined} />
                    </span>
                  </span>
                </div>
                {mapBox && !phone && (
                  <svg className={s.map} viewBox="0 0 100 100">
                    <path d={mapBox.d} />
                    {hud.dots.map((d, i) => (
                      <circle key={i} cx={6 + (d.x - mapBox.x0) * mapBox.k} cy={6 + (d.y - mapBox.z0) * mapBox.k} r={d.me ? 3.6 : 2.4} className={d.me ? s.dotMe : undefined} />
                    ))}
                  </svg>
                )}
              </div>
            )}
            {status === "count" && count > 0 && !peek && (
              <div className={s.count} key={count}>
                {count}
              </div>
            )}
            {status === "racing" && hud && hud.lap === 1 && (g.current.R?.time ?? 9) < 0.9 && <div className={s.count}>{t.go}</div>}
            {garageOn && (
              <Garage
                t={t.garage}
                names={o.opt.circuit.names}
                circuit={circuit}
                onCircuit={(id) => {
                  leavePeek();
                  switchCircuit(id, true);
                }}
                pick={carPick}
                onPick={choosePick}
                diffLabel={czs.howHard}
                diffs={modes.filter((m) => m.id !== "online")}
                diff={mode === "online" ? lastSolo.current : mode}
                onDiff={(md) => pickMode(md as Mode)}
                online={modes.some((m) => m.id === "online") ? { label: o.online, onClick: () => pickMode("online") } : null}
                onRace={() => {
                  if (peek) {
                    leavePeek();
                    begin(g.current.mode);
                  }
                  if (sceneIn) startRef.current();
                  else setRaceQueued(true);
                }}
                loading={sceneIn ? null : loadFrac ?? 0}
                hint={touch ? "" : t.keyStart}
                close={peek ? <MenuClose locale={locale} className={s.gClose} onClose={resume} /> : null}
                one={oneCar}
              />
            )}
            {touch && (status === "racing" || status === "count") && !peek && (
              <div className={s.pads}>
                <div className={s.side}>
                  <button type="button" data-pad="" className={s.pad} aria-label="◀" onPointerDown={pad("left", true)} onPointerUp={pad("left", false)} onPointerCancel={pad("left", false)} onContextMenu={(e) => e.preventDefault()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  </button>
                  <button type="button" data-pad="" className={s.pad} aria-label="▶" onPointerDown={pad("right", true)} onPointerUp={pad("right", false)} onPointerCancel={pad("right", false)} onContextMenu={(e) => e.preventDefault()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
                <div className={s.side}>
                  <button type="button" data-pad="" className={`${s.pad} ${s.drift}`} onPointerDown={pad("drift", true)} onPointerUp={pad("drift", false)} onPointerCancel={pad("drift", false)} onContextMenu={(e) => e.preventDefault()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17c4 0 6-10 10-10h6" /><path d="M17 4l3 3-3 3" /><path d="M4 20h7" /></svg>
                    {t.drift}
                  </button>
                  <button type="button" data-pad="" className={`${s.pad} ${s.boost}`} disabled={!hud || hud.nitro < 0.05} onPointerDown={pad("nitro", true)} onPointerUp={pad("nitro", false)} onPointerCancel={pad("nitro", false)} onContextMenu={(e) => e.preventDefault()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-8z" /></svg>
                    {t.boost}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        {online && (
          <div className={s.dock}>
            <OnlineBar table={table} locale={locale} colors={["#ff3da5", "#3de8ff"]} showTurn={false} />
          </div>
        )}
      </div>
      <Particles ref={particles} />
      {upright && playing && !peek && (
        <TurnSideways locale={locale} name={gameName("drift", locale)} waits={!online} look={{ bg: "linear-gradient(180deg, #0b0820, #1c0f3a 60%, #3a1050)", ink: "#f4f1ff", card: "#140d2b", line: "#ff3da5", font: '"Michroma", system-ui, sans-serif' }} />
      )}
    </GameShell>
  );
}
