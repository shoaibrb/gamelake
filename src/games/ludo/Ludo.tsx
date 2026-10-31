"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type Tally, type VsMode } from "../shared/vs";
import {
  HOME,
  LAST_MAIN,
  applyMove,
  botMove,
  legalMoves,
  newGame,
  nextTurn,
  rankMoves,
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
type Save = {
  mode: VsMode;
  count: number;
  game: State;
  caps: number[];
  sixes: number[];
};
const SAVE = "gl-ludo-save";
const FAST = "gl-ludo-fast";
const SEATS: Record<number, number[]> = {
  2: [0, 2],
  3: [0, 1, 2],
  4: [0, 1, 2, 3],
};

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
  const [mode, setMode] = useState<VsMode>("easy");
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
  const phaseRef = useRef<Phase>("setup");
  const movesRef = useRef<Move[]>([]);
  const dieRef = useRef(6);
  const fastRef = useRef(false);
  const teachRef = useRef(false);
  const modeRef = useRef<VsMode>("easy");
  const countRef = useRef(2);
  const stats = useRef({ caps: [0, 0, 0, 0], sixes: [0, 0, 0, 0] });
  const timers = useRef<number[]>([]);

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
    return t.names[p.char];
  };
  const level = (): Level =>
    modeRef.current === "2p" ? "medium" : modeRef.current;

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
    const sv = store<Save>(SAVE);
    if (sv && sv.game?.players?.length) {
      modeRef.current = sv.mode;
      countRef.current = sv.count;
      setMode(sv.mode);
      setCount(sv.count);
      setTally(readTally(`ludo-${sv.mode}`));
      stats.current = {
        caps: sv.caps ?? [0, 0, 0, 0],
        sixes: sv.sixes ?? [0, 0, 0, 0],
      };
      setGame(sv.game);
      startTurn(sv.game, true);
    } else setTally(readTally("ludo-easy"));
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Back to the "who's playing" card for a mode. */
  const toSetup = (m: VsMode) => {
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
    say("idle", t.setupTitle);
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
    sfx.flag();
    startTurn(newGame(players));
  };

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
      mode: modeRef.current,
      count: countRef.current,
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
    sfx.tap();
    later("roll", () => {
      dieRef.current = d;
      setDie(d);
      sfx.pop(d);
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
        sfx.unflag();
        later("pause", () => startTurn(nextTurn(g)), 1.3);
        return;
      }
    }
    setGame(g);
    const ms = legalMoves(g, d);
    if (!ms.length) {
      setPhase("moving");
      if (human) say("think", t.noMove);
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
    else say("idle", t.pick);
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
          sfx.pop(Math.min(8, k));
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
          sfx.cascade(10);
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
          particles.current?.burst(pt.x, pt.y);
          sfx.flag();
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

  function finish(g: State, winner: number) {
    setPhase("over");
    store(SAVE, null);
    const m = modeRef.current;
    const youWon = m === "2p" || winner === 0;
    const result: "won" | "lost" = youWon ? "won" : "lost";
    const r = finishVs("ludo", m, result, null);
    setProfile(r.profile);
    setTally(r.tally);
    const winName = nameOf(g, winner);
    if (youWon) {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say(
        m === "2p" ? "win" : "lost",
        m === "2p" ? t.wins(winName) : pick(v.hop.lost),
      );
    } else {
      sfx.boom();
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
          body: youWon ? (m === "2p" ? undefined : v.winBody) : v.loseBody,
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

  const tapToken = (pi: number, tok: number) => {
    if (phaseRef.current !== "pick") return;
    const g = gameRef.current;
    if (pi !== g.cur || g.players[pi].kind !== "human") return;
    const pos = g.tokens[pi][tok];
    const m = movesRef.current.find((mm) => mm.from === pos);
    if (!m) {
      sfx.unflag();
      return;
    }
    unlock();
    doMove(g, dieRef.current, { ...m, token: tok });
  };

  const roll = () => {
    unlock();
    const g = gameRef.current;
    if (phaseRef.current === "roll" && g.players[g.cur].kind === "human")
      doRoll();
  };

  // keyboard: Space/Enter rolls, 1–4 moves a token
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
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

  const modes: { id: VsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: t.friends },
  ];

  const cur = game.players[game.cur];
  const curColor = COLORS[cur.char];
  const humanTurn =
    cur.kind === "human" && phase !== "setup" && phase !== "over";
  const turnLabel =
    phase === "setup" || phase === "over"
      ? "—"
      : mode === "2p"
        ? t.turnOf(nameOf(game, game.cur))
        : cur.kind === "human"
          ? v.yourTurn
          : t.turnOf(t.names[cur.char]);

  // where each token is drawn; tokens sharing a square fan out a little
  const drawn: {
    pi: number;
    tok: number;
    x: number;
    y: number;
    pos: number;
    small: boolean;
  }[] = [];
  game.players.forEach((p, pi) =>
    game.tokens[pi].forEach((pos0, tok) => {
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
  const movableFrom = new Set(moves.map((m) => m.from));
  const hintTarget = hint
    ? tokenXY(game.players[game.cur].seat, hint.move.token, hint.move.to)
    : null;

  return (
    <GameShell
      locale={locale}
      scene="2048"
      modes={modes}
      mode={mode}
      onMode={(m) => toSetup(m as VsMode)}
      stats={
        <>
          <span className={sh.turn}>
            <span
              className={sh.turnDot}
              style={{
                background:
                  phase === "setup" ? "var(--surface-raised)" : curColor,
              }}
            />
            {turnLabel}
          </span>
          {mode !== "2p" && (
            <Stat label={`${v.wins} / ${v.losses}`}>
              <span className={sh.score3}>
                <b>{tally.w}</b>–<b>{tally.l}</b>
              </span>
            </Stat>
          )}
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={hint?.text ?? null}
      overlay={
        phase === "setup" ? (
          <div className={s.setupLayer}>
            <div className={s.setup} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{mode === "2p" ? t.setupFriends : t.setupBots}</p>
              <div className={s.counts} role="group" aria-label={t.setupTitle}>
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={count === n}
                    className={s.countBtn}
                    onClick={() => {
                      countRef.current = n;
                      setCount(n);
                      sfx.tap();
                      setGame(
                        newGame(
                          SEATS[n].map((seat, i) => ({
                            seat,
                            kind: mode === "2p" || i === 0 ? "human" : "bot",
                            char: i,
                          })),
                        ),
                      );
                    }}
                  >
                    <b>{t.players(n)}</b>
                    <span className={s.faces}>
                      {Array.from({ length: n }, (_, i) => (
                        <span
                          key={i}
                          className={s.face0}
                          title={mode === "2p" ? t.player(i + 1) : t.names[i]}
                        >
                          <TokenArt char={i} />
                        </span>
                      ))}
                    </span>
                    <small>
                      {mode === "2p" ? "" : t.names.slice(0, n).join(" · ")}
                    </small>
                  </button>
                ))}
              </div>
              <button type="button" className={s.go} onClick={begin} autoFocus>
                {t.start}
              </button>
            </div>
          </div>
        ) : null
      }
    >
      <div className={s.wrap}>
        <div ref={boardRef} className={s.board}>
          <Board players={game.players} />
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
            const p = game.players[d.pi];
            const movable =
              phase === "pick" &&
              d.pi === game.cur &&
              p.kind === "human" &&
              movableFrom.has(game.tokens[d.pi][d.tok]);
            const hinted =
              hint && d.pi === game.cur && d.tok === hint.move.token;
            const hopping = anim && anim.pi === d.pi && anim.token === d.tok;
            const place =
              d.pos < 0
                ? s.inBase
                : d.pos >= HOME
                  ? s.inHome
                  : d.pos > LAST_MAIN
                    ? s.inLane
                    : "";
            return (
              <button
                key={`${d.pi}-${d.tok}`}
                type="button"
                className={`${s.token} ${place} ${d.small ? s.stacked : ""} ${movable ? s.movable : ""} ${hinted ? s.hinted : ""} ${hopping ? s.moving : ""} ${
                  lastMoved && lastMoved[0] === d.pi && lastMoved[1] === d.tok
                    ? s.last
                    : ""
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
                aria-label={`${nameOf(game, d.pi)} ${d.tok + 1}`}
                aria-disabled={!movable}
              >
                <span
                  key={hopping && anim ? anim.step : "still"}
                  className={hopping ? s.hop : s.rest}
                >
                  <TokenArt char={p.char} />
                </span>
              </button>
            );
          })}
        </div>
        <div className={s.dock}>
          <button
            type="button"
            className={`${s.side} ${teachOn ? s.sideOn : ""}`}
            aria-pressed={teachOn}
            onClick={toggleTeach}
          >
            <span aria-hidden="true">💡</span>
            {c.teachBtn}
          </button>
          <Die
            value={die}
            rolling={phase === "rolling"}
            color={curColor}
            live={phase === "roll" && humanTurn}
            label={t.roll}
            onRoll={roll}
          />
          <button
            type="button"
            className={`${s.side} ${fast ? s.sideOn : ""}`}
            aria-pressed={fast}
            onClick={toggleFast}
          >
            <span aria-hidden="true">⏩</span>
            {t.fast}
          </button>
        </div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
