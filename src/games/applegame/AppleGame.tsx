"use client";

/**
 * Apple Game (사과게임, Shoaib approved the "Orchard Crate" mockup, 21 Nov 2026): a wooden crate of numbered apples; drag a
 * box over apples that add up to exactly 10 and they drop out. Classic = 2 minutes, Relax = no clock (ends when no ten is
 * left), Daily = the same crate for everyone with golden apples worth double (one try), Challenge = the same crate online
 * for 2 minutes. Own frame (Cozy kit): own bar, start card and end card. Phones held upright see the crate turned a quarter.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { COLS, ROWS, ROUND_MS, TARGET, deal, encodeBox, findTen, norm, pick, replay, starsFor, sumOf, type Box, type State } from "./engine";
import { appleStrings } from "./strings";
import s from "./applegame.module.css";

type Mode = "classic" | "relax" | "daily" | "race";
type Pickable = "classic" | "relax";
/** The race as the table hands it out: one crate for everyone. */
type RacePub = { seed: number };
const PICK = "gl-applegame-pick";
const FONTS = "/fonts/applegame.css";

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
const bestKey = (m: Mode) => `gl-applegame-best-${m === "daily" ? `daily-${todayKey()}` : m}`;
const dailyKey = () => `gl-applegame-daily-${todayKey()}`;

type Drop = { key: number; cells: { i: number; v: number; gold: boolean }[] };

