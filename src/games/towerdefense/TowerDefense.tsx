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
import { CozyBar, CozyPeek, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor } from "../shared/gpuTier";
import { No3d } from "../shared/No3d";
import { MAPS } from "./maps";
import { TOWERS, TOWER_KINDS, STEP, refund, starsFor, wavesFor, type Diff, type EnemyKind, type State, type TowerKind } from "./engine";
import { advise } from "./teach";
import { tdStrings } from "./strings";
import { follow, type TdSnap } from "./live";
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
/** The files the board waits for (also in game.ts as ART; not imported from there: that would pull three.js in). */
const ART = ["/towerdefense/kit.glb", "/towerdefense/minion.glb", "/towerdefense/warrior.glb", "/towerdefense/rogue.glb", "/towerdefense/mage.glb", "/towerdefense/knight.glb"];
const DK: Record<Diff, "e" | "m" | "h"> = { easy: "e", medium: "m", hard: "h" };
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

  // the HUD's room, so the camera keeps the island clear of it
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth, h = el.clientHeight;
      const isWide = w >= 820 && w > h * 1.1;
      setWide(isWide);
      // the panels sit over the island's corners (as in the approved mockup), so only part of their width is kept clear
      insets.current = isWide ? { top: 6, bottom: 6, left: 226, right: 208 } : { top: 44, bottom: h > w ? 176 : 118, left: 4, right: 4 };
      game.current?.resize();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ready, phase]);

  // the start card sits on the map it would open
  useEffect(() => {
    if (ready && phase === "menu" && !online) game.current?.show(mapI);
  }, [ready, phase, mapI, online]);

  // ---- starting a map ------------------------------------------------------------------------------------
  const begin = useCallback(
    (mi: number, d: Diff) => {
      const g = game.current;
      if (!g) return;
      setEnd(null);
      setSel(null);
      setArmed(null);
      taught.current = false;
      lastWave.current = 0;
      started.current = 0;
      g.remote(null);
      g.start(mi, d);
      g.select(null);
      g.hint(null);
      say("idle", t.hop.start);
    },
    [say, t],
  );
  const play = () => {
    unlock();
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
    begin(mapI, diff);
  };
  useEffect(() => {
    if (ready && queued) {
      setQueued(false);
      begin(mapI, diff);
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
  const round = useOnlineRound({
    table,
    locale,
    game: "towerdefense",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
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
  useEffect(() => {
    const g = game.current;
    if (!g || !live) return;
    g.remote((a) => sendLive(a));
    // the inviter opens the map both of you play first
    if ((round.view?.you ?? 0) === 0 && net.current.gen < 0) goTogether(mapI, diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, ready]);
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
    g.adopt(r.st, ev, fresh);
    if (fresh) {
      setPhase("play");
      say("happy", t.hop.partner(round.view?.seats.find((_, i) => i !== round.view?.you)?.name ?? o.hop), true);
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
    setOnline(true);
    setPhase("play");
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

  // ---- Hops' running commentary on the waves -------------------------------------------------------------
  useEffect(() => {
    if (!snap || snap.wave === lastWave.current || snap.over) return;
    lastWave.current = snap.wave;
    const st = game.current?.state();
    if (!st) return;
    const w = wavesFor(MAPS[st.map])[snap.wave - 1] ?? [];
    if (w.some((g) => g.kind === "boss")) say("nervous", t.hop.boss, true);
    else if (w.some((g) => g.kind === "mage") && !w.some((g) => g.kind === "mage" && wavesFor(MAPS[st.map]).slice(0, snap.wave - 1).some((x) => x.some((y) => y.kind === "mage"))))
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
    if (phase !== "play") return;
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

  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.map} ${(snap ? (game.current?.state()?.map ?? mapI) : mapI) + 1} · ${t[diff]}` }), [t, diff, mapI, snap]);

  // ---- the panels --------------------------------------------------------------------------------------
  const st = game.current?.state() ?? null;
  const def = MAPS[st?.map ?? mapI];
  const nextGroups = st ? (wavesFor(def)[Math.min(def.waves - 1, st.wave)] ?? []) : [];
  const nextCount = (() => {
    const c: Partial<Record<EnemyKind, number>> = {};
    for (const g of nextGroups) c[g.kind] = (c[g.kind] ?? 0) + g.n;
    return Object.entries(c) as [EnemyKind, number][];
  })();
  const gold = snap?.gold ?? 0;
  const wavesLeft = st ? st.wave < def.waves : false;
  const idle = !!st && st.enemies.length === 0 && st.queue.length === 0;
  const bonus = snap && snap.wave > 0 ? Math.floor((snap.next * STEP) / 2) : 0;
  const nextSecs = snap ? Math.ceil(snap.next * STEP) : 0;

  const towerCard = (k: TowerKind, small: boolean) => {
    const cost = TOWERS[k][0].cost;
    const can = gold >= cost;
    return (
      <button
        key={k}
        type="button"
        className={s.tcard}
        data-small={small || undefined}
        data-on={armed === k || undefined}
        data-off={!can || undefined}
        aria-pressed={armed === k}
        onClick={() => pickKind(k)}
        title={t.towerSub[k]}
      >
        <img src={TOWER_ICON[k]} alt="" width={small ? 52 : 68} height={small ? 52 : 68} />
        <b>{t.towers[k]}</b>
        <span className={s.cost}>
          <Icon d={COIN} size={13} />
          {cost}
        </span>
      </button>
    );
  };
  const towerPanel = selTower ? (
    <div className={s.selPanel}>
      <div className={s.selHead}>
        <img src={TOWER_ICON[selTower.kind]} alt="" width={44} height={44} />
        <div>
          <b>{t.towers[selTower.kind]}</b>
          <small>
            {t.level(selTower.lvl + 1)} · {t.towerSub[selTower.kind]}
          </small>
        </div>
        <button type="button" className={s.x} aria-label={t.close} onClick={() => { setSel(null); game.current?.select(null); }}>
          ×
        </button>
      </div>
      <div className={s.row}>
        {selTower.lvl < 2 ? (
          <button type="button" className={s.go} data-off={gold < TOWERS[selTower.kind][selTower.lvl + 1].cost || undefined} onClick={doUpgrade}>
            {t.upgrade(TOWERS[selTower.kind][selTower.lvl + 1].cost)}
          </button>
        ) : (
          <span className={s.maxed}>{t.maxed}</span>
        )}
        <button type="button" className={s.ghost} onClick={doSell}>
          {t.sell(refund(selTower.kind, selTower.lvl))}
        </button>
      </div>
    </div>
  ) : null;
  const waveBox = (
    <div className={s.waveBox}>
      {snap && snap.wave > 0 && wavesLeft && (
        <span className={s.label}>
          {t.nextWave} · {t.nextIn(nextSecs)}
        </span>
      )}
      {wide && st && wavesLeft && (
        <ul className={s.next}>
          {nextCount.map(([k, n]) => (
            <li key={k}>
              <img src={ENEMY_ICON[k]} alt="" width={40} height={40} data-boss={k === "boss" || undefined} />
              <span>
                {n} × {t.enemies[k]}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className={s.row}>
        {wavesLeft && (
          <button type="button" className={s.go} onClick={sendWave} data-pulse={(snap?.wave === 0 && (st?.towers.length ?? 0) > 0) || undefined}>
            <Icon d={PLAYI} size={15} />
            {snap?.wave === 0 ? t.firstWave : idle ? t.sendNow(bonus) : t.sendNow(bonus)}
          </button>
        )}
        <button type="button" className={s.sq} aria-pressed={snap?.speed === 2} aria-label={t.speed} onClick={() => game.current?.setSpeed(snap?.speed === 2 ? 1 : 2)}>
          <Icon d={FAST} size={16} />
          <small>×{snap?.speed ?? 1}</small>
        </button>
        {!online && (
          <button type="button" className={s.sq} aria-pressed={!!snap?.paused} aria-label={snap?.paused ? t.resume : t.pause} onClick={() => game.current?.setPaused(!snap?.paused)}>
            <Icon d={snap?.paused ? PLAYI : PAUSEI} size={16} />
          </button>
        )}
      </div>
    </div>
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${totalStars(prog)} / ${MAPS.length * 9} ★`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero}>
          <span className={s.heroPic} style={{ backgroundImage: `url(/towerdefense/maps/${MAPS[mapI].id}.webp)` } as CSSProperties} />
          <b>
            {mapI + 1}. {t.maps[mapI]}
          </b>
          <small>{t.waves(MAPS[mapI].waves)}</small>
        </div>
      }
      diffs={(["easy", "medium", "hard"] as Diff[]).map((d) => ({ id: d, label: t[d], sub: t[`${d}Sub` as "easySub"] }))}
      diff={diff}
      onDiff={(id) => pickDiff(id as Diff)}
      extra={
        <>
          <span className={cz.label}>{t.map}</span>
          <div className={s.maps} role="radiogroup" aria-label={t.map}>
            {MAPS.map((m, i) => {
              const open = openMap(prog, i);
              const st2 = prog[m.id]?.[DK[diff]] ?? 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mapI === i}
                  aria-disabled={!open || undefined}
                  className={s.mapTile}
                  data-on={mapI === i || undefined}
                  data-lock={!open || undefined}
                  title={open ? `${t.maps[i]} · ${t.waves(m.waves)}` : t.locked}
                  onClick={() => pickMap(i)}
                >
                  <span className={s.mapPic} style={{ backgroundImage: `url(/towerdefense/maps/${m.id}.webp)` } as CSSProperties}>
                    <i>{i + 1}</i>
                  </span>
                  <b>{t.maps[i]}</b>
                  <span className={s.mapStars} aria-label={`${st2}/3`}>
                    {[1, 2, 3].map((k) => (
                      <span key={k} data-on={k <= st2 || undefined}>
                        ★
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      }
      cards={
        onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.users} />, title: t.coopTitle, sub: t.coopSub, badge: z.online, onClick: playTogether }]
          : []
      }
      playLabel={t.play(t.maps[mapI])}
      loading={ready ? null : (progress ?? 0.06)}
      onPlay={play}
    />
  );

  const lifeLow = snap ? snap.lives <= Math.ceil(snap.maxLives * 0.3) : false;
  const stats =
    phase === "play" && snap && wide ? (
      <>
        <CozyStat label={t.lives} value={<span className={s.stat} data-heart="" data-low={lifeLow || undefined}><Icon d={HEART} size={15} />{snap.lives}</span>} />
        <CozyStat label={t.gold} value={<span className={s.stat} data-gold=""><Icon d={COIN} size={15} />{snap.gold}</span>} />
        <CozyStat label={t.wave} value={<span className={s.stat}><Icon d={FLAG} size={15} />{`${snap.wave}/${snap.waves}`}</span>} />
      </>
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
      teach={phase === "play" ? { onClick: useTeach, disabled: !st || !!st.over } : null}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="towerdefense" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${online ? t.together : t[st?.diff ?? diff]} · ${t.maps[st?.map ?? mapI]}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={stats}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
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
                {bubble && <div className={s.bubble}>{bubble}</div>}
                {!wide && snap && (
                  <div className={s.chips} aria-hidden="true">
                    <span data-heart="" data-low={lifeLow || undefined}>
                      <Icon d={HEART} size={15} />
                      {snap.lives}
                    </span>
                    <span data-gold="">
                      <Icon d={COIN} size={15} />
                      {snap.gold}
                    </span>
                    <span>
                      <Icon d={FLAG} size={15} />
                      {`${snap.wave}/${snap.waves}`}
                    </span>
                  </div>
                )}
                {snap?.paused && !peek.on && <div className={s.pausedTag}>{t.paused}</div>}
                {online && (
                  <div className={s.olBar}>
                    <OnlineBar table={table} locale={locale} showTurn={false} coop />
                  </div>
                )}
                {wide ? (
                  <>
                    <div className={s.left}>
                      <div className={s.panel}>
                        <span className={s.label}>{snap?.wave === 0 ? t.title : t.waveOf(snap?.wave ?? 0, snap?.waves ?? def.waves)}</span>
                        {waveBox}
                        <p className={s.tip}>{armed ? t.pickHex : sel && !sel.tower ? t.pickTower : quip}</p>
                      </div>
                    </div>
                    <div className={s.right}>
                      <div className={s.panel}>
                        <span className={s.label}>{t.build}</span>
                        <div className={s.shop}>{TOWER_KINDS.map((k) => towerCard(k, false))}</div>
                        {towerPanel}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={s.tray}>
                    {towerPanel ?? (
                      <>
                        <div className={s.trayTop}>
                          <span className={s.trayTip}>{armed ? t.pickHex : sel && !sel.tower ? t.pickTower : snap && snap.wave > 0 && wavesLeft ? `${t.nextWave} · ${t.nextIn(nextSecs)}` : t.pickHex}</span>
                        </div>
                        <div className={s.shopRow}>{TOWER_KINDS.map((k) => towerCard(k, true))}</div>
                      </>
                    )}
                    {waveBox}
                  </div>
                )}
              </>
            )}
            {phase === "menu" && (
              <div className={s.over}>
                <div className={s.card}>
                  <div className={s.cardIn}>{startCard()}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
