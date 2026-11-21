"use client";

/**
 * Spot the Difference (Shoaib approved the looks canvas, 21 Nov 2026): two pictures, tap what changed. Levels never repeat
 * (engine.ts), every level plays in the look you wear (Funny Pages, Watercolour Atelier at level 10, Clay Diorama at 20; the
 * differences sit in the same places in all three). A wrong tap adds 5 s. Modes: Levels (Easy 5 / Normal 7 / Hard 9
 * differences), Daily (one Normal picture for everyone, one try), Online (2–4 people on one picture, the table judges every
 * tap: tables/src/plugins/spotdiff.ts). Own frame (Cozy kit): own bar, start card and end card.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { SPOT_LOOKS, owns } from "@/lib/rewards";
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
import { areaOf, dailyLevel, DIFF_COUNT, hit, levelFor, MISS_MS, onlineLevel, starsFor, type Difficulty, type Level } from "./engine";
import { H, W, type Look } from "./art/types";
import { foundSound, isLook, LOOKS, missSound, musicFor, winSound } from "./looks";
import { Overlay, PictureArt, type Cross } from "./Picture";
import { spotStrings } from "./strings";
import s from "./spotdiff.module.css";

type Mode = "levels" | "daily" | "online";
const DIFFS: Difficulty[] = ["easy", "medium", "hard"];
const PICK = "gl-spotdiff-pick";
/** Other players' circles online, by seat (yours are in the look's own pen). */
const SEAT_TONES = ["#2f7fd8", "#8a5cc2", "#e0812f", "#1f9d8f"];

