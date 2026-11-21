"use client";

/**
 * Hidden Objects (Shoaib approved the canvas "Hidden Objects: looks and screens", 21 Nov 2026, as three looks unlocked by level):
 * one busy picture and a list of things to find. Phones see the picture zoomed in to fill the screen (drag and pinch, a small
 * map shows where you are) with the list under it; computers see the whole picture with the list beside it (the wheel zooms).
 * A wrong tap adds 5 s. Modes: Levels (Easy 6 / Normal 8 / Hard 10, smaller and more hidden), Daily (one Normal picture for
 * everyone, one try), Online (2–4 people on one picture, the table judges every tap: tables/src/plugins/hidden.ts).
 * Own frame (Cozy kit): own bar, start card and end card.
 */

import { createElement, memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { HIDDEN_LOOKS, owns } from "@/lib/rewards";
import { rewardsStrings } from "@/lib/rewardsStrings";
import { RewardSwatch } from "@/components/Flair";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { equip, equippedOf, levelFromXp, loadProfile, noteTeach, recordGame, type Profile } from "../shared/profile";
import { haptic, setMusicTrack, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { addFontCss } from "../shared/fontLink";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { H, W } from "../spotdiff/art/types";
import type { El } from "../spotdiff/art/render";
import { areaIndex, COUNT, dailyLevel, hit, levelFor, MISS_MS, onlineLevel, starsFor, type Difficulty, type Level } from "./engine";
import { foundSound, missSound, musicFor, winSound } from "./looks";
import { HLOOKS, iconEl, isHLook, renderHidden, type HLook } from "./render";
import { FREE_LOOK, hiddenStrings } from "./strings";
import s from "./hidden.module.css";

type Mode = "levels" | "daily" | "online";
const DIFFS: Difficulty[] = ["easy", "medium", "hard"];
const PICK = "gl-hidden-pick";
const LOOK_KEY = "gl-hidden-look";
/** Other players' rings online, by seat. */
/** Room below the picture a zoomed view may pan into: the minimap is 70 px tall, 10 px off the edge. */
const MAP_ROOM = 90;
const SEAT_TONES = ["#2f7fd8", "#8a5cc2", "#e0812f", "#1f9d8f"];
const RING: Record<HLook, string> = { sticker: "#d9473a", curio: "#f3d9a4", pencil: "#d9473a" };
const FONTS: Record<HLook, string> = { sticker: "/fonts/applegame.css", curio: "/fonts/cormorant.css", pencil: "/fonts/mash.css" };

/** What the table sends (tables/src/plugins/hidden.ts `view`). */
type OV = {
  seed: number;
  scene: string;
  found: number[];
  frozen: number[];
  misses: number[];
  startAt: number;
  endAt: number;
  last: { seat: number; i: number; x: number; y: number; n: number } | null;
  done: boolean;
};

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
const levelKey = (d: Difficulty) => `gl-hidden-level-${d}`;
const bestKey = (k: string) => `gl-hidden-best-${k}`;
const dailyKey = () => `gl-hidden-daily-${todayKey()}`;
const fmt = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;

const camel = (k: string) => (k.startsWith("data-") || k.startsWith("aria-") ? k : k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()));
function toReact(el: El, key?: number): ReactNode {
  const props: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(el.a)) props[camel(k)] = v;
  if (key !== undefined) props.key = key;
  return createElement(el.t, props, ...(el.c ?? []).map((c, i) => toReact(c, i)));
}
/** The picture: redrawn only when the level, the look or (Pencil) what's found changes. */
const PictureArt = memo(function PictureArt({ level, look, id, foundKey }: { level: Level; look: HLook; id: string; foundKey: string }) {
  const found = foundKey.split("").map((c) => c === "1");
  return <>{toReact(renderHidden(level, look, id, look === "pencil" ? found : []))}</>;
});
const Thing = memo(function Thing({ level, i, look, found }: { level: Level; i: number; look: HLook; found: boolean }) {
  const f = level.finds[i];
  const style = look === "pencil" ? (found ? "colour" : "pencil") : look === "sticker" && !found ? "sil" : "colour";
  return <>{toReact(iconEl(f.k, look, style, level.layout.items[f.item] ?? undefined))}</>;
});

