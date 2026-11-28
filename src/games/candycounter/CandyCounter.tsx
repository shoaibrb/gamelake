"use client";

/**
 * Candy Counter: an idle clicker in a sweet shop (approved 27 Nov 2026, canvas "Idle game 3"). Tap the counter to pull sugar,
 * buy candy machines that make it by themselves, drag them along the counter so good flavours stand side by side (a mix makes
 * both machines make more and goes in the recipe book for good), serve customers' orders, start Rush hour, grow the corner
 * stall into an emporium and open shops in bigger towns for sugar stars. The shop is prerendered in Blender (one picture per
 * stage, machines from three angles), so it's plain pictures: no 3D code.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import { HopChip } from "../shared/HopChip";
import { AudioMenu } from "../shared/AudioMenu";
import { cozyEnd, useCozy, useBoxSize, ICONS } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, noteTeach, type Profile } from "../shared/profile";
import { loadCloud, saveCloud, flushCloud } from "@/lib/cloudSave";
import { ACCOUNT_EVENT } from "@/lib/account";
import { useLoadProgress } from "../shared/loadProgress";
import { unlock, haptic } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import {
  FLAVOURS, MACHINES, MIXES, ORDER_LIFE, RUSH_X, SLOTS, STAR_BONUS, BOOK_BONUS, UPS, advise, buy, buyUp, canBuy, canBuyUp, canMove, canRush,
  canServe, costOf, fmt, further, mixBase, orderPay, machineRate, mdef, move, newShop, newState, offline, pairs, sanitize, serve, stage, stageAt, starsFor,
  startRush, step, tap, tapValue, totalRate, upCost, type Advice, type Flavour, type MachineId, type MixId, type State, type UpId,
} from "./engine";
import { PLATES, SPRITES } from "./art";
import { candySfx as sfx } from "./audio";
import { EmoteBubble, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { RACE_S, RUSH, SERVE, TAP, apply, buyCode, clone, decodeLog, encodeAct, moveCode, upCode, type Act } from "./race";
import { candyStrings, fill, townName } from "./strings";
import s from "./candycounter.module.css";

const SAVE = "gl-candycounter";
const SAVE_GAME = "candycounter";
const ART = [0, 1, 2, 3, 4].map((k) => `/candycounter/plate${k}.webp`).concat(MACHINES.flatMap((m) => [0, 1, 2].map((i) => `/candycounter/m_${m.id}_${i}.webp`)));
/** phones load the copies in /candycounter/m/ (every picture has one: plates 1280 wide, machines at 0.3 of the render) */
const texPath = (f: string) => f.replace("/candycounter/", "/candycounter/m/");
const STAGE_COL = ["#ffb3c5", "#ff7a9a", "#ffce5c", "#9ff0cd", "#fff3e6"];
/** each flavour's colour, for pills and the mix sweets in the recipe book */
const FLAV_COL: Record<Flavour, string> = {
  strawberry: "#ff4f72", lemon: "#ffd12e", orange: "#ff8a2a", blueberry: "#4f7cff", vanilla: "#f6e3bd", chocolate: "#6b3a22", mint: "#3fd39a",
};

type Pop = { id: number; x: number; y: number; n: string; big?: boolean };
type Toast = { id: number; kind: "stage" | "mix" | "order" | "rush"; text: string; sub?: string };
type Drag = { id: MachineId; from: number; x0: number; dx: number; on: boolean; pid: number };

function load(): { st: State; at: number } | null {
  try {
    const raw = localStorage.getItem(SAVE);
    if (!raw) return null;
    const j = JSON.parse(raw) as { s?: unknown; at?: number };
    return { st: sanitize(j.s, (Math.random() * 2 ** 31) >>> 0), at: typeof j.at === "number" ? j.at : Date.now() };
  } catch {
    return null;
  }
}
function save(st: State) {
  const data = { s: st, at: Date.now() };
  try {
    localStorage.setItem(SAVE, JSON.stringify(data));
  } catch {
    /* storage full or blocked */
  }
  // a signed-in player's shop follows them to their other devices (src/lib/cloudSave.ts)
  saveCloud(SAVE_GAME, data);
}
const fmtX = (m: number, locale: Locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: m % 1 ? 1 : 0 }).format(m);

const Sugar = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#ffce5c" />
    <path d="M8 9a5 5 0 0 1 5-3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);
const Star = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5l2.8 6.2 6.7.6-5.1 4.4 1.5 6.6L12 16.9l-5.9 3.4 1.5-6.6-5.1-4.4 6.7-.6z" fill="#ffd98a" stroke="#fff3e6" strokeWidth="1" />
  </svg>
);
const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5c-3.5-.4-6.5 0-8.5 1.5z" strokeLinejoin="round" />
    <path d="M12 6.5v13" />
  </svg>
);
const UP_ICON: Record<UpId, ReactNode> = {
  pull: <path d="M6 14c0-4 3-7 6-7s6 3 6 7M9 14v5M15 14v5M6 14h12" stroke="#ffd98a" strokeWidth="2" fill="none" strokeLinecap="round" />,
  helper: <><circle cx="12" cy="8" r="3.4" fill="#ffb3c5" /><path d="M5 20c1-4 4-6 7-6s6 2 7 6" fill="#ffb3c5" /></>,
  sign: <><path d="M4 6h16v8H4z" fill="#ff7a9a" /><path d="M8 14v6M16 14v6" stroke="#f0c9b8" strokeWidth="2" /><path d="M7 10h10" stroke="#fff3e6" strokeWidth="1.6" /></>,
  recipe: <><path d="M6 3h11l2 2v16H6z" fill="#f6e3bd" /><path d="M9 8h7M9 12h7M9 16h4" stroke="#7a4a32" strokeWidth="1.6" /></>,
  sacks: <path d="M7 6h10l-1 2c3 2 4 5 4 8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4c0-3 1-6 4-8z" fill="#e8c58e" stroke="#fff3e6" strokeWidth="1" />,
};
/** a mix as a little swirled sweet in its two flavours */
const MixSweet = ({ mix, size = 44, off }: { mix: MixId; size?: number; off?: boolean }) => {
  const [a, b] = mix.split("_") as [Flavour, Flavour];
  return (
    <span
      className={s.sweet}
      style={{ width: size, height: size, background: off ? undefined : `conic-gradient(${FLAV_COL[a]} 0 25%, #fff7ee 0 50%, ${FLAV_COL[b]} 0 75%, #fff7ee 0)` } as CSSProperties}
      aria-hidden="true"
    />
  );
};

