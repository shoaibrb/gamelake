"use client";

/**
 * Table Tennis 3D (Neon Club, Nov 2026; its own game since 12 Nov): table tennis seen from behind your paddle, with real
 * bounces, the net, topspin / backspin / sidespin and a Smash meter. Modes: Tour (an endless ladder of
 * rivals with stars and a map, a boss every 5th match) and quick games against Hops on Easy / Medium / Hard.
 * The arcade game (Ping Pong, with 2 players and online) is a separate game in ../pingpong.
 */
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { GameShell, type EndCard } from "../shared/GameShell";
import { gameName } from "@/lib/gameNames";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { TtLiveClient, turnSide, type LiveOut } from "./live";
import {
  PAD_X,
  PAD_Z_MAX,
  PAD_Z_MIN,
  PLAYER_REACH,
  SMASH_FILL,
  STEP,
  STYLES,
  TL,
  clamp,
  coach,
  newMatch,
  rng,
  serve,
  serveFrom,
  tick,
  type Diff,
  type Match,
  type Side,
} from "./engine";
import { isBossLevel, rivalAt, stageOf, tourStars, type Rival } from "./tour";
import {
  CYAN,
  VH,
  VW,
  setVW,
  drawBall,
  drawCoach,
  drawCrowd,
  drawDust,
  drawLasers,
  drawNet,
  drawPaddle,
  makeRoom,
  makeTable,
  proj,
  sparkBurst,
  unproj,
  stepFx,
  type Fx,
} from "./draw";
import { clubMusic, ttSfx } from "./audio";
import { ttStrings } from "./strings";
import s from "./tt.module.css";

export type TTMode = "tour" | "tt-easy" | "tt-medium" | "tt-hard" | "online";
type Status = "ready" | "playing" | "paused" | "over";
type Hud = { you: number; them: number; games: [number, number]; bestOf: number; serving: Side; rally: number; meter: number; armed: boolean; phase: string };
const HOPS: Rival = { id: "penguin", name: "Hops", color: "#FF8A57" };
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
const TOUR_KEY = "gl-tt-tour";
const STARS_KEY = "gl-tt-stars";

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
const diffOf = (m: TTMode, n: number): Diff => (m === "tt-easy" ? "easy" : m === "tt-hard" ? "hard" : m === "tour" ? (n <= 5 ? "easy" : "medium") : "medium");