export function AppleGame({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = appleStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("classic");
  const race = mode === "race";
  const [st, setSt] = useState<State | null>(null);
  /** Bumped on every pick so the crate re-renders (the state is changed in place, as the table does). */
  const [, setRev] = useState(0);
  const [over, setOver] = useState(false);
  const [best, setBest] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pickMode, setPickMode] = useState<Pickable>("classic");
  const [left, setLeft] = useState(ROUND_MS);
  const [sel, setSel] = useState<{ x0: number; y0: number; x1: number; y1: number } | null>(null);
  const [hint, setHint] = useState<Box | null>(null);
  const [drops, setDrops] = useState<Drop[]>([]);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
  const size = useBoxSize(wrap, phase === "play" && !!st);
  const stage = useRef<HTMLDivElement>(null);
  const crate = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const recorded = useRef(false);
  /** When the round's clock started (performance.now), and whether the half-minute warning was said. */
  const startAt = useRef(0);
  const hurried = useRef(false);
  const raceRound = useRef(0);
  const raceBoxes = useRef("");
  const dropKey = useRef(0);
  const drag = useRef<{ id: number } | null>(null);
  const timed = mode !== "relax";

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setHint(null);
      setSel(null);
      setDrops([]);
      hurried.current = false;
      setLeft(ROUND_MS);
      if (m === "race") {
        // an empty crate until the table hands out the seed; races are never saved
        setSt({ v: new Array(COLS * ROWS).fill(0), gold: new Array(COLS * ROWS).fill(false), score: 0, picked: 0, boxes: 0 });
        setOver(true);
        recorded.current = true;
        raceRound.current = 0;
        raceBoxes.current = "";
        say("idle", t.race.intro);
        return;
      }
      const seed = m === "daily" ? hashSeed(`applegame-${todayKey()}`) : Math.floor(Math.random() * 2 ** 31);
      setSt(deal(seed, m === "daily"));
      setOver(false);
      recorded.current = false;
      startAt.current = performance.now();
      setBest(store<number>(bestKey(m)) ?? 0);
      if (m === "daily") {
        // one try a day: starting it counts (like Fruit Merge's Daily)
        store(dailyKey(), 1);
        setDailyDone(true);
      }
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t, say],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  const endSkin = useMemo(
    () => cozyEnd({ kicker: mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "race" ? o.race : mode === "relax" ? t.relax : t.classic }),
    [mode, c, o.race, t],
  );

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && st && !over)) {
      // today's crate was already played: a Classic round instead, and Hops says why
      begin("classic");
      say("think", z.dailyDone);
      return;
    }
    if (m !== mode || !st || over || m === "race") begin(m);
  };
  const toMenu = () => {
    if (mode === "race") table.leave();
    setHint(null);
    setSel(null);
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- Challenge: the same crate for both, the table replays every box ------------------------
  const table = useTable({
    game: "applegame",
    locale,
    onNoOpponent: () => {
      beginRef.current("classic");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "applegame",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceLive = race && round.live && !counting && (clock.left ?? 1) > 0;
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    const boxes = (view.race?.mine as { boxes?: string } | undefined)?.boxes ?? "";
    raceBoxes.current = boxes;
    setSt(replay(racePub.seed, boxes) ?? deal(racePub.seed));
    setOver(view.status !== "playing");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  useEffect(() => {
    if (race && view?.status === "over") setOver(true);
  }, [race, view?.status]);
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  useEffect(() => {
    addFontCss(FONTS);
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey()));
    const saved = store<Pickable>(PICK);
    if (saved === "classic" || saved === "relax") setPickMode(saved);
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      if (store(dailyKey())) begin("classic");
      else begin("daily");
    } else begin("classic");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The end of a solo round: record it once and show the card. */
  const finish = useCallback(
    (why: "time" | "none") => {
      if (!st || recorded.current) return;
      recorded.current = true;
      setOver(true);
      setSel(null);
      setHint(null);
      const p = profile ?? loadProfile();
      const board = mode === "daily" ? "daily" : mode === "relax" ? "easy" : "solo";
      const r = recordGame(p, { won: true, score: st.score, difficulty: `applegame-${board}`, daily: mode === "daily" ? todayKey() : null });
      setProfile({ ...p });
      const prevBest = best;
      if (st.score > prevBest) {
        setBest(st.score);
        store(bestKey(mode), st.score);
      }
      const stars = mode === "relax" ? undefined : starsFor(st.score);
      if (stars && stars >= 2) particles.current?.fireworks();
      sfx[why === "time" ? "boom" : "win"]();
      say(stars === 3 ? "win" : "happy", why === "time" ? t.timeUp : t.noTens);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: why === "time" ? t.timeUp : t.noTens,
            body: t.endBody(st.picked),
            stars,
            cells: [
              { label: t.apples, value: String(st.score) },
              { label: t.best, value: String(Math.max(prevBest, st.score)) },
              { label: t.tens, value: String(st.boxes) },
            ],
            xp: r?.xpGained ?? 0,
            hats: r?.newHats ?? [],
            leveled: r?.leveledUp ?? false,
            newBest: st.score > prevBest && prevBest > 0,
            primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "classic" : mode) },
          }),
        600,
      );
    },
    [st, profile, mode, best, say, t, c, begin],
  );
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // the clock: solo rounds count down from 2 minutes; the Challenge follows the table's clock
  useEffect(() => {
    if (phase !== "play" || !timed || over || end) return;
    const id = setInterval(() => {
      if (race) {
        const l = (clock.left ?? ROUND_MS / 1000) * 1000;
        setLeft(l);
        return;
      }
      const l = Math.max(0, ROUND_MS - (performance.now() - startAt.current));
      setLeft(l);
      if (l <= 30_000 && !hurried.current) {
        hurried.current = true;
        say("nervous", t.hop.hurry);
      }
      if (l <= 0) finishRef.current("time");
    }, 200);
    return () => clearInterval(id);
  }, [phase, timed, over, end, race, clock.left, say, t.hop.hurry]);

  // ---- drawing a box ----------------------------------------------------------------------------
  const upright = size.h > size.w * 1.12;
  const dc = upright ? ROWS : COLS;
  const dr = upright ? COLS : ROWS;
  const timeBar = timed ? 14 : 0;
  const room = { w: size.w - (upright ? 0 : timeBar + 10), h: size.h - (upright ? timeBar + 10 : 0) };
  const pad = Math.max(8, Math.min(room.w, room.h) * 0.03);
  const cell = Math.max(14, Math.floor(Math.min((room.w - pad * 2) / dc, (room.h - pad * 2) / dr)));
  const crateW = cell * dc + pad * 2;
  const crateH = cell * dr + pad * 2;
  /** Logical cell (column, row) of the crate → its place on screen, and back. */
  const toScreen = (ci: number, ri: number) => (upright ? { x: ri, y: ci } : { x: ci, y: ri });

  const local = (e: RPointerEvent) => {
    const r = crate.current!.getBoundingClientRect();
    return { x: e.clientX - r.left - pad, y: e.clientY - r.top - pad };
  };
  /** The screen rectangle → the logical box of the apples whose middles are inside it. */
  const boxOf = (q: { x0: number; y0: number; x1: number; y1: number }): Box | null => {
    const lo = (a: number) => Math.ceil(a / cell - 0.5);
    const hi = (a: number) => Math.floor(a / cell - 0.5);
    const sx0 = Math.max(0, lo(Math.min(q.x0, q.x1)));
    const sx1 = Math.min(dc - 1, hi(Math.max(q.x0, q.x1)));
    const sy0 = Math.max(0, lo(Math.min(q.y0, q.y1)));
    const sy1 = Math.min(dr - 1, hi(Math.max(q.y0, q.y1)));
    if (sx1 < sx0 || sy1 < sy0) return null;
    return upright ? { c0: sy0, c1: sy1, r0: sx0, r1: sx1 } : { c0: sx0, c1: sx1, r0: sy0, r1: sy1 };
  };
  const canPlay = phase === "play" && !!st && !over && !end && (!race || raceLive);
  const down = (e: RPointerEvent) => {
    if (!canPlay) return;
    unlock();
    const p = local(e);
    drag.current = { id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setSel({ x0: p.x, y0: p.y, x1: p.x, y1: p.y });
  };
  const moveP = (e: RPointerEvent) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    const p = local(e);
    setSel((q) => (q ? { ...q, x1: p.x, y1: p.y } : q));
  };
  const up = (e: RPointerEvent) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    drag.current = null;
    const q = sel;
    setSel(null);
    if (!q || !st || !canPlay) return;
    const b = boxOf(q);
    if (!b) return;
    const { sum, n } = sumOf(st, b);
    if (sum !== TARGET) {
      if (n > 1) sfx.tap();
      return;
    }
    const nb = norm(b);
    const gone: Drop["cells"] = [];
    for (let r = nb.r0; r <= nb.r1; r++)
      for (let cc = nb.c0; cc <= nb.c1; cc++) {
        const i = r * COLS + cc;
        if (st.v[i]) gone.push({ i, v: st.v[i], gold: st.gold[i] });
      }
    pick(st, b);
    setRev((x) => x + 1);
    setHint(null);
    const key = ++dropKey.current;
    setDrops((d) => [...d, { key, cells: gone }]);
    setTimeout(() => setDrops((d) => d.filter((x) => x.key !== key)), 720);
    sfx.pop(gone.length);
    haptic(gone.length >= 4 ? [8, 18, 8] : 8);
    if (gone.some((g) => g.gold)) say("happy", t.hop.gold);
    else if (gone.length >= 4) say("happy", t.hop.big(gone.length));
    else if (Math.random() < 0.18) say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
    if (race) {
      raceBoxes.current += encodeBox(nb);
      table.send({ t: "race", d: { boxes: raceBoxes.current } });
      return;
    }
    if (st.score > best) {
      setBest(st.score);
      store(bestKey(mode), st.score);
    }
    if (!findTen(st)) finish("none");
  };

  // Teach me: Hops outlines the tightest box that makes 10 and reads the sum out
  const useTeach = () => {
    if (!st || race || over || end) return;
    unlock();
    const b = findTen(st);
    if (!b) {
      say("think", t.noneLeft);
      return;
    }
    const nums: number[] = [];
    for (let r = b.r0; r <= b.r1; r++)
      for (let cc = b.c0; cc <= b.c1; cc++) {
        const x = st.v[r * COLS + cc];
        if (x) nums.push(x);
      }
    setHint(b);
    say("think", t.teach(nums.join(" + ")));
    sfx.flag();
  };

  // a link from Together (`?play=…`) skips the start card and opens the Challenge step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  if (!st) return <div data-gl-wait="" style={{ minHeight: 520 }} />;

  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "race" ? o.race : mode === "relax" ? t.relax : t.classic;
  const hideBoard = race && (counting || table.phase !== "live");
  const selBox = sel ? boxOf(sel) : null;
  const selSum = selBox ? sumOf(st, selBox) : null;
  const inBox = (b: Box | null, ci: number, ri: number) => !!b && ci >= Math.min(b.c0, b.c1) && ci <= Math.max(b.c0, b.c1) && ri >= Math.min(b.r0, b.r1) && ri <= Math.max(b.r0, b.r1);
  const secs = Math.ceil(left / 1000);
  const clockText = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  const chooseMode = (m: Pickable) => {
    setPickMode(m);
    store(PICK, m);
    sfx.tap();
  };
  const boxRect = (b: Box) => {
    const nb = norm(b);
    const a = toScreen(nb.c0, nb.r0);
    const z2 = toScreen(nb.c1, nb.r1);
    return { left: pad + a.x * cell - 2, top: pad + a.y * cell - 2, width: (z2.x - a.x + 1) * cell + 4, height: (z2.y - a.y + 1) * cell + 4 };
  };

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.best} ${Math.max(best, store<number>(bestKey("classic")) ?? 0)}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[3, 7, 4, 6, 5].map((n, i) => (
            <span key={i} className={s.apple} data-gold={i === 2 || undefined} style={{ "--cell": `${i === 1 ? 64 : 48}px` } as CSSProperties}>
              <b>{n}</b>
            </span>
          ))}
        </div>
      }
      diffLabel={t.modeLabel}
      diffs={[
        { id: "classic", label: t.classic, sub: t.classicSub },
        { id: "relax", label: t.relax, sub: t.relaxSub },
      ]}
      diff={pickMode}
      onDiff={(id) => chooseMode(id as Pickable)}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: z.daily,
          sub: t.dailySub,
          badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
          onClick: () => play("daily"),
        },
        ...(raceOk
          ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: z.challengeSub, badge: z.online, onClick: () => play("race") }]
          : []),
      ]}
      onPlay={() => play(pickMode)}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="applegame"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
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
      help={race ? t.race.help : t.help}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="applegame" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="applegame" />
          )
        ) : undefined
      }
      lesson={race ? null : hint ? quip : null}
      teach={!race && phase === "play" ? { onClick: useTeach, disabled: over || !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.apples} value={st.score} />
                {timed ? <CozyStat label={t.time} value={clockText} /> : <CozyStat label={t.best} value={Math.max(best, st.score)} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div ref={wrap} className={cz.body} style={hideBoard ? { filter: "blur(8px)" } : undefined} aria-hidden={hideBoard || undefined}>
              {size.w > 0 && (
                <div className={s.field} data-upright={upright || undefined}>
                  {timed && (
                    <div className={s.timer} style={upright ? { width: crateW } : { height: crateH }} aria-hidden="true">
                      <i style={upright ? { width: `${(left / ROUND_MS) * 100}%` } : { height: `${(left / ROUND_MS) * 100}%` }} data-low={left <= 30_000 || undefined} />
                    </div>
                  )}
                  <div
                    ref={crate}
                    className={s.crate}
                    style={{ width: crateW, height: crateH, "--cell": `${cell}px`, "--pad": `${pad}px` } as CSSProperties}
                    onPointerDown={down}
                    onPointerMove={moveP}
                    onPointerUp={up}
                    onPointerCancel={() => {
                      drag.current = null;
                      setSel(null);
                    }}
                    role="grid"
                    aria-label={t.title}
                  >
                    {st.v.map((v, i) => {
                      if (!v) return null;
                      const ci = i % COLS;
                      const ri = Math.floor(i / COLS);
                      const p = toScreen(ci, ri);
                      return (
                        <span
                          key={i}
                          className={s.apple}
                          data-gold={st.gold[i] || undefined}
                          data-on={inBox(selBox, ci, ri) || undefined}
                          data-hint={inBox(hint, ci, ri) || undefined}
                          style={{ transform: `translate(${pad + p.x * cell}px, ${pad + p.y * cell}px)` }}
                          role="gridcell"
                          aria-label={String(v)}
                        >
                          <b>{v}</b>
                        </span>
                      );
                    })}
                    {drops.map((d) =>
                      d.cells.map((g) => {
                        const p = toScreen(g.i % COLS, Math.floor(g.i / COLS));
                        return (
                          <span
                            key={`${d.key}-${g.i}`}
                            className={`${s.apple} ${s.drop}`}
                            data-gold={g.gold || undefined}
                            style={{ "--x": `${pad + p.x * cell}px`, "--y": `${pad + p.y * cell}px`, "--spin": `${((g.i * 37) % 60) - 30}deg` } as CSSProperties}
                            aria-hidden="true"
                          >
                            <b>{g.v}</b>
                          </span>
                        );
                      }),
                    )}
                    {hint && <span className={s.hintBox} style={boxRect(hint)} aria-hidden="true" />}
                    {sel && (
                      <span
                        className={s.sel}
                        data-ten={selSum?.sum === TARGET || undefined}
                        style={{
                          left: pad + Math.min(sel.x0, sel.x1),
                          top: pad + Math.min(sel.y0, sel.y1),
                          width: Math.abs(sel.x1 - sel.x0),
                          height: Math.abs(sel.y1 - sel.y0),
                        }}
                        aria-hidden="true"
                      />
                    )}
                    {sel && selSum && selSum.n > 0 && (
                      <span className={s.sum} data-ten={selSum.sum === TARGET || undefined} style={{ left: pad + sel.x1, top: pad + sel.y1 }} aria-live="polite">
                        {selSum.sum > TARGET ? `${selSum.sum} · ${t.over}` : selSum.sum}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className={cz.dock}>
              {race ? (
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} />
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              ) : (
                <div className={cz.btnRow}>
                  <button data-newgame type="button" className={cz.btn} onClick={() => begin(mode === "daily" ? "classic" : mode)}>
                    {c.newGame}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
