"use client";

import { gameName } from "@/lib/gameNames";
import { GameShell } from "../shared/GameShell";
import { HopChip } from "../shared/HopChip";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import {
  loadProfile,
  noteTeach,
  recordGame,
  type Hat,
  type Profile,
} from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import {
  configs,
  dailyBoard,
  dailyNumber,
  emptyBoard,
  neighbors,
  flagsPlaced,
  teach,
  type Lesson,
  reveal,
  safeLeft,
  todayKey,
  toggleFlag,
  type Board,
  type Difficulty,
} from "./engine";
import { msStrings } from "./strings";
import s from "./minesweeper.module.css";
import m from "./arcade.module.css";
import { isDailyDone, takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import type { EndCard } from "../shared/GameShell";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

const LONG_PRESS_MS = 420;
const COMBO_WINDOW_MS = 2600;
const DIFF_MULT: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 4 };

type Mode = Difficulty | "daily" | "race";
/** The race lake as the table sends it: its size and how many pufferfish, never where they are. */
type RacePub = { rows: number; cols: number; mines: number };
/** This seat's squares the table has opened ([square, number]), and the mine it hit. */
type RaceMine = { cells: [number, number][]; boom?: number };

/** The race board as this player knows it: no mines, only what the table has opened. */
function raceBoard(pub: RacePub, cells: [number, number][] = []): Board {
  const b = emptyBoard(pub);
  for (const [i, n] of cells) b.cells[i] = { ...b.cells[i], open: true, adj: n };
  return { ...b, status: "playing" };
}

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

