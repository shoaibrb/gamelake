"use client";

/**
 * Dirt Flip (23 Nov 2026, built from the approved mockup canvas "Motorbike stunt game: looks and screens"): a side-on stunt
 * bike in 3D. Two worlds of ten levels (Pine Ridge, Golden Hour), stars by time, a one-go Daily trail and a Challenge race.
 * Own frame (Cozy kit); phones play sideways only. The 3D view (game.ts, three.js) comes in with import() on mount, behind
 * the start card; Play fills as it arrives and a press before it's ready is kept.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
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
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useOnlineClose, useRaceClock } from "../shared/Online";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { peekPlayLink } from "../shared/playLink";
import { Key, starsOf, timeOf, HZ, type Inputs, type State } from "./engine";
import { LEVEL_COUNT, PER_WORLD, SPEC_LIST, WORLDS, dailyIndex, levelAt } from "./levels";
import { dfStrings } from "./strings";
import type { DFGame, Snap } from "./game";
import s from "./dirtflip.module.css";

const FONTS = "/fonts/dirtflip.css";
const STARS_KEY = "gl-dirtflip-stars";
const BEST_KEY = "gl-dirtflip-best";
const PICK = "gl-dirtflip-pick";
const QUALITY = "gl-dirtflip-q";
const dailyKey = () => `gl-dirtflip-daily-${todayKey()}`;
/** The files the view waits for (also in game.ts as ART; not imported from there: that would pull three.js in). */
const ART = ["/dirtflip/rider.glb", "/dirtflip/kit.glb", "/dirtflip/mud.webp", "/dirtflip/grass.webp", "/dirtflip/ply.webp"];
const WORLD_PIC = ["/dirtflip/world-pine.webp", "/dirtflip/world-golden.webp"];
type Mode = "level" | "daily" | "race";
type Pop = { key: number; text: string; sub?: string; kind: "flip" | "crash" | "flag" };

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
const clock = (secs: number) => {
  const m = Math.floor(secs / 60);
  const r = secs - m * 60;
  return `${m}:${r.toFixed(1).padStart(4, "0")}`;
};
const STAR = <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor" stroke="none" />;
const FLAG = <path d="M6 21V4M6 4h11l-2 4 2 4H6" />;
const RESTART = (
  <>
    <path d="M4 12a8 8 0 1 0 2.4-5.7" />
    <path d="M4 4v5h5" />
  </>
);
const SWORDS = <path d="M4 4l9 9M4 4h4M4 4v4M20 4l-9 9M20 4h-4M20 4v4M7 15l-3 3 2 2 3-3M17 15l3 3-2 2-3-3" />;

