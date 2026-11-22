"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { gameName } from "@/lib/gameNames";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { useTypingView } from "../shared/useTypingView";
import { useFullScreen } from "../shared/useFullScreen";
import countries from "../flags/data/countries.json";
import { buildIndex, lookup, suggest, type Country } from "../flags/engine";
import { ALL_MAPS, chipOrder, dailyCountries, levelCountries, loadMap, passFor, TRIES, type MapData, type Region } from "./engine";
import { mqStrings } from "./strings";
import s from "./mapquiz.module.css";

/**
 * Map Quiz. Easy / Medium: a country's name appears and you tap it on the map (3 taps each; Easy also shows the name
 * of what you tapped and keeps the found names on the map). Hard: a country lights up and you type its name.
 * Levels of 10 countries per region (8 to clear, saved in gl-mapquiz-level-<region>-<mode>); Daily: 10 countries on
 * the world map, the same for everyone. Pinch / wheel / + − to zoom, drag to move.
 */
type Level = "easy" | "medium" | "hard";
type Mode = Level | "daily";
/** 1, 2, 3 = found on that tap; 0 = not found */
type Result = 0 | 1 | 2 | 3;
type DailySave = { done: boolean; found: number; res: Result[]; secs: number; xp?: number };

const ALL = countries as Country[];
const BY = new Map(ALL.map((c) => [c.c, c]));
/** The places a map asks about: the countries, or a pack's own places (names in every language, size for the levels). */
const packPlaces = new WeakMap<MapData, Map<string, Country>>();
function placesOf(md: MapData | null): Map<string, Country> {
  if (!md?.names) return BY;
  let m = packPlaces.get(md);
  if (!m) {
    m = new Map(
      Object.entries(md.names).map(([code, n]) => [code, { c: code, ct: "EU", lat: 0, lon: 0, area: md.area?.[code] ?? 0, n, alias: [...new Set(Object.values(n))] } as Country]),
    );
    packPlaces.set(md, m);
  }
  return m;
}
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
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
const levelKey = (r: Region, m: Level) => `gl-mapquiz-level-${r}-${m}`;
const dailyKey = () => `gl-mapquiz-daily-${todayKey()}`;
// the explorer's chart inks: first try sage, second ochre, third copper, missed rust
const COLORS: Record<Result, string> = { 1: "#9fc27f", 2: "#e2bf5f", 3: "#e0915a", 0: "#d4705f" };
const fmt = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

type View = { x: number; y: number; w: number; h: number };