/** A view onto the picture: scale (px per picture unit) and where its top-left corner sits. */
type View = { k: number; x: number; y: number };

export function Hidden({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = hiddenStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const rs = rewardsStrings[locale];
  const embedded = !!useEmbed();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lookPick, setLookPick] = useState<HLook | null>(null);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [mode, setMode] = useState<Mode>("levels");
  const online = mode === "online";
  const [pick, setPick] = useState<Difficulty>("medium");
  const [diff, setDiff] = useState<Difficulty>("medium");
  const [levelNo, setLevelNo] = useState(1);
  const [found, setFound] = useState<boolean[]>([]);
  const [misses, setMisses] = useState(0);
  const [penalty, setPenalty] = useState(0);
  const [, setTick] = useState(0);
  const [crosses, setCrosses] = useState<{ x: number; y: number; key: number }[]>([]);
  const [hint, setHint] = useState<{ x: number; y: number; r: number; until: number } | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [dailyDone, setDailyDone] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [fineMouse, setFineMouse] = useState(false);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  /** The player has zoomed or dragged this level's picture (until then the view refits when the frame changes size). */
  const touched = useRef(false);
  const area = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play");
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const startAt = useRef(0);
  const doneAt = useRef(0);
  const menuAt = useRef(0);
  const taught = useRef(false);
  const recorded = useRef(false);
  const crossKey = useRef(0);
  const lastSeen = useRef(0);

  // which look: one you picked here (if you may wear it), else what you wear, else this market's own
  const earned = profile ? { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev } : { level: 1, ach: {} };
  const free = FREE_LOOK[locale];
  const mayWear = (l: HLook) => l === free || owns(HIDDEN_LOOKS.find((r) => r.id === l)!, earned);
  const worn = profile ? equippedOf(profile).hidden : "sticker";
  const look: HLook = lookPick && mayWear(lookPick) ? lookPick : isHLook(worn) && worn !== "sticker" && mayWear(worn) ? worn : free;

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /* ---- online: one picture for everyone, the table judges every tap ---- */
  const table = useTable({
    game: "hidden",
    locale,
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "hidden",
    active: online,
    profile,
    setProfile,
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const ov = online ? (round.view?.g as OV | undefined) : undefined;
  const me = online ? (round.view?.you ?? 0) : 0;

  const level: Level | null = useMemo(() => {
    if (online) return ov ? onlineLevel(ov.seed, ov.scene) : null;
    if (mode === "daily") return dailyLevel(todayKey());
    return levelFor(diff, levelNo);
  }, [online, ov?.seed, ov?.scene, mode, diff, levelNo]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Who found each thing (online: seat; solo: 0 = you). */
  const owner: number[] = online ? (ov?.found ?? []) : found.map((f) => (f ? 0 : -1));

  const begin = useCallback(
    (m: Mode, d: Difficulty = "medium", n = 1) => {
      setMode(m);
      setDiff(m === "daily" ? "medium" : d);
      setLevelNo(n);
      setFound(new Array(m === "daily" ? COUNT.medium : COUNT[d]).fill(false));
      setMisses(0);
      setPenalty(0);
      setCrosses([]);
      setHint(null);
      setEnd(null);
      setOnlineEnd(null);
      setView(null);
      touched.current = false;
      taught.current = false;
      recorded.current = false;
      startAt.current = performance.now();
      doneAt.current = 0;
      if (m === "daily") {
        store(dailyKey(), 1);
        setDailyDone(true);
        say("idle", c.dailyTitle(dailyNumber()));
      } else if (m === "online") say("idle", t.race.intro);
      else say("idle", t.hop.start);
    },
    [c, t, say],
  );

  const nextLevelOf = (d: Difficulty) => Math.max(1, store<number>(levelKey(d)) ?? 1);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m === "online") {
      begin("online");
      return;
    }
    if (m === "daily" && mode === "daily" && found.length > 0 && !recorded.current) {
      startAt.current += performance.now() - menuAt.current;
      return;
    }
    if (m === "daily" && store(dailyKey())) {
      begin("levels", pick, nextLevelOf(pick));
      say("think", z.dailyDone);
      return;
    }
    if (m === "daily") begin("daily");
    else if (mode === "levels" && diff === pick && found.length > 0 && !recorded.current) {
      startAt.current += performance.now() - menuAt.current;
    } else begin("levels", pick, nextLevelOf(pick));
  };
  const toMenu = () => {
    if (online) {
      table.leave();
      setMode("levels");
      setFound([]);
    }
    setHint(null);
    menuAt.current = performance.now();
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(dailyKey()));
    const saved = store<Difficulty>(PICK);
    if (saved && DIFFS.includes(saved)) setPick(saved);
    const lp = store<string>(LOOK_KEY);
    if (isHLook(lp)) setLookPick(lp);
    setFineMouse(window.matchMedia?.("(pointer: fine)").matches ?? false);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      if (store(dailyKey())) begin("levels", saved ?? "medium", nextLevelOf(saved ?? "medium"));
      else begin("daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  useEffect(() => {
    addFontCss(FONTS[look]);
    if (look === "sticker") addFontCss("/fonts/boardroom.css");
    setMusicTrack(musicFor(look));
    return () => setMusicTrack(null);
  }, [look]);

  useEffect(() => {
    if (phase !== "play" || end || onlineEnd) return;
    const id = setInterval(() => setTick((x) => x + 1), 250);
    return () => clearInterval(id);
  }, [phase, end, onlineEnd]);

  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(null), Math.max(0, hint.until - Date.now()));
    return () => clearTimeout(id);
  }, [hint]);

  /* ---- layout: list beside the picture on wide frames, under it otherwise ---- */
  const wide = size.w >= 760 && size.w > size.h * 1.15;
  const total = level?.finds.length ?? 0;
  const cols = total > 8 ? 5 : 4;
  const tray = wide ? 0 : Math.min(size.h * 0.34, Math.ceil(total / cols) * (look === "curio" ? 46 : 74) + 40);
  const aw = Math.max(0, wide ? size.w - 262 : size.w);
  const ah = Math.max(0, size.h - tray);

  /* ---- the view: phones start zoomed in to fill the space, computers see the whole picture ---- */
  const fit = aw > 0 && ah > 0 ? Math.min(aw / W, ah / H) : 1;
  const cover = aw > 0 && ah > 0 ? Math.max(aw / W, ah / H) : 1;
  const kMax = Math.max(cover, fit * 4);
  const clampView = useCallback(
    (v: View): View => {
      const k = Math.min(kMax, Math.max(fit, v.k));
      const pw = W * k;
      const ph = H * k;
      const x = pw <= aw ? (aw - pw) / 2 : Math.min(0, Math.max(aw - pw, v.x));
      // zoomed in, the view may run past the bottom by the minimap's height, so nothing stays stuck under it
      const pad = pw > aw + 1 || ph > ah + 1 ? MAP_ROOM : 0;
      const yHi = ph <= ah ? (ah - ph) / 2 : 0;
      const y = Math.min(yHi, Math.max(Math.min(yHi, ah - ph) - pad, v.y));
      return { k, x, y };
    },
    [aw, ah, fit, kMax],
  );
  const shown: View = view ? clampView(view) : clampView({ k: ah > aw ? cover : fit, x: -Infinity, y: -Infinity });
  // a first view centred on the picture
  const centred = (k: number) => clampView({ k, x: (aw - W * k) / 2, y: (ah - H * k) / 2 });
  // until the player zooms or drags, the view follows the frame (the online seats or a turned phone change its size)
  useEffect(() => {
    if (view && !touched.current) setView(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aw, ah]);
  useEffect(() => {
    if (phase === "play" && aw > 0 && ah > 0 && !view) setView(centred(ah > aw ? cover : fit));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, aw, ah, view]);
  const zoomAt = (px: number, py: number, k: number) => {
    const v = shown;
    const nk = Math.min(kMax, Math.max(fit, k));
    const sx = (px - v.x) / v.k;
    const sy = (py - v.y) / v.k;
    touched.current = true;
    setView(clampView({ k: nk, x: px - sx * nk, y: py - sy * nk }));
  };
  const lookAt = (sx: number, sy: number) => {
    touched.current = true;
    setView(clampView({ k: shown.k, x: aw / 2 - sx * shown.k, y: ah / 2 - sy * shown.k }));
  };

  // wheel zoom (a listener that may cancel the page's scroll)
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, shown.k * Math.exp(-e.deltaY * 0.0016));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  /* ---- pointers: one finger drags, two pinch, a tap that didn't move is a tap on the picture ---- */
  const ptrs = useRef(new Map<number, { x: number; y: number; sx: number; sy: number }>());
  const gesture = useRef<{ moved: boolean; pinch: { d: number; k: number; cx: number; cy: number; vx: number; vy: number } | null; start: View | null }>({ moved: false, pinch: null, start: null });
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!level) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    const r = e.currentTarget.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top, sx: e.clientX - r.left, sy: e.clientY - r.top };
    ptrs.current.set(e.pointerId, p);
    if (ptrs.current.size === 1) gesture.current = { moved: false, pinch: null, start: shown };
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      gesture.current.moved = true;
      gesture.current.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: shown.k, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, vx: shown.x, vy: shown.y };
    }
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = ptrs.current.get(e.pointerId);
    if (!p) return;
    const r = e.currentTarget.getBoundingClientRect();
    p.x = e.clientX - r.left;
    p.y = e.clientY - r.top;
    const g = gesture.current;
    if (g.pinch && ptrs.current.size >= 2) {
      const [a, b] = [...ptrs.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const nk = Math.min(kMax, Math.max(fit, g.pinch.k * (d / g.pinch.d)));
      const cx = (a.x + b.x) / 2;
      const cy = (a.y + b.y) / 2;
      const sx = (g.pinch.cx - g.pinch.vx) / g.pinch.k;
      const sy = (g.pinch.cy - g.pinch.vy) / g.pinch.k;
      touched.current = true;
      setView(clampView({ k: nk, x: cx - sx * nk, y: cy - sy * nk }));
      return;
    }
    if (ptrs.current.size === 1 && g.start) {
      const dx = p.x - p.sx;
      const dy = p.y - p.sy;
      if (!g.moved && Math.hypot(dx, dy) > (e.pointerType === "mouse" ? 4 : 9)) g.moved = true;
      if (g.moved) touched.current = true;
      if (g.moved) setView(clampView({ k: g.start.k, x: g.start.x + dx, y: g.start.y + dy }));
    }
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = ptrs.current.get(e.pointerId);
    ptrs.current.delete(e.pointerId);
    if (!p) return;
    if (ptrs.current.size === 0 && !gesture.current.moved) tapAt((p.x - shown.x) / shown.k, (p.y - shown.y) / shown.k);
    if (ptrs.current.size < 2) gesture.current.pinch = null;
    if (ptrs.current.size === 1) {
      const [q] = [...ptrs.current.values()];
      q.sx = q.x;
      q.sy = q.y;
      gesture.current.start = shown;
    }
  };

  const addCross = (x: number, y: number) => {
    const key = ++crossKey.current;
    setCrosses((l) => [...l, { x, y, key }]);
    setTimeout(() => setCrosses((l) => l.filter((k) => k.key !== key)), 900);
  };

  /** Solo: all found, record it once and show the card. */
  const finish = useCallback(
    (miss: number, pen: number) => {
      if (recorded.current || !level) return;
      recorded.current = true;
      doneAt.current = performance.now();
      const secs = Math.max(1, Math.round((doneAt.current - startAt.current + pen) / 1000));
      const d: Difficulty = mode === "daily" ? "medium" : diff;
      const stars = starsFor(d, secs);
      const board = mode === "daily" ? "daily" : d;
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: Math.max(1, 1000 - secs * 4),
        difficulty: `hidden-${board}`,
        daily: mode === "daily" ? todayKey() : null,
        secs,
        ...(taught.current ? { practice: true } : { board: secs }),
      });
      setProfile({ ...p });
      const bk = mode === "daily" ? `daily-${todayKey()}` : d;
      const prev = store<number>(bestKey(bk));
      const isBest = !taught.current && (!prev || secs < prev);
      if (isBest) store(bestKey(bk), secs);
      if (mode === "levels") store(levelKey(d), levelNo + 1);
      if (stars >= 2) particles.current?.fireworks();
      winSound(look);
      say(stars === 3 ? "win" : "happy", t.win);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: t.win,
            body: t.endBody(miss),
            stars,
            cells: [
              { label: t.time, value: fmt(secs) },
              { label: t.misses, value: String(miss) },
              { label: t.best, value: fmt(isBest ? secs : (prev ?? secs)) },
            ],
            xp: r?.xpGained ?? 0,
            hats: r?.newHats ?? [],
            leveled: r?.leveledUp ?? false,
            newBest: isBest && !!prev,
            primary:
              mode === "levels"
                ? { label: t.next, onClick: () => begin("levels", d, levelNo + 1) }
                : { label: t.next, onClick: () => begin("levels", pick, nextLevelOf(pick)) },
          }),
        700,
      );
    },
    [level, mode, diff, levelNo, profile, look, pick, say, t, begin],
  );

  /** A tap on the picture, in picture coordinates. */
  const tapAt = (x: number, y: number) => {
    if (!level || end || onlineEnd || x < 0 || y < 0 || x > W || y > H) return;
    unlock();
    // a finger is bigger than a mouse pointer, and so is a zoomed-out picture's thing
    const pad = Math.max(6, 14 / shown.k);
    if (online) {
      if (!ov || ov.done || table.phase !== "live") return;
      const now = Date.now();
      if (now < table.local(ov.startAt)) return;
      if (now < table.local(ov.frozen[me] ?? 0)) {
        say("nervous", t.race.wait);
        return;
      }
      table.send({ t: "live", d: { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, p: Math.round(pad) } });
      return;
    }
    if (recorded.current) return;
    const i = hit(level, found, x, y, pad);
    if (i < 0) {
      addCross(x, y);
      const pen = penalty + MISS_MS;
      setPenalty(pen);
      setMisses((m) => m + 1);
      missSound(look);
      haptic(18);
      say("nervous", t.hop.miss[Math.floor(Math.random() * t.hop.miss.length)]);
      return;
    }
    const next = found.slice();
    next[i] = true;
    setFound(next);
    setHint(null);
    const k = next.filter(Boolean).length;
    foundSound(look, k);
    haptic(10);
    if (next.every(Boolean)) finish(misses, penalty);
    else if (next.length - k === 1) say("happy", t.hop.last);
    else say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
  };

  // online: what just happened at the table, once per change
  useEffect(() => {
    const l = ov?.last;
    if (!online || !l || l.n === lastSeen.current || !level) return;
    lastSeen.current = l.n;
    if (l.seat === me) {
      if (l.i < 0) {
        addCross(l.x, l.y);
        missSound(look);
        say("nervous", t.race.wait);
      } else {
        foundSound(look, ov.found.filter((f) => f === me).length);
        haptic(10);
        say("happy", t.race.mine);
      }
    } else if (l.i >= 0) {
      sfx.pop(2);
      say("think", t.race.got(round.nameOf(l.seat) || o.hop, t.names[level.finds[l.i].k]));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.last?.n]);

  // Teach me: Hops rings roughly where one thing is, says which, and the view moves there
  const teach = () => {
    if (!level || online || recorded.current) return;
    const open = level.finds.map((_, i) => (found[i] ? -1 : i)).filter((i) => i >= 0);
    if (!open.length) return;
    unlock();
    const f = level.finds[open[Math.floor(Math.random() * open.length)]];
    const [x0, y0, x1, y1] = f.box;
    const r = Math.max(x1 - x0, y1 - y0) / 2 + 30;
    const hx = (x0 + x1) / 2 + (Math.random() - 0.5) * 22;
    const hy = (y0 + y1) / 2 + (Math.random() - 0.5) * 16;
    setHint({ x: hx, y: hy, r, until: Date.now() + 4500 });
    lookAt(hx, hy);
    taught.current = true;
    setProfile(noteTeach(profile));
    say("think", t.teach(t.names[f.k], t.areas[areaIndex(f.box)]));
    sfx.flag();
  };

  const chooseDiff = (d: Difficulty) => {
    setPick(d);
    store(PICK, d);
    sfx.tap();
  };
  const chooseLook = (l: HLook) => {
    if (!mayWear(l)) return;
    setLookPick(l);
    store(LOOK_KEY, l);
    if (owns(HIDDEN_LOOKS.find((r) => r.id === l)!, earned)) setProfile(equip("hidden", l));
    sfx.tap();
  };
  const level1 = DIFFS.reduce((m, d) => ({ ...m, [d]: nextLevelOf(d) }), {} as Record<Difficulty, number>);
  const raceOk = onlineMode(table, embedded, "online", o.online).length > 0;

  const now = Date.now();
  const mine = owner.filter((f) => f === (online ? me : 0)).length;
  const secsNow = online
    ? ov
      ? Math.max(0, (table.local(ov.endAt) - now) / 1000)
      : 0
    : ((doneAt.current || performance.now()) - startAt.current + penalty) / 1000;
  const countIn = online && ov ? Math.ceil((table.local(ov.startAt) - now) / 1000) : 0;
  const frozen = online && ov ? now < table.local(ov.frozen[me] ?? 0) : false;
  const hideBoard = online && (!ov || table.phase !== "live" || countIn > 0);
  const modeLabel = online ? o.online : mode === "daily" ? c.dailyTitle(dailyNumber()) : `${t.level(levelNo)} · ${c[diff]}`;
  const foundKey = owner.map((f) => (f >= 0 ? "1" : "0")).join("");
  const endIcons = level ? level.finds.map((_, i) => i) : [];
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        extra: () =>
          level ? (
            <div className={s.endThings} aria-hidden="true">
              {endIcons.map((i) => (
                <span key={i}>
                  <Thing level={level} i={i} look={look} found />
                </span>
              ))}
            </div>
          ) : null,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [modeLabel, level, look],
  );
  const zoomed = shown.k > fit * 1.02;
  // the zoom tip shows for the first seconds of a level, then gets out of the way
  const [tipOn, setTipOn] = useState(true);
  useEffect(() => {
    if (phase !== "play") return;
    setTipOn(true);
    const id = window.setTimeout(() => setTipOn(false), 6000);
    return () => window.clearTimeout(id);
  }, [phase, level]);
  const pw = W * shown.k;
  const ph = H * shown.k;

  const list = level ? (
    <div className={wide ? s.aside : s.tray} data-look={look} style={{ "--cols": cols } as CSSProperties}>
      <span className={s.listTitle}>{t.list[look]}</span>
      <ul className={s.things}>
        {level.finds.map((f, i) => {
          const who = owner[i] ?? -1;
          const got = who >= 0;
          return (
            <li key={i} className={s.thing} data-found={got || undefined} style={online && got && who !== me ? ({ "--tone": SEAT_TONES[who % 4] } as CSSProperties) : undefined}>
              <span className={s.icon}>
                <Thing level={level} i={i} look={look} found={got} />
              </span>
              <span className={s.name}>{t.names[f.k]}</span>
              {got && look === "sticker" && (
                <span className={s.tick} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  ) : null;

  return (
    <GameShell
      locale={locale}
      scene={look === "curio" ? "hiddenCurio" : look === "pencil" ? "hiddenPencil" : "hidden"}
      sceneGame={look === "curio" ? "hiddenCurio" : look === "pencil" ? "hiddenPencil" : "hidden"}
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look} ${s[look]}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={online ? onlineEnd : end}
      endSkin={endSkin}
      help={online ? t.race.help : t.help}
      overlay={online && phase === "play" && !onlineEnd && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="hidden" look={cz.online} /> : undefined}
      lesson={!online && hint ? quip : null}
      teach={!online && phase === "play" ? { onClick: teach, disabled: !!end || recorded.current } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? toMenu : undefined}
          ctl={ctl}
          track={rs.names[look]}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.found} value={`${mine}/${total}`} />
                <CozyStat label={online ? o.online : t.time} value={fmt(secsNow)} />
              </>
            ) : undefined
          }
        />
        {phase === "menu" ? (
          <div className={cz.body}>
            <CozyStart
              locale={locale}
              kicker={t.level(level1[pick])}
              title={t.title}
              blurb={t.help}
              hero={<Hero look={look} />}
              diffs={DIFFS.map((d) => ({ id: d, label: c[d], sub: t.count(COUNT[d]) }))}
              diff={pick}
              onDiff={(id) => chooseDiff(id as Difficulty)}
              extra={
                <div className={s.looks}>
                  <span className={cz.label}>{t.lookLabel}</span>
                  <div className={s.lookRow} role="radiogroup" aria-label={t.lookLabel}>
                    {HLOOKS.map((id) => {
                      const r = HIDDEN_LOOKS.find((x) => x.id === id)!;
                      const have = mayWear(id);
                      const u = r.unlock;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          aria-checked={look === id}
                          aria-disabled={!have || undefined}
                          className={s.lookTile}
                          data-on={look === id || undefined}
                          data-locked={!have || undefined}
                          onClick={() => chooseLook(id)}
                        >
                          <RewardSwatch r={r} name="" avatar="letter" size={0.9} />
                          <b>{rs.names[id]}</b>
                          <small>{have ? (look === id ? rs.equipped : id === free && !owns(r, earned) ? t.freeHere : rs.use) : "level" in u ? rs.level(u.level) : ""}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>
              }
              cards={[
                { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => play("daily") },
                ...(raceOk ? [{ id: "online", icon: <Icon d={ICONS.users} />, title: o.online, sub: t.onlineSub, badge: "2–4", onClick: () => play("online") }] : []),
              ]}
              onPlay={() => play("levels")}
            />
          </div>
        ) : (
          <>
            <div ref={wrap} className={`${cz.body} ${s.body}`} data-wide={wide || undefined}>
              {level && aw > 0 && ah > 0 && (
                <div className={s.play} style={{ filter: hideBoard ? "blur(10px)" : undefined }} aria-hidden={hideBoard || undefined}>
                  <div
                    ref={area}
                    className={s.area}
                    style={{ width: aw, height: ah }}
                    data-frozen={frozen || undefined}
                    role="img"
                    aria-label={t.pic}
                    onPointerDown={onDown}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                  >
                    <div className={s.canvas} style={{ width: pw, height: ph, transform: `translate(${shown.x}px, ${shown.y}px)` }}>
                      <PictureArt level={level} look={look} id="hp" foundKey={look === "pencil" ? foundKey : ""} />
                      <svg className={s.overlay} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                        {hint && (
                          <g className={s.hint}>
                            <circle cx={hint.x} cy={hint.y} r={hint.r} />
                            <circle cx={hint.x} cy={hint.y} r={hint.r} className={s.hintPulse} />
                          </g>
                        )}
                        {level.finds.map((f, i) => {
                          const who = owner[i] ?? -1;
                          if (who < 0) return null;
                          const [x0, y0, x1, y1] = f.box;
                          const tone = online && who !== me ? SEAT_TONES[who % 4] : RING[look];
                          return <ellipse key={i} className={s.ring} cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} rx={(x1 - x0) / 2 + 4} ry={(y1 - y0) / 2 + 4} pathLength={1} style={{ stroke: tone }} />;
                        })}
                        {crosses.map((x) => (
                          <g key={x.key} className={s.cross} transform={`translate(${x.x} ${x.y})`}>
                            <path d="M-5 -5L5 5M5 -5L-5 5" />
                          </g>
                        ))}
                      </svg>
                    </div>
                    {zoomed && (
                      <button
                        type="button"
                        className={s.map}
                        aria-label={t.map}
                        onPointerDown={(e) => e.stopPropagation()}
                        onPointerUp={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          const r = e.currentTarget.getBoundingClientRect();
                          lookAt(((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H);
                        }}
                      >
                        <PictureArt level={level} look={look} id="hm" foundKey={look === "pencil" ? foundKey : ""} />
                        <i
                          style={{
                            left: `${(Math.max(0, -shown.x / pw) * 100).toFixed(1)}%`,
                            top: `${(Math.max(0, -shown.y / ph) * 100).toFixed(1)}%`,
                            width: `${(Math.min(1, aw / pw) * 100).toFixed(1)}%`,
                            height: `${(Math.min(1, ah / ph) * 100).toFixed(1)}%`,
                          }}
                        />
                      </button>
                    )}
                    {tipOn && !zoomed && fineMouse && <span className={s.zoomTip}>{t.zoomMouse}</span>}
                    {tipOn && zoomed && !fineMouse && <span className={s.zoomTip}>{t.zoomTouch}</span>}
                  </div>
                  {list}
                </div>
              )}
              {countIn > 0 && table.phase === "live" && <div className={s.countIn}>{countIn}</div>}
            </div>
            {online && (
              <div className={cz.dock}>
                <div className={s.onlineDock}>
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** The start card's picture: a busy little scene with one thing ringed, in the look's colours. */
function Hero({ look }: { look: HLook }) {
  return (
    <div className={s.hero} data-look={look} aria-hidden="true">
      <span className={s.heroPic}>
        <i />
        <i />
        <i />
        <i />
        <i />
        <u />
      </span>
    </div>
  );
}