export function CandyCounter({ locale }: { locale: Locale }) {
  const t = candyStrings[locale];
  const stName = (i: number) => t.stages[Math.min(4, i)];
  const ctl = useCozy();
  const sceneRef = useRef<HTMLDivElement>(null);
  const box = useBoxSize(sceneRef);
  const st = useRef<State>(newState(1));
  const [phone, setPhone] = useState(false);
  const [ready, setReady] = useState(false);
  const progress = useLoadProgress({ game: "candycounter", files: ART.map((f) => (phone ? texPath(f) : f)), on: !ready });
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [menuOver, setMenuOver] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [, setTick] = useState(0);
  const [tab, setTab] = useState<0 | 1>(0);
  const [pops, setPops] = useState<Pop[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [book, setBook] = useState(false);
  const [rules, setRules] = useState(false);
  const [away, setAway] = useState<number | null>(null);
  const [hint, setHint] = useState<Advice | null>(null);
  const [sure, setSure] = useState(false);
  const [moveCard, setMoveCard] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.tagline);
  const queued = useRef(false);
  const popId = useRef(0);
  const lastStage = useRef(0);
  const lastOrder = useRef<MixId | null>(null);
  const taughtUsed = useRef(false);
  const centred = useRef("");
  const dockRef = useRef<HTMLDivElement>(null);
  const [dockH, setDockH] = useState(0);
  const embedded = !!useEmbed();
  const o = onlineStrings[locale];

  // ---- Challenge: a new stall each for 3 minutes; the page sends its log of actions, the table replays it
  const [mode, setMode] = useState<"solo" | "race">("solo");
  const race = mode === "race";
  const solo = useRef<State | null>(null);
  const raceBase = useRef<State>(newState(1));
  const raceLog = useRef("");
  const raceLastT = useRef(0);
  const raceRound = useRef(0);
  const sentAt = useRef(0);
  const sentN = useRef(-1);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const table = useTable({
    game: "candycounter",
    locale,
    onNoOpponent: () => toSolo(),
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "candycounter", active: race, profile, setProfile, setEnd: setRaceEnd, say });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceLive = race && round.live && clock.running && (clock.left ?? 1) > 0;
  const raceNow = () => (clock.race ? Math.max(0, Math.min(RACE_S, (Date.now() - table.local(clock.race.startsAt)) / 1000)) : 0);
  const raceNowRef = useRef(raceNow);
  raceNowRef.current = raceNow;
  const sendLog = (force?: boolean) => {
    const now = performance.now();
    if (!force && raceLog.current.length === sentN.current && now - sentAt.current < 2000) return;
    if (!force && now - sentAt.current < 350) return;
    sentAt.current = now;
    sentN.current = raceLog.current.length;
    table.send({ t: "race", d: { log: raceLog.current } });
  };

  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const had = (view.race?.mine as { log?: string } | undefined)?.log ?? "";
    const acts = decodeLog(had) ?? [];
    raceLog.current = acts.length ? had : "";
    raceLastT.current = acts.length ? acts[acts.length - 1][0] : 0;
    sentN.current = -1;
    raceBase.current = newState(racePub.seed);
    for (const x of acts) apply(raceBase.current, x);
    st.current = clone(raceBase.current);
    lastStage.current = 0;
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !clock.counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.grow();
    }
    wasCounting.current = clock.counting;
  }, [clock.counting, race, view?.status, say, o.go]);

  // ---- the pictures load behind the start card (all of them: a stage change must never show an empty shop)
  useEffect(() => {
    addFontCss("/fonts/cardroom.css");
    addFontCss("/fonts/huddleup.css");
    setProfile(loadProfile());
    const saved = load();
    if (saved) {
      st.current = saved.st;
      setHasSave(saved.st.made > 0 || saved.st.shops > 0);
    } else st.current = newState((Math.random() * 2 ** 31) >>> 0);
    lastStage.current = stage(st.current);
    const touch = matchMedia("(pointer: coarse)").matches;
    const small = Math.min(screen.width, screen.height) < 600 && touch;
    setPhone(small);
    let cancelled = false;
    const want = ART.map((f) => (small ? texPath(f) : f));
    // the stage the player is at first, then the rest
    const first = `/candycounter/plate${stage(st.current)}.webp`;
    want.sort((a, b) => (b.endsWith(first.slice(-11)) ? 1 : 0) - (a.endsWith(first.slice(-11)) ? 1 : 0));
    let left = want.length;
    const done = () => {
      if (--left > 0 || cancelled) return;
      setReady(true);
      if (queued.current) begin();
    };
    for (const f of want) {
      const im = new Image();
      im.onload = im.onerror = done;
      im.src = f;
    }
    const sync = () =>
      loadCloud<{ s?: unknown; at?: number }>(SAVE_GAME).then((cloud) => {
        if (cancelled || raceRef.current) return;
        const theirs = cloud?.s ? sanitize(cloud.s, st.current.seed) : null;
        if (theirs && further(theirs, st.current) === theirs && theirs !== st.current && (theirs.born !== st.current.born || theirs.made > st.current.made || theirs.shops !== st.current.shops)) {
          st.current = theirs;
          try {
            localStorage.setItem(SAVE, JSON.stringify({ s: theirs, at: typeof cloud?.at === "number" ? cloud.at : Date.now() }));
          } catch {
            /* storage full or blocked */
          }
          lastStage.current = stage(theirs);
          setHasSave(true);
          setTick((k) => k + 1);
        } else if (st.current.made > 0) saveCloud(SAVE_GAME, { s: st.current, at: Date.now() });
      });
    void sync();
    addEventListener(ACCOUNT_EVENT, sync);
    return () => {
      cancelled = true;
      removeEventListener(ACCOUNT_EVENT, sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // test runs only (window.__GL_TEST__): the state, and where a machine stands on screen
  useEffect(() => {
    const w = window as unknown as { __GL_TEST__?: boolean; __cc?: unknown };
    if (!w.__GL_TEST__) return;
    w.__cc = {
      st: () => st.current,
      at: (id: MachineId) => {
        const el = sceneRef.current?.querySelector<HTMLElement>(`[data-cc-m="${id}"]`);
        const r = el?.getBoundingClientRect();
        return r ? { x: r.left + r.width / 2, y: r.top + r.height * 0.7 } : null;
      },
      give: (n: number) => {
        st.current.candy += n;
        st.current.made += n;
      },
    };
  }, []);

  // ---- the clock: the engine steps 10 times a second, the HUD redraws with it; saves every 5 s and when hidden
  useEffect(() => {
    if (phase !== "play") return;
    let last = performance.now(), lastSave = last;
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(5, (now - last) / 1000);
      last = now;
      if (raceRef.current) {
        const v = clone(raceBase.current);
        const at = raceNowRef.current();
        if (at > v.t) step(v, at - v.t);
        st.current = v;
        if (raceLiveRef.current) sendLog(at >= RACE_S - 0.3);
      } else {
        const g = st.current;
        step(g, dt);
        if (now - lastSave > 5000) {
          lastSave = now;
          save(g);
        }
      }
      const g = st.current;
      const sg = stage(g);
      if (sg > lastStage.current) {
        lastStage.current = sg;
        sfx.grow();
        haptic(30);
        pushToast({ kind: "stage", text: sg < 4 ? t.newStage : t.moveReady, sub: stName(sg) });
        say("win", stName(sg));
      }
      if (g.order && g.order !== lastOrder.current) {
        sfx.order();
        pushToast({ kind: "order", text: fill(t.order, { x: t.mixes[g.order] }) });
      }
      lastOrder.current = g.order;
      setTick((k) => (k + 1) % 1e9);
    }, 100);
    const hide = () => {
      if (!document.hidden || raceRef.current) return;
      save(st.current);
      flushCloud(SAVE_GAME);
    };
    document.addEventListener("visibilitychange", hide);
    addEventListener("pagehide", hide);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", hide);
      removeEventListener("pagehide", hide);
      if (!raceRef.current) save(st.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const pushToast = (x: Omit<Toast, "id">) => {
    const id = ++popId.current;
    setToasts((ts) => [...ts.slice(-1), { ...x, id }]);
    setTimeout(() => setToasts((ts) => ts.filter((y) => y.id !== id)), 4200);
  };
  const pop = (x: number, y: number, n: string, big?: boolean) => {
    const id = ++popId.current;
    setPops((ps) => [...ps.slice(-14), { id, x, y, n, big }]);
    setTimeout(() => setPops((ps) => ps.filter((p) => p.id !== id)), 900);
  };
  const busy = () => phase !== "play" || menuOver || book || away !== null || moveCard || opened !== null || (race && !raceLive);

  /** One action in the race: logged with its time and applied to what the log built (the table does the same). */
  const raceAct = (code: number, val?: number): boolean => {
    const b = raceBase.current;
    const a: Act = [Math.max(raceLastT.current, Math.min(RACE_S * 10, Math.ceil(raceNow() * 10))), code];
    if (val !== undefined) a.push(val);
    const probe = clone(b);
    const key = (x: State) => JSON.stringify([x.lv, x.row, x.up, x.taps, x.served, x.rushLeft]);
    const k0 = key(probe);
    apply(probe, a);
    if (key(probe) === k0) return false;
    raceBase.current = probe;
    raceLog.current += encodeAct(a, raceLastT.current);
    raceLastT.current = a[0];
    const v = clone(probe);
    const at = raceNow();
    if (at > v.t) step(v, at - v.t);
    st.current = v;
    sendLog();
    return true;
  };
  /** mixes found by an action: a toast and a chime each */
  const noteMixes = (before: MixId[]) => {
    const fresh = st.current.book.filter((m) => !before.includes(m));
    if (!fresh.length) return;
    sfx.mix();
    haptic(20);
    for (const m of fresh.slice(0, 2)) pushToast({ kind: "mix", text: t.newMix, sub: t.mixes[m] });
    say("happy", t.mixes[fresh[0]]);
  };

  // ---- taps, drags, orders
  const onTap = (cx: number, cy: number) => {
    if (busy()) return;
    unlock();
    const g0 = st.current;
    let got = 0;
    if (race) {
      const v0 = tapValue(g0);
      if (!raceAct(TAP)) return;
      got = v0;
    } else got = tap(g0);
    sfx.tap();
    const r = sceneRef.current?.parentElement?.getBoundingClientRect();
    if (r) pop(cx - r.left, cy - r.top, "+" + fmt(got), st.current.rushLeft > 0);
    if (hint?.kind === "tap") setHint(null);
  };
  const doMove = (id: MachineId, to: number) => {
    const before = st.current.book.slice();
    const ok = race ? raceAct(moveCode(MACHINES.findIndex((m) => m.id === id)), to) : move(st.current, id, to) !== null;
    if (!ok) return;
    sfx.slide();
    haptic(10);
    noteMixes(before);
    if (hint && (hint.kind === "move" || hint.kind === "try" || hint.kind === "order")) setHint(null);
    setTick((k) => k + 1);
  };
  const doServe = () => {
    if (busy()) return;
    unlock();
    const g = st.current;
    if (!canServe(g)) return sfx.nope();
    const before = g.made;
    const ok = race ? raceAct(SERVE) : serve(g) !== null;
    if (!ok) return;
    sfx.serve();
    haptic(20);
    pushToast({ kind: "order", text: t.orderPaid, sub: "+" + fmt(st.current.made - before) });
    if (hint?.kind === "serve" || hint?.kind === "order") setHint(null);
  };
  const doRush = () => {
    if (busy()) return;
    unlock();
    if (!canRush(st.current)) return;
    const ok = race ? raceAct(RUSH) : startRush(st.current);
    if (!ok) return;
    sfx.rush();
    haptic(30);
    pushToast({ kind: "rush", text: fill(t.rushOn, { x: RUSH_X }), sub: t.rushSub });
    if (hint?.kind === "rush") setHint(null);
  };
  const raceRef = useRef(race);
  raceRef.current = race;
  const raceLiveRef = useRef(raceLive);
  raceLiveRef.current = raceLive;

  // ---- start
  const begin = () => {
    queued.current = false;
    unlock();
    setPhase("play");
    setMenuOver(false);
    const saved = load();
    if (saved && saved.st.made > 0) {
      const got = offline(st.current, (Date.now() - saved.at) / 1000);
      if (got > 0) setAway(got);
    }
    setQuip(t.tapHint);
  };
  const toSolo = () => {
    if (solo.current) st.current = solo.current;
    solo.current = null;
    setMode("solo");
    setRaceEnd(null);
    lastStage.current = stage(st.current);
  };
  const startRace = () => {
    unlock();
    if (!race) {
      save(st.current);
      solo.current = st.current;
    }
    raceRound.current = 0;
    raceLog.current = "";
    raceLastT.current = 0;
    raceBase.current = newState(1);
    st.current = clone(raceBase.current);
    lastStage.current = 0;
    setRaceEnd(null);
    setMode("race");
    setPhase("play");
    setMenuOver(false);
    setHint(null);
    say("idle", t.race.help);
  };
  const toMenu = () => {
    if (race) {
      table.leave();
      toSolo();
    }
    setMenuOver(true);
  };
  useOnlineClose(toMenu);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      startRace();
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) startRace();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  const play = () => {
    if (race) {
      table.leave();
      toSolo();
    }
    if (!ready) {
      queued.current = true;
      return;
    }
    if (phase === "play") setMenuOver(false);
    else begin();
  };
  const startOver = () => {
    st.current = newState((Math.random() * 2 ** 31) >>> 0);
    st.current.born = Date.now();
    lastStage.current = 0;
    save(st.current);
    setSure(false);
    setHasSave(false);
    setPhase("play");
    setMenuOver(false);
  };
  const goMove = () => {
    const g = st.current;
    if (!canMove(g)) return;
    const got = starsFor(g);
    sfx.move();
    haptic(60);
    setMoveCard(false);
    const n = newShop(g);
    st.current = n;
    lastStage.current = 0;
    centred.current = "";
    save(n);
    setOpened(got);
    const p = profile ?? loadProfile();
    recordGame(p, { won: true, score: n.stars, difficulty: "candycounter-solo", practice: taughtUsed.current });
    setProfile({ ...p });
  };

  // ---- buying
  const shop = (kind: "machine" | "up", id: MachineId | UpId) => {
    if (busy()) return;
    const g = st.current;
    const before = g.book.slice();
    let ok = false;
    if (race) ok = raceAct(kind === "machine" ? buyCode(MACHINES.findIndex((m) => m.id === id)) : upCode(UPS.findIndex((u) => u.id === id)));
    else if (kind === "machine") ok = buy(g, id as MachineId) !== null;
    else ok = buyUp(g, id as UpId);
    if (ok) {
      sfx.buy();
      haptic(10);
      noteMixes(before);
      if (hint && (hint.kind === "buy" || hint.kind === "up") && hint.id === id) setHint(null);
      setTick((k) => k + 1);
    } else sfx.nope();
  };

  // ---- Teach me
  const teach = () => {
    const g = st.current;
    const a = advise(g);
    setHint(a);
    taughtUsed.current = true;
    setProfile(noteTeach(profile));
    let line = t.teach.tap;
    if (a.kind === "serve") line = t.teach.serve;
    else if (a.kind === "rush") line = t.teach.rush;
    else if (a.kind === "shop") {
      line = t.teach.shop;
      setMoveCard(true);
    } else if (a.kind === "buy") {
      line = fill(t.teach.buy, { x: t.machines[a.id] });
      setTab(0);
    } else if (a.kind === "up") {
      line = fill(t.teach.up, { x: t.ups[a.id][0] });
      setTab(1);
    } else if (a.kind === "move") line = fill(t.teach.move, { x: t.machines[a.id] });
    else if (a.kind === "try") line = fill(t.teach.try, { x: t.machines[a.id], y: t.mixes[a.mix] });
    else if (a.kind === "order") line = fill(t.teach.order, { x: t.machines[a.id], y: g.order ? t.mixes[g.order] : "" });
    setMood("think");
    setQuip(line);
    return line;
  };

  // keys: Space / Enter tap the counter, S serves, R starts Rush hour
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "BUTTON")) return;
      const b = sceneRef.current?.getBoundingClientRect();
      if (!b) return;
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        onTap(b.left + b.width * (0.4 + Math.random() * 0.2), b.top + b.height * (0.45 + Math.random() * 0.1));
      } else if (e.code === "KeyS") doServe();
      else if (e.code === "KeyR") doRush();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  // the dock's height: the counter stands just above it
  useEffect(() => {
    const el = dockRef.current;
    if (!el) return setDockH(0);
    const m = () => setDockH(el.offsetHeight + 14);
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, [phase, menuOver]);

  // ---- the shop picture: covers the scene, the counter a little above the middle; narrow screens scroll along it
  const g = st.current;
  const sg = stage(g);
  // a new player's start card stands in front of a full emporium; everyone else sees their own shop
  const showcase = phase === "menu" && !hasSave;
  const plateK = showcase ? 4 : Math.min(4, sg);
  const rowShown: MachineId[] = showcase ? ["taffy", "kettle", "gummy", "choc", "mint", "lolly", "cotton"] : g.row;
  const slotsXY = PLATES[plateK];
  const W = box.w, H = box.h;
  let ph = H, pw = (H * 16) / 9;
  if (pw < W) {
    pw = W;
    ph = (W * 9) / 16;
  }
  const counterV = slotsXY[0][1];
  // the counter's top a little above the dock (room for the mix chips under it), never lower than 60% down
  const want = Math.min(H * 0.6, H - dockH - (W < 760 ? 46 : 54));
  const top = Math.min(W < 760 ? H * 0.12 : 0, Math.max(H - ph, want - counterV * ph));
  const span = [slotsXY[0][0] - 0.07, slotsXY[slotsXY.length - 1][0] + 0.07];
  const scrolls = pw > W + 1;
  // centre the counter once per stage and size
  useLayoutEffect(() => {
    const el = sceneRef.current;
    if (!el || !W) return;
    const key = `${plateK}:${Math.round(pw)}:${W}`;
    if (centred.current === key) return;
    centred.current = key;
    el.scrollLeft = Math.max(0, ((span[0] + span[1]) / 2) * pw - W / 2);
  });

  /** where machine `id` stands (its slot, or the dragged spot) and which picture of it */
  const sprite = (id: MachineId, slot: number) => {
    const [u, v, ppm, ang] = slotsXY[slot];
    const views = SPRITES[id];
    let i = 0;
    for (let j = 1; j < views.length; j++) if (Math.abs(views[j][5] - ang) < Math.abs(views[i][5] - ang)) i = j;
    const [ax, ay, w, h, sppm] = views[i];
    const k = (ppm * pw) / sppm; // render pixels → screen pixels
    return { x: u * pw - ax * k, y: v * ph + top - ay * k, w: w * k, h: h * k, src: `/candycounter/m_${id}_${i}.webp`, cx: u * pw, cy: v * ph + top };
  };
  const slotX = (i: number) => slotsXY[i][0] * pw;
  const dropAt = (d: Drag) => {
    const x = slotX(d.from) + d.dx;
    let best = 0;
    for (let i = 0; i < g.row.length; i++) if (Math.abs(slotX(i) - x) < Math.abs(slotX(best) - x)) best = i;
    return best;
  };

  const onMachineDown = (e: RPointerEvent<HTMLButtonElement>, id: MachineId, slot: number) => {
    if (busy()) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDrag({ id, from: slot, x0: e.clientX, dx: 0, on: false, pid: e.pointerId });
  };
  const onMachineMove = (e: RPointerEvent<HTMLButtonElement>) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const dx = e.clientX - drag.x0;
    if (!drag.on && Math.abs(dx) < 10) return;
    setDrag({ ...drag, dx, on: true });
  };
  const onMachineUp = (e: RPointerEvent<HTMLButtonElement>) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const d = drag;
    setDrag(null);
    if (!d.on) return onTap(e.clientX, e.clientY);
    const to = dropAt(d);
    if (to !== d.from) doMove(d.id, to);
  };
  const onSceneDown = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    tapStart.current = { x: e.clientX, y: e.clientY, at: performance.now() };
  };
  const tapStart = useRef<{ x: number; y: number; at: number } | null>(null);
  const onSceneUp = (e: RPointerEvent<HTMLDivElement>) => {
    const a = tapStart.current;
    tapStart.current = null;
    if (!a || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 12) return;
    onTap(e.clientX, e.clientY);
  };

  const prs = pairs(g);
  const nextAt = sg < 4 ? stageAt(g, sg + 1) : null;
  const endSkin = useMemo(() => cozyEnd({ kicker: t.tagline }), [t.tagline]);
  const showCard = phase === "menu" || menuOver;
  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const moveFrac = Math.min(1, g.made / stageAt(g, 4));
  const hintSlot = hint && (hint.kind === "move" || hint.kind === "try" || hint.kind === "order") ? hint : null;
  const orderLeft = g.order ? Math.max(0, ORDER_LIFE - (g.st - g.orderAt)) : 0;
  const town = townName(t, g.shops);
  const nextTown = townName(t, g.shops + 1);

  type Card = { key: string; icon: ReactNode; name: string; does: string; pill?: { text: string; col: string }; lv?: number; cost: string; can: boolean; locked?: boolean; owned?: boolean; onBuy: () => void; hinted: boolean };
  const cards: Card[] = [];
  if (tab === 0) {
    let lockedShown = false;
    for (const m of MACHINES) {
      const open = sg >= m.stage;
      if (!open && lockedShown) break;
      if (!open) lockedShown = true;
      const lv = g.lv[m.id];
      const full = open && !lv && g.row.length >= SLOTS[sg];
      // the best partner this machine could stand beside, among the other flavours
      let bestMix: MixId | null = null;
      for (const f of FLAVOURS) {
        if (f === m.flavour) continue;
        const mx = MIXES.find((x) => x === `${m.flavour}_${f}` || x === `${f}_${m.flavour}`)!;
        if (!bestMix || mixBase(mx) > mixBase(bestMix)) bestMix = mx;
      }
      cards.push({
        key: m.id, icon: <span className={s.pic} style={{ backgroundImage: `url(/candycounter/i_${m.id}.webp)` }} />, name: t.machines[m.id],
        pill: { text: t.flavours[m.flavour], col: FLAV_COL[m.flavour] },
        does: !open ? fill(t.opensAt, { stage: stName(m.stage) }) : full ? t.full : lv ? fill(t.perSec, { n: fmt(machineRate(g, m.id) * (1 + g.stars * STAR_BONUS) * (1 + g.book.length * BOOK_BONUS)) }) : bestMix ? fill(t.bestBeside, { x: t.mixes[bestMix] }) : t.newSpot,
        lv, cost: fmt(costOf(m.id, lv)), can: open && canBuy(g, m.id), locked: !open || full,
        onBuy: () => shop("machine", m.id), hinted: hint?.kind === "buy" && hint.id === m.id,
      });
    }
  } else {
    for (const u of UPS) {
      const lv = g.up[u.id], max = lv >= u.max;
      cards.push({
        key: u.id, icon: <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">{UP_ICON[u.id]}</svg>, name: t.ups[u.id][0], does: t.ups[u.id][1],
        lv, cost: max ? t.maxed : fmt(upCost(u.id, lv)), can: !max && canBuyUp(g, u.id), owned: max, onBuy: () => shop("up", u.id), hinted: hint?.kind === "up" && hint.id === u.id,
      });
    }
  }

  const machines = rowShown.map((id, i) => ({ id, i, ...sprite(id, i) }));
  const dragging = drag?.on ? drag : null;
  const dropSlot = dragging ? dropAt(dragging) : -1;

  return (
    <GameShell
      locale={locale}
      scene="candycounter"
      modes={[{ id: "solo", label: t.play }]}
      mode="solo"
      onMode={() => undefined}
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
      end={race ? raceEnd : null}
      endSkin={endSkin}
      help={race ? t.race.help : t.rules.join(" ")}
      overlay={
        phase === "play" && race && !raceEnd && !menuOver ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="candycounter" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="candycounter" />
          )
        ) : undefined
      }
      teach={phase === "play" && !showCard && !race ? { onClick: teach } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`} style={{ ...(ctl.rootProps.style ?? {}), "--dock": `${dockH}px` } as CSSProperties}>
        <div
          ref={sceneRef}
          className={`${s.scene} ${scrolls ? s.scrolls : ""}`}
          onPointerDown={onSceneDown}
          onPointerUp={onSceneUp}
          role="img"
          aria-label={gameName("candycounter", locale)}
        >
          {W > 0 && (
            <div className={s.plate} style={{ width: pw, height: Math.max(ph + top, H) }}>
              <img className={s.bg} src={phone ? texPath(`/candycounter/plate${plateK}.webp`) : `/candycounter/plate${plateK}.webp`} alt="" draggable={false} style={{ top, width: pw, height: ph }} />
              {/* empty spots */}
              {phase === "play" &&
                slotsXY.slice(g.row.length).map(([u, v], j) => (
                  <span key={"e" + j} className={s.empty} style={{ left: u * pw, top: v * ph + top }}>
                    {t.emptySpot}
                  </span>
                ))}
              {/* where a dragged or hinted machine would go */}
              {dragging && <span className={s.dropGlow} style={{ left: slotX(dropSlot), top: slotsXY[dropSlot][1] * ph + top }} />}
              {hintSlot && !dragging && <span className={`${s.dropGlow} ${s.hintGlow}`} style={{ left: slotX(hintSlot.to), top: slotsXY[hintSlot.to][1] * ph + top }} />}
              {machines.map((m) => {
                const isDrag = dragging?.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    data-cc-m={m.id}
                    className={`${s.machine} ${isDrag ? s.lifted : ""} ${hintSlot?.id === m.id ? s.hintM : ""}`}
                    style={{ left: m.x, top: m.y, width: m.w, height: m.h, transform: isDrag ? `translate(${dragging.dx}px, -10px)` : undefined, zIndex: isDrag ? 5 : 2 + m.i }}
                    aria-label={`${t.machines[m.id]} · ${t.flavours[mdef(m.id).flavour]} · Lv ${g.lv[m.id]}. ${t.dragHint}`}
                    onPointerDown={(e) => onMachineDown(e, m.id, m.i)}
                    onPointerMove={onMachineMove}
                    onPointerUp={onMachineUp}
                    onPointerCancel={() => setDrag(null)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.preventDefault();
                        doMove(m.id, m.i + (e.key === "ArrowLeft" ? -1 : 1));
                      }
                    }}
                  >
                    <img src={phone ? texPath(m.src) : m.src} alt="" draggable={false} />
                  </button>
                );
              })}
              {/* the mixes, on the counter's front under each pair */}
              {phase === "play" &&
                prs.map((p, i) => (
                  <span key={p.mix} className={`${s.mixChip} ${g.order === p.mix ? s.orderChip : ""}`} style={{ left: (slotX(i) + slotX(i + 1)) / 2, top: slotsXY[i][1] * ph + top + ph * 0.045 }}>
                    <MixSweet mix={p.mix} size={18} />
                    <b>{t.mixes[p.mix]}</b> ×{fmtX(p.x, locale)}
                  </span>
                ))}
            </div>
          )}
        </div>

        {phase === "play" && !showCard && (!race || (table.phase === "live" && !clock.counting)) && (
          <div className={s.hud}>
            <div className={s.top}>
              <div className={s.tl}>
                <button type="button" className={s.ib} aria-label={t.menu} title={t.menu} onClick={() => (race ? toMenu() : setMenuOver(true))}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">{ICONS.menu}</svg>
                </button>
                <HopChip quiet className={s.hop} />
                <div className={s.sugar}>
                  <Sugar size={26} />
                  <span className={s.big}>{fmt(g.candy)}</span>
                  <span className={s.rate}>
                    {t.sugar}
                    <b>{fill(t.perSec, { n: fmt(totalRate(g)) })}</b>
                  </span>
                </div>
              </div>
              <div className={s.ladder}>
                <div className={s.kicker}>
                  {stName(sg)} · {town}
                </div>
                <div className={s.bars}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className={i < sg ? s.barDone : i === sg ? s.barNow : s.bar} style={{ "--c": STAGE_COL[i] } as CSSProperties} />
                  ))}
                </div>
                <div className={s.next}>{nextAt ? fill(t.next, { stage: stName(sg + 1), n: fmt(nextAt) }) : t.moveReady}</div>
                {g.stars > 0 && (
                  <span className={s.starChip}>
                    <Star /> {fill(t.stars, { n: g.stars })} · +{Math.round(g.stars * STAR_BONUS * 100)}%
                  </span>
                )}
                {race && (
                  <div className={s.raceBox}>
                    <RaceStrip table={table} locale={locale} emotes />
                  </div>
                )}
              </div>
              <div className={s.tr}>
                <button type="button" className={`${s.ib} ${s.bookBtn}`} aria-label={`${t.book}, ${fill(t.found, { n: g.book.length, m: MIXES.length })}`} title={t.book} onClick={() => setBook(true)}>
                  <BookIcon />
                  <span>
                    {g.book.length}/{MIXES.length}
                  </span>
                </button>
                <AudioMenu locale={locale} className={s.ib} />
                <button type="button" className={s.ib} aria-label="Full screen" onClick={ctl.toggleFull}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ctl.full ? ICONS.exitFull : ICONS.full}</svg>
                </button>
              </div>
            </div>

            {g.order && (
              <div className={`${s.order} ${canServe(g) ? s.orderReady : ""}`} role="status">
                <MixSweet mix={g.order} size={40} />
                <div className={s.orderText}>
                  <b>{fill(t.order, { x: t.mixes[g.order] })}</b>
                  <small>
                    {canServe(g)
                      ? `+${fmt(orderPay(g))}`
                      : (() => {
                          const [fa, fb] = g.order.split("_") as [Flavour, Flavour];
                          return fill(t.orderHow, { a: t.flavours[fa], b: t.flavours[fb] });
                        })()}
                  </small>
                  <span className={s.orderBar}>
                    <i style={{ width: `${(orderLeft / ORDER_LIFE) * 100}%` }} />
                  </span>
                </div>
                <button type="button" className={`${s.serve} ${hint?.kind === "serve" ? s.hinted : ""}`} disabled={!canServe(g)} onClick={doServe}>
                  {t.serve}
                </button>
              </div>
            )}

            {g.taps < 12 && !g.row.length && <div className={s.tapTip}>{t.tapHint}</div>}
            {pops.map((p) => (
              <span key={p.id} className={`${s.pop} ${p.big ? s.popBig : ""}`} style={{ left: p.x, top: p.y }} aria-hidden="true">
                {p.n}
              </span>
            ))}

            <div className={s.toasts} role="status">
              {toasts.map((x) => (
                <div key={x.id} className={`${s.toast} ${s["t_" + x.kind]}`}>
                  <small>{x.text}</small>
                  {x.sub && <b>{x.sub}</b>}
                </div>
              ))}
            </div>

            {/* rush hour: a round button with its charge as a ring */}
            {g.row.length > 0 && (
              <button
                type="button"
                className={`${s.rush} ${g.rushLeft > 0 ? s.rushOn : canRush(g) ? s.rushReady : ""} ${hint?.kind === "rush" ? s.hinted : ""}`}
                aria-label={t.rush}
                disabled={!canRush(g)}
                onClick={doRush}
              >
                <svg viewBox="0 0 92 92" aria-hidden="true">
                  <circle cx="46" cy="46" r="42" stroke="rgba(255,255,255,0.14)" strokeWidth="5" fill="none" />
                  <circle cx="46" cy="46" r="42" stroke="#ffce5c" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray={`${Math.round(264 * (g.rushLeft > 0 ? g.rushLeft / 30 : g.rush))} 264`} transform="rotate(-90 46 46)" />
                </svg>
                <span>
                  {t.rush}
                  <small>{g.rushLeft > 0 ? `×${RUSH_X} · ${Math.ceil(g.rushLeft)}s` : `${Math.floor(g.rush * 100)}%`}</small>
                </span>
              </button>
            )}

            {/* bottom: the shop dock */}
            <div ref={dockRef} className={s.dock}>
              <div className={s.tabs} role="tablist">
                {t.tabs.map((name, i) => (
                  <button key={name} type="button" role="tab" aria-selected={tab === i} className={tab === i ? s.tabOn : ""} onClick={() => setTab(i as 0 | 1)}>
                    {name}
                  </button>
                ))}
                <span className={s.spots}>{fill(t.spots, { n: SLOTS[sg], m: g.row.length })}</span>
              </div>
              <div className={s.cards}>
                {cards.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    className={`${s.card} ${c.can ? s.can : ""} ${c.locked ? s.locked : ""} ${c.owned ? s.owned : ""} ${c.hinted ? s.hinted : ""}`}
                    disabled={!!c.locked || c.owned}
                    onClick={c.onBuy}
                    title={c.does}
                  >
                    {!!c.lv && <span className={s.lv}>Lv {c.lv}</span>}
                    <span className={s.cIcon}>{c.icon}</span>
                    <span className={s.cName}>{c.name}</span>
                    {c.pill && (
                      <span className={s.pill} style={{ "--f": c.pill.col } as CSSProperties}>
                        {c.pill.text}
                      </span>
                    )}
                    <span className={s.cDoes}>{c.does}</span>
                    <span className={s.cCost}>
                      {!c.owned && !c.locked && <Sugar size={12} />} {c.locked ? "" : c.cost}
                    </span>
                  </button>
                ))}
              </div>
              {!race && sg >= 3 && (
                <button type="button" className={`${s.moveBtn} ${canMove(g) ? s.moveOn : ""} ${hint?.kind === "shop" ? s.hinted : ""}`} onClick={() => canMove(g) && setMoveCard(true)} disabled={!canMove(g)}>
                  <small>{canMove(g) ? t.moveReady : `${Math.floor(moveFrac * 100)}%`}</small>
                  <span className={s.moveBar}>
                    <i style={{ width: `${moveFrac * 100}%` }} />
                  </span>
                  {canMove(g) && <b>{fill(t.starsGet, { n: starsFor(g) })}</b>}
                </button>
              )}
            </div>
          </div>
        )}

        {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}

        {/* welcome back */}
        {away !== null && phase === "play" && (
          <div className={s.wrap}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.away}>
              <div className={s.k}>{t.away}</div>
              <div className={s.awayGot}>{fill(t.awayGot, { n: fmt(away) })}</div>
              <button type="button" className={s.b1} onClick={() => setAway(null)}>
                {t.collect}
              </button>
            </div>
          </div>
        )}

        {/* a shop in a bigger town */}
        {moveCard && canMove(g) && !showCard && (
          <div className={s.wrap} onClick={() => setMoveCard(false)}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={fill(t.moveTitle, { town: nextTown })} onClick={(e) => e.stopPropagation()}>
              <div className={s.k}>
                {stName(4)} · {fmt(g.made)} {t.made}
              </div>
              <h2 className={s.h2}>{fill(t.moveTitle, { town: nextTown })}</h2>
              <p className={s.p}>{t.moveBody}</p>
              <div className={s.two}>
                <div className={s.get}>
                  <div className={s.k}>{t.youGet}</div>
                  <b>{fill(t.starsGet, { n: starsFor(g) })}</b>
                  <span>{fill(t.starsBonus, { p: Math.round(starsFor(g) * STAR_BONUS * 100) })}</span>
                </div>
                <div className={s.keep}>
                  <div className={s.k}>{t.youKeep}</div>
                  <span>{t.keepList}</span>
                  <span>{fill(t.bookBonus, { p: Math.round(g.book.length * BOOK_BONUS * 100) })}</span>
                </div>
              </div>
              <p className={s.small}>{t.moveReset}</p>
              <button type="button" className={s.b1} onClick={goMove}>
                {fill(t.goMove, { town: nextTown })}
              </button>
              <button type="button" className={s.link} onClick={() => setMoveCard(false)}>
                {t.notYet}
              </button>
            </div>
          </div>
        )}
        {opened !== null && (
          <div className={s.wrap} onClick={() => setOpened(null)}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.opened} onClick={(e) => e.stopPropagation()}>
              <div className={s.k}>{t.opened}</div>
              <h2 className={s.h2}>{town}</h2>
              <div className={s.starLine}>
                <Star size={24} /> {fill(t.starsGet, { n: opened })}
              </div>
              <p className={s.p}>{fill(t.starsBonus, { p: Math.round(g.stars * STAR_BONUS * 100) })}</p>
              <button type="button" className={s.b1} onClick={() => setOpened(null)}>
                {t.play}
              </button>
            </div>
          </div>
        )}

        {/* the recipe book */}
        {book && (
          <div className={s.wrap} onClick={() => setBook(false)}>
            <div className={`${s.box} ${s.bookBox}`} role="dialog" data-own-scroll="" aria-label={t.book} onClick={(e) => e.stopPropagation()}>
              <button type="button" className={s.close} aria-label={t.back} onClick={() => setBook(false)}>
                ×
              </button>
              <div className={s.k}>{t.book}</div>
              <h2 className={s.h2}>{fill(t.found, { n: g.book.length, m: MIXES.length })}</h2>
              <p className={s.bookBonus}>{fill(t.bookBonus, { p: Math.round(g.book.length * BOOK_BONUS * 100) })}</p>
              <p className={s.small}>{t.bookNote}</p>
              <div className={s.grid}>
                {MIXES.map((m) => {
                  const has = g.book.includes(m);
                  const [fa, fb] = m.split("_") as [Flavour, Flavour];
                  return (
                    <div key={m} className={`${s.recipe} ${has ? "" : s.unfound}`}>
                      <MixSweet mix={m} size={40} off={!has} />
                      <b>{has ? t.mixes[m] : "?"}</b>
                      <small>{has ? `${t.flavours[fa]} + ${t.flavours[fb]}` : ""}</small>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* start card (also Menu during play) */}
        {showCard && (
          <div className={`${s.wrap} ${s.startWrap}`}>
            <div className={`${s.box} ${s.start}`} role="dialog" data-own-scroll="" aria-label={gameName("candycounter", locale)}>
              {menuOver && (
                <button type="button" className={s.close} aria-label={t.back} title={t.back} onClick={() => setMenuOver(false)}>
                  ×
                </button>
              )}
              <div className={s.k}>Idle · Candy</div>
              <h1 className={s.logo}>{gameName("candycounter", locale)}</h1>
              <p className={s.p}>{t.tagline}</p>
              {(hasSave || phase === "play") && (
                <div className={s.saveLine}>
                  <span className={s.saveDot} style={{ "--c": STAGE_COL[sg] } as CSSProperties} />
                  <span>
                    <b>
                      {stName(sg)} · {town}
                    </b>
                    <small>
                      {fmt(g.made)} {t.made}
                      {g.stars > 0 && <> · {fill(t.stars, { n: g.stars })}</>}
                    </small>
                  </span>
                </div>
              )}
              <button type="button" data-gl-play="" className={`${s.b1} ${s.play} gl-fill`} style={{ "--p": ready ? 0 : (progress ?? 0.06) } as CSSProperties} onClick={play}>
                {ready ? (hasSave || phase === "play" ? t.carryOn : t.play) : t.loading}
              </button>
              <div className={s.row}>
                {raceOk && (
                  <button type="button" className={s.b2} onClick={startRace}>
                    {t.race.title}
                  </button>
                )}
                <button type="button" className={s.b2} onClick={() => setRules(true)}>
                  {t.howTo}
                </button>
              </div>
              {raceOk && <p className={s.small}>{t.race.sub}</p>}
              {(hasSave || phase === "play") && (
                <button type="button" className={s.link} onClick={() => setSure(true)}>
                  {t.startOver}
                </button>
              )}
              {sure && (
                <div className={s.sure}>
                  <p>{t.sure}</p>
                  <div>
                    <button type="button" className={s.danger} onClick={startOver}>
                      {t.startOver}
                    </button>
                    <button type="button" className={s.link} onClick={() => setSure(false)}>
                      {t.back}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {rules && (
          <div className={s.wrap} onClick={() => setRules(false)}>
            <div className={s.box} role="dialog" data-own-scroll="" aria-label={t.howTo} onClick={(e) => e.stopPropagation()}>
              <h2 className={s.h2}>{t.howTo}</h2>
              <ol className={s.rules}>
                {t.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
              <button type="button" className={s.b1} onClick={() => setRules(false)}>
                {t.gotIt}
              </button>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}

