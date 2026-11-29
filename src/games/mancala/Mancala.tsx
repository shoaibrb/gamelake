"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, tone, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { isDailyDone, takeDailyLink, todayKey } from "../shared/dailies";
import sh from "../shared/shell.module.css";
import {
  botMove,
  dailyPuzzle,
  firstPit,
  isStore,
  legalMoves,
  other,
  ownerOf,
  perfectMove,
  pitNo,
  sow,
  start,
  storeOf,
  teach,
  winner,
  type Board,
  type Capture,
  type Lesson,
  type Level,
  type Puzzle,
  type Side,
  type Step,
  type Sweep,
} from "./engine";
import { mcStrings } from "./strings";
import s from "./mancala.module.css";

type Mode = AnyVsMode | "daily";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** What the table server sends (see tables/src/plugins/mancala.ts). */
type OnlineGame = {
  board: Board;
  n: number;
  last: {
    side: Side;
    pit: number;
    from: Board;
    extra: boolean;
    capture: Capture | null;
    sweep: Sweep[];
  } | null;
};

/** One picture of the board while stones are moving. */
type Frame = {
  board: Board;
  /** Stones still in the hand, hovering over the pit they were just dropped into. */
  hand: { at: number; n: number } | null;
  /** The pit that just got a stone (its newest stone drops in). */
  drop: { at: number; key: number } | null;
  /** Pits glowing for a capture or the final sweep. */
  hot: number[];
};

/* ---------------- Board geometry (percent of the board box) ---------------- */

const COL0 = 14.2;
const COLW = (85.8 - COL0) / 6;
type Slot = {
  x: number;
  y: number;
  w: number;
  h: number;
  store: boolean;
  top: boolean;
};

/** Where pit or store `i` sits when side `me` is at the bottom. */
function slot(i: number, me: Side): Slot {
  if (isStore(i)) {
    const right = ownerOf(i) === me;
    return {
      x: right ? 92.8 : 7.2,
      y: 50,
      w: 10.6,
      h: 80,
      store: true,
      top: !right,
    };
  }
  const mine = ownerOf(i) === me;
  const col = mine ? pitNo(i) : 5 - pitNo(i);
  return {
    x: COL0 + COLW * (col + 0.5),
    y: mine ? 72 : 28,
    // round bowls: the board is 100 × 40, so a pit's height in % is its width ÷ 0.4
    w: COLW * 0.9,
    h: (COLW * 0.9) / 0.4,
    store: false,
    top: !mine,
  };
}

/** Pebble k's spot inside its bowl (0–100 both ways), the same no matter how many stones there are. */
function spot(k: number, store: boolean): { x: number; y: number } {
  const cap = store ? 52 : 22;
  const j = k % cap;
  const lap = Math.floor(k / cap);
  const r = (store ? 0.128 : 0.19) * Math.sqrt(j) + (lap ? 0.06 : 0);
  const a = j * 2.39996 + lap * 1.1;
  const jitter = ((j * 37) % 11) / 110;
  return {
    x: 50 + (r + jitter * 0.4) * 46 * Math.cos(a),
    y: 50 + (r + jitter * 0.4) * (store ? 47 : 44) * Math.sin(a) - lap * 4,
  };
}

/** Glass stones in three colours (Shoaib, 21 Nov 2026: "2-3 colours are enough"): amber, sea-glass teal, pearl. */
const STONES = ["#e9a23b", "#3fa9a1", "#efe4d0"];

