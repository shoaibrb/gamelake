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
import { createPortal } from "react-dom";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import type { ReactNode } from "react";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally, type VsMode } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { equippedOf } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { persona } from "../shared/persona";
import { HopFace } from "../shared/HopFace";
import { chatOpen } from "../shared/roomSlots";
import { FramedAvatar, nameClass } from "@/components/Flair";
import { FRAME_LOOK, parseFlair } from "@/lib/rewards";
import { ludoSfx } from "./audio";
import { FindingCard, LudoStart, SetupBoard, SetupFrame, type YardSeat } from "./LudoStart";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  HOME,
  LAST_MAIN,
  applyMove,
  botMove,
  legalMoves,
  newGame,
  nextTurn,
  rankMoves,
  SEATS,
  tokenXY,
  type Level,
  type Move,
  type Player,
  type Scored,
  type State,
} from "./engine";
import { Board, TokenArt, COLORS } from "./Board";
import { ludoStrings } from "./strings";
import s from "./ludo.module.css";

type Phase = "setup" | "roll" | "rolling" | "pick" | "moving" | "over";

/** What the table server sends for a Ludo game (see tables/src/plugins/ludo.ts). Engine player i is table seat i. */
type OnlineGame = {
  /** Board seat of each table seat. */
  players: number[];
  tokens: number[][];
  cur: number;
  sixes: number;
  /** The roll waiting for a token, or null when the seat to move has to roll. */
  die: number | null;
  n: number;
  roll: { seat: number; die: number; n: number; then: "pick" | "none" | "three" } | null;
  last: { seat: number; token: number; from: number; to: number; caps: [number, number][]; n: number } | null;
};
/** A player sitting at your table in a 4-player game on this device (Play with no table server): looks like anyone else. */
type Bot = { name: string; level: number; cc: string; frame: string; avatar: string };
/** The country a page's language most likely plays from (one bot in three comes from there). Two letters a language, kept as one
 *  string so the per-language text slicer leaves it alone. */
const NEAR = new Map("es:ES pt:BR tr:TR fr:FR de:DE pl:PL it:IT nl:NL sv:SE ja:JP ko:KR".split(" ").map((x) => x.split(":") as [string, string]));
const newBots = (locale: Locale): Bot[] => {
  const taken: string[] = [];
  return [0, 1, 2].map(() => {
    const p = persona(Math.random, NEAR.get(locale) ?? null, taken);
    taken.push(p.name);
    const [frame = "none", , avatar = "letter"] = p.hat.split("~");
    return { name: p.name, level: p.level, cc: p.cc, frame, avatar };
  });
};
type Save = {
  mode: VsMode;
  count: number;
  bots?: Bot[];
  game: State;
  caps: number[];
  sixes: number[];
};
const SAVE = "gl-ludo-save";
const FAST = "gl-ludo-fast";

/** Timings in ms: [normal, fast] */
const T = {
  roll: [520, 260],
  step: [150, 70],
  botRoll: [420, 120],
  botMove: [320, 110],
  after: [260, 90],
  pause: [850, 420],
  auto: [420, 220],
};

function store<V>(k: string, v?: V | null): V | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as V) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