export function TableTennis({ locale, start = "tt-medium" }: { locale: Locale; start?: TTMode }) {
  const c = chrome(locale);
  const o = onlineStrings[locale];
  const t = ttStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<TTMode>(start);
  const [status, setStatusState] = useState<Status>("ready");
  const [hud, setHud] = useState<Hud | null>(null);
  const [rival, setRival] = useState<Rival>(HOPS);
  const [levelN, setLevelN] = useState(1);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [map, setMap] = useState<{ furthest: number; stars: Record<string, number> } | null>(null);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [desk, setDesk] = useState(false);
  const [touch, setTouch] = useState(false);
  const [full, setFull] = useState(false);
  const [fullTop, setFullTop] = useState(0);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const mapList = useRef<HTMLDivElement>(null);

  // the hall (sign, arena and pad) sets the size and where the game starts on the page
  const hall = useRef<HTMLDivElement>(null);
  const size = useTableSize(hall, true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const reduced = useRef(false);

  const g = useRef({
    m: null as Match | null,
    mode: start as TTMode,
    status: "ready" as Status,
    levelN: 1,
    rival: HOPS as Rival,
    rand: rng(Date.now() >>> 0),
    target: { x: 0, z: -18 },
    keys: { left: false, right: false, up: false, down: false },
    acc: 0,
    last: 0,
    fx: [] as Fx[],
    trail: [] as [number, number][],
    swing: [0, 0],
    netFlash: 0,
    cheer: 0,
    shake: 0,
    music: 0,
    theirPoints: 0,
    finished: false,
    teach: false,
    coached: false,
    coach: null as ReturnType<typeof coach>,
    coachAt: 0,
    lessonStep: 0,
    quipAt: 0,
    swipeY: 0,
    swipeT: 0,
    live: null as TtLiveClient | null,
    liveRound: 0,
  });
  const drag = useRef<{ id: number; x: number; y: number; moved: number; mouse: boolean } | null>(null);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
    g.current.quipAt = performance.now();
  }, []);
  const setStat = (st: Status) => {
    g.current.status = st;
    setStatusState(st);
  };

  const syncHud = () => {
    const m = g.current.m;
    if (!m) return;
    setHud({ you: m.score[0], them: m.score[1], games: [m.games[0], m.games[1]], bestOf: m.bestOf, serving: m.server, rally: m.rally, meter: m.meter, armed: m.armed, phase: m.phase });
  };

  const begin = useCallback(
    (md: TTMode, n?: number) => {
      const gg = g.current;
      gg.mode = md;
      gg.finished = false;
      gg.coached = gg.teach;
      gg.fx = [];
      gg.trail = [];
      gg.theirPoints = 0;
      gg.cheer = 0;
      gg.lessonStep = 0;
      setMode(md);
      setEnd(null);
      setOnlineEnd(null);
      setMap(null);
      gg.live = null;
      gg.liveRound = 0;
      let r = HOPS;
      if (md === "online") {
        // the table starts the round; until then an empty table waits (see the round effect below)
        gg.levelN = 1;
        gg.m = newMatch("medium", STYLES.medium, 1, 0);
        gg.m.remote = true;
        gg.m.phase = "point";
      } else if (md === "tour") {
        const furthest = store<number>(TOUR_KEY) ?? 1;
        const lv = Math.max(1, Math.min(furthest, n ?? furthest));
        gg.levelN = lv;
        const at = rivalAt(lv);
        r = at.rival;
        gg.m = newMatch(diffOf(md, lv), at.style, at.bestOf, 0);
        say("idle", t.tour.blurb[r.id](r.name));
      } else {
        const d = diffOf(md, 1);
        gg.levelN = 1;
        gg.m = newMatch(d, STYLES[d], 1, 0);
        say("idle", pick(t.quips.start));
      }
      gg.rival = r;
      gg.m.pace = gg.teach && md !== "online" ? 0.85 : 1;
      gg.target = { x: 0, z: -18 };
      setRival(r);
      setLevelN(gg.levelN);
      setStat("ready");
      syncHud();
    },
     
    [say, t],
  );

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDesk(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    setProfile(loadProfile());
    begin(start);
    setMusicTrack(clubMusic);
    return () => {
      setMusicTrack(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    // full screen: where the hall starts on screen; on the page: where it starts on the page, so the whole game fits the
    // window when the page is scrolled to the top. Measured again once the frame has moved into (or out of) full screen.
    const check = () => {
      const on = html.classList.contains("gl-full");
      setFull(on);
      const el = hall.current;
      if (el) {
        const top = el.getBoundingClientRect().top;
        setFullTop(Math.max(0, Math.round(on ? top : top + window.scrollY)));
      }
    };
    const later = () => {
      requestAnimationFrame(check);
      setTimeout(check, 250);
    };
    check();
    const mo = new MutationObserver(() => {
      check();
      later();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    // the frame's bar grows a row on phones once its buttons are in: the hall moves down, so measure again
    const frame = hall.current?.closest("[data-player]");
    const ro = frame ? new ResizeObserver(() => check()) : null;
    if (frame && ro) ro.observe(frame);
    window.addEventListener("gl-relayout", check);
    window.addEventListener("resize", check);
    return () => {
      mo.disconnect();
      ro?.disconnect();
      window.removeEventListener("gl-relayout", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  /* ---------- online: a live table, shot by shot (./live.ts) ---------- */
  const beginRef = useRef(begin);
  beginRef.current = begin;
  const table = useTable({
    game: "tabletennis",
    locale,
    onNoOpponent: () => {
      beginRef.current("tt-medium");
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
    game: "tabletennis",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  // a round starts at the table: a fresh match, seen from my end
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || view.round === g.current.liveRound) return;
    const gg = g.current;
    gg.liveRound = view.round;
    gg.live = new TtLiveClient(view.you === 1 ? 1 : 0);
    gg.m = newMatch("medium", STYLES.medium, 1, 0);
    gg.m.remote = true;
    gg.m.phase = "point";
    gg.fx = [];
    gg.trail = [];
    gg.theirPoints = 0;
    gg.target = { x: 0, z: -18 };
    gg.last = performance.now();
    gg.acc = 0;
    setStat("playing");
    syncHud();
    unlock();
    say("happy", o.go);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") {
      const gg = g.current;
      if (gg.m && gg.live?.snap) gg.m.score = gg.live.myScore();
      syncHud();
      setStat("over");
    }
  }, [online, view?.status]);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      beginRef.current("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- the end of a match ----
  const finish = (winner: Side) => {
    const gg = g.current;
    const m = gg.m;
    if (!m || gg.finished || gg.mode === "online") return;
    gg.finished = true;
    setStat("over");
    const won = winner === 0;
    const md = gg.mode;
    const games = m.games[0] + m.games[1];
    const stars = md === "tour" ? tourStars(won, gg.theirPoints, games) : won ? (m.score[1] <= 3 ? 3 : m.score[1] <= 6 ? 2 : 1) : 0;
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won,
      score: m.games[0] * 100 + m.score[0],
      difficulty: `tabletennis-${diffOf(md, gg.levelN)}`,
      daily: null,
      practice: gg.coached,
      secs: Math.round(m.time),
    });
    setProfile({ ...p });
    const n = gg.levelN;
    if (md === "tour" && won) {
      store(TOUR_KEY, Math.max(store<number>(TOUR_KEY) ?? 1, n + 1));
      const all = store<Record<string, number>>(STARS_KEY) ?? {};
      if (!gg.coached && stars > (all[n] ?? 0)) store(STARS_KEY, { ...all, [n]: stars });
    }
    if (won) {
      ttSfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
      say("win", pick(t.quips.yourPoint));
    } else {
      ttSfx.lose();
      say("lost", pick(t.quips.theirPoint));
    }
    const name = gg.rival.name;
    const scoreText = m.bestOf > 1 ? `${m.games[0]}–${m.games[1]}` : `${m.score[0]}–${m.score[1]}`;
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: md === "tour" ? (won ? t.tour.winTitle(name) : t.tour.loseTitle(name)) : won ? t.quickWin : t.quickLose,
          body: `${won ? `${t.winBody} ${md === "tour" ? t.tour.starsHelp : ""}` : t.loseBody}${gg.coached ? ` ${t.teach.practice}` : ""}`,
          stars,
          cells: [
            { label: c.score, value: scoreText },
            { label: t.bestRally, value: String(m.best) },
            md === "tour" ? { label: t.tour.stage(stageOf(n)), value: t.tour.levelN(n) } : { label: name, value: md === "tt-easy" ? c.easy : md === "tt-hard" ? c.hard : c.medium },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest: false,
          primary:
            md === "tour"
              ? won
                ? { label: t.next, onClick: () => begin("tour", n + 1) }
                : { label: t.tryAgain, onClick: () => begin("tour", n) }
              : { label: c.playAgain, onClick: () => begin(md) },
          secondary: md === "tour" && won ? { label: t.replay, onClick: () => begin("tour", n) } : undefined,
        }),
      won ? 900 : 700,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- events: sound, effects, Hops ----
  const onEvents = (m: Match) => {
    const gg = g.current;
    const few = reduced.current;
    const quiet = performance.now() - gg.quipAt < 2000;
    for (const e of m.events) {
      if (e.t === "hit") {
        const [x, y] = proj(e.x, e.y, e.z);
        ttSfx.hit(Math.min(1, e.power / 900), e.smash);
        gg.swing[e.side] = 1;
        sparkBurst(gg.fx, x, y, e.smash ? "#FF7A3E" : e.side === 0 ? CYAN : gg.rival.color, few ? 3 : e.smash ? 16 : 8);
        if (e.side === 0) haptic(e.smash ? [20, 10, 30] : 8);
        if (e.smash) {
          gg.fx.push({ k: "text", x: VW / 2, y: VH * 0.42, life: 0, max: 1, text: pick(t.quips.smash), color: "#FF7A3E", size: 24 });
          gg.fx.push({ k: "flash", x, y, life: 0, max: 0.3, r: 60, color: "#fff" });
          if (!few) gg.shake = 0.3;
        }
        if (m.rally >= 10 && m.rally % 5 === 0) {
          ttSfx.crowd(Math.min(1, m.rally / 20));
          if (!quiet) say("happy", pick(t.quips.longRally));
        }
      } else if (e.t === "bounce") {
        ttSfx.bounce();
        gg.fx.push({ k: "ring", x: e.x, z: e.z, life: 0, max: 0.45, color: e.side === 0 ? CYAN : "#FF3EC8" });
      } else if (e.t === "net") {
        ttSfx.net();
        gg.netFlash = 1;
      } else if (e.t === "point") {
        const mine = e.to === 0;
        if (!mine) gg.theirPoints++;
        const label = e.why === "net" ? t.why.net : e.why === "out" ? t.why.out : e.why === "double" ? t.why.double : t.why.miss;
        gg.fx.push({ k: "text", x: VW / 2, y: VH * 0.5, life: 0, max: 1, text: mine ? `${t.point} · ${label}` : label, color: mine ? "#C8F53B" : "#FF8A9A", size: 16 });
        if (mine) ttSfx.pointWon();
        else ttSfx.pointLost();
        if (m.rally >= 8) ttSfx.crowd(Math.min(1, m.rally / 16));
        say(mine ? "happy" : "nervous", pick(mine ? t.quips.yourPoint : t.quips.theirPoint));
        gg.trail = [];
      } else if (e.t === "game") {
        ttSfx.game();
        if (m.phase !== "over") gg.fx.push({ k: "text", x: VW / 2, y: VH * 0.36, life: 0, max: 1.4, text: t.game, color: "#FFE03E", size: 26 });
      } else if (e.t === "match") {
        const w = e.to;
        setTimeout(() => finishRef.current(w), 600);
      } else if (e.t === "serve") {
        gg.lessonStep = Math.min(gg.lessonStep, 1);
      }
    }
    m.events.length = 0;
  };
  const onEventsRef = useRef(onEvents);
  onEventsRef.current = onEvents;
  const syncRef = useRef(syncHud);
  syncRef.current = syncHud;

  // ---- frame loop ----
  const layers = useRef<{ scale: number; vw: number; room: HTMLCanvasElement | null; table: HTMLCanvasElement | null }>({ scale: 0, vw: 0, room: null, table: null });
  useEffect(() => {
    let raf = 0;
    let hudAt = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const cv = canvas.current;
      const m = gg.m;
      const dt = Math.min(0.05, Math.max(0, (now - (gg.last || now)) / 1000));
      gg.last = now;
      if (!cv) return;
      if (m && gg.status === "playing") {
        // keyboard: glide, and hold ↑ / ↓ for spin
        // keyboard: ←/→ across, ↑/↓ forward and back (a quick ↑ into the ball is a topspin swing)
        const dir = (gg.keys.right ? 1 : 0) - (gg.keys.left ? 1 : 0);
        if (dir) gg.target.x = clamp(gg.target.x + dir * 300 * dt, -110, 110);
        const fwd = (gg.keys.up ? 1 : 0) - (gg.keys.down ? 1 : 0);
        if (fwd) gg.target.z = clamp(gg.target.z + fwd * 700 * dt, PAD_Z_MIN, PAD_Z_MAX);
        else if (!drag.current) gg.target.z += (-18 - gg.target.z) * Math.min(1, dt * 1.5);
        gg.acc += dt;
        const lc = gg.mode === "online" ? gg.live : null;
        if (lc) {
          // what the table says: a new point (score and server), the other player's shot, their paddle
          const sn = lc.snap;
          if (sn) {
            if (sn.ph === "serve" && lc.pts !== sn.pts) {
              lc.pts = sn.pts;
              m.score = lc.myScore();
              serveFrom(m, turnSide(lc.seat, sn.sv));
            }
            const ns = lc.newShot(now);
            if (ns) {
              m.ball = ns.b;
              m.last = 1;
              m.bounces = [ns.bounces, 0];
              m.phase = "rally";
              m.t = 0;
              m.rally++;
              m.events.push({ t: "hit", side: 1, x: ns.b.x, y: ns.b.y, z: ns.b.z, power: Math.hypot(ns.b.vx, ns.b.vz), smash: false, top: ns.b.top, curve: ns.b.curve });
            }
            const fp = lc.farPad(dt);
            m.pads[1].vx = (fp.x - m.pads[1].x) / Math.max(dt, 0.001);
            m.pads[1].x = fp.x;
            m.pads[1].z = fp.z;
            if (sn.ph !== "rally" && sn.ph !== "serve") m.score = lc.myScore();
          }
        }
        let k = 0;
        while (gg.acc >= STEP && k < 10) {
          gg.acc -= STEP;
          k++;
          tick(m, gg.target, gg.rand);
          if (lc) for (const e of m.events) if (e.t === "hit" && e.side === 0 && !(e as { sent?: boolean }).sent) {
            (e as { sent?: boolean }).sent = true;
            lc.hit(now, m.ball);
          }
        }
        if (lc) {
          lc.pump(now, m.pads[0]);
          for (const d of lc.out.splice(0)) sendRef.current({ t: "live", d });
        }
        if (m.events.length) {
          onEventsRef.current(m);
          syncRef.current();
        } else if (now - hudAt > 200) {
          hudAt = now;
          syncRef.current();
        }
        // the crowd and the music build with the rally
        gg.cheer = Math.max(gg.cheer * 0.995, Math.min(1, m.rally / 12));
        const want = Math.min(1, m.rally / 10 + (m.armed ? 0.3 : 0));
        if (Math.abs(want - gg.music) > 0.15) {
          gg.music = want;
          setMusicIntensity(want);
        }
        if (gg.teach && now - gg.coachAt > 100) {
          gg.coachAt = now;
          gg.coach = coach(m);
          if (gg.coach && gg.lessonStep < 2 && now - gg.quipAt > 2500) {
            const text = gg.lessonStep === 0 ? t.teach.move : t.teach.spin;
            gg.lessonStep++;
            setLesson(text);
            say("think", text);
          }
        } else if (!gg.teach) gg.coach = null;
      }

      // ---- draw ----
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const cw = cv.clientWidth;
      if (!cw) return;
      const k = cw / VW;
      const pw = Math.round(cw * dpr);
      const ph = Math.round((cw * VH * dpr) / VW);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      const ctx = cv.getContext("2d")!;
      const L = layers.current;
      if (L.scale !== k * dpr || L.vw !== VW) {
        L.scale = k * dpr;
        L.vw = VW;
        L.room = makeRoom(pw, ph, k * dpr);
        L.table = makeTable(pw, ph, k * dpr);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(L.room!, 0, 0);
      gg.shake = Math.max(0, gg.shake - dt);
      const amp = gg.shake > 0 && !reduced.current ? gg.shake * 10 * k * dpr : 0;
      ctx.setTransform(k * dpr, 0, 0, k * dpr, amp ? (Math.random() - 0.5) * amp : 0, amp ? (Math.random() - 0.5) * amp : 0);
      drawLasers(ctx, now, reduced.current, gg.music);
      drawCrowd(ctx, now, reduced.current, gg.cheer);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(L.table!, 0, 0);
      ctx.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
      if (m) {
        const b = m.ball;
        for (const sd of [0, 1]) gg.swing[sd] = Math.max(0, gg.swing[sd] - dt * 5);
        const farReach = m.style.reach;
        const nearReach = PLAYER_REACH[m.diff];
        if (gg.coach) drawCoach(ctx, gg.coach.x, gg.coach.z, gg.coach.landX, gg.coach.landZ, nearReach, now);
        drawPaddle(ctx, m.pads[1].x, 1, farReach, gg.rival.color, "#1A0A24", gg.swing[1], -m.pads[1].vx / 600);
        // trail
        if (m.phase === "rally" || m.phase === "point") {
          const [bx, by] = proj(b.x, b.y, b.z);
          gg.trail.push([bx, by]);
          if (gg.trail.length > 10) gg.trail.shift();
        } else gg.trail = [];
        const behindNet = b.z > TL / 2;
        if (behindNet) drawBall(ctx, b.x, b.y, b.z, reduced.current ? [] : gg.trail, m.smashing);
        gg.netFlash = Math.max(0, gg.netFlash - dt * 3);
        drawNet(ctx, gg.netFlash);
        if (!behindNet) drawBall(ctx, b.x, b.y, b.z, reduced.current ? [] : gg.trail, m.smashing);
        drawPaddle(ctx, m.pads[0].x, 0, nearReach, CYAN, "#C21E50", gg.swing[0], m.pads[0].vx / 600, m.pads[0].z);
      }
      if (!reduced.current) drawDust(ctx, now, false);
      gg.fx = stepFx(ctx, gg.fx, dt);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- input ----
  const startPlay = () => {
    unlock();
    const gg = g.current;
    if (gg.status === "ready" || gg.status === "paused") {
      setStat("playing");
      gg.last = performance.now();
      gg.acc = 0;
    }
  };
  const doServe = () => {
    const m = g.current.m;
    if (!m || g.current.status !== "playing") return;
    if (m.phase === "serve" && m.server === 0 && serve(m, 0, m.pads[0].x / 76, m.swipe)) ttSfx.serve();
  };
  const doSmash = () => {
    unlock();
    const m = g.current.m;
    if (!m || m.meter < SMASH_FILL || m.armed) return;
    m.armed = true;
    ttSfx.armed();
    haptic([10, 20, 10]);
    syncHud();
  };
  const togglePause = () => {
    const gg = g.current;
    if (gg.mode === "online") return;
    if (gg.status === "playing") setStat("paused");
    else if (gg.status !== "over") startPlay();
  };
  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    gg.teach = !gg.teach;
    setTeachOn(gg.teach);
    if (gg.m) gg.m.pace = gg.teach ? 0.85 : 1;
    if (gg.teach) {
      gg.coached = true;
      gg.lessonStep = 0;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else setLesson(null);
  };
  const openMap = () => {
    if (mode !== "tour") return;
    if (g.current.status === "playing") setStat("paused");
    setMap({ furthest: store<number>(TOUR_KEY) ?? 1, stars: store<Record<string, number>>(STARS_KEY) ?? {} });
  };
  useEffect(() => {
    if (map) mapList.current?.querySelector("[data-current]")?.scrollIntoView({ block: "center" });
  }, [map]);

  /** Screen point (CSS px) → where on the table your paddle should be. */
  const toTable = (clientX: number, clientY: number) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return { x: 0, z: -18 };
    const p = unproj(((clientX - r.left) / r.width) * VW, ((clientY - r.top) / r.width) * VW);
    return { x: clamp(p.x, -PAD_X, PAD_X), z: clamp(p.z, PAD_Z_MIN, PAD_Z_MAX) };
  };
  const onDown = (e: RPointerEvent) => {
    const gg = g.current;
    if (gg.status === "over" || !gg.m || map) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const mouse = e.pointerType === "mouse";
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, mouse };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not capturable */
    }
    if (gg.status !== "playing") startPlay();
    if (mouse) gg.target = toTable(e.clientX, e.clientY);
  };
  const onMove = (e: RPointerEvent) => {
    const gg = g.current;
    const m = gg.m;
    if (!m || gg.status !== "playing") return;
    const d = drag.current;
    if (e.pointerType === "mouse") {
      gg.target = toTable(e.clientX, e.clientY);
      return;
    }
    if (!d || d.id !== e.pointerId) return;
    // a finger moves the paddle like a hand: across, and up / down the screen = forward / back
    const r = canvas.current?.getBoundingClientRect();
    const kk = r ? r.width / VW : 1;
    const [, , pk] = proj(0, 24, gg.target.z);
    const dx = (e.clientX - d.x) / kk / pk;
    const dz = -(e.clientY - d.y) / kk / pk;
    d.moved += Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    gg.target = { x: clamp(gg.target.x + dx * 1.8, -PAD_X, PAD_X), z: clamp(gg.target.z + dz * 1.3, PAD_Z_MIN, PAD_Z_MAX) };
  };
  const onUp = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved < 10 || d.mouse) doServe();
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const gg = g.current;
      const k = e.key;
      if (k === "ArrowLeft" || k === "a" || k === "A") gg.keys.left = true;
      else if (k === "ArrowRight" || k === "d" || k === "D") gg.keys.right = true;
      else if (k === "ArrowUp" || k === "w" || k === "W") gg.keys.up = true;
      else if (k === "ArrowDown") gg.keys.down = true;
      else if (k === "s" || k === "S") doSmash();
      else if (k === " " || k === "Enter") {
        if (tag === "BUTTON" && k !== " ") return;
        if (gg.status === "over") return;
        e.preventDefault();
        if (gg.status !== "playing") startPlay();
        doServe();
        return;
      } else if (k === "p" || k === "P" || k === "Escape") {
        togglePause();
        return;
      } else return;
      if (gg.status === "ready" || gg.status === "paused") startPlay();
      e.preventDefault();
    };
    const up = (e: KeyboardEvent) => {
      const gg = g.current;
      const k = e.key;
      if (k === "ArrowLeft" || k === "a" || k === "A") gg.keys.left = false;
      if (k === "ArrowRight" || k === "d" || k === "D") gg.keys.right = false;
      if (k === "ArrowUp" || k === "w" || k === "W") gg.keys.up = false;
      if (k === "ArrowDown") gg.keys.down = false;
    };
    const blur = () => (g.current.keys = { left: false, right: false, up: false, down: false });
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && g.current.status === "playing") setStat("paused");
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // test hook
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __tt?: () => unknown; __ttMove?: (x: number, z?: number) => void; __ttFill?: () => void; __ttWin?: () => void };
    if (!w.__GL_TEST__) return;
    w.__tt = () => {
      const m = g.current.m;
      return m && { phase: m.phase, score: m.score, games: m.games, server: m.server, last: m.last, rally: m.rally, ball: m.ball, pads: m.pads, meter: m.meter, status: g.current.status, mode: g.current.mode, levelN: g.current.levelN };
    };
    w.__ttMove = (x, z) => (g.current.target = { x, z: z ?? g.current.target.z });
    w.__ttFill = () => {
      if (g.current.m) g.current.m.meter = SMASH_FILL;
    };
    w.__ttWin = () => {
      const m = g.current.m;
      if (m) m.score = [10, 0];
    };
  }, []);

  /* ---------- layout ---------- */
  // The Neon Sign frame (Shoaib picked A of the "Table Tennis 3D: own frame" canvas, 22 Nov 2026): the score hangs over the
  // arena as a neon sign, the arena runs edge to edge (its sides fade into the club wall), and under it the pad: the power
  // tube and Smash, which is also the strip to slide in on a phone so thumbs never cover the table. Phones play upright.
  const phone = size.w > 0 && size.w < 560;
  const hallW = Math.max(280, size.w || 360);
  const signH = phone ? 96 : 116;
  const minPad = phone ? 96 : 76;
  // on a phone's page the site's tab bar covers the bottom, so the game ends above it; on a computer's page a tall header
  // may push the pad a little below the window rather than shrink the arena
  const tabBar = phone && !full ? 76 : 0;
  const availH = full
    ? size.avail - fullTop - 8
    : phone
      ? Math.max(360, size.avail - fullTop - tabBar - 8)
      : Math.max(size.avail * 0.78, size.avail - fullTop - 16);
  const roomH = Math.max(220, availH - signH - minPad - 12);
  // the arena is as wide as the hall; its view widens or narrows (VW) to fill the room, within the camera's limits
  setVW((VH * hallW) / roomH);
  const fieldW = Math.min(hallW, Math.floor((roomH * VW) / VH));
  const fieldH = Math.round((fieldW * VH) / VW);
  // what's left under a tall phone arena goes to the pad: a big slide strip and a big Smash button
  const padH = Math.max(minPad, Math.min(phone ? 230 : 110, availH - signH - fieldH - 12));
  const modes = [
    { id: "tour", label: t.modes.tour },
    { id: "tt-easy", label: c.easy },
    { id: "tt-medium", label: c.medium },
    { id: "tt-hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const meter = hud?.meter ?? 0;
  const ready = meter >= SMASH_FILL;
  const myServe = hud?.serving === 0 && hud.phase === "serve";
  const boss = mode === "tour" && isBossLevel(levelN);
  const oppName = online ? round.nameOf(view?.you === 1 ? 0 : 1) || "—" : rival.name;
  const oppColor = online ? "#ff3ec8" : rival.color;
  const bestOf = hud?.bestOf ?? 1;
  const line = hud && hud.rally >= 3 ? t.rally(hud.rally) : myServe ? (desk ? t.serveYouDesk : t.serveYou) : hud?.phase === "serve" ? t.serveThem : t.tour.vs(oppName);
  // the Tour card on the start card: the next match and who it's against
  const [tourNext, setTourNext] = useState(1);
  useEffect(() => setTourNext(store<number>(TOUR_KEY) ?? 1), [mode, end]);
  const tourSub = `${t.tour.levelN(tourNext)} · ${t.tour.vs(rivalAt(tourNext).rival.name)}`;

  return (
    <GameShell
      locale={locale}
      room={{ id: "tabletennis", title: gameName("tabletennis", locale), board: true, barBelow: !online, sides: [{ id: "tour", sub: tourSub, icon: <path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10" /> }] }}
      scene="tabletennis"
      modes={modes}
      mode={mode}
      onMode={(md) => {
        if (online && md !== "online") table.leave();
        if (md === "online") table.setProblem(null);
        begin(md as TTMode);
      }}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={online ? onlineEnd : end}
      overlay={online && !onlineEnd ? <OnlineOverlay table={table} locale={locale} game="tabletennis" /> : undefined}
      help={online ? t.helpOnline : desk ? t.helpDesk : t.help}
      lesson={teachOn && !online ? lesson : null}
      teach={online ? null : { onClick: toggleTeach, on: teachOn }}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={["#3EE6FF", "#FF3EC8"]} showTurn={false} />
        ) : (
          <button
            type="button"
            className={s.pauseBtn}
            onClick={togglePause}
            disabled={status === "over"}
            aria-label={status === "playing" ? t.pause : t.resume}
            title={status === "playing" ? t.pause : t.resume}
          >
            {status === "playing" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
                <rect x="14" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4 L20 12 L7 20Z" fill="currentColor" />
              </svg>
            )}
          </button>
        )
      }
    >
      <div
        ref={hall}
        className={s.hall}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <div className={s.signRow} style={{ height: signH }}>
          <div className={s.sign} aria-hidden="true">
            <span className={`${s.signSide} ${s.signYou}`}>
              <small>{t.you}</small>
              <b>{hud?.you ?? 0}</b>
            </span>
            <i className={s.colon}>:</i>
            <span className={s.signSide} style={{ ["--c" as string]: oppColor }}>
              <small>{oppName}</small>
              <b>{hud?.them ?? 0}</b>
            </span>
          </div>
          <div className={s.signLine}>
            {mode === "tour" ? (
              <button type="button" className={s.level} onClick={openMap} disabled={!!end} aria-label={t.tour.map}>
                {t.tour.levelN(levelN)}
                {boss && <span className={s.boss}>{t.tour.boss}</span>}
                <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ) : null}
            {bestOf > 1 && (
              <span className={s.dots} aria-label={t.gameOf((hud?.games[0] ?? 0) + (hud?.games[1] ?? 0) + 1, bestOf)}>
                {Array.from({ length: bestOf }, (_, i) => (
                  <i key={i} className={i < (hud?.games[0] ?? 0) ? s.dotYou : i < (hud?.games[0] ?? 0) + (hud?.games[1] ?? 0) ? s.dotThem : undefined} />
                ))}
              </span>
            )}
            <span className={s.state}>{line}</span>
          </div>
        </div>
        <div className={s.field} style={{ width: fieldW, height: fieldH }}>
          <canvas
            ref={canvas}
            className={s.canvas}
            style={{ width: fieldW, height: fieldH }}
            role="img"
            aria-label={`${t.you} ${hud?.you ?? 0} – ${hud?.them ?? 0} ${oppName}`}
          />
          {(status === "ready" || status === "paused") && !map && (
            <button
              type="button"
              className={s.startHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => startPlay()}
            >
              {status === "paused" ? t.paused : desk ? t.serveYouDesk : t.serveYou}
            </button>
          )}
        </div>
        <div className={`${s.pad} ${phone && padH >= 170 ? s.padTall : ""}`} style={{ height: padH, width: Math.min(hallW, Math.max(fieldW, 320)) }}>
          <div className={s.meter}>
            <small>{ready ? t.smashReady : t.power}</small>
            <span className={`${s.tube} ${ready ? s.tubeHot : ""}`} aria-hidden="true">
              {Array.from({ length: SMASH_FILL }, (_, i) => (
                <i key={i} className={i < meter ? s.on : undefined} />
              ))}
            </span>
            <em>{touch ? `⟷ ${t.slide} · ${t.swipeHint}` : t.swipeHint}</em>
          </div>
          <button
            type="button"
            className={`${s.smash} ${ready ? s.smashReady : ""} ${hud?.armed ? s.smashArmed : ""}`}
            onClick={doSmash}
            disabled={!ready || !!end}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" />
            </svg>
            {t.smash}
          </button>
        </div>
        {map && (
          <div className={s.map} role="dialog" aria-label={t.tour.map} onPointerDown={(e) => e.stopPropagation()}>
            <div className={s.mapHead}>
              <b>{t.tour.map}</b>
              <button type="button" className={s.mapClose} onClick={() => setMap(null)} aria-label={t.tour.close}>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div ref={mapList} className={s.mapGrid}>
              {Array.from({ length: map.furthest + 5 }, (_, i) => i + 1).map((n) => {
                const open = n <= map.furthest;
                const st = map.stars[n] ?? 0;
                const rv = rivalAt(n).rival;
                return (
                  <button
                    key={n}
                    type="button"
                    className={`${s.node} ${isBossLevel(n) ? s.nodeBoss : ""} ${n === levelN ? s.nodeNow : ""}`}
                    disabled={!open}
                    data-current={n === levelN ? "" : undefined}
                    onClick={() => {
                      setMap(null);
                      begin("tour", n);
                    }}
                    aria-label={`${t.tour.levelN(n)} ${t.tour.vs(rv.name)}${st ? `, ${st}★` : ""}`}
                  >
                    <span className={s.nodeFace} style={open ? { ["--c" as string]: rv.color } : undefined} aria-hidden="true">
                      {open ? (
                        rv.name.slice(0, 1)
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24">
                          <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
                        </svg>
                      )}
                    </span>
                    <b>{n}</b>
                    <span className={s.nodeName}>{rv.name}</span>
                    <span className={s.nodeStars} aria-hidden="true">
                      {[0, 1, 2].map((k) => (
                        <i key={k} className={k < st ? s.on : undefined}>
                          ★
                        </i>
                      ))}
                    </span>
                    {isBossLevel(n) && <span className={s.nodeTag}>{t.tour.boss}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
