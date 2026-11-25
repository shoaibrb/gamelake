"use client";

/**
 * Tower Defense (approved 23 Nov 2026: the 3D hex island from the KayKit CC0 kit): skeletons march along the roads of a hex
 * island to the castle; towers on the hexes beside the road stop them. 12 maps unlocked one by one, Easy / Normal / Hard,
 * three stars a map by lives kept. Own frame (Cozy kit): the island fills the body edge to edge and the start card sits on it.
 * The 3D board (game.ts, three.js) comes in with import() on mount, behind the start card; Play fills as it arrives.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, type PeekProps } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor } from "../shared/gpuTier";
import { No3d } from "../shared/No3d";
import { MAPS } from "./maps";
import { TOWERS, TOWER_KINDS, STEP, biomeOf, groupsOf, held, refund, starsFor, wavesIn, type Diff, type EnemyKind, type State, type TowerKind } from "./engine";
import { advise } from "./teach";
import { tdStrings } from "./strings";
import { follow, type Rival, type TdSnap } from "./live";
import type { Snapshot, TDGame, TowerInfo } from "./game";
import type { Ev } from "./engine";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { peekPlayLink } from "../shared/playLink";
import s from "./towerdefense.module.css";

const FONTS = "/fonts/towerdefense.css";
const PICK = "gl-td-pick";
const STARS_KEY = "gl-td-stars";
const QUALITY = "gl-td-q";
/** Endless: the most waves held per map and difficulty. */
const ENDLESS_KEY = "gl-td-endless";
/** The files the board waits for (also in game.ts as ART; not imported from there: that would pull three.js in). */
const ART = ["/towerdefense/kit.glb", "/towerdefense/minion.glb", "/towerdefense/warrior.glb", "/towerdefense/rogue.glb", "/towerdefense/mage.glb", "/towerdefense/knight.glb"];
const DK: Record<Diff, "e" | "m" | "h"> = { easy: "e", medium: "m", hard: "h" };
const WORLD = { meadow: 0, frost: 1, high: 2 } as const;
type Progress = Record<string, Partial<Record<"e" | "m" | "h", number>>>;

function store<T>(k: string, v?: T): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
/** "3/10" on a map; just "3" in Endless and a race (a race's cap is only a safety stop). */
const waveText = (sn: { wave: number; waves: number }, endless: boolean) => (Number.isFinite(sn.waves) && !endless ? `${sn.wave}/${sn.waves}` : String(sn.wave));
const bestOf = (p: Progress, id: string) => Math.max(0, ...Object.values(p[id] ?? {}).map((n) => n ?? 0));
const openMap = (p: Progress, i: number) => i === 0 || bestOf(p, MAPS[i - 1].id) > 0;
const totalStars = (p: Progress) => Object.values(p).reduce((a, d) => a + Object.values(d).reduce((b, n) => b + (n ?? 0), 0), 0);

const TOWER_ICON: Record<TowerKind, string> = {
  archer: "/towerdefense/icons/archer.webp",
  catapult: "/towerdefense/icons/catapult.webp",
  mage: "/towerdefense/icons/mage.webp",
  knights: "/towerdefense/icons/knights.webp",
};
const ENEMY_ICON: Record<EnemyKind, string> = {
  minion: "/towerdefense/icons/minion.webp",
  warrior: "/towerdefense/icons/warrior.webp",
  rogue: "/towerdefense/icons/rogue.webp",
  mage: "/towerdefense/icons/emage.webp",
  boss: "/towerdefense/icons/warrior.webp",
};
const HEART = <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />;
const COIN = (
  <>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" />
  </>
);
const FLAG = <path d="M6 21V4M6 4h11l-2 4 2 4H6" />;
const PLAYI = <path d="M7 5l12 7-12 7z" fill="currentColor" />;
const FAST = <path d="M4 6l8 6-8 6zM12 6l8 6-8 6z" fill="currentColor" />;
const PAUSEI = <path d="M8 5v14M16 5v14" />;
const INF = <path d="M7 9a3 3 0 1 0 0 6c2.5 0 7.5-6 10-6a3 3 0 1 1 0 6c-2.5 0-7.5-6-10-6z" />;
const SWORDS = <path d="M4 4l9 9M4 4h4M4 4v4M20 4l-9 9M20 4h-4M20 4v4M7 15l-3 3 2 2 3-3M17 15l3 3-2 2-3-3" />;

type Gold = { key: number; x: number; y: number; n: number };
type Sel = { col: number; row: number; tower: TowerInfo | null; buildable: boolean };

