"use client";

import { EmbedEndBrand } from "../shared/GameShell";
import { PeekBar, SeeBoardButton, useEndPeek } from "../shared/EndPeek";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { CoachHelp } from "@/games/shared/Coach";
import type { Locale } from "@/lib/i18n";
import { ClassicSwitch, LedNumber, PixelText, useClassic } from "../shared/Classic";
import { Mascot, type Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import {
  levelFromXp,
  loadProfile,
  nextHatGoal,
  noteTeach,
  recordGame,
  saveProfile,
  type Hat,
  type Profile,
} from "../shared/profile";
import {
  haptic,
  isMuted,
  isMusicOn,
  releaseMusic,
  requestMusic,
  setMuted,
  setMusic,
  sfx,
  unlock,
} from "../shared/sfx";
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
  const [muted, setMutedState] = useState(false);
  const [music, setMusicState] = useState(false);
  const [delays, setDelays] = useState<Record<number, number>>({});
  const [boom, setBoom] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [peekWin, setPeekWin] = useEndPeek(showEnd);
  const [focus, setFocus] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [ring, setRing] = useState(true);
  const [ringFlash, setRingFlash] = useState(false);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
  const [popups, setPopups] = useState<Popup[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [endInfo, setEndInfo] = useState<EndInfo | null>(null);
  const [copied, setCopied] = useState(false);
  const [dailyDone, setDailyDone] = useState(false);
  const [classic, toggleClassic] = useClassic("minesweeper");
  // classic look: the face button says "oh" while a square is held down
  const [pressing, setPressing] = useState(false);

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
  const [peekRace, setPeekRace] = useEndPeek(raceEnd);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const raceRound = useRef(0);
  const newGameRef = useRef<(m: Mode) => void>(() => {});
  const onReply = useRef<(d: unknown) => void>(() => {});

  useEffect(() => {
    setMutedState(isMuted());
    setMusicState(isMusicOn());
    setBest(readBest("easy"));
    const p = loadProfile();
    setProfile(p);
    setDailyDone(isDailyDone(p, "minesweeper"));
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      newGame("race");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) newGame("daily");
    requestMusic();
    return () => releaseMusic();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!pressing) return;
    const off = () => setPressing(false);
    window.addEventListener("pointerup", off);
    window.addEventListener("pointercancel", off);
    return () => {
      window.removeEventListener("pointerup", off);
      window.removeEventListener("pointercancel", off);
    };
  }, [pressing]);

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
    setCopied(false);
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

  // splashes and ripples belong to the lake; the classic look stays still (the win fireworks stay)
  const fx = () => (classic ? null : particles.current);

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
        // Hop's life ring: the pufferfish gets flagged and play continues.
        setRing(false);
        setRingFlash(true);
        setTimeout(() => setRingFlash(false), 1000);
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
  // "Teach me": Hop points at the numbers to read and the pads they decide, and says why.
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
    if (board.status !== "won" && board.status !== "lost" && !board.cells[i].open) setPressing(true);
    press.current.fired = false;
    press.current.x = e.clientX;
    press.current.y = e.clientY;
    press.current.id = i;
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = setTimeout(() => {
      press.current.timer = null;
      press.current.fired = true;
      haptic(25);
      if (tapMode === "flag") doDig(i);
      else doFlag(i);
    }, LONG_PRESS_MS);
  };

  const clearTimer = () => {
    if (press.current.timer) clearTimeout(press.current.timer);
    press.current.timer = null;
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
    if (e.key === "ArrowRight") f = Math.min(rows * cols - 1, f + 1);
    else if (e.key === "ArrowLeft") f = Math.max(0, f - 1);
    else if (e.key === "ArrowDown") f = Math.min(rows * cols - 1, f + cols);
    else if (e.key === "ArrowUp") f = Math.max(0, f - cols);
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

  const share = async () => {
    if (!profile) return;
    const text = t.shareText(
      dailyNumber(),
      t[diff],
      fmtTime(elapsed),
      score,
      profile.dailyStreak,
    );
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* cancelled */
    }
  };

  const chooseHat = (h: Hat) => {
    if (!profile) return;
    const p = { ...profile, hat: h };
    saveProfile(p);
    setProfile(p);
    sfx.tap();
  };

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
  const lvl = profile
    ? levelFromXp(profile.xp)
    : { level: 1, into: 0, need: 150 };
  const hat: Hat = profile?.hat ?? "none";
  const goal = profile ? nextHatGoal(profile, locale) : null;

  const tileStyle = useMemo(
    () =>
      board.cells.map((_, i) => ({
        "--rot": `${(i * 73) % 360}deg`,
        "--bob": `${((i * 37) % 23) / 10}s`,
      })) as CSSProperties[],
    [board.cells],
  );

  return (
    <div className={`${s.root} ${classic ? s.classic : ""}`}>
      <LilyDefs />
      {/* ---- Top: mode + stats ---- */}
      <div className={s.top}>
        <div className={s.seg} role="group" aria-label={t.difficulty}>
          {modeList.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              className={`${s.segBtn} ${m === "daily" ? s.segDaily : ""}`}
              onClick={() => {
                if (race && m !== "race") table.leave();
                if (m === "race") table.setProblem(null);
                newGame(m);
              }}
            >
              {m === "daily" ? (
                <>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="5" width="16" height="15" rx="3" />
                    <path d="M8 3 V7 M16 3 V7 M4 10 H20" />
                  </svg>
                  {t.daily}
                  {dailyDone && <span className={s.dot} aria-hidden="true" />}
                </>
              ) : m === "race" ? (
                o.race
              ) : (
                t[m]
              )}
            </button>
          ))}
        </div>
        <div className={s.stats}>
          <span className={s.stat} title={t.mines}>
            <FlagIcon />
            <span className="sr-only">{t.mines}: </span>
            <b>{minesLeft}</b>
          </span>
          <span className={s.stat} title={t.time}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9 V13 L15 15 M9 2 H15" />
            </svg>
            <span className="sr-only">{t.time}: </span>
            <b>{fmtTime(elapsed)}</b>
          </span>
          {!race && <span
            className={`${s.stat} ${s.scoreStat} ${combo > 1 ? s.comboHot : ""}`}
            title={t.score}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z" />
            </svg>
            <span className="sr-only">{t.score}: </span>
            <b>{score.toLocaleString()}</b>
            {combo > 1 && <em className={s.comboTag}>×{combo}</em>}
          </span>}
        </div>
      </div>

      {/* ---- Hop + bubble + player strip ---- */}
      <div className={s.hopRow}>
        <Mascot mood={mood} size={104} hat={hat} />
        <div className={s.bubbleCol}>
          <p className={s.bubble} aria-live="polite">
            {quip}
          </p>
        </div>
        <div className={s.playerStrip}>
          <span className={s.levelPill}>
            {t.level} <b>{lvl.level}</b>
          </span>
          <span className={s.xpBar} aria-hidden="true">
            <span
              style={{ width: `${Math.round((lvl.into / lvl.need) * 100)}%` }}
            />
          </span>
          {profile && profile.streak > 1 && (
            <span className={s.streakPill} title={t.streak}>
              🔥 {profile.streak}
            </span>
          )}
        </div>
      </div>

      {/* ---- The lake ---- */}
      <div ref={stage} className={`${s.stage} ${shake ? s.shake : ""}`}>
        {classic ? (
          <div className={`${s.water} ${s.cDesk}`} aria-hidden="true" />
        ) : (
          <>
            <div
              className={`${s.water} ${s.scene}`}
              style={
                { "--scene": "url(/scenes/minesweeper.webp)" } as CSSProperties
              }
              aria-hidden="true"
            >
              <span className={s.caustics} />
              <span className={s.caustics2} />
              <span className={s.waves} />
            </div>
            <div className={s.progress} aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
          </>
        )}
        {/* Classic look: a grey window with LED counters and a face button; otherwise these wrappers vanish */}
        <div className={classic ? s.cWin : s.cNone}>
        {classic && (
          <div className={s.cHead}>
            <span className={s.cLed} title={t.mines}>
              <LedNumber value={minesLeft} />
            </span>
            <button
              type="button"
              className={s.cFace}
              onClick={() => !race && newGame()}
              aria-label={t.newGame}
              title={t.newGame}
            >
              <ClassicFace
                look={
                  board.status === "won"
                    ? "cool"
                    : board.status === "lost"
                      ? "dead"
                      : pressing
                        ? "oh"
                        : "smile"
                }
              />
            </button>
            <span className={s.cLed} title={t.time}>
              <LedNumber value={elapsed} />
            </span>
          </div>
        )}
        <div className={classic ? s.cWell : s.cNone}>
        <div
          className={s.board}
          style={
            { "--cols": board.cols, "--rows": board.rows, ...(hideGrid ? { filter: "blur(10px)" } : {}) } as CSSProperties
          }
          aria-hidden={hideGrid || undefined}
          role="grid"
          aria-label="Minesweeper"
          aria-rowcount={board.rows}
          aria-colcount={board.cols}
          onKeyDown={onKey}
          onContextMenu={(e) => e.preventDefault()}
        >
          {board.cells.map((cell, i) => {
            const r = Math.floor(i / board.cols) + 1;
            const c = (i % board.cols) + 1;
            const state = cell.open
              ? cell.mine
                ? boom === i
                  ? "boom"
                  : "mine"
                : "open"
              : cell.flag
                ? "flag"
                : "pad";
            const over = board.status === "lost";
            const cState = !cell.open
              ? over && cell.flag && !cell.mine
                ? "down"
                : "up"
              : cell.mine && cell.flag && over
                ? "up"
                : boom === i
                  ? "boom"
                  : "down";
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
                className={`${s.tile} ${lessonCls(i)}`}
                data-tag={
                  lesson && lesson.src.length === 2
                    ? lesson.src[0] === i
                      ? "A"
                      : lesson.src[1] === i
                        ? "B"
                        : undefined
                    : undefined
                }
                data-state={state}
                data-c={classic ? cState : undefined}
                data-n={cell.open ? cell.adj : undefined}
                data-alt={
                  (Math.floor(i / board.cols) + (i % board.cols)) % 2 === 1
                    ? ""
                    : undefined
                }
                style={
                  {
                    ...tileStyle[i],
                    "--delay": `${delays[i] ?? 0}ms`,
                    "--mine-delay": `${boom !== null && cell.mine && i !== boom ? 200 + ((i * 53) % 900) : 0}ms`,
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
                {classic ? (
                  <>
                    {cell.flag && (!cell.open || cell.mine) && (
                      <span className={s.cIcon}>
                        {over && !cell.mine ? <ClassicMine crossed /> : <ClassicFlag />}
                      </span>
                    )}
                    {cell.open && cell.mine && !cell.flag && (
                      <span className={s.cIcon}>
                        <ClassicMine />
                      </span>
                    )}
                    {cell.open && !cell.mine && cell.adj > 0 && (
                      <PixelText text={String(cell.adj)} className={s.cNum} />
                    )}
                  </>
                ) : (
                  <>
                {(!cell.open || !cell.mine) && (
                  <svg
                    className={`${s.pad} ${cell.open ? s.padGone : ""}`}
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    <LilyPad i={i} />
                  </svg>
                )}
                {!cell.open && !cell.flag && (i * 7) % 13 === 5 && (
                  <span className={s.lotus}>
                    <Lotus />
                  </span>
                )}
                {cell.flag && !cell.open && (
                  <span className={s.flag}>
                    <FlagIcon big />
                  </span>
                )}
                {cell.open && !cell.mine && cell.adj > 0 && (
                  <span className={s.num}>{cell.adj}</span>
                )}
                {cell.open && cell.mine && (
                  <span className={s.puffer}>
                    <Puffer angry={boom === i} />
                  </span>
                )}
                  </>
                )}
              </button>
            );
          })}
        </div>
        </div>
        </div>
        <Particles ref={particles} />
        <div className={s.popups} aria-hidden="true">
          {popups.map((p) => (
            <span
              key={p.id}
              className={`${s.popup} ${p.big ? s.popupBig : ""}`}
              style={{ left: p.x, top: p.y }}
            >
              {p.text}
            </span>
          ))}
        </div>
        {ringFlash && (
          <div className={s.ringFlash} role="status">
            <LifeRing size={56} />
            <strong>{t.lifeRingUsed}</strong>
          </div>
        )}

        {race &&
          !raceEnd &&
          (table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="minesweeper" />
          ) : (
            <RaceCountdown table={table} locale={locale} game="minesweeper" />
          ))}
        {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
        {race && raceEnd && profile && peekRace && (
          <PeekBar floating locale={locale} onBack={() => setPeekRace(false)} primary={raceEnd.primary} />
        )}
        {race && raceEnd && profile && !peekRace && (
          <div className={s.end} role="dialog" aria-label={raceEnd.title}>
            <div className={s.card} data-result={raceEnd.result === "won" ? "won" : "lost"}>
              <Mascot
                mood={raceEnd.result === "won" ? "win" : raceEnd.result === "lost" ? "lost" : "think"}
                size={104}
                hat={hat}
              />
              <h2 className={s.endTitle}>{raceEnd.result === "draw" && view?.reason === "draw" ? t.race.bothOut : raceEnd.title}</h2>
              {raceEnd.body && <p className={s.endBody}>{raceEnd.body}</p>}
              <div className={s.endGrid}>
                {raceEnd.cells.map((c) => (
                  <span key={c.label}>
                    <small>{c.label}</small>
                    <b>{c.value}</b>
                  </span>
                ))}
              </div>
              <div className={s.badges}>
                <span className={s.xpBadge}>{t.xpGained(raceEnd.xp)}</span>
                {raceEnd.leveled && <span className={s.hotBadge}>{t.levelUp(lvl.level)}</span>}
                {raceEnd.hats.length > 0 && <span className={s.hatBadge}>{t.newHat}</span>}
              </div>
              <div className={s.endActions}>
                {raceEnd.secondary && (
                  <button type="button" className={s.ghost} onClick={raceEnd.secondary.onClick}>
                    {raceEnd.secondary.label}
                  </button>
                )}
                <button type="button" className={s.play} onClick={raceEnd.primary.onClick} autoFocus>
                  {raceEnd.primary.label}
                </button>
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekRace(true)} />
            </div>
          </div>
        )}
        {!race && showEnd && profile && endInfo && peekWin && (
          <PeekBar floating locale={locale} onBack={() => setPeekWin(false)} primary={{ label: mode === "daily" && board.status === "won" ? t.next : t.playAgain, onClick: () => newGame(mode === "daily" && board.status === "won" ? "medium" : mode) }} />
        )}
        {!race && showEnd && profile && endInfo && !peekWin && (
          <div
            className={s.end}
            role="dialog"
            aria-label={board.status === "won" ? t.won : t.lost}
          >
            <div className={s.card} data-result={board.status}>
              <Mascot
                mood={board.status === "won" ? "win" : "lost"}
                size={104}
                hat={hat}
              />
              <h2 className={s.endTitle}>
                {board.status === "won" ? t.won : t.lost}
              </h2>
              {board.status === "won" ? (
                <div
                  className={s.starsRow}
                  aria-label={`${t.stars}: ${endInfo.stars}`}
                >
                  {[1, 2, 3].map((k) => (
                    <svg
                      key={k}
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      className={k <= endInfo.stars ? s.starOn : s.starOff}
                      style={{ animationDelay: `${k * 160}ms` }}
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2 l2.9 6.3 6.9 .7 -5.2 4.6 1.5 6.8 -6.1 -3.5 -6.1 3.5 1.5 -6.8 -5.2 -4.6 6.9 -.7 z"
                        fill="currentColor"
                      />
                    </svg>
                  ))}
                </div>
              ) : (
                <p className={s.endBody}>{t.lostBody}</p>
              )}
              <div className={s.endGrid}>
                <span>
                  <small>{t.score}</small>
                  <b>{score.toLocaleString()}</b>
                </span>
                <span>
                  <small>{t.time}</small>
                  <b>{fmtTime(elapsed)}</b>
                </span>
                <span>
                  <small>{mode === "daily" ? t.daily : t.streak}</small>
                  <b>
                    🔥 {mode === "daily" ? profile.dailyStreak : profile.streak}
                  </b>
                </span>
              </div>
              <div className={s.badges}>
                <span className={s.xpBadge}>{t.xpGained(endInfo.xp)}</span>
                {endInfo.leveled && (
                  <span className={s.hotBadge}>{t.levelUp(lvl.level)}</span>
                )}
                {newBest && <span className={s.hotBadge}>{t.newBest}</span>}
                {endInfo.hats.length > 0 && (
                  <span className={s.hatBadge}>{t.newHat}</span>
                )}
              </div>
              {profile.hats.length > 1 && (
                <div className={s.hatPicker} role="group" aria-label={t.newHat}>
                  {profile.hats.map((h) => (
                    <button
                      key={h}
                      type="button"
                      aria-pressed={hat === h}
                      className={s.hatBtn}
                      onClick={() => chooseHat(h)}
                      title={t.hats[h]}
                      aria-label={t.hats[h]}
                    >
                      <Mascot mood="idle" size={40} hat={h} />
                    </button>
                  ))}
                </div>
              )}
              {goal && <p className={s.nextHat}>{t.nextHat(goal)}</p>}
              <div className={s.endActions}>
                {mode === "daily" && board.status === "won" && (
                  <button type="button" className={s.ghost} onClick={share}>
                    {copied ? t.copied : t.share}
                  </button>
                )}
                <button
                  type="button"
                  className={s.play}
                  onClick={() =>
                    newGame(
                      mode === "daily" && board.status === "won"
                        ? "medium"
                        : mode,
                    )
                  }
                  autoFocus
                >
                  {mode === "daily" && board.status === "won"
                    ? t.next
                    : t.playAgain}
                </button>
              </div>
              <SeeBoardButton locale={locale} onClick={() => setPeekWin(true)} />
              <EmbedEndBrand locale={locale} />
            </div>
          </div>
        )}
      </div>

      {/* ---- Bottom controls ---- */}
      {lesson && (
        <p className={s.lessonNote} role="status">
          <span aria-hidden="true">🐸</span> {lesson.text}
        </p>
      )}
      {race && (
        <div className={s.raceBox}>
          <RaceStrip table={table} locale={locale} />
        </div>
      )}
      <div className={s.bottom}>
        <div className={s.modeSwitch} role="group" aria-label={t.mode}>
          <button
            type="button"
            aria-pressed={tapMode === "dig"}
            className={s.modeBtn}
            onClick={() => setTapMode("dig")}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 4 L20 10 L17 13 L11 7 Z M12.5 8.5 L4 17 L7 20 L15.5 11.5" />
            </svg>
            {t.dig}
          </button>
          <button
            type="button"
            aria-pressed={tapMode === "flag"}
            className={s.modeBtn}
            onClick={() => setTapMode("flag")}
          >
            <FlagIcon />
            {t.flag}
          </button>
        </div>
        {!race && <button
          type="button"
          className={s.toolBtn}
          onClick={useTeach}
          disabled={board.status === "won" || board.status === "lost"}
          title={t.teachBtn}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
          </svg>
          <span>{t.teachBtn}</span>
        </button>}
        {!race && <span
          className={`${s.ringSlot} ${ring ? "" : s.ringGone}`}
          title={t.lifeRing}
          aria-label={`${t.lifeRing}: ${ring ? 1 : 0}`}
        >
          <LifeRing size={30} />
        </span>}
        {!race && <button type="button" className={s.newBtn} onClick={() => newGame()}>
          {t.newGame}
        </button>}
      </div>
      {race && (
        <div className={s.raceBox}>
          <OnlineBar table={table} locale={locale} showTurn={false} />
        </div>
      )}
      <div className={s.footerRow}>
        <p className={s.hint}>
          <CoachHelp />
          {race ? t.race.help : mode === "daily" && dailyDone && board.status !== "playing"
            ? t.dailyDone
            : t.hint}
        </p>
        <div className={s.audio}>
          <ClassicSwitch locale={locale} on={classic} onToggle={toggleClassic} />
          <button
            type="button"
            className={s.icon}
            aria-pressed={!muted}
            aria-label={t.sound}
            onClick={() => {
              setMuted(!muted);
              setMutedState(!muted);
            }}
          >
            {muted ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 L22 14 M22 9 L17 14" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M17 9 C18.5 10.5 18.5 13.5 17 15 M19.5 6.5 C22.5 9.5 22.5 14.5 19.5 17.5" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className={s.icon}
            aria-pressed={music}
            aria-label={t.music}
            onClick={() => {
              setMusic(!music);
              setMusicState(!music);
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18 V6 L20 4 V16" />
              <circle cx="6.5" cy="18" r="2.5" />
              <circle cx="17.5" cy="16" r="2.5" />
              {!music && <path d="M3 3 L21 21" />}
            </svg>
          </button>
        </div>
      </div>
      <span className="sr-only">
        {t.best}: {best !== null ? fmtTime(best) : "-"}
      </span>
    </div>
  );
}

/**
 * The lily pad, drawn once and reused by every tile with <use>. Keeping the
 * gradient, veins and notch in one symbol (no per-tile filters or masks) is
 * what keeps 200+ pads smooth on phones.
 */
function LilyDefs() {
  const pad = "M50 50 L93 36 A44 44 0 1 1 85 25 Z";
  // the underside has a wider notch so none of it shows through the top's cut-out
  const underPad = "M50 50 L93 41 A44 44 0 1 1 82.7 20.6 Z";
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="gl-lily-a" cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#C6F56A" />
          <stop offset="40%" stopColor="#86D23A" />
          <stop offset="80%" stopColor="#4C9C24" />
          <stop offset="100%" stopColor="#37801A" />
        </radialGradient>
        <radialGradient id="gl-lily-b" cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#B4EC5C" />
          <stop offset="40%" stopColor="#74C232" />
          <stop offset="80%" stopColor="#3F8C1E" />
          <stop offset="100%" stopColor="#2E7016" />
        </radialGradient>
        <radialGradient id="gl-lily-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="#04202B" stopOpacity=".45" />
          <stop offset="100%" stopColor="#04202B" stopOpacity="0" />
        </radialGradient>
        {/* Unrotated: soft shadow under the pad and a faint ripple ring on the water */}
        <symbol id="gl-lily-base" viewBox="0 0 100 100">
          <ellipse
            cx="51"
            cy="58"
            rx="50"
            ry="45"
            fill="url(#gl-lily-shadow)"
          />
        </symbol>
        {/* The pad's edge, shown a few px lower so the pad has thickness */}
        <symbol id="gl-lily-under" viewBox="0 0 100 100">
          <path d={underPad} fill="#245E12" />
        </symbol>
        {[
          ["gl-lily-top-a", "gl-lily-a"],
          ["gl-lily-top-b", "gl-lily-b"],
        ].map(([id, fill]) => (
          <symbol key={id} id={id} viewBox="0 0 100 100">
            <path d={pad} fill={`url(#${fill})`} />
            <g fill="none" strokeLinecap="round">
              <path
                d="M50 50 Q46 28 50 7 M50 50 Q34 34 20 18 M50 50 Q28 48 7 46 M50 50 Q32 64 17 80 M50 50 Q50 72 47 94 M50 50 Q66 70 79 83 M50 50 Q72 56 93 58"
                stroke="#2F7A1C"
                strokeOpacity=".35"
                strokeWidth="2.4"
              />
              <path
                d="M50 50 Q46 28 50 7 M50 50 Q34 34 20 18 M50 50 Q28 48 7 46 M50 50 Q32 64 17 80 M50 50 Q50 72 47 94 M50 50 Q66 70 79 83 M50 50 Q72 56 93 58"
                stroke="#D8FF9A"
                strokeOpacity=".35"
                strokeWidth="0.9"
                transform="translate(-0.8 -0.8)"
              />
            </g>
            <path
              d={pad}
              fill="none"
              stroke="#1E5410"
              strokeOpacity=".55"
              strokeWidth="1.4"
            />
            <path
              d="M14 46 A36 36 0 0 1 40 15"
              stroke="#F2FFD0"
              strokeOpacity=".55"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="50" cy="50" r="2.6" fill="#2F7A1C" opacity=".5" />
          </symbol>
        ))}
        <radialGradient id="gl-dew" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E4FFF8" stopOpacity=".8" />
          <stop offset="100%" stopColor="#9FE6D8" stopOpacity=".5" />
        </radialGradient>
        <symbol id="gl-dew-drop" viewBox="0 0 100 100">
          <circle
            cx="66"
            cy="68"
            r="5.5"
            fill="url(#gl-dew)"
            stroke="#3E8F1E"
            strokeOpacity=".4"
            strokeWidth=".8"
          />
          <circle cx="64.5" cy="66.3" r="1.6" fill="#FFFFFF" />
        </symbol>
      </defs>
    </svg>
  );
}

