"use client";

import { takePlayLink } from "../shared/playLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { DROPS, THROWS, Race, Runner, Power } from "./engine";
import { isMuted, isMusicOn, releaseMusic, requestMusic, setMusic, setMusicIntensity, setMusicTrack, setMuted, unlock } from "../shared/sfx";
import { LOOKS, addCoins, buyOrWear, currentLook, item, owned, wallet, type Look, type LookKind } from "./looks";
import { harbourMusic, rooftopMusic, rrSfx } from "./audio";
import { loadRunnerModel } from "./model";
import { loadMocap, type Char } from "./mocap";
/**
 * The motion-captured runners. The boy is needed first (everyone falls back to him); the girl is fetched alongside and waited
 * for only if she's the one you play (until she's in, rivals who'd be her run as the boy). The old procedural runner
 * (runner.bin) only if the boy's file fails.
 */
const loadRunner = () => {
  const girl = loadMocap("girl").catch(() => {});
  const boy = loadMocap("boy").catch(() => loadRunnerModel());
  return currentLook().char === "c-girl" ? Promise.all([boy, girl]) : boy;
};
// start the downloads the moment the game's code arrives (not after the menu has mounted): the menu's runner used to
// show up seconds after the rest
if (typeof window !== "undefined") { loadRunner().catch(() => {}); loadEnvTextures(); }
import { harbourKit, loadEnvTextures, loadHarbourKit } from "./assets";
import { World, type MapId } from "./world";
import { LookIcon } from "./LookIcons";
import m from "./menu.module.css";
import { useTable } from "../shared/useTable";
import { cleanCode, showCode, validCode } from "../shared/tableProtocol";
import { applyAct, makeRace, RoofClient, type Act, type LiveOut, type LiveSnap } from "./live";
import s from "./rooftoprush.module.css";
import { roofStrings, say } from "./strings";
import { loadProfile, recordGame } from "../shared/profile";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { SponsorEndBrand } from "../shared/SponsorMark";
import type { Locale } from "@/lib/i18n";

