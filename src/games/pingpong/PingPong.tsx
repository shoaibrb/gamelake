"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, tone, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useClassic } from "../shared/Classic";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  BOTS,
  botMove,
  clampPad,
  gamePoint,
  H,
  lineY,
  newBot,
  newGame,
  padY,
  PT,
  R,
  STEP,
  teach,
  tickGame,
  TUNE,
  W,
  type Ball,
  type Bot,
  type Diff,
  type Game,
  type Lesson,
  type Side,
} from "./engine";
import { LiveClient, type LiveOut } from "./live";
import { pingStrings } from "./strings";
import s from "./pingpong.module.css";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { drawLogoContain } from "../shared/sponsorDraw";

type Mode = AnyVsMode;
type Status = "ready" | "playing" | "paused" | "over";

/** Water around the table, in table units: a little at the sides, more past the ends (the ball flies off there). */
const MX = 18;
const MY = 26;
const WW = W + 2 * MX;
const WH = H + 2 * MY;
const LIME = "#C8F53B";
const ORANGE = "#FF8A57";

const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];

/** How the table sits on the screen: turned on its side on a wide screen, upside down for the top seat online. */
type View = { land: boolean; flip: boolean; k: number };
/** The canvas transform for drawing in table units (a, b, c, d, e, f). */
function matrix(v: View): [number, number, number, number, number, number] {
  const k = v.k;
  if (!v.land)
    return v.flip
      ? [-k, 0, 0, -k, (W + MX) * k, (H + MY) * k]
      : [k, 0, 0, k, MX * k, MY * k];
  return v.flip
    ? [0, -k, k, 0, MY * k, (W + MX) * k]
    : [0, k, -k, 0, (H + MY) * k, MX * k];
}
/** Table point → canvas CSS pixel. */
function toPx(v: View, x: number, y: number) {
  const [a, b, c, d, e, f] = matrix(v);
  return { x: a * x + c * y + e, y: b * x + d * y + f };
}
/** Canvas CSS pixel → table point. */
function toWorld(v: View, px: number, py: number) {
  const k = v.k;
  if (!v.land)
    return v.flip
      ? { x: W + MX - px / k, y: H + MY - py / k }
      : { x: px / k - MX, y: py / k - MY };
  return v.flip
    ? { x: W + MX - py / k, y: px / k - MY }
    : { x: py / k - MX, y: H + MY - px / k };
}

type Pop = { x: number; y: number; text: string; life: number; color: string };