/** One lily pad: shadow and ripple stay put, the leaf itself turns per tile. */
function LilyPad({ i }: { i: number }) {
  const rot = (i * 73) % 360;
  const top = (i * 5) % 3 === 0 ? "#gl-lily-top-b" : "#gl-lily-top-a";
  return (
    <>
      <use href="#gl-lily-base" />
      <use
        href="#gl-lily-under"
        transform={`translate(0 3.5) rotate(${rot} 50 50)`}
      />
      <use href={top} transform={`rotate(${rot} 50 50)`} />
      {i % 4 === 1 && <use href="#gl-dew-drop" />}
    </>
  );
}

function FlagIcon({ big }: { big?: boolean }) {
  const sz = big ? "100%" : 18;
  return (
    <svg width={sz} height={sz} viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="11" cy="28.6" rx="6.5" ry="2" fill="#06151E" opacity=".3" />
      <path
        d="M10.6 28.5 V4.5"
        stroke="#4A2C10"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M10.2 28 V5"
        stroke="#8A5A2B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12 5 C17.5 2.8 20 7.6 27 5.6 L24.6 11.4 L27 16.8 C20 18.8 17.5 14 12 16.2 Z"
        fill="#FF6B2C"
        stroke="#A8360A"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.4 C17.5 10.2 20 15 27 13 L27 16.8 C20 18.8 17.5 14 12 16.2 Z"
        fill="#D9531A"
        opacity=".55"
      />
      <path
        d="M14 7.6 C16.8 6.6 18.6 8.6 21.6 8"
        stroke="#FFD2B8"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="10.6"
        cy="4.4"
        r="2.2"
        fill="#FFC93C"
        stroke="#A8700A"
        strokeWidth=".8"
      />
      <ellipse cx="10.6" cy="27.6" rx="3.6" ry="1.4" fill="#245E12" />
    </svg>
  );
}