function pick<V>(l: readonly V[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** Die face pips (3×3 grid positions). */
const PIPS: Record<number, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
const FACE_ROT: Record<number, string> = {
  1: "rotateX(0deg) rotateY(0deg)",
  2: "rotateY(-90deg)",
  3: "rotateX(-90deg)",
  4: "rotateX(90deg)",
  5: "rotateY(90deg)",
  6: "rotateY(180deg)",
};

function Die({
  value,
  rolling,
  color,
  live,
  label,
  onRoll,
}: {
  value: number;
  rolling: boolean;
  color: string;
  live: boolean;
  label: string;
  onRoll: () => void;
}) {
  return (
    <button
      type="button"
      className={`${s.dieBtn} ${live ? s.dieLive : ""}`}
      style={{ "--pc": color } as CSSProperties}
      onClick={onRoll}
      disabled={!live}
      aria-label={`${label}: ${value}`}
    >
      <span className={`${s.dieSpin} ${rolling ? s.spinning : ""}`}>
        <span
          className={s.cube}
          style={{
            transform: `rotateX(-16deg) rotateY(22deg) ${FACE_ROT[value]}`,
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((f) => (
            <span key={f} className={`${s.face} ${s[`f${f}`]}`}>
              {Array.from({ length: 9 }, (_, k) => (
                <i
                  key={k}
                  className={PIPS[f].includes(k) ? s.pip : undefined}
                />
              ))}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}

export function Ludo({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = ludoStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("medium");
  const [count, setCount] = useState(2);
  const [game, setGameState] = useState<State>(() =>
    newGame([
      { seat: 0, kind: "human", char: 0 },
      { seat: 2, kind: "bot", char: 1 },
    ]),
  );
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [die, setDie] = useState(6);
  const [moves, setMoves] = useState<Move[]>([]);
  const [anim, setAnim] = useState<{
    pi: number;
    token: number;
    pos: number;
    step: number;
  } | null>(null);
  const [lastMoved, setLastMoved] = useState<[number, number] | null>(null);
  /** Each player's last roll, shown small on their seat. */
  const [lastRolls, setLastRolls] = useState<number[]>([0, 0, 0, 0]);
  const [fast, setFast] = useState(false);
  const [teachOn, setTeachOn] = useState(false);
  const [hint, setHint] = useState<(Scored & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupTitle);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  // the latest values, for timers
  const gameRef = useRef(game);
  const finishRef = useRef<(g: State, w: number) => void>(() => {});
  const phaseRef = useRef<Phase>("setup");
  const movesRef = useRef<Move[]>([]);
  const dieRef = useRef(6);
  const fastRef = useRef(false);
  const teachRef = useRef(false);
  const modeRef = useRef<AnyVsMode>("medium");
  const [bots, setBotsState] = useState<Bot[]>([]);
  const botsRef = useRef<Bot[]>([]);
  const setBots = (b: Bot[]) => {
    botsRef.current = b;
    setBotsState(b);
  };
  /** Play pressed: looking for three others (at a quick table, or the bots sitting down here). */
  const [matching, setMatching] = useState<null | { local: boolean; at: number }>(null);
  const matchingRef = useRef(matching);
  matchingRef.current = matching;
  const countRef = useRef(2);
  const stats = useRef({ caps: [0, 0, 0, 0], sixes: [0, 0, 0, 0] });
  const timers = useRef<number[]>([]);
  /** Online: what a tap or key does (set each render, used by the handlers above it). */
  const onlineAct = useRef<{ roll: () => void; tap: (pi: number, tok: number) => void }>({ roll: () => {}, tap: () => {} });

  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const later = (key: keyof typeof T, fn: () => void, mult = 1) => {
    const ms = T[key][fastRef.current ? 1 : 0] * mult;
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const nameOf = (g: State, pi: number) => {
    const p = g.players[pi];
    if (modeRef.current === "2p") return t.player(pi + 1);
    if (pi > 0 && botsRef.current[pi - 1]) return botsRef.current[pi - 1].name;
    return t.names[p.char];
  };
  const level = (): Level =>
    modeRef.current === "2p" || modeRef.current === "online" ? "medium" : modeRef.current;

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "ludo",
    locale,
    // Play found no table to sit at: the players sit down here instead
    onNoOpponent: () => startLocalMatch(),
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) ludoSfx.step(2);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      modeRef.current = "online";
      setMode("online");
      setTally(readTally("ludo-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.game?.players?.length && (sv.mode === "2p" || sv.bots?.length)) {
      modeRef.current = sv.mode;
      countRef.current = sv.count;
      setBots(sv.bots ?? []);
      setMode(sv.mode);
      setCount(sv.count);
      setTally(readTally(`ludo-${sv.mode}`));
      stats.current = {
        caps: sv.caps ?? [0, 0, 0, 0],
        sixes: sv.sixes ?? [0, 0, 0, 0],
      };
      setGame(sv.game);
      startTurn(sv.game, true);
    } else setTally(readTally("ludo-medium"));
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Back to the "who's playing" card for a mode. */
  const toSetup = (m: AnyVsMode) => {
    clearTimers();
    modeRef.current = m;
    setMode(m);
    setTally(readTally(`ludo-${m}`));
    setEnd(null);
    setAnim(null);
    setMoves([]);
    setHint(null);
    setLastMoved(null);
    store(SAVE, null);
    if (m === "medium") countRef.current = 4;
    const n = countRef.current;
    setGame(
      newGame(
        SEATS[n].map((seat, i) => ({
          seat,
          kind: m === "2p" || i === 0 ? "human" : "bot",
          char: i,
        })),
      ),
    );
    setPhase("setup");
    say("idle", m === "online" ? o.pickTitle : t.setupTitle);
  };

  const begin = () => {
    unlock();
    clearTimers();
    const m = modeRef.current;
    const n = countRef.current;
    const players: Player[] = SEATS[n].map((seat, i) => ({
      seat,
      kind: m === "2p" || i === 0 ? "human" : "bot",
      char: i,
    }));
    stats.current = { caps: [0, 0, 0, 0], sixes: [0, 0, 0, 0] };
    setEnd(null);
    setLastMoved(null);
    setLastRolls([0, 0, 0, 0]);
    ludoSfx.start();
    startTurn(newGame(players));
  };

  /** Play: three others for a 4-player game, at a quick table when the table server answers (fillers take the seats nobody
   *  comes for), else three players sit down here. Hops never plays in a match (Shoaib, 30 Nov 2026). */
  function startMatch() {
    unlock();
    clearTimers();
    setEnd(null);
    if (!embedded && table.available !== false) {
      modeRef.current = "online";
      setMode("online");
      setTally(readTally("ludo-online"));
      table.setProblem(null);
      setMatching({ local: false, at: Date.now() });
      void table.quickMatch(false, 4);
    } else startLocalMatch();
  }
  function startLocalMatch() {
    clearTimers();
    modeRef.current = "medium";
    setMode("medium");
    countRef.current = 4;
    setCount(4);
    setBots(newBots(locale));
    setMatching({ local: true, at: Date.now() });
  }
  function cancelMatch() {
    if (matchingRef.current && !matchingRef.current.local) table.leave();
    setMatching(null);
    toSetup("medium");
  }

  const pointOf = (x: number, y: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return {
      x: b.left - st.left + (x / 15) * b.width,
      y: b.top - st.top + (y / 15) * b.height,
    };
  };

  function startTurn(g: State, resumed = false) {
    setGame(g);
    setMoves([]);
    movesRef.current = [];
    setHint(null);
    setPhase("roll");
    store<Save>(SAVE, {
      mode: modeRef.current as VsMode,
      count: countRef.current,
      bots: botsRef.current,
      game: g,
      caps: stats.current.caps,
      sixes: stats.current.sixes,
    });
    const p = g.players[g.cur];
    if (p.kind === "bot") {
      say(p.char === 1 ? "think" : "idle", t.rolling(nameOf(g, g.cur)));
      later("botRoll", () => doRoll(), g.sixes ? 0.8 : 1);
    } else if (resumed) say("happy", t.resume);
    else if (g.sixes) say("happy", t.six);
    else if (modeRef.current === "2p") say("idle", t.passTo(nameOf(g, g.cur)));
    else say("idle", t.tapRoll);
  }

  function doRoll() {
    if (phaseRef.current !== "roll") return;
    setPhase("rolling");
    const g = gameRef.current;
    const d = 1 + Math.floor(Math.random() * 6);
    ludoSfx.roll(fastRef.current);
    later("roll", () => {
      dieRef.current = d;
      setDie(d);
      setLastRolls((r) => r.map((x, i) => (i === g.cur ? d : x)));
      if (g.players[g.cur].kind === "human") haptic(8);
      resolveRoll(g, d);
    });
  }

  function resolveRoll(g0: State, d: number) {
    let g = g0;
    const human = g.players[g.cur].kind === "human";
    if (d === 6) {
      g = { ...g, sixes: g.sixes + 1 };
      stats.current.sixes[g.cur]++;
      if (g.sixes >= 3) {
        setGame(g);
        setPhase("moving");
        say(human ? "nervous" : "think", t.threeSixes);
        ludoSfx.none();
        later("pause", () => startTurn(nextTurn(g)), 1.3);
        return;
      }
    }
    setGame(g);
    const ms = legalMoves(g, d);
    if (!ms.length) {
      setPhase("moving");
      if (human) say("think", t.noMove);
      else say("think", t.onlineNoMove(nameOf(g, g.cur)));
      later(
        "pause",
        () => startTurn(d === 6 ? g : nextTurn(g)),
        human ? 1 : 0.6,
      );
      return;
    }
    if (!human) {
      const m = botMove(g, d, level());
      setPhase("moving");
      later("botMove", () => doMove(g, d, m ?? ms[0]));
      return;
    }
    setMoves(ms);
    movesRef.current = ms;
    setPhase("pick");
    if (ms.length === 1) {
      // only one thing to do: do it after a short beat so you can see it
      later("auto", () => {
        if (phaseRef.current === "pick") doMove(g, d, ms[0]);
      });
      return;
    }
    if (teachRef.current) showHint(g, d);
    else say("idle", `${t.youRolled(d)} ${t.pick}`);
  }

  function showHint(g: State, d: number) {
    const best = rankMoves(g, d)[0];
    if (!best) return;
    const victim = best.victim !== undefined ? nameOf(g, best.victim) : "";
    const text =
      best.reason === "capture"
        ? t.teach.capture(victim)
        : t.teach[best.reason];
    setHint({ ...best, text });
    say("think", text);
  }

  function doMove(g: State, d: number, m: Move) {
    if (phaseRef.current !== "pick" && phaseRef.current !== "moving") return;
    setPhase("moving");
    setMoves([]);
    movesRef.current = [];
    setHint(null);
    const pi = g.cur;
    const steps: number[] =
      m.from < 0
        ? [0]
        : Array.from({ length: m.to - m.from }, (_, k) => m.from + k + 1);
    const seat = g.players[pi].seat;
    steps.forEach((pos, k) => {
      later(
        "step",
        () => {
          setAnim({ pi, token: m.token, pos, step: k });
          ludoSfx.step(k);
        },
        k,
      );
    });
    later(
      "step",
      () => {
        const r = applyMove(g, m);
        setAnim(null);
        setLastMoved([pi, m.token]);
        setGame(r.state);
        const human = g.players[pi].kind === "human";
        const [lx, ly] = tokenXY(seat, m.token, m.to);
        const pt = pointOf(lx, ly);
        particles.current?.ripple(pt.x, pt.y, 30, COLORS[g.players[pi].char]);
        if (r.captured.length) {
          stats.current.caps[pi] += r.captured.length;
          particles.current?.splash(pt.x, pt.y, 18);
          ludoSfx.capture();
          haptic([20, 30, 20]);
          const vi = r.captured[0][0];
          const by = nameOf(g, pi);
          const victim = nameOf(g, vi);
          const victimHuman = g.players[vi].kind === "human";
          if (modeRef.current === "2p") say("happy", t.captured(by, victim));
          else if (human)
            say(
              g.players[vi].char === 1 ? "nervous" : "happy",
              t.youCaptured(victim),
            );
          else if (victimHuman)
            say(
              g.players[pi].char === 1 ? "happy" : "nervous",
              t.lostToken(by),
            );
          else say("think", t.captured(by, victim));
        } else if (r.home) {
          ludoSfx.home();
          if (human) say("happy", t.home);
        }
        if (r.won) {
          finish(r.state, pi);
          return;
        }
        const next = d === 6 ? r.state : nextTurn(r.state);
        later("after", () => startTurn(next), r.captured.length ? 2.5 : 1);
      },
      steps.length,
    );
  }

  // tests only: end the game on this device with a winner (the end card without playing a whole game)
  useEffect(() => {
    if (!(window as unknown as { __GL_TEST__?: unknown }).__GL_TEST__) return;
    (window as unknown as { __ludoEnd?: (w: number) => void }).__ludoEnd = (w: number) => finishRef.current(gameRef.current, w);
  }, []);
  function finish(g: State, winner: number) {
    setPhase("over");
    store(SAVE, null);
    const m = modeRef.current;
    const youWon = m === "2p" || winner === 0;
    const result: "won" | "lost" = youWon ? "won" : "lost";
    // a game on this device (no table server reached) is practice: wins count on the Online board only, at the table
    const r = finishVs("ludo", m, result, null, m !== "2p");
    setProfile(r.profile);
    setTally(r.tally);
    const winName = nameOf(g, winner);
    if (youWon) {
      setTimeout(() => {
        ludoSfx.won();
        haptic([20, 40, 20]);
      }, 300);
      say(
        m === "2p" ? "win" : "lost",
        m === "2p" ? t.wins(winName) : pick(v.hop.lost),
      );
    } else {
      ludoSfx.lost();
      say(
        g.players[winner].char === 1 ? "win" : "think",
        g.players[winner].char === 1 ? pick(v.hop.win) : t.wins(winName),
      );
    }
    const who = m === "2p" ? winner : 0;
    // stars: how far the best rival still was from finishing
    const rivalsHome = Math.max(
      ...g.tokens.map((ts, i) =>
        i === winner ? 0 : ts.filter((p) => p >= HOME).length,
      ),
    );
    const stars = rivalsHome === 0 ? 3 : rivalsHome <= 2 ? 2 : 1;
    setTimeout(
      () =>
        setEnd({
          result,
          title:
            m === "2p" ? t.wins(winName) : youWon ? v.youWin : t.wins(winName),
          body: undefined,
          stars: m === "2p" ? undefined : youWon ? stars : 0,
          cells: [
            { label: t.captures, value: String(stats.current.caps[who]) },
            { label: t.sixes, value: String(stats.current.sixes[who]) },
            m === "2p"
              ? {
                  label: t.homeCount,
                  value: `${g.tokens[who].filter((p) => p >= HOME).length}/4`,
                }
              : { label: v.wins, value: String(r.tally.w) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: begin },
          secondary: { label: t.changePlayers, onClick: () => toSetup(m) },
        }),
      1400,
    );
  }
  finishRef.current = finish;

  const tapToken = (pi: number, tok: number) => {
    if (modeRef.current === "online") return onlineAct.current.tap(pi, tok);
    if (phaseRef.current !== "pick") return;
    const g = gameRef.current;
    if (pi !== g.cur || g.players[pi].kind !== "human") return;
    const pos = g.tokens[pi][tok];
    const m = movesRef.current.find((mm) => mm.from === pos);
    if (!m) {
      ludoSfx.nope();
      return;
    }
    unlock();
    doMove(g, dieRef.current, { ...m, token: tok });
  };

  const roll = () => {
    unlock();
    if (modeRef.current === "online") return onlineAct.current.roll();
    const g = gameRef.current;
    if (phaseRef.current === "roll" && g.players[g.cur].kind === "human")
      doRoll();
  };

  // keyboard: Space/Enter rolls, 1–4 moves a token
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      if (modeRef.current === "online") {
        if ((e.key === " " || e.key === "Enter") && !(el && el.tagName === "BUTTON")) {
          e.preventDefault();
          roll();
        } else if (/^[1-4]$/.test(e.key)) onlineAct.current.tap(-1, Number(e.key) - 1);
        return;
      }
      if (
        (e.key === " " || e.key === "Enter") &&
        phaseRef.current === "roll" &&
        !(el && el.tagName === "BUTTON")
      ) {
        e.preventDefault();
        roll();
      } else if (/^[1-4]$/.test(e.key) && phaseRef.current === "pick") {
        tapToken(gameRef.current.cur, Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTeach = () => {
    const on = !teachRef.current;
    teachRef.current = on;
    setTeachOn(on);
    if (on && phaseRef.current === "pick" && movesRef.current.length > 1)
      showHint(gameRef.current, dieRef.current);
    if (!on) setHint(null);
  };
  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  // no difficulty: Play finds three others (Shoaib, 30 Nov 2026: "it's a dice roll game")
  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "medium", label: t.fourPlayers },
    { id: "2p", label: t.withFriends },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];

  // ---- online: the table server owns the game and rolls the die ----------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "ludo",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("ludo-online"));
    },
    setEnd,
    say,
    sounds: { won: ludoSfx.won, lost: ludoSfx.lost },
    // Hops narrates the rolls and moves himself, below
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;
  const me = view?.you ?? 0;
  /** Everyone sees their own pond at the bottom left: the board turns by the local seat. */
  const turnBy = og ? (og.players[me] ?? 0) : 0;
  const disp = (boardSeat: number) => (boardSeat - turnBy + 4) % 4;
  const oPlayersKey = og ? `${og.players.join()}:${turnBy}` : "";
  const oPlayers: Player[] = useMemo(
    () => (og ? og.players.map((b, i) => ({ seat: (b - turnBy + 4) % 4, kind: "human" as const, char: i })) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [oPlayersKey],
  );
  /** Tokens as drawn: lags the server by one move while that move hops along. */
  const [oTokens, setOTokens] = useState<number[][] | null>(null);
  const oTokensRef = useRef<number[][] | null>(null);
  const [oRolling, setORolling] = useState(false);
  const [oBusy, setOBusy] = useState(false);
  const otimers = useRef<number[]>([]);
  const seen = useRef<{ round: number; n: number } | null>(null);
  const oName = (i: number) => (i === me ? o.you : round.nameOf(i));
  const showTokens = (ts: number[][] | null) => {
    oTokensRef.current = ts;
    setOTokens(ts);
  };
  const clearOTimers = () => {
    otimers.current.forEach((id) => clearTimeout(id));
    otimers.current = [];
  };
  const oLater = (ms: number, fn: () => void) => otimers.current.push(window.setTimeout(fn, ms));

  // a new event from the table: spin the die, hop the token along, and Hops says what happened
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      clearOTimers();
      showTokens(null);
      setORolling(false);
      setOBusy(false);
      return;
    }
    const prev = seen.current;
    if (prev && prev.round === view.round && prev.n === og.n) return;
    seen.current = { round: view.round, n: og.n };
    clearOTimers();
    setAnim(null);
    setORolling(false);
    setOBusy(false);
    const playing = view.status === "playing";
    const myTurnNow = playing && og.cur === me;
    /** Whose turn it is now, said after whatever just happened. */
    const sayTurn = () => {
      if (!playing) return;
      if (!myTurnNow) say("think", o.theirTurn(oName(og.cur)));
      else if (og.die !== null) say("idle", t.pick);
      else say(og.sixes ? "happy" : "idle", og.sixes ? t.six : t.tapRoll);
    };
    const L = og.last;
    const R = og.roll;
    // a new round, or (re)joining a game in progress: just show it
    if (!prev || prev.round !== view.round || og.n - prev.n > 1) {
      showTokens(og.tokens);
      setLastMoved(null);
      if (playing && og.n === 0) ludoSfx.start();
      sayTurn();
      return;
    }
    if (R && R.n === og.n) {
      // a roll: the die spins for everyone
      showTokens(og.tokens);
      setORolling(true);
      ludoSfx.roll();
      oLater(T.roll[0], () => {
        setORolling(false);
        setLastRolls((r) => r.map((x, i) => (i === R.seat ? R.die : x)));
        if (R.seat === me) haptic(8);
        if (R.then !== "pick" && R.seat !== me && myTurnNow) sayTurn();
        else if (R.then === "three") {
          ludoSfx.none();
          say(R.seat === me ? "nervous" : "think", R.seat === me ? t.threeSixes : t.onlineThree(oName(R.seat)));
        } else if (R.then === "none") {
          if (R.seat === me && R.die !== 6) say("think", t.noMove);
          else if (R.seat !== me) say("think", t.onlineNoMove(oName(R.seat)));
          else sayTurn();
        } else if (R.seat === me) say("idle", `${t.youRolled(R.die)} ${t.pick}`);
        else say("think", t.onlineRolled(oName(R.seat), R.die));
      });
      return;
    }
    if (L && L.n === og.n) {
      // a move: the token hops square by square, then the board catches up (captures, home)
      const from = oTokensRef.current ?? og.tokens;
      showTokens(from.map((ts, pi) => (pi === L.seat ? ts.map((p, k) => (k === L.token ? L.from : p)) : ts)));
      setOBusy(true);
      const steps = L.from < 0 ? [0] : Array.from({ length: L.to - L.from }, (_, k) => L.from + k + 1);
      // a little quicker than at home: Hops' next move can come along in under a second
      const step = 110;
      steps.forEach((pos, k) =>
        oLater(k * step, () => {
          setAnim({ pi: L.seat, token: L.token, pos, step: k });
          ludoSfx.step(k);
        }),
      );
      oLater(steps.length * step, () => {
        setAnim(null);
        setOBusy(false);
        showTokens(og.tokens);
        setLastMoved([L.seat, L.token]);
        const [lx, ly] = tokenXY(disp(og.players[L.seat]), L.token, L.to);
        const pt = pointOf(lx, ly);
        particles.current?.ripple(pt.x, pt.y, 30, COLORS[L.seat]);
        if (L.caps.length) {
          particles.current?.splash(pt.x, pt.y, 18);
          ludoSfx.capture();
          haptic([20, 30, 20]);
          const vi = L.caps[0][0];
          if (L.seat === me) say("happy", t.youCaptured(oName(vi)));
          else if (vi === me) say("nervous", t.lostToken(oName(L.seat)));
          else say("think", t.captured(oName(L.seat), oName(vi)));
          return;
        }
        if (L.to >= HOME) {
          ludoSfx.home();
          if (L.seat === me) {
            say("happy", t.home);
            return;
          }
        }
        sayTurn();
      });
      return;
    }
    showTokens(og.tokens);
    sayTurn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);
  useEffect(() => clearOTimers, []);

  // a player left mid-game and Hops took their seat: say so
  const seatBots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef<string>("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${seatBots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = seatBots.findIndex((b, k) => b && was[k] === "false");
    if (i >= 0) say("happy", t.onlineHopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, seatBots.join()]);

  const oMyTurn = !!og && round.myTurn && og.cur === me;
  const oCanRoll = oMyTurn && og.die === null && !oRolling && !oBusy;
  const oMoves = useMemo(() => {
    if (!og || !oMyTurn || og.die === null) return [] as Move[];
    const st: State = {
      players: og.players.map((seat, i) => ({ seat, kind: "human", char: i })),
      tokens: og.tokens,
      cur: og.cur,
      sixes: og.sixes,
    };
    return legalMoves(st, og.die);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, view?.round, oMyTurn]);
  const oCanPick = oMoves.length > 0 && !oRolling && !oBusy;
  onlineAct.current = {
    roll: () => {
      if (oCanRoll) table.send({ t: "move", m: { roll: true } });
    },
    tap: (pi, tok) => {
      if (!og || !oCanPick || (pi !== -1 && pi !== me)) return;
      if (!oMoves.some((m) => m.from === og.tokens[me][tok])) {
        ludoSfx.nope();
        return;
      }
      unlock();
      table.send({ t: "move", m: { token: tok } });
    },
  };
  // only one thing to do with this roll: do it after a short beat so you can see it
  useEffect(() => {
    if (!og || !oCanPick || oMoves.length !== 1) return;
    const tok = oMoves[0].token;
    const id = window.setTimeout(() => table.send({ t: "move", m: { token: tok } }), T.auto[0]);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, oCanPick]);

  const cur = game.players[game.cur];
  const curColor = COLORS[cur.char];
  const humanTurn =
    cur.kind === "human" && phase !== "setup" && phase !== "over";
  // where each token is drawn; tokens sharing a square fan out a little
  const drawn: {
    pi: number;
    tok: number;
    x: number;
    y: number;
    pos: number;
    small: boolean;
  }[] = [];
  /** Who's on the board and where their tokens are: the local game, or the table's. */
  const bPlayers = online ? oPlayers : game.players;
  const bTokens = online ? (oTokens ?? og?.tokens ?? []) : game.tokens;
  const tokenName = (pi: number) => (online ? oName(pi) : nameOf(game, pi));
  bPlayers.forEach((p, pi) =>
    (bTokens[pi] ?? []).forEach((pos0, tok) => {
      const pos =
        anim && anim.pi === pi && anim.token === tok ? anim.pos : pos0;
      const [x, y] = tokenXY(p.seat, tok, pos);
      drawn.push({ pi, tok, x, y, pos, small: false });
    }),
  );
  const byCell = new Map<string, typeof drawn>();
  for (const d of drawn) {
    if (d.pos < 0 || d.pos >= HOME) continue;
    const k = `${d.x},${d.y}`;
    byCell.set(k, [...(byCell.get(k) ?? []), d]);
  }
  for (const group of byCell.values()) {
    if (group.length < 2) continue;
    group.forEach((d, k) => {
      const a = (k / group.length) * Math.PI * 2 - Math.PI / 4;
      d.x += Math.cos(a) * 0.2;
      d.y += Math.sin(a) * 0.2;
      d.small = true;
    });
  }
  const movableFrom = new Set((online ? (oCanPick ? oMoves : []) : moves).map((m) => m.from));
  const hintTarget = hint
    ? tokenXY(game.players[game.cur].seat, hint.move.token, hint.move.to)
    : null;

  // ---- the seats at the corners of the board (Shoaib approved the canvas, 30 Nov 2026): each player's card beside their own
  // yard; whoever's turn it is has the die in their card ----
  useTick(online && view?.status === "playing", 500);
  const clock = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  const eq = profile ? equippedOf(profile) : null;
  const myLevel = profile ? levelFromXp(profile.xp).level : 1;
  const myAvatar = <FramedAvatar name={t.names[0]} frame={eq?.frame ?? "none"} avatar={eq?.avatar ?? "letter"} size="sm" />;
  const playingNow = online ? view?.status === "playing" : phase !== "setup" && phase !== "over";
  const curPi = online ? (og && view?.status === "playing" ? og.cur : -1) : playingNow ? game.cur : -1;
  // a line from someone else while the chat is shut: a bubble over their seat for a few seconds
  const lastChat = table.chat[table.chat.length - 1];
  const [bubble, setBubble] = useState<{ seat: number; text: string; id: number } | null>(null);
  useEffect(() => {
    if (!online || !lastChat || lastChat.seat === view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble({ seat: lastChat.seat, text: lastChat.text, id: lastChat.id });
    const id = setTimeout(() => setBubble(null), 4000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  const CORNER = ["bl", "tl", "tr", "br"] as const;
  type Pod = { pi: number; corner: (typeof CORNER)[number]; avatar: ReactNode; name: string; flag?: string; sub: string; color: string };
  const letter = (pi: number) => (
    <span className={s.letterAv} style={{ background: COLORS[bPlayers[pi]?.char ?? pi] }}>
      {pi + 1}
    </span>
  );
  const pods: Pod[] = bPlayers.map((p, pi) => {
    const base = { pi, corner: CORNER[p.seat] ?? "bl", color: COLORS[p.char] };
    if (online) {
      const sp = view?.seats[pi];
      const fl = sp && !sp.bot ? parseFlair(sp.hat) : null;
      const cc = sp && !sp.bot && sp.cc && /^[A-Z]{2}$/.test(sp.cc) ? sp.cc : undefined;
      return {
        ...base,
        avatar: sp?.bot ? <HopFace mood="idle" size={64} /> : fl && sp ? <FramedAvatar name={sp.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : letter(pi),
        name: pi === me ? o.you : sp?.bot ? o.hop : (sp?.name ?? "…"),
        flag: cc,
        sub: sp?.bot ? "" : `Lv ${sp?.level ?? 1}`,
      };
    }
    if (mode === "2p") return { ...base, avatar: letter(pi), name: t.player(pi + 1), sub: "" };
    if (pi === 0) return { ...base, avatar: myAvatar, name: t.names[0], sub: `Lv ${myLevel}` };
    const b = bots[pi - 1];
    if (!b) return { ...base, avatar: letter(pi), name: nameOf(game, pi), sub: "" };
    return {
      ...base,
      avatar: <FramedAvatar name={b.name} frame={b.frame} avatar={b.avatar} size="sm" />,
      name: b.name,
      flag: b.cc,
      sub: `Lv ${b.level}`,
    };
  });
  const dieFor = (color: string) =>
    online ? (
      <Die value={og?.roll?.die ?? 6} rolling={oRolling} color={color} live={oCanRoll} label={t.roll} onRoll={roll} />
    ) : (
      <Die value={die} rolling={phase === "rolling"} color={color} live={phase === "roll" && humanTurn} label={t.roll} onRoll={roll} />
    );
  const podEl = (p: Pod) => {
    const active = p.pi === curPi;
    const home = (bTokens[p.pi] ?? []).filter((x) => x >= HOME).length;
    const last = lastRolls[p.pi];
    return (
      <section key={p.pi} className={`${s.pod} ${active ? s.podOn : ""}`} data-corner={p.corner} style={{ "--pc": p.color } as CSSProperties} aria-label={p.name}>
        {online && bubble && bubble.seat === p.pi && (
          <p key={bubble.id} className={s.bubble} role="status">
            {bubble.text}
          </p>
        )}
        {active && clock !== null && <span className={s.clock}>0:{String(clock).padStart(2, "0")}</span>}
        <div className={s.podHead}>
          <span className={s.podAv}>{p.avatar}</span>
          <span className={s.podWho}>
            <span className={s.podName}>
              <b>
                {p.name}
              </b>
              {p.flag && <img src={`/flags/${p.flag.toLowerCase()}.svg`} alt={p.flag} width={18} height={13} loading="lazy" />}
            </span>
            {p.sub && <small>{p.sub}</small>}
            <span className={s.homeRow} aria-label={`${t.homeCount} ${home}/4`}>
              <span className={s.homeLabel}>{t.homeCount}</span>
              {[0, 1, 2, 3].map((k) => (
                <i key={k} className={k < home ? s.homeIn : undefined} />
              ))}
            </span>
          </span>
          {!active && last > 0 && (
            <span className={s.lastRoll} aria-label={t.rolledN(last)}>
              <span className={s.miniDie} aria-hidden="true">
                {Array.from({ length: 9 }, (_, k) => (
                  <i key={k} className={PIPS[last].includes(k) ? s.miniPip : undefined} />
                ))}
              </span>
              <span className={s.lastWord}>{t.rolledN(last)}</span>
            </span>
          )}
          {active && <span className={s.dieSmall}>{dieFor(p.color)}</span>}
        </div>
        {active && (
          <div className={s.podPlay}>
            <span className={s.dieBig}>{dieFor(p.color)}</span>
            <span className={s.podLine} aria-live="polite">
              {quip}
            </span>
          </div>
        )}
      </section>
    );
  };
  const byCorner = (c: Pod["corner"]) => pods.filter((p) => p.corner === c).map(podEl);

  // ---- Play: players sit down one by one while the game looks for them ----
  const others = useMemo(() => {
    if (!matching) return [] as YardSeat[];
    if (matching.local)
      return bots.map((b) => ({ avatar: <FramedAvatar name={b.name} frame={b.frame} avatar={b.avatar} size="sm" />, name: b.name, sub: `Lv ${b.level}`, flag: b.cc }));
    const v = view;
    if (!v) return [];
    const you = v.you;
    return v.seats
      .map((sp, i) => ({ sp, d: (i - you + 4) % 4 }))
      .filter((x) => x.sp && x.d !== 0)
      .sort((a, b) => a.d - b.d)
      .map(({ sp }) => {
        const fl = !sp!.bot ? parseFlair(sp!.hat) : null;
        return {
          avatar: fl ? <FramedAvatar name={sp!.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <HopFace mood="idle" size={64} />,
          name: sp!.bot ? o.hop : sp!.name,
          sub: sp!.bot ? "" : `Lv ${sp!.level}`,
          flag: sp!.cc && /^[A-Z]{2}$/.test(sp!.cc) ? sp!.cc : undefined,
        };
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matching, bots, view?.seats]);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!matching) {
      setShown(0);
      return;
    }
    if (shown >= others.length) return;
    const id = window.setTimeout(() => setShown((n) => n + 1), matching.local ? 900 + Math.random() * 1400 : 650);
    return () => clearTimeout(id);
  }, [matching, shown, others.length]);
  useEffect(() => {
    if (!matching || shown < 3) return;
    if (!matching.local && view?.status !== "playing") return;
    const id = window.setTimeout(() => {
      setMatching(null);
      if (matching.local) begin();
    }, 800);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matching, shown, view?.status]);
  // no table server after all: the players sit down here
  useEffect(() => {
    if (matching && !matching.local && table.problem === "unavailable") {
      table.setProblem(null);
      startLocalMatch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matching, table.problem]);
  const meSeat: YardSeat = { avatar: myAvatar, name: t.names[0], sub: `Lv ${myLevel}` };
  // the finding screen covers the whole frame, bar included, like the start screen it follows
  const layoutRef = useRef<HTMLDivElement>(null);
  const [roomEl, setRoomEl] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setRoomEl((layoutRef.current?.closest("[data-room]") as HTMLElement | null) ?? null);
  }, []);
  const finding =
    matching && roomEl
      ? createPortal(
          <div className={s.findLayer}>
            <SetupFrame
              locale={locale}
              title={gameName("ludo", locale)}
              hint={t.findingHint}
              hintShort={t.findingShort}
              api={{ full: false, toggleFull: () => window.dispatchEvent(new Event("gl-want-full")), peek: false, close: () => {} }}
              board={
                <SetupBoard
                  locale={locale}
                  looking
                  seats={[meSeat, ...[0, 1, 2].map((k) => (k < shown ? (others[k] ?? null) : null))]}
                  centre={<FindingCard n={Math.min(3, shown)} locale={locale} onCancel={cancelMatch} />}
                />
              }
            />
          </div>,
          roomEl,
        )
      : null;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "ludo",
        title: gameName("ludo", locale),
        board: true,
        flat: true,
        // Hops helps only when friends share one device; never in a match
        hopInGame: mode !== "2p",
        onPlay: online
          ? undefined
          : (md) => {
              if (md === "medium") return startMatch();
              toSetup(md as AnyVsMode);
              begin();
            },
        inPlay: phase !== "setup" && phase !== "over",
        ask: phase === "setup" && !online && !matching,
        startScreen: (api) => (
          <LudoStart
            api={api}
            locale={locale}
            title={gameName("ludo", locale)}
            me={meSeat}
            onFriends={(n) => {
              countRef.current = n;
              setCount(n);
              api.goTwo?.();
            }}
          />
        ),
      }}
      scene="2048"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        setMatching(null);
        toSetup(m as AnyVsMode);
      }}
      stats={
        online ? null : (
          <button type="button" className={`${s.fast} ${fast ? s.fastOn : ""}`} aria-pressed={fast} onClick={toggleFast} title={t.fast}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
            </svg>
            <span>{t.fast}</span>
          </button>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={mode === "2p" ? (hint?.text ?? null) : null}
      teach={mode === "2p" ? { onClick: toggleTeach, on: teachOn } : null}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} plates /> : undefined}
      overlay={online && !matching ? end ? null : <OnlineOverlay table={table} locale={locale} game="ludo" /> : null}
    >
      <div ref={layoutRef} className={s.layout} data-players={pods.length}>
        <div className={s.table}>
          <div className={s.podRow} data-row="top">
            {byCorner("tl")}
            {byCorner("tr")}
          </div>
          <div ref={boardRef} className={s.board}>
            <Board players={bPlayers} />
            {hintTarget && (
              <span
                className={s.target}
                style={
                  {
                    left: `${(hintTarget[0] / 15) * 100}%`,
                    top: `${(hintTarget[1] / 15) * 100}%`,
                    "--pc": curColor,
                  } as CSSProperties
                }
                aria-hidden="true"
              />
            )}
            {drawn.map((d) => {
              const p = bPlayers[d.pi];
              const movable = online
                ? d.pi === me && movableFrom.has(bTokens[d.pi][d.tok])
                : phase === "pick" && d.pi === game.cur && p.kind === "human" && movableFrom.has(game.tokens[d.pi][d.tok]);
              const hinted = hint && d.pi === game.cur && d.tok === hint.move.token;
              const hopping = anim && anim.pi === d.pi && anim.token === d.tok;
              const place = d.pos < 0 ? s.inBase : d.pos >= HOME ? s.inHome : d.pos > LAST_MAIN ? s.inLane : "";
              return (
                <button
                  key={`${d.pi}-${d.tok}`}
                  type="button"
                  className={`${s.token} ${place} ${d.small ? s.stacked : ""} ${movable ? s.movable : ""} ${hinted ? s.hinted : ""} ${hopping ? s.moving : ""} ${
                    lastMoved && lastMoved[0] === d.pi && lastMoved[1] === d.tok ? s.last : ""
                  }`}
                  style={
                    {
                      left: `${(d.x / 15) * 100}%`,
                      top: `${(d.y / 15) * 100}%`,
                      "--pc": COLORS[p.char],
                    } as CSSProperties
                  }
                  onClick={() => tapToken(d.pi, d.tok)}
                  tabIndex={movable ? 0 : -1}
                  aria-label={`${tokenName(d.pi)} ${d.tok + 1}`}
                  aria-disabled={!movable}
                >
                  <span key={hopping && anim ? anim.step : "still"} className={hopping ? s.hop : s.rest}>
                    <TokenArt char={p.char} />
                  </span>
                </button>
              );
            })}
          </div>
          <div className={s.podRow} data-row="bottom">
            {byCorner("bl")}
            {byCorner("br")}
          </div>
        </div>
      </div>
      {finding}
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