export function TowerDefense({ locale }: { locale: Locale }) {
  const t = tdStrings[locale];
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [online, setOnline] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [diff, setDiff] = useState<Diff>("medium");
  const [mapI, setMapI] = useState(0);
  const [prog, setProg] = useState<Progress>({});
  const [ebest, setEbest] = useState<Progress>({});
  /** The game on the island is Endless (offline). */
  const [endless, setEndless] = useState(false);
  /** Race: the rival's numbers from the table. */
  const [rival, setRival] = useState<Rival | null>(null);
  const pendingEndless = useRef(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [queued, setQueued] = useState(false);
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [sel, setSel] = useState<Sel | null>(null);
  const [armed, setArmed] = useState<TowerKind | null>(null);
  const [golds, setGolds] = useState<Gold[]>([]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const ctl = useCozy();
  const stage = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const game = useRef<TDGame | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const taught = useRef(false);
  const goldKey = useRef(0);
  const started = useRef(0);
  const insets = useRef({ top: 0, bottom: 0, left: 0, right: 0 });
  const [wide, setWide] = useState(true);
  /** The start screen side by side (map | panel) or stacked; the bar drops the title when the frame is tight. */
  const [menuWide, setMenuWide] = useState(true);
  const [tight, setTight] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const lastWave = useRef(0);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, q: string, pop = false) => {
    setMood(m);
    setQuip(q);
    if (pop) {
      setBubble(q);
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
      bubbleTimer.current = setTimeout(() => setBubble(null), 5200);
    }
  }, []);

  // ---- loading the board (behind the start card) -------------------------------------------------------------
  const progress = useLoadProgress({ game: "towerdefense", files: ART, on: !ready });
  const finishRef = useRef<(st: State) => void>(() => {});
  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    const p = store<Progress>(STARS_KEY) ?? {};
    setProg(p);
    setEbest(store<Progress>(ENDLESS_KEY) ?? {});
    const pk = store<{ d?: Diff; m?: number }>(PICK);
    if (pk?.d === "easy" || pk?.d === "medium" || pk?.d === "hard") setDiff(pk.d);
    if (typeof pk?.m === "number" && pk.m >= 0 && pk.m < MAPS.length && openMap(p, pk.m)) setMapI(pk.m);
    else {
      // the first map not yet won
      const i = MAPS.findIndex((m) => bestOf(p, m.id) === 0);
      setMapI(i < 0 ? MAPS.length - 1 : i);
    }
    let gone = false;
    const el = host.current;
    if (!el) return;
    const touch = matchMedia("(pointer: coarse)").matches;
    const tier = tierFor(QUALITY, touch);
    import("./game")
      .then(({ mountTD }) =>
        mountTD(el, {
          tier,
          touch,
          onSnap: (sn) => setSnap(sn),
          onTap: (tp) => onTapRef.current(tp),
          onGold: (x, y, n) => {
            const r = stage.current?.getBoundingClientRect();
            if (!r) return;
            const key = ++goldKey.current;
            setGolds((g) => [...g.slice(-14), { key, x: x - r.left, y: y - r.top, n }]);
            setTimeout(() => setGolds((g) => g.filter((q) => q.key !== key)), 900);
          },
          onEnd: (st) => finishRef.current(st),
          onSlow: (lower) => saveTier(QUALITY, lower),
          insets: () => insets.current,
        }),
      )
      .then((g) => {
        if (gone) return g.dispose();
        game.current = g;
        setReady(true);
      })
      .catch(() => !gone && setFailed(true));
    return () => {
      gone = true;
      game.current?.dispose();
      game.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the room the start panel or the dock takes, so the camera keeps the island clear of it (layout redo, 26 Nov 2026:
  // nothing floats over the island any more; the panel and the dock sit flush with the frame's edges)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth, h = el.clientHeight;
      const isWide = w >= 820 && w > h * 1.1;
      const mw = w >= 700 && w > h * 1.05;
      setWide(isWide);
      setMenuWide(mw);
      setTight(w < 1080);
      if (phase === "menu") {
        const p = panelRef.current;
        insets.current = mw ? { top: 8, bottom: 8, left: 8, right: (p?.offsetWidth ?? w * 0.48) + 8 } : { top: 8, bottom: (p?.offsetHeight ?? h * 0.6) + 8, left: 6, right: 6 };
      } else {
        const d = dockRef.current?.offsetHeight ?? (isWide ? 104 : 190);
        insets.current = isWide ? { top: 46, bottom: d + 6, left: 6, right: 6 } : { top: 8, bottom: d + 58, left: 4, right: 4 };
      }
      game.current?.resize();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (panelRef.current) ro.observe(panelRef.current);
    if (dockRef.current) ro.observe(dockRef.current);
    return () => ro.disconnect();
  }, [ready, phase, wide, menuWide]);

  // the start card sits on the map it would open
  useEffect(() => {
    if (ready && phase === "menu" && !online) game.current?.show(mapI);
  }, [ready, phase, mapI, online]);

  // ---- starting a map ------------------------------------------------------------------------------------
  const begin = useCallback(
    (mi: number, d: Diff, e = false) => {
      const g = game.current;
      if (!g) return;
      setEnd(null);
      setSel(null);
      setArmed(null);
      taught.current = false;
      lastWave.current = 0;
      started.current = 0;
      g.remote(null);
      g.start(mi, d, e);
      setEndless(e);
      g.select(null);
      g.hint(null);
      say("idle", t.hop.start);
    },
    [say, t],
  );
  const play = (e = false) => {
    unlock();
    pendingEndless.current = e;
    store(PICK, { d: diff, m: mapI });
    if (online) {
      table.leave();
      setOnline(false);
    }
    setPhase("play");
    if (!ready) {
      setQueued(true);
      return;
    }
    begin(mapI, diff, e);
  };
  useEffect(() => {
    if (ready && queued) {
      setQueued(false);
      begin(mapI, diff, pendingEndless.current);
    }
  }, [ready, queued, begin, mapI, diff]);
  const toMenu = () => {
    if (online) {
      table.leave();
      setOnline(false);
      game.current?.remote(null);
    }
    game.current?.setPaused(true);
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  // ---- Defend together: the table runs the game, this page replays it ------------------------------------------
  const onSnap = useRef<(d: TdSnap | null) => void>(() => undefined);
  const table = useTable({ game: "towerdefense", locale, onLive: (d) => onSnap.current(d as TdSnap | null) });
  const isRace = online && table.view?.options?.mode === "race";
  const raceRef = useRef({ race: false, rival: null as Rival | null, mine: 0 });
  raceRef.current.race = isRace;
  raceRef.current.rival = rival;
  const round = useOnlineRound({
    table,
    locale,
    game: "towerdefense",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    // Defend together ends on the game's own card; a race on the table's result, with both counts of waves held
    setEnd: (e) => {
      if (!raceRef.current.race) return;
      const rv = raceRef.current.rival;
      setEnd(e ? { ...e, cells: [...e.cells, { label: t.heldLabel, value: String(raceRef.current.mine) }, { label: t.rivalHeld, value: String(rv?.[0] ?? 0) }] } : null);
    },
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: !isRace,
  });
  const net = useRef<{ gen: number; st: State | null; seen: { n: number }; askedAt: number }>({ gen: -1, st: null, seen: { n: 0 }, askedAt: 0 });
  const live = online && table.phase === "live";
  const sendLive = useCallback((d: unknown) => table.send({ t: "live", d }), [table]);
  const goTogether = useCallback(
    (m: number, d: Diff) => {
      unlock();
      setEnd(null);
      sendLive({ k: "go", m, d });
    },
    [sendLive],
  );
  // every round (a race's rematch too) the table starts with no game: the inviter opens the map both of you play
  const vg = (table.view?.g as { g?: number } | undefined)?.g ?? 0;
  const vround = table.view?.round ?? 0;
  const sentGo = useRef(-1);
  useEffect(() => {
    net.current = { gen: -1, st: null, seen: { n: 0 }, askedAt: 0 };
    setRival(null);
  }, [vround]);
  useEffect(() => {
    const g = game.current;
    if (!g || !live) return;
    g.remote((a) => sendLive(a));
    const v = table.view;
    if (v && v.you === 0 && v.status === "playing" && vg === 0 && sentGo.current !== v.round) {
      sentGo.current = v.round;
      goTogether(mapI, diff);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, ready, vround, table.view?.status, vg]);
  onSnap.current = (d) => {
    const g = game.current;
    if (!d || !g || !online) return;
    const n = net.current;
    const fresh = d.g !== n.gen;
    if (fresh) {
      if (!d.full) {
        // a new game we don't have yet: the whole of it is on its way (or ask for it)
        if (performance.now() - n.askedAt > 1000) {
          n.askedAt = performance.now();
          sendLive({ k: "full" });
        }
        return;
      }
      n.gen = d.g;
      n.st = null;
      n.seen = { n: 0 };
      setEnd(null);
      setSel(null);
      setArmed(null);
      lastWave.current = 0;
      taught.current = false;
    }
    const ev: Ev[] = [];
    const r = follow(fresh ? null : n.st, d, n.seen, (st) => ev.push(...st.ev));
    n.st = r.st;
    raceRef.current.mine = held(r.st);
    if (d.o) {
      const o2 = d.o;
      setRival((pv) => {
        if (pv && pv.join() === o2.join()) return pv;
        // the rival's castle just fell while this one stands: say what it takes to win
        if (o2[3] && !pv?.[3] && !r.st.over) say("happy", t.rivalFell(o2[0]), true);
        return o2;
      });
    }
    g.adopt(r.st, ev, fresh);
    if (fresh) {
      setPhase("play");
      say("happy", raceRef.current.race ? t.raceSub : t.hop.partner(round.view?.seats.find((_, i) => i !== round.view?.you)?.name ?? o.hop), true);
    }
    if (r.resync && performance.now() - n.askedAt > 1000) {
      n.askedAt = performance.now();
      sendLive({ k: "full" });
    }
  };
  const playTogether = () => {
    unlock();
    store(PICK, { d: diff, m: mapI });
    net.current = { gen: -1, st: null, seen: { n: 0 }, askedAt: 0 };
    sentGo.current = -1;
    setOnline(true);
    setPhase("play");
  };
  // Race: a private table whose option says so; the invite card with its code opens at once
  const raceFriend = () => {
    playTogether();
    void table.invite(2, { mode: "race" });
  };
  // a friend's invite link (?table=CODE) or a Together link (?play=…) opens online straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setOnline(true);
      setPhase("play");
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) {
      setOnline(true);
      setPhase("play");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  const peek = useMenuPeek(phase === "play", () => game.current?.setPaused(true));
  // the Menu card holds the battle still; closing it carries on where it was
  useEffect(() => {
    if (phase === "play") game.current?.setPaused(peek.on);
  }, [peek.on, phase]);

  // ---- the end of a map --------------------------------------------------------------------------------
  finishRef.current = (st: State) => {
    const def = MAPS[st.map];
    if (online && raceRef.current.race) {
      // the race goes on until the table says who held longer
      const name = round.view?.seats.find((_, i) => i !== round.view?.you)?.name ?? o.hop;
      say("nervous", t.youFell(name), true);
      return;
    }
    if (st.endless && !online) {
      finishEndless(st);
      return;
    }
    const won = st.over === "won";
    const stars = starsFor(st);
    const p = { ...(store<Progress>(STARS_KEY) ?? {}) };
    if (won && !taught.current && !online) {
      const cur = p[def.id] ?? {};
      if ((cur[DK[st.diff]] ?? 0) < stars) p[def.id] = { ...cur, [DK[st.diff]]: stars };
      store(STARS_KEY, p);
      setProg(p);
    }
    const pr = profile ?? loadProfile();
    const together = online;
    const r = recordGame(pr, {
      won,
      score: won ? stars * 1000 + st.lives * 10 : st.wave * 10,
      difficulty: "towerdefense-stars",
      board: totalStars(p),
      daily: null,
      // the stars board counts maps held alone; a map held together still earns XP
      ...(taught.current || together ? { practice: true } : {}),
    });
    setProfile({ ...pr });
    if (won) {
      particles.current?.fireworks();
      haptic([10, 30, 10]);
    }
    say(won ? "win" : "lost", won ? t.hop.won : t.hop.lost);
    const secs = Math.round(st.tick * STEP);
    const next = st.map + 1 < MAPS.length && won ? st.map + 1 : null;
    const lostMax = Math.ceil(st.maxLives * 0.1);
    setTimeout(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? t.won : t.lost,
          body: won ? `${t.wonBody(st.lives, st.maxLives)} ${stars < 3 ? t.starRule(lostMax) : ""}`.trim() : t.lostBody(st.wave, def.waves),
          stars: won ? stars : 0,
          cells: [
            { label: t.livesKept, value: `${st.lives}/${st.maxLives}` },
            { label: t.killed, value: String(st.killed) },
            { label: t.time, value: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: false,
          primary: together
            ? next !== null
              ? { label: t.nextMap, onClick: () => goTogether(next, st.diff) }
              : { label: t.again, onClick: () => goTogether(st.map, st.diff) }
            : next !== null
              ? { label: t.nextMap, onClick: () => { setMapI(next); store(PICK, { d: st.diff, m: next }); begin(next, st.diff); } }
              : { label: t.again, onClick: () => begin(st.map, st.diff) },
          secondary: { label: t.changeMap, onClick: () => { setEnd(null); toMenu(); } },
        }),
      900,
    );
  };

  const finishEndless = (st: State) => {
    const def = MAPS[st.map];
    const h = held(st);
    const eb = { ...(store<Progress>(ENDLESS_KEY) ?? {}) };
    const prev = eb[def.id]?.[DK[st.diff]] ?? 0;
    const best = !taught.current && h > prev;
    if (best) {
      eb[def.id] = { ...(eb[def.id] ?? {}), [DK[st.diff]]: h };
      store(ENDLESS_KEY, eb);
      setEbest(eb);
    }
    const pr = profile ?? loadProfile();
    const r = recordGame(pr, {
      won: best,
      score: h,
      difficulty: "towerdefense-endless",
      board: h,
      daily: null,
      ...(taught.current ? { practice: true } : {}),
    });
    setProfile({ ...pr });
    if (best) particles.current?.fireworks();
    say(best ? "win" : "lost", best ? t.newBestHeld : t.hop.lost);
    const secs = Math.round(st.tick * STEP);
    setTimeout(
      () =>
        setEnd({
          result: best ? "won" : "lost",
          title: best ? t.newBestHeld : t.lost,
          body: `${t.heldBody(h)} ${t.bestHeld(Math.max(prev, h))}`,
          cells: [
            { label: t.heldLabel, value: String(h) },
            { label: t.killed, value: String(st.killed) },
            { label: t.time, value: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: best,
          primary: { label: t.again, onClick: () => begin(st.map, st.diff, true) },
          secondary: { label: t.changeMap, onClick: () => { setEnd(null); toMenu(); } },
        }),
      900,
    );
  };

  // ---- Hops' running commentary on the waves -------------------------------------------------------------
  useEffect(() => {
    if (!snap || snap.wave === lastWave.current || snap.over) return;
    lastWave.current = snap.wave;
    const st = game.current?.state();
    if (!st) return;
    const w = groupsOf(st, snap.wave);
    const mageBefore = () => Array.from({ length: snap.wave - 1 }, (_, i) => groupsOf(st, i + 1)).some((x) => x.some((y) => y.kind === "mage"));
    if (w.some((g) => g.kind === "boss")) say("nervous", t.hop.boss, true);
    else if (w.some((g) => g.kind === "mage") && !mageBefore())
      say("think", t.hop.necro, true);
    else say("nervous", t.hop.wave(snap.wave));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap?.wave]);
  const lives = useRef(0);
  useEffect(() => {
    if (!snap) return;
    if (snap.lives < lives.current && !snap.over) say("nervous", t.hop.leak);
    lives.current = snap.lives;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap?.lives]);

  // ---- taps on the board and the tray ------------------------------------------------------------------
  const onTapRef = useRef<(tp: Sel | null) => void>(() => {});
  onTapRef.current = (tp) => {
    const g = game.current;
    if (!g || phase !== "play" || end) return;
    unlock();
    g.hint(null);
    if (!tp) {
      setSel(null);
      g.select(null);
      return;
    }
    if (tp.tower) {
      setArmed(null);
      setSel(tp);
      g.select(tp, tp.tower.kind);
      return;
    }
    if (!tp.buildable) {
      setSel(null);
      g.select(null);
      say("think", t.noBuild);
      return;
    }
    if (armed) {
      tryBuild(tp.col, tp.row, armed);
      return;
    }
    setSel(tp);
    g.select(tp, null);
  };
  const tryBuild = (col: number, row: number, kind: TowerKind) => {
    const g = game.current;
    if (!g) return;
    if ((snap?.gold ?? 0) < TOWERS[kind][0].cost) {
      say("think", t.noGold);
      return;
    }
    if (g.build(col, row, kind)) {
      say("happy", t.hop.built(t.towers[kind]));
      const tw = g.state()?.towers.find((x) => x.col === col && x.row === row);
      if (tw) {
        const info = { id: tw.id, kind: tw.kind, lvl: tw.lvl, col, row };
        setSel({ col, row, tower: info, buildable: false });
        g.select({ col, row }, kind);
      }
      setArmed(null);
    }
  };
  const pickKind = (k: TowerKind) => {
    unlock();
    const g = game.current;
    if (sel && !sel.tower && sel.buildable) {
      tryBuild(sel.col, sel.row, k);
      return;
    }
    setArmed(armed === k ? null : k);
    setSel(null);
    g?.select(null);
    say("think", t.pickHex);
  };
  const selTower = sel?.tower ? game.current?.state()?.towers.find((x) => x.id === sel.tower!.id) : null;
  const doUpgrade = () => {
    if (!selTower) return;
    if (game.current?.upgrade(selTower.id)) game.current.select({ col: selTower.col, row: selTower.row }, selTower.kind);
    else say("think", t.noGold);
  };
  const doSell = () => {
    if (!selTower) return;
    game.current?.sell(selTower.id);
    setSel(null);
    game.current?.select(null);
  };
  const sendWave = () => {
    unlock();
    game.current?.sendWave();
  };

  // Teach me: Hops lights the best hex (or tower) and says why; the run becomes practice
  const useTeach = () => {
    const g = game.current;
    const st = g?.state();
    if (!g || !st || st.over) return;
    unlock();
    taught.current = true;
    const a = advise(st);
    if (a.k === "build") {
      g.hint({ col: a.col, row: a.row });
      setSel({ col: a.col, row: a.row, tower: null, buildable: true });
      g.select({ col: a.col, row: a.row }, a.kind);
      setArmed(null);
      say("think", t.hop.teachBuild(t.towers[a.kind]));
    } else if (a.k === "up") {
      const tw = st.towers.find((x) => x.id === a.id)!;
      g.hint({ col: tw.col, row: tw.row });
      setSel({ col: tw.col, row: tw.row, tower: { id: tw.id, kind: tw.kind, lvl: tw.lvl, col: tw.col, row: tw.row }, buildable: false });
      g.select({ col: tw.col, row: tw.row }, tw.kind);
      say("think", t.hop.teachUp(t.towers[a.kind]));
    } else if (a.k === "send") say("happy", t.hop.teachSend);
    else say("think", t.hop.teachWait);
  };

  // keys: 1–4 pick a tower, Space sends the wave, P pauses, F fast, Escape lets go
  useEffect(() => {
    if (phase !== "play" || peek.on) return;
    const on = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /input|textarea/i.test(e.target.tagName)) return;
      const k = TOWER_KINDS[Number(e.key) - 1];
      if (k) pickKind(k);
      else if (e.key === " ") {
        e.preventDefault();
        sendWave();
      } else if ((e.key === "p" || e.key === "P") && !online) game.current?.setPaused(!snap?.paused);
      else if (e.key === "f" || e.key === "F") game.current?.setSpeed(snap?.speed === 2 ? 1 : 2);
      else if (e.key === "Escape") {
        setArmed(null);
        setSel(null);
        game.current?.select(null);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  const pickDiff = (d: Diff) => {
    setDiff(d);
    store(PICK, { d, m: mapI });
  };
  const pickMap = (i: number) => {
    if (!openMap(prog, i)) return;
    setMapI(i);
    store(PICK, { d: diff, m: i });
  };

  const endMap = (snap ? (game.current?.state()?.map ?? mapI) : mapI) + 1;
  const endKicker = `${isRace ? t.race : endless && !online ? t.endless : t.map} ${isRace || (endless && !online) ? `· ${t.maps[endMap - 1]}` : `${endMap} · ${t[diff]}`}`;
  const endSkin = useMemo(() => cozyEnd({ kicker: endKicker }), [endKicker]);

  // ---- the panels --------------------------------------------------------------------------------------
  const st = game.current?.state() ?? null;
  const def = MAPS[st?.map ?? mapI];
  const nextGroups = st ? groupsOf(st, Math.min(wavesIn(st), st.wave + 1)) : [];
  const nextCount = (() => {
    const c: Partial<Record<EnemyKind, number>> = {};
    for (const g of nextGroups) c[g.kind] = (c[g.kind] ?? 0) + g.n;
    return Object.entries(c) as [EnemyKind, number][];
  })();
  const gold = snap?.gold ?? 0;
  const wavesLeft = st ? st.wave < wavesIn(st) : false;
  const idle = !!st && st.enemies.length === 0 && st.queue.length === 0;
  const bonus = snap && snap.wave > 0 ? Math.floor((snap.next * STEP) / 2) : 0;
  const nextSecs = snap ? Math.ceil(snap.next * STEP) : 0;

  const towerCard = (k: TowerKind) => {
    const cost = TOWERS[k][0].cost;
    const can = gold >= cost;
    return (
      <button
        key={k}
        type="button"
        className={s.tcard}
        data-on={armed === k || undefined}
        data-off={!can || undefined}
        aria-pressed={armed === k}
        aria-label={`${t.towers[k]} · ${cost} ${t.gold}`}
        onClick={() => pickKind(k)}
        title={t.towerSub[k]}
      >
        <img src={TOWER_ICON[k]} alt="" width={46} height={46} />
        <b>{t.towers[k]}</b>
        <span className={s.cost}>
          <Icon d={COIN} size={12} />
          {cost}
        </span>
      </button>
    );
  };
  // the selected tower: what it is, what the next level adds, Upgrade (sized to its words; short of gold it says how much) and Sell
  const selInfo = (() => {
    if (!selTower) return null;
    const lv = TOWERS[selTower.kind];
    const cur = lv[selTower.lvl];
    const nx = selTower.lvl < 2 ? lv[selTower.lvl + 1] : null;
    const line = nx
      ? `${t.range} ${cur.range} → ${nx.range} · ${t.damage} ${cur.dmg} → ${nx.dmg}`
      : `${t.range} ${cur.range} · ${t.damage} ${cur.dmg}`;
    const short = nx ? nx.cost - gold : 0;
    return {
      head: (
        <div className={s.selHead}>
          <img src={TOWER_ICON[selTower.kind]} alt="" width={wide ? 64 : 46} height={wide ? 64 : 46} />
          <div>
            <b>
              {t.towers[selTower.kind]} <span>· {t.level(selTower.lvl + 1)}</span>
            </b>
            <small>{line}</small>
            {wide && <small>{t.towerSub[selTower.kind]}</small>}
          </div>
          <button type="button" className={s.x} aria-label={t.close} onClick={() => { setSel(null); game.current?.select(null); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      ),
      btns: (
        <div className={s.selBtns}>
          {nx ? (
            <button type="button" className={s.up} data-off={short > 0 || undefined} aria-disabled={short > 0 || undefined} onClick={doUpgrade}>
              <b>{t.upgradeWord}</b>
              <span>{short > 0 ? t.needGold(short) : <><Icon d={COIN} size={13} />{nx.cost}</>}</span>
            </button>
          ) : (
            <span className={s.maxed}>{t.maxed}</span>
          )}
          <button type="button" className={s.sell} onClick={doSell}>
            <b>{t.sellWord}</b>
            <span>+{refund(selTower.kind, selTower.lvl)}</span>
          </button>
        </div>
      ),
    };
  })();
  const tip = armed ? t.pickHex : sel && !sel.tower ? t.pickTower : quip;
  const sendBtn = wavesLeft ? (
    <button type="button" className={s.send} onClick={sendWave} data-pulse={(snap?.wave === 0 && (st?.towers.length ?? 0) > 0) || undefined}>
      <Icon d={PLAYI} size={14} />
      {snap?.wave === 0 ? t.firstWave : t.sendNow(bonus)}
    </button>
  ) : null;
  const speedBtns = (
    <div className={s.speed} role="group" aria-label={t.speed}>
      {[1, 2].map((v) => (
        <button key={v} type="button" aria-pressed={(snap?.speed ?? 1) === v} onClick={() => game.current?.setSpeed(v)}>
          ×{v}
        </button>
      ))}
    </div>
  );
  const pauseBtn = !online ? (
    <button type="button" className={s.sq} aria-pressed={!!snap?.paused} aria-label={snap?.paused ? t.resume : t.pause} title={snap?.paused ? t.resume : t.pause} onClick={() => game.current?.setPaused(!snap?.paused)}>
      <Icon d={snap?.paused ? PLAYI : PAUSEI} size={16} />
    </button>
  ) : null;

  // ---- the start screen: the picked map on the island beside a panel flush with the frame; one screen, no scroll ----------
  const startScreen = (pk: PeekProps = {}) => {
    const act = (fn: () => void) => () => {
      pk.onLeave?.();
      fn();
    };
    const id = MAPS[mapI].id;
    const held3 = prog[id]?.[DK[diff]] ?? 0;
    const eb = ebest[id]?.[DK[diff]];
    const ol = onlineMode(table, embedded, "online", o.online).length > 0;
    const world = t.worlds[WORLD[biomeOf(mapI)]];
    return (
      <div className={s.start} data-wide={menuWide || undefined} data-peek={pk.onClose ? "" : undefined}>
        <div className={s.preview}>
          {(pk.onClose || !ready) && <span className={s.previewPic} style={{ backgroundImage: `url(/towerdefense/maps/${id}.webp)` } as CSSProperties} />}
          <span className={s.mapChip}>
            <i>{mapI + 1}</i>
            {t.maps[mapI]}
          </span>
          <span className={s.chipStars} aria-label={`${held3}/3`}>
            {[1, 2, 3].map((k) => (
              <span key={k} data-on={k <= held3 || undefined}>★</span>
            ))}
          </span>
        </div>
        <div ref={pk.onClose ? undefined : panelRef} className={s.panel}>
          {pk.onClose && <MenuClose locale={locale} className={s.close} onClose={pk.onClose} />}
          <div className={s.head}>
            <span className={s.kicker} data-world={biomeOf(mapI)}>
              {world[0]} · {t.waves(MAPS[mapI].waves)}
            </span>
            <h2>{t.maps[mapI]}</h2>
            <p>{world[1]}</p>
          </div>
          <div className={s.seg} role="radiogroup" aria-label={z.howHard}>
            {(["easy", "medium", "hard"] as Diff[]).map((d) => (
              <button key={d} type="button" role="radio" aria-checked={diff === d} data-on={diff === d || undefined} onClick={() => pickDiff(d)}>
                <b>{t[d]}</b>
                <small>{t[`${d}Sub` as "easySub"]}</small>
              </button>
            ))}
          </div>
          <div className={s.mapsHead}>
            <span>{t.map}</span>
            <small>{t.locked}</small>
          </div>
          <div className={s.maps} role="radiogroup" aria-label={t.map}>
            {MAPS.map((m, i) => {
              const open = openMap(prog, i);
              const st2 = prog[m.id]?.[DK[diff]] ?? 0;
              return open ? (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mapI === i}
                  aria-label={`${i + 1}. ${t.maps[i]} · ${st2}/3 ★`}
                  className={s.mapTile}
                  data-on={mapI === i || undefined}
                  title={`${t.maps[i]} · ${t.waves(m.waves)}`}
                  onClick={() => pickMap(i)}
                >
                  <span className={s.mapPic} style={{ backgroundImage: `url(/towerdefense/maps/${m.id}.webp)` } as CSSProperties}>
                    <i>{i + 1}</i>
                  </span>
                  <b>{t.maps[i]}</b>
                  <span className={s.mapStars} aria-hidden="true">
                    {[1, 2, 3].map((k) => (
                      <span key={k} data-on={k <= st2 || undefined}>★</span>
                    ))}
                  </span>
                </button>
              ) : (
                <span key={m.id} className={s.mapTile} data-lock="" role="radio" aria-checked="false" aria-disabled="true" aria-label={`${i + 1}. ${t.maps[i]} · ${t.locked}`} title={t.locked}>
                  <span className={s.mapPic}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    </svg>
                    <i>{i + 1}</i>
                  </span>
                  <b>
                    {i + 1} · {t.maps[i]}
                  </b>
                </span>
              );
            })}
          </div>
          <div className={s.fill} />
          <div className={s.goRow}>
            <button
              type="button"
              className={ready ? s.play : `${s.play} gl-fill`}
              style={ready ? undefined : ({ "--p": progress ?? 0.06 } as CSSProperties)}
              data-gl-play=""
              onClick={act(() => play(false))}
            >
              <Icon d={PLAYI} size={16} />
              {t.play(t.maps[mapI])}
            </button>
            {held3 > 0 && <span className={s.hold}>{t.youHold(held3)}</span>}
          </div>
          <div className={s.modes} data-n={ol ? 3 : 1}>
            <button type="button" onClick={act(() => play(true))}>
              <Icon d={INF} size={20} />
              <span>
                <b>{t.endless}</b>
                <small>{eb ? t.bestHeld(eb) : t.endlessSub}</small>
              </span>
            </button>
            {ol && (
              <>
                <button type="button" onClick={act(playTogether)}>
                  <Icon d={ICONS.users} size={20} />
                  <span>
                    <b>{t.coopTitle}</b>
                    <small>{z.online} · {t.coopSub}</small>
                  </span>
                </button>
                <button type="button" onClick={act(raceFriend)}>
                  <Icon d={SWORDS} size={20} />
                  <span>
                    <b>{t.raceTitle}</b>
                    <small>{z.online} · {t.raceSub}</small>
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  const lifeLow = snap ? snap.lives <= Math.ceil(snap.maxLives * 0.3) : false;
  const rivalText = isRace && rival ? (rival[3] ? t.rivalFell(rival[0]) : `${t.wave} ${rival[4]} · ♥ ${rival[1]}`) : null;
  const stats =
    phase === "play" && snap ? (
      wide ? (
        <>
          <CozyStat label={t.lives} value={<span className={s.stat} data-heart="" data-low={lifeLow || undefined}><Icon d={HEART} size={15} />{snap.lives}</span>} />
          <CozyStat label={t.gold} value={<span className={s.stat} data-gold=""><Icon d={COIN} size={15} />{snap.gold}</span>} />
          <CozyStat label={t.wave} value={<span className={s.stat}><Icon d={FLAG} size={15} />{waveText(snap, !!st?.endless)}</span>} />
          <span className={s.barCtl}>
            {sendBtn}
            {speedBtns}
            {pauseBtn}
          </span>
        </>
      ) : (
        <span className={s.chips}>
          <span data-heart="" data-low={lifeLow || undefined} title={t.lives}>
            <Icon d={HEART} size={14} />
            {snap.lives}
          </span>
          <span data-gold="" title={t.gold}>
            <Icon d={COIN} size={14} />
            {snap.gold}
          </span>
          <span title={t.wave}>{waveText(snap, !!st?.endless)}</span>
          {isRace && rival && (
            <span data-rival="" data-fell={rival[3] ? "" : undefined} title={t.rival}>
              <Icon d={SWORDS} size={14} />
              {rival[3] ? `✕ ${rival[0]}` : rival[4]}
            </span>
          )}
        </span>
      )
    ) : undefined;

  return (
    <GameShell
      locale={locale}
      scene="towerdefense"
      modes={[{ id: diff, label: t[diff] }]}
      mode={diff}
      onMode={() => {}}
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
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={taught.current ? quip : null}
      teach={phase === "play" && !isRace ? { onClick: useTeach, disabled: !st || !!st.over } : null}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="towerdefense" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`} data-chips={(phase === "play" && !wide) || undefined} data-tight={(phase === "play" && tight) || undefined}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={
            phase === "play"
              ? `${online ? (isRace ? t.race : t.together) : endless ? `${t.endless} · ${t[st?.diff ?? diff]}` : t[st?.diff ?? diff]} · ${t.maps[st?.map ?? mapI]}`
              : `${totalStars(prog)} / ${MAPS.length * 9} ★`
          }
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={stats}
        />
        <div className={`${cz.body} ${s.field}`}>
          <div ref={stage} className={s.stage} data-wide={wide || undefined}>
            <div ref={host} className={s.gl} />
            {failed && <No3d locale={locale} />}
            {phase === "play" && !failed && (
              <>
                {golds.map((g) => (
                  <span key={g.key} className={s.goldPop} style={{ left: g.x, top: g.y }} aria-hidden="true">
                    +{g.n}
                  </span>
                ))}
                {wide && (
                  <div className={s.pills}>
                    {st && wavesLeft && nextCount.length > 0 && (
                      <span className={s.pill}>
                        <img src={ENEMY_ICON[nextCount[0][0]]} alt="" width={26} height={26} />
                        {t.nextWave}: {nextCount.map(([k, n]) => `${n} × ${t.enemies[k]}`).join(" · ")}
                        {snap && snap.wave > 0 && snap.next > 0 ? ` · ${t.nextIn(nextSecs)}` : ""}
                      </span>
                    )}
                    {rivalText && (
                      <span className={s.pill} data-fell={rival?.[3] ? "" : undefined}>
                        <Icon d={SWORDS} size={15} />
                        {t.rival}: {rivalText}
                      </span>
                    )}
                  </div>
                )}
                {bubble && <div className={s.bubble}>{bubble}</div>}
                {snap?.paused && !peek.on && <div className={s.pausedTag}>{t.paused}</div>}
                {online && (
                  <div className={s.olBar}>
                    <OnlineBar table={table} locale={locale} showTurn={false} coop />
                  </div>
                )}
                <div ref={dockRef} className={s.dock} data-wide={wide || undefined}>
                  {!wide && (
                    <div className={s.waveCtl}>
                      {sendBtn}
                      <span className={s.fill} />
                      {speedBtns}
                      {pauseBtn}
                    </div>
                  )}
                  {wide ? (
                    <>
                      <div className={s.dockMain}>
                        {selInfo ? (
                          <>
                            {selInfo.head}
                            {selInfo.btns}
                          </>
                        ) : (
                          <p className={s.tip}>{tip}</p>
                        )}
                      </div>
                      <span className={s.sep} />
                      <div className={s.shop}>{TOWER_KINDS.map((k) => towerCard(k))}</div>
                    </>
                  ) : (
                    <>
                      {selInfo ? (
                        <>
                          {selInfo.head}
                          {selInfo.btns}
                        </>
                      ) : (
                        <p className={s.tip}>{snap && (snap.wave > 0 || snap.next > 0) && wavesLeft && !armed && !(sel && !sel.tower) ? `${t.nextWave} · ${t.nextIn(nextSecs)}` : tip}</p>
                      )}
                      <span className={s.rule} />
                      <div className={s.shop}>{TOWER_KINDS.map((k) => towerCard(k))}</div>
                    </>
                  )}
                </div>
                {peek.on && <div className={s.peekLayer}>{startScreen(peek.props)}</div>}
              </>
            )}
            {phase === "menu" && startScreen()}
          </div>
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