export function Mancala({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = mcStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("easy");
  const [board, setBoard] = useState<Board>(start);
  const [turn, setTurn] = useState<Side>(0);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [frame, setFrame] = useState<Frame | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [lastPit, setLastPit] = useState<number | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  /** Bumped on every new game so stale timers and bot replies are ignored. */
  const gen = useRef(0);
  const moveNo = useRef(0);
  const dropKey = useRef(0);
  /** "Teach me" was used this game: it's practice. */
  const coached = useRef(false);
  const reduced = useRef(false);
  /** Today's puzzle, kept so "Try again" restarts it at once. */
  const puzzleCache = useRef<{ day: string; p: Puzzle } | null>(null);
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const table = useTable({
    game: "mancala",
    locale,
    onNoOpponent: () => {
      reset("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const later = (fn: () => void, ms: number) => {
    const g = gen.current;
    setTimeout(() => {
      if (gen.current === g) fn();
    }, ms);
  };

  /** Run the bot, the coach or the puzzle maker off the main thread when we can. */
  const ask = <R,>(
    msg: Record<string, unknown>,
    fallback: () => R,
  ): Promise<R> => {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w) return new Promise((res) => setTimeout(() => res(fallback()), 30));
    return new Promise((res) => {
      const onMsg = (e: MessageEvent<{ id: number; result: R }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.result);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, ...msg });
    });
  };

  const reset = useCallback(
    (m: Mode) => {
      gen.current++;
      moveNo.current = 0;
      coached.current = false;
      setMode(m);
      setTurn(0);
      setBusy(false);
      setOver(false);
      setFrame(null);
      setLesson(null);
      setEnd(null);
      setLastPit(null);
      setTally(readTally(`mancala-${m === "daily" ? "easy" : m}`));
      if (m === "daily") {
        setBusy(true);
        setBoard(start().map(() => 0));
        say("think", pick(v.hop.think));
        const g = gen.current;
        const day = todayKey();
        const cached =
          puzzleCache.current?.day === day ? puzzleCache.current.p : null;
        const made = cached
          ? Promise.resolve(cached)
          : ask<Puzzle>({ kind: "daily", day }, () => dailyPuzzle(day));
        void made.then((p) => {
          if (gen.current !== g) return;
          puzzleCache.current = { day, p };
          setPuzzle(p);
          setBoard(p.board);
          setBusy(false);
          say("idle", t.daily.intro);
        });
        return;
      }
      setBoard(start());
      say(
        "idle",
        m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle),
      );
    },
    [say, v, o, t],
  );

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "mancala"));
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("mancala-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) reset("daily");
    else setTally(readTally("mancala-easy"));
    return () => worker.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- online state ----------------------------------------------------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "mancala",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("mancala-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const g = view?.g as OnlineGame | undefined;
  /** The side shown along the bottom: yours. */
  const me: Side = online && view?.you === 1 ? 1 : 0;
  const base: Board = online
    ? g?.board?.length === 14
      ? g.board
      : start()
    : board;
  const shown = frame?.board ?? base;
  const shownTurn: Side = online ? (view?.turn === 1 ? 1 : 0) : turn;
  const shownOver = online ? view?.status !== "playing" : over;

  /** Pixel centre of pit or store `i` inside the stage, for particles. */
  const pointOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const sl = slot(i, me);
    return {
      x: b.left - st.left + (sl.x / 100) * b.width,
      y: b.top - st.top + (sl.y / 100) * b.height,
    };
  };

  /**
   * Sow pit `pit` for `side` on screen, stone by stone, then show the capture and the sweep.
   * `st` is the engine's result for that move; `done` runs once the stones have settled.
   */
  const animate = (
    from: Board,
    side: Side,
    pit: number,
    st: Step,
    done: () => void,
  ) => {
    const n = from[pit];
    const fast = reduced.current;
    const step = fast ? 45 : n <= 5 ? 250 : n <= 10 ? 190 : 140;
    const b = from.slice();
    b[pit] = 0;
    setLastPit(pit);
    setLesson(null);
    setFrame({ board: b.slice(), hand: { at: pit, n }, drop: null, hot: [] });
    sfx.tap();
    haptic(8);
    st.path.forEach((at, k) => {
      later(
        () => {
          b[at]++;
          dropKey.current++;
          setFrame({
            board: b.slice(),
            hand: k < n - 1 ? { at, n: n - k - 1 } : null,
            drop: { at, key: dropKey.current },
            hot: [],
          });
          if (isStore(at))
            tone(880 + k * 18, 0.07, {
              type: "triangle",
              vol: 0.1,
              slide: 1.5,
            });
          else
            tone(420 + Math.min(k, 14) * 28, 0.06, {
              type: "sine",
              vol: 0.12,
              slide: 1.7,
            });
          if (!fast && k < 24) {
            const p = pointOf(at);
            particles.current?.ripple(
              p.x,
              p.y,
              14,
              "#bff4ff",
            );
          }
        },
        step * (k + 1),
      );
    });
    let tEnd = step * (st.path.length + 1);
    if (st.extra) {
      later(
        () => {
          const p = pointOf(storeOf(side));
          sfx.flag();
          haptic([10, 30, 10]);
          if (!fast) particles.current?.burst(p.x, p.y);
        },
        tEnd - step / 2,
      );
    }
    if (st.capture) {
      const cap = st.capture;
      later(() => {
        setFrame({
          board: b.slice(),
          hand: null,
          drop: null,
          hot: [cap.pit, cap.opp],
        });
        sfx.unflag();
      }, tEnd);
      tEnd += fast ? 120 : 520;
      later(() => {
        b[storeOf(side)] += b[cap.pit] + b[cap.opp];
        b[cap.pit] = 0;
        b[cap.opp] = 0;
        setFrame({
          board: b.slice(),
          hand: null,
          drop: { at: storeOf(side), key: ++dropKey.current },
          hot: [storeOf(side)],
        });
        sfx.cascade(cap.n * 3);
        haptic(25);
        const p = pointOf(storeOf(side));
        if (!fast)
          particles.current?.splash(p.x, p.y, 1 + Math.min(cap.n, 10) / 10);
      }, tEnd);
      tEnd += fast ? 120 : 420;
    }
    if (st.sweep.length) {
      later(() => {
        setFrame({
          board: b.slice(),
          hand: null,
          drop: null,
          hot: st.sweep.flatMap((w) => w.pits),
        });
      }, tEnd);
      tEnd += fast ? 120 : 600;
      later(() => {
        for (const w of st.sweep) {
          for (const p of w.pits) b[p] = 0;
          b[storeOf(w.side)] += w.n;
        }
        setFrame({
          board: b.slice(),
          hand: null,
          drop: null,
          hot: st.sweep.map((w) => storeOf(w.side)),
        });
        sfx.cascade(20);
      }, tEnd);
      tEnd += fast ? 120 : 500;
    }
    later(
      () => {
        setFrame(null);
        done();
      },
      tEnd + (fast ? 0 : 120),
    );
  };

  // ---- local play --------------------------------------------------------------------------------
  const finish = (b: Board) => {
    setOver(true);
    setBusy(false);
    const w = winner(b);
    const two = mode === "2p";
    const daily = mode === "daily";
    const practice = coached.current;
    const result: "won" | "lost" | "draw" =
      w === "draw" ? "draw" : w === 0 || two ? "won" : "lost";
    let res: {
      profile: Profile;
      xp: number;
      hats: EndCard["hats"];
      leveled: boolean;
      tally: Tally;
    };
    if (daily) {
      const p = profile ?? loadProfile();
      const won = w === 0;
      const r = recordGame(p, {
        won,
        score: won ? 600 + (b[6] - b[13]) * 20 : 0,
        difficulty: "mancala-daily",
        daily: won && !practice ? todayKey() : null,
        practice,
      });
      if (won && !practice) setDailyDone(true);
      res = {
        profile: { ...p },
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        tally,
      };
    } else
      res = finishVs("mancala", mode as AnyVsMode, result, profile, practice);
    setProfile(res.profile);
    setTally(res.tally);
    const humanWon = two ? w !== "draw" : w === 0;
    if (humanWon) {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (daily) say("lost", t.daily.won);
      else if (!two) say("lost", pick(v.hop.lost));
      else say("happy", w === 0 ? v.p1Wins : v.p2Wins);
    } else if (result === "lost") {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", daily ? t.daily.lost : pick(v.hop.win));
    } else say("think", v.drawBody);
    const title =
      w === "draw"
        ? v.draw
        : two
          ? w === 0
            ? v.p1Wins
            : v.p2Wins
          : daily
            ? w === 0
              ? t.daily.won
              : v.hopWins
            : w === 0
              ? v.youWin
              : v.hopWins;
    const body = practice
      ? t.teach.practice
      : daily
        ? w === 0
          ? undefined
          : t.daily.lost
        : w === "draw"
          ? v.drawBody
          : two
            ? undefined
            : w === 0
              ? v.winBody
              : v.loseBody;
    later(
      () =>
        setEnd({
          result:
            daily && w !== 0 ? "lost" : result === "draw" ? "draw" : result,
          title,
          body,
          cells: [
            { label: two ? t.p1 : t.you, value: String(b[6]) },
            { label: two ? t.p2 : "Hops", value: String(b[13]) },
            ...(daily ? [] : [{ label: v.wins, value: String(res.tally.w) }]),
          ],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          primary:
            daily && w !== 0
              ? { label: t.daily.retry, onClick: () => reset("daily") }
              : {
                  label: c.playAgain,
                  onClick: () => reset(daily ? "medium" : mode),
                },
          secondary:
            daily && w !== 0
              ? { label: c.newGame, onClick: () => reset("medium") }
              : undefined,
        }),
      1400,
    );
  };

  /** What Hops says after a move, and whose turn it is now. */
  const narrate = (st: Step, side: Side) => {
    const two = mode === "2p";
    const player = (side + 1) as 1 | 2;
    if (st.capture) {
      if (two) say("happy", t.playerCapture(player, st.capture.n));
      else if (side === 0)
        say(
          "nervous",
          `${t.youCapture(st.capture.n)} ${pick(t.quips.yourCapture)}`,
        );
      else say("happy", t.hopCapture(st.capture.n));
    } else if (st.extra) {
      if (two) say("happy", t.playerAgain(player));
      else if (side === 0) say("nervous", t.youAgain);
      else say("happy", t.hopAgain);
    }
  };

  const play = (b: Board, side: Side, pit: number) => {
    const st = sow(b, side, pit);
    moveNo.current++;
    setBusy(true);
    if (mode !== "2p" && side === 0 && b[pit] >= 10)
      say("nervous", pick(t.quips.bigSow));
    animate(b, side, pit, st, () => {
      setBoard(st.board);
      setTurn(st.next);
      if (st.sweep.length) say("think", t.sweep);
      if (st.over) {
        later(() => finish(st.board), st.sweep.length ? 900 : 200);
        return;
      }
      narrate(st, side);
      if (mode === "2p") {
        setBusy(false);
        if (!st.extra && !st.capture)
          say("idle", st.next === 0 ? v.p1Turn : v.p2Turn);
      } else if (st.next === 1)
        later(() => hopTurn(st.board), st.extra || st.capture ? 900 : 250);
      else {
        setBusy(false);
        if (!st.extra && !st.capture) say("idle", v.yourTurn);
      }
    });
  };

  const hopTurn = (b: Board) => {
    setBusy(true);
    if (Math.random() < 0.6) say("think", pick(v.hop.think));
    const t0 = Date.now();
    const gg = gen.current;
    const daily = mode === "daily";
    const pending = daily
      ? ask<number>({ kind: "perfect", board: b, who: 1 }, () =>
          perfectMove(b, 1),
        )
      : ask<number>(
          { kind: "bot", board: b, who: 1, level: mode as Level },
          () => botMove(b, 1, mode as Level),
        );
    void pending.then((m) => {
      if (gen.current !== gg || m < 0) return;
      later(
        () => play(b, 1, m),
        Math.max(0, 450 + Math.random() * 300 - (Date.now() - t0)),
      );
    });
  };

  // ---- online: the table server owns the board; replay each move it sends -----------------------
  const seenMove = useRef<string | null>(null);
  useEffect(() => {
    if (!online || !g || !view) return;
    const key = `${view.round}:${g.n}`;
    if (key === seenMove.current) return;
    const first =
      seenMove.current === null ||
      !seenMove.current.startsWith(`${view.round}:`);
    seenMove.current = key;
    const last = g.last;
    if (!last || (first && g.n > 1)) {
      // joined mid-game or a fresh round: just show the board
      setFrame(null);
      return;
    }
    gen.current++;
    const st = sow(last.from, last.side, last.pit);
    animate(last.from, last.side, last.pit, st, () => {
      if (view.status !== "playing") return;
      const theirs = last.side !== me;
      const foe = round.nameOf(view.you === 0 ? 1 : 0);
      if (st.capture)
        say(
          theirs ? "nervous" : "happy",
          theirs
            ? t.theyCapture(foe, st.capture.n)
            : t.youCapture(st.capture.n),
        );
      else if (st.extra)
        say(theirs ? "think" : "happy", theirs ? t.theyAgain(foe) : t.youAgain);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.n, view?.round]);

  const canPlay =
    !frame &&
    (online ? round.myTurn : !over && !busy && (mode === "2p" || turn === 0));
  const moves = useMemo(
    () => (canPlay ? new Set(legalMoves(shown, shownTurn)) : new Set<number>()),
    [canPlay, shown, shownTurn],
  );

  const tap = (i: number) => {
    unlock();
    if (!canPlay || !moves.has(i)) return;
    if (online) {
      table.send({ t: "move", m: { pit: i } });
      return;
    }
    play(board, turn, i);
  };

  // keys 1–6 pick your pits from the left
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = Number(e.key);
      if (!(k >= 1 && k <= 6)) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const side = online ? me : turn;
      const i = firstPit(side) + (side === me ? k - 1 : 6 - k);
      if (moves.has(i)) {
        e.preventDefault();
        tap(i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const foe = mode === "2p" ? t.foe2p : "Hops";
  const lessonText = (l: Lesson) => {
    const x = t.teach;
    switch (l.kind) {
      case "extra":
        return x.extra;
      case "chain":
        return x.chain;
      case "capture":
        return x.capture(l.n);
      case "protect":
        return x.protect(l.n, foe);
      case "block":
        return x.block(l.n, foe);
      case "finish":
        return x.finish(l.n);
      case "setup":
        return x.setup;
      case "safe":
        return x.safe(foe);
      default:
        return x.keep(foe);
    }
  };

  const useTeach = () => {
    unlock();
    if (!canPlay || online) return;
    const gg = gen.current;
    const at = moveNo.current;
    const b = board;
    const who = turn;
    void ask<Lesson | null>({ kind: "teach", board: b, who }, () =>
      teach(b, who),
    ).then((l) => {
      if (!l || gen.current !== gg || moveNo.current !== at) return;
      coached.current = true;
      const text = lessonText(l);
      setLesson({ ...l, text });
      say("think", text);
      sfx.flag();
    });
  };

  const modes: {
    id: string;
    label: string;
    daily?: boolean;
    done?: boolean;
  }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    { id: "daily", label: c.daily, daily: true, done: dailyDone },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const nameOfSide = (sd: Side) =>
    online && view
      ? sd === me
        ? t.you
        : round.nameOf(view.you === 0 ? 1 : 0)
      : mode === "2p"
        ? sd === 0
          ? t.p1
          : t.p2
        : sd === 0
          ? t.you
          : "Hops";
  const turnName = online
    ? view?.status === "playing"
      ? view.turn === view.you
        ? v.yourTurn
        : o.theirTurn(round.nameOf(view.turn))
      : ""
    : mode === "2p"
      ? turn === 0
        ? v.p1Turn
        : v.p2Turn
      : turn === 0
        ? v.yourTurn
        : v.hopTurn;

  const palette = STONES;
  const hotSet = new Set(frame?.hot ?? []);
  const cells = Array.from({ length: 14 }, (_, i) => i);
  const handSlot = frame?.hand ? slot(frame.hand.at, me) : null;

  /** Online plates: seat n plays side n; the stones are shared, so each plate shows its store instead of a piece. */
  const noPiece = () => null;
  const storeCount = (seat: number) => <b>{shown[storeOf(seat as Side)]}</b>;

  return (
    <GameShell
      locale={locale}
      room={{ id: "mancala", title: gameName("mancala", locale), board: true }}
      scene="chess"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenMove.current = null;
        reset(m as Mode);
      }}
      stats={
        online ? (
          <span className="sr-only" aria-live="polite">
            {shownOver ? "" : turnName}
          </span>
        ) : (
        <>
          <span className="sr-only" aria-live="polite">
            {shownOver ? "" : turnName}
          </span>
          {([me, other(me)] as Side[]).map((sd) => (
            <Stat key={sd} label={`${nameOfSide(sd)}: ${shown[storeOf(sd)]}`}>
              <span
                className={`${s.chip} ${!shownOver && shownTurn === sd ? s.chipOn : ""}`}
              >
                <span className={s.chipName}>{nameOfSide(sd)}</span>
                <b>{shown[storeOf(sd)]}</b>
              </span>
            </Stat>
          ))}
          {mode !== "daily" && (
            <span className={s.tally}>
              <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
                <span className={sh.score3}>
                  <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
                </span>
              </Stat>
            </span>
          )}
        </>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !canPlay } : null}
      overlay={
        online && !end ? (
          <OnlineOverlay table={table} locale={locale} game="mancala" />
        ) : undefined
      }
      below={
        online ? (
          <OnlineBar
            table={table}
            locale={locale}
            colors={["#F0B44A", "#3FA9A1"]}
            plates
          />
        ) : (
          <div className={sh.controls}>
                        <button data-newgame
              type="button"
              className={sh.btn}
              onClick={() => reset(mode)}
            >
              {mode === "daily" ? t.daily.retry : c.newGame}
            </button>
          </div>
        )
      }
    >
      <div className={`${s.wrap} ${online && table.phase === "live" ? s.withPlates : ""}`}>
        <PlateStack on={online && table.phase === "live"} top={<SeatPlates className={s.plates} table={table} locale={locale} colors={["#F0B44A", "#3FA9A1"]} who="them" piece={noPiece} stat={storeCount} />} bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={["#F0B44A", "#3FA9A1"]} who="me" piece={noPiece} stat={storeCount} />}>
        <div
          ref={boardRef}
          className={s.board}
          role="group"
          aria-label={puzzle && mode === "daily" ? t.daily.title : "Mancala"}
        >
          <svg
            className={s.carving}
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M14 20 H86"
              stroke="currentColor"
              strokeWidth="0.35"
              strokeDasharray="0.6 1.4"
              fill="none"
            />
          </svg>
          {cells.map((i) => {
            const sl = slot(i, me);
            const n = shown[i];
            const legal = moves.has(i);
            const taught = !online && lesson?.pit === i;
            const marked = !online && lesson?.mark === i;
            const drop = frame?.drop?.at === i ? frame.drop.key : null;
            const shownStones = Math.min(n, sl.store ? 60 : 24);
            const label = sl.store
              ? t.store(nameOfSide(ownerOf(i)), n)
              : `${nameOfSide(ownerOf(i))} · ${t.pitLabel(pitNo(i) + 1, n)}`;
            return (
              <button
                key={i}
                type="button"
                className={`${s.bowl} ${sl.store ? s.store : s.pit} ${sl.top ? s.top : s.bottom} ${legal ? s.legal : ""} ${hotSet.has(i) ? s.hot : ""} ${taught ? s.teachGo : ""} ${marked ? s.teachMark : ""} ${lastPit === i && !frame ? s.last : ""} ${!shownOver && sl.store && shownTurn === ownerOf(i) ? s.storeOn : ""}`}
                style={
                  {
                    left: `${sl.x - sl.w / 2}%`,
                    top: `${sl.y - sl.h / 2}%`,
                    width: `${sl.w}%`,
                    height: `${sl.h}%`,
                  } as CSSProperties
                }
                onClick={() => tap(i)}
                aria-label={label}
                aria-disabled={!legal}
                tabIndex={sl.store ? -1 : undefined}
              >
                <span className={s.stones} aria-hidden="true">
                  {Array.from({ length: shownStones }, (_, k) => {
                    const p = spot(k, sl.store);
                    const isNew = drop !== null && k === shownStones - 1;
                    return (
                      <span
                        key={isNew ? `n${drop}` : k}
                        className={`${s.stone} ${isNew ? s.dropIn : ""}`}
                        style={
                          {
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            "--c": palette[(i * 7 + k * 3) % palette.length],
                            zIndex: k,
                          } as CSSProperties
                        }
                      />
                    );
                  })}
                </span>
                <span
                  className={`${s.count} ${n === 0 ? s.zero : ""}`}
                  aria-hidden="true"
                >
                  {n}
                </span>
              </button>
            );
          })}
          {frame?.hand && handSlot && (
            <span
              className={s.hand}
              style={{
                left: `${handSlot.x}%`,
                top: `${handSlot.y - handSlot.h / 2 - (handSlot.top ? 2 : 6)}%`,
              }}
              aria-hidden="true"
            >
              {frame.hand.n}
            </span>
          )}
        </div>
        {!online && (mode === "2p" || mode === "daily") && (
          <p className={s.sideNote} aria-hidden="true">
            {mode === "daily" ? t.daily.title : `${t.p2} ↑ · ${t.p1} ↓`}
          </p>
        )}
        </PlateStack>
      </div>
      {online && (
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
