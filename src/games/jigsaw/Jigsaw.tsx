"use client";

import { loadSiteConfig, useSponsorJigsaw, type SponsorJigsawPic } from "@/lib/siteConfig";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, mulberry32, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { addFontCss } from "../shared/fontLink";
import { gameName } from "@/lib/gameNames";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import {
  aspectOf,
  dailyPick,
  gridFor,
  makeCut,
  pictureById,
  pictures,
  type Mode,
  type Picture,
} from "./engine";
import { xmasCaption, xmasPictures } from "./xmasPictures";
import { jigStrings, type Where } from "./strings";
import { Table, type DropResult, type Snapshot } from "./table";
import s from "./jigsaw.module.css";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

/** The race puzzle as the table hands it out: a picture and a seed for its Medium cut. */
type RacePub = { pic: string; seed: number; total: number };

const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
/** Seconds per piece that earns three stars. */
const PACE: Record<Mode, number> = { easy: 6, medium: 7, hard: 8, daily: 7 };
const SAVE_MAIN = "gl-jig-save";
const SAVE_XMAS = "gl-jig-save-xmas";

type Save = {
  mode: Mode;
  day: string | null;
  pic: string;
  seed: number;
  snap: Snapshot;
  elapsed: number;
  moves: number;
  hints: number;
  ghost: boolean;
};

const fmt = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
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

const images = new Map<string, Promise<HTMLImageElement>>();
function loadImage(src: string) {
  let p = images.get(src);
  if (!p) {
    p = new Promise((res, rej) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => res(img);
      img.onerror = rej;
      img.src = src;
    });
    images.set(src, p);
  }
  return p;
}