const COLORS = ["#c8f53b", "#ff6b2c", "#9b6dd6", "#1fd1c1", "#ff7aa8", "#ffd166", "#5b8def", "#ef476f"];
const NAMES = ["You", "Maya", "Leo", "Ana", "Kai", "Zed", "Rio", "Ivy"];
const POWER_COLOR: Record<Power, string> = { speed: "#ffd23a", shield: "#5fe3ff", sticky: "#5ed12f", ice: "#bfefff", double: "#ff7aa8", bread: "#e0a54f", balloon: "#3fb6ff" };
/** The same icons the power-ups have on the roofs, flat for the dock. */
function PowerIcon({ p }: { p: Power }) {
  const c = POWER_COLOR[p];
  return (
    <svg viewBox="-24 -24 48 48" width="30" height="30" aria-hidden="true">
      {p === "speed" && <path d="M4 -20 L-11 1 L-1 1 L-6 20 L12 -3 L2 -3 Z" fill={c} stroke="#7a5200" strokeWidth="1.5" strokeLinejoin="round" />}
      {p === "shield" && <path d="M0 -19 L15 -13 L14 -2 C12 9 6 15 0 19 C-6 15 -12 9 -14 -2 L-15 -13 Z" fill={c} stroke="#fff" strokeWidth="2" />}
      {p === "double" && <g fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M-12 -2 L0 -13 L12 -2" /><path d="M-12 11 L0 0 L12 11" /></g>}
      {p === "sticky" && <g><circle r="13" fill={c} /><circle cx="-5" cy="-5" r="3.5" fill="#b8f58a" /><circle cx="6" cy="4" r="2.5" fill="#b8f58a" /><circle cx="0" cy="-17" r="4" fill="none" stroke="#d0d4d8" strokeWidth="2" /></g>}
      {p === "bread" && <g><path d="M-11 -6 L11 -6 L13 17 L-13 17 Z" fill="#c9a06a" stroke="#7a5a30" strokeWidth="1.5" /><path d="M-11 -6 L-5 -14 L5 -14 L11 -6" fill="#b48a55" /><rect x="-2" y="-21" width="16" height="9" rx="4.5" transform="rotate(-25 6 -16)" fill={c} /></g>}
      {p === "balloon" && <g><ellipse cx="0" cy="-3" rx="13" ry="15" fill={c} /><path d="M-3 12 L3 12 L0 16 Z" fill={c} /><circle cx="-5" cy="-9" r="3.5" fill="#fff" opacity=".8" /><path d="M0 16 Q4 19 0 22" stroke="#9fb3bd" strokeWidth="1.5" fill="none" /></g>}
      {p === "ice" && <g><rect x="-13" y="-13" width="26" height="26" rx="5" fill={c} /><g stroke="#3aa7d8" strokeWidth="2.4" strokeLinecap="round"><path d="M0 -9 V9 M-8 -4.5 L8 4.5 M-8 4.5 L8 -4.5" /></g></g>}
    </svg>
  );
}

type Hud = {
  dist: number; place: number; of: number; coins: number; power: Power | null; target: string | null; targetTrapped: boolean;
  trapped: boolean; wriggle: number; out: boolean; flock: number; board: { name: string; color: string; out: boolean; trapped: boolean; shield: boolean; team: number }[];
  feed: { text: string; color: string; age: number }[]; throwAt: string | null; incoming: boolean; watching: string | null; reach: string | null; mate: string | null; pushedBy: string | null; counterT: number; grabbing: string | null; grabbedBy: string | null; breakTaps: number; team: number; turn: "L" | "R" | null; turnSet: boolean; ev: string | null; over: boolean; sport: number; t: number; fallen: boolean;
};

export default function RooftopRush({ locale = "en" }: { locale?: Locale }) {
  const t = roofStrings[locale];
  // Harbour Docks is in playtest: offered only after opening the page with ?playtest=harbour (remembered for the tab)
  const [playtest] = useState(() => {
    try {
      if (new URLSearchParams(location.search).get("playtest") === "harbour") sessionStorage.setItem("gl-rooftop-playtest", "1");
      return sessionStorage.getItem("gl-rooftop-playtest") === "1";
    } catch { return false; }
  });
  const MAPS: readonly MapId[] = playtest ? ["day", "harbour"] : ["day"];
  // the map (the look; the course and rules are the same): the last one picked
  const [map, setMapState] = useState<MapId>(() => {
    try { return playtest && localStorage.getItem("gl-rooftop-map") === "harbour" ? "harbour" : "day"; } catch { return "day"; }
  });
  const setMap = (m: MapId) => { setMapState(m); try { localStorage.setItem("gl-rooftop-map", m); } catch { /* storage off */ } };
  /** A runner's name as shown: the engine calls you "You". */
  const nm = (n: string) => (n === "You" ? t.you : n);
  const [phase, setPhase] = useState<"menu" | "count" | "run" | "done">("menu");
  const [count, setCount] = useState(3);
  const [runners, setRunners] = useState(6);
  const [duos, setDuos] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [shop, setShop] = useState(false);
  const swipeX = useRef<number | null>(null); // a sideways swipe on the menu's runner switches runner
  const [lookV, setLookV] = useState(0); // bumps to re-read the wallet and look after a purchase
  const [coinsNow, setCoinsNow] = useState(0);
  useEffect(() => { setCoinsNow(wallet()); }, [lookV]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const race = useRef<Race | null>(null);
  const world = useRef<World | null>(null);
  const raf = useRef(0);
  /** Which runner is you (0 offline; your seat at an online table). */
  const meIx = useRef(0);
  /** Online: the table's race on this screen. */
  const client = useRef<RoofClient | null>(null);
  const [online, setOnline] = useState(false);
  const [codeIn, setCodeIn] = useState("");
  /** After an online round: showing the party again (instead of the results). */
  const [partyBack, setPartyBack] = useState(false);
  const startOnline = useRef<(sn: LiveSnap) => void>(() => {});
  const table = useTable({
    game: "rooftop",
    locale,
    onLive: (d) => {
      const m = d as LiveOut;
      if (m.k === "s" && m.st && (!client.current || client.current.matchId !== m.id)) startOnline.current(m);
      client.current?.onMsg(m, performance.now());
    },
  });
  /** The map behind the menu and lobby: the party's when you're in one, else yours. */
  const roomMap: MapId = table.phase !== "idle" && table.view ? (table.view.options.map === "harbour" ? "harbour" : "day") : map;
  // ---- the show room behind the menu, the party lobby and the shop: the real scene, runners standing idle ----
  const [ready, setReady] = useState(false);
  useEffect(() => { Promise.all([loadRunner(), loadEnvTextures()]).catch(() => {}).finally(() => setReady(true)); }, []);
  const stage = useRef<World | null>(null);
  const [kitReady, setKitReady] = useState(() => !!harbourKit());
  useEffect(() => { if (roomMap === "harbour" && !kitReady) void loadHarbourKit().finally(() => setKitReady(true)); }, [roomMap, kitReady]);
  const [narrow, setNarrow] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<LookKind>("hoodie");
  const [pick, setPick] = useState<string | null>(null);
  const spin = useRef(0);
  const spots = useRef<(HTMLElement | null)[]>([]);
  const seatTags = useRef<(HTMLElement | null)[]>([]);
  const teamLbls = useRef<(HTMLElement | null)[]>([]);
  /** What the room shows this frame (kept in a ref so the loop reads the latest without restarting). */
  const showRef = useRef({ mode: "menu" as "menu" | "shop" | "lobby", seats: [] as boolean[], teams: true, you: 0, hoodie: "#c8f53b", look: { shoes: "#f4f4f4", trail: [] as string[], char: "boy" as Char } });
  const sendRef = useRef(table.send);
  const distEl = useRef<HTMLElement | null>(null);
  const flockEl = useRef<HTMLElement | null>(null);
  const fpsEl = useRef<HTMLDivElement | null>(null);
  const [showFps] = useState(() => typeof window !== "undefined" && /[?&]fps=1/.test(window.location.search));
  sendRef.current = table.send;
  // an invite link (?table=CODE) opens the party
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("table");
    if (c && validCode(c)) void table.join(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // a Together link (?play=…): open a party for friends as soon as the table server answers
  useEffect(() => {
    if (table.available !== true || table.phase !== "idle") return;
    if (takePlayLink()) void table.invite(8, { mode: "duos" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  /** Do something: at once on your screen; online it also goes to the table. */
  // the game's sponsor (gamelake.com only): its logo goes on the spinning billboards and the end card
  const sponsorImg = useSponsorLogoImage();
  const sponsorRef = useRef<HTMLImageElement | null>(null);
  sponsorRef.current = sponsorImg;
  useEffect(() => { world.current?.setSponsor(sponsorImg); }, [sponsorImg]);
  const hudNow = useRef(false);
  const act = (a: Act) => {
    const r = race.current;
    if (!r) return;
    if (client.current) client.current.act(a);
    else applyAct(r, r.runners[meIx.current], a);
    hudNow.current = true; // show the turn confirmation (and anything else the move changed) on the next frame
  };

  // the runner model loads while the menu is up
  useEffect(() => { loadRunner().catch(() => {}); loadEnvTextures(); }, []);
  const start = useCallback(async () => {
    unlock();
    try { await Promise.all([loadRunner(), loadEnvTextures(), map === "harbour" ? loadHarbourKit() : null]); } catch { /* drawn without what failed to load */ }
    const seed = (Math.random() * 1e9) | 0;
    const lk = currentLook(), mine = item(lk.hoodie).color;
    // your hoodie colour from the shop; a bot that would wear the same colour gets yours instead
    // (and one wearing a colour close to yours swaps to lime, so you always stand out)
    const near = (a: string, b: string) => { const p = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); const x = p(a), y = p(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 90; };
    const cols = COLORS.slice(0, runners).map((c, i) => (i === 0 ? mine : near(c, mine) ? (near(COLORS[0], mine) ? "#5b8def" : COLORS[0]) : c));
    const r = new Race({ seed, runners, names: NAMES.slice(0, runners), colors: cols, youIndex: 0, duos, map });
    race.current = r;
    meIx.current = 0;
    client.current = null;
    setOnline(false);
    world.current?.dispose();
    world.current = new World(canvas.current!, r, 0, quality(), lookOf(lk), map);
    world.current.setSponsor(sponsorRef.current);
    setPhase("count");
    setCount(3);
  }, [runners, duos, map]);

  // online: the table started a round; build the same race here and follow it
  startOnline.current = (sn: LiveSnap) => {
    const v = table.view;
    const seat = v?.you ?? 0;
    const names = Array.from({ length: sn.n }, (_, k) => (k === seat ? "You" : v?.seats[k]?.bot ? "Hops" : v?.seats[k]?.name ?? t.runner));
    // two Hops in one race get told apart
    let h = 0;
    names.forEach((n, k) => { if (n === "Hops" && sn.bots[k]) names[k] = h++ ? `Hops ${h}` : "Hops"; });
    const r = makeRace(sn.seed, sn.n, names, sn.cols, sn.duos, sn.bots, seat, sn.map);
    const lk = currentLook();
    const c = new RoofClient(seat, r, item(lk.hoodie).color);
    c.matchId = sn.id;
    client.current = c;
    race.current = r;
    meIx.current = seat;
    world.current?.dispose();
    world.current = new World(canvas.current!, r, seat, quality(), lookOf(lk), sn.map === "harbour" ? "harbour" : "day");
    world.current.setSponsor(sponsorRef.current);
    unlock();
    setOnline(true);
    setShop(false);
    setPhase("count");
    setCount(Math.max(1, Math.ceil((sn.t0 - sn.now) / 1000)));
  };

  // the show room: built when the menu shows, stepped every frame while it's up
  useEffect(() => {
    if (phase !== "menu" || !ready || !canvas.current) return;
    // the harbour's models load the first time it's picked; the room keeps the old map until they're in
    if (roomMap === "harbour" && !kitReady) return;
    if (!stage.current || world.current !== stage.current || stage.current.map !== roomMap) {
      world.current?.dispose();
      const r = new Race({ seed: 20261115, runners: 8, names: NAMES.slice(0, 8), colors: COLORS.slice(), youIndex: 0, duos: false, map: roomMap });
      race.current = r;
      client.current = null;
      const w = new World(canvas.current, r, 0, quality(), lookOf(currentLook()), roomMap);
      w.setSponsor(sponsorRef.current);
      stage.current = w;
      world.current = w;
    }
    const w = stage.current, r = w.race;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const el = wrap.current;
      if (!el) return;
      const W = el.clientWidth, H = el.clientHeight, nar = W / H < 0.95;
      const sh = showRef.current;
      w.show = { mode: sh.mode, seats: sh.seats, teams: sh.teams, narrow: nar, spin: sh.mode === "shop" ? spin.current : 0 };
      w.you = sh.you;
      w.look = sh.look;
      r.runners.forEach((rn, i) => { rn.color = i === sh.you ? sh.hoodie : COLORS[i % COLORS.length]; });
      w.update(dt, W, H);
      // the lobby's name tags and empty-seat buttons follow the spots on the roof
      if (sh.mode === "lobby") {
        const pts = r.runners.map((_, i) => w.showScreen(i, W, H));
        pts.forEach((pt, i) => {
          const hgt = Math.max(30, pt.feet - pt.head), sp = spots.current[i], tg = seatTags.current[i];
          if (sp) { sp.style.width = `${hgt * 0.3}px`; sp.style.height = `${hgt}px`; sp.style.transform = `translate(${pt.x - hgt * 0.15}px, ${pt.head}px)`; }
          if (tg) tg.style.transform = `translate(${pt.x}px, ${pt.head - 6}px) translate(-50%, -100%)`;
        });
        teamLbls.current.forEach((el2, k) => {
          if (!el2) return;
          const a = pts[k * 2], b = pts[k * 2 + 1];
          el2.style.transform = `translate(${(a.x + b.x) / 2}px, ${Math.max(a.feet, b.feet) + 8}px) translate(-50%, 0)`;
        });
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [phase, ready, roomMap, kitReady]);
  // which layout (phones upright: everything stacks at the bottom)
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth / Math.max(1, el.clientHeight) < 0.95));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // own music while the game is open
  const [snd, setSnd] = useState({ sfx: false, music: false });
  useEffect(() => {
    setSnd({ sfx: !isMuted(), music: isMusicOn() });
    requestMusic();
    return () => { setMusicTrack(null); releaseMusic(); };
  }, []);
  const playMap = world.current && phase !== "menu" ? world.current.map : roomMap;
  useEffect(() => { setMusicTrack(playMap === "harbour" ? harbourMusic : rooftopMusic); }, [playMap]);

  // countdown
  useEffect(() => {
    if (phase !== "count" || online) return;
    if (count <= 0) { rrSfx.go(); setPhase("run"); return; }
    rrSfx.count();
    const id = setTimeout(() => setCount((c) => c - 1), 750);
    return () => clearTimeout(id);
  }, [phase, count, online]);

  // main loop
  useEffect(() => {
    if (phase !== "count" && phase !== "run" && phase !== "done") return;
    let last = performance.now(), hudAt = 0, hudKey = "", fpsN = 0, fpsWorst = 0, fpsAt = performance.now();
    // sound effects from what changed since the last frame (yours, plus throws landing near you and the flock)
    let zipT = 0, plankT = 0, envT = 0, wasZip = false, wasClimb = false;
    const prev = { y: 0, coins: 0, power: null as Power | null, anim: -1, fall: 0, trapped: 0, out: false, slide: 0, floatT: 0, mob: 0, throws: [] as Race["throws"] };
    let flapAt = 0, ended = false, cdShown = -1;
    const sounds = (r: Race) => {
      const me = r.runners[meIx.current];
      if (me.y > 0.02 && prev.y <= 0.02 && me.fall <= 0) rrSfx.jump();
      if (me.floatT > 0.9 && prev.floatT <= 0) rrSfx.doubleJump();
      if (me.y <= 0.001 && prev.y > 0.4 && me.fall <= 0) rrSfx.land();
      if (me.slide > 0.4 && prev.slide <= 0) rrSfx.slide();
      if (me.coins > prev.coins) rrSfx.coin();
      if (me.power && !prev.power) rrSfx.pickup();
      if (!me.power && prev.power) rrSfx.use(prev.power);
      if (me.anim && me.anim.t !== prev.anim) {
        const k = me.anim.k;
        if (k === "down") rrSfx.crash();
        else if (k === "bumped" || k === "trip" || k === "shoved") rrSfx.push();
        else if (k === "push") rrSfx.push();
        else if (k === "elbow") rrSfx.counter();
        else if (k === "slip") rrSfx.slip();
        else if (k === "stuck") rrSfx.goo();
        else if (k === "shove") rrSfx.boostMate();
        else if (k === "launch") rrSfx.boostMate();
      }
      if (me.mob > 0 && prev.mob <= 0) rrSfx.crumbs();
      if (me.fall > 0 && prev.fall <= 0) rrSfx.fall();
      if (me.trapped > 0 && prev.trapped <= 0) rrSfx.trapped();
      if (me.trapped <= 0 && prev.trapped > 0 && !me.out) rrSfx.freed();
      if (me.out && !prev.out) rrSfx.caught();
      for (const th of prev.throws) {
        if (r.throws.includes(th)) continue;
        const dist = Math.abs(r.course.sections[th.sec].start + th.d - r.S(me));
        if (dist < 40) (th.kind === "balloon" ? rrSfx.splash : rrSfx.crumbs)(Math.max(0.2, 1 - dist / 40));
      }
      // ziplines, climbing, glass, plank steps
      const zip = r.zipping(me);
      if (zip && !wasZip) rrSfx.zipGrab();
      if (zip && r.t > zipT) { rrSfx.zipRide(); zipT = r.t + 0.11; }
      if (!zip && wasZip && me.fall <= 0) rrSfx.zipLand();
      wasZip = zip;
      const cl = (me.climb ?? 0) > 0;
      if (cl && !wasClimb) rrSfx.climb();
      wasClimb = cl;
      if (me.anim && me.anim.t !== prev.anim && me.anim.k === "glass") rrSfx.glass();
      const sec = r.course.sections[me.sec];
      const onPlank = sec.obs.some((o) => o.kind === "gap" && o.plank && o.skin === me.lane && me.d >= o.d && me.d < o.d + (o.len ?? 4));
      if (onPlank && me.y < 0.05 && r.t > plankT) { rrSfx.plank(); plankT = r.t + 0.16; }
      // moving obstacles near you: rolling drums, turbines, pallets, billboards
      if (r.t > envT) {
        envT = r.t + 0.2;
        for (const o of sec.obs) {
          const dist = o.d - me.d;
          if (dist < -4 || dist > 30) continue;
          const v = Math.max(0, 1 - Math.abs(dist) / 30);
          if (o.kind === "drum") rrSfx.drumRoll(v);
          else if (o.kind === "turbine") rrSfx.turbine(v);
          else if (o.kind === "pallet" && Math.random() < 0.4) rrSfx.creak(v);
          else if (o.kind === "billboard" && Math.random() < 0.35) rrSfx.whoosh(v);
        }
      }
      // the flock: wing flaps and coos, busier and louder the closer it is
      const gap = r.S(me) - r.chase;
      const near = me.out ? 0 : Math.max(0, Math.min(1, 1 - gap / 28));
      if (near > 0 && r.t > flapAt) { rrSfx.flap(0.25 + near * 0.75); if (Math.random() < 0.08 + near * 0.12) rrSfx.coo(0.3 + near * 0.6); flapAt = r.t + 0.32 - near * 0.24; }
      setMusicIntensity(me.out ? 0.3 : Math.max(0, Math.min(1, 1 - gap / 40)));
      Object.assign(prev, { y: me.y, coins: me.coins, power: me.power, anim: me.anim?.t ?? -1, fall: me.fall, trapped: me.trapped, out: me.out, slide: me.slide, floatT: me.floatT, mob: me.mob, throws: [...r.throws] });
    };
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const r = race.current, w = world.current, el = wrap.current;
      if (!r || !w || !el) return;
      const c = client.current;
      if (c) {
        // online: the table's race, with your own presses on top; messages out to the table
        c.frame(now, dt);
        for (const d of c.drain()) sendRef.current({ t: "live", d });
        if (phase === "count" && c.snap) {
          const left = Math.ceil((c.snap.t0 - c.serverNow(now)) / 1000);
          if (c.snap.ph === "race" || left <= 0) { rrSfx.go(); setPhase("run"); }
          else if (left !== cdShown) { cdShown = left; setCount(left); rrSfx.count(); }
        }
      } else if (phase === "run") {
        // step the run with the frame's own time (in slices of at most 1/60 s), so motion matches the display
        let left = dt;
        while (left > 1e-4) { const h = Math.min(1 / 60, left); r.step(h); left -= h; }
      }
      if (phase === "run") sounds(r);
      const W = el.clientWidth, H = el.clientHeight;
      w.update(phase === "run" ? dt : 0.001, W, H);
      // name tags
      const box = tags.current;
      if (box) {
        r.runners.forEach((rn, i) => {
          const t = box.children[i] as HTMLElement | undefined;
          if (!t) return;
          const [x, y, ok] = w.project(rn, W, H);
          const show = ok && !rn.out && rn.fall <= 0 && y > 40 && y < H;
          t.style.display = show ? "flex" : "none";
          if (show) t.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
        });
      }
      // frame counter (?fps=1): frames per second and the worst frame in the last second
      if (fpsEl.current) {
        fpsN++; fpsWorst = Math.max(fpsWorst, dt * 1000);
        if (now - fpsAt > 1000) { fpsEl.current.textContent = `${Math.round((fpsN * 1000) / (now - fpsAt))} fps · worst ${Math.round(fpsWorst)} ms · ${w.pixelRatio().toFixed(2)}×${w.lite ? " · lite" : ""}`; fpsN = 0; fpsWorst = 0; fpsAt = now; }
      }
      if (now - hudAt > 120 || hudNow.current) {
        hudAt = now; hudNow.current = false;
        const me = r.runners[meIx.current];
        const s0 = r.course.sections[me.sec];
        const tgt = r.giveTarget(me);
        const dist = Math.max(0, Math.round(r.S(me))), flock = Math.max(0, Math.round(r.S(me) - r.chase));
        // the numbers that tick every moment go straight into the page; the whole screen only redraws when
        // something it shows has changed (a redraw 8× a second made phones drop frames)
        if (distEl.current) distEl.current.textContent = dist.toLocaleString(locale);
        if (flockEl.current) flockEl.current.textContent = `${flock} m`;
        const next = {
          dist, place: me.place, of: r.runners.length, coins: me.coins, power: me.power,
          target: tgt?.name ?? null, targetTrapped: !!tgt && tgt.trapped > 0, trapped: me.trapped > 0, wriggle: me.wriggle, out: me.out,
          flock,
          board: [...r.runners].sort((a, b) => a.place - b.place).map((x) => ({ name: x.name, color: x.color, out: x.out, trapped: x.trapped > 0, shield: x.shield > 0, team: x.team })),
          feed: r.feed.filter((f) => r.t - f.t < 3.5 && (!/ bumped /.test(f.text) || f.text.includes("You"))).slice(-3).map((f) => ({ text: say(locale, f.text), color: f.color, age: r.t - f.t })),
          turn: (!me.turned && me.d > s0.len - r.turnWindow(me) && me.d < s0.len + 1) || (me.turned && me.fall <= 0 && me.hold <= 0 && me.d > s0.len - r.turnWindow(me) - 40) ? s0.turn : null,
          turnSet: me.turned && me.hold <= 0,
          throwAt: me.power && THROWS.includes(me.power) ? r.throwTarget(me, me.power)?.name ?? null : null,
          incoming: r.throws.some((th) => th.by !== meIx.current && th.sec === me.sec && th.lane === me.lane && Math.abs(th.d - (me.d + me.speed * (th.t1 - r.t))) < 2.2),
          watching: me.out && !r.over && r.t - me.outAt > 1.9 ? (r.runners.find((o) => !o.out && me.team >= 0 && o.team === me.team) ?? [...r.runners].filter((o) => !o.out).sort((a, b) => r.S(b) - r.S(a))[0])?.name ?? null : null,
          reach: r.pushReach(me)?.name ?? null, pushedBy: me.pushedBy >= 0 ? r.runners[me.pushedBy].name : null, counterT: me.counterT, mate: r.boostReach(me)?.name ?? null, team: me.team, grabbing: me.grabbing >= 0 ? r.runners[me.grabbing].name : null,
          grabbedBy: me.grabbedBy >= 0 ? r.runners[me.grabbedBy].name : null, breakTaps: me.breakTaps,
          ev: me.ev && r.t - me.ev.t < 1.4 ? say(locale, me.ev.text) : null, over: r.over, sport: me.sport, t: r.t, fallen: me.fall > 0,
        };
        const key = JSON.stringify({ ...next, dist: 0, flock: next.flock < 12, t: 0, counterT: Math.round(next.counterT * 10), feed: next.feed.map((f) => [f.text, Math.round(f.age * 2)]) });
        if (key !== hudKey || r.over) { hudKey = key; setHud({ ...next, dist, flock }); }
        if (r.over && phase === "run" && !ended) {
          ended = true;
          // the coins you picked up go into your wallet for the Looks shop
          addCoins(me.coins);
          setLookV((v) => v + 1);
          setTimeout(() => setPhase("done"), 900);
          const won = me.place === 1 || (me.team >= 0 && r.runners.some((x) => !x.out && x.team === me.team));
          (won ? rrSfx.win : rrSfx.lose)();
          // your profile: XP, wins, best distance (the leaderboard), Me's "Jump back in", badges and rewards.
          // Boards by the size of the race: 2-4 runners Easy, 6 Medium, 8 Hard. Online rounds are recorded by the table.
          if (!client.current) {
            const n = r.runners.length, mode = n >= 8 ? "hard" : n >= 6 ? "medium" : "easy";
            try { recordGame(loadProfile(), { won, score: Math.round(r.S(me)), difficulty: `rooftop-${mode}`, daily: null, secs: Math.round(r.t) }); } catch { /* storage off */ }
          }
        }
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [phase, locale]);

  useEffect(() => () => world.current?.dispose(), []);

  // keyboard
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const r = race.current;
      if (!r || phase !== "run") return;
      const me = r.runners[meIx.current];
      const k = e.key.toLowerCase();
      if (e.repeat) { e.preventDefault(); return; }
      void me;
      if (k === "arrowleft" || k === "a") act("L");
      else if (k === "arrowright" || k === "d") act("R");
      else if (k === "arrowup" || k === "w" || k === " ") act("J");
      else if (k === "arrowdown" || k === "s" || k === "shift") act("S");
      else if (k === "q" || k === "j") act("A");
      else if (k === "e" || k === "k") act("U");
      else if (k === "r" || k === "l") act("G");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [phase]);

  // swipes
  const touch = useRef<{ x: number; y: number; t: number; swiped?: boolean; done?: Act[]; onBtn?: boolean } | null>(null);
  // a swipe may start anywhere during a run, on the Push / power-up buttons too (they sit right under the thumb): if it
  // turns into a swipe, the button's own tap is cancelled (swipedAt, below); a plain tap on a button still works
  const swipedAt = useRef(0);
  const down = (e: React.PointerEvent) => {
    const onBtn = !!(e.target as HTMLElement).closest("button");
    if (onBtn && phase !== "run") return;
    touch.current = { x: e.clientX, y: e.clientY, t: performance.now(), onBtn };
  };
  // a swipe counts the moment the finger has moved far enough (not when it lifts). One touch moves you one lane:
  // carrying on, or drifting back, does nothing more (lift and swipe again for the next lane); an up/down in the
  // same touch (left, then up to jump) still counts. A touch that never moved far is a tap.
  const SWIPE = 22;
  const move = (e: React.PointerEvent) => {
    const t0 = touch.current;
    if (!t0 || phase !== "run" || !race.current) return;
    const dx = e.clientX - t0.x, dy = e.clientY - t0.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE) return;
    // near a corner (turn arrow showing) a slanting swipe counts as the turn unless it's clearly more up/down than
    // sideways: thumbs swipe a turn on a slant, and losing it to a jump meant swiping twice
    const rr = race.current, me = rr.runners[meIx.current], sec = rr.course.sections[me.sec];
    const nearTurn = !me.turned && me.d > sec.len - rr.turnWindow(me) && me.d < sec.len + 6;
    const a: Act = Math.abs(dx) > Math.abs(dy) * (nearTurn ? 0.55 : 1) ? (dx < 0 ? "L" : "R") : dy < 0 ? "J" : "S";
    // per touch: one sideways move and one up/down move at most (a finger drifting back must not undo the lane change)
    const side = a === "L" || a === "R";
    if (!t0.done?.some((d) => (d === "L" || d === "R") === side)) act(a);
    swipedAt.current = performance.now();
    touch.current = { x: e.clientX, y: e.clientY, t: performance.now(), swiped: true, done: [...(t0.done ?? []), a], onBtn: t0.onBtn };
  };
  const up = () => {
    const t0 = touch.current;
    touch.current = null;
    if (!t0 || !race.current || phase !== "run") return;
    if (!t0.swiped && !t0.onBtn) act("C");
  };

  const give = () => act("G");
  const grab = () => act("A");
  const self = () => act("U");
  const v = table.view, inParty = table.phase !== "idle";
  const host = !!v && v.you === v.host;
  const duosMode = (v?.options.mode ?? "duos") === "duos";
  const partyLink = v ? `${window.location.origin}${window.location.pathname}?table=${v.code}` : "";
  const people = v ? v.seats.filter((p) => p && !p.bot).length : 0;

  // what the show room shows: your look (or the piece you're trying on in the shop), the lobby's seats
  const lkNow = currentLook();
  const tryLook: Look = pick ? { ...lkNow, [item(pick).kind]: pick } : lkNow;
  showRef.current = {
    mode: shop ? "shop" : inParty ? "lobby" : "menu",
    seats: v ? v.seats.map((p) => !!p && !p.bot) : [],
    teams: duosMode,
    you: inParty && v ? v.you : 0,
    hoodie: item(tryLook.hoodie).color,
    look: lookOf(tryLook),
  };
  const modeSeg = (
    <div className={m.seg} style={{ flex: 1 }}>
      <button type="button" className={!duos ? m.on : ""} onClick={() => setDuos(false)}>{t.solo}</button>
      <button type="button" className={duos ? m.on : ""} onClick={() => { setDuos(true); if (runners % 2) setRunners(runners + 1); }}>{t.duos}</button>
    </div>
  );
  // the maps as picture cards in a row that scrolls sideways (17 Nov 2026, Shoaib picked this over a squeezed switch)
  const mapCards = (cur: MapId, pickMap: ((k: MapId) => void) | null) => MAPS.length < 2 ? null : (
    <div className={m.mapCards}>
      {MAPS.map((k) => (
        <button type="button" key={k} className={`${m.mapCard} ${cur === k ? m.mapOn : ""}`} disabled={!pickMap} aria-pressed={cur === k} onClick={() => pickMap?.(k)}>
          <img src={`/rooftop/map_${k}.webp`} alt="" draggable={false} />
          <span>{t.maps[k]}</span>
        </button>
      ))}
    </div>
  );
  const mapSeg = mapCards(map, setMap);
  // the runner: arrows (or a sideways swipe) on the character itself switch between them, no trip to the shop
  const RUNNERS = LOOKS.filter((l) => l.kind === "char");
  const runnerNow = currentLook().char ?? "c-boy";
  const runnerIx = Math.max(0, RUNNERS.findIndex((l) => l.id === runnerNow));
  const nameOf = (id: string) => t.items[id] ?? item(id).name;
  const stepRunner = (d: number) => {
    const next = RUNNERS[(runnerIx + d + RUNNERS.length) % RUNNERS.length];
    if (next && buyOrWear(next.id)) { rrSfx.pickup(); setLookV((x) => x + 1); }
  };
  const runnerPick = RUNNERS.length < 2 ? null : (
    <>
      <div className={m.runnerSwipe}
        onPointerDown={(e) => { swipeX.current = e.clientX; }}
        onPointerUp={(e) => { const x0 = swipeX.current; swipeX.current = null; if (x0 !== null && Math.abs(e.clientX - x0) > 40) stepRunner(e.clientX < x0 ? 1 : -1); }}
        onPointerCancel={() => { swipeX.current = null; }} />
      <div className={m.runnerArrows}>
        <button type="button" className={m.runnerArrow} aria-label={nameOf(RUNNERS[(runnerIx + RUNNERS.length - 1) % RUNNERS.length].id)} onClick={() => stepRunner(-1)}>‹</button>
        <button type="button" className={m.runnerArrow} aria-label={nameOf(RUNNERS[(runnerIx + 1) % RUNNERS.length].id)} onClick={() => stepRunner(1)}>›</button>
      </div>
    </>
  );
  const runnerName = RUNNERS.length < 2 ? null : <div className={m.runnerName}>{nameOf(RUNNERS[runnerIx].id)}</div>;
  const numBtns = (ns: number[]) => ns.map((n) => (
    <button type="button" key={n} className={runners === n ? m.on : ""} onClick={() => setRunners(n)} aria-label={t.nRunners(n)} style={narrow ? { width: 40 } : undefined}>{n}</button>
  ));
  const soundBtns = (
    <>
      <button type="button" className={`${m.ico} ${snd.sfx ? "" : m.icoOff}`} aria-label={snd.sfx ? t.sfxOn : t.sfxOff} onClick={() => { unlock(); setMuted(snd.sfx); setSnd({ ...snd, sfx: !snd.sfx }); }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />{snd.sfx ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}</svg>
      </button>
      <button type="button" className={`${m.ico} ${snd.music ? "" : m.icoOff}`} aria-label={snd.music ? t.musicOn : t.musicOff} onClick={() => { unlock(); setMusic(!snd.music); setSnd({ ...snd, music: !snd.music }); }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" fill="currentColor" /><circle cx="17.5" cy="16" r="2.5" fill="currentColor" />{!snd.music && <path d="M3 3l18 18" />}</svg>
      </button>
    </>
  );
  const joinForm = (
    <form className={m.join} onSubmit={(e) => { e.preventDefault(); const c = cleanCode(codeIn); if (validCode(c)) void table.join(c); }}>
      <input value={codeIn} onChange={(e) => setCodeIn(e.target.value)} placeholder={t.partyCode} maxLength={8} aria-label={t.partyCode} autoFocus />
      <button type="submit" className={`${m.btn} ${m.ghost}`} disabled={!validCode(cleanCode(codeIn))}>{t.join}</button>
    </form>
  );
  const problemNote = table.problem ? <p className={m.note}>{table.problem === "full" ? t.full : table.problem === "gone" ? t.gone : t.offline}</p> : null;

  return (
    <div className={s.wrap} ref={wrap} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { touch.current = null; }}
      onClickCapture={(e) => { if (performance.now() - swipedAt.current < 450 && (e.target as HTMLElement).closest("button")) { e.stopPropagation(); e.preventDefault(); } }}
      onPointerMove={(e) => { if (shop && e.buttons === 1 && !(e.target as HTMLElement).closest("button, input")) spin.current += e.movementX * 0.012; else move(e); }}>
      <div className={s.sky} />
      <canvas ref={canvas} className={s.canvas} />
      {showFps && <div ref={fpsEl} style={{ position: "absolute", left: "50%", top: "calc(env(safe-area-inset-top) + 64px)", transform: "translateX(-50%)", zIndex: 20, padding: "4px 10px", borderRadius: 8, background: "rgba(0,0,0,.65)", color: "#c8f53b", font: "700 12px/1.2 ui-monospace, monospace", pointerEvents: "none" }}>…</div>}
      <div ref={tags} className={s.tags} style={phase === "menu" ? { display: "none" } : undefined}>
        {race.current?.runners.map((r: Runner) => (
          <div key={r.id} className={`${s.tag} ${r.id === meIx.current ? s.tagMe : ""}`} style={{ borderColor: r.color }}>
            <i style={{ background: r.color }} />
            {nm(r.name)}
          </div>
        ))}
      </div>

      {hud && phase !== "menu" && (
        <>
          <div className={s.top}>
            <div className={s.pill}><small>{t.run}</small><b ref={distEl}>{hud.dist.toLocaleString(locale)}</b><small> m</small></div>
            <div className={s.pill}><b className={s.lime}>{t.ord(hud.place)}</b><small>{t.of(hud.of)}</small></div>
            <div className={s.pill}><span className={s.coin} /><b>{hud.coins}</b></div>
            <span className={`${m.slot} ${m.hudSlot}`} data-player-tools />
          </div>
          <div className={s.board}>
            {hud.board.map((b, i) => (
              <div key={b.name} className={`${s.row} ${b.out ? s.rowOut : ""} ${b.name === "You" ? s.rowMe : ""}`}>
                <span className={s.n}>{i + 1}</span><i style={{ background: b.color }} />{nm(b.name)}
                {b.team >= 0 && <em className={`${s.teamTag} ${b.team === hud.team ? s.teamMine : ""}`}>{b.team + 1}</em>}
                {b.trapped && <em className={s.trap}>#</em>}{b.shield && <em className={s.sh} />}
              </div>
            ))}
          </div>
          <div className={s.feed}>
            {hud.feed.map((f, i) => (
              <div key={i + f.text} className={s.toast} style={{ opacity: Math.min(1, 3.5 - f.age) }}><i style={{ background: f.color }} />{f.text}</div>
            ))}
          </div>
          {hud.incoming && !hud.out && <div className={s.incoming}>{t.incoming}</div>}
          {hud.out && hud.watching && (
            <div className={s.watch}>
              <span><small>{t.caught}</small>{t.watching(nm(hud.watching))}</span>
              <button type="button" onClick={() => setPhase("done")}>{t.results}</button>
            </div>
          )}
          {hud.turn && !hud.out && <div className={`${s.turn} ${hud.turnSet ? s.turnSet : ""}`}>{hud.turnSet ? (hud.turn === "L" ? t.turningLeft : t.turningRight) : hud.turn === "L" ? t.turnLeft : t.turnRight}</div>}
          {hud.ev && !hud.trapped && !hud.out && <div className={s.ev}>{hud.ev}</div>}
          {hud.trapped && !hud.out && (
            <div className={s.trapBox}>
              <b>{t.trapped}</b>
              <span>{t.wriggle}</span>
              <div className={s.dots}>{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className={k < hud.wriggle ? s.dotOn : ""} />)}</div>
            </div>
          )}
          {hud.grabbedBy && !hud.out && (
            <div className={s.trapBox}>
              <b>{t.grabbedYou(nm(hud.grabbedBy))}</b>
              <span>{t.breakFree(nm(hud.grabbedBy))}</span>
              <div className={s.dots}>{[0, 1, 2, 3, 4].map((k) => <i key={k} className={k < hud.breakTaps ? s.dotOn : ""} />)}</div>
            </div>
          )}
          {!hud.out && hud.pushedBy && (
            <button type="button" className={s.counterBtn} onClick={grab}>
              {t.counter}<small>{t.pushing(nm(hud.pushedBy))}</small>
              <i style={{ width: `${Math.max(0, hud.counterT / 0.5) * 100}%` }} />
            </button>
          )}
          {!hud.out && !hud.pushedBy && (hud.mate || hud.reach) && (
            <button type="button" className={`${s.grabBtn} ${hud.mate ? s.boostBtn : ""}`} onClick={grab}>
              <span>{hud.mate ? "🚀" : "✋"}</span>
              {hud.mate ? t.boost(nm(hud.mate)) : t.push(nm(hud.reach!))}
              <kbd className={s.kbd}>Q</kbd>
            </button>
          )}
          {!hud.out && (
            <div className={`${s.flock} ${hud.flock < 12 ? s.flockNear : ""}`}><i />{t.flock} <b ref={flockEl}>{hud.flock} m</b></div>
          )}
          {!hud.out && (
            <div className={s.pw}>
              {hud.power && DROPS.includes(hud.power) && (
                <button type="button" key={"d" + hud.power} className={`${s.pwChip} ${s.pwDrop}`} onClick={self}>{t.drop} <kbd className={s.kbd}>E</kbd></button>
              )}
              {hud.power && THROWS.includes(hud.power) && (
                <button type="button" key={"t" + hud.power} className={`${s.pwChip} ${s.pwThrow}`} onClick={self}>
                  {hud.throwAt ? t.throwAt(nm(hud.throwAt)) : t.throwAhead} <kbd className={s.kbd}>E</kbd>
                </button>
              )}
              {hud.power && !DROPS.includes(hud.power) && !THROWS.includes(hud.power) && hud.target && (
                <button type="button" key={"g" + hud.power} className={`${s.pwChip} ${s.pwGive}`} onClick={give}>
                  {hud.targetTrapped ? t.free(nm(hud.target)) : t.give(nm(hud.target))} <kbd className={s.kbd}>R</kbd>
                </button>
              )}
              {hud.power && !DROPS.includes(hud.power) && !THROWS.includes(hud.power) && (
                <button type="button" key={"u" + hud.power} className={s.pwChip} onClick={self}>{t.use} <kbd className={s.kbd}>E</kbd></button>
              )}
              <span className={`${s.pwSlot} ${hud.power ? s.pwFull : ""}`} title={hud.power ? t.powers[hud.power] : t.pickUp}>
                {hud.power ? <PowerIcon p={hud.power} /> : "?"}
              </span>
            </div>
          )}
        </>
      )}

      {phase === "count" && <div className={s.count}>{count || t.go}</div>}

      {phase === "menu" && (
        <div className={`${m.layer} ${narrow ? m.narrow : ""}`}>
          {!shop && !inParty && (
            <>
              <div className={m.shadeMenu} />
              <div className={m.logo}><b>ROOFTOP</b><br /><i>SCRAMBLE</i></div>
              <div className={`${m.tl} ${m.menuLooks}`}>
                <button type="button" className={m.ico} onClick={() => { setPick(null); setTab("hoodie"); setShop(true); }} aria-label={t.looks}>
                  <LookIcon it={item(currentLook().hoodie)} size={24} />{!narrow && t.looks}
                </button>
              </div>
              <div className={m.tr}>
                <span className={m.coins}><i className={m.coin} />{coinsNow}</span>
                {soundBtns}
                <span className={m.slot} data-player-tools />
              </div>
              {ready && (roomMap !== "harbour" || kitReady) ? runnerPick : <div className={m.loading} role="progressbar" aria-busy="true"><i /></div>}
              {narrow ? (
                <div className={m.phoneBottom}>
                  {problemNote}
                  {joinOpen && joinForm}
                  {runnerName}
                  {mapSeg}
                  <div className={m.row}>
                    {modeSeg}
                    <div className={m.nums} style={{ flex: "none" }}>{numBtns([4, 6, 8])}</div>
                  </div>
                  <div className={m.row}>
                    {table.available && <button type="button" className={`${m.btn} ${m.friends}`} onClick={() => void table.invite(8, { mode: "duos", map })}>{t.friends}</button>}
                    <button type="button" className={`${m.btn} ${m.play}`} style={{ flex: 1.5 }} onClick={start}>{t.play}</button>
                  </div>
                  {table.available && !joinOpen && <button type="button" className={m.link} onClick={() => setJoinOpen(true)}>{t.haveCode} <u>{t.join}</u></button>}
                </div>
              ) : (
                <>
                  <div className={m.bl}>
                    {mapSeg && <div className={m.lbl}>{t.map}</div>}
                    {mapSeg}
                    {runnerName && <div className={m.lbl}>{t.tabs.char}</div>}
                    {runnerName}
                    <div className={m.lbl}>{t.mode}</div>
                    {modeSeg}
                    <div className={m.lbl}>{t.runners}</div>
                    <div className={m.nums}>{numBtns([2, 4, 6, 8])}</div>
                  </div>
                  <div className={m.br}>
                    {problemNote}
                    {table.available && (joinOpen ? joinForm : <button type="button" className={m.link} onClick={() => setJoinOpen(true)}>{t.haveCode} <u>{t.join}</u></button>)}
                    {table.available && <button type="button" className={`${m.btn} ${m.friends}`} onClick={() => void table.invite(8, { mode: "duos", map })}>{t.playFriends}</button>}
                    <button type="button" className={`${m.btn} ${m.play}`} onClick={start}>{t.play}</button>
                  </div>
                </>
              )}
            </>
          )}

          {shop && (
            <>
              <div className={m.shadeShop} />
              <div className={m.tl}>
                <button type="button" className={m.ico} onClick={() => { setShop(false); setPick(null); spin.current = 0; }} aria-label={t.back}>←</button>
                <span className={m.partyName}>{t.looks}</span>
              </div>
              <div className={m.tr}><span className={m.coins}><i className={m.coin} />{coinsNow}</span><span className={m.slot} data-player-tools /></div>
              <div className={m.spinHint}>{t.spin}</div>
              <div className={m.shopPanel} key={lookV}>
                <div className={m.seg}>
                  {(["hoodie", "shoes", "trail"] as const).map((k) => (
                    <button type="button" key={k} className={tab === k ? m.on : ""} onClick={() => setTab(k)}>{t.tabs[k]}</button>
                  ))}
                </div>
                <div className={m.items}>
                  {LOOKS.filter((l) => l.kind === tab).map((l) => {
                    const have = owned(), lk = currentLook(), on = lk[l.kind] === l.id, got = have.has(l.id);
                    return (
                      <button type="button" key={l.id} className={`${m.item} ${on ? m.itemOn : ""} ${pick === l.id ? m.itemPick : ""}`} onClick={() => { setPick(l.id); rrSfx.pickup(); }}>
                        <LookIcon it={l} size={narrow ? 52 : 62} />
                        <span>{t.items[l.id] ?? l.name}</span>
                        {on ? <span className={m.itemOwned}>{t.wearing}</span> : got ? <span className={m.itemOwned}>{t.owned}</span> : (
                          <span className={`${m.itemPrice} ${coinsNow < l.price ? m.itemShort : ""}`}><i />{l.price}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {(() => {
                  const it = pick ? item(pick) : null;
                  if (!it) return <p className={m.note} style={{ textAlign: "center" }}>{t.tapTry}</p>;
                  const got = owned().has(it.id), on = currentLook()[it.kind] === it.id, short = it.price - coinsNow;
                  return (
                    <button type="button" className={`${m.btn} ${m.play}`} style={{ fontSize: 19, padding: 16 }} disabled={on || (!got && short > 0)}
                      onClick={() => { if (buyOrWear(it.id)) { rrSfx.pickup(); setLookV((x) => x + 1); } }}>
                      {on ? t.wearing : got ? t.wear(t.items[it.id] ?? it.name) : short > 0 ? t.need(short) : t.buy(t.items[it.id] ?? it.name, it.price)}
                    </button>
                  );
                })()}
              </div>
            </>
          )}

          {inParty && !shop && (
            <>
              <div className={m.shadeLobby} />
              {!v ? (
                <div className={m.waiting}>{table.phase === "searching" ? t.making : t.joining}</div>
              ) : (
                <>
                  {v.seats.map((p, i) => {
                    const empty = !p || p.bot;
                    return empty ? (
                      <button type="button" key={"s" + i} ref={(el) => { spots.current[i] = el; }} className={`${m.spot} ${m.empty}`} disabled={v.status === "playing"}
                        onClick={() => table.send({ t: "seat", seat: i })} aria-label={t.sitIn(i + 1)}>+</button>
                    ) : <span key={"s" + i} ref={(el) => { spots.current[i] = el; }} style={{ display: "none" }} />;
                  })}
                  {v.seats.map((p, i) => {
                    const empty = !p || p.bot, me = i === v.you, col = me ? showRef.current.hoodie : COLORS[i % COLORS.length];
                    return (
                      <span key={"t" + i} ref={(el) => { seatTags.current[i] = el; }} className={`${m.tag} ${me ? m.tagMe : ""} ${empty ? m.tagBot : ""}`} style={{ borderColor: empty ? undefined : col }}>
                        {!empty && <i style={{ background: col }} />}
                        {empty ? t.hops : me ? t.you : p?.name}
                        {!empty && i === v.host && <em>★</em>}
                      </span>
                    );
                  })}
                  {duosMode && [0, 1, 2, 3].map((k) => (
                    <span key={"tm" + k} ref={(el) => { teamLbls.current[k] = el; }} className={m.teamLbl} style={{ color: TEAM_COLORS[k] }}>{t.team(k + 1)}</span>
                  ))}
                  <div className={m.lobbyTop}>
                    <button type="button" className={m.codePill} aria-label={t.copyCode(showCode(v.code))}
                      onClick={() => { void navigator.clipboard?.writeText(showCode(v.code)).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {}); }}>
                      <span className={m.codeLbl}>{copied ? t.copied : t.partyCode}</span>
                      <b>{showCode(v.code)}</b>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {copied ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" /></>}
                      </svg>
                    </button>
                    <div className={m.lobbyRight}>
                      <div className={m.seg}>
                        {(["duos", "solo"] as const).map((md) => (
                          <button type="button" key={md} className={(v.options.mode ?? "duos") === md ? m.on : ""} disabled={!host || v.status === "playing"} onClick={() => table.setOptions({ mode: md })}>
                            {md === "duos" ? t.duos : t.solo}
                          </button>
                        ))}
                      </div>
                      <button type="button" className={`${m.btn} ${m.friends}`} style={{ fontSize: 14, padding: "10px 16px", boxShadow: "0 4px 0 #2f56b8" }}
                        onClick={() => { if (navigator.share) void navigator.share({ title: "Rooftop Scramble", text: t.shareText(showCode(v.code)), url: partyLink }).catch(() => {}); else void navigator.clipboard?.writeText(partyLink); }}>
                        {t.invite}
                      </button>
                      <span className={m.slot} data-player-tools />
                    </div>
                  </div>
                  <div className={m.lobbyBottom}>
                    {mapCards((v.options.map ?? "day") as MapId, host && v.status !== "playing" ? (k) => table.setOptions({ map: k }) : null)}
                    <p className={m.note}>{t.lobbyA(people)} <b>+</b> {t.lobbyB}</p>
                    <div className={m.row}>
                      {host && <button type="button" className={`${m.btn} ${m.ghost}`} disabled={v.status === "playing"} onClick={() => table.send({ t: "shuffle" })}>{t.shuffle}</button>}
                      <button type="button" className={`${m.btn} ${m.ghost}`} onClick={() => { table.leave(); client.current = null; setOnline(false); }}>{t.leave}</button>
                    </div>
                    {host ? (
                      <button type="button" className={`${m.btn} ${m.play}`} disabled={people < 2 || v.status === "playing"} onClick={() => { unlock(); setPartyBack(false); table.start(); }}>
                        {people < 2 ? t.waitingFriends : v.round > 0 ? t.nextRound : t.startRace}
                      </button>
                    ) : (
                      <p className={m.note} style={{ textAlign: "center" }}>{v.status === "playing" ? t.roundRunning : t.waitingHost(v.seats[v.host]?.name ?? null)}</p>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}

      {phase === "done" && hud && !shop && !(inParty && partyBack) && (
        <div className={s.card}>
          <h1>{hud.place === 1 || (race.current?.over && hud.team >= 0 && race.current.runners.some((x) => !x.out && x.team === hud.team)) ? t.win : hud.out ? t.caughtTitle : t.over}</h1>
          <div className={s.stats}>
            <div><b>{t.ord(hud.place)}</b><small>{t.place}</small></div>
            <div><b>{hud.dist.toLocaleString(locale)} m</b><small>{t.distance}</small></div>
            <div><b>{hud.coins}</b><small>{t.coins}</small></div>
            <div><b>{hud.sport}</b><small>{t.goodSport}</small></div>
          </div>
          <p className={s.note}>{t.roundTime} {Math.floor(hud.t / 60)}:{String(Math.floor(hud.t % 60)).padStart(2, "0")}</p>
          {online ? (
            <button type="button" className={s.go} onClick={() => { setPartyBack(true); setPhase("menu"); }}>{t.backParty}</button>
          ) : (
            <>
              <button type="button" className={s.go} onClick={start}>{t.runAgain}</button>
              <button type="button" className={s.ghost} onClick={() => setPhase("menu")}>{t.change}</button>
            </>
          )}
          <button type="button" className={s.ghost} onClick={() => { setPick(null); setShop(true); setPhase("menu"); }}>{t.looksCoins(coinsNow)}</button>
          <SponsorEndBrand locale={locale} />
        </div>
      )}
    </div>
  );
}

/** 1 = full (computers, iPhones and iPads), 0 = light (Android and other phones: no shadows, 1.5× pixels). */
function quality() {
  const ua = navigator.userAgent;
  return /iPhone|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || !/Mobi|Android/.test(ua) ? 1 : 0;
}
const TEAM_COLORS = ["#c8f53b", "#ff8a2c", "#5bc8ff", "#ff5c8a"];
/** The shoe colour and trail colours a World needs from a look. */
function lookOf(lk: Look) {
  const tr = item(lk.trail);
  return { char: (lk.char === "c-girl" ? "girl" : "boy") as Char, shoes: item(lk.shoes).color, trail: tr.kind === "trail" && tr.id !== "t-none" ? tr.colors ?? [tr.color] : [] };
}