export function DirtFlip({ locale }: { locale: Locale }) {
  const t = dfStrings[locale];
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [mode, setMode] = useState<Mode>("level");
  const [level, setLevel] = useState(0);
  const [tab, setTab] = useState(0);
  const [stars, setStars] = useState<Record<string, number>>({});
  const [bests, setBests] = useState<Record<string, number>>({});
  const [dailyDone, setDailyDone] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [queued, setQueued] = useState<null | (() => void)>(null);
  const [snap, setSnap] = useState<Snap | null>(null);
  const [pops, setPops] = useState<Pop[]>([]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [coarse, setCoarse] = useState(false);
  const [land, setLand] = useState(true);
  const [taughtOn, setTaughtOn] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const ctl = useCozy();
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const game = useRef<DFGame | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const keys = useRef(0);
  const pad = useRef(new Map<number, number>());
  const taught = useRef(false);
  const popKey = useRef(0);
  const modeRef = useRef<Mode>("level");
  modeRef.current = mode;
  const allowKeys = useRef(true);
  const uprightRef = useRef(false);
  uprightRef.current = coarse && !land;

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const pop = useCallback((p: Omit<Pop, "key">) => {
    const key = ++popKey.current;
    setPops((ps) => [...ps.slice(-3), { ...p, key }]);
    setTimeout(() => setPops((ps) => ps.filter((q) => q.key !== key)), 1300);
  }, []);

  // ---- the device: phones play sideways ----------------------------------------------------------------------
  useEffect(() => {
    const mq = matchMedia("(pointer: coarse)");
    const mo = matchMedia("(orientation: landscape)");
    const on = () => {
      setCoarse(mq.matches);
      setLand(mo.matches);
    };
    on();
    mq.addEventListener("change", on);
    mo.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      mo.removeEventListener("change", on);
    };
  }, []);

  // ---- loading the 3D view (behind the start card) -----------------------------------------------------------
  const progress = useLoadProgress({ game: "dirtflip", files: ART, on: !ready });
  const onEventRef = useRef<(ev: number, st: State) => void>(() => {});
  const finishRef = useRef<(st: State) => void>(() => {});
  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    const st0 = store<Record<string, number>>(STARS_KEY) ?? {};
    setStars(st0);
    setBests(store<Record<string, number>>(BEST_KEY) ?? {});
    setDailyDone(store<number>(dailyKey()));
    const pk = store<number>(PICK);
    const open = (i: number) => i === 0 || st0[SPEC_LIST[i - 1].id] !== undefined;
    const first = SPEC_LIST.findIndex((sp) => st0[sp.id] === undefined);
    const lv = typeof pk === "number" && pk >= 0 && pk < LEVEL_COUNT && open(pk) ? pk : first < 0 ? LEVEL_COUNT - 1 : first;
    setLevel(lv);
    setTab(Math.floor(lv / PER_WORLD));
    let gone = false;
    const el = host.current;
    if (!el) return;
    const touch = matchMedia("(pointer: coarse)").matches;
    const tier = tierFor(QUALITY, touch);
    import("./game")
      .then(({ mountDF }) =>
        mountDF(
          el,
          {
            tier,
            touch,
            keys: () => (allowKeys.current && !uprightRef.current ? keys.current : 0),
            onSnap: (sn) => setSnap(sn),
            onEvent: (ev, st) => onEventRef.current(ev, st),
            onEnd: (st) => finishRef.current(st),
            onSlow: (lower) => saveTier(QUALITY, lower),
          },
          "FINISH",
        ),
      )
      .then((g) => {
        if (gone) return g.dispose();
        game.current = g;
        g.show(lv);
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

  // the start card sits on the level it would open
  useEffect(() => {
    if (ready && phase === "menu") game.current?.show(level);
  }, [ready, phase, level]);

  // a press before the view is ready plays as soon as it is
  useEffect(() => {
    if (ready && queued) {
      const f = queued;
      setQueued(null);
      f();
    }
  }, [ready, queued]);

  // ---- starting a run ---------------------------------------------------------------------------------------
  const begin = useCallback(
    (i: number, m: Mode) => {
      const g = game.current;
      if (!g) return;
      setEnd(null);
      setRaceEnd(null);
      setPops([]);
      setSnap(null);
      taught.current = false;
      setTaughtOn(false);
      allowKeys.current = m !== "race";
      g.start(i, null);
      say("idle", m === "daily" ? t.hop.daily : i === 0 ? t.hop.start : t.hop.lean);
    },
    [say, t],
  );
  const enterPlay = (fn: () => void) => {
    unlock();
    if (coarse) {
      lockLandscape();
      if (!ctl.full) ctl.toggleFull();
    }
    setPhase("play");
    if (!game.current) setQueued(() => fn);
    else fn();
  };
  const playLevel = (i: number) => {
    store(PICK, i);
    setLevel(i);
    setMode("level");
    if (modeRef.current === "race") table.leave();
    enterPlay(() => begin(i, "level"));
  };
  const playDaily = () => {
    const i = dailyIndex(todayKey());
    setMode("daily");
    store(dailyKey(), dailyDone ?? -1);
    enterPlay(() => begin(i, "daily"));
  };
  const toMenu = () => {
    if (modeRef.current === "race") table.leave();
    game.current?.setPaused(true);
    setMode("level");
    setPhase("menu");
  };
  useOnlineClose(toMenu);
  const peek = useMenuPeek(phase === "play", toMenu);
  // the Menu card, and a phone held upright, hold the ride still (a race can't wait)
  const upright = coarse && !land;
  useEffect(() => {
    if (phase === "play" && mode !== "race") game.current?.setPaused(peek.on || upright);
  }, [peek.on, phase, mode, upright]);

  // ---- Challenge: the same level for both, the table replays each run --------------------------------------------
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "dirtflip",
    locale,
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const race = mode === "race";
  const round = useOnlineRound({
    table,
    locale,
    game: "dirtflip",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const rclock = useRaceClock(table, race);
  const counting = rclock.counting;
  const racePub = rclock.race?.pub as { level: number } | undefined;
  const raceLive = race && round.live && !counting;
  const raceRound = useRef(0);
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current || !game.current) return;
    raceRound.current = view.round;
    setLevel(racePub.level);
    begin(racePub.level, "race");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub, ready]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing" && racePub) {
      // the run starts now, on everyone's screen
      game.current?.start(racePub.level, null);
      allowKeys.current = true;
      say("happy", o.go);
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, racePub, say, o.go]);
  const tableRef = useRef(table);
  tableRef.current = table;
  useEffect(() => {
    if (!raceLive) return;
    let sent = -1;
    const id = setInterval(() => {
      const g = game.current;
      const st = g?.state();
      if (!g || !st || st.t === sent) return;
      sent = st.t;
      tableRef.current.send({ t: "race", d: { i: g.inputs(), t: st.t } });
    }, 250);
    return () => clearInterval(id);
  }, [raceLive]);
  const playRace = () => {
    setMode("race");
    raceRound.current = 0;
    enterPlay(() => {
      allowKeys.current = false;
    });
  };
  // a friend's invite link (?table=CODE), a Together link (?play=…) or the Daily hub's #daily open straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("race");
      setPhase("play");
      allowKeys.current = false;
      void table.join(code.toUpperCase());
    } else if (table.available && !embedded && peekPlayLink()) {
      setMode("race");
      setPhase("play");
      allowKeys.current = false;
    } else if (takeDailyLink() && !store(dailyKey())) playDaily();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // ---- events from the ride -------------------------------------------------------------------------------
  onEventRef.current = (ev, st) => {
    if (ev & 1) {
      pop({ kind: "flip", text: t.flip(st.lastFlips), sub: t.bonus(1.5 * st.lastFlips) });
      if (st.flips === st.lastFlips) say("happy", t.hop.flip);
      haptic(12);
    }
    if (ev & 2) {
      pop({ kind: "crash", text: t.crash });
      say("nervous", t.hop.crash);
      haptic([20, 40, 20]);
    }
    if (ev & 4) pop({ kind: "flag", text: t.checkpoint });
  };

  // ---- the end of a run -------------------------------------------------------------------------------------
  finishRef.current = (st: State) => {
    if (modeRef.current === "race") {
      // the table decides the race; send the finished run at once
      tableRef.current.send({ t: "race", d: { i: game.current?.inputs() ?? [], t: st.t } });
      return;
    }
    const secs = Math.round(timeOf(st) * 100) / 100;
    const lv = st.lv;
    const n = starsOf(lv, secs);
    const daily = modeRef.current === "daily";
    const practice = taught.current;
    let isBest = false;
    let st2 = stars;
    if (!practice && !daily) {
      st2 = { ...(store<Record<string, number>>(STARS_KEY) ?? {}) };
      if ((st2[lv.id] ?? 0) < n) st2[lv.id] = n;
      store(STARS_KEY, st2);
      setStars(st2);
      const b = { ...(store<Record<string, number>>(BEST_KEY) ?? {}) };
      if (b[lv.id] === undefined || secs < b[lv.id]) {
        isBest = b[lv.id] !== undefined;
        b[lv.id] = secs;
        store(BEST_KEY, b);
        setBests(b);
      }
    }
    if (daily) {
      store(dailyKey(), secs);
      setDailyDone(secs);
    }
    const pr = profile ?? loadProfile();
    const total = Object.values(st2).reduce((a, x) => a + x, 0);
    const r = recordGame(pr, {
      won: true,
      score: daily ? secs : n * 1000 - Math.round(secs),
      difficulty: daily ? "dirtflip-daily" : "dirtflip-stars",
      daily: daily ? todayKey() : null,
      ...(practice ? { practice: true } : { board: daily ? secs : total }),
    });
    setProfile({ ...pr });
    particles.current?.fireworks();
    haptic([10, 30, 10]);
    say("win", t.hop.won);
    const idx = SPEC_LIST.findIndex((sp) => sp.id === lv.id);
    const next = !daily && idx + 1 < LEVEL_COUNT ? idx + 1 : null;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: st.crashes === 0 ? t.clean : t.won,
          body: `${t.wonBody(clock(secs))} ${daily ? "" : t.starRule(lv.par[0], lv.par[1])}${practice ? ` ${t.practice}` : ""}`.trim(),
          stars: n,
          cells: [
            { label: t.time, value: clock(secs) },
            { label: t.flips, value: String(st.flips) },
            { label: t.crashes, value: String(st.crashes) },
            { label: t.airtime, value: `${(st.airTotal / HZ).toFixed(1)} s` },
          ],
          xp: r?.xpGained ?? 0,
          hats: r?.newHats ?? [],
          leveled: r?.leveledUp ?? false,
          newBest: isBest,
          primary: next !== null ? { label: t.next, onClick: () => playLevel(next) } : { label: t.again, onClick: () => playLevel(idx) },
          secondary: daily ? { label: t.map, onClick: () => { setEnd(null); toMenu(); } } : { label: t.again, onClick: () => playLevel(idx) },
        }),
      900,
    );
  };

  // ---- keys and pads ----------------------------------------------------------------------------------------
  useEffect(() => {
    if (phase !== "play") return;
    const map: Record<string, number> = { ArrowUp: Key.Gas, KeyW: Key.Gas, Space: Key.Gas, ArrowDown: Key.Brake, KeyS: Key.Brake, ArrowLeft: Key.Back, KeyA: Key.Back, ArrowRight: Key.Fwd, KeyD: Key.Fwd };
    const down = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /input|textarea/i.test(e.target.tagName)) return;
      const b = map[e.code];
      if (b) {
        e.preventDefault();
        keys.current |= b;
        unlock();
      } else if (e.code === "KeyR" && mode !== "race") game.current?.toFlag();
    };
    const up = (e: KeyboardEvent) => {
      const b = map[e.code];
      if (b) keys.current &= ~b;
    };
    const blur = () => (keys.current = 0);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      keys.current = 0;
    };
  }, [phase, mode]);
  const padKeys = () => {
    let k = 0;
    for (const v of pad.current.values()) k |= v;
    keys.current = k;
  };
  const padDown = (bit: number) => (e: RPointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    unlock();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pad.current.set(e.pointerId, bit);
    padKeys();
  };
  // iPhones: holding a pad (or a finger on the trail) started a text selection with the Copy / Translate bubble and the
  // magnifier. A non-passive touchstart that cancels the touch there stops it; pointer events still arrive. Only pads and
  // the trail itself: cancelling touches on ordinary buttons would swallow their clicks.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const stop = (e: TouchEvent) => {
      const t = e.target as Element | null;
      if (t && (t.closest("[data-pad]") || t.tagName === "CANVAS")) e.preventDefault();
    };
    el.addEventListener("touchstart", stop, { passive: false });
    return () => el.removeEventListener("touchstart", stop);
  }, []);
  const padUp = (e: RPointerEvent<HTMLButtonElement>) => {
    pad.current.delete(e.pointerId);
    padKeys();
  };
  const padBtn = (bit: number, label: string, glyph: ReactNode, cls: string) => (
    <button
      type="button"
      className={`${s.pad} ${cls}`}
      data-pad=""
      aria-label={label}
      onPointerDown={padDown(bit)}
      onPointerUp={padUp}
      onPointerCancel={padUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      {glyph}
    </button>
  );

  // Teach me: Hops' ghost rides the level beside you (the run becomes practice)
  const useTeach = () => {
    if (mode === "race") return;
    unlock();
    taught.current = true;
    setTaughtOn(true);
    const st = game.current?.state();
    const idx = st ? SPEC_LIST.findIndex((sp) => sp.id === st.lv.id) : level;
    import("./ghosts.json").then((m) => {
      const g = (m.default as Inputs[])[idx];
      if (g) game.current?.setGhost(g);
    });
    say("think", t.hop.teach);
  };

  // ---- the start card ---------------------------------------------------------------------------------------
  const open = (i: number) => i === 0 || stars[SPEC_LIST[i - 1].id] !== undefined;
  const total = Object.values(stars).reduce((a, x) => a + x, 0);
  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${total} / ${LEVEL_COUNT * 3} ★`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero}>
          <span className={s.heroPic} style={{ backgroundImage: `url(${WORLD_PIC[Math.floor(level / PER_WORLD)]})` } as CSSProperties} />
          <b>
            {t.worlds[Math.floor(level / PER_WORLD)]} · {t.level(level + 1)}
          </b>
          <small>
            {bests[SPEC_LIST[level].id] !== undefined ? `${t.time} ${clock(bests[SPEC_LIST[level].id])} · ` : ""}
            {t.starRule(levelAt(level).par[0], levelAt(level).par[1])}
          </small>
        </div>
      }
      extra={
        <>
          <div className={s.worlds} role="tablist" aria-label={t.map}>
            {Array.from({ length: WORLDS }, (_, w) => (
              <button key={w} type="button" role="tab" aria-selected={tab === w} className={s.worldTab} data-on={tab === w || undefined} onClick={() => setTab(w)}>
                {t.worlds[w]}
              </button>
            ))}
          </div>
          <div className={s.levels} role="radiogroup" aria-label={t.worlds[tab]}>
            {Array.from({ length: PER_WORLD }, (_, k) => {
              const i = tab * PER_WORLD + k;
              const ok = open(i);
              const n = stars[SPEC_LIST[i].id] ?? 0;
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={level === i}
                  aria-disabled={!ok || undefined}
                  aria-label={ok ? `${t.level(i + 1)} · ${n}/3` : `${t.level(i + 1)} · ${t.locked}`}
                  title={ok ? undefined : t.locked}
                  className={s.lvl}
                  data-on={level === i || undefined}
                  data-lock={!ok || undefined}
                  onClick={() => {
                    if (!ok) return;
                    setLevel(i);
                    store(PICK, i);
                  }}
                >
                  <b>{ok ? i + 1 : <Icon d={ICONS.lock} size={16} />}</b>
                  <span className={s.lvlStars} aria-hidden="true">
                    {[1, 2, 3].map((q) => (
                      <i key={q} data-on={q <= n || undefined}>
                        ★
                      </i>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      }
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: t.daily,
          sub: dailyDone && dailyDone > 0 ? t.dailyDone(clock(dailyDone)) : t.dailySub,
          onClick: () => (dailyDone !== null ? undefined : playDaily()),
        },
        ...(onlineMode(table, embedded, "race", o.race).length
          ? [{ id: "race", icon: <Icon d={SWORDS} />, title: t.challenge, sub: t.challengeSub, badge: z.online, onClick: playRace }]
          : []),
      ]}
      playLabel={t.play(level + 1)}
      loading={ready ? null : (progress ?? 0.06)}
      cardRow
      onPlay={() => playLevel(level)}
    />
  );

  const endKicker = mode === "daily" ? t.daily : `${t.worlds[Math.floor(level / PER_WORLD)]} · ${t.level(level + 1)}`;
  const endSkin = useMemo(() => cozyEnd({ kicker: endKicker }), [endKicker]);
  const st = game.current?.state() ?? null;
  const flags = st ? st.lv.flags.map((fx) => (fx - st.lv.start) / (st.lv.finish - st.lv.start)) : [];
  const modeLabel = mode === "daily" ? t.daily : mode === "race" ? o.race : `${t.worlds[Math.floor(level / PER_WORLD)]} · ${t.level(level + 1)}`;
  const hideView = race && (counting || table.phase !== "live");
  const showPads = phase === "play" && coarse && !hideView;
  const started = !!snap && (snap.secs > 0 || snap.prog > 0.004);

  return (
    <GameShell
      locale={locale}
      scene="dirtflip"
      modes={[{ id: "ride", label: t.title }]}
      mode="ride"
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
      end={race ? raceEnd : end}
      endSkin={endSkin}
      help={t.help}
      lesson={taughtOn ? quip : null}
      teach={phase === "play" && !race ? { onClick: useTeach, disabled: !st || st.done, on: taughtOn } : null}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="dirtflip" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="dirtflip" />
          )
        ) : undefined
      }
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          track="Trail Ride"
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.time} value={clock(snap?.secs ?? 0)} />
                <CozyStat label={t.flips} value={String(snap?.flips ?? 0)} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        <div className={`${cz.body} ${s.field}`}>
          <div ref={stage} className={s.stage} style={hideView ? { filter: "blur(6px)" } : undefined}>
            <div ref={host} className={s.gl} />
            {failed && <No3d locale={locale} />}
            {phase === "play" && !failed && (
              <>
                <div className={s.track} aria-hidden="true">
                  <div className={s.trackFill} style={{ width: `${Math.round((snap?.prog ?? 0) * 100)}%` }} />
                  {flags.map((f, k) => (
                    <span key={k} className={s.trackFlag} data-on={(snap?.flag ?? -1) >= k || undefined} style={{ left: `${f * 100}%` }}>
                      <Icon d={FLAG} size={14} />
                    </span>
                  ))}
                  <span className={s.trackEnd} style={{ left: "100%" }}>
                    <Icon d={FLAG} size={16} />
                  </span>
                </div>
                {pops.map((p) => (
                  <div key={p.key} className={s.pop} data-kind={p.kind}>
                    <b>{p.text}</b>
                    {p.sub && <span>{p.sub}</span>}
                  </div>
                ))}
                {!started && !hideView && <div className={s.hint}>{t.go}</div>}
                {!coarse && (
                  <div className={s.keys} aria-hidden="true">
                    {(
                      [
                        ["↑", t.gas],
                        ["↓", t.brake],
                        ["←", t.back],
                        ["→", t.fwd],
                        ...(race ? [] : [["R", t.lastFlag]]),
                      ] as [string, string][]
                    ).map(([k, l]) => (
                      <span key={k}>
                        <kbd>{k}</kbd>
                        {l}
                      </span>
                    ))}
                  </div>
                )}
                {!race && (
                  <button type="button" className={s.flagBtn} data-stuck={snap?.stuck || undefined} onClick={() => game.current?.toFlag()} aria-label={t.lastFlag} title={t.lastFlag}>
                    <Icon d={RESTART} size={18} />
                  </button>
                )}
                {showPads && (
                  <>
                    <div className={s.padsL}>
                      {padBtn(Key.Back, t.back, <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7a8 8 0 1 1-2 6" /><path d="M4 4l4 3-3 4" /></svg>, s.lean)}
                      {padBtn(Key.Fwd, t.fwd, <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 7a8 8 0 1 0 2 6" /><path d="M20 4l-4 3 3 4" /></svg>, s.lean)}
                    </div>
                    <div className={s.padsR}>
                      {padBtn(Key.Brake, t.brake, <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>, s.brake)}
                      {padBtn(Key.Gas, t.gas, <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>, s.gas)}
                    </div>
                  </>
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
          {phase === "play" && coarse && !land && <TurnSideways locale={locale} name={t.title} waits={!race} look={{ bg: "linear-gradient(180deg, #13213d, #1f3d73)", ink: "#fff4dc", card: "#13213d", line: "#b6f23a", font: '"Russo One", system-ui, sans-serif' }} />}
        </div>
        {race && phase === "play" && (
          <div className={cz.dock}>
            <div className={s.raceBox}>
              <RaceStrip table={table} locale={locale} />
              <OnlineBar table={table} locale={locale} showTurn={false} />
            </div>
          </div>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
