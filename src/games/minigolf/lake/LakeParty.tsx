"use client";

import { myBall as myBallLook } from "./myBall";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../../shared/GameShell";
import { chrome } from "../../shared/gameStrings";
import type { Mood } from "../../shared/Mascot";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../../shared/Online";
import { onlineStrings } from "../../shared/onlineStrings";
import { Particles, type ParticlesHandle } from "../../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../../shared/profile";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../../shared/sfx";
import { useEmbed } from "../../shared/EmbedContext";
import { onlineMode, useOnlineRound } from "../../shared/useOnlineRound";
import { useTable } from "../../shared/useTable";
import { golfStrings, vsParText } from "../strings";
import { courseMusic, golfSfx } from "./audio";
import { bestShot, distField, type Field } from "./brain";
import { ANG, HZ, POW, angOf, heightAt, starsFor, type Hole } from "./engine";
import { courseBest, lookPoint } from "./Lake";
import {
  ARMED,
  PARTY_STROKES,
  advance,
  newParty,
  partySnap,
  shoot as partyShoot,
  playItem as partyUseItem,
  type Party,
  type PartySnap,
  type PItem,
} from "./party";
import type { LakeScene } from "./scene";
import { useBoxSize, useCozy } from "../../shared/cozy/Cozy";
import { GolfBar, GolfStart, HoleSign, ScoreTicket, golfCss as gs, golfEnd, golfLook, golfOnline, golfRoot, useGolfFont, type StartPick } from "../frame/GolfFrame";
import { saveCourse } from "./coursePref";
import { frameStrings } from "../frame/strings";
import { COURSES, courseNames, isCourse, type CourseId } from "./courses";
import { lakeStrings } from "./strings";
import s from "./lake.module.css";

export type PartyKind = "hops" | "online";
const COLORS = ["#ff4f7b", "#20c4a8", "#7c5cff", "#ffb020", "#2f8fff", "#ff7a3d", "#9bd13b", "#e05cd8"];
const BOT_NAMES = ["Hops", "Pip", "Hoot", "Zap", "Pinch", "Dash", "Octo"];
const ICON: Record<PItem, string> = { ghost: "👻", magnet: "🧲", sticky: "🍯", mulligan: "↩️", freeze: "❄️", gust: "🌪️", fog: "🌫️", swap: "🔀", mud: "🟫", tiny: "🤏" };
const HAT: Record<string, string> = { party: "🥳", shades: "🕶️", crown: "👑", snorkel: "🤿", wizard: "🧙" };
/** Online: draw the balls this many ticks behind the newest news, so there are two snapshots to glide between. */
const DELAY = 12;

type Hud = {
  i: number;
  n: number;
  ph: PartySnap["ph"];
  left: number;
  cur: number[];
  tot: number[];
  hole: number[];
  items: PItem[];
  armed: PItem | null;
  done: boolean;
  frozen: boolean;
  mud: boolean;
  tiny: boolean;
  fog: boolean;
  moving: boolean;
};

/** The course on screen: the one picked for a party vs Hops, or the online table's. */
let PCID: CourseId = "lily";
const crs = () => COURSES[PCID].holes;
/** The glow round a ball while an item is on for its putt. */
const ITEM_AURA: Record<string, string> = { ghost: "#b9a8ff", magnet: "#ff6b6b", sticky: "#c8f53b" };