function LifeRing({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="14"
        fill="none"
        stroke="#EEF6EE"
        strokeWidth="9"
      />
      <circle
        cx="20"
        cy="20"
        r="14"
        fill="none"
        stroke="#FF6B2C"
        strokeWidth="9"
        strokeDasharray="11 11"
      />
      <circle
        cx="20"
        cy="20"
        r="14"
        fill="none"
        stroke="#06151E"
        strokeWidth="1.2"
        opacity=".5"
      />
      <circle
        cx="20"
        cy="20"
        r="9.5"
        fill="none"
        stroke="#06151E"
        strokeWidth="1.2"
        opacity=".5"
      />
      <circle
        cx="20"
        cy="20"
        r="18.5"
        fill="none"
        stroke="#06151E"
        strokeWidth="1.2"
        opacity=".5"
      />
    </svg>
  );
}

function Lotus() {
  return (
    <svg viewBox="0 0 40 32" width="100%" aria-hidden="true">
      <path d="M20 28 C10 28 4 22 4 17 C10 18 14 21 20 28 Z" fill="#E85D8E" />
      <path d="M20 28 C30 28 36 22 36 17 C30 18 26 21 20 28 Z" fill="#E85D8E" />
      <path d="M20 28 C12 22 10 12 13 6 C18 10 20 18 20 28 Z" fill="#FF8FB4" />
      <path d="M20 28 C28 22 30 12 27 6 C22 10 20 18 20 28 Z" fill="#FF8FB4" />
      <path d="M20 28 C16 20 16 9 20 2 C24 9 24 20 20 28 Z" fill="#FFC2D6" />
      <path
        d="M20 6 C21.5 11 21.5 18 20 24"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity=".7"
        fill="none"
      />
      <circle cx="20" cy="24" r="2.4" fill="#FFC93C" />
    </svg>
  );
}