function shuffled(n: number, seed: number) {
  const r = mulberry32(seed ^ 0x5bd1e995);
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A sponsor's jigsaw picture: a normal Picture plus the sponsor's caption and link. */
type SponsorPic = Picture & { title: string; url: string };
const toSponsorPic = (x: SponsorJigsawPic): SponsorPic => ({ id: `s-${x.id}`, src: x.src, thumb: x.src, aspect: "wide", title: x.title, url: x.url });

/**
 * Sponsor pictures once the site settings have loaded (waits at most 2.5 s; none in embeds or if they don't come),
 * and the one picked as the Daily Jigsaw for `day`, if any.
 */
async function sponsorPicsNow(embedded: boolean, day: string | null): Promise<{ pics: SponsorPic[]; daily: SponsorPic | null }> {
  if (embedded) return { pics: [], daily: null };
  const cfg = await Promise.race([loadSiteConfig(), new Promise<null>((ok) => setTimeout(() => ok(null), 2500))]);
  const list = cfg?.jigsaw ?? [];
  const pics = list.map(toSponsorPic);
  const d = day ? list.find((x) => x.dates?.includes(day)) : undefined;
  return { pics, daily: d ? toSponsorPic(d) : null };
}

/** The start card remembers the last difficulty picked. */
const PICK = "gl-jig-pick";

/**
 * The Gallery (Shoaib picked look B on the "Cozy game revamps" canvas, 20 Nov 2026): the puzzle builds inside a gilded frame
 * under a picture light on a teal gallery wall, a brass plaque names the picture and loose pieces wait on a velvet bench.
 * Its own frame: own bar, start card, end card and edge-to-edge full screen (the Cozy kit).
 * `xmas`: the Christmas Jigsaw page (classic Christmas paintings, own save, no Daily, no sponsor pictures).
 */

export function Jigsaw({ locale, xmas = false }: { locale: Locale; xmas?: boolean }) {
  const SAVE = xmas ? SAVE_XMAS : SAVE_MAIN;
  const pool = xmas ? xmasPictures : pictures;
  const c = chrome(locale);
  const t = jigStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setMode] = useState<Mode | "race">("easy");
  const race = mode === "race";
  const embedded = !!useEmbed();
  // sponsors' jigsaw pictures (admin portal → Sponsors), offered first; gamelake.com only
  const sponsorRaw = useSponsorJigsaw(!embedded && !xmas);
  const sponsorPics = useMemo<SponsorPic[]>(() => sponsorRaw.map(toSponsorPic), [sponsorRaw]);
  const sponsorRef = useRef<SponsorPic[]>([]);
  sponsorRef.current = sponsorPics;
  /** A built-in or sponsor picture by id (a sponsor picture that's gone falls back to a built-in one). */
  const findPic = useCallback((id: string): Picture => sponsorRef.current.find((x) => x.id === id) ?? pictureById(id), []);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const resend = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pic, setPic] = useState<Picture>(pool[0]);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [elapsed, setElapsed] = useState(0);
  const [moves, setMoves] = useState(0);
  const [placed, setPlaced] = useState(0);
  const [total, setTotal] = useState(0);
  const [hints, setHints] = useState(0);
  const [ghost, setGhost] = useState(true);
  const [edges, setEdges] = useState(false);
  const [picker, setPicker] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const table = useRef<Table | null>(null);
  // the game's own frame: the start card first, then the gallery under its own bar
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [diffPick, setDiffPick] = useState<Mode>("easy");
  const ctl = useCozy();
  const size = useBoxSize(wrap, phase === "play");
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const cur = useRef<{
    mode: Mode | "race";
    day: string | null;
    pic: string;
    seed: number;
  }>({ mode: "easy", day: null, pic: pool[0].id, seed: 1 });
  const loadId = useRef(0);
  const said = useRef({ frame: false, half: false });

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const fit = useCallback(() => {
    const tb = table.current;
    const { w, h } = sizeRef.current;
    if (!tb || !w || !h) return;
    const phone = w < 560;
    // the gallery's room under the bar, less the picture light above the frame and the plaque under it
    tb.resize(w, Math.max(phone ? 300 : 360, h - (phone ? 66 : 82)), phone);
  }, []);

  /** Cuts a picture and deals every piece into the tray (or restores a saved game). */
  const start = useCallback(
    async (m: Mode, picId: string | null, saved?: Save | null) => {
      const id = ++loadId.current;
      let p: Picture;
      let seed: number;
      const day = m === "daily" ? todayKey() : null;
      // a sponsor picture is needed (today's Daily may be one, or a saved game is on one): wait for the settings,
      // so a quick daily link or a reload never lands on the wrong picture
      const needSponsors = (m === "daily" && !saved) || saved?.pic.startsWith("s-");
      const sponsors: { pics: SponsorPic[]; daily: SponsorPic | null } = needSponsors
        ? await sponsorPicsNow(embedded, day)
        : { pics: sponsorRef.current, daily: null };
      if (id !== loadId.current) return;
      if (saved) {
        const savedPic = saved.pic;
        p = sponsors.pics.find((x) => x.id === savedPic) ?? findPic(savedPic);
        seed = saved.seed;
      } else if (m === "daily") {
        const d = dailyPick(day!);
        // on dates the admin picked, a sponsor picture is today's Daily Jigsaw (gamelake.com only); same cut
        p = sponsors.daily ?? d.pic;
        seed = d.seed;
      } else {
        const others = [...sponsorRef.current, ...pool].filter((x) => x.id !== cur.current.pic);
        p = picId
          ? findPic(picId)
          : others[Math.floor(Math.random() * others.length)];
        seed = Math.floor(Math.random() * 2 ** 31);
      }
      cur.current = { mode: m, day, pic: p.id, seed };
      setMode(m);
      setPic(p);
      setEnd(null);
      setPicker(false);
      setLesson(null);
      setStatus(saved && saved.moves > 0 ? "playing" : "ready");
      setElapsed(saved?.elapsed ?? 0);
      setMoves(saved?.moves ?? 0);
      setHints(saved?.hints ?? 0);
      setGhost(saved ? saved.ghost : m === "easy");
      setEdges(false);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
      const img = await loadImage(p.src).catch(() => null);
      if (!img || id !== loadId.current) return;
      const [cols, rows] = gridFor(m, p);
      const cut = makeCut(cols, rows, seed);
      if (!table.current) return;
      table.current.load(
        { img, aspect: aspectOf(p), cut },
        shuffled(cols * rows, seed),
        saved?.snap,
      );
      table.current.setGhost(saved ? saved.ghost : m === "easy");
      table.current.setEdgesOnly(false);
      table.current.setTeach(null);
      said.current = { frame: false, half: false };
      setTotal(cols * rows);
      setPlaced(table.current.placed);
      setReady(true);
      fit();
    },
    [c, t.hop.start, say, fit, findPic, embedded],
  );

  /** Race: nothing on the table until the round's picture is handed out; races are never saved. */
  const blankRace = useCallback(() => {
    loadId.current++;
    if (resend.current) clearTimeout(resend.current);
    cur.current = { ...cur.current, mode: "race" };
    setMode("race");
    setEnd(null);
    setPicker(false);
    setLesson(null);
    setStatus("won");
    setElapsed(0);
    setMoves(0);
    setHints(0);
    setPlaced(0);
    setTotal(0);
    setReady(false);
    setEdges(false);
    table.current?.setTeach(null);
    raceRound.current = 0;
    say("idle", t.race.intro);
  }, [say, t.race.intro]);

  /** Race: cut the table's picture the Medium way; pieces the table already counts start in place. */
  const startRace = useCallback(
    async (pub: RacePub, placedIds: number[], playing: boolean) => {
      const id = ++loadId.current;
      const p = pictureById(pub.pic);
      const [cols, rows] = gridFor("medium", p);
      cur.current = { mode: "race", day: null, pic: p.id, seed: pub.seed };
      setPic(p);
      setStatus(playing ? "playing" : "won");
      setMoves(0);
      setHints(0);
      setGhost(false);
      setEdges(false);
      setLesson(null);
      const img = await loadImage(p.src).catch(() => null);
      if (!img || id !== loadId.current || !table.current) return;
      const cut = makeCut(cols, rows, pub.seed);
      const n = cols * rows;
      const order = shuffled(n, pub.seed);
      const done = new Set(placedIds.filter((i) => i >= 0 && i < n));
      const snap: Snapshot | null = done.size
        ? {
            locked: Array.from({ length: n }, (_, i) => done.has(i)),
            group: new Array(n).fill(0),
            groups: {},
            tray: order.filter((i) => !done.has(i)),
          }
        : null;
      table.current.load({ img, aspect: aspectOf(p), cut }, order, snap);
      table.current.setGhost(false);
      table.current.setEdgesOnly(false);
      table.current.setTeach(null);
      said.current = { frame: false, half: false };
      setTotal(n);
      setPlaced(table.current.placed);
      setReady(true);
      fit();
    },
    [fit],
  );
  const beginRef = useRef({ start, blankRace });
  beginRef.current = { start, blankRace };

  // ---- race: same picture and cut for both; the table counts the pieces each player places --------
  const onReply = useRef<(d: unknown) => void>(() => {});
  const tbl = useTable({
    game: "jigsaw",
    locale,
    onNoOpponent: () => {
      void beginRef.current.start("medium", null);
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === tbl.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });
  const round = useOnlineRound({
    table: tbl,
    locale,
    game: "jigsaw",
    active: race,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(tbl, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const racePlaced = (view?.race?.mine as { placed?: number[] } | undefined)?.placed;
  /** Race: tell the table which pieces are in place now. */
  const report = useCallback(() => {
    const tb = table.current;
    if (!tb || cur.current.mode !== "race") return;
    const ids = tb.locked.flatMap((l, i) => (l ? [i] : []));
    if (ids.length) tbl.send({ t: "race", d: { placed: ids } });
  }, [tbl]);
  onReply.current = (d) => {
    // the table thought that was quicker than hands can place pieces: it counts them a moment later
    const r = d as { wait?: number };
    if (!race || typeof r.wait !== "number") return;
    if (resend.current) clearTimeout(resend.current);
    resend.current = setTimeout(report, Math.min(10000, Math.max(200, r.wait)));
  };
  // a new race round: the table's picture, cut the same way for both
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    setEnd(null);
    setElapsed(0);
    void startRace(racePub, racePlaced ?? [], view.status === "playing");
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // back after a dropped connection: send the pieces placed meanwhile
  const wasDown = useRef(false);
  useEffect(() => {
    if (!tbl.connected) wasDown.current = true;
    else if (wasDown.current && race) {
      wasDown.current = false;
      report();
    }
  }, [tbl.connected, race, report]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  useEffect(() => {
    if (race && view?.status === "over") {
      setStatus("won");
      if (resend.current) clearTimeout(resend.current);
    }
  }, [race, view?.status]);
  // left the table (or it closed): an empty table again for the next opponent
  useEffect(() => {
    if (race && tbl.phase !== "live" && raceRound.current !== 0) beginRef.current.blankRace();
  }, [race, tbl.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);

  // ---- drops: placing, joining, finishing ----
  const onDrop = useRef<(r: DropResult) => void>(() => {});
  onDrop.current = (r: DropResult) => {
    const tb = table.current;
    if (!tb || status === "won") return;
    const nMoves = r.toTray ? moves : moves + 1;
    if (!r.toTray) setMoves(nMoves);
    if (status === "ready" && !r.toTray) setStatus("playing");
    if (lesson || tb.teaching !== null) {
      // the lesson was about the last position; once you move, Hops stops talking about it
      setLesson(null);
      tb.setTeach(null);
      say("idle", t.hop.start);
    }
    if (r.toTray) {
      sfx.unflag();
      return;
    }
    const nPlaced = tb.placed;
    setPlaced(nPlaced);
    if (r.locked.length) {
      sfx.snap();
      haptic(r.locked.length > 1 ? [10, 30, 10] : 10);
      if (race) report();
      if (nPlaced === tb.count) {
        // a race is decided by the table once it has counted every piece
        if (race) say("happy", t.hop.last);
        else finish(nMoves);
        return;
      }
      const edgeIds = Array.from({ length: tb.count }, (_, i) => i).filter(
        (i) => tb.isEdge(i),
      );
      if (!said.current.frame && edgeIds.every((i) => tb.locked[i])) {
        said.current.frame = true;
        say("happy", t.hop.frame);
      } else if (nPlaced === tb.count - 1) say("nervous", t.hop.last);
      else if (!said.current.half && nPlaced >= tb.count / 2) {
        said.current.half = true;
        say("happy", t.hop.half);
      } else if (Math.random() < 0.35)
        say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
    } else if (r.joined) {
      sfx.flag();
      haptic(8);
      say("happy", t.hop.join);
    } else sfx.tap();
  };

  const finish = (nMoves: number) => {
    if (mode === "race") return;
    const tb = table.current!;
    setStatus("won");
    store(SAVE, null);
    const n = tb.count;
    const time = Math.max(1, elapsed);
    const par = n * PACE[mode];
    const extra = Math.max(0, nMoves - n);
    const total = Math.max(
      n * 5,
      Math.round(
        (n * 20 + Math.max(0, par * 2 - time) * 2 - extra * 2 - hints * 15) *
          MULT[mode],
      ),
    );
    const stars = time <= par && hints === 0 ? 3 : time <= par * 2 ? 2 : 1;
    const key = `gl-jig-best-${mode}`;
    const prev = store<number>(key);
    const newBest = prev === null || time < prev;
    if (newBest) store(key, time);
    if (mode === "daily") {
      store(`gl-jig-daily-${todayKey()}`, 1);
      setDailyDone(true);
    }
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won: true,
      score: total,
      difficulty: `jigsaw-${mode === "daily" ? "medium" : mode}`,
      daily: mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    say("win", "🧩🎉");
    setTimeout(() => {
      sfx.win();
      haptic([20, 40, 20, 40, 60]);
      particles.current?.fireworks();
    }, 300);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.solved,
          body: t.solvedBody,
          stars,
          cells: [
            { label: c.time, value: fmt(time) },
            { label: t.moves, value: String(nMoves) },
            { label: c.best, value: fmt(newBest ? time : (prev ?? time)) },
          ],
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          newBest,
          primary: {
            label: c.playAgain,
            onClick: () => void start(mode === "daily" ? "easy" : mode, null),
          },
          secondary:
            mode === "daily"
              ? undefined
              : { label: t.picture, onClick: () => setPicker(true) },
        }),
      1400,
    );
  };

  const onEffect = useRef<(x: number, y: number, k: "snap" | "join") => void>(
    () => {},
  );
  onEffect.current = (x, y, k) => {
    const cv = canvas.current;
    const st = stage.current;
    if (!cv || !st) return;
    const a = cv.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    const px = a.left - b.left + x;
    const py = a.top - b.top + y;
    if (k === "snap") {
      particles.current?.splash(px, py, 0.9);
      particles.current?.ripple(px, py, 46, "#ecd08a");
    } else particles.current?.ripple(px, py, 34);
  };

  // the table lives as long as the component
  useEffect(() => {
    const cv = canvas.current!;
    const tb = new Table(cv, {
      onPickup: () => {
        unlock();
        sfx.tap();
      },
      onDrop: (r) => onDrop.current(r),
      onEffect: (x, y, k) => onEffect.current(x, y, k),
    });
    table.current = tb;
    addFontCss("/fonts/cormorant.css");
    setProfile(loadProfile());
    setDailyDone(!!store(`gl-jig-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = xmas ? false : takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    const pk = store<Mode>(PICK);
    const pick: Mode = pk === "easy" || pk === "medium" || pk === "hard" ? pk : "easy";
    setDiffPick(sv && sv.snap && sv.mode !== "daily" ? sv.mode : pick);
    if (code) {
      setPhase("play");
      blankRace();
      void tbl.join(code.toUpperCase());
    } else if (sv && sv.snap && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      // a game in progress waits behind the start card; Play (or the Daily card) carries on with it
      void start(sv.mode, sv.pic, sv);
      if (deep) setPhase("play");
    } else {
      void start(deep ? "daily" : pick, null);
      if (deep) setPhase("play");
    }
    let debug = false;
    try {
      debug = localStorage.getItem("gl-debug") === "1";
    } catch {
      /* no storage */
    }
    const w = window as unknown as { __jigsaw?: unknown };
    if (debug)
      w.__jigsaw = {
        pieces: () => tb.debug(),
        tray: () => tb.debugTray(),
        reveal: (id: number) => tb.reveal(id),
      };
    return () => {
      tb.destroy();
      table.current = null;
      delete w.__jigsaw;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fit();
  }, [size, fit]);

  useEffect(() => {
    if (status !== "playing" || race) return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status, race]);

  // keep the game across visits
  useEffect(() => {
    const tb = table.current;
    if (!tb || !ready || status !== "playing" || race) return;
    const { mode: m, day, pic: pid, seed } = cur.current;
    if (m === "race") return;
    store<Save>(SAVE, {
      mode: m,
      day,
      pic: pid,
      seed,
      snap: tb.snapshot(),
      elapsed,
      moves,
      hints,
      ghost,
    });
  }, [elapsed, moves, placed, hints, ghost, status, ready, race]);

  const toggleGhost = () => {
    const v = !ghost;
    setGhost(v);
    table.current?.setGhost(v);
    sfx.tap();
  };
  const toggleEdges = () => {
    const v = !edges;
    setEdges(v);
    table.current?.setEdgesOnly(v);
    sfx.tap();
  };

  // "Teach me": pick the piece a good puzzler would place next and say why
  const teach = () => {
    const tb = table.current;
    if (!tb || status === "won" || !ready || race) return;
    unlock();
    const n = tb.count;
    const cols = tb.cols;
    const rows = tb.rows;
    const left = Array.from({ length: n }, (_, i) => i).filter(
      (i) => !tb.locked[i],
    );
    if (!left.length) return;
    const near = (i: number) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return [
        col > 0 ? i - 1 : -1,
        col < cols - 1 ? i + 1 : -1,
        row > 0 ? i - cols : -1,
        row < rows - 1 ? i + cols : -1,
      ].filter((q) => q >= 0 && tb.locked[q]).length;
    };
    const edgeLeft = left.filter((i) => tb.isEdge(i));
    let pick: number;
    let text: string;
    if (edgeLeft.length) {
      const corner = (i: number) => (tb.sides(i).length === 2 ? 1 : 0);
      // corners first, then edge pieces that grow the frame from what's already there
      pick = edgeLeft
        .slice()
        .sort(
          (a, b) =>
            corner(b) * 3 + near(b) - (corner(a) * 3 + near(a)) || a - b,
        )[0];
      const sides = tb.sides(pick);
      text = sides.length === 2 ? t.teach.corner : t.teach.edge(sides[0]);
    } else {
      pick = left.slice().sort((a, b) => near(b) - near(a) || a - b)[0];
      const col = tb.colours[pick] ?? { name: "blue" as const, light: 0.5 };
      const row = Math.floor(pick / cols);
      const where: Where =
        row < rows / 3 ? "top" : row >= (rows * 2) / 3 ? "bottom" : "middle";
      if (near(pick) >= 2) text = t.teach.next(col.name);
      else if (
        where === "top" &&
        (col.name === "blue" || col.name === "white" || col.name === "teal")
      )
        text = t.teach.sky;
      else text = t.teach.colour(col.name, where);
    }
    tb.setTeach(pick);
    if (!tb.edgesFilter && edges) setEdges(false);
    setHints((h) => h + 1);
    setLesson(text);
    say("think", text);
    sfx.flag();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const tb = table.current;
    if (!tb) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") tb.scrollTray(1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") tb.scrollTray(-1);
    else if (e.key === "g" && mode !== "hard") toggleGhost();
    else if (e.key === "e" && mode !== "hard") toggleEdges();
    else if (e.key === "t" || e.key === "h") teach();
    else return;
    e.preventDefault();
  };

  const aids = mode !== "hard";
  /** Race: the pieces stay out of reach (and out of sight) until the countdown is over. */
  const hideBoard = race && (counting || tbl.phase !== "live" || view?.status === "waiting");
  const z = COZY[locale];
  const raceOk = onlineMode(tbl, embedded, "race", o.race).length > 0;
  const modeLabel = race ? o.race : mode === "daily" ? c.dailyTitle(dailyNumber()) : c[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);
  const piecesOf = (m: Mode) => {
    const [cols, rows] = gridFor(m, pic);
    return cols * rows;
  };
  /** The picture's name for the plaque: a Christmas painting's caption, a sponsor's title, or the built-in picture's name. */
  const sponsorPic = "title" in pic ? (pic as SponsorPic) : null;
  const picName = xmasCaption(pic.id, locale) ?? sponsorPic?.title ?? t.pictureNames[pic.id.replace(/^j-/, "")] ?? "";
  const title = gameName("jigsaw", locale);

  /** Start card → the gallery: carries on with the game in progress when it's the one picked, else cuts a new picture. */
  const play = (m: Mode | "race") => {
    unlock();
    setPhase("play");
    if (m === "race") {
      tbl.setProblem(null);
      blankRace();
      return;
    }
    if (race) tbl.leave();
    const keep = cur.current.mode === m && status !== "won" && (m !== "daily" || cur.current.day === todayKey());
    if (!keep) void start(m, null);
  };
  const toMenu = () => {
    if (race) {
      tbl.leave();
      void start(diffPick, null);
    }
    setPicker(false);
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);

  // a link from Together (`?play=…`) skips the start card and opens the Challenge (race) step
  useEffect(() => {
    if (phase !== "menu" || !tbl.available || embedded) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tbl.available]);

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={xmas ? "🎄" : c.dailyTitle(dailyNumber())}
      title={title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          <i className={s.heroLight} />
          <div className={s.heroFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
            <img src={pic.thumb} alt="" decoding="async" />
          </div>
        </div>
      }
      diffs={(["easy", "medium", "hard"] as const).map((m) => ({ id: m, label: c[m], sub: `${piecesOf(m)} ${t.pieces.toLowerCase()}` }))}
      diff={diffPick}
      onDiff={(id) => {
        setDiffPick(id as Mode);
        store(PICK, id);
        sfx.tap();
      }}
      cards={[
        ...(xmas
          ? []
          : [
              {
                id: "daily",
                icon: <Icon d={ICONS.cal} />,
                title: z.daily,
                sub: z.dailySub,
                badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
                onClick: () => play("daily"),
              },
            ]),
        ...(raceOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: z.challengeSub, badge: z.online, onClick: () => play("race") }] : []),
      ]}
      onPlay={() => play(diffPick)}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="jigsaw"
      sceneGame="jigsawGallery"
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
      end={end}
      endSkin={endSkin}
      lesson={lesson}
      teach={!race && phase === "play" ? { onClick: teach, disabled: status === "won" || !ready } : null}
      help={race ? t.race.help : t.help}
      overlay={
        race ? (
          !end && tbl.phase !== "live" ? (
            <OnlineOverlay table={tbl} locale={locale} game="jigsaw" look={cz.online} />
          ) : !end ? (
            <RaceCountdown table={tbl} locale={locale} game="jigsaw" />
          ) : null
        ) : picker && (
          <div className={s.picker} role="dialog" aria-label={t.pickTitle}>
            <div className={s.pickerCard}>
              <div className={s.pickerHead}>
                <h2>{t.pickTitle}</h2>
                <button
                  type="button"
                  className={s.close}
                  onClick={() => setPicker(false)}
                  aria-label={t.close}
                >
                  ✕
                </button>
              </div>
              <div className={s.thumbs}>
                {sponsorPics.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`${s.thumb} ${s.thumbSponsor}`}
                    aria-pressed={p.id === pic.id}
                    aria-label={p.title}
                    title={p.title}
                    onClick={() => {
                      setPhase("play");
                      void start(mode === "daily" ? "easy" : mode, p.id);
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
                    <img src={p.thumb} alt={p.title} loading="lazy" decoding="async" />
                  </button>
                ))}
                {pool.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={s.thumb}
                    aria-pressed={p.id === pic.id}
                    aria-label={t.pictureN(i + 1)}
                    onClick={() => {
                      setPhase("play");
                      void start(mode === "daily" ? "easy" : mode, p.id);
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
                    <img src={p.thumb} alt={xmasCaption(p.id, locale) ?? t.pictureNames[p.id.replace(/^j-/, "")] ?? ""} title={xmasCaption(p.id, locale) ?? undefined} loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      }
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={title}
          mode={phase === "play" ? (race ? o.race : `${modeLabel} · ${total || piecesOf(mode === "daily" ? "medium" : (mode as Mode))}`) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={c.time} value={fmt(elapsed)} />
                <CozyStat label={t.pieces} value={`${placed}/${total}`} />
                {!race && <CozyStat label={t.moves} value={moves} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" && (
          <div className={cz.body}>
            {startCard()}
          </div>
        )}
        {/* the gallery stays mounted behind the start card: the table (and a game in progress) lives on its canvas */}
        <>
            <div ref={wrap} className={`${cz.body} ${s.wrap}`} hidden={phase === "menu"}>
              <i className={s.light} aria-hidden="true" />
              <canvas
                ref={canvas}
                className={s.table}
                style={
                  race && !ready
                    ? { visibility: "hidden", position: "absolute" }
                    : hideBoard
                      ? { filter: "blur(10px)", pointerEvents: "none" }
                      : undefined
                }
                aria-hidden={hideBoard || undefined}
                tabIndex={0}
                aria-label={`${gameName("jigsaw", locale)} · ${t.pieces}: ${placed}/${total}`}
                onKeyDown={onKey}
              />
              {!ready && <div className={s.loading} />}
              {ready && !race && picName && (
                <div className={s.plaque}>
                  <b>
                    {sponsorPic?.url ? (
                      <a href={sponsorPic.url} target="_blank" rel="sponsored noopener">
                        {picName}
                      </a>
                    ) : (
                      picName
                    )}
                  </b>
                  <small>
                    {total} {t.pieces.toLowerCase()}
                  </small>
                </div>
              )}
            </div>
            <div className={cz.dock} hidden={phase === "menu"}>
              {race && <RaceStrip table={tbl} locale={locale} />}
              <div className={cz.btnRow}>
                {aids && (
                  <button type="button" className={cz.btn} data-on={ghost || undefined} aria-pressed={ghost} onClick={toggleGhost} data-act="ghost">
                    <EyeIcon />
                    {t.ghost}
                  </button>
                )}
                {aids && (
                  <button type="button" className={cz.btn} data-on={edges || undefined} aria-pressed={edges} onClick={toggleEdges} data-act="edges">
                    <EdgeIcon />
                    {t.edges}
                  </button>
                )}
                {mode !== "daily" && !race && (
                  <button type="button" className={cz.btn} onClick={() => setPicker(true)} data-act="picture">
                    <PictureIcon />
                    {t.picture}
                  </button>
                )}
              </div>
              {race && <OnlineBar table={tbl} locale={locale} showTurn={false} />}
            </div>
        </>
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** Button icons: Ghost (an eye), Edges (a frame of four edge pieces), Picture. */
const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const PictureIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 16l5-5 4 4 3-3 6 6" />
  </svg>
);
const EdgeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="2" />
  </svg>
);