function pick<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function readBest(k: string): number | null {
  try {
    const v = localStorage.getItem(`gl-ms-best-${k}`);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

function writeBest(k: string, sec: number) {
  try {
    localStorage.setItem(`gl-ms-best-${k}`, String(sec));
  } catch {
    /* storage unavailable */
  }
}

type Popup = { id: number; x: number; y: number; text: string; big: boolean };
type EndInfo = {
  xp: number;
  hats: Hat[];
  leveled: boolean;
  stars: number;
  bestScore: boolean;
};

export function Minesweeper({ locale }: { locale: Locale }) {
  const t = msStrings[locale];
  const o = onlineStrings[locale];
  const [mode, setModeState] = useState<Mode>("easy");
  const diff: Difficulty = mode === "daily" || mode === "race" ? "medium" : mode;
  const race = mode === "race";
  const embedded = !!useEmbed();
  const [board, setBoard] = useState<Board>(() => emptyBoard(configs.easy));
  const [tapMode, setTapMode] = useState<"dig" | "flag">("dig");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.idle[0]);
  const [elapsed, setElapsed] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [delays, setDelays] = useState<Record<number, number>>({});
  const [boom, setBoom] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [focus, setFocus] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [ring, setRing] = useState(true);
  const [ringFlash, setRingFlash] = useState(false);
  // the square being held down (the flag ring fills round it)
  const [hold, setHold] = useState<number | null>(null);
  // the board's size from the room it has, and whether it lies on its side (computers)
  const fieldRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ cell: number; turned: boolean } | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [popups, setPopups] = useState<Popup[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [endInfo, setEndInfo] = useState<EndInfo | null>(null);
  const [dailyDone, setDailyDone] = useState(false);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const press = useRef<{
    timer: ReturnType<typeof setTimeout> | null;
    fired: boolean;
    x: number;
    y: number;
    id: number;
  }>({ timer: null, fired: false, x: 0, y: 0, id: -1 });
  const started = useRef<number | null>(null);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastReveal = useRef(0);
  const popupId = useRef(0);
  const scoreRef = useRef(0);
  const comboRef = useRef(1);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const newGameRef = useRef<(m: Mode) => void>(() => {});
  const onReply = useRef<(d: unknown) => void>(() => {});

  useEffect(() => {
    setBest(readBest("easy"));
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "minesweeper"));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      newGame("race");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) newGame("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer
  useEffect(() => {
    if (board.status !== "playing") return;
    const id = setInterval(() => {
      if (started.current)
        setElapsed(Math.floor((Date.now() - started.current) / 1000));
    }, 250);
    return () => clearInterval(id);
  }, [board.status]);

  // Combo decays if you stop revealing
  useEffect(() => {
    if (combo <= 1) return;
    const id = setTimeout(() => {
      comboRef.current = 1;
      setCombo(1);
    }, COMBO_WINDOW_MS);
    return () => clearTimeout(id);
  }, [combo, score]);

  const say = useCallback(
    (m: Mood, settle = true, text?: string) => {
      setMood(m);
      setQuip(text ?? pick(t.hop[m]));
      if (moodTimer.current) clearTimeout(moodTimer.current);
      if (settle && m !== "win" && m !== "lost")
        moodTimer.current = setTimeout(() => setMood("think"), 1600);
    },
    [t],
  );

  const resetRound = useCallback(() => {
    setElapsed(0);
    started.current = null;
    setDelays({});
    setBoom(null);
    setShowEnd(false);
    setNewBest(false);
    setFocus(0);
    setScore(0);
    scoreRef.current = 0;
    setCombo(1);
    comboRef.current = 1;
    setRing(true);
    setLesson(null);
    setPopups([]);
    setEndInfo(null);
    setRaceEnd(null);
  }, []);

  const newGame = useCallback(
    (m: Mode = mode) => {
      setModeState(m);
      resetRound();
      if (m === "race") {
        // a closed lake until the table hands one out; races are never saved
        setBoard({ ...emptyBoard(configs.medium), status: "ready" });
        raceRound.current = 0;
        say("idle", false, t.race.intro);
      } else if (m === "daily") {
        const { board: b, start } = dailyBoard("medium");
        setBoard(b);
        setFocus(start);
        setBest(readBest(`daily-${todayKey()}`));
        say("idle", false, t.noGuess);
      } else {
        setBoard(emptyBoard(configs[m]));
        setBest(readBest(m));
        say("idle", false);
      }
    },
    [mode, resetRound, say, t.noGuess, t.race.intro],
  );
  newGameRef.current = newGame;

  // ---- race: the table is the board; every dig goes there and comes back as opened squares --------
  const table = useTable({
    game: "minesweeper",
    locale,
    onNoOpponent: () => {
      newGameRef.current("medium");
      say("happy", false, o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
    onReply: (d) => onReply.current(d),
  });
  // the online card's ×: leave the race for a normal Medium game
  useEffect(() => {
    const back = () => {
      table.leave();
      newGame("medium");
    };
    window.addEventListener("gl-online-close", back);
    return () => window.removeEventListener("gl-online-close", back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newGame]);
  const sayText = useCallback((m: Mood, text: string) => say(m, false, text), [say]);
  const round = useOnlineRound({
    table,
    locale,
    game: "minesweeper",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say: sayText,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const counting = clock.counting;
  const racePub = clock.race?.pub as RacePub | undefined;
  const raceMine = view?.race?.mine as RaceMine | undefined;
  const outNow = !!view?.race?.out?.[view.you];
  /** Race: this seat may dig and flag right now. */
  const raceLive = round.live && !counting && !outNow;
  // a new race round: the table's lake with the shared opening already open
  useEffect(() => {
    if (!race || !racePub || !view || view.round === raceRound.current) return;
    raceRound.current = view.round;
    resetRound();
    setBoard(raceBoard(racePub, raceMine?.cells));
    setFocus(Math.floor(racePub.rows / 2) * racePub.cols + Math.floor(racePub.cols / 2));
    say("think", false, o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub]);
  // back after a dropped connection: the table's opened squares are the truth
  useEffect(() => {
    if (!race || !racePub || !raceMine || view?.status !== "playing") return;
    if (raceMine.cells.length <= board.cells.filter((c) => c.open && !c.mine).length) return;
    setBoard((b) => {
      const cells = b.cells.map((c) => ({ ...c }));
      for (const [i, n] of raceMine.cells) cells[i] = { ...cells[i], open: true, flag: false, adj: n };
      return { ...b, cells };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, raceMine?.cells.length]);
  useEffect(() => {
    if (race && clock.running) setElapsed(clock.elapsed);
  }, [race, clock.running, clock.elapsed]);
  // the round is over: show where every pufferfish was
  useEffect(() => {
    if (!race || view?.status !== "over") return;
    const mines = (view.race?.reveal as { mines?: number[] } | undefined)?.mines ?? [];
    setBoard((b) => {
      const cells = b.cells.map((c) => ({ ...c }));
      for (const i of mines) if (cells[i]) cells[i] = { ...cells[i], mine: true, open: !cells[i].flag || cells[i].open };
      return { ...b, cells, status: view.winner === view.you ? "won" : "lost" };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.status, view?.round]);
  // left the table (or it closed): back to a closed lake for the next opponent
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) newGameRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !counting && race && view?.status === "playing") {
      say("happy", false, o.go);
      sfx.flag();
    }
    wasCounting.current = counting;
  }, [counting, race, view?.status, say, o.go]);
  // the other player hit a pufferfish
  const theyOut = !!view?.race?.out?.some((x, i) => x && i !== view.you);
  useEffect(() => {
    if (!race || !theyOut || !view || view.status !== "playing" || outNow) return;
    say("happy", false, t.race.theyOut(round.nameOf(view.seats.findIndex((_, i) => i !== view.you))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, theyOut]);

  const fx = () => particles.current;

  const centerOf = (i: number) => {
    const el = tiles.current[i];
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return {
      x: a.left - b.left + a.width / 2,
      y: a.top - b.top + a.height / 2,
    };
  };

  const popup = (i: number, text: string, big = false) => {
    const c = centerOf(i);
    const id = ++popupId.current;
    setPopups((p) => [...p.slice(-8), { id, x: c.x, y: c.y, text, big }]);
    setTimeout(() => setPopups((p) => p.filter((x) => x.id !== id)), 900);
  };

  const addScore = (i: number, cells: number) => {
    const now = Date.now();
    const quick = now - lastReveal.current < COMBO_WINDOW_MS;
    lastReveal.current = now;
    const nextCombo = quick ? Math.min(8, comboRef.current + 1) : 1;
    comboRef.current = nextCombo;
    setCombo(nextCombo);
    const gained = cells * 10 * nextCombo * DIFF_MULT[diff];
    scoreRef.current += gained;
    setScore(scoreRef.current);
    popup(
      i,
      `+${gained}${nextCombo > 1 ? ` ×${nextCombo}` : ""}`,
      nextCombo >= 4 || cells > 12,
    );
  };

  const finishGame = (won: boolean) => {
    const sec = Math.max(
      1,
      Math.round((Date.now() - (started.current ?? Date.now())) / 1000),
    );
    setElapsed(sec);
    let finalScore = scoreRef.current;
    let stars = 0;
    if (won) {
      const par = diff === "easy" ? 60 : diff === "medium" ? 150 : 300;
      const timeBonus =
        Math.max(0, Math.round((par * 2 - sec) * 5)) * DIFF_MULT[diff];
      const ringBonus = ring ? 250 * DIFF_MULT[diff] : 0;
      finalScore += 500 * DIFF_MULT[diff] + timeBonus + ringBonus;
      scoreRef.current = finalScore;
      setScore(finalScore);
      stars = sec <= par ? 3 : sec <= par * 2 ? 2 : 1;
      const key = mode === "daily" ? `daily-${todayKey()}` : mode;
      const prev = readBest(key);
      if (prev === null || sec < prev) {
        writeBest(key, sec);
        setBest(sec);
        setNewBest(true);
      }
    }
    const p = profile ?? loadProfile();
    const r = recordGame(p, {
      won,
      score: finalScore,
      difficulty: diff,
      daily: mode === "daily" ? todayKey() : null,
    });
    setProfile({ ...p });
    if (won && mode === "daily") setDailyDone(true);
    setEndInfo({
      xp: r.xpGained,
      hats: r.newHats,
      leveled: r.leveledUp,
      stars,
      bestScore: r.newBestScore,
    });
  };

  const doFlag = (i: number) => {
    if (board.status !== "playing" || board.cells[i].open || (race && !raceLive)) return;
    const wasFlag = board.cells[i].flag;
    setBoard(toggleFlag(board, i));
    // a lesson stays up while you work through it; flagged pads drop out of it
    if (lesson && lesson.targets.includes(i)) {
      const left = lesson.targets.filter((x) => x !== i);
      setLesson(left.length ? { ...lesson, targets: left } : null);
    }
    if (wasFlag) sfx.unflag();
    else sfx.flag();
    haptic(wasFlag ? 8 : [12, 30, 12]);
    const c = centerOf(i);
    fx()?.ripple(c.x, c.y, 26, "#FF8A57");
  };

  /** Race: ask the table to open a pad (or chord an open number). Flags go along so the flood stops at them. */
  const raceDig = (i: number) => {
    const cell = board.cells[i];
    if (cell.open) {
      if (!cell.adj) return;
      const around = neighbors(board, i);
      if (around.filter((n) => board.cells[n].flag).length !== cell.adj) return;
      if (around.every((n) => board.cells[n].open || board.cells[n].flag)) return;
    }
    const flags = board.cells.flatMap((c, k) => (c.flag && !c.open ? [k] : []));
    table.send({ t: "race", d: { open: i, flags } });
    sfx.tap();
  };
  onReply.current = (d) => {
    const r = d as { cells?: [number, number][]; boom?: number };
    if (!race) return;
    if (typeof r.boom === "number") {
      const at = r.boom;
      setBoard((b) => {
        const cells = b.cells.map((c, k) => (k === at ? { ...c, open: true, mine: true, flag: false } : c));
        return { ...b, cells, status: "lost" };
      });
      setBoom(at);
      setTimeout(() => {
        const bc = centerOf(at);
        fx()?.burst(bc.x, bc.y);
      }, 0);
      sfx.boom();
      haptic([60, 40, 120]);
      setShake(true);
      setTimeout(() => setShake(false), 520);
      say("lost", false, t.race.youOut);
      return;
    }
    if (!r.cells?.length) return;
    const first = r.cells[0][0];
    const origin = { r: Math.floor(first / board.cols), c: first % board.cols };
    const next: Record<number, number> = {};
    r.cells.forEach(([k]) => {
      const dr = Math.floor(k / board.cols) - origin.r;
      const dc = (k % board.cols) - origin.c;
      next[k] = Math.round(Math.sqrt(dr * dr + dc * dc) * 38);
    });
    setDelays(next);
    setBoard((b) => {
      const cells = b.cells.map((c) => ({ ...c }));
      for (const [k, n] of r.cells!) cells[k] = { ...cells[k], open: true, flag: false, adj: n };
      return { ...b, cells };
    });
    const c = centerOf(first);
    const n = r.cells.length;
    if (n > 6) {
      sfx.cascade(n);
      fx()?.splash(c.x, c.y, 1.6);
      fx()?.ripple(c.x, c.y, 60 + Math.min(140, n * 3));
      haptic(18);
    } else {
      sfx.pop(3);
      fx()?.splash(c.x, c.y, 0.7);
      haptic(6);
    }
  };

  const doDig = (i: number) => {
    if (board.status === "won" || board.status === "lost") return;
    const cell = board.cells[i];
    if (cell.flag) return;
    if (race) {
      if (raceLive) raceDig(i);
      return;
    }
    const res = reveal(board, i);
    if (res.board === board) return;
    if (!started.current) started.current = Date.now();
    setLesson(null);

    const c = centerOf(i);

    if (res.boom !== undefined) {
      if (ring) {
        // Hops' life ring: the pufferfish gets flagged and play continues.
        setRing(false);
        setRingFlash(true);
        setTimeout(() => setRingFlash(false), 2600);
        const base: Board = {
          ...res.board,
          status: "playing",
          cells: res.board.cells.map((x) => ({
            ...x,
            open: x.mine ? false : x.open,
          })),
        };
        // keep what was open before this move; only the mine gets flagged
        const keep =
          board.status === "ready"
            ? base
            : { ...board, status: "playing" as const };
        setBoard(toggleFlag(keep, res.boom));
        sfx.flag();
        haptic([40, 60, 40]);
        const bc = centerOf(res.boom);
        fx()?.splash(bc.x, bc.y, 1.4);
        fx()?.ripple(bc.x, bc.y, 70, "#FF8A57");
        setShake(true);
        setTimeout(() => setShake(false), 400);
        comboRef.current = 1;
        setCombo(1);
        say("nervous", true, t.lifeRingBody);
        return;
      }
      setBoom(res.boom);
      setBoard(res.board);
      const bc = centerOf(res.boom);
      sfx.boom();
      haptic([60, 40, 120]);
      fx()?.burst(bc.x, bc.y);
      setShake(true);
      setTimeout(() => setShake(false), 520);
      say("lost", false);
      finishGame(false);
      setTimeout(() => setShowEnd(true), 1300);
      return;
    }

    // Stagger the flood outward from the tapped tile.
    const origin = { r: Math.floor(i / board.cols), c: i % board.cols };
    const next: Record<number, number> = {};
    res.opened.forEach((k) => {
      const dr = Math.floor(k / board.cols) - origin.r;
      const dc = (k % board.cols) - origin.c;
      next[k] = Math.round(Math.sqrt(dr * dr + dc * dc) * 38);
    });
    setDelays(next);
    setBoard(res.board);

    const n = res.opened.length;
    addScore(i, n);
    if (n > 6) {
      sfx.cascade(n);
      fx()?.splash(c.x, c.y, 1.6);
      fx()?.ripple(c.x, c.y, 60 + Math.min(140, n * 3));
      haptic(18);
    } else {
      sfx.pop(Math.min(8, comboRef.current));
      fx()?.splash(c.x, c.y, 0.7);
      haptic(6);
    }

    if (res.board.status === "won") {
      finishGame(true);
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 450);
      say("win", false);
      setTimeout(() => setShowEnd(true), 1500);
      return;
    }

    const adj = res.board.cells[i].adj;
    if (comboRef.current >= 5)
      say("happy", true, `${t.combo} ×${comboRef.current}!`);
    else if (n > 12) say("happy");
    else if (adj >= 3) say("nervous");
    else if (Math.random() < 0.2) say("think");
  };

  const lessonCls = (i: number) => {
    if (!lesson) return "";
    if (lesson.src.includes(i)) return s.teachSrc;
    if (!lesson.targets.includes(i)) return "";
    return lesson.kind === "mines" ||
      lesson.kind === "pairMines" ||
      lesson.kind === "wrongFlag"
      ? s.teachMine
      : s.hinted;
  };
  // "Teach me": Hops points at the numbers to read and the pads they decide, and says why.
  const useTeach = () => {
    if (race) return;
    const l = teach(board);
    if (!l) return;
    if (l.kind !== "start") {
      scoreRef.current = Math.max(0, scoreRef.current - 25);
      setScore(scoreRef.current);
    }
    sfx.flag();
    const tt = t.teach;
    const text =
      l.kind === "start"
        ? tt.start
        : l.kind === "wrongFlag"
          ? tt.wrongFlag
          : l.kind === "safe"
            ? tt.safe(l.n)
            : l.kind === "mines"
              ? tt.mines(l.n)
              : l.kind === "pairSafe"
                ? tt.pairSafe
                : l.kind === "pairMines"
                  ? tt.pairMines(l.k)
                  : tt.peek;
    setLesson({ ...l, text });
    setProfile(noteTeach(profile));
    say("think", false, text);
    tiles.current[l.src[0] ?? l.targets[0]]?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  };

  const primary = (i: number) => {
    if (
      tapMode === "flag" &&
      board.status === "playing" &&
      !board.cells[i].open
    )
      doFlag(i);
    else doDig(i);
  };

  const onDown = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button === 2) return;
    unlock();
    press.current.fired = false;
    press.current.x = e.clientX;
    press.current.y = e.clientY;
    press.current.id = i;
    if (press.current.timer) clearTimeout(press.current.timer);
    setHold(i);
    press.current.timer = setTimeout(() => {
      press.current.timer = null;
      setHold(null);
      press.current.fired = true;
      haptic(25);
      if (tapMode === "flag") doDig(i);
      else doFlag(i);
    }, LONG_PRESS_MS);
  };

  const clearTimer = () => {
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = null;
    setHold(null);
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!press.current.timer) return;
    const dx = e.clientX - press.current.x;
    const dy = e.clientY - press.current.y;
    if (dx * dx + dy * dy > 144) clearTimer();
  };

  const onUp = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button === 2) return;
    const fired = press.current.fired && press.current.id === i;
    clearTimer();
    press.current.fired = false;
    if (!fired) primary(i);
    setFocus(i);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const { rows, cols } = board;
    let f = focus;
    // on its side the board's rows run across the screen: right/left step a row, up/down a column
    const across = fit?.turned ? cols : 1;
    const down = fit?.turned ? 1 : cols;
    if (e.key === "ArrowRight") f = Math.min(rows * cols - 1, f + across);
    else if (e.key === "ArrowLeft") f = Math.max(0, f - across);
    else if (e.key === "ArrowDown") f = Math.min(rows * cols - 1, f + down);
    else if (e.key === "ArrowUp") f = Math.max(0, f - down);
    else if (e.key === "f" || e.key === "F") {
      doFlag(focus);
      e.preventDefault();
      return;
    } else if (e.key === "Enter" || e.key === " ") {
      doDig(focus);
      e.preventDefault();
      return;
    } else return;
    e.preventDefault();
    setFocus(f);
    tiles.current[f]?.focus();
  };

  // Size the board from the room it has: on a page, the screen's height less the bars round it; in full screen, the room's
  // table. It lies on its side when that gives bigger squares (a wide computer screen), so it never floats small in a big
  // field, and it never runs past the frame's edge on a phone (the old sizing used the window's width).
  const rows = board.rows;
  const cols = board.cols;
  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (!w) return;
      const full = document.documentElement.classList.contains("gl-full");
      const table = el.closest<HTMLElement>("[data-room-table]");
      const chrome = 96; // the console and the progress line over the board
      const h = full && table ? table.clientHeight - chrome - 12 : Math.max(240, window.innerHeight - 330);
      const up = Math.min(w / cols, h / rows);
      const side = Math.min(w / rows, h / cols);
      const turned = rows !== cols && side > up * 1.1;
      const cell = Math.max(20, Math.min(72, Math.floor(turned ? side : up)));
      setFit((f) => (f && f.cell === cell && f.turned === turned ? f : { cell, turned }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const mo = new MutationObserver(measure);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", measure);
    window.addEventListener("gl-relayout", measure);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("gl-relayout", measure);
    };
  }, [rows, cols]);

  const minesLeft = board.mines - flagsPlaced(board);
  const total = board.cells.length - board.mines;
  // a race board knows no mines, so count the opened squares instead
  const progress =
    board.status === "ready"
      ? 0
      : race
        ? Math.round((board.cells.filter((c) => c.open && !c.mine).length / total) * 100)
        : Math.round(((total - safeLeft(board)) / total) * 100);
  const hideGrid = race && (counting || table.phase !== "live");
  const modeList: Mode[] = ["easy", "medium", "hard", "daily", ...onlineMode(table, embedded, "race", o.race).map((x) => x.id as Mode)];
  // the end card: GameShell draws it in the room's own look (XP, rewards, share and sponsor come from the shell)
  const won = board.status === "won";
  const end: EndCard | null = race
    ? raceEnd && raceEnd.result === "draw" && view?.reason === "draw"
      ? { ...raceEnd, title: t.race.bothOut }
      : raceEnd
    : showEnd && endInfo
      ? {
          result: won ? "won" : "lost",
          title: won ? t.won : t.lost,
          body: won ? undefined : t.lostBody,
          stars: won ? endInfo.stars : undefined,
          // won: time, best and score; lost: time, how much was cleared and the best to beat (the approved cards)
          cells: won
            ? [
                { label: t.time, value: fmtTime(elapsed) },
                { label: t.best, value: best !== null ? fmtTime(best) : "-" },
                mode === "daily"
                  ? { label: t.streak, value: `🔥 ${profile?.dailyStreak ?? 0}` }
                  : { label: t.score, value: score.toLocaleString() },
              ]
            : [
                { label: t.time, value: fmtTime(elapsed) },
                { label: t.cleared, value: `${progress}%` },
                { label: t.best, value: best !== null ? fmtTime(best) : "-" },
              ],
          xp: endInfo.xp,
          hats: endInfo.hats,
          leveled: endInfo.leveled,
          newBest,
          share: mode === "daily" && won && profile ? t.shareText(dailyNumber(), t[diff], fmtTime(elapsed), score, profile.dailyStreak) : undefined,
          primary: {
            label: mode === "daily" && won ? t.next : t.playAgain,
            onClick: () => newGame(mode === "daily" && won ? "medium" : mode),
          },
        }
      : null;

  return (
    <GameShell
      locale={locale}
      room={{ id: "minesweeper", title: gameName("minesweeper", locale), board: true, hopInGame: true }}
      scene="minesweeper"
      modes={modeList.map((m) => ({
        id: m,
        label: m === "daily" ? t.daily : m === "race" ? o.race : t[m as "easy"],
        daily: m === "daily",
        done: m === "daily" && dailyDone,
      }))}
      mode={mode}
      onMode={(m) => {
        if (race && m !== "race") table.leave();
        if (m === "race") table.setProblem(null);
        newGame(m as Mode);
      }}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      shake={shake}
      progress={progress}
      end={end}
      help={race ? t.race.help : mode === "daily" && dailyDone && board.status !== "playing" ? t.dailyDone : t.hint}
      lesson={race ? null : (lesson?.text ?? null)}
      teach={race ? null : { onClick: useTeach, disabled: board.status === "won" || board.status === "lost" }}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="minesweeper" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="minesweeper" />
          )
        ) : undefined
      }
      below={
        <>
          {race && <RaceStrip table={table} locale={locale} />}
          <div className={m.dock}>
            <div className={m.switch} role="group" aria-label={t.mode}>
              <button type="button" aria-pressed={tapMode === "dig"} onClick={() => setTapMode("dig")}>
                <ShovelIcon />
                {t.dig}
              </button>
              <button type="button" aria-pressed={tapMode === "flag"} onClick={() => setTapMode("flag")}>
                <FlagIcon />
                {t.flag}
              </button>
            </div>
            {!race && (
              <span className={m.clover} data-gone={ring ? undefined : true} title={t.lifeRing} role="img" aria-label={`${t.lifeRing}: ${ring ? 1 : 0}`}>
                <Clover size={30} />
                <b aria-hidden="true">×{ring ? 1 : 0}</b>
              </span>
            )}
          </div>
          {race && <OnlineBar table={table} locale={locale} showTurn={false} />}
        </>
      }
    >
      <div
        className={m.field}
        ref={fieldRef}
        style={{ "--board-w": fit ? `${fit.cell * (fit.turned ? rows : cols)}px` : undefined } as CSSProperties}
      >
        <div className={m.console}>
          <span className={m.led} role="img" aria-label={`${t.mines}: ${minesLeft}`}>
            {lcd(minesLeft)}
          </span>
          <HopChip className={m.hop} quiet />
          <span className={m.led} role="img" aria-label={`${t.time}: ${fmtTime(elapsed)}`}>
            {lcd(elapsed)}
          </span>
        </div>
        <div className={m.progress} style={{ "--p": `${progress}%` } as CSSProperties} aria-hidden="true">
          <i />
          <b>{progress}%</b>
        </div>
        <div className={m.frame}>
          <div
            className={m.board}
            data-turned={fit?.turned || undefined}
            style={
              {
                "--cols": fit?.turned ? rows : cols,
                "--rows": fit?.turned ? cols : rows,
                "--cell": `${fit?.cell ?? 34}px`,
                ...(hideGrid ? { filter: "blur(10px)" } : {}),
              } as CSSProperties
            }
            aria-hidden={hideGrid || undefined}
            role="grid"
            aria-label={gameName("minesweeper", locale)}
            aria-rowcount={fit?.turned ? cols : rows}
            aria-colcount={fit?.turned ? rows : cols}
            onKeyDown={onKey}
            onContextMenu={(e) => e.preventDefault()}
          >
            {board.cells.map((cell, i) => {
              const br = Math.floor(i / board.cols) + 1;
              const bc = (i % board.cols) + 1;
              // on its side, screen row = board column: read out what the player sees
              const r = fit?.turned ? bc : br;
              const c = fit?.turned ? br : bc;
              const state = cell.open ? (cell.mine ? (boom === i ? "boom" : "mine") : "open") : cell.flag ? "flag" : "pad";
              const over = board.status === "lost";
              const label = `${t.cell(r, c)}${cell.flag ? `, ${t.flag}` : ""}${cell.open && !cell.mine ? `, ${cell.adj || "0"}` : ""}`;
              return (
                <button
                  key={i}
                  ref={(el) => {
                    tiles.current[i] = el;
                  }}
                  type="button"
                  role="gridcell"
                  tabIndex={i === focus ? 0 : -1}
                  aria-label={label}
                  className={`${m.tile} ${lessonCls(i)}`}
                  data-tag={lesson && lesson.src.length === 2 ? (lesson.src[0] === i ? "A" : lesson.src[1] === i ? "B" : undefined) : undefined}
                  data-state={state}
                  data-n={cell.open ? cell.adj : undefined}
                  data-hold={hold === i && cell.open === false ? "" : undefined}
                  style={
                    {
                      "--delay": `${delays[i] ?? 0}ms`,
                      "--mine-delay": `${boom !== null && cell.mine && i !== boom ? 200 + ((i * 53) % 900) : 0}ms`,
                      "--hold-ms": `${LONG_PRESS_MS}ms`,
                    } as CSSProperties
                  }
                  onPointerDown={onDown(i)}
                  onPointerUp={onUp(i)}
                  onPointerMove={onMove}
                  onPointerLeave={clearTimer}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    doFlag(i);
                  }}
                >
                  {cell.flag && !cell.open && (
                    <span className={m.flag}>
                      <Pennant />
                    </span>
                  )}
                  {cell.flag && over && !cell.mine && <span className={m.wrongFlag} aria-hidden="true" />}
                  {cell.open && !cell.mine && cell.adj > 0 && <span className={m.num}>{cell.adj}</span>}
                  {cell.open && cell.mine && (
                    <span className={m.mine}>
                      <MineIcon />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {board.status === "ready" && !race && (
            <div className={m.firstTap} aria-hidden="true">
              <i />
              <span>{t.hop.idle[0]}</span>
            </div>
          )}
        </div>
      </div>
      <Particles ref={particles} />
      <div className={s.popups} aria-hidden="true">
        {popups.map((p) => (
          <span key={p.id} className={`${s.popup} ${p.big ? s.popupBig : ""}`} style={{ left: p.x, top: p.y }}>
            {p.text}
          </span>
        ))}
      </div>
      {ringFlash && (
        <div className={`${s.ringFlash} ${m.save}`} role="status">
          <Clover size={56} />
          <strong>{t.lifeRingUsed}</strong>
          <span>{t.lifeRingBody}</span>
        </div>
      )}
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <span className="sr-only">
        {t.best}: {best !== null ? fmtTime(best) : "-"}
      </span>
    </GameShell>
  );
}

/** A red digital counter: three digits, like the old cabinets (a minus when more flags than mines are down). */
function lcd(n: number) {
  const v = Math.max(-99, Math.min(999, Math.round(n)));
  return v < 0 ? `-${String(-v).padStart(2, "0")}` : String(v).padStart(3, "0");
}

/** The red pennant on a wooden pole (flags on the field and the Flag button). */
function FlagIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 21V3.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M7 4h11l-2.6 4L18 12H7z" fill="#e2483c" />
    </svg>
  );
}
function Pennant() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 20.5h10" stroke="#2a2f38" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10.5 4v16" stroke="#2a2f38" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M11.5 3.8h8.5l-3 3.6 3 3.6h-8.5z" fill="#e0352b" />
    </svg>
  );
}
function ShovelIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4 L20 10 L17 13 L11 7 Z M12.5 8.5 L4 17 L7 20 L15.5 11.5" />
    </svg>
  );
}
/** A mine: a black ball with spikes and a square glint, like the old cabinets. */
function MineIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="#151a22" strokeWidth="2.2" strokeLinecap="round">
        <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7" />
      </g>
      <circle cx="12" cy="12" r="6.3" fill="#151a22" />
      <rect x="8.6" y="8.6" width="2.6" height="2.6" fill="#fff" />
    </svg>
  );
}
/** The lucky clover: one save a game. */
function Clover({ size }: { size: number }) {
  const leaf = (r: number) => <path key={r} d="M16 16 C10 14 8 6 13 5 C15.5 4.6 16 7 16 8 C16 7 16.5 4.6 19 5 C24 6 22 14 16 16Z" fill="#4fa04a" transform={`rotate(${r} 16 16)`} />;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 16 C18 22 20 26 24 29" stroke="#3f7a3a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {[0, 90, 180, 270].map(leaf)}
      <circle cx="16" cy="16" r="2" fill="#7cc46a" />
    </svg>
  );
}