/* ---------- Classic look drawings (our own simple SVGs) ---------- */

/** The round restart button's face: smiling, "oh" while a square is held, shades on a win, dazed on a loss. */
function ClassicFace({ look }: { look: "smile" | "oh" | "cool" | "dead" }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#ffd400" stroke="#000" strokeWidth="1.2" />
      {look === "cool" ? (
        <>
          <path d="M3.4 9.2 H20.6" stroke="#000" strokeWidth="1.3" />
          <path d="M5.2 9 H10.8 L10.2 12.6 Q7.8 14 5.8 12.6 Z M13.2 9 H18.8 L18.2 12.6 Q15.8 14 13.8 12.6 Z" fill="#000" />
        </>
      ) : look === "dead" ? (
        <path d="M6.6 7.6 L9.8 10.8 M9.8 7.6 L6.6 10.8 M14.2 7.6 L17.4 10.8 M17.4 7.6 L14.2 10.8" stroke="#000" strokeWidth="1.4" strokeLinecap="square" />
      ) : (
        <>
          <rect x="7.2" y="7.6" width="2.4" height="2.8" fill="#000" />
          <rect x="14.4" y="7.6" width="2.4" height="2.8" fill="#000" />
        </>
      )}
      {look === "oh" ? (
        <ellipse cx="12" cy="16.2" rx="2.2" ry="2.6" fill="#000" />
      ) : look === "dead" ? (
        <path d="M7.6 17.6 Q12 13.4 16.4 17.6" fill="none" stroke="#000" strokeWidth="1.5" />
      ) : (
        <path d="M7 14.4 Q12 19.4 17 14.4" fill="none" stroke="#000" strokeWidth="1.5" />
      )}
    </svg>
  );
}

