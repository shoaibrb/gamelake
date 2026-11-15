"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DROPS, THROWS, Race, Runner, Power } from "./engine";
import { isMuted, isMusicOn, releaseMusic, requestMusic, setMusic, setMusicIntensity, setMusicTrack, setMuted, unlock } from "../shared/sfx";
import { LOOKS, addCoins, buyOrWear, currentLook, item, owned, wallet } from "./looks";
import { rooftopMusic, rrSfx } from "./audio";
import { loadRunnerModel } from "./model";
import { loadEnvTextures } from "./assets";
import { World } from "./world";
import { useTable } from "../shared/useTable";
import { cleanCode, showCode, validCode } from "../shared/tableProtocol";
import { applyAct, makeRace, RoofClient, type Act, type LiveOut, type LiveSnap } from "./live";
import s from "./rooftoprush.module.css";

const COLORS = ["#c8f53b", "#ff6b2c", "#9b6dd6", "#1fd1c1", "#ff7aa8", "#ffd166", "#5b8def", "#ef476f"];
const NAMES = ["You", "Maya", "Leo", "Ana", "Kai", "Zed", "Rio", "Ivy"];
const POWER_NAME: Record<Power, string> = { speed: "Speed Boost", shield: "Bubble Shield", sticky: "Sticky Grenade", ice: "Ice Rink", double: "Double Jump", bread: "Bread Bag", balloon: "Water Balloon" };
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
  feed: { text: string; color: string; age: number }[]; throwAt: string | null; incoming: boolean; watching: string | null; reach: string | null; mate: string | null; pushedBy: string | null; counterT: number; grabbing: string | null; grabbedBy: string | null; breakTaps: number; team: number; turn: "L" | "R" | null; ev: string | null; over: boolean; sport: number; t: number; fallen: boolean;
};