export function PingPong({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = pingStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const [status, setStatusState] = useState<Status>("ready");
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [serveTip, setServeTip] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quips.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [desk, setDesk] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [classic, toggleClassic] = useClassic("pingpong");
  const classicRef = useRef(false);
  classicRef.current = classic;
  // the sponsor's logo, printed on each half of the table (gamelake.com only)
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;

  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const reduced = useRef(false);

  /** Everything the frame loop touches lives here, so it never waits on React. */
  const g = useRef({
    mode: "medium" as Mode,
    status: "ready" as Status,
    game: null as Game | null,
    bot: null as Bot | null,
    first: 0 as Side,
    acc: 0,
    last: 0,
    view: { land: false, flip: false, k: 1 } as View,
    /** Keyboard: direction per side (−1, 0, 1 along the table's width) and the glide speed. */
    keys: [0, 0] as [number, number],
    keyHeld: [new Set<string>(), new Set<string>()] as [
      Set<string>,
      Set<string>,
    ],
    keyV: [0, 0],
    prevX: [W / 2, W / 2],
    /** Finger drags: which side each pointer moves, and where it was. */
    drags: new Map<number, { side: Side; x: number; y: number }>(),
    mouseX: null as number | null,
    teach: false,
    coached: false,
    lesson: null as Lesson | null,
    lessonKey: "",
    lessonAt: 0,
    trail: [] as { x: number; y: number }[],
    squash: [0, 0],
    shake: 0,
    pops: [] as Pop[],
    splashPending: false,
    quipAt: 0,
    finished: false,
    fastSaid: false,
    // online
    live: null as LiveClient | null,
    liveLast: 0,
    liveRound: 0,
    liveSc: [0, 0] as [number, number],
    liveBall: null as Ball | null,
    liveOpp: W / 2,
    livePh: "",
    liveRally: 0,
    you: 0 as Side,
    myPad: { x: W / 2, v: 0 },
  });

  const setStat = (st: Status) => {
    g.current.status = st;
    setStatusState(st);
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
    g.current.quipAt = performance.now();
  }, []);

  /** Who sits where: the side a person plays (online: their seat; else the bottom). */
  const mySide = (): Side => (g.current.mode === "online" ? g.current.you : 0);
  const humanSides = (): Side[] =>
    g.current.mode === "2p" ? [0, 1] : [mySide()];

  const begin = useCallback(
    (m: Mode, first: Side = 0) => {
      const gg = g.current;
      gg.mode = m;
      gg.first = first;
      gg.finished = false;
      gg.coached = gg.teach && m !== "2p" && m !== "online";
      gg.lesson = null;
      gg.lessonKey = "";
      gg.trail = [];
      gg.pops = [];
      gg.fastSaid = false;
      gg.splashPending = false;
      gg.drags.clear();
      setMode(m);
      setEnd(null);
      setOnlineEnd(null);
      setScore([0, 0]);
      setTally(readTally(`pingpong-${m}`));
      if (m === "online") {
        gg.game = null;
        gg.live = null;
        gg.liveRound = 0;
        gg.teach = false;
        setTeachOn(false);
        setLesson(null);
        setStat("over");
        setServeTip(null);
        say("idle", o.pickTitle);
        return;
      }
      const diff: Diff = m === "easy" || m === "hard" ? m : "medium";
      const tune = m === "2p" ? TUNE.duel : TUNE[diff];
      // people get a moment to serve; Hops serves quickly
      gg.game = newGame(tune, first, m === "2p" ? [2.2, 2.2] : [3.5, 0.9]);
      gg.bot = m === "2p" ? null : newBot(BOTS[diff], 1);
      gg.view.flip = false;
      setStat("ready");
      setServeTip(null);
      if (gg.teach && m !== "2p") setLesson(t.teach.hello);
      say(
        "idle",
        m === "2p" ? t.serveP(first === 0 ? 1 : 2) : pick(t.quips.start),
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [say, t, v, o],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- online: a live table ----------------------------------------------------------------------
  const table = useTable({
    game: "pingpong",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onLive: (d) => g.current.live?.onMsg(d as LiveOut, performance.now()),
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "pingpong",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("pingpong-online"));
    },
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const liveOn = online && table.phase === "live" && view?.status === "playing";
  const liveOnRef = useRef(false);
  liveOnRef.current = liveOn;

  // a round starts at the table: a fresh view of the live game, from my seat
  useEffect(() => {
    if (
      !online ||
      !view ||
      view.status !== "playing" ||
      view.round === g.current.liveRound
    )
      return;
    const gg = g.current;
    gg.liveRound = view.round;
    gg.you = (view.you === 1 ? 1 : 0) as Side;
    gg.live = new LiveClient(gg.you);
    gg.liveSc = [0, 0];
    gg.liveBall = null;
    gg.view.flip = gg.you === 1;
    gg.myPad = { x: W / 2, v: 0 };
    gg.prevX[gg.you] = W / 2;
    gg.trail = [];
    setScore([0, 0]);
    setStat("playing");
    say("happy", o.go);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view?.status === "over") setStat("over");
  }, [online, view?.status]);

  // ---- setup ------------------------------------------------------------------------------------
  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setDesk(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setProfile(loadProfile());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      begin("online");
      void table.join(code.toUpperCase());
    } else begin("medium");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- the end of a game on this device ---------------------------------------------------------
  const finish = (winner: Side) => {
    const gg = g.current;
    const gm = gg.game;
    if (!gm || gg.finished) return;
    gg.finished = true;
    setStat("over");
    setServeTip(null);
    const m = gg.mode;
    const result: "won" | "lost" = m === "2p" || winner === 0 ? "won" : "lost";
    const r = finishVs("pingpong", m, result, profile, gg.coached);
    setProfile(r.profile);
    setTally(r.tally);
    const sc = gm.score;
    if (result === "won") {
      sfx.win();
      haptic([20, 40, 20, 40, 60]);
      if (!classicRef.current) particles.current?.fireworks();
      if (m !== "2p") say("lost", pick(v.hop.lost));
      else say("happy", winner === 0 ? v.p1Wins : v.p2Wins);
    } else {
      sfx.boom();
      say("win", pick(v.hop.win));
    }
    const title =
      m === "2p"
        ? winner === 0
          ? v.p1Wins
          : v.p2Wins
        : winner === 0
          ? v.youWin
          : v.hopWins;
    const body = m === "2p" ? "" : result === "won" ? v.winBody : v.loseBody;
    const next: Side = gg.first === 0 ? 1 : 0;
    setTimeout(
      () =>
        setEnd({
          result,
          title,
          body: gg.coached ? `${body} ${t.teach.practice}` : body || undefined,
          cells: [
            { label: t.score, value: `${sc[0]}–${sc[1]}` },
            { label: t.longest, value: String(gm.longest) },
            ...(m === "2p"
              ? []
              : [{ label: v.wins, value: String(r.tally.w) }]),
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => begin(m, next) },
        }),
      1000,
    );
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // ---- what happened: sound, juice, Hops ---------------------------------------------------------
  const worldToStage = (x: number, y: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const sg = stage.current?.getBoundingClientRect();
    if (!cv || !sg) return null;
    const p = toPx(g.current.view, x, y);
    return { x: cv.left - sg.left + p.x, y: cv.top - sg.top + p.y };
  };

  const onHit = (
    side: Side,
    speed: number,
    spin: number,
    rally: number,
    x: number,
    maxSpeed: number,
  ) => {
    const gg = g.current;
    const cls = classicRef.current;
    gg.squash[side] = 1;
    if (cls) tone(side === 0 ? 480 : 440, 0.05, { type: "square", vol: 0.08 });
    else {
      sfx.pop(Math.min(10, Math.round((speed - 300) / 40)) - 2);
      if (!reduced.current) {
        const p = worldToStage(x, lineY(side));
        if (p)
          particles.current?.ripple(p.x, p.y, 26, side === 0 ? LIME : ORANGE);
      }
    }
    if (humanSides().includes(side)) haptic(8);
    const now = performance.now();
    const quiet = now - gg.quipAt < 2500;
    if (rally > 0 && rally % 10 === 0) say("happy", pick(t.quips.longRally));
    else if (!quiet && !gg.fastSaid && speed >= maxSpeed * 0.97) {
      gg.fastSaid = true;
      say("nervous", pick(t.quips.fast));
    } else if (!quiet && Math.abs(spin) > 330 && humanSides().includes(side))
      say("think", pick(t.quips.spin));
    if (rally >= 5 && rally % 5 === 0 && !cls)
      gg.pops.push({
        x: W / 2,
        y: H / 2,
        text: t.rally(rally),
        life: 0,
        color: "#FFF8EA",
      });
  };

  /** A point was won (`to`); the score is already updated in `sc`. */
  const onPoint = (to: Side, sc: [number, number]) => {
    const gg = g.current;
    const cls = classicRef.current;
    gg.splashPending = !cls;
    setScore([sc[0], sc[1]]);
    const me = mySide();
    const mine = gg.mode === "2p" ? true : to === me;
    if (cls) tone(mine ? 760 : 160, 0.22, { type: "square", vol: 0.08 });
    else if (mine) sfx.flag();
    else sfx.unflag();
    if (!mine) {
      haptic([30, 30, 50]);
      if (!reduced.current && !cls) gg.shake = 0.25;
    }
    const gp = gamePoint(sc);
    const deuce = sc[0] >= 10 && sc[0] === sc[1];
    if (gg.mode === "online") {
      if (deuce) say("think", t.quips.deuce);
      return;
    }
    if (deuce) say("think", t.quips.deuce);
    else if (gg.mode === "2p")
      say("happy", to === 0 ? t.quips.p1Point : t.quips.p2Point);
    else if (gp === 0) say("nervous", t.quips.yourGamePoint);
    else if (gp === 1) say("happy", t.quips.hopGamePoint);
    else if (to === 0) say("nervous", pick(t.quips.yourPoint));
    else say("happy", pick(t.quips.hopPoint));
  };

  const onHitRef = useRef(onHit);
  onHitRef.current = onHit;
  const onPointRef = useRef(onPoint);
  onPointRef.current = onPoint;

  /** The serve hint under the table. */
  const serveText = (server: Side) => {
    const gg = g.current;
    if (gg.mode === "2p") return t.serveP(server === 0 ? 1 : 2);
    if (gg.mode === "online")
      return server === gg.you
        ? t.serveYou.split(":")[0]
        : t.serveThem(round.nameOf(server) || o.hop);
    if (server === 0) return desk ? t.serveYouDesk : t.serveYou;
    return t.serveHop;
  };
  const serveTextRef = useRef(serveText);
  serveTextRef.current = serveText;

  // ---- "Teach me" ---------------------------------------------------------------------------------
  const toggleTeach = () => {
    unlock();
    const gg = g.current;
    if (gg.mode === "2p" || gg.mode === "online") return;
    const on = !gg.teach;
    gg.teach = on;
    setTeachOn(on);
    gg.lesson = null;
    gg.lessonKey = "";
    if (on) {
      // once a game has been coached it's practice
      gg.coached = true;
      setLesson(t.teach.hello);
      say("think", t.teach.hello);
    } else setLesson(null);
    haptic(4);
  };
  const teachTick = (now: number) => {
    const gg = g.current;
    const gm = gg.game;
    if (!gg.teach || !gm || now - gg.lessonAt < 120) return;
    gg.lessonAt = now;
    const l = teach(gm, 0);
    gg.lesson = l;
    if (!l) return;
    const key = l.kind;
    if (key !== gg.lessonKey && now - gg.quipAt > 1300) {
      gg.lessonKey = key;
      const text = t.teach[l.kind];
      setLesson(text);
      say("think", text);
    }
  };
  const teachTickRef = useRef(teachTick);
  teachTickRef.current = teachTick;

  // ---- the frame loop ---------------------------------------------------------------------------
  useEffect(() => {
    let raf = 0;
    let lastHud = 0;
    let lastTip = "";
    const tip = (text: string | null) => {
      if ((text ?? "") === lastTip) return;
      lastTip = text ?? "";
      setServeTip(text);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const cv = canvas.current;
      const dt = Math.min(0.05, Math.max(0, (now - (gg.last || now)) / 1000));
      gg.last = now;
      if (!cv) return;

      // ---- move the people's paddles (keys glide; drags and the mouse move them directly) ----
      const moveSide = (side: Side, x: number, w: number) => {
        let nx = x;
        const dir = gg.keys[side] * (gg.view.flip ? -1 : 1);
        gg.keyV[side] = dir
          ? Math.min(430, Math.max(200, gg.keyV[side] + 1300 * dt))
          : 0;
        if (dir) nx += dir * gg.keyV[side] * dt;
        return clampPad(nx, w);
      };
      const velocity = (side: Side, x: number) => {
        const vNow = (x - gg.prevX[side]) / Math.max(dt, 0.001);
        gg.prevX[side] = x;
        return vNow;
      };

      if (gg.mode === "online") {
        const live = gg.live;
        if (live && liveOnRef.current) {
          const me = gg.you;
          const w = TUNE.duel.padW[me];
          gg.myPad.x = moveSide(me, gg.mouseX ?? gg.myPad.x, w);
          if (gg.mouseX !== null) gg.mouseX = gg.myPad.x;
          gg.myPad.v = gg.myPad.v * 0.5 + velocity(me, gg.myPad.x) * 0.5;
          // the ball clock runs on real time, even when frames come slowly
          const liveDt = Math.min(
            1000,
            Math.max(0, now - (gg.liveLast || now)),
          );
          gg.liveLast = now;
          const f = live.frame(now, liveDt, gg.myPad.x, gg.myPad.v);
          for (const d of f.send) sendRef.current({ t: "live", d });
          const snap = live.snap;
          gg.liveOpp = f.oppX;
          const prevBall = gg.liveBall;
          gg.liveBall = f.ball;
          if (f.hit !== null && snap)
            onHitRef.current(f.hit, 330, 0, snap.rally + 1, gg.myPad.x, 620);
          // the other player's touch: when the ball turns round near their end
          if (
            f.ball &&
            prevBall &&
            Math.sign(f.ball.vy) !== Math.sign(prevBall.vy) &&
            f.ball.vy !== 0 &&
            prevBall.vy !== 0
          ) {
            const side: Side = f.ball.vy > 0 ? 1 : 0;
            if (side !== me)
              onHitRef.current(
                side,
                Math.hypot(f.ball.vx, f.ball.vy),
                f.ball.s,
                snap?.rally ?? 0,
                f.ball.x,
                620,
              );
          }
          if (snap) {
            if (snap.sc[0] !== gg.liveSc[0] || snap.sc[1] !== gg.liveSc[1]) {
              const to: Side = snap.sc[0] > gg.liveSc[0] ? 0 : 1;
              gg.liveSc = [snap.sc[0], snap.sc[1]];
              onPointRef.current(to, gg.liveSc);
            }
            gg.livePh = snap.ph;
            gg.liveRally = snap.rally;
            tip(snap.ph === "serve" ? serveTextRef.current(snap.sv) : null);
          }
          if (gg.splashPending && f.ball && (f.ball.y > H + 6 || f.ball.y < -6))
            splash(f.ball);
        }
      } else if (gg.status === "playing" && gg.game) {
        const gm = gg.game;
        const pace = gg.teach ? 0.82 : 1;
        for (const side of humanSides()) {
          const w = gm.tune.padW[side];
          const want =
            side === 0 && gg.mode !== "2p" && gg.mouseX !== null
              ? gg.mouseX
              : gm.pads[side].x;
          const x = moveSide(side, want, w);
          if (side === 0 && gg.mouseX !== null) gg.mouseX = x;
          gm.pads[side] = {
            x,
            v: gm.pads[side].v * 0.5 + velocity(side, x) * 0.5,
          };
        }
        if (gg.bot) {
          gm.pads[1] = botMove(
            gg.bot,
            gm.pads[1],
            gm.tune.padW[1],
            gm.ball,
            gm.phase,
            gm.server === 1,
            gm.pads[0],
            dt * pace,
            Math.random,
          );
        }
        gg.acc += dt * pace;
        let n = 0;
        while (gg.acc >= STEP && n < 16) {
          gg.acc -= STEP;
          n++;
          tickGame(gm);
          if (gm.phase === "over") break;
        }
        for (const e of gm.events) {
          if (e.t === "hit")
            onHitRef.current(
              e.side,
              e.speed,
              e.spin,
              e.rally,
              gm.ball.x,
              gm.tune.max,
            );
          else if (e.t === "rail") {
            if (classicRef.current)
              tone(240, 0.035, { type: "square", vol: 0.06 });
            else sfx.tap();
          } else if (e.t === "serve") {
            sfx.tap();
            gg.fastSaid = false;
          } else if (e.t === "point") onPointRef.current(e.to, gm.score);
          else if (e.t === "over") finishRef.current(e.winner);
        }
        gm.events.length = 0;
        if (gg.splashPending && (gm.ball.y > H + 6 || gm.ball.y < -6))
          splash(gm.ball);
        tip(gm.phase === "serve" ? serveTextRef.current(gm.server) : null);
        teachTickRef.current(now);
        if (now - lastHud > 250) lastHud = now;
      } else if (gg.game && gg.status !== "over") {
        tip(null);
      }

      draw(cv, now, dt);
    };

    const splash = (b: Ball) => {
      const gg = g.current;
      gg.splashPending = false;
      if (classicRef.current) return;
      const p = worldToStage(b.x, b.y > H / 2 ? H + 14 : -14);
      if (p) particles.current?.splash(p.x, p.y, reduced.current ? 0.5 : 1);
      sfx.pop(-6);
    };

    const draw = (cv: HTMLCanvasElement, now: number, dt: number) => {
      const gg = g.current;
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const cw = cv.clientWidth;
      const ch = cv.clientHeight;
      if (!cw || !ch) return;
      const pw = Math.round(cw * dpr);
      const ph = Math.round(ch * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
      }
      gg.view.k = gg.view.land ? cw / WH : cw / WW;
      const ctx = cv.getContext("2d")!;
      const cls = classicRef.current;
      const V = gg.view;
      // what to draw: the game on this device, or the live table
      const onl = gg.mode === "online";
      const gm = gg.game;
      let ball: Ball | null = null;
      let pads: [number, number] = [W / 2, W / 2];
      let padW: [number, number] = TUNE.duel.padW;
      let sc: [number, number] = [0, 0];
      let rallyBall = false;
      if (onl) {
        ball = gg.liveBall;
        pads[gg.you] = gg.myPad.x;
        pads[gg.you === 0 ? 1 : 0] = gg.liveOpp;
        sc = gg.liveSc;
        rallyBall = gg.livePh === "rally" || gg.livePh === "point";
      } else if (gm) {
        ball = gm.ball;
        pads = [gm.pads[0].x, gm.pads[1].x];
        padW = gm.tune.padW;
        sc = gm.score;
        rallyBall = gm.phase === "rally" || gm.phase === "point";
      }
      if (gg.status === "over" && onl && !liveOnRef.current) ball = null;

      // trail
      if (ball && rallyBall && !cls && !reduced.current) {
        gg.trail.push({ x: ball.x, y: ball.y });
        if (gg.trail.length > 9) gg.trail.shift();
      } else gg.trail = [];

      gg.shake = Math.max(0, gg.shake - dt);
      const sx = gg.shake > 0 ? (Math.random() - 0.5) * 4 * dpr : 0;
      const sy = gg.shake > 0 ? (Math.random() - 0.5) * 4 * dpr : 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, pw, ph);
      const [a, b, c2, d, e, f] = matrix(V);
      ctx.setTransform(
        a * dpr,
        b * dpr,
        c2 * dpr,
        d * dpr,
        e * dpr + sx,
        f * dpr + sy,
      );

      if (cls) drawClassicTable(ctx);
      else drawLakeTable(ctx, now);

      // big score numbers on each half, upright
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, sx, sy);
      for (const side of [0, 1] as Side[]) {
        const at = toPx(V, W / 2, side === 0 ? H * 0.75 : H * 0.25);
        if (cls)
          drawPixelNumber(ctx, sc[side], at.x, at.y, Math.max(4, V.k * 7));
        else {
          ctx.font = `800 ${Math.round(V.k * 64)}px var(--font-display, system-ui)`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "rgba(255, 248, 234, 0.22)";
          ctx.fillText(String(sc[side]), at.x, at.y);
        }
      }
      // sponsor logo once on each half, between the score and the net, faint enough to keep the ball easy to see
      const logo = logoRef.current;
      if (logo) {
        const box = V.k * 46;
        for (const y of [H * 0.62, H * 0.38]) {
          const at = toPx(V, W / 2, y);
          drawLogoContain(ctx, logo, at.x, at.y, box * 1.6, box, cls ? 0.3 : 0.26);
        }
      }
      ctx.restore();

      // "Teach me": the ball's way to you, the spot and the ghost paddle
      const l =
        gg.teach && !onl && gm && gm.phase !== "over" ? gg.lesson : null;
      if (l) drawLesson(ctx, l, pads[0], padW[0], now, cls);

      // Hops peeks over his end of the table
      if (
        !cls &&
        (gg.mode === "easy" || gg.mode === "medium" || gg.mode === "hard")
      ) {
        // drawn upright, whichever way the table is turned
        const at = toPx(V, pads[1], -20);
        const eye = ball ? toPx(V, ball.x, ball.y) : null;
        ctx.save();
        ctx.setTransform(
          V.k * dpr,
          0,
          0,
          V.k * dpr,
          at.x * dpr + sx,
          at.y * dpr + sy,
        );
        drawHop(
          ctx,
          eye ? { x: (eye.x - at.x) / V.k, y: (eye.y - at.y) / V.k } : null,
          now,
        );
        ctx.restore();
      }

      // paddles
      for (const side of [0, 1] as Side[]) {
        gg.squash[side] = Math.max(0, gg.squash[side] - dt * 5);
        drawPaddle(
          ctx,
          side,
          pads[side],
          padW[side],
          gg.squash[side],
          cls,
          side === (onl ? gg.you : 0) ? LIME : ORANGE,
          gg.mode === "2p",
        );
      }

      // ball
      if (ball) {
        if (!cls)
          gg.trail.forEach((p, i) => {
            ctx.globalAlpha = ((i + 1) / gg.trail.length) * 0.22;
            ctx.fillStyle = "#FFF8EA";
            ctx.beginPath();
            ctx.arc(
              p.x,
              p.y,
              R * (0.5 + (i / gg.trail.length) * 0.5),
              0,
              Math.PI * 2,
            );
            ctx.fill();
          });
        ctx.globalAlpha = 1;
        drawBall(ctx, ball, cls, rallyBall);
      }

      // pops (rally counts)
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gg.pops = gg.pops.filter((p) => (p.life += dt) < 1.1);
      for (const p of gg.pops) {
        const at = toPx(V, p.x, p.y);
        ctx.globalAlpha = Math.min(1, (1.1 - p.life) * 2);
        ctx.font = `800 ${Math.round(V.k * 20)}px var(--font-display, system-ui)`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(6,30,40,0.6)";
        ctx.fillStyle = p.color;
        ctx.strokeText(p.text, at.x, at.y - p.life * 18);
        ctx.fillText(p.text, at.x, at.y - p.life * 18);
      }
      ctx.restore();
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- input ------------------------------------------------------------------------------------
  const startPlay = () => {
    unlock();
    const gg = g.current;
    if (gg.mode === "online") return;
    if (gg.status === "ready" || gg.status === "paused") {
      setStat("playing");
      gg.last = performance.now();
      gg.acc = 0;
    }
  };
  /** Tap / Space: start, or serve when it's a person's serve. */
  const action = (side: Side | null) => {
    const gg = g.current;
    const gm = gg.game;
    if (gg.mode === "online" || !gm) return;
    if (gg.status !== "playing") {
      startPlay();
      return;
    }
    if (
      gm.phase === "serve" &&
      humanSides().includes(gm.server) &&
      (side === null || side === gm.server)
    )
      gm.serveNow = true;
  };
  const togglePause = () => {
    const gg = g.current;
    if (gg.mode === "online") return;
    if (gg.status === "playing") setStat("paused");
    else if (gg.status === "paused" || gg.status === "ready") startPlay();
  };

  const localPoint = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return null;
    return toWorld(g.current.view, e.clientX - r.left, e.clientY - r.top);
  };
  /** Which side a touch at this table point belongs to. */
  const sideAt = (y: number): Side => {
    const gg = g.current;
    if (gg.mode !== "2p") return mySide();
    return y > H / 2 ? 0 : 1;
  };
  const padOf = (side: Side) => {
    const gg = g.current;
    if (gg.mode === "online") return gg.myPad;
    return gg.game?.pads[side] ?? { x: W / 2, v: 0 };
  };
  const setPad = (side: Side, x: number) => {
    const gg = g.current;
    if (gg.mode === "online") {
      gg.myPad.x = clampPad(x, TUNE.duel.padW[side]);
      return;
    }
    const gm = gg.game;
    if (!gm) return;
    gm.pads[side] = { ...gm.pads[side], x: clampPad(x, gm.tune.padW[side]) };
  };

  const onDown = (e: RPointerEvent) => {
    const gg = g.current;
    const p = localPoint(e);
    if (!p) return;
    unlock();
    if (e.pointerType === "mouse") {
      if (gg.mode !== "2p") gg.mouseX = p.x;
      action(null);
      return;
    }
    const side = sideAt(p.y);
    gg.drags.set(e.pointerId, { side, x: p.x, y: p.y });
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not capturable */
    }
    action(gg.mode === "2p" ? side : null);
  };
  const onMove = (e: RPointerEvent) => {
    const gg = g.current;
    const p = localPoint(e);
    if (!p) return;
    if (e.pointerType === "mouse") {
      if (gg.mode !== "2p") gg.mouseX = p.x;
      return;
    }
    const d = gg.drags.get(e.pointerId);
    if (!d) return;
    // the paddle follows the finger's movement, a touch faster, so short drags cross the table
    const dx = p.x - d.x;
    d.x = p.x;
    d.y = p.y;
    if (gg.status !== "playing" && gg.mode !== "online") return;
    setPad(d.side, padOf(d.side).x + dx * 1.35);
  };
  const onUp = (e: RPointerEvent) => {
    g.current.drags.delete(e.pointerId);
  };

  useEffect(() => {
    const isInput = (el: EventTarget | null) => {
      const tag = (el as HTMLElement | null)?.tagName;
      return tag === "INPUT" || tag === "TEXTAREA";
    };
    /** Key → [side, direction]. In 2 players W/S is the left/bottom player and the arrows the other. */
    const map = (k: string): [Side | "any", number] | null => {
      const two = g.current.mode === "2p";
      const lower = k.length === 1 ? k.toLowerCase() : k;
      if (lower === "w" || lower === "a") return [two ? 0 : "any", -1];
      if (lower === "s" || lower === "d") return [two ? 0 : "any", 1];
      if (k === "ArrowUp" || k === "ArrowLeft") return [two ? 1 : "any", -1];
      if (k === "ArrowDown" || k === "ArrowRight") return [two ? 1 : "any", 1];
      return null;
    };
    const apply = () => {
      const gg = g.current;
      for (const side of [0, 1] as Side[]) {
        let dir = 0;
        for (const k of gg.keyHeld[side]) dir += map(k)?.[1] ?? 0;
        gg.keys[side] = Math.sign(dir);
      }
    };
    const down = (e: KeyboardEvent) => {
      if (isInput(e.target)) return;
      const gg = g.current;
      const m = map(e.key);
      if (m) {
        const side = m[0] === "any" ? mySide() : m[0];
        // portrait: up/down keys make no sense along the width, but they still work like left/right
        gg.keyHeld[side].add(e.key);
        gg.mouseX = null;
        apply();
        if (gg.status === "ready" || gg.status === "paused") startPlay();
        e.preventDefault();
      } else if (e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement)?.tagName === "BUTTON" && e.key !== " ")
          return;
        if (gg.status === "over" && gg.mode !== "online") return;
        e.preventDefault();
        action(null);
      } else if (e.key === "p" || e.key === "P" || e.key === "Escape")
        togglePause();
    };
    const up = (e: KeyboardEvent) => {
      const gg = g.current;
      gg.keyHeld[0].delete(e.key);
      gg.keyHeld[1].delete(e.key);
      apply();
    };
    const blur = () => {
      const gg = g.current;
      gg.keyHeld[0].clear();
      gg.keyHeld[1].clear();
      apply();
    };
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

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = () => {
      const gg = g.current;
      if (document.hidden && gg.status === "playing" && gg.mode !== "online")
        setStat("paused");
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __pp?: () => unknown;
      __ppScore?: (a: number, b: number) => void;
    };
    if (!w.__GL_TEST__) return;
    w.__pp = () => {
      const gg = g.current;
      const gm = gg.game;
      return {
        mode: gg.mode,
        status: gg.status,
        phase: gm?.phase,
        score: gm?.score ?? gg.liveSc,
        server: gm?.server,
        ball: gm?.ball ?? gg.liveBall,
        pads: gm?.pads.map((p) => p.x) ?? [gg.myPad.x, gg.liveOpp],
        padW: gm?.tune.padW,
        lesson: gg.lesson,
        view: gg.view,
        live: gg.live
          ? {
              stats: gg.live.stats,
              tau: gg.live.tau,
              delay: gg.live.delay,
              offset: gg.live.offset,
            }
          : null,
        you: gg.you,
      };
    };
    // jump the score (to reach the end screen quickly in tests)
    w.__ppScore = (a, b) => {
      const gm = g.current.game;
      if (!gm) return;
      gm.score = [a, b];
      setScore([a, b]);
    };
  }, []);

  /* ---------- layout ---------- */
  const phone = size.w > 0 && size.w < 560;
  const land = desk && size.w >= 600;
  g.current.view.land = land;
  const reserve = phone ? (online ? 500 : 456) : online ? 420 : 380;
  const avail = Math.max(260, size.avail - reserve);
  const fieldW = land
    ? Math.max(320, Math.floor(Math.min(size.w - 8, 860, (avail * WH) / WW)))
    : Math.max(
        220,
        Math.floor(Math.min(size.w - (phone ? 0 : 8), 460, (avail * WW) / WH)),
      );
  const fieldH = Math.round(land ? (fieldW * WW) / WH : (fieldW * WH) / WW);

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const canTeach = mode !== "2p" && mode !== "online";
  const you = online ? (view?.you === 1 ? 1 : 0) : 0;
  const leftName = online ? t.you : mode === "2p" ? t.p1 : t.you;
  const rightName = online
    ? round.nameOf(you === 0 ? 1 : 0) || "—"
    : mode === "2p"
      ? t.p2
      : t.hop;
  const myScore = score[you];
  const theirScore = score[you === 0 ? 1 : 0];
  const hideField = online && table.phase !== "live";
  const help = online
    ? t.helpOnline
    : mode === "2p"
      ? desk
        ? t.help2pDesk
        : t.help2p
      : desk
        ? t.helpDesk
        : t.help;

  return (
    <GameShell
      locale={locale}
      scene="tictactoe"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        begin(m as Mode, 0);
      }}
      stats={
        <>
          <Stat label={`${leftName} – ${rightName}`}>
            <span className={s.scoreLine}>
              <span className={s.dot} style={{ background: LIME }} />
              {!phone && <span className={s.name}>{leftName}</span>}
              <b>{myScore}</b>
              <span aria-hidden="true">–</span>
              <b>{theirScore}</b>
              {!phone && <span className={s.name}>{rightName}</span>}
              <span className={s.dot} style={{ background: ORANGE }} />
            </span>
          </Stat>
          {mode !== "2p" && !phone && (
            <Stat label={v.wins}>
              <span aria-hidden="true">🏆</span>
              <b>{tally.w}</b>
            </Stat>
          )}
          
          {!online && phone && (
            <button
              type="button"
              className={`${sh.btn} ${s.pill}`}
              onClick={togglePause}
              disabled={status === "over"}
              aria-label={status === "playing" ? t.pause : t.resume}
              title={status === "playing" ? t.pause : t.resume}
            >
              {status === "playing" ? "❚❚" : "▶"}
            </button>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={false}
      end={online ? onlineEnd : end}
      help={help}
      lesson={canTeach && teachOn ? lesson : null}
      teach={canTeach ? { onClick: toggleTeach, on: teachOn } : null}
      overlay={
        online && !onlineEnd ? (
          <OnlineOverlay table={table} locale={locale} game="pingpong" />
        ) : undefined
      }
      classic={{ on: classic, onToggle: toggleClassic, bg: "#111" }}
      below={
        online ? (
          <OnlineBar
            table={table}
            locale={locale}
            colors={you === 0 ? [LIME, ORANGE] : [ORANGE, LIME]}
            showTurn={false}
          />
        ) : phone ? undefined : (
          <div className={sh.controls}>
            
            <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={togglePause}
              disabled={status === "over"}
            >
              {status === "playing" ? `❚❚ ${t.pause}` : `▶ ${t.resume}`}
            </button>
            <button
              type="button"
              className={`${sh.btn} ${s.ctl}`}
              onClick={() => begin(mode, 0)}
            >
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={hideField ? { filter: "blur(8px)" } : undefined}
        aria-hidden={hideField || undefined}
      >
        <div
          className={`${s.field} ${classic ? s.classic : ""}`}
          style={{ width: fieldW, height: fieldH }}
        >
          <canvas
            ref={canvas}
            className={s.canvas}
            style={{ width: fieldW, height: fieldH }}
            role="img"
            aria-label={`${leftName} ${myScore}, ${rightName} ${theirScore}`}
          />
          {(status === "ready" || status === "paused") && !online && (
            <button
              type="button"
              className={s.startHint}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => startPlay()}
            >
              {status === "paused"
                ? t.paused
                : mode === "2p"
                  ? desk
                    ? t.start2pDesk
                    : t.start2p
                  : desk
                    ? t.startDesk
                    : t.start}
            </button>
          )}
          {serveTip && status === "playing" && (
            <span className={`${s.serveTip} ${land ? s.serveTipLand : ""}`}>
              {serveTip}
            </span>
          )}
        </div>
      </div>
      {online && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ================================== drawing (table units) ================================== */

function rrect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** The lake, a few lily pads, and the table floating on it. */
function drawLakeTable(ctx: CanvasRenderingContext2D, now: number) {
  const grd = ctx.createLinearGradient(0, -MY, 0, H + MY);
  grd.addColorStop(0, "#5ED3DB");
  grd.addColorStop(0.5, "#3BBBCB");
  grd.addColorStop(1, "#5ED3DB");
  ctx.fillStyle = grd;
  ctx.fillRect(-MX - 2, -MY - 2, WW + 4, WH + 4);
  // gentle moving ripples on the water
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const y = -MY + ((i * 61 + now * 0.006) % WH);
    const x = ((i * 97) % (W + 20)) - 10;
    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.quadraticCurveTo(x, y - 3, x + 9, y);
    ctx.stroke();
  }
  // lily pads in the corners of the water
  const lily = (x: number, y: number, r: number, rot: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = "#2E9B4F";
    ctx.beginPath();
    ctx.arc(0, 0, r, 0.35, Math.PI * 2 - 0.1);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.fillStyle = "#4DBA5E";
    ctx.beginPath();
    ctx.arc(-r * 0.12, -r * 0.1, r * 0.78, 0.35, Math.PI * 2 - 0.1);
    ctx.lineTo(-r * 0.12, -r * 0.1);
    ctx.fill();
    ctx.restore();
  };
  lily(-6, -20, 15, 0.6);
  lily(W + 8, -8, 11, 2.2);
  lily(W + 4, H + 22, 16, 3.6);
  lily(-8, H + 6, 11, 5.1);

  // the floating table: shadow in the water, a cream rim, the blue-green top
  ctx.fillStyle = "rgba(10, 70, 90, 0.35)";
  rrect(ctx, 5, 7, W, H, 10);
  ctx.fill();
  ctx.fillStyle = "#F3E3C3";
  rrect(ctx, -4, -4, W + 8, H + 8, 12);
  ctx.fill();
  const top = ctx.createLinearGradient(0, 0, W, H);
  top.addColorStop(0, "#1B8C8A");
  top.addColorStop(1, "#136D72");
  ctx.fillStyle = top;
  rrect(ctx, 0, 0, W, H, 8);
  ctx.fill();
  // white lines: the edge and the centre line
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2.5;
  rrect(ctx, 5, 5, W - 10, H - 10, 5);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2, 5);
  ctx.lineTo(W / 2, H - 5);
  ctx.stroke();
  // the net across the middle, with posts sticking out over the water
  ctx.fillStyle = "rgba(4, 40, 48, 0.35)";
  ctx.fillRect(-8, H / 2 + 2, W + 16, 5);
  ctx.fillStyle = "#FFF8EA";
  ctx.fillRect(-8, H / 2 - 3, W + 16, 5);
  ctx.strokeStyle = "rgba(19, 109, 114, 0.45)";
  ctx.lineWidth = 0.8;
  for (let x = -6; x < W + 8; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, H / 2 - 3);
    ctx.lineTo(x, H / 2 + 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#7A4A2A";
  rrect(ctx, -12, H / 2 - 5, 6, 10, 2);
  ctx.fill();
  rrect(ctx, W + 6, H / 2 - 5, 6, 10, 2);
  ctx.fill();
}

function drawClassicTable(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#000";
  ctx.fillRect(-MX - 2, -MY - 2, WW + 4, WH + 4);
  ctx.fillStyle = "#e8e8e8";
  // side walls and the dashed net
  ctx.fillRect(-6, -MY, 4, WH);
  ctx.fillRect(W + 2, -MY, 4, WH);
  for (let x = 2; x < W; x += 16) ctx.fillRect(x, H / 2 - 2, 8, 4);
}

function drawPaddle(
  ctx: CanvasRenderingContext2D,
  side: Side,
  x: number,
  w: number,
  squash: number,
  cls: boolean,
  color: string,
  twoP: boolean,
) {
  const y = padY(side);
  if (cls) {
    ctx.fillStyle = "#e8e8e8";
    ctx.fillRect(x - w / 2, y - PT / 2, w, PT);
    return;
  }
  const sw = w * (1 + 0.1 * squash);
  const sh2 = PT * (1 - 0.3 * squash);
  const out = side === 0 ? 1 : -1;
  // handle towards the player's end
  ctx.fillStyle = "#8A5634";
  rrect(ctx, x - 4, side === 0 ? y : y - 15, 8, 15, 3);
  ctx.fill();
  ctx.fillStyle = "rgba(4, 40, 48, 0.3)";
  rrect(ctx, x - sw / 2 + 2, y - sh2 / 2 + 3 * out + 1, sw, sh2, sh2 / 2);
  ctx.fill();
  ctx.fillStyle = twoP && side === 1 ? ORANGE : color;
  rrect(ctx, x - sw / 2, y - sh2 / 2, sw, sh2, sh2 / 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  rrect(ctx, x - sw / 2 + 4, y - sh2 / 2 + 1.5, sw - 8, 2.4, 1.2);
  ctx.fill();
}

function drawBall(
  ctx: CanvasRenderingContext2D,
  b: Ball,
  cls: boolean,
  moving: boolean,
) {
  if (cls) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(b.x - R, b.y - R, 2 * R, 2 * R);
    return;
  }
  // a little hop over the table: the ball rises between the paddles and its shadow drifts away
  const p = Math.min(1, Math.max(0, (b.y - lineY(1)) / (lineY(0) - lineY(1))));
  const z = moving ? Math.sin(p * Math.PI * 2) ** 2 : 0;
  ctx.fillStyle = "rgba(4, 40, 48, 0.32)";
  ctx.beginPath();
  ctx.ellipse(
    b.x + 2 + z * 5,
    b.y + 3 + z * 6,
    R * 0.95,
    R * 0.75,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  const r = R * (1 + z * 0.16);
  const grd = ctx.createRadialGradient(
    b.x - r * 0.35,
    b.y - r * 0.4,
    r * 0.1,
    b.x,
    b.y,
    r,
  );
  grd.addColorStop(0, "#FFFFFF");
  grd.addColorStop(1, "#F6E7C8");
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(120, 90, 50, 0.35)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

/** Hops' head peeking over his end of the table (drawn around 0, 0), eyes on the ball. */
function drawHop(
  ctx: CanvasRenderingContext2D,
  ball: { x: number; y: number } | null,
  now: number,
) {
  const x = 0;
  const y = 6 + Math.sin(now / 420) * 1.2;
  ctx.fillStyle = "#3E9A3A";
  ctx.beginPath();
  ctx.ellipse(x, y + 3, 19, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#5BC236";
  ctx.beginPath();
  ctx.ellipse(x, y, 18, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const dx of [-9, 9]) {
    ctx.fillStyle = "#5BC236";
    ctx.beginPath();
    ctx.arc(x + dx, y - 7, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFF";
    ctx.beginPath();
    ctx.arc(x + dx, y - 7, 4.6, 0, Math.PI * 2);
    ctx.fill();
    const ax = ball ? Math.max(-1.6, Math.min(1.6, (ball.x - x - dx) / 40)) : 0;
    const ay = ball ? Math.max(-1.2, Math.min(1.6, (ball.y - y) / 120)) : 0;
    ctx.fillStyle = "#14202A";
    ctx.beginPath();
    ctx.arc(x + dx + ax, y - 7 + ay, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "#1E5A22";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y - 1, 6, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
}

function drawLesson(
  ctx: CanvasRenderingContext2D,
  l: Lesson,
  padX: number,
  padW: number,
  now: number,
  cls: boolean,
) {
  const glow = cls ? "#e8e8e8" : "#C8F53B";
  if (l.path.length > 1) {
    ctx.save();
    ctx.setLineDash([3, 6]);
    ctx.lineDashOffset = -now / 40;
    ctx.strokeStyle = cls
      ? "rgba(232,232,232,0.6)"
      : "rgba(255, 248, 234, 0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(l.path[0].x, l.path[0].y);
    for (const p of l.path) ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.restore();
  }
  if (l.land) {
    const pulse = 1 + Math.sin(now / 160) * 0.12;
    ctx.strokeStyle = glow;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(l.land.x, l.land.y, R * 2.2 * pulse, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (l.kind !== "serve") {
    // the ghost paddle where yours should be
    const y = padY(0);
    ctx.save();
    ctx.globalAlpha = 0.5 + Math.sin(now / 200) * 0.15;
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = glow;
    ctx.lineWidth = 2;
    rrect(ctx, l.goX - padW / 2, y - PT / 2, padW, PT, cls ? 0 : PT / 2);
    ctx.stroke();
    ctx.restore();
    if (Math.abs(l.goX - padX) > 8) {
      // an arrow from your paddle to the ghost
      const dir = l.goX > padX ? 1 : -1;
      const ay = y + PT + 6;
      ctx.strokeStyle = glow;
      ctx.fillStyle = glow;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(padX, ay);
      ctx.lineTo(l.goX - dir * 6, ay);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(l.goX, ay);
      ctx.lineTo(l.goX - dir * 8, ay - 5);
      ctx.lineTo(l.goX - dir * 8, ay + 5);
      ctx.fill();
    }
  }
}

/** Chunky 3×5 pixel digits for the classic score. */
const DIGITS: Record<string, string> = {
  "0": "111101101101111",
  "1": "010110010010111",
  "2": "111001111100111",
  "3": "111001111001111",
  "4": "101101111001001",
  "5": "111100111001111",
  "6": "111100111101111",
  "7": "111001001001001",
  "8": "111101111101111",
  "9": "111101111001111",
};
function drawPixelNumber(
  ctx: CanvasRenderingContext2D,
  n: number,
  cx: number,
  cy: number,
  px: number,
) {
  const text = String(n);
  const w = text.length * 4 * px - px;
  let x0 = Math.round(cx - w / 2);
  const y0 = Math.round(cy - 2.5 * px);
  ctx.fillStyle = "rgba(232,232,232,0.85)";
  for (const ch of text) {
    const bits = DIGITS[ch];
    for (let i = 0; i < 15; i++)
      if (bits[i] === "1")
        ctx.fillRect(x0 + (i % 3) * px, y0 + Math.floor(i / 3) * px, px, px);
    x0 += 4 * px;
  }
}