/** A black round mine with eight spikes and a white glint; crossed out when it marks a wrong flag. */
function ClassicMine({ crossed }: { crossed?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="100%" height="100%" aria-hidden="true">
      <path d="M8 1.5 V14.5 M1.5 8 H14.5" stroke="#000" strokeWidth="1.3" />
      <path d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5" stroke="#000" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="4.6" fill="#000" />
      <rect x="5.5" y="5.5" width="2" height="2" fill="#fff" />
      {crossed && <path d="M2 2 L14 14 M14 2 L2 14" stroke="#e00000" strokeWidth="1.6" />}
    </svg>
  );
}

/** A red pennant on a thin black pole with a stepped base. */
function ClassicFlag() {
  return (
    <svg viewBox="0 0 16 16" width="100%" height="100%" aria-hidden="true">
      <path d="M9.6 2.4 V9 L3.6 5.7 Z" fill="#e00000" />
      <rect x="8.6" y="2.4" width="1.4" height="9" fill="#000" />
      <rect x="6" y="10.8" width="6.6" height="1.4" fill="#000" />
      <rect x="4.4" y="12" width="9.8" height="1.8" fill="#000" />
    </svg>
  );
}

/** The "mine": a grumpy pufferfish, puffed and spiky. */
function Puffer({ angry }: { angry: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="100%"
      height="100%"
      aria-hidden="true"
      overflow="visible"
    >
      <ellipse cx="33" cy="58" rx="20" ry="4" fill="#5A3A10" opacity=".25" />
      <defs>
        <radialGradient id={angry ? "pfA" : "pfB"} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor={angry ? "#FFE3A0" : "#FFF1C4"} />
          <stop offset="60%" stopColor={angry ? "#FFB23C" : "#FFC93C"} />
          <stop offset="100%" stopColor={angry ? "#D9640F" : "#C9861A"} />
        </radialGradient>
      </defs>
      {Array.from({ length: 14 }, (_, k) => {
        const a = (k / 14) * Math.PI * 2;
        const x1 = 32 + Math.cos(a) * 18;
        const y1 = 33 + Math.sin(a) * 18;
        const x2 = 32 + Math.cos(a) * 28;
        const y2 = 33 + Math.sin(a) * 28;
        return (
          <path
            key={k}
            d={`M${x1} ${y1} L${x2} ${y2}`}
            stroke="#8A4B0E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M52 33 l9 -7 v14 z" fill="#E08A1F" />
      <circle
        cx="32"
        cy="33"
        r="20"
        fill={`url(#${angry ? "pfA" : "pfB"})`}
        stroke="#8A4B0E"
        strokeWidth="1.5"
      />
      <ellipse cx="30" cy="42" rx="11" ry="6" fill="#FFF6DA" opacity=".8" />
      <circle
        cx="24"
        cy="27"
        r="6"
        fill="#FFFFFF"
        stroke="#8A4B0E"
        strokeWidth="1.2"
      />
      <circle
        cx="38"
        cy="27"
        r="6"
        fill="#FFFFFF"
        stroke="#8A4B0E"
        strokeWidth="1.2"
      />
      <circle cx="25" cy="28" r="3" fill="#06151E" />
      <circle cx="37" cy="28" r="3" fill="#06151E" />
      <path
        d="M18 19 l10 4 M44 19 l-10 4"
        stroke="#5E3B1A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <ellipse cx="31" cy="37" rx="4" ry="3" fill="#B8323C" />
      <circle cx="22" cy="24" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}
