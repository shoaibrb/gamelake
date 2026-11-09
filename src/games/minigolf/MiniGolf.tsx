"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { Lake, lakeDailyLive, type LakeMode } from "./lake/Lake";
import { type CourseId } from "./lake/courses";
import { loadCourse, saveCourse } from "./lake/coursePref";
import { lakeStrings } from "./lake/strings";
import { LakeParty, type PartyKind } from "./lake/LakeParty";
import {
  EmoteBubble,
  OnlineBar,
  OnlineOverlay,
  RaceCountdown,
  SEAT_COLORS,
  useRaceClock,
} from "../shared/Online";
import { fmtTime, onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { useEmbed } from "../shared/EmbedContext";
import { finishVs } from "../shared/vs";
import sh from "../shared/shell.module.css";
import ms from "../minesweeper/minesweeper.module.css";
import {
  ANG,
  COLS,
  COURSE,
  HZ,
  POW,
  ROWS,
  angOf,
  dirOf,
  holePoints,
  level,
  mixCourse,
  newCard,
  parOf,
  playShot,
  raceDecode,
  roll,
  scoreName,
  starsFor,
  total,
  type Card,
  type Level,
  type Roll,
  type Shot,
} from "./engine";
import {
  drawDynamic,
  paintCourse,
  type Dyn,
} from "./draw";
import { golfStrings, lessonText, vsParText } from "./strings";
import { teachSteps, type Lesson } from "./teach";
import s from "./minigolf.module.css";
import { useSponsorLogoImage } from "../shared/SponsorContext";
import { HopsBadge } from "@/components/HopsBadge";

type Mode = "easy" | "medium" | "hard" | "daily" | "party" | "race";
type Solo = "easy" | "medium" | "hard";
const ASPECT = ROWS / COLS;
/** A drag this long (in tiles) is a full-power putt. */
const FULL_DRAG = 3;
const BALL_COLORS = ["#ffffff", "#ffd23f", "#ff9a6b", "#8fdcff"];
const SAVE = "gl-minigolf-save";
/** On holes with logs or sails, Hops plans his putt this many ticks ahead (thinking time + a tap). */
const TEACH_AHEAD = 150;

type Save = {
  mode: Mode;
  ids: string[];
  cards: Card[];
  turn: number;
  day: string | null;
  coached?: boolean;
};
/** The race as the table hands it out: one seed for everyone. */
type RacePub = { seed: number };
type RaceMine = {
  hole: number;
  cur: number;
  x: number;
  y: number;
  strokes: number[];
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
const pick = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
const bestKey = (m: Mode) =>
  `gl-minigolf-best-${m === "daily" ? `daily-${todayKey()}` : m}`;

type Rolling = {
  r: Roll;
  k: number;
  from: { x: number; y: number };
  after: ReturnType<typeof playShot>;
  player: number;
  ev: number;
};

function Classic({ locale, start, onSwitch }: { locale: Locale; start: string; onSwitch: (mode: string) => void }) {
  const c = chrome(locale);
  const t = golfStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const [hud, setHud] = useState({
    hole: 0,
    holes: 9,
    par: 2,
    cur: 0,
    cards: [] as Card[],
    turn: 0,
    ids: [] as string[],
  });
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [best, setBest] = useState<number | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [hasAim, setHasAim] = useState(false);
  const [banner, setBanner] = useState<{
    big: string;
    small: string;
    key: number;
  } | null>(null);
  const [partyPick, setPartyPick] = useState(false);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // the sponsor's billboard on the course (gamelake.com only)
  const sponsorLogo = useSponsorLogoImage();
  const logoRef = useRef<HTMLImageElement | null>(null);
  logoRef.current = sponsorLogo;

  const wrap = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const size = useTableSize(wrap, true);

  const g = useRef({
    mode: "easy" as Mode,
    lv: null as Level | null,
    ids: [] as string[],
    cards: [] as Card[],
    turn: 0,
    day: null as string | null,
    tick: 0,
    acc: 0,
    rolling: null as Rolling | null,
    /** The putt lined up by keyboard, by Teach me, or by a drag in progress. */
    aim: null as { a: number; p: number } | null,
    drag: null as { id: number; x: number; y: number } | null,
    teach: null as Lesson | null,
    thinking: null as Generator<void, Lesson> | null,
    sink: null as { t0: number; x: number; y: number } | null,
    /** Between holes, or a card is showing: no putting. */
    busy: false,
    finished: false,
    /** Hops' timed putt waits for this tick (logs and sails where he planned them). */
    waitTick: null as number | null,
    /** Teach me showed a putt this round: it's practice (no best score, no leaderboard). */
    coached: false,
    trail: [] as number[],
    squash: { t: 0, nx: 0, ny: 0 },
    postHit: new Map<number, number>(),
    cache: null as HTMLCanvasElement | null,
    cacheKey: "",
    guide: null as {
      key: string;
      path: Float32Array | null;
      stop: number;
    } | null,
    reduced: false,
    /** Race: the round on screen, and whether this seat's card is done. */
    raceRound: 0,
    raceDone: false,
  });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const sync = useCallback(() => {
    const gg = g.current;
    const card = gg.cards[gg.turn];
    const lv = gg.lv;
    setHud({
      hole: card ? Math.min(card.hole, gg.ids.length - 1) : 0,
      holes: gg.ids.length,
      par: lv?.par ?? 2,
      cur: card?.cur ?? 0,
      cards: gg.cards.map((x) => ({ ...x })),
      turn: gg.turn,
      ids: gg.ids,
    });
  }, []);

  const clearAim = useCallback(() => {
    const gg = g.current;
    gg.aim = null;
    gg.teach = null;
    gg.thinking = null;
    gg.waitTick = null;
    setThinking(false);
    setLesson(null);
    setHasAim(false);
  }, []);

  const showBanner = useCallback(
    (big: string, small: string) => setBanner({ big, small, key: Date.now() }),
    [],
  );

  /** Load hole `h` of the course for everyone (party: player 1 first). */
  const loadHole = useCallback(
    (h: number) => {
      const gg = g.current;
      gg.lv = level(gg.ids[h]);
      gg.tick = 0;
      gg.acc = 0;
      gg.sink = null;
      gg.trail = [];
      gg.postHit.clear();
      gg.cache = null;
      gg.turn = gg.cards.findIndex((cd) => cd.hole === h);
      if (gg.turn < 0) gg.turn = 0;
      clearAim();
      sync();
    },
    [clearAim, sync],
  );

  const begin = useCallback(
    (m: Mode, players = 1, resume?: Save) => {
      const gg = g.current;
      gg.mode = m;
      gg.rolling = null;
      gg.finished = false;
      gg.busy = false;
      gg.raceDone = false;
      gg.coached = !!resume?.coached;
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      setBanner(null);
      setPartyPick(false);
      if (m === "race") {
        // an empty pad until the table hands out the course; races are never saved
        gg.ids = mixCourse(1);
        gg.cards = [newCard(gg.ids)];
        gg.raceRound = 0;
        gg.busy = true;
        loadHole(0);
        say("idle", t.race.intro);
        return;
      }
      if (resume) {
        gg.ids = resume.ids;
        gg.cards = resume.cards;
        gg.day = resume.day;
        const h = Math.min(...gg.cards.map((cd) => cd.hole));
        loadHole(h);
        gg.turn = Math.max(0, Math.min(resume.turn, gg.cards.length - 1));
        sync();
      } else {
        gg.day = m === "daily" ? todayKey() : null;
        gg.ids =
          m === "daily"
            ? mixCourse(hashSeed(`minigolf-${todayKey()}`))
            : m === "party"
              ? COURSE.easy.slice()
              : COURSE[m as Solo].slice();
        if (m === "party") {
          // a mixed course for a party: four easy, three medium, two hard holes
          gg.ids = [
            ...COURSE.easy.slice(0, 4),
            ...COURSE.medium.slice(0, 3),
            ...COURSE.hard.slice(3, 5),
          ];
        }
        gg.cards = Array.from({ length: players }, () => newCard(gg.ids));
        loadHole(0);
      }
      setBest(m === "party" ? null : (store<number>(bestKey(m)) ?? null));
      say(
        "idle",
        m === "daily"
          ? c.dailyTitle(dailyNumber())
          : m === "party"
            ? t.passTo(t.player(1))
            : pick(t.hop.start),
      );
      showBanner(
        `${t.hole} ${Math.min(...gg.cards.map((cd) => cd.hole)) + 1}`,
        `${t.par} ${gg.lv?.par ?? 2}`,
      );
    },
    [c, t, say, loadHole, sync, showBanner],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  /* ---------------- online race ---------------- */
  const table = useTable({
    game: "minigolf",
    locale,
    onNoOpponent: () => {
      beginRef.current("medium");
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
  const race = mode === "race";
  /** A stroke race is a score race underneath (score = 100 per hole minus strokes): say it in strokes. */
  const raceSummary = (): { text: string; mine: string } | null => {
    const v = table.view;
    const r = v?.race;
    if (!v || !r) return null;
    const mine = raceDecode(r.scores[v.you] ?? 0);
    const others = v.seats.map((_, i) => i).filter((i) => i !== v.you);
    const name = (i: number) =>
      v.seats[i]?.bot ? o.hop : (v.seats[i]?.name ?? "…");
    const n = gRef.current.ids.length;
    const all = [v.you, ...others].map((i) => ({
      i,
      ...raceDecode(r.scores[i] ?? 0),
    }));
    let text: string;
    if (all.every((x) => x.holes === n)) {
      const w = v.winner;
      // the best of the others (at a bigger table the runner-up, not just whoever sits next)
      const them = others
        .map((i) => raceDecode(r.scores[i] ?? 0))
        .sort((a, b) => a.strokes - b.strokes)[0] ?? mine;
      text =
        w === v.you
          ? t.race.youWin(mine.strokes, them.strokes)
          : typeof w === "number"
            ? t.race.theyWin(
                name(w),
                raceDecode(r.scores[w] ?? 0).strokes,
                mine.strokes,
              )
            : t.race.draw(mine.strokes);
    } else
      text = all
        .map(
          (x) =>
            `${x.i === v.you ? o.you : name(x.i)}: ${x.strokes} (${t.race.holes(x.holes, n)})`,
        )
        .join(" · ");
    return { text, mine: `${mine.strokes} · ${t.race.holes(mine.holes, n)}` };
  };
  const gRef = g;
  const announced = useRef(0);
  const raceSay = useCallback(
    (m: Mood, text: string) => {
      const v = table.view;
      // the round's result: say it in strokes, not in race points
      if (v?.status === "over" && v.race && announced.current !== v.round) {
        announced.current = v.round;
        say(m, raceSummary()?.text ?? text);
        return;
      }
      say(m, text);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [say, table.view],
  );
  const raceSetEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setRaceEnd(null);
      const sum = raceSummary();
      setRaceEnd({
        ...e,
        body: sum?.text ?? e.body,
        cells: [e.cells[0], { label: t.strokes, value: sum?.mine ?? "" }],
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [table.view, t],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "minigolf",
    active: race,
    profile,
    setProfile,
    setEnd: raceSetEnd,
    say: raceSay,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceLive = round.live && !counting;
  const raceLiveRef = useRef(false);
  raceLiveRef.current = raceLive;

  // a new race round (or back after a reload): the table's course, and the card it already has
  useEffect(() => {
    const gg = g.current;
    if (!race || !racePub || !view || view.round === gg.raceRound) return;
    gg.raceRound = view.round;
    gg.ids = mixCourse(racePub.seed);
    const m = view.race?.mine as RaceMine | undefined;
    const card = newCard(gg.ids);
    if (m && Array.isArray(m.strokes))
      Object.assign(card, {
        hole: m.hole,
        cur: m.cur,
        x: m.x,
        y: m.y,
        strokes: m.strokes,
      });
    gg.cards = [card];
    gg.raceDone = card.hole >= gg.ids.length;
    gg.busy = false;
    gg.rolling = null;
    loadHole(Math.min(card.hole, gg.ids.length - 1));
    g.current.cards = [card];
    sync();
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // left the table (or it closed): back to an empty pad for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && g.current.raceRound !== 0)
      beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (
      wasCounting.current &&
      !counting &&
      race &&
      view?.status === "playing"
    ) {
      say("happy", o.go);
      sfx.flag();
      showBanner(`${t.hole} 1`, `${t.par} ${g.current.lv?.par ?? 2}`);
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go, showBanner, t]);

  /* ---------------- start up ---------------- */
  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-minigolf-daily-${todayKey()}`));
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    g.current.reduced = mq.matches;
    const code = new URLSearchParams(window.location.search).get("table");
    const deep = start === "daily";
    const sv = store<Save>(SAVE);
    if (start === "party") {
      begin("party", 2);
      setPartyPick(true);
    } else if (code || start === "race") {
      begin("race");
      if (code) void table.join(code.toUpperCase());
    } else if (code) {
      begin("race");
      void table.join(code.toUpperCase());
    } else if (
      sv &&
      sv.ids?.length &&
      (!deep || sv.mode === "daily") &&
      (sv.mode !== "daily" || sv.day === todayKey()) &&
      sv.cards?.some((cd) => cd.hole < sv.ids.length)
    ) {
      begin(sv.mode, sv.cards.length, sv);
    } else begin("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = useCallback(() => {
    const gg = g.current;
    if (gg.mode === "race" || gg.finished) return;
    store<Save>(SAVE, {
      mode: gg.mode,
      ids: gg.ids,
      cards: gg.cards,
      turn: gg.turn,
      day: gg.day,
      coached: gg.coached,
    });
  }, []);

  /* ---------------- coordinates ---------------- */
  const toUnits = (clientX: number, clientY: number) => {
    const r = canvas.current!.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / r.width) * COLS,
      y: ((clientY - r.top) / r.height) * ROWS,
    };
  };
  const toStage = (x: number, y: number) => {
    const cv = canvas.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!cv || !st) return { x: 0, y: 0 };
    return {
      x: cv.left - st.left + (x / COLS) * cv.width,
      y: cv.top - st.top + (y / ROWS) * cv.height,
    };
  };

  /* ---------------- the course is over ---------------- */
  const finishCourse = useCallback(() => {
    const gg = g.current;
    if (gg.finished) return;
    gg.finished = true;
    gg.busy = true;
    store(SAVE, null);
    const par = parOf(gg.ids);
    if (gg.mode === "party") {
      const totals = gg.cards.map((cd) => total(cd.strokes));
      const low = Math.min(...totals);
      const winners = totals
        .map((x, i) => (x === low ? i : -1))
        .filter((i) => i >= 0);
      const r = finishVs(
        "minigolf",
        "2p",
        winners.length === 1 ? "won" : "draw",
        profile,
      );
      setProfile(r.profile);
      sfx.win();
      particles.current?.fireworks();
      const title =
        winners.length === 1 ? t.winner(t.player(winners[0] + 1)) : t.tie;
      say("win", title);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title,
            body: t.partyBody,
            cells: gg.cards.map((cd, i) => ({
              label: t.player(i + 1),
              value: `${total(cd.strokes)} (${vsParText(t, total(cd.strokes) - par)})`,
            })),
            xp: r.xp,
            hats: r.hats,
            leveled: r.leveled,
            primary: {
              label: c.playAgain,
              onClick: () => begin("party", gg.cards.length),
            },
          }),
        1100,
      );
      return;
    }
    const strokes = total(gg.cards[0].strokes);
    const points = gg.cards[0].strokes.reduce(
      (a, st, i) => a + holePoints(st, level(gg.ids[i]).par),
      0,
    );
    const p = profile ?? loadProfile();
    const daily = gg.mode === "daily" ? todayKey() : null;
    const res = recordGame(p, {
      won: true,
      score: points,
      difficulty: `minigolf-${gg.mode === "daily" ? "medium" : gg.mode}`,
      daily,
      practice: gg.coached,
    });
    setProfile({ ...p });
    if (daily) {
      store(`gl-minigolf-daily-${daily}`, 1);
      setDailyDone(true);
    }
    const prev = store<number>(bestKey(gg.mode));
    const newBest = !gg.coached && (prev === null || strokes < prev);
    if (newBest) {
      store(bestKey(gg.mode), strokes);
      setBest(strokes);
    }
    const stars = starsFor(strokes, par);
    sfx.win();
    haptic([20, 40, 20, 40, 60]);
    particles.current?.fireworks();
    // a coached round: Hops says it was practice (the end card shows stars, not text)
    if (gg.coached) say("happy", t.practice);
    else say(stars >= 2 ? "win" : "happy", stars >= 2 ? t.hop.win : t.hop.lost);
    const m = gg.mode;
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.doneTitle,
          body: gg.coached
            ? `${t.doneBody(strokes, par)} ${t.practice}`
            : t.doneBody(strokes, par),
          stars,
          cells: [
            { label: t.strokes, value: String(strokes) },
            { label: t.vsPar, value: vsParText(t, strokes - par) },
            {
              label: c.best,
              value: newBest
                ? String(strokes)
                : prev !== null
                  ? String(prev)
                  : "–",
            },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest: newBest && prev !== null,
          share: `⛳ ${gg.cards[0].strokes.map((st, i) => (st === 1 ? "🎯" : st < level(gg.ids[i]).par ? "🟢" : st === level(gg.ids[i]).par ? "⚪" : "🟠")).join("")}\n${t.strokes} ${strokes} (${vsParText(t, strokes - par)})`,
          primary: {
            label: c.playAgain,
            onClick: () => begin(m === "daily" ? "medium" : m),
          },
        }),
      1100,
    );
  }, [profile, t, c, say, begin]);

  /** After a ball is holed (or picked up): the next player, the next hole, or the end. */
  const advance = useCallback(() => {
    const gg = g.current;
    const h = Math.min(...gg.cards.map((cd) => cd.hole));
    if (gg.mode === "race") {
      if (gg.cards[0].hole >= gg.ids.length) {
        gg.raceDone = true;
        gg.busy = true;
        say("happy", t.race.finished(total(gg.cards[0].strokes)));
        sync();
        return;
      }
      loadHole(gg.cards[0].hole);
      showBanner(
        `${t.hole} ${gg.cards[0].hole + 1}`,
        `${t.par} ${gg.lv?.par ?? 2}`,
      );
      gg.busy = false;
      return;
    }
    if (h >= gg.ids.length) {
      sync();
      finishCourse();
      return;
    }
    const lvId = gg.ids[h];
    if (
      gg.lv?.id !== lvId ||
      gg.cards.every((cd) => cd.hole === h && cd.cur === 0)
    ) {
      loadHole(h);
      showBanner(`${t.hole} ${h + 1}`, `${t.par} ${gg.lv?.par ?? 2}`);
    } else {
      // pass and play: the next player still on this hole
      gg.turn = gg.cards.findIndex((cd) => cd.hole === h);
      gg.trail = [];
      clearAim();
      sync();
    }
    if (gg.mode === "party") {
      const who = t.player(gg.turn + 1);
      say("idle", t.passTo(who));
      if (gg.lv?.id === lvId)
        setBanner({ big: who, small: t.passTo(who), key: Date.now() });
    }
    gg.busy = false;
    save();
  }, [say, t, sync, loadHole, showBanner, finishCourse, clearAim, save]);

  /** The roll has played out on screen: apply it to the card and react. */
  const settle = useCallback(() => {
    const gg = g.current;
    const rl = gg.rolling;
    if (!rl) return;
    gg.rolling = null;
    const { r, after } = rl;
    gg.cards[rl.player] = after.card;
    const lv = gg.lv!;
    if (r.result === "water") {
      const sp = toStage(r.x, r.y);
      particles.current?.splash(sp.x, sp.y, 1);
      particles.current?.ripple(sp.x, sp.y, 40);
      sfx.cascade(10);
      haptic([30, 30, 30]);
      if (!gg.reduced) {
        setShake(true);
        setTimeout(() => setShake(false), 300);
      }
      say("nervous", t.hop.water);
      gg.trail = [];
    }
    if (after.holed || after.pickedUp) {
      const st = after.card.strokes[after.card.strokes.length - 1];
      const name = scoreName(st, lv.par);
      gg.busy = true;
      if (after.holed) {
        gg.sink = { t0: performance.now(), x: lv.cup.x, y: lv.cup.y };
        const sp = toStage(lv.cup.x, lv.cup.y);
        particles.current?.ripple(sp.x, sp.y, 46, "#C8F53B");
        sfx.pop(8);
        setTimeout(() => sfx.flag(), 120);
        haptic(st <= lv.par ? [10, 30, 10] : 12);
        if (name === "ace") {
          sfx.win();
          particles.current?.fireworks();
          say("win", t.hop.ace);
        } else if (st < lv.par) {
          particles.current?.burst(sp.x, sp.y);
          say("happy", t.hop.under);
        } else
          say(
            st === lv.par ? "happy" : "idle",
            st === lv.par ? t.hop.par : t.hop.over,
          );
        setBanner({
          big: t.names[name],
          small: `${st} · ${t.par} ${lv.par}`,
          key: Date.now(),
        });
      } else {
        say("think", t.hop.picked);
        setBanner({ big: "10", small: `${t.par} ${lv.par}`, key: Date.now() });
      }
      sync();
      save();
      setTimeout(() => advance(), after.holed ? 1500 : 1700);
      return;
    }
    if (r.result === "stop") {
      const dx = r.x - lv.cup.x;
      const dy = r.y - lv.cup.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (r.events.some((e) => e.e === "lip")) say("nervous", t.hop.lip);
      else if (lv.kind[Math.floor(r.y) * COLS + Math.floor(r.x)] === 3)
        say("think", t.hop.sand);
      else if (d < 1.2) say("happy", pick(t.hop.close));
      else if (Math.random() < 0.35) say("idle", pick(t.hop.good));
    }
    if (gg.mode === "party" && r.result !== "cup") {
      // pass and play: everyone putts out the hole in turn, so the same player goes again
    }
    sync();
    save();
  }, [say, t, sync, save, advance]);

  /* ---------------- putting ---------------- */
  const canPutt = () => {
    const gg = g.current;
    if (
      !gg.lv ||
      gg.rolling ||
      gg.sink ||
      gg.busy ||
      gg.finished ||
      end ||
      partyPickRef.current
    )
      return false;
    if (gg.mode === "race" && (!raceLiveRef.current || gg.raceDone))
      return false;
    return true;
  };
  const partyPickRef = useRef(false);
  partyPickRef.current = partyPick;

  const putt = useCallback(
    (a: number, p: number) => {
      const gg = g.current;
      if (!canPutt()) return;
      unlock();
      const card = gg.cards[gg.turn];
      const shot: Shot = {
        a: ((a % ANG) + ANG) % ANG,
        p: Math.max(1, Math.min(POW, Math.round(p))),
        t: gg.tick,
      };
      gg.waitTick = null;
      const after = playShot(card, shot, true);
      gg.rolling = {
        r: after.roll,
        k: 0,
        from: { x: card.x, y: card.y },
        after,
        player: gg.turn,
        ev: 0,
      };
      gg.trail = [];
      gg.squash = {
        t: performance.now(),
        nx: dirOf(shot.a)[0],
        ny: dirOf(shot.a)[1],
      };
      clearAim();
      sfx.snap();
      haptic(8);
      // the race table rolls the same putt and keeps the official card
      if (gg.mode === "race") table.send({ t: "race", d: shot });
      // the stroke shows straight away
      setHud((h) => ({ ...h, cur: card.cur + 1 }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clearAim, table, end],
  );

  const useTeach = () => {
    const gg = g.current;
    if (!canPutt() || gg.mode === "race" || gg.thinking) return;
    unlock();
    const card = gg.cards[gg.turn];
    const lv = gg.lv!;
    const moving = lv.logs.length + lv.mills.length > 0;
    gg.thinking = teachSteps(
      lv,
      card.x,
      card.y,
      moving ? gg.tick + TEACH_AHEAD : gg.tick,
    );
    setThinking(true);
    say("think", pick(vsStrings[locale].hop.think));
  };

  /** The Putt button: plays the lined-up putt; Hops' timed putt waits for the moment he planned it for. */
  const takePutt = () => {
    const gg = g.current;
    if (!gg.aim || gg.waitTick !== null) return;
    const l = gg.teach;
    if (
      l &&
      l.shot.a === gg.aim.a &&
      l.shot.p === gg.aim.p &&
      l.shot.t > gg.tick
    ) {
      gg.waitTick = l.shot.t;
      say("think", t.teach.timing);
      return;
    }
    putt(gg.aim.a, gg.aim.p);
  };
  const puttRef = useRef(putt);
  puttRef.current = putt;

  /* ---------------- input ---------------- */
  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (e.button > 0 || !canPutt()) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toUnits(e.clientX, e.clientY);
    g.current.drag = { id: e.pointerId, x: p.x, y: p.y };
    g.current.waitTick = null;
    unlock();
  };
  const aimFromDrag = (clientX: number, clientY: number) => {
    const gg = g.current;
    const d = gg.drag;
    if (!d) return null;
    const p = toUnits(clientX, clientY);
    const vx = d.x - p.x;
    const vy = d.y - p.y;
    const len = Math.sqrt(vx * vx + vy * vy);
    if (len < 0.22) return null;
    return {
      a: angOf(vx, vy),
      p: Math.max(0.03, Math.min(1, len / FULL_DRAG)) * POW,
    };
  };
  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    const gg = g.current;
    if (!gg.drag || gg.drag.id !== e.pointerId) return;
    const aim = aimFromDrag(e.clientX, e.clientY);
    if (aim) {
      if (gg.teach) {
        gg.teach = null;
        setLesson(null);
      }
      gg.aim = aim;
    } else if (!gg.teach) gg.aim = null;
  };
  const onUp = (e: RPointerEvent<HTMLCanvasElement>) => {
    const gg = g.current;
    if (!gg.drag || gg.drag.id !== e.pointerId) return;
    const aim = aimFromDrag(e.clientX, e.clientY);
    gg.drag = null;
    if (aim) putt(aim.a, aim.p);
    else setHasAim(!!gg.aim);
  };
  const onCancel = () => {
    g.current.drag = null;
  };

  // keyboard: arrows aim and set power, space or enter putts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "BUTTON" ||
        tag === "A" ||
        tag === "SELECT"
      )
        return;
      const gg = g.current;
      if (!gg.lv) return;
      const turn =
        e.key === "ArrowLeft" || e.key === "a"
          ? -1
          : e.key === "ArrowRight" || e.key === "d"
            ? 1
            : 0;
      const pw =
        e.key === "ArrowUp" || e.key === "w"
          ? 1
          : e.key === "ArrowDown" || e.key === "s"
            ? -1
            : 0;
      if (turn || pw) {
        e.preventDefault();
        if (!canPutt()) return;
        const card = gg.cards[gg.turn];
        const aim = gg.aim ?? {
          a: angOf(gg.lv.cup.x - card.x, gg.lv.cup.y - card.y),
          p: POW * 0.4,
        };
        gg.aim = {
          a: (aim.a + turn * (e.shiftKey ? 1 : 8) + ANG) % ANG,
          p: Math.max(30, Math.min(POW, aim.p + pw * (e.shiftKey ? 5 : 25))),
        };
        if (gg.teach) {
          gg.teach = null;
          setLesson(null);
        }
        gg.waitTick = null;
        setHasAim(true);
      } else if (e.key === " " || e.key === "Enter") {
        if (!gg.aim) return;
        e.preventDefault();
        putt(gg.aim.a, gg.aim.p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [putt]);

  // iOS: never let a drag on the course scroll the page
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const stop = (e: TouchEvent) => e.preventDefault();
    el.addEventListener("touchmove", stop, { passive: false });
    el.addEventListener("touchstart", stop, { passive: false });
    return () => {
      el.removeEventListener("touchmove", stop);
      el.removeEventListener("touchstart", stop);
    };
  }, [size.w]);

  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  useEffect(() => {
    const w = window as unknown as {
      __GL_TEST__?: boolean;
      __golf?: () => unknown;
      __golfLesson?: () => unknown;
    };
    if (!w.__GL_TEST__) return;
    w.__golf = () => {
      const gg = g.current;
      const r = canvas.current?.getBoundingClientRect();
      return {
        mode: gg.mode,
        ids: gg.ids,
        cards: gg.cards,
        turn: gg.turn,
        tick: gg.tick,
        hole: gg.lv?.id,
        ball: gg.cards[gg.turn]
          ? { x: gg.cards[gg.turn].x, y: gg.cards[gg.turn].y }
          : null,
        rolling: !!gg.rolling,
        busy: gg.busy || !!gg.sink,
        finished: gg.finished,
        canPutt: canPutt(),
        rect: r
          ? { left: r.left, top: r.top, width: r.width, height: r.height }
          : null,
      };
    };
    w.__golfLesson = () =>
      g.current.teach
        ? {
            a: g.current.teach.shot.a,
            p: g.current.teach.shot.p,
            kind: g.current.teach.kind,
          }
        : null;
  });

  /* ---------------- the loop: fixed 120 Hz steps, drawn every frame ---------------- */
  const settleRef = useRef(settle);
  settleRef.current = settle;
  const sayRef = useRef(say);
  sayRef.current = say;
  const tRef = useRef(t);
  tRef.current = t;
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      const gg = g.current;
      const lv = gg.lv;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!cv || !lv) return;

      // Teach me: think in slices so the frame rate holds
      if (gg.thinking) {
        const until = performance.now() + 9;
        let res: IteratorResult<void, Lesson> | null = null;
        while (performance.now() < until) {
          res = gg.thinking.next();
          if (res.done) break;
        }
        if (res?.done) {
          const l = res.value;
          gg.thinking = null;
          gg.coached = true;
          gg.teach = l;
          gg.aim = { a: l.shot.a, p: l.shot.p };
          const text = lessonText(tRef.current, l);
          setThinking(false);
          setLesson(text);
          setHasAim(true);
          sayRef.current("think", text);
          sfx.flag();
        }
      }

      // physics clock
      if (!gg.finished) {
        gg.acc += dt * HZ;
        const steps = Math.min(12, Math.floor(gg.acc));
        gg.acc -= steps;
        for (let i = 0; i < steps; i++) {
          gg.tick++;
          if (gg.waitTick !== null && gg.tick >= gg.waitTick && gg.aim) {
            const aim = gg.aim;
            puttRef.current(aim.a, aim.p);
          }
          const rl = gg.rolling;
          if (!rl) continue;
          rl.k++;
          // sounds and sparkle for what the ball hits on the way
          while (rl.ev < rl.r.events.length && rl.r.events[rl.ev].k <= rl.k) {
            const ev = rl.r.events[rl.ev++];
            if (ev.e === "wall" || ev.e === "log" || ev.e === "mill") {
              sfx.tap();
              if (ev.s > 2) haptic(6);
              gg.squash = { t: now, nx: ev.nx, ny: ev.ny };
              if (ev.e !== "wall" && Math.random() < 0.5)
                sayRef.current("nervous", "Bonk!");
            } else if (ev.e === "post") {
              sfx.pop(6);
              haptic(10);
              const pi = lv.posts.findIndex(
                (p) => (p.x - ev.x) ** 2 + (p.y - ev.y) ** 2 < 0.6,
              );
              if (pi >= 0) gg.postHit.set(pi, now);
              if (Math.random() < 0.4)
                sayRef.current("happy", tRef.current.hop.post);
            } else if (ev.e === "sand") {
              sfx.unflag();
            }
          }
          if (rl.k >= rl.r.ticks) {
            settleRef.current();
            break;
          }
        }
      }

      // canvas size (device pixels)
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = cv.clientWidth;
      if (!cssW) return;
      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssW * ASPECT * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
        gg.cache = null;
      }
      const k = pw / COLS;
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // where the ball is drawn
      const card = gg.cards[gg.turn];
      let ball: Dyn["ball"] = null;
      const rl = gg.rolling;
      if (rl && rl.r.path) {
        const kk = Math.min(rl.k, rl.r.ticks);
        const x = rl.r.path[kk * 2];
        const y = rl.r.path[kk * 2 + 1];
        ball = { x, y, scale: 1, alpha: 1, sx: 1, sy: 1 };
        if (!gg.reduced && kk % 2 === 0) {
          gg.trail.push(x, y);
          if (gg.trail.length > 24) gg.trail.splice(0, 2);
        }
        if (rl.r.result === "water" && kk > rl.r.ticks - 12)
          ball.alpha = Math.max(0, (rl.r.ticks - kk) / 12);
      } else if (gg.sink) {
        const e = Math.min(1, (now - gg.sink.t0) / 380);
        ball = {
          x: gg.sink.x,
          y: gg.sink.y,
          scale: 1 - 0.7 * e,
          alpha: 1 - e,
          sx: 1,
          sy: 1,
        };
        if (e >= 1) gg.sink = null;
        gg.trail = [];
      } else if (
        card &&
        card.hole < gg.ids.length &&
        lv.id === gg.ids[card.hole]
      ) {
        ball = { x: card.x, y: card.y, scale: 1, alpha: 1, sx: 1, sy: 1 };
        if (gg.trail.length) gg.trail.splice(0, 2);
      }
      if (ball && !gg.reduced) {
        // squash along the last hit, then spring back
        const e = Math.min(1, (now - gg.squash.t) / 160);
        const q = 0.22 * (1 - e) * Math.sin(e * Math.PI);
        ball.sx =
          1 - q * Math.abs(gg.squash.nx) + q * 0.5 * Math.abs(gg.squash.ny);
        ball.sy =
          1 - q * Math.abs(gg.squash.ny) + q * 0.5 * Math.abs(gg.squash.nx);
      }
      const dcx = (ball?.x ?? 0) - lv.cup.x;
      const dcy = (ball?.y ?? 0) - lv.cup.y;
      const near = ball
        ? Math.max(
            0,
            Math.min(1, (1.4 - Math.sqrt(dcx * dcx + dcy * dcy)) / 0.8),
          )
        : 0;
      const dyn: Dyn = {
        now,
        tick: gg.tick,
        ball,
        trail: gg.trail,
        postHit: gg.postHit,
        flagUp: near,
        reduced: gg.reduced,
        ballColor:
          gg.mode === "party"
            ? BALL_COLORS[gg.turn % BALL_COLORS.length]
            : "#ffffff",
      };

      const key = `${lv.id}-${pw}-${logoRef.current?.src ?? ""}`;
      if (!gg.cache || gg.cacheKey !== key) {
        gg.cache = paintCourse(lv, pw, ph, logoRef.current);
        gg.cacheKey = key;
      }
      ctx.drawImage(gg.cache, 0, 0);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      drawDynamic(ctx, lv, dyn);

      // aiming: power arrow from the ball, Easy's dotted guide, Hops' suggested line
      ctx.setTransform(k, 0, 0, k, 0, 0);
      if (ball && card && !rl && !gg.sink && !gg.busy) {
        if (gg.teach) drawTeach(ctx, gg.teach, now);
        if (gg.aim) {
          if (gg.mode === "easy") {
            const gk = `${gg.aim.a},${Math.round(gg.aim.p)},${lv.logs.length + lv.mills.length ? Math.floor(gg.tick / 6) : 0}`;
            if (!gg.guide || gg.guide.key !== gk) {
              const r = roll(
                lv,
                card.x,
                card.y,
                { a: gg.aim.a, p: Math.round(gg.aim.p), t: gg.tick },
                true,
              );
              const hit = r.events.find(
                (ev) =>
                  ev.e === "wall" ||
                  ev.e === "post" ||
                  ev.e === "log" ||
                  ev.e === "mill",
              );
              gg.guide = {
                key: gk,
                path: r.path,
                stop: Math.min(r.ticks, hit ? hit.k + 40 : r.ticks),
              };
            }
            drawGuide(ctx, gg.guide.path, gg.guide.stop);
          }
          drawArrow(
            ctx,
            card.x,
            card.y,
            gg.aim.a,
            gg.aim.p / POW,
          );
        }
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // the banner fades by itself
  useEffect(() => {
    if (!banner) return;
    const id = setTimeout(() => setBanner(null), 1500);
    return () => clearTimeout(id);
  }, [banner]);

  /* ---------------- layout ---------------- */
  const phone = size.w > 0 && size.w < 560;
  const avail = size.avail - (phone ? 330 : 360);
  const fieldW = Math.max(
    240,
    Math.floor(
      Math.min(size.w - (phone ? 0 : 8), 500, Math.max(300, avail) / ASPECT),
    ),
  );

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    { id: "hops", label: lakeStrings[locale].party.vsHops },
    ...(embedded ? [] : [{ id: "online", label: o.online }]),
  ];

  const parTotal = hud.ids.length
    ? parOf(hud.ids.slice(0, hud.cards[hud.turn]?.strokes.length ?? 0))
    : 0;
  const myCard = hud.cards[hud.turn];
  const doneStrokes = myCard ? total(myCard.strokes) : 0;
  const hideCourse = race && (counting || table.phase !== "live");
  const holeNo = Math.min(hud.hole + 1, hud.holes);
  const canTeach = !race && !end;

  return (
    <GameShell
      locale={locale}
      scene="snake-water"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        // the old 2D game only runs the Daily until it moves to the 3D course; every other mode is the Lake Course
        if (m !== "daily" || lakeDailyLive()) {
          if (race) table.leave();
          onSwitch(m);
          return;
        }
        begin("daily");
      }}
      stats={
        <>
          <Stat label={t.hole}>
            <span aria-hidden="true">⛳</span>
            <b>
              {holeNo}/{hud.holes}
            </b>
          </Stat>
          <Stat label={t.par}>
            <span className={s.statLabel}>{t.par}</span>
            <b>{hud.par}</b>
          </Stat>
          <Stat label={t.strokes}>
            <span className={s.statLabel}>{t.strokes}</span>
            <b>{hud.cur}</b>
          </Stat>
          <Stat label={t.total} hot={doneStrokes > 0 && doneStrokes < parTotal}>
            <span className={s.statLabel}>{t.total}</span>
            <b>
              {myCard?.strokes.length
                ? vsParText(t, doneStrokes - parTotal)
                : "–"}
            </b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      progress={
        hud.holes
          ? Math.round(((myCard?.strokes.length ?? 0) / hud.holes) * 100)
          : 0
      }
      end={race ? raceEnd : end}
      help={race ? t.helpRace : t.help}
      lesson={canTeach ? lesson : null}
      teach={!race ? { onClick: useTeach, disabled: !canTeach || thinking } : null}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="minigolf" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="minigolf" />
          )
        ) : partyPick ? (
          <div className={ms.end} role="dialog" aria-label={t.howMany}>
            <div className={`${ms.card} ${s.pickCard}`}>
              <h2 className={s.pickTitle}>{t.howMany}</h2>
              <div className={s.pickRow}>
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={s.pickBtn}
                    onClick={() => {
                      begin("party", n);
                    }}
                  >
                    <span className={s.pickDots} aria-hidden="true">
                      {BALL_COLORS.slice(0, n).map((col) => (
                        <i key={col} style={{ background: col }} />
                      ))}
                    </span>
                    {t.players(n)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : undefined
      }
      below={
        <>
          {race ? (
            <div className={s.raceBox}>
              <GolfRaceStrip
                locale={locale}
                table={table}
                holes={hud.holes}
                clockLeft={clock.left}
              />
              <OnlineBar table={table} locale={locale} showTurn={false} />
            </div>
          ) : (
            <div className={sh.controls}>
                            <button
                type="button"
                className={`${sh.btn} ${s.ctl} ${s.puttBtn}`}
                onClick={takePutt}
                disabled={!hasAim}
                title={lesson ? t.teach.take : t.putt}
              >
                ⛳ {t.putt}
              </button>
              <button
                type="button"
                className={`${sh.btn} ${s.ctl}`}
                onClick={() =>
                  mode === "party"
                    ? (begin("party", 2), setPartyPick(true))
                    : begin(mode)
                }
              >
                {t.newCourse}
              </button>
            </div>
          )}
          <Scorecard
            locale={locale}
            ids={hud.ids}
            cards={hud.cards}
            turn={hud.turn}
            party={mode === "party"}
            best={best}
          />
        </>
      }
    >
      <div
        ref={wrap}
        className={s.wrap}
        style={hideCourse ? { filter: "blur(8px)" } : undefined}
        aria-hidden={hideCourse || undefined}
      >
        {size.w > 0 && (
          <div
            ref={field}
            className={`${s.field}`}
            style={{ width: fieldW, height: Math.round(fieldW * ASPECT) }}
          >
            <canvas
              ref={canvas}
              className={s.canvas}
              role="img"
              aria-label={`Mini Golf. ${t.help}`}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            />
            {banner && (
              <div
                key={banner.key}
                className={`${s.banner}`}
                aria-live="polite"
              >
                <b>{banner.big}</b>
                <small>{banner.small}</small>
              </div>
            )}
            {thinking && (
              <div className={s.thinking} aria-hidden="true">
                <HopsBadge size={18} /> …
              </div>
            )}
          </div>
        )}
      </div>
      {race && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- canvas overlays ---------------- */

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  a: number,
  p: number,
) {
  const [dx, dy] = dirOf(a);
  const len = 0.45 + p * 1.9;
  const col = p < 0.4 ? "#c8f53b" : p < 0.75 ? "#ffc93c" : "#ff6b2c";
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(6, 21, 30, 0.45)";
  ctx.lineWidth = 0.2;
  ctx.beginPath();
  ctx.moveTo(x + dx * 0.25, y + dy * 0.25);
  ctx.lineTo(x + dx * len, y + dy * len);
  ctx.stroke();
  ctx.strokeStyle = col;
  ctx.lineWidth = 0.12;
  ctx.stroke();
  // head
  const hx = x + dx * (len + 0.18);
  const hy = y + dy * (len + 0.18);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx - dx * 0.3 - dy * 0.17, hy - dy * 0.3 + dx * 0.17);
  ctx.lineTo(hx - dx * 0.3 + dy * 0.17, hy - dy * 0.3 - dx * 0.17);
  ctx.closePath();
  ctx.fill();
  // power ring around the ball
  ctx.strokeStyle = col;
  ctx.lineWidth = 0.06;
  ctx.beginPath();
  ctx.arc(x, y, 0.32, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawGuide(
  ctx: CanvasRenderingContext2D,
  path: Float32Array | null,
  stop: number,
) {
  if (!path) return;
  ctx.save();
  let dist = 0;
  let lx = path[0];
  let ly = path[1];
  let next = 0.35;
  // Easy's guide shows the start of the roll and the first bounce, never where the ball stops
  for (let k = 1; k <= stop && k * 2 + 1 < path.length && dist < 3.6; k++) {
    const x = path[k * 2];
    const y = path[k * 2 + 1];
    dist += Math.sqrt((x - lx) ** 2 + (y - ly) ** 2);
    lx = x;
    ly = y;
    if (dist >= next) {
      next += 0.32;
      ctx.globalAlpha = Math.max(0.15, 0.85 - dist / 12);
      ctx.fillStyle = "#eef6ee";
      ctx.beginPath();
      ctx.arc(x, y, 0.06, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawTeach(
  ctx: CanvasRenderingContext2D,
  l: Lesson,
  now: number,
) {
  const path = l.roll.path;
  if (!path) return;
  const n = path.length / 2;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let k = 0; k < n; k += 3)
    (k ? ctx.lineTo : ctx.moveTo).call(ctx, path[k * 2], path[k * 2 + 1]);
  ctx.lineTo(path[(n - 1) * 2], path[(n - 1) * 2 + 1]);
  ctx.strokeStyle = "rgba(6, 21, 30, 0.45)";
  ctx.lineWidth = 0.16;
  ctx.setLineDash([0.02, 0.3]);
  ctx.stroke();
  ctx.strokeStyle = "#C8F53B";
  ctx.lineWidth = 0.1;
  ctx.lineDashOffset = -now / 140;
  ctx.stroke();
  ctx.setLineDash([]);
  // where it ends up
  const ex = path[(n - 1) * 2];
  const ey = path[(n - 1) * 2 + 1];
  const pulse = 0.6 + 0.4 * Math.sin(now / 170);
  ctx.strokeStyle = "#C8F53B";
  ctx.lineWidth = 0.07;
  ctx.globalAlpha = 0.5 + 0.5 * pulse;
  ctx.beginPath();
  ctx.arc(ex, ey, 0.3 + 0.05 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- below the course ---------------- */

function Scorecard({
  locale,
  ids,
  cards,
  turn,
  party,
  best,
}: {
  locale: Locale;
  ids: string[];
  cards: Card[];
  turn: number;
  party: boolean;
  best: number | null;
}) {
  const t = golfStrings[locale];
  if (!ids.length || !cards.length) return null;
  const pars = ids.map((id) => level(id).par);
  const parSum = pars.reduce((a, b) => a + b, 0);
  const cell = (st: number | undefined, par: number) =>
    st === undefined
      ? ""
      : st === 1
        ? s.ace
        : st < par
          ? s.under
          : st === par
            ? s.even
            : st === par + 1
              ? s.over
              : s.over2;
  return (
    <div className={s.cardWrap}>
      <table className={s.card} aria-label={t.card}>
        <thead>
          <tr>
            <th scope="col">{t.hole}</th>
            {ids.map((_, i) => (
              <th
                key={i}
                scope="col"
                className={cards[turn] && cards[turn].hole === i ? s.now : ""}
              >
                {i + 1}
              </th>
            ))}
            <th scope="col">Σ</th>
          </tr>
        </thead>
        <tbody>
          <tr className={s.parRow}>
            <th scope="row">{t.par}</th>
            {pars.map((p, i) => (
              <td key={i}>{p}</td>
            ))}
            <td>{parSum}</td>
          </tr>
          {cards.map((cd, pi) => (
            <tr key={pi} className={party && pi === turn ? s.active : ""}>
              <th scope="row">
                {party ? (
                  <>
                    <i
                      className={s.dot}
                      style={{
                        background: BALL_COLORS[pi % BALL_COLORS.length],
                      }}
                      aria-hidden="true"
                    />
                    {pi + 1}
                  </>
                ) : (
                  "⛳"
                )}
              </th>
              {ids.map((_, i) => (
                <td key={i} className={cell(cd.strokes[i], pars[i])}>
                  {cd.strokes[i] ??
                    (cd.hole === i && cd.cur ? (
                      <span className={s.live}>{cd.cur}</span>
                    ) : (
                      ""
                    ))}
                </td>
              ))}
              <td className={s.sum}>{total(cd.strokes) || ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!party && best !== null && (
        <p className={s.bestLine}>
          🏆 {chrome(locale).best}: <b>{best}</b>
        </p>
      )}
    </div>
  );
}

/** Everyone's holes and strokes during a race, and the clock. */
function GolfRaceStrip({
  locale,
  table,
  holes,
  clockLeft,
}: {
  locale: Locale;
  table: ReturnType<typeof useTable>;
  holes: number;
  clockLeft: number | null;
}) {
  const t = golfStrings[locale];
  const o = onlineStrings[locale];
  const v = table.view;
  if (!v?.race || table.phase !== "live") return null;
  const r = v.race;
  const order = [v.you, ...v.seats.map((_, i) => i).filter((i) => i !== v.you)];
  return (
    <div className={s.raceBars}>
      {clockLeft !== null && v.status === "playing" && (
        <div className={s.raceClock}>
          <span>{o.timeLeft}</span>
          <b className={clockLeft <= 30 ? s.hurry : ""}>
            {fmtTime(clockLeft * 1000)}
          </b>
        </div>
      )}
      {order.map((i, n) => {
        const p = v.seats[i];
        const d = raceDecode(r.scores[i] ?? 0);
        return (
          <div key={i} className={s.raceRow}>
            <span>
              {i === v.you ? o.you : p?.bot ? o.hop : (p?.name ?? "…")}
            </span>
            <span className={s.raceBar}>
              <span
                style={{
                  width: `${Math.round((d.holes / Math.max(1, holes)) * 100)}%`,
                  background: SEAT_COLORS[n % SEAT_COLORS.length],
                }}
              />
            </span>
            <b>
              {d.strokes} · {d.holes}/{holes}
            </b>
          </div>
        );
      })}
      <p className={s.raceNote}>{t.strokes}</p>
    </div>
  );
}

/**
 * Mini Golf: the 3D Lake Course (solo) and its party (vs Hops, or online for up to 8: the table runs it). The old
 * 2D game ("Classic") is gone except as the Daily until LAKE_DAILY_FROM (then this file's Classic can be deleted).
 */
export function MiniGolf({ locale }: { locale: Locale }) {
  const [which, setWhich] = useState<{ screen: "lake" | "party" | "classic"; mode: string } | null>(null);
  // the course the player picked (remembered); the Daily is always Lily Lake
  const [want, setWant] = useState<CourseId>("lily");
  useEffect(() => {
    setWant(loadCourse());
    if (new URLSearchParams(window.location.search).get("table")) setWhich({ screen: "party", mode: "online" });
    else if (takeDailyLink()) setWhich({ screen: lakeDailyLive() ? "lake" : "classic", mode: "daily" });
    else setWhich({ screen: "lake", mode: "easy" });
  }, []);
  const go = (m: string) => {
    if (m === "hops" || m === "online") setWhich({ screen: "party", mode: m });
    else if (m === "daily" && !lakeDailyLive()) setWhich({ screen: "classic", mode: m });
    else setWhich({ screen: "lake", mode: m });
  };
  if (!which) return null;
  if (which.screen === "party") return <LakeParty key={`party-${want}`} locale={locale} start={which.mode as PartyKind} onSwitch={go} course={want} />;
  if (which.screen === "classic") return <Classic key="classic" locale={locale} start={which.mode} onSwitch={go} />;
  const course: CourseId = which.mode === "daily" ? "lily" : want;
  return (
    <Lake
      key={`lake-${course}`}
      locale={locale}
      start={which.mode as LakeMode}
      onSwitch={go}
      course={course}
      want={want}
      onCourse={(cid) => {
        saveCourse(cid);
        setWant(cid);
        setWhich({ screen: "lake", mode: which.mode === "daily" ? "easy" : which.mode });
      }}
    />
  );
}