export default function RooftopRush() {
  const [phase, setPhase] = useState<"menu" | "count" | "run" | "done">("menu");
  const [count, setCount] = useState(3);
  const [runners, setRunners] = useState(6);
  const [duos, setDuos] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [shop, setShop] = useState(false);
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
    locale: "en",
    onLive: (d) => {
      const m = d as LiveOut;
      if (m.k === "s" && m.st && (!client.current || client.current.matchId !== m.id)) startOnline.current(m);
      client.current?.onMsg(m, performance.now());
    },
  });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  // an invite link (?table=CODE) opens the party
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("table");
    if (c && validCode(c)) void table.join(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** Do something: at once on your screen; online it also goes to the table. */
  const act = (a: Act) => {
    const r = race.current;
    if (!r) return;
    if (client.current) client.current.act(a);
    else applyAct(r, r.runners[meIx.current], a);
  };

  // the runner model loads while the menu is up
  useEffect(() => { loadRunnerModel().catch(() => {}); loadEnvTextures(); }, []);
  const start = useCallback(async () => {
    unlock();
    try { await Promise.all([loadRunnerModel(), loadEnvTextures()]); } catch { /* drawn without what failed to load */ }
    const seed = (Math.random() * 1e9) | 0;
    const lk = currentLook(), mine = item(lk.hoodie).color;
    // your hoodie colour from the shop; a bot that would wear the same colour gets yours instead
    // (and one wearing a colour close to yours swaps to lime, so you always stand out)
    const near = (a: string, b: string) => { const p = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); const x = p(a), y = p(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 90; };
    const cols = COLORS.slice(0, runners).map((c, i) => (i === 0 ? mine : near(c, mine) ? (near(COLORS[0], mine) ? "#5b8def" : COLORS[0]) : c));
    const r = new Race({ seed, runners, names: NAMES.slice(0, runners), colors: cols, youIndex: 0, duos });
    race.current = r;
    meIx.current = 0;
    client.current = null;
    setOnline(false);
    world.current?.dispose();
    const tr = item(lk.trail);
    world.current = new World(canvas.current!, r, 0, /Mobi|Android/.test(navigator.userAgent) ? 0 : 1, { shoes: item(lk.shoes).color, trail: tr.kind === "trail" && tr.id !== "t-none" ? tr.colors ?? [tr.color] : [] });
    setPhase("count");
    setCount(3);
  }, [runners, duos]);

  // online: the table started a round; build the same race here and follow it
  startOnline.current = (sn: LiveSnap) => {
    const v = table.view;
    const seat = v?.you ?? 0;
    const names = Array.from({ length: sn.n }, (_, k) => (k === seat ? "You" : v?.seats[k]?.bot ? "Hops" : v?.seats[k]?.name ?? "Runner"));
    // two Hops in one race get told apart
    let h = 0;
    names.forEach((n, k) => { if (n === "Hops" && sn.bots[k]) names[k] = h++ ? `Hops ${h}` : "Hops"; });
    const r = makeRace(sn.seed, sn.n, names, sn.cols, sn.duos, sn.bots, seat);
    const lk = currentLook();
    const c = new RoofClient(seat, r, item(lk.hoodie).color);
    c.matchId = sn.id;
    client.current = c;
    race.current = r;
    meIx.current = seat;
    world.current?.dispose();
    const tr = item(lk.trail);
    world.current = new World(canvas.current!, r, seat, /Mobi|Android/.test(navigator.userAgent) ? 0 : 1, { shoes: item(lk.shoes).color, trail: tr.kind === "trail" && tr.id !== "t-none" ? tr.colors ?? [tr.color] : [] });
    unlock();
    setOnline(true);
    setShop(false);
    setPhase("count");
    setCount(Math.max(1, Math.ceil((sn.t0 - sn.now) / 1000)));
  };

  // own music while the game is open
  const [snd, setSnd] = useState({ sfx: false, music: false });
  useEffect(() => {
    setSnd({ sfx: !isMuted(), music: isMusicOn() });
    setMusicTrack(rooftopMusic);
    requestMusic();
    return () => { setMusicTrack(null); releaseMusic(); };
  }, []);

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
    let last = performance.now(), hudAt = 0;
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
      if (now - hudAt > 120) {
        hudAt = now;
        const me = r.runners[meIx.current];
        const s0 = r.course.sections[me.sec];
        const tgt = r.giveTarget(me);
        setHud({
          dist: Math.max(0, Math.round(r.S(me))), place: me.place, of: r.runners.length, coins: me.coins, power: me.power,
          target: tgt?.name ?? null, targetTrapped: !!tgt && tgt.trapped > 0, trapped: me.trapped > 0, wriggle: me.wriggle, out: me.out,
          flock: Math.max(0, Math.round(r.S(me) - r.chase)),
          board: [...r.runners].sort((a, b) => a.place - b.place).map((x) => ({ name: x.name, color: x.color, out: x.out, trapped: x.trapped > 0, shield: x.shield > 0, team: x.team })),
          feed: r.feed.filter((f) => r.t - f.t < 3.5 && (!/ bumped /.test(f.text) || f.text.includes("You"))).slice(-3).map((f) => ({ text: f.text.replace(/^You was /, "You were ").replace(/^You is /, "You are "), color: f.color, age: r.t - f.t })),
          turn: !me.turned && me.d > s0.len - 16 && me.d < s0.len + 1 ? s0.turn : null,
          throwAt: me.power && THROWS.includes(me.power) ? r.throwTarget(me, me.power)?.name ?? null : null,
          incoming: r.throws.some((th) => th.by !== meIx.current && th.sec === me.sec && th.lane === me.lane && Math.abs(th.d - (me.d + me.speed * (th.t1 - r.t))) < 2.2),
          watching: me.out && !r.over && r.t - me.outAt > 1.9 ? (r.runners.find((o) => !o.out && me.team >= 0 && o.team === me.team) ?? [...r.runners].filter((o) => !o.out).sort((a, b) => r.S(b) - r.S(a))[0])?.name ?? null : null,
          reach: r.pushReach(me)?.name ?? null, pushedBy: me.pushedBy >= 0 ? r.runners[me.pushedBy].name : null, counterT: me.counterT, mate: r.boostReach(me)?.name ?? null, team: me.team, grabbing: me.grabbing >= 0 ? r.runners[me.grabbing].name : null,
          grabbedBy: me.grabbedBy >= 0 ? r.runners[me.grabbedBy].name : null, breakTaps: me.breakTaps,
          ev: me.ev && r.t - me.ev.t < 1.4 ? me.ev.text : null, over: r.over, sport: me.sport, t: r.t, fallen: me.fall > 0,
        });
        if (r.over && phase === "run" && !ended) {
          ended = true;
          // the coins you picked up go into your wallet for the Looks shop
          addCoins(me.coins);
          setLookV((v) => v + 1);
          setTimeout(() => setPhase("done"), 900);
          const won = me.place === 1 || (me.team >= 0 && r.runners.some((x) => !x.out && x.team === me.team));
          (won ? rrSfx.win : rrSfx.lose)();
        }
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [phase]);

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
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    touch.current = { x: e.clientX, y: e.clientY, t: performance.now() };
  };
  const up = (e: React.PointerEvent) => {
    const t0 = touch.current;
    touch.current = null;
    const r = race.current;
    if (!t0 || !r || phase !== "run") return;
    const me = r.runners[meIx.current];
    const dx = e.clientX - t0.x, dy = e.clientY - t0.y;
    void me;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) { act("C"); return; }
    if (Math.abs(dx) > Math.abs(dy)) act(dx < 0 ? "L" : "R");
    else act(dy < 0 ? "J" : "S");
  };

  const give = () => act("G");
  const grab = () => act("A");
  const self = () => act("U");
  const v = table.view, inParty = table.phase !== "idle";
  const host = !!v && v.you === v.host;
  const duosMode = (v?.options.mode ?? "duos") === "duos";
  const partyLink = v ? `${window.location.origin}${window.location.pathname}?table=${v.code}` : "";
  const people = v ? v.seats.filter((p) => p && !p.bot).length : 0;

  return (
    <div className={s.wrap} ref={wrap} onPointerDown={down} onPointerUp={up}>
      <div className={s.sky} />
      <canvas ref={canvas} className={s.canvas} />
      <div ref={tags} className={s.tags}>
        {race.current?.runners.map((r: Runner) => (
          <div key={r.id} className={`${s.tag} ${r.id === meIx.current ? s.tagMe : ""}`} style={{ borderColor: r.color }}>
            <i style={{ background: r.color }} />
            {r.name}
          </div>
        ))}
      </div>

      {hud && phase !== "menu" && (
        <>
          <div className={s.top}>
            <div className={s.pill}><small>RUN</small><b>{hud.dist.toLocaleString("en")}</b><small> m</small></div>
            <div className={s.pill}><b className={s.lime}>{ord(hud.place)}</b><small> of {hud.of}</small></div>
            <div className={s.pill}><span className={s.coin} /><b>{hud.coins}</b></div>
          </div>
          <div className={s.board}>
            {hud.board.map((b, i) => (
              <div key={b.name} className={`${s.row} ${b.out ? s.rowOut : ""} ${b.name === "You" ? s.rowMe : ""}`}>
                <span className={s.n}>{i + 1}</span><i style={{ background: b.color }} />{b.name}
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
          {hud.incoming && !hud.out && <div className={s.incoming}>Incoming! Change lane</div>}
          {hud.out && hud.watching && (
            <div className={s.watch}>
              <span><small>CAUGHT BY THE FLOCK</small>Watching {hud.watching}</span>
              <button type="button" onClick={() => setPhase("done")}>Results</button>
            </div>
          )}
          {hud.turn && !hud.out && <div className={s.turn}>{hud.turn === "L" ? "⬅ Turn left" : "Turn right ➡"}</div>}
          {hud.ev && !hud.trapped && !hud.out && <div className={s.ev}>{hud.ev}</div>}
          {hud.trapped && !hud.out && (
            <div className={s.trapBox}>
              <b>Trapped!</b>
              <span>Tap or swipe fast to wriggle free, or wait for a friend</span>
              <div className={s.dots}>{[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className={k < hud.wriggle ? s.dotOn : ""} />)}</div>
            </div>
          )}
          {hud.grabbedBy && !hud.out && (
            <div className={s.trapBox}>
              <b>{hud.grabbedBy} grabbed you!</b>
              <span>Tap or swipe fast to break free. Break free in time and {hud.grabbedBy} falls over.</span>
              <div className={s.dots}>{[0, 1, 2, 3, 4].map((k) => <i key={k} className={k < hud.breakTaps ? s.dotOn : ""} />)}</div>
            </div>
          )}
          {!hud.out && hud.pushedBy && (
            <button type="button" className={s.counterBtn} onClick={grab}>
              COUNTER!<small>{hud.pushedBy} is pushing you · tap or Q</small>
              <i style={{ width: `${Math.max(0, hud.counterT / 0.5) * 100}%` }} />
            </button>
          )}
          {!hud.out && !hud.pushedBy && (hud.mate || hud.reach) && (
            <button type="button" className={`${s.grabBtn} ${hud.mate ? s.boostBtn : ""}`} onClick={grab}>
              <span>{hud.mate ? "🚀" : "✋"}</span>
              {hud.mate ? `Boost ${hud.mate}` : `Push ${hud.reach}`}
              <kbd className={s.kbd}>Q</kbd>
            </button>
          )}
          {!hud.out && (
            <div className={`${s.flock} ${hud.flock < 12 ? s.flockNear : ""}`}><i />Pigeon flock <b>{hud.flock} m</b></div>
          )}
          {!hud.out && (
            <div className={s.pw}>
              {hud.power && DROPS.includes(hud.power) && (
                <button type="button" key={"d" + hud.power} className={`${s.pwChip} ${s.pwDrop}`} onClick={self}>Drop ⬇ <kbd className={s.kbd}>E</kbd></button>
              )}
              {hud.power && THROWS.includes(hud.power) && (
                <button type="button" key={"t" + hud.power} className={`${s.pwChip} ${s.pwThrow}`} onClick={self}>
                  {hud.throwAt ? `Throw at ${hud.throwAt}` : "Throw ahead"} <kbd className={s.kbd}>E</kbd>
                </button>
              )}
              {hud.power && !DROPS.includes(hud.power) && !THROWS.includes(hud.power) && hud.target && (
                <button type="button" key={"g" + hud.power} className={`${s.pwChip} ${s.pwGive}`} onClick={give}>
                  {hud.targetTrapped ? `Free ${hud.target}` : `Give ${hud.target}`} <kbd className={s.kbd}>R</kbd>
                </button>
              )}
              {hud.power && !DROPS.includes(hud.power) && !THROWS.includes(hud.power) && (
                <button type="button" key={"u" + hud.power} className={s.pwChip} onClick={self}>Use <kbd className={s.kbd}>E</kbd></button>
              )}
              <span className={`${s.pwSlot} ${hud.power ? s.pwFull : ""}`} title={hud.power ? POWER_NAME[hud.power] : "Run through a power-up"}>
                {hud.power ? <PowerIcon p={hud.power} /> : "?"}
              </span>
            </div>
          )}
        </>
      )}

      {phase === "count" && <div className={s.count}>{count || "Run!"}</div>}

      {phase === "menu" && !shop && !inParty && (
        <div className={s.card}>
          <h1>Rooftop Scramble <span className={s.badge}>Playtest</span></h1>
          <p>Run the rooftops, dodge, jump and slide. Bump others aside, free friends caught in the laundry, and keep ahead of the pigeon flock. Last runner standing wins.</p>
          <div className={s.label}>Mode</div>
          <div className={s.chips}>
            <button type="button" className={!duos ? s.on : ""} onClick={() => setDuos(false)}>Solo</button>
            <button type="button" className={duos ? s.on : ""} onClick={() => { setDuos(true); if (runners % 2) setRunners(runners + 1); }}>Duos</button>
          </div>
          <div className={s.label}>Runners</div>
          <div className={s.chips}>
            {[2, 4, 6, 8].map((n) => (
              <button type="button" key={n} className={runners === n ? s.on : ""} onClick={() => setRunners(n)}>{n}</button>
            ))}
          </div>
          <div className={s.label}>Sound</div>
          <div className={s.chips}>
            <button type="button" className={snd.sfx ? s.on : ""} onClick={() => { unlock(); setMuted(snd.sfx); setSnd({ ...snd, sfx: !snd.sfx }); }}>Effects {snd.sfx ? "on" : "off"}</button>
            <button type="button" className={snd.music ? s.on : ""} onClick={() => { unlock(); setMusic(!snd.music); setSnd({ ...snd, music: !snd.music }); }}>Music {snd.music ? "on" : "off"}</button>
          </div>
          <p className={s.note}>Empty seats are played by Hops. Play with friends makes a party of up to 8: share the link, pick seats, race together.</p>
          <ul className={s.keys}>
            <li><b>Phone</b> swipe left/right to change lane and to turn at corners, up to jump, down to slide</li>
            <li><b>Keyboard</b> ← → / A D move and turn · ↑ / W / Space jump · ↓ / S / Shift slide · Q push, boost or counter · E use power-up · R give it</li>
            <li><b>Power-ups</b> Speed, Shield and Double Jump: use on yourself or give. Sticky Grenade and Ice Rink: drop behind you to trip whoever follows. Bread Bag and Water Balloon: throw at someone up ahead (a red ring shows where it lands, so they can dodge). Bread brings the pigeons down on whoever it hits (and on you, if you run through your own crumbs); a balloon knocks them off balance and leaves a puddle. Throwing slows you down. Boxes near the back of the race hold more throwables.</li>
            <li><b>Duos</b> you and your teammate pass through each other. Get right behind them and Boost to launch them into a long leap ahead. Pushes and bumps never hit your teammate (but goo and ice they drop do). The last team still running wins.</li>
            <li><b>Push</b> next to or right behind someone, push them off balance (into an obstacle if one is there). Pushed? Counter in time and they fall instead.</li>
          </ul>
          <button type="button" className={s.go} onClick={start}>Start run</button>
          {table.available && (
            <>
              <button type="button" className={s.friends} onClick={() => void table.invite(8, { mode: "duos" })}>Play with friends</button>
              <form className={s.joinRow} onSubmit={(e) => { e.preventDefault(); const c = cleanCode(codeIn); if (validCode(c)) void table.join(c); }}>
                <input value={codeIn} onChange={(e) => setCodeIn(e.target.value)} placeholder="Party code" maxLength={8} aria-label="Party code" />
                <button type="submit" disabled={!validCode(cleanCode(codeIn))}>Join</button>
              </form>
            </>
          )}
          {table.problem && <p className={s.note}>{table.problem === "full" ? "That party is full or already running." : table.problem === "gone" ? "That party has ended." : "Online play isn't available right now."}</p>}
          <button type="button" className={s.ghost} onClick={() => setShop(true)}>Looks · {coinsNow} coins</button>
        </div>
      )}

      {shop && (phase === "menu" || phase === "done") && (
        <div className={s.card}>
          <h1>Looks <small>{coinsNow} coins</small></h1>
          {(["hoodie", "shoes", "trail"] as const).map((kind) => {
            const have = owned(), lk = currentLook();
            return (
              <div key={kind + lookV}>
                <div className={s.label}>{kind === "hoodie" ? "Hoodie" : kind === "shoes" ? "Shoes" : "Trail"}</div>
                <div className={s.looks}>
                  {LOOKS.filter((l) => l.kind === kind).map((l) => {
                    const on = lk[kind] === l.id, got = have.has(l.id), afford = coinsNow >= l.price;
                    return (
                      <button type="button" key={l.id} className={`${s.look} ${on ? s.on : ""}`} disabled={!got && !afford}
                        onClick={() => { if (buyOrWear(l.id)) { rrSfx.pickup(); setLookV((v) => v + 1); } }}>
                        <span className={s.swatch} style={{ background: l.colors ? `linear-gradient(90deg, ${l.colors.join(",")})` : l.color, borderStyle: l.id === "t-none" ? "dashed" : "solid" }} />
                        <span>{l.name}</span>
                        <small>{on ? "Wearing" : got ? "Wear" : `${l.price} coins`}</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <p className={s.note}>Collect coins on your runs to unlock more.</p>
          <button type="button" className={s.go} onClick={() => setShop(false)}>Done</button>
        </div>
      )}

      {inParty && (phase === "menu" || (phase === "done" && v?.status !== "playing" && partyBack)) && !shop && (
        <div className={s.card}>
          <h1>Party {v && <small>{showCode(v.code)}</small>}</h1>
          {!v ? (
            <p>{table.phase === "searching" ? "Making your party…" : "Joining the party…"}</p>
          ) : (
            <>
              <div className={s.inviteRow}>
                <button type="button" className={s.ghostSm} onClick={() => { if (navigator.share) void navigator.share({ title: "Rooftop Scramble", text: `Join my Rooftop Scramble party (code ${showCode(v.code)})`, url: partyLink }).catch(() => {}); else void navigator.clipboard?.writeText(partyLink); }}>
                  Invite friends
                </button>
                <span>Code <b>{showCode(v.code)}</b></span>
              </div>
              <div className={s.label}>Mode</div>
              <div className={s.chips}>
                {(["duos", "solo"] as const).map((m) => (
                  <button type="button" key={m} className={(v.options.mode ?? "duos") === m ? s.on : ""} disabled={!host || v.status === "playing"} onClick={() => table.setOptions({ mode: m })}>
                    {m === "duos" ? "Duos" : "Solo"}
                  </button>
                ))}
              </div>
              <div className={s.label}>{duosMode ? "Teams · tap a seat to sit there" : "Runners · tap a seat to sit there"}</div>
              <div className={duosMode ? s.teams : s.seatGrid}>
                {(duosMode ? [0, 1, 2, 3] : [0]).map((t) => (
                  <div key={t} className={duosMode ? s.team : s.seatList}>
                    {duosMode && <span className={s.teamNo}>Team {t + 1}</span>}
                    {(duosMode ? [t * 2, t * 2 + 1] : v.seats.map((_, i) => i)).map((i) => {
                      const p = v.seats[i], me = i === v.you, empty = !p || p.bot;
                      return (
                        <button type="button" key={i} className={`${s.seat} ${me ? s.seatMe : ""} ${empty ? s.seatEmpty : ""}`} disabled={me || !empty || v.status === "playing"} onClick={() => table.send({ t: "seat", seat: i })}>
                          <i style={{ background: empty ? "transparent" : COLORS[i % COLORS.length] }} />
                          {me ? `${p?.name ?? "You"} (you)` : p && !p.bot ? p.name : empty ? (p?.bot ? "Hops · tap to sit" : "Empty · tap to sit") : ""}
                          {p && !p.bot && i === v.host && <em>host</em>}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className={s.note}>{people} of 8 here. Empty seats are run by Hops.</p>
              {host ? (
                <>
                  <button type="button" className={s.ghost} disabled={v.status === "playing"} onClick={() => table.send({ t: "shuffle" })}>Shuffle {duosMode ? "teams" : "seats"}</button>
                  <button type="button" className={s.go} disabled={people < 2 || v.status === "playing"} onClick={() => { unlock(); setPartyBack(false); table.start(); }}>
                    {people < 2 ? "Waiting for friends…" : v.round > 0 ? "Next round" : "Start the race"}
                  </button>
                </>
              ) : (
                <p className={s.note}>{v.status === "playing" ? "A round is running…" : `Waiting for ${v.seats[v.host]?.name ?? "the host"} to start.`}</p>
              )}
            </>
          )}
          <button type="button" className={s.ghost} onClick={() => { table.leave(); client.current = null; setOnline(false); setPhase("menu"); }}>Leave party</button>
        </div>
      )}

      {phase === "done" && hud && !shop && !(inParty && partyBack) && (
        <div className={s.card}>
          <h1>{hud.place === 1 || (race.current?.over && hud.team >= 0 && race.current.runners.some((x) => !x.out && x.team === hud.team)) ? "You win! 👑" : hud.out ? "Caught by the flock" : "Run over"}</h1>
          <div className={s.stats}>
            <div><b>{ord(hud.place)}</b><small>place</small></div>
            <div><b>{hud.dist.toLocaleString("en")} m</b><small>distance</small></div>
            <div><b>{hud.coins}</b><small>coins</small></div>
            <div><b>{hud.sport}</b><small>good sport</small></div>
          </div>
          <p className={s.note}>Round time {Math.floor(hud.t / 60)}:{String(Math.floor(hud.t % 60)).padStart(2, "0")}</p>
          {online ? (
            <button type="button" className={s.go} onClick={() => setPartyBack(true)}>Back to the party</button>
          ) : (
            <>
              <button type="button" className={s.go} onClick={start}>Run again</button>
              <button type="button" className={s.ghost} onClick={() => setPhase("menu")}>Change runners</button>
            </>
          )}
          <button type="button" className={s.ghost} onClick={() => setShop(true)}>Looks · {coinsNow} coins</button>
        </div>
      )}
    </div>
  );
}

const ord = (n: number) => n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");