/** What the table sends (tables/src/plugins/spotdiff.ts `view`). */
type OV = {
  seed: number;
  scene?: string;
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
const levelKey = (d: Difficulty) => `gl-spotdiff-level-${d}`;
const bestKey = (k: string) => `gl-spotdiff-best-${k}`;
const dailyKey = () => `gl-spotdiff-daily-${todayKey()}`;
const fmt = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;

/** `hard`: the Hard page (間違い探し 難しい, jogo dos 7 erros difícil) opens on Hard whatever was picked before. */
export function SpotDiff({ locale, hard = false }: { locale: Locale; hard?: boolean }) {
  const c = chrome(locale);
  const t = spotStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const rs = rewardsStrings[locale];
  const embedded = !!useEmbed();
  const [profile, setProfile] = useState<Profile | null>(null);
  const worn = profile ? equippedOf(profile).spot : "ink";
  const look: Look = isLook(worn) ? worn : "ink";
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [mode, setMode] = useState<Mode>("levels");
  const online = mode === "online";
  const [pick, setPick] = useState<Difficulty>(hard ? "hard" : "medium");
  const [diff, setDiff] = useState<Difficulty>("medium");
  const [levelNo, setLevelNo] = useState(1);
  const [found, setFound] = useState<boolean[]>([]);
  const [misses, setMisses] = useState(0);
  const [penalty, setPenalty] = useState(0);
  const [, setTick] = useState(0);
  const [crosses, setCrosses] = useState<(Cross & { pic: number })[]>([]);
  const [hint, setHint] = useState<{ x: number; y: number; r: number; until: number } | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [onlineEnd, setOnlineEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [dailyDone, setDailyDone] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const ctl = useCozy();
  const wrap = useRef<HTMLDivElement>(null);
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

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /* ---- online: one picture for everyone, the table judges every tap ---- */
  const table = useTable({
    game: "spotdiff",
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
    game: "spotdiff",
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

  /** Who found each difference (online: seat; solo: 0 = you). */
  const owner: number[] = online ? (ov?.found ?? []) : found.map((f) => (f ? 0 : -1));

  const begin = useCallback(
    (m: Mode, d: Difficulty = "medium", n = 1) => {
      setMode(m);
      setDiff(m === "daily" ? "medium" : d);
      setLevelNo(n);
      const count = m === "daily" ? DIFF_COUNT.medium : DIFF_COUNT[d];
      setFound(new Array(count).fill(false));
      setMisses(0);
      setPenalty(0);
      setCrosses([]);
      setHint(null);
      setEnd(null);
      setOnlineEnd(null);
      taught.current = false;
      recorded.current = false;
      startAt.current = performance.now();
      doneAt.current = 0;
      if (m === "daily") {
        // one try a day: starting it counts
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
      // today's picture in progress carries on
      startAt.current += performance.now() - menuAt.current;
      return;
    }
    if (m === "daily" && store(dailyKey())) {
      // today's picture was already played: a level instead, and Hops says why
      begin("levels", pick, nextLevelOf(pick));
      say("think", z.dailyDone);
      return;
    }
    if (m === "daily") begin("daily");
    else if (mode === "levels" && diff === pick && found.length > 0 && !recorded.current) {
      // the level in progress carries on; the time spent on the start card doesn't count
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
    if (!hard && saved && DIFFS.includes(saved)) setPick(saved);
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
  // a link from Together (`?play=…`) skips the start card and opens the online step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // each look has its own type and music
  useEffect(() => {
    addFontCss(look === "ink" ? "/fonts/applegame.css" : look === "wash" ? "/fonts/letterpress.css" : "/fonts/huddleup.css");
    setMusicTrack(musicFor(look));
    return () => setMusicTrack(null);
  }, [look]);

  // the clock on the bar (and the online count-in / time left)
  useEffect(() => {
    if (phase !== "play" || end || onlineEnd) return;
    const id = setInterval(() => setTick((x) => x + 1), 250);
    return () => clearInterval(id);
  }, [phase, end, onlineEnd]);

  // Hops' hint fades after a few seconds
  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(null), Math.max(0, hint.until - Date.now()));
    return () => clearTimeout(id);
  }, [hint]);

  const addCross = (x: number, y: number, pic: number) => {
    const key = ++crossKey.current;
    setCrosses((l) => [...l, { x, y, key, pic }]);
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
        difficulty: `spotdiff-${board}`,
        daily: mode === "daily" ? todayKey() : null,
        secs,
        // the boards rank the fastest time; Hops pointed the way, so that run stays off them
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, mode, diff, levelNo, profile, look, pick, say, t, begin],
  );

  /** A tap on a picture, in picture coordinates. */
  const tap = (e: RPointerEvent<HTMLDivElement>, pic: number) => {
    if (!level || end || onlineEnd) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const y = ((e.clientY - r.top) / r.height) * H;
    unlock();
    if (online) {
      if (!ov || ov.done || table.phase !== "live") return;
      const now = Date.now();
      if (now < table.local(ov.startAt)) return;
      if (now < table.local(ov.frozen[me] ?? 0)) {
        say("nervous", t.race.wait);
        return;
      }
      table.send({ t: "live", d: { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 } });
      return;
    }
    if (recorded.current) return;
    const i = hit(level, found, x, y);
    if (i < 0) {
      addCross(x, y, pic);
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

  // online: what just happened at the table (a find, a miss), once per change
  useEffect(() => {
    const l = ov?.last;
    if (!online || !l || l.n === lastSeen.current) return;
    lastSeen.current = l.n;
    if (l.seat === me) {
      if (l.i < 0) {
        addCross(l.x, l.y, 0);
        addCross(l.x, l.y, 1);
        missSound(look);
        say("nervous", t.race.wait);
      } else {
        foundSound(look, ov.found.filter((f) => f === me).length);
        haptic(10);
        say("happy", t.race.mine);
      }
    } else if (l.i >= 0) {
      sfx.pop(2);
      say("think", t.race.got(round.nameOf(l.seat) || o.hop));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.last?.n]);

  // Teach me: Hops circles roughly where one difference is (not exactly)
  const teach = () => {
    if (!level || online || recorded.current) return;
    const open = level.diffs.map((d, i) => (found[i] ? -1 : i)).filter((i) => i >= 0);
    if (!open.length) return;
    unlock();
    const d = level.diffs[open[Math.floor(Math.random() * open.length)]];
    const [x0, y0, x1, y1] = d.box;
    const r = Math.max(x1 - x0, y1 - y0) / 2 + 34;
    const jx = (Math.random() - 0.5) * 26;
    const jy = (Math.random() - 0.5) * 20;
    setHint({ x: (x0 + x1) / 2 + jx, y: (y0 + y1) / 2 + jy, r, until: Date.now() + 4500 });
    taught.current = true;
    setProfile(noteTeach(profile));
    say("think", t.teach(t.areas[areaOf(d.box)]));
    sfx.flag();
  };

  /* ---- sizes: the two pictures side by side or one above the other, whichever is bigger ---- */
  const gap = 10;
  const sideW = Math.min((size.w - gap) / 2, (size.h * W) / H);
  const stackW = Math.min(size.w, ((size.h - gap) / 2) * (W / H));
  const side = sideW >= stackW;
  const pw = Math.max(0, Math.floor(side ? sideW : stackW));

  const chooseDiff = (d: Difficulty) => {
    setPick(d);
    store(PICK, d);
    sfx.tap();
  };
  const level1 = DIFFS.reduce((m, d) => ({ ...m, [d]: nextLevelOf(d) }), {} as Record<Difficulty, number>);
  const earned = profile ? { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev } : { level: 1, ach: {} };
  const raceOk = onlineMode(table, embedded, "online", o.online).length > 0;

  const now = Date.now();
  const total = level?.diffs.length ?? 0;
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
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);


  return (
    <GameShell
      locale={locale}
      scene={look === "ink" ? "spotdiff" : look === "wash" ? "spotdiffWash" : "spotdiffClay"}
      sceneGame={look === "ink" ? "spotdiff" : look === "wash" ? "spotdiffWash" : "spotdiffClay"}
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
      overlay={online && phase === "play" && !onlineEnd && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="spotdiff" look={cz.online} /> : undefined}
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
                <CozyStat label={t.time} value={fmt(secsNow)} />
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
              diffs={DIFFS.map((d) => ({ id: d, label: c[d], sub: t.count(DIFF_COUNT[d]) }))}
              diff={pick}
              onDiff={(id) => chooseDiff(id as Difficulty)}
              extra={
                <div className={s.looks}>
                  <span className={cz.label}>{t.lookLabel}</span>
                  <div className={s.lookRow} role="radiogroup" aria-label={t.lookLabel}>
                    {LOOKS.map((id) => {
                      const r = SPOT_LOOKS.find((x) => x.id === id)!;
                      const have = owns(r, earned);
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
                          onClick={() => {
                            if (!have) return;
                            setProfile(equip("spot", id));
                            sfx.tap();
                          }}
                        >
                          <RewardSwatch r={r} name="" avatar="letter" size={0.9} />
                          <b>{rs.names[id]}</b>
                          <small>{have ? (look === id ? rs.equipped : rs.use) : "level" in u ? rs.level(u.level) : ""}</small>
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
            <div ref={wrap} className={`${cz.body} ${s.body}`}>
              {level && pw > 0 && (
                <div className={s.pics} data-side={side || undefined} style={{ "--pw": `${pw}px`, filter: hideBoard ? "blur(10px)" : undefined } as CSSProperties} aria-hidden={hideBoard || undefined}>
                  {[level.a, level.b].map((layout, pic) => {
                    const id = `sd${pic}`;
                    return (
                      <div
                        key={pic}
                        className={s.pic}
                        data-frozen={frozen || undefined}
                        role="img"
                        aria-label={t.pic[pic]}
                        onPointerDown={(e) => tap(e, pic)}
                      >
                        <PictureArt layout={layout} look={look} id={id} />
                        <Overlay
                          look={look}
                          id={id}
                          rings={level.diffs
                            .map((d, i) => ({ d, i, who: owner[i] }))
                            .filter((x) => x.who !== undefined && x.who >= 0)
                            .map(({ d, i, who }) => ({ box: d.box, key: i, tone: online && who !== me ? SEAT_TONES[who % SEAT_TONES.length] : undefined }))}
                          crosses={crosses.filter((x) => x.pic === pic)}
                          hint={hint}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
              {countIn > 0 && table.phase === "live" && <div className={s.countIn}>{countIn}</div>}
            </div>
            <div className={cz.dock}>
              {online ? (
                <div className={s.onlineDock}>
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              ) : (
                <div className={s.dots} aria-label={`${t.found} ${mine}/${total}`}>
                  {level?.diffs.map((_, i) => <i key={i} data-on={found[i] || undefined} />)}
                  {misses > 0 && <span className={s.missCount}>{`${t.misses} ${misses} · +${(penalty / 1000).toFixed(0)} s`}</span>}
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** The start card's picture: two little frames with a magnifying glass over a circle. */
function Hero({ look }: { look: Look }) {
  return (
    <div className={s.hero} data-look={look} aria-hidden="true">
      <span className={s.heroPic}>
        <i />
        <i />
      </span>
      <span className={s.heroPic}>
        <i />
        <i data-diff />
        <u />
      </span>
    </div>
  );
}