export function MapQuiz({ locale, region: fixedRegion }: { locale: Locale; region?: Region }) {
  const c = chrome(locale);
  const t = mqStrings[locale];

  const [mode, setMode] = useState<Mode>("easy");
  const [region, setRegion] = useState<Region>(fixedRegion ?? "europe");
  const [map, setMap] = useState<MapData | null>(null);
  // what can be asked on this map: countries, or a home-country pack's provinces/states (with their own names)
  const places = useMemo(() => placesOf(map), [map]);
  const ix = useMemo(() => buildIndex([...places.values()], locale), [places, locale]);
  const name = useCallback((code: string) => places.get(code)?.n[locale] ?? BY.get(code)?.n[locale] ?? code, [places, locale]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- round state ----
  const [lvl, setLvl] = useState(1);
  const [list, setList] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const [tries, setTries] = useState(0);
  const [res, setRes] = useState<Record<string, Result>>({});
  const [wrong, setWrong] = useState<string | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const [ring, setRing] = useState<{ x: number; y: number; r: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; ok: boolean; n: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [start, setStart] = useState(0);
  const [secs, setSecs] = useState(0);
  // typing (Hard)
  const [text, setText] = useState("");
  const [sel, setSel] = useState(0);
  const [focus, setFocus] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const daily = mode === "daily";
  const level: Level = daily ? "medium" : mode;
  const shownRegion: Region = daily ? "world" : region;
  const target = list[at] ?? null;
  const found = Object.values(res).filter((r) => r > 0).length;
  const playing = !!target && !end && !busy;

  // ---- the map: one region at a time ----
  useEffect(() => {
    let live = true;
    setMap(null);
    loadMap(shownRegion).then((m) => live && setMap(m));
    return () => {
      live = false;
    };
  }, [shownRegion]);

  // ---- zoom and pan ----
  const [view, setView] = useState<View>({ x: 0, y: 0, w: 1000, h: 800 });
  const full = useMemo<View>(() => (map ? { x: 0, y: 0, w: map.w, h: map.h } : { x: 0, y: 0, w: 1000, h: 800 }), [map]);
  useEffect(() => setView(full), [full]);
  const clampView = useCallback(
    (v: View): View => {
      const w = Math.min(full.w, Math.max(full.w / 14, v.w));
      const h = (w * full.h) / full.w;
      return { w, h, x: Math.min(full.w - w, Math.max(0, v.x)), y: Math.min(full.h - h, Math.max(0, v.y)) };
    },
    [full],
  );
  const zoomAt = useCallback(
    (f: number, cx?: number, cy?: number) =>
      setView((v) => {
        const px = cx ?? v.x + v.w / 2;
        const py = cy ?? v.y + v.h / 2;
        const w = v.w / f;
        const h = v.h / f;
        return clampView({ w, h, x: px - ((px - v.x) / v.w) * w, y: py - ((py - v.y) / v.h) * h });
      }),
    [clampView],
  );
  const focusOn = useCallback(
    (code: string, span: number) => {
      const p = map?.countries[code];
      if (!p) return;
      const w = Math.min(full.w, span);
      const h = (w * full.h) / full.w;
      setView(clampView({ w, h, x: p.x - w / 2, y: p.y - h / 2 }));
    },
    [map, full, clampView],
  );

  const svgRef = useRef<SVGSVGElement>(null);
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ view: View; pts: { x: number; y: number }[]; moved: boolean } | null>(null);
  const toMap = (clientX: number, clientY: number, v: View) => {
    const r = svgRef.current!.getBoundingClientRect();
    // the svg keeps the map's shape (meet): work out the drawn box
    const k = Math.min(r.width / v.w, r.height / v.h);
    const ox = r.left + (r.width - v.w * k) / 2;
    const oy = r.top + (r.height - v.h * k) / 2;
    return { x: v.x + (clientX - ox) / k, y: v.y + (clientY - oy) / k, k };
  };
  const onDown = (e: RPointerEvent<SVGSVGElement>) => {
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture.current = { view, pts: [...ptrs.current.values()], moved: gesture.current?.moved && ptrs.current.size > 1 ? true : false };
  };
  const onMove = (e: RPointerEvent<SVGSVGElement>) => {
    if (!ptrs.current.has(e.pointerId) || !gesture.current) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    const pts = [...ptrs.current.values()];
    if (pts.length === 1 && g.pts.length === 1) {
      const dx = pts[0].x - g.pts[0].x;
      const dy = pts[0].y - g.pts[0].y;
      if (!g.moved && Math.hypot(dx, dy) < 8) return;
      g.moved = true;
      const k = toMap(0, 0, g.view).k;
      setView(clampView({ ...g.view, x: g.view.x - dx / k, y: g.view.y - dy / k }));
    } else if (pts.length >= 2 && g.pts.length >= 2) {
      g.moved = true;
      const d0 = Math.hypot(g.pts[0].x - g.pts[1].x, g.pts[0].y - g.pts[1].y);
      const d1 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const m0 = toMap((g.pts[0].x + g.pts[1].x) / 2, (g.pts[0].y + g.pts[1].y) / 2, g.view);
      const w = g.view.w * (d0 / Math.max(1, d1));
      const h = (w * full.h) / full.w;
      // keep the point under the fingers' middle where it is, and follow the middle as it moves
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const r = svgRef.current!.getBoundingClientRect();
      const k = Math.min(r.width / w, r.height / h);
      const ox = r.left + (r.width - w * k) / 2;
      const oy = r.top + (r.height - h * k) / 2;
      setView(clampView({ w, h, x: m0.x - (mid.x - ox) / k, y: m0.y - (mid.y - oy) / k }));
    }
  };
  const onUp = (e: RPointerEvent<SVGSVGElement>) => {
    const g = gesture.current;
    const wasTap = ptrs.current.size === 1 && g && !g.moved;
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size === 0) gesture.current = null;
    else gesture.current = { view, pts: [...ptrs.current.values()], moved: true };
    if (!wasTap) return;
    // what's under the finger: the nearest tiny-country circle if the tap is close to its middle, else the country
    // under it, else a tiny-country circle a little further away (so a big country under a circle can still be tapped)
    if (!map) return;
    const p = toMap(e.clientX, e.clientY, view);
    let best: string | null = null;
    let bd = Infinity;
    for (const [code, m] of Object.entries(map.countries)) {
      if (!m.r) continue;
      const d = Math.hypot(m.x - p.x, m.y - p.y) * p.k;
      if (d < bd) {
        bd = d;
        best = code;
      }
    }
    if (best && bd <= 7) return tapCountry(best);
    const hit = (document.elementFromPoint(e.clientX, e.clientY) as Element | null)?.closest("path[data-c]")?.getAttribute("data-c");
    if (hit) return tapCountry(hit);
    if (best && bd <= 22) tapCountry(best);
  };
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toMap(e.clientX, e.clientY, view);
      zoomAt(e.deltaY < 0 ? 1.25 : 0.8, p.x, p.y);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  });

  // ---- rounds ----
  const startLevel = useCallback(
    (m: Level, r: Region, n: number) => {
      clearTimers();
      setMode(m);
      setRegion(r);
      setEnd(null);
      setLesson(null);
      setRes({});
      setAt(0);
      setTries(0);
      setWrong(null);
      setShown(null);
      setRing(null);
      setBusy(false);
      setText("");
      setLvl(n);
      setStart(Date.now());
      setSecs(0);
      // the region's map decides which countries can be asked; it may still be loading
      loadMap(r).then((md) => {
        const l = levelCountries(Object.keys(md.countries), placesOf(md), r, m, n);
        setList(l);
        say("idle", md.names ? t.packStart(t.regions[r], n) : t.levelStart(t.regions[r], n));
      });
    },
    [say, t],
  );
  const startDaily = useCallback(() => {
    clearTimers();
    setMode("daily");
    setEnd(null);
    setLesson(null);
    setWrong(null);
    setShown(null);
    setRing(null);
    setBusy(false);
    setText("");
    loadMap("world").then((md) => {
      const l = dailyCountries(Object.keys(md.countries), dailyNumber());
      const sv = store<DailySave>(dailyKey());
      setList(l);
      if (sv?.done) {
        const r: Record<string, Result> = {};
        l.forEach((code, i) => (r[code] = sv.res[i] ?? 0));
        setRes(r);
        setAt(l.length);
        setEnd(dailyEnd(l, sv.res, sv.secs, sv.xp ?? 0, [], false, loadProfile()));
        say("idle", t.dailyTitle(sv.found));
        return;
      }
      setRes({});
      setAt(0);
      setTries(0);
      setStart(Date.now());
      setSecs(0);
      say("idle", `${c.dailyTitle(dailyNumber())}: ${t.dailyStart}`);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [say, t, c]);

  const begin = useCallback(
    (m: Mode, r?: Region) => {
      if (m === "daily") return startDaily();
      const reg = r ?? region;
      startLevel(m, reg, Math.max(1, store<number>(levelKey(reg, m)) ?? 1));
    },
    [region, startDaily, startLevel],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  useEffect(() => {
    setProfile(loadProfile());
    const link = takeDailyLink();
    const done = !!store<DailySave>(dailyKey())?.done;
    setDailyDone(done);
    const r = fixedRegion ?? (store<Region>("gl-mapquiz-region") as Region | null) ?? "europe";
    if (link) startDaily();
    else beginRef.current("easy", ALL_MAPS.includes(r) ? r : "europe");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the clock
  const running = !!target && !end;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecs(Math.floor((Date.now() - start) / 1000)), 500);
    return () => clearInterval(id);
  }, [running, start]);

  // Hard: show the lit-up country with its surroundings
  useEffect(() => {
    if (level === "hard" && !daily && target && map) focusOn(target, full.w / 3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, map, level, daily]);

  const flash = (text: string, ok: boolean) => {
    setToast({ text, ok, n: Date.now() });
    later(() => setToast(null), 1400);
  };

  const dailyEnd = (l: string[], rs: Result[], sec: number, xp: number, hats: Profile["hats"], leveled: boolean, p: Profile | null): EndCard => {
    const f = rs.filter((x) => x > 0).length;
    return {
      result: f >= 8 ? "won" : "lost",
      title: t.dailyTitle(f),
      body: t.dailyBody(f),
      stars: f >= 10 ? 3 : f >= 9 ? 2 : f >= 8 ? 1 : undefined,
      cells: [
        { label: t.found, value: `${f}/${l.length}` },
        { label: t.time, value: fmt(sec) },
        { label: c.streak, value: String(p?.dailyStreak ?? 0) },
      ],
      share: `${rs.map((x) => (x === 1 ? "🟩" : x === 2 ? "🟨" : x === 3 ? "🟧" : "🟥")).join("")} ${f}/10 · ${fmt(sec)}`,
      xp,
      hats,
      leveled,
      primary: { label: c.playAgain, onClick: () => beginRef.current("easy") },
    };
  };

  const finish = (rs: Record<string, Result>) => {
    const f = list.filter((x) => (rs[x] ?? 0) > 0).length;
    const sec = Math.floor((Date.now() - start) / 1000);
    setSecs(sec);
    inputRef.current?.blur();
    const p = profile ?? loadProfile();
    if (daily) {
      const arr = list.map((x) => rs[x] ?? 0) as Result[];
      const r = recordGame(p, { won: f >= 8, score: f * 100 + Math.max(0, 300 - sec), difficulty: "mapquiz-medium", daily: todayKey() });
      setProfile({ ...p });
      store<DailySave>(dailyKey(), { done: true, found: f, res: arr, secs: sec, xp: r.xpGained });
      setDailyDone(true);
      if (f >= 8) {
        particles.current?.fireworks();
        sfx.win();
      } else sfx.boom();
      say(f >= 8 ? "win" : "idle", t.dailyTitle(f));
      later(() => setEnd(dailyEnd(list, arr, sec, r.xpGained, r.newHats, r.leveledUp, p)), 1100);
      return;
    }
    const need = passFor(list.length);
    const won = f >= need;
    const lv = mode as Level;
    if (won && lvl + 1 > (store<number>(levelKey(region, lv)) ?? 1)) store(levelKey(region, lv), lvl + 1);
    const r = recordGame(p, { won, score: f * 10 + (won ? lvl * 5 : 0), difficulty: `mapquiz-${lv}`, daily: null });
    setProfile({ ...p });
    if (won) {
      particles.current?.fireworks();
      sfx.win();
      say("win", t.levelWon(lvl));
    } else {
      sfx.boom();
      say("lost", t.levelLost(lvl));
    }
    later(
      () =>
        setEnd({
          result: won ? "won" : "lost",
          title: won ? t.levelWon(lvl) : t.levelLost(lvl),
          body: t.levelBody(f, list.length, won, need),
          stars: won ? (f >= list.length ? 3 : f >= list.length - 1 ? 2 : 1) : undefined,
          cells: [
            { label: t.level, value: `${t.regions[region]} ${lvl}` },
            { label: t.found, value: `${f}/${list.length}` },
            { label: t.time, value: fmt(sec) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: won
            ? { label: t.nextLevel, onClick: () => startLevel(lv, region, lvl + 1) }
            : { label: t.tryAgain, onClick: () => startLevel(lv, region, lvl) },
        }),
      1000,
    );
  };

  const next = (rs: Record<string, Result>) => {
    setWrong(null);
    setShown(null);
    setRing(null);
    setLesson(null);
    setTries(0);
    setText("");
    setSel(0);
    setBusy(false);
    if (at + 1 >= list.length) {
      setAt(list.length);
      return finish(rs);
    }
    setAt(at + 1);
    say("idle", "");
  };

  /** The answer for the current country: right (on try n) or out of tries. */
  const settle = (ok: boolean, n: number) => {
    if (!target) return;
    const rs = { ...res, [target]: (ok ? n : 0) as Result };
    setRes(rs);
    setBusy(true);
    if (ok) {
      sfx.pop(3);
      haptic(8);
      const streak = list.slice(0, at + 1).filter((x) => (rs[x] ?? 0) === 1).length;
      say("happy", n === 1 && streak > 0 && streak % 4 === 0 ? pick(t.hop.streak) : t.right(name(target)));
      later(() => next(rs), 650);
    } else {
      sfx.unflag();
      haptic([12, 40, 12]);
      setShown(target);
      if (level !== "hard" || daily) focusOn(target, Math.max(full.w / 4, view.w));
      say("think", t.hereIs(name(target)));
      later(() => next(rs), 1700);
    }
  };

  function tapCountry(code: string) {
    if (!playing || (level === "hard" && !daily) || res[target!] !== undefined) return;
    unlock();
    if (code === target) return settle(true, tries + 1);
    const n = tries + 1;
    setTries(n);
    setWrong(code);
    later(() => setWrong((w) => (w === code ? null : w)), 700);
    if (level === "easy" || daily) flash(t.thatIs(name(code)), false);
    if (n >= TRIES) return settle(false, n);
    sfx.tap();
    say("think", pick(t.hop.miss));
  }

  // ---- Hard: typing ----
  const sugg = useMemo(() => (text.trim() ? suggest(ix, text, 4) : []), [ix, text]);
  const submitTyped = (forced?: Country) => {
    if (!playing || !target) return;
    const g = forced ?? sugg[sel] ?? lookup(ix, text);
    if (!g) return flash(t.unknown, false);
    setText("");
    setSel(0);
    unlock();
    settle(g.c === target, 1);
    if (g.c !== target) flash(t.thatIs(name(g.c)), false);
  };

  // ---- Teach me ----
  const teach = () => {
    if (!playing || !target || !map) return;
    if (level === "hard" && !daily) {
      const txt = t.teachType(name(target).charAt(0).toLocaleUpperCase(locale));
      setLesson(txt);
      say("think", txt);
      return;
    }
    const p = map.countries[target];
    // a ring around the country, a little off-centre so it doesn't point at it exactly
    const r = Math.max(full.w / 16, 40);
    const rr = seededOffset(target, r * 0.45);
    setRing({ x: p.x + rr.x, y: p.y + rr.y, r });
    focusOn(target, Math.max(r * 5, full.w / 5));
    setLesson(t.teachZoom);
    say("think", t.teachZoom);
  };

  // ---- layout ----
  const W = Math.max(280, size.w);
  const phone = W < 560;
  const aspect = map ? map.h / map.w : 0.8;
  // full screen: the map grows into the height left under the bar (above it: region chips and the prompt; below: the box on Hard)
  const fs = useFullScreen(wrap);
  const below = level === "hard" && mode !== "daily" ? 76 : 18;
  const maxH = fs.on
    ? Math.max(240, (size.avail || 700) - fs.top - (fixedRegion || mode === "daily" ? 54 : 104) - below)
    : Math.max(260, (size.avail || 700) - (phone ? 300 : 300));
  const mapW = Math.min(W, maxH / aspect, 1100);
  const mapH = mapW * aspect;
  const k = view.w / mapW; // map units per screen pixel
  // tiny countries: a small dot while the whole map shows, a tap ring once zoomed in
  const zoomed = view.w < full.w * 0.55;
  const dotPx = zoomed ? 9 : full.w / mapW > 2.2 ? 3.5 : 6;
  const hard = level === "hard" && !daily;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
  ];

  // phones while typing: the map and box fill what the keyboard leaves (shared helper, same as Flag Quiz)
  const cardRef = useRef<HTMLDivElement>(null);
  // keep the chosen region's chip in view (scrolls only the chip row, never the page)
  const chipsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [region, size.w]);
  const vv = useTypingView(focus, phone, inputRef, cardRef, "gl-mq-typing");
  const typingView = !!vv;
  useEffect(() => {
    if (end) inputRef.current?.blur();
  }, [end]);
  // the suggestions' room is always kept free under the box, so the box sits in the same place before and after you
  // start typing (and stays clear of an Android keyboard's extra strip)
  const compactMapH = vv ? Math.max(120, vv.h - 24 - 50 - 108 - 40) : 0;

  const prompt = !target
    ? ""
    : hard
      ? map?.names
        ? t.nameItPack
        : t.nameIt
      : t.find(name(target));

  return (
    <GameShell
      locale={locale}
      room={{ id: "mapquiz", title: gameName("mapquiz", locale), board: true }}
      scene="mapquiz"
      modes={modes}
      mode={mode}
      onMode={(m) => begin(m as Mode)}
      stats={
        <>
          {!daily && (
            <Stat label={t.level}>
              <span aria-hidden="true">🗺️</span>
              <b>{lvl}</b>
            </Stat>
          )}
          <Stat label={t.found}>
            <span aria-hidden="true">📍</span>
            <b>
              {found}/{list.length || 10}
            </b>
          </Stat>
          <Stat label={t.time}>
            <span aria-hidden="true">⏱️</span>
            <b>{fmt(secs)}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={daily ? t.helpDaily : hard ? t.helpHard : map?.names ? t.helpPack : t.help}
      lesson={lesson}
      teach={{ onClick: teach, disabled: !playing }}
    >
      <div ref={wrap} className={s.wrap}>
        {!daily && !fixedRegion && (
          <div ref={chipsRef} className={s.regions} role="group" aria-label={t.pickRegion}>
            {chipOrder(locale).map((r) => (
              <button
                key={r}
                type="button"
                className={s.region}
                aria-pressed={r === region}
                onClick={() => {
                  store("gl-mapquiz-region", r);
                  begin(mode, r);
                }}
              >
                {t.regions[r]}
              </button>
            ))}
          </div>
        )}
        <div
          ref={cardRef}
          className={s.card}
          data-compact={typingView || undefined}
          style={typingView && vv ? ({ top: vv.top, height: vv.h } as CSSProperties) : undefined}
        >
          {typingView && <style>{"html.gl-mq-typing body *{visibility:hidden}"}</style>}
          {typingView && (
            <button type="button" className={s.done} onPointerDown={(e) => e.preventDefault()} onClick={() => inputRef.current?.blur()}>
              {t.done}
            </button>
          )}
          <p className={s.prompt} aria-live="polite">
            {prompt}
            {!hard && target && <span className={s.tries}>{"●".repeat(Math.max(0, TRIES - tries))}{"○".repeat(Math.min(TRIES, tries))}</span>}
          </p>
          <div className={s.mapBox} style={{ width: typingView ? "100%" : mapW, height: typingView ? compactMapH : mapH }}>
            {map ? (
              <svg
                ref={svgRef}
                className={s.map}
                viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label={t.mapAlt(t.regions[shownRegion])}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              >
                <rect x={0} y={0} width={map.w} height={map.h} className={s.sea} />
                {map.land.map((d, i) => (
                  <path key={i} d={d} className={s.land} />
                ))}
                {map.inset && (
                  <rect x={map.inset[0]} y={map.inset[1]} width={map.inset[2]} height={map.inset[3]} rx={8} className={s.inset} strokeWidth={1.5 * k} />
                )}
                {Object.entries(map.countries).map(([code, m]) => {
                  const r = res[code];
                  const st =
                    code === shown ? "shown" : code === wrong ? "wrong" : hard && code === target && r === undefined ? "target" : r !== undefined ? "done" : undefined;
                  return (
                    <path
                      key={code}
                      d={m.d}
                      data-c={code}
                      data-st={st}
                      className={s.country}
                      style={r !== undefined && st === "done" ? ({ fill: COLORS[r] } as CSSProperties) : undefined}
                      strokeWidth={Math.max(0.35, k * 0.8)}
                    />
                  );
                })}
                {Object.entries(map.countries)
                  .filter(([, m]) => m.r)
                  .map(([code, m]) => {
                    const r = res[code];
                    const st = code === shown ? "shown" : code === wrong ? "wrong" : hard && code === target && r === undefined ? "target" : r !== undefined ? "done" : undefined;
                    return (
                      <circle
                        key={code}
                        cx={m.x}
                        cy={m.y}
                        r={dotPx * k}
                        data-c={code}
                        data-st={st}
                        className={s.dot}
                        data-small={!zoomed || undefined}
                        style={r !== undefined && st === "done" ? ({ stroke: COLORS[r] } as CSSProperties) : undefined}
                        strokeWidth={(zoomed ? 2.2 : 1.4) * k}
                      />
                    );
                  })}
                {ring && <circle cx={ring.x} cy={ring.y} r={ring.r} className={s.ring} strokeWidth={3 * k} />}
                {/* names of the countries found so far (Easy) */}
                {level === "easy" &&
                  !daily &&
                  Object.entries(res)
                    .filter(([, r]) => r > 0)
                    .map(([code]) => {
                      const m = map.countries[code];
                      return m ? (
                        <text key={code} x={m.x} y={m.y - (m.r ? 14 * k : 0)} className={s.label} fontSize={12 * k} strokeWidth={3 * k}>
                          {name(code)}
                        </text>
                      ) : null;
                    })}
                {shown && map.countries[shown] && (
                  <text x={map.countries[shown].x} y={map.countries[shown].y - 14 * k} className={s.label} fontSize={13 * k} strokeWidth={3 * k}>
                    {name(shown)}
                  </text>
                )}
              </svg>
            ) : (
              <span className={s.loading} />
            )}
            <div className={s.zoom}>
              <button type="button" aria-label={t.zoomIn} onClick={() => zoomAt(1.6)}>
                +
              </button>
              <button type="button" aria-label={t.zoomOut} onClick={() => zoomAt(1 / 1.6)}>
                −
              </button>
              <button type="button" aria-label={t.zoomReset} onClick={() => setView(full)}>
                ⤢
              </button>
            </div>
            {toast && (
              <div key={toast.n} className={s.toast} data-ok={toast.ok || undefined} role="status">
                {toast.text}
              </div>
            )}
          </div>
          {hard && !end && (
            <form
              className={s.type}
              onSubmit={(e) => {
                e.preventDefault();
                submitTyped();
              }}
            >
              <div className={s.field}>
                <input
                  ref={inputRef}
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    setSel(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSel((x) => Math.min(x + 1, Math.max(0, sugg.length - 1)));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSel((x) => Math.max(0, x - 1));
                    }
                  }}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <button type="submit" className={s.go} disabled={!text.trim()}>
                  {t.guess}
                </button>
              </div>
              {sugg.length > 0 && (
                <ul className={s.sugg} role="listbox">
                  {sugg.map((x, i) => (
                    <li key={x.c} role="option" aria-selected={i === sel}>
                      <button
                        type="button"
                        onPointerDown={(e) => {
                          e.preventDefault();
                          submitTyped(x);
                        }}
                        onClick={(e) => {
                          if (e.detail === 0) submitTyped(x);
                        }}
                      >
                        {x.n[locale]}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </form>
          )}
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/** A small fixed offset per country, so the Teach me ring doesn't sit exactly on the answer. */
function seededOffset(code: string, r: number) {
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) >>> 0;
  const a = (h % 360) * (Math.PI / 180);
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
}