export function LakeParty({ locale, start, onSwitch, course = "lily" }: { locale: Locale; start: PartyKind; onSwitch: (mode: string) => void; course?: CourseId }) {
  const c = chrome(locale);
  const t = golfStrings[locale];
  const lt0 = lakeStrings[locale];
  const [shown, setShown] = useState<CourseId>(start === "online" ? "lily" : course);
  // the course's own name and hole names stand in for Lily Lake's
  const lt = useMemo(() => {
    const nm = courseNames(lt0, shown);
    return { ...lt0, course: nm.course, holes: nm.holes };
  }, [lt0, shown]);
  const pt = lt.party;
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [kind, setKind] = useState<PartyKind>(start);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(pt.help);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [hud, setHud] = useState<Hud | null>(null);
  const [banner, setBanner] = useState<{ big: string; small?: string; key: number } | null>(null);
  /** A Gust blowing across the screen: its direction on screen (degrees). */
  const [gust, setGust] = useState<{ deg: number; key: number } | null>(null);
  const gustTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [ready, setReady] = useState(false);
  const [no3d, setNo3d] = useState(false);
  const [ahead, setAhead] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const [holesOpt, setHolesOpt] = useState(9);

  const ctl = useCozy();
  const full = ctl.full;
  useGolfFont();
  const body = useRef<HTMLDivElement>(null);
  /** The 3D scene's class, loaded after the first paint (three.js never sits in the page's first scripts). */
  const SceneC = useRef<typeof LakeScene | null>(null);
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const tags = useRef<(HTMLDivElement | null)[]>([]);
  const size = useBoxSize(body);
  const scn = useRef<LakeScene | null>(null);

  const g = useRef({
    kind: start as PartyKind,
    sim: null as Party | null,
    t0: 0,
    seat: 0,
    names: [] as string[],
    hats: [] as string[],
    /** Online: snapshots in, newest last; offset = server tick − local tick. */
    buf: [] as PartySnap[],
    offset: 0,
    hasOffset: false,
    liveRound: -1,
    snap: null as PartySnap | null,
    lastEv: 0,
    holeAt: -1,
    sinkAt: [] as number[],
    hole: null as Hole | null,
    field: null as Field | null,
    aim: null as { a: number; p: number } | null,
    manual: false,
    /** The player slid the view away: the camera stays there until their ball moves or they come back. */
    panned: false,
    ahead: false,
    intro: 0,
    glide: 0,
    hudAt: 0,
    last: 0,
    w: 0,
    h: 0,
    finished: false,
  });
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ kind: "aim" | "cam" | "pan"; id: number; x: number; y: number; moved: number; bx: number; by: number } | null>(null);
  const pinch = useRef<{ d: number; dist: number; mx: number; my: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);
  const showBanner = useCallback((big: string, small?: string) => setBanner({ big, small, key: Date.now() + Math.random() }), []);
  const itemName = useCallback((it: PItem) => (it in lt.items ? lt.items[it as keyof typeof lt.items].name : pt.sab[it as keyof typeof pt.sab].name), [lt, pt]);
  const itemInfo = useCallback((it: PItem) => (it in lt.items ? lt.items[it as keyof typeof lt.items].info : pt.sab[it as keyof typeof pt.sab].info), [lt, pt]);
  const nameOf = useCallback((k: number) => (k === g.current.seat ? pt.you : (g.current.names[k] ?? "?")), [pt]);

  /* ---------------- online table ---------------- */
  const table = useTable({
    game: "minigolf",
    locale,
    onNoOpponent: () => {
      startHopsRef.current(holesOpt);
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onLive: (d) => {
      const m = d as PartySnap;
      if (!m || typeof m.t !== "number") return;
      const gg = g.current;
      const localTick = (performance.now() * HZ) / 1000;
      const sample = m.t - localTick;
      // follow the fastest-arriving snapshots (least delay), drift slowly otherwise
      gg.offset = !gg.hasOffset ? sample : sample > gg.offset ? sample : gg.offset + (sample - gg.offset) * 0.02;
      gg.hasOffset = true;
      gg.buf.push(m);
      if (gg.buf.length > 30) gg.buf.shift();
    },
  });
  const online = kind === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "minigolf",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;

  // a round starts at the table
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || view.round === g.current.liveRound) return;
    const gg = g.current;
    gg.liveRound = view.round;
    gg.seat = view.you;
    scn.current?.skinBalls(view.you, myBallLook());
    gg.names = view.seats.map((st) => (st ? (st.bot ? "Hops" : st.name) : "Hops"));
    gg.hats = view.seats.map((st) => (st && !st.bot ? st.hat : "none"));
    gg.buf = [];
    gg.hasOffset = false;
    gg.snap = null;
    gg.lastEv = 0;
    gg.holeAt = -1;
    gg.finished = false;
    setEnd(null);
    say("happy", o.go);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  useEffect(() => {
    if (online && view) {
      g.current.names = view.seats.map((st) => (st ? (st.bot ? "Hops" : st.name) : "Hops"));
      g.current.hats = view.seats.map((st) => (st && !st.bot ? st.hat : "none"));
    }
  }, [online, view]);

  /* ---------------- vs Hops (in the page) ---------------- */
  const startHops = useCallback(
    (holes: number) => {
      const gg = g.current;
      if (gg.kind === "online") table.leave();
      gg.kind = "hops";
      setKind("hops");
      scn.current?.skinBalls(0, myBallLook());
      const n = 4;
      gg.seat = 0;
      gg.names = ["", ...BOT_NAMES.slice(0, n - 1)];
      gg.hats = Array(n).fill("none");
      // a 9-hole course (Canyon Mesas) has no back nine
      holes = Math.min(holes, COURSES[course].holes.length);
      gg.sim = newParty(n, Array.from({ length: holes }, (_, i) => i), (Date.now() >>> 3) & 0x7fffffff, [false, true, true, true], course);
      gg.t0 = performance.now();
      gg.snap = null;
      gg.lastEv = 0;
      gg.holeAt = -1;
      gg.finished = false;
      setHolesOpt(holes);
      setEnd(null);
      say("happy", pt.help);
    },
    [table, say, pt, course],
  );
  const startHopsRef = useRef(startHops);
  startHopsRef.current = startHops;

  /* ---------------- start up ---------------- */
  useEffect(() => {
    setProfile(loadProfile());
    const code = new URLSearchParams(window.location.search).get("table");
    if (start === "online") {
      g.current.kind = "online";
      if (code) void table.join(code.toUpperCase());
    } else startHops(9);
    let cancelled = false;
    const sceneMod = import("./scene");
    const id = window.setTimeout(async () => {
      try {
        SceneC.current = (await sceneMod).LakeScene;
      } catch {
        if (!cancelled) setNo3d(true);
        return;
      }
      if (cancelled || !canvas.current) return;
      try {
        const low = (navigator.hardwareConcurrency ?? 8) <= 3;
        PCID = start === "online" ? "lily" : course;
        scn.current = new SceneC.current(canvas.current, crs(), { low, theme: COURSES[PCID].theme });
        scn.current.skinBalls(g.current.seat, myBallLook());
        setReady(true);
      } catch {
        setNo3d(true);
      }
    }, 30);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      scn.current?.dispose();
      scn.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setMusicTrack(courseMusic(PCID));
    return () => setMusicTrack(null);
  }, []);

  /* ---------------- actions ---------------- */
  const send = table.send;
  const putt = useCallback(
    (a: number, p: number) => {
      const gg = g.current;
      const armed = gg.snap?.my?.armed ?? null;
      unlock();
      golfSfx.putt(p / POW);
      haptic(8);
      gg.aim = null;
      if (gg.kind === "hops" && gg.sim) partyShoot(gg.sim, gg.seat, a, p, armed);
      else send({ t: "live", d: { k: "shot", a: Math.round(a), p: Math.round(p), item: armed } });
    },
    [send],
  );
  const applyItem = useCallback(
    (it: PItem) => {
      const gg = g.current;
      if (gg.kind === "hops" && gg.sim) partyUseItem(gg.sim, gg.seat, it);
      else send({ t: "live", d: { k: "use", item: it } });
      if (ARMED.includes(it)) golfSfx.arm();
      else if (it === "mulligan") golfSfx.mulligan();
      if (!ARMED.includes(it)) showBanner(`${ICON[it]} ${itemName(it)}`, itemInfo(it));
    },
    [send, showBanner, itemName, itemInfo],
  );

  /** Camera: along the hole from my ball (unless turned by hand or looking ahead). */
  const followCam = useCallback((x: number, y: number, snap = false) => {
    const gg = g.current;
    const sc = scn.current;
    const h = gg.hole;
    if (!sc || !h || !gg.field) return;
    const look = lookPoint(h, gg.field, x, y, 10);
    sc.cam.tx = x + (look.x - x) * 0.32;
    sc.cam.ty = y + (look.y - y) * 0.32;
    sc.cam.th = heightAt(h, x, y);
    if (!gg.manual) {
      sc.cam.yaw = Math.atan2(look.y - y, look.x - x);
      sc.cam.pitch = 0.86;
      sc.cam.dist = PCID === "canyon" ? 19 : 15;
    }
    if (snap) sc.snap();
  }, []);

  /** A new hole: the whole hole first, then down to my ball. */
  const onHole = useCallback(
    (i: number, holes: number[], snap: boolean) => {
      const gg = g.current;
      const sc = scn.current;
      const idx = holes[Math.min(i, holes.length - 1)];
      const h = crs()[idx];
      gg.hole = h;
      gg.field = distField(h);
      gg.manual = false;
      gg.panned = false;
      gg.ahead = false;
      setAhead(false);
      sc?.setBoxes(idx, false);
      if (sc) {
        sc.cam.tx = (h.minX + h.maxX) / 2;
        sc.cam.ty = (h.minY + h.maxY) / 2 + 1;
        sc.cam.th = 0;
        sc.cam.yaw = Math.PI / 2;
        sc.cam.pitch = 1.08;
        sc.cam.dist = Math.max(16, Math.max(h.maxY - h.minY, (h.maxX - h.minX) * 1.4) * 1.05);
        if (snap) sc.snap();
      }
      gg.glide = snap ? 0 : performance.now() + 1800;
      gg.intro = performance.now() + 2600;
      showBanner(`${t.hole} ${idx + 1} · ${lt.holes[idx]}`, `${t.par} ${h.par} · ${lt.holeOf(Math.min(i, holes.length - 1) + 1, holes.length)}`);
      // Hops' last line was about the hole before
      if (!snap) say("idle", `${lt.holes[idx]}: ${t.par} ${h.par}`);
    },
    [showBanner, say, t, lt],
  );

  /** Events since the last frame: sounds, banners, Hops' lines. */
  const onEvents = useCallback(
    (sn: PartySnap) => {
      const gg = g.current;
      for (const e of sn.ev) {
        if (e.id <= gg.lastEv) continue;
        gg.lastEv = e.id;
        const mine = e.s === gg.seat;
        const who = nameOf(e.s);
        if (e.e === "shot" && !mine) golfSfx.putt(Math.min(1, Number(e.v) / POW) * 0.6);
        else if (e.e === "cup") {
          golfSfx.cup(mine ? Math.max(0, (gg.hole?.par ?? 3) - Number(e.v)) : 0, mine && e.v === 1);
          if (gg.hole) scn.current?.celebrate(gg.hole.cup.x, gg.hole.cup.y, heightAt(gg.hole, gg.hole.cup.x, gg.hole.cup.y), mine);
          if (mine) {
            const par = gg.hole?.par ?? 3;
            const st = Number(e.v);
            showBanner(t.names[st === 1 ? "ace" : st - par <= -2 ? "eagle" : st - par === -1 ? "birdie" : st === par ? "par" : st - par === 1 ? "bogey" : "worse"], `${t.strokes}: ${st}`);
            say(st <= par ? "win" : "happy", pt.watching);
            haptic([10, 30, 10]);
          } else showBanner(pt.holed(who));
        } else if (e.e === "water") {
          if (mine) {
            if (e.v === "fall") golfSfx.fall();
            else golfSfx.splash();
            say("lost", e.v === "fall" ? lt.fell : t.hop.water);
          }
        } else if (e.e === "knock") {
          golfSfx.block();
          const kb = gg.snap?.b[e.s];
          if (kb && scn.current) scn.current.burst(kb[0], kb[1], kb[2], ["#ffffff", "#ffe14d"], 10, 2.2);
          if (e.to === gg.seat && !mine) showBanner(pt.knocked(who));
        } else if (e.e === "box" && mine) {
          golfSfx.box();
          const it = e.v as PItem;
          showBanner(`${ICON[it]} ${lt.got(itemName(it))}`, itemInfo(it));
        } else if (e.e === "full" && mine) showBanner(lt.bagFull);
        else if (e.e === "use") {
          const it = e.v as PItem;
          if (!mine) {
            golfSfx.arm();
            showBanner(`${ICON[it]} ${e.to !== undefined && it !== "gust" ? pt.usedOn(who, itemName(it), nameOf(e.to)) : pt.used(who, itemName(it))}`);
          }
          if (e.to === gg.seat && it === "freeze") haptic([30, 30, 30]);
          if (it === "gust" && typeof e.to === "number") {
            // show the wind going the way it pushes, as the camera sees it
            const sc = scn.current;
            const cv = canvas.current;
            const hh = gg.hole;
            if (sc && cv && hh) {
              const r = (e.to * Math.PI) / 180;
              const w = cv.clientWidth;
              const ht = cv.clientHeight;
              const p0 = sc.project(hh.cup.x, hh.cup.y, 0, w, ht);
              const p1 = sc.project(hh.cup.x + Math.cos(r) * 3, hh.cup.y + Math.sin(r) * 3, 0, w, ht);
              setGust({ deg: (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI, key: Date.now() });
              if (gustTimer.current) clearTimeout(gustTimer.current);
              gustTimer.current = setTimeout(() => setGust(null), 1600);
            }
          }
        } else if (e.e === "picked" && mine) {
          golfSfx.picked();
          say("idle", lt.picked(PARTY_STROKES));
        }
      }
    },
    [nameOf, showBanner, say, t, lt, pt, itemName, itemInfo],
  );

  /** Hops party finished: the end card (online, the table's round end does it). */
  const finishHops = useCallback(
    (sn: PartySnap) => {
      const gg = g.current;
      if (gg.finished) return;
      gg.finished = true;
      const tot = sn.st.map((r) => r.reduce((a, b) => a + b, 0));
      const mine = tot[gg.seat];
      const place = 1 + tot.filter((v) => v < mine).length;
      const par = sn.holes.reduce((a, i) => a + crs()[i].par, 0);
      const p = profile ?? loadProfile();
      const res = recordGame(p, { won: place === 1, score: Math.max(0, 200 - mine * 4), difficulty: "minigolf-party", daily: null, practice: false });
      setProfile({ ...p });
      golfSfx.win();
      if (place === 1) particles.current?.fireworks();
      say(place === 1 ? "win" : "happy", place === 1 ? pt.won : pt.placeTitle(place));
      setTimeout(
        () =>
          setEnd({
            result: place === 1 ? "won" : "lost",
            title: place === 1 ? pt.won : pt.placeTitle(place),
            body: t.doneBody(mine, par),
            cells: [
              { label: t.strokes, value: String(mine) },
              { label: t.vsPar, value: vsParText(t, mine - par) },
              { label: pt.total, value: pt.place(place) },
            ],
            xp: res.xpGained,
            hats: res.newHats,
            leveled: res.leveledUp,
            primary: { label: c.playAgain, onClick: () => startHops(sn.holes.length) },
            secondary: COURSES[course].holes.length > 9 ? { label: sn.holes.length === 9 ? lt.full : lt.front, onClick: () => startHops(sn.holes.length === 9 ? 18 : 9) } : undefined,
          }),
        1200,
      );
    },
    [profile, say, pt, t, c, lt, startHops, course],
  );

  /* ---------------- the frame loop ---------------- */
  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const gg = g.current;
      const sc = scn.current;
      if (!sc) return;
      const dt = Math.min(50, gg.last ? now - gg.last : 16);
      gg.last = now;
      // the newest news, and the balls to draw
      let sn: PartySnap | null = null;
      let balls: number[][] | null = null;
      let obstacleTick = 0;
      if (gg.kind === "hops" && gg.sim) {
        advance(gg.sim, Math.floor(((now - gg.t0) * HZ) / 1000), 60);
        sn = partySnap(gg.sim, gg.seat, gg.lastEv);
        balls = sn.b;
        obstacleTick = sn.t;
      } else if (gg.kind === "online" && gg.buf.length) {
        sn = gg.buf[gg.buf.length - 1];
        const est = (now * HZ) / 1000 + gg.offset;
        const rt = est - DELAY;
        obstacleTick = est + 6;
        // glide between the two snapshots around the render tick (same hole only)
        let a = gg.buf[0];
        let b = gg.buf[gg.buf.length - 1];
        for (let k = gg.buf.length - 1; k > 0; k--)
          if (gg.buf[k - 1].t <= rt) {
            a = gg.buf[k - 1];
            b = gg.buf[k];
            break;
          }
        if (a.i !== b.i || b.t === a.t) balls = b.b;
        else {
          const f = Math.max(0, Math.min(1, (rt - a.t) / (b.t - a.t)));
          balls = b.b.map((q, k) => {
            const p0 = a.b[k] ?? q;
            return [p0[0] + (q[0] - p0[0]) * f, p0[1] + (q[1] - p0[1]) * f, p0[2] + (q[2] - p0[2]) * f, q[3], q[4]];
          });
        }
      }
      if (!sn || !balls) {
        sc.render(0, now, dt);
        return;
      }
      gg.snap = sn;
      // a table on the other course: build that world, then carry on
      const want = isCourse(sn.c) ? sn.c : "lily";
      if (want !== PCID && canvas.current) {
        PCID = want;
        setMusicTrack(courseMusic(PCID));
        sc.dispose();
        const low = (navigator.hardwareConcurrency ?? 8) <= 3;
        scn.current = new SceneC.current!(canvas.current, crs(), { low, theme: COURSES[PCID].theme });
        scn.current.skinBalls(gg.seat, myBallLook());
        scn.current.setSize(gg.w, gg.h, window.devicePixelRatio || 1);
        setShown(PCID);
        gg.holeAt = -1;
        return;
      }
      if (sn.i !== gg.holeAt && sn.i < sn.holes.length) {
        const first = gg.holeAt < 0;
        gg.holeAt = sn.i;
        onHole(sn.i, sn.holes, first);
      }
      const h = gg.hole;
      if (!h) return;
      onEvents(sn);
      const me = balls[gg.seat];
      const myFlags = me ? me[3] : 2;
      const myDone = (myFlags & 2) !== 0;
      const myMoving = (myFlags & 1) !== 0;
      const fogged = !!sn.my && sn.my.fog > sn.t;
      scn.current?.setCupScale((sn.my?.tiny ?? 0) > sn.t ? 0.55 : 1);
      // camera
      if (gg.intro && now > gg.intro) {
        gg.intro = 0;
        gg.glide = now + 1500;
        if (me) followCam(me[0], me[1]);
      }
      if (!gg.intro && !gg.ahead && me) {
        if (myMoving) {
          gg.panned = false;
          sc.cam.tx += (me[0] - sc.cam.tx) * 0.08;
          sc.cam.ty += (me[1] - sc.cam.ty) * 0.08;
          sc.cam.th = me[2];
        } else if (!myDone && !drag.current && !gg.panned) followCam(me[0], me[1]);
      }
      if (gg.ahead && sn.i + 1 < sn.holes.length) {
        const nx = crs()[sn.holes[sn.i + 1]];
        sc.cam.tx = (nx.minX + nx.maxX) / 2;
        sc.cam.ty = nx.minY + 6;
        sc.cam.th = 0;
      }
      // aim (not in fog)
      if (gg.aim && !myMoving && !myDone && sn.ph === "play" && !fogged && me)
        sc.setAim(h, { x: me[0], y: me[1], a: (gg.aim.a / ANG) * Math.PI * 2, p: gg.aim.p, guide: null, guideLen: 0 });
      else sc.setAim(h, null);
      // when each ball went in (from the first snapshot that shows it holed), for its drop into the cup
      const sinkOf = (k: number) => {
        const holed = (balls[k][3] & 4) !== 0;
        if (!holed) {
          gg.sinkAt[k] = 0;
          return 0;
        }
        if (!gg.sinkAt[k]) gg.sinkAt[k] = now;
        return Math.min(1, (now - gg.sinkAt[k]) / 420);
      };
      sc.setBalls(
        h,
        balls.map((q, k) => ({
          x: q[0],
          y: q[1],
          h: q[2],
          color: COLORS[k % COLORS.length],
          // a holed ball drops into the cup, then isn't drawn
          ring: (q[3] & 4) === 0,
          visible: (q[3] & 4) === 0 || sinkOf(k) < 1,
          sunk: (q[3] & 4) === 0 ? 0 : sinkOf(k),
          ice: (q[3] & 8) !== 0,
          ghost: (q[3] & 16) !== 0,
          aura: (q[3] & 16) !== 0 ? "#b9a8ff" : k === gg.seat && sn.my?.armed ? (ITEM_AURA[sn.my.armed] ?? null) : null,
        })),
      );
      setMusicIntensity(sn.ph === "play" ? 0.4 : 0.15);
      sc.render(obstacleTick, now, now < gg.glide ? dt * 0.3 : dt);
      // name tags over the balls
      balls.forEach((q, k) => {
        const el = tags.current[k];
        if (!el) return;
        const pr = sc.project(q[0], q[1], q[2] + 0.55, gg.w, gg.h);
        const hide = pr.behind || (q[3] & 4) !== 0 || pr.x < -40 || pr.y < -40 || pr.x > gg.w + 40 || pr.y > gg.h + 40;
        el.style.display = hide ? "none" : "block";
        if (!hide) el.style.transform = `translate(${pr.x.toFixed(1)}px, ${pr.y.toFixed(1)}px) translate(-50%, -100%)`;
      });
      // the HUD, a few times a second
      if (now - gg.hudAt > 150) {
        gg.hudAt = now;
        setHud({
          i: Math.min(sn.i, sn.holes.length - 1),
          n: sn.holes.length,
          ph: sn.ph,
          left: Math.max(0, Math.ceil((sn.pe - sn.t) / HZ)),
          cur: balls.map((q) => q[4]),
          tot: sn.st.map((r) => r.reduce((a, b) => a + (b ?? 0), 0)),
          hole: sn.st.map((r) => r[sn!.i] ?? 0),
          items: sn.my?.items ?? [],
          armed: sn.my?.armed ?? null,
          done: myDone,
          frozen: (myFlags & 8) !== 0,
          mud: !!sn.my?.mud,
          tiny: (sn.my?.tiny ?? 0) > sn.t,
          fog: fogged,
          moving: myMoving,
        });
      }
      if (sn.ph === "done" && gg.kind === "hops") finishHops(sn);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ready, onHole, onEvents, followCam, finishHops]);

  /* ---------------- size ---------------- */
  // the course fills the frame's body under the bar, edge to edge
  const fieldW = Math.max(200, size.w);
  const fieldH = Math.max(200, size.h);
  useEffect(() => {
    const sc = scn.current;
    if (!sc || !ready) return;
    g.current.w = fieldW;
    g.current.h = fieldH;
    sc.setSize(fieldW, fieldH, window.devicePixelRatio || 1);
  }, [fieldW, fieldH, ready]);

  /* ---------------- input (as in the solo game) ---------------- */
  const local = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const myBall = () => {
    const gg = g.current;
    const q = gg.snap?.b[gg.seat];
    return q ? { x: q[0], y: q[1], h: q[2], f: q[3] } : null;
  };
  const canPutt = () => {
    const gg = g.current;
    const b = myBall();
    return !!b && gg.snap?.ph === "play" && !(b.f & 1) && !(b.f & 2) && !(b.f & 8) && !gg.ahead;
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const sc = scn.current;
    if (!sc) return;
    const p = local(e);
    if (e.isPrimary) {
      ptrs.current.clear();
      pinch.current = null;
      drag.current = null;
    }
    ptrs.current.set(e.pointerId, p);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not every pointer can be captured */
    }
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: sc.cam.dist, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      if (drag.current?.kind === "aim") g.current.aim = null;
      drag.current = null;
      return;
    }
    const gg = g.current;
    const b = myBall();
    if (gg.intro && b) {
      gg.intro = 0;
      followCam(b.x, b.y, true);
    }
    const bs = b ? sc.project(b.x, b.y, b.h + 0.17, gg.w, gg.h) : null;
    const near = e.pointerType === "mouse" ? 50 : 90;
    if (bs && canPutt() && Math.hypot(p.x - bs.x, p.y - bs.y) < near) {
      drag.current = { kind: "aim", id: e.pointerId, x: p.x, y: p.y, moved: 0, bx: bs.x, by: bs.y };
      unlock();
    } else drag.current = { kind: e.pointerType === "mouse" && (e.button === 2 || e.shiftKey) ? "pan" : "cam", id: e.pointerId, x: p.x, y: p.y, moved: 0, bx: 0, by: 0 };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const sc = scn.current;
    if (!sc || !ptrs.current.has(e.pointerId)) return;
    const p = local(e);
    ptrs.current.set(e.pointerId, p);
    const gg = g.current;
    if (pinch.current && ptrs.current.size >= 2) {
      const [a, b] = [...ptrs.current.values()];
      sc.turn(0, 0, (pinch.current.dist * pinch.current.d) / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)));
      // two fingers moving together slide the view round the course
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      sc.pan(mx - pinch.current.mx, my - pinch.current.my, gg.h);
      pinch.current.mx = mx;
      pinch.current.my = my;
      gg.manual = true;
      gg.panned = true;
      return;
    }
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    const dx = p.x - dr.x;
    const dy = p.y - dr.y;
    dr.moved += Math.abs(dx) + Math.abs(dy);
    if (dr.kind === "pan") {
      sc.pan(dx, dy, gg.h);
      gg.manual = true;
      gg.panned = true;
      dr.x = p.x;
      dr.y = p.y;
      return;
    }
    if (dr.kind === "cam") {
      sc.turn(-dx * 0.008, dy * 0.005);
      gg.manual = true;
      dr.x = p.x;
      dr.y = p.y;
      return;
    }
    const b = myBall();
    if (!b || !canPutt()) {
      gg.aim = null;
      return;
    }
    const fp = sc.pick(p.x, p.y, gg.w, gg.h, b.h);
    const pull = Math.hypot(p.x - dr.bx, p.y - dr.by);
    if (!fp || pull < 10) {
      gg.aim = null;
      return;
    }
    gg.aim = { a: angOf(b.x - fp.x, b.y - fp.y), p: Math.min(1, pull / (0.3 * Math.min(gg.w, gg.h) + 40)) };
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size < 2) pinch.current = null;
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    drag.current = null;
    const gg = g.current;
    if (dr.kind === "aim") {
      const aim = gg.aim;
      if (aim && dr.moved > 24 && aim.p >= 0.06 && canPutt()) putt(aim.a, aim.p * POW);
      gg.aim = null;
    }
  };
  const onCancel = (e: RPointerEvent<HTMLDivElement>) => {
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size < 2) pinch.current = null;
    if (drag.current?.id === e.pointerId) {
      g.current.aim = null;
      drag.current = null;
    }
  };
  const onWheel = (e: React.WheelEvent) => {
    const sc = scn.current;
    if (!sc) return;
    sc.turn(0, 0, sc.cam.dist * Math.exp(e.deltaY * 0.001));
    g.current.manual = true;
  };
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const t0 = (e: TouchEvent) => {
      if (!(e.target instanceof HTMLElement && e.target.closest("button"))) e.preventDefault();
    };
    el.addEventListener("touchstart", t0, { passive: false });
    return () => el.removeEventListener("touchstart", t0);
  }, []);
  // keyboard: arrows aim, Space putts
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key)) return;
      const gg = g.current;
      const b = myBall();
      if (!b || !canPutt() || !gg.hole || !gg.field) return;
      e.preventDefault();
      if (!gg.aim) {
        const look = lookPoint(gg.hole, gg.field, b.x, b.y);
        gg.aim = { a: angOf(look.x - b.x, look.y - b.y), p: 0.45 };
      }
      const step = e.shiftKey ? 2 : 8;
      if (e.key === "ArrowLeft") gg.aim.a = (gg.aim.a + step) % ANG;
      else if (e.key === "ArrowRight") gg.aim.a = (gg.aim.a - step + ANG) % ANG;
      else if (e.key === "ArrowUp") gg.aim.p = Math.min(1, gg.aim.p + 0.03);
      else if (e.key === "ArrowDown") gg.aim.p = Math.max(0.05, gg.aim.p - 0.03);
      else if (e.key === " ") putt(gg.aim.a, gg.aim.p * POW);
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [putt]);

  const lookAhead = () => {
    const gg = g.current;
    gg.ahead = !gg.ahead;
    setAhead(gg.ahead);
    const sc = scn.current;
    if (gg.ahead && sc) {
      sc.cam.pitch = 0.85;
      sc.cam.dist = 22;
      sc.cam.yaw = Math.PI / 2;
    } else gg.manual = false;
  };
  const backToBall = () => {
    const gg = g.current;
    gg.ahead = false;
    gg.manual = false;
    gg.panned = false;
    setAhead(false);
  };

  // test hook
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __party?: unknown };
    if (!w.__GL_TEST__) return;
    w.__party = {
      snap: () => g.current.snap,
      seat: () => g.current.seat,
      putt: (a: number, p: number) => putt(a, p),
      use: (it: PItem) => applyItem(it),
      give: (it: PItem) => g.current.sim?.balls[0].items.push(it),
      best: () => {
        const gg = g.current;
        const b = myBall();
        if (!b || !gg.hole || !gg.field || !gg.snap) return null;
        const cnd = bestShot(gg.hole, gg.field, b.x, b.y, gg.snap.t + 20, { angles: 72, powers: 10, jitter: 7, tries: 1 });
        return { a: cnd.a, p: cnd.p };
      },
      ball: () => {
        const b = myBall();
        return b && scn.current ? scn.current.project(b.x, b.y, b.h + 0.17, g.current.w, g.current.h) : null;
      },
    };
  }, [putt, applyItem]);

  /* ---------------- render ---------------- */
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true },
    { id: "hops", label: pt.vsHops },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const n = hud?.cur.length ?? 0;
  const order = Array.from({ length: n }, (_, k) => k).sort((a, b) => (hud!.tot[a] - hud!.tot[b]) || a - b);
  const seat = g.current.seat;
  const hideField = online && table.phase !== "live";
  const holeIdx = hud ? (g.current.snap?.holes[hud.i] ?? 0) : 0;
  const status = !hud ? "" : hud.frozen ? pt.frozen : hud.fog ? pt.fogged : hud.tiny && !hud.done ? pt.tinyCup : hud.mud && !hud.done ? pt.mudded : hud.done && hud.ph === "play" ? pt.watching : "";

  const f = frameStrings(locale);
  const toMenu = () => {
    if (online) table.leave();
    onSwitch("menu");
  };
  useOnlineClose(toMenu);
  // Menu lays the course map over the party (Shoaib, 22 Nov 2026): ✕ / Escape go back to it; a pick leaves the party first
  const [peek, setPeek] = useState(false);
  const [peekCourse, setPeekCourse] = useState<CourseId>(course);
  const openPeek = () => {
    setPeekCourse(course);
    setPeek(true);
  };
  const pickFromPeek = (m: StartPick) => {
    setPeek(false);
    if (online) table.leave();
    saveCourse(peekCourse);
    onSwitch(m);
  };
  const timeLeft = hud && hud.ph === "play" ? `${Math.floor(hud.left / 60)}:${String(hud.left % 60).padStart(2, "0")}` : "–";
  const sub = `${lt.course} · ${online ? o.online : f.party}`;
  // the end card: everyone's places, from the last snapshot
  const fin = g.current.snap;
  const places = fin
    ? Array.from({ length: fin.st.length }, (_, k) => ({ k, total: fin.st[k].reduce((a, b) => a + b, 0) }))
        .sort((a, b) => a.total - b.total || a.k - b.k)
        .map((x) => ({ name: nameOf(x.k), color: COLORS[x.k % COLORS.length], total: x.total, me: x.k === seat }))
    : undefined;
  const endSkin = golfEnd(locale, { kicker: `${f.party} · ${lt.course}`, places });

  return (
    <GameShell
      locale={locale}
      scene="minigolf"
      modes={modes}
      mode={kind}
      onMode={(m) => {
        if (m === "hops") startHops(holesOpt);
        else if (m === "online") {
          g.current.kind = "online";
          g.current.sim = null;
          g.current.buf = [];
          g.current.snap = null;
          g.current.holeAt = -1;
          setKind("online");
          setEnd(null);
        } else {
          if (online) table.leave();
          onSwitch(m);
        }
      }}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={golfLook}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={online ? onlineEnd : end}
      endSkin={endSkin}
      help={pt.help}
      teach={null}
      overlay={online && !onlineEnd ? <OnlineOverlay table={table} locale={locale} game="minigolf" look={golfOnline} /> : undefined}
      below={online && !full ? <OnlineBar table={table} locale={locale} colors={COLORS} showTurn={false} /> : undefined}
    >
      <div {...ctl.rootProps} className={golfRoot}>
        <GolfBar locale={locale} title="MINI GOLF" sub={sub} onMenu={openPeek} track={lt.course} full={full} onFull={ctl.toggleFull} />
        <div ref={body} className={gs.body}>
        {peek && (
          <GolfStart
            key={peekCourse}
            locale={locale}
            course={peekCourse}
            diff="easy"
            onCourse={setPeekCourse}
            onClose={() => setPeek(false)}
            onPick={pickFromPeek}
            dailyDone={false}
            online={!embedded}
            best={courseBest(peekCourse)}
            stars={(id) => {
              const b = courseBest(id);
              const hs = COURSES[id].holes;
              return b === null ? 0 : starsFor(b, hs.reduce((a, h) => a + h.par, 0), hs.length);
            }}
          />
        )}
        <div
          ref={field}
          className={s.field}
          style={{ height: fieldH, visibility: hideField ? "hidden" : undefined }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onCancel}
          onLostPointerCapture={onCancel}
          onWheel={onWheel}
          onContextMenu={(e) => e.preventDefault()}
        >
          <canvas ref={canvas} className={s.canvas} style={{ width: fieldW, height: fieldH }} role="img" aria-label={`${lt.course}: ${t.hole} ${holeIdx + 1}, ${lt.holes[holeIdx]}`} />
          {!ready && !no3d && <div className={s.loading}>{lt.loading}</div>}
          {no3d && (
            <div className={s.loading}>
              <p>{lt.no3d}</p>
            </div>
          )}
          {ready && hud && (
            <>
              <HoleSign n={hud.i + 1} label={`${t.hole} ${hud.i + 1}/${hud.n}`} line={fieldW >= 560 ? `${lt.holes[holeIdx]} · ${t.par} ${crs()[holeIdx]?.par ?? ""}` : `${t.par} ${crs()[holeIdx]?.par ?? ""}`} />
              <ScoreTicket a={{ label: t.strokes, value: hud.cur[seat] ?? 0 }} b={{ label: f.time, value: timeLeft, hot: hud.ph === "play" && hud.left <= 15 }} />
            </>
          )}
          {/* name tags */}
          {Array.from({ length: n }, (_, k) => (
            <div
              key={k}
              ref={(el) => {
                tags.current[k] = el;
              }}
              className={s.tag}
              style={{ background: COLORS[k % COLORS.length] }}
              aria-hidden="true"
            >
              {HAT[g.current.hats[k]] ?? ""} {nameOf(k)}
            </div>
          ))}
          {ready && hud && (
            <div className={s.board} aria-label={pt.total}>
              {order.map((k) => (
                <span key={k} className={`${s.chip} ${k === seat ? s.me : ""}`}>
                  <i style={{ background: COLORS[k % COLORS.length] }} />
                  {nameOf(k)}
                  <b>{hud.tot[k] + (hud.ph === "play" && !hud.hole[k] ? hud.cur[k] : 0)}</b>
                </span>
              ))}
            </div>
          )}
          {ready && (
            <div className={s.camBtns} onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" className={`${s.camBtn} ${ahead ? s.on : ""}`} onClick={lookAhead} aria-label={lt.lookAhead} title={lt.lookAhead} aria-pressed={ahead}>
                🔭
              </button>
              <button type="button" className={s.camBtn} onClick={backToBall} aria-label={lt.back} title={lt.back}>
                ⟲
              </button>
            </div>
          )}
          {ready && hud && (
            <div className={s.items} onPointerDown={(e) => e.stopPropagation()}>
              {[...new Set(hud.items)].map((it) => {
                const cnt = hud.items.filter((x) => x === it).length;
                return (
                  <button
                    key={it}
                    type="button"
                    className={`${s.slot} ${hud.armed === it ? s.armed : ""}`}
                    onClick={() => applyItem(it)}
                    disabled={hud.done || hud.ph !== "play" || (hud.moving && it !== "freeze" && it !== "gust" && it !== "fog" && it !== "mud" && it !== "tiny")}
                    aria-label={`${itemName(it)}${cnt > 1 ? ` ×${cnt}` : ""}: ${itemInfo(it)}`}
                    title={`${itemName(it)}: ${itemInfo(it)}`}
                  >
                    {ICON[it]}
                    {cnt > 1 && <span className={s.count}>×{cnt}</span>}
                  </button>
                );
              })}
              {Array.from({ length: Math.max(0, 3 - hud.items.length) }, (_, i) => (
                <span key={`e${i}`} className={`${s.slot} ${s.empty}`} aria-hidden="true" />
              ))}
            </div>
          )}
          {hud?.fog && <div className={s.fog} aria-hidden="true" />}
          {gust && (
            <div key={gust.key} className={s.gust} aria-hidden="true">
              <div className={s.gustField} style={{ transform: `rotate(${gust.deg}deg)` }}>
                {Array.from({ length: 13 }, (_, i) => (
                  <i key={i} style={{ top: `${4 + i * 7.5}%`, animationDelay: `${(i * 137) % 400}ms` }} />
                ))}
              </div>
            </div>
          )}
          {status && <div className={s.hint}>{status}</div>}
          {hud && hud.ph === "between" && (
            <div className={s.results} role="status">
              <b>{pt.holeDone}</b>
              {order.map((k) => (
                <span key={k} className={k === seat ? s.me : ""}>
                  <i style={{ background: COLORS[k % COLORS.length] }} />
                  {nameOf(k)}
                  <em>{hud.hole[k]}</em>
                  <strong>{hud.tot[k]}</strong>
                </span>
              ))}
            </div>
          )}
          {banner && (
            <div key={banner.key} className={s.banner} aria-live="polite">
              <b>{banner.big}</b>
              {banner.small && <small>{banner.small}</small>}
            </div>
          )}
        </div>
      </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
