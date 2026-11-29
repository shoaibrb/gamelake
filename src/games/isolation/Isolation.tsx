"use client";

import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import {
  CELLS,
  N,
  blocksFor,
  botAction,
  movesFor,
  newState,
  squareName,
  stepBlock,
  stepMove,
  teach,
  type Action,
  type Lesson,
  type Level,
  type Side,
  type State,
} from "./engine";
import { isoStrings } from "./strings";
import s from "./isolation.module.css";

const pick = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];
/** Piece colours for ripples and the online bar: you turquoise, the other side cobalt (the approved "Iznik Tiles" look). */
const TURQ = "#16a9a0";
const COBALT = "#1c3a8c";
const CLAY = "#c4643a";
const BEST_KEY = "gl-isolation-sets";

const fmtTime = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

export function Isolation({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const r = isoStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [g, setG] = useState<State>(() => newState(0));
  const [best, setBest] = useState(3);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [busy, setBusy] = useState(false);
  /** The set just finished, waiting for "Next set". */
  const [setOver, setSetOver] = useState<Side | null>(null);
  const [matchOver, setMatchOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [lesson, setLesson] = useState<{ to: number; block: number; text: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(r.doMove);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  /** Bumped on every new set so stale timers and bot replies are ignored. */
  const gen = useRef(0);
  const turns = useRef(0);
  const t0 = useRef(0);
  const taught = useRef(false);
  /** Timers and Hops' replies read these, never the render they were made in. */
  const scoreRef = useRef<[number, number]>([0, 0]);
  const bestRef = useRef(3);
  bestRef.current = best;
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const table = useTable({
    game: "isolation",
    locale,
    onNoOpponent: () => {
      newMatch("medium");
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

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("isolation-easy"));
    try {
      const b = Number(localStorage.getItem(BEST_KEY));
      if (b === 1 || b === 3 || b === 5) setBest(b);
    } catch {
      /* storage blocked */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("isolation-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    }
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    return () => worker.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const later = (fn: () => void, ms: number) => {
    const at = gen.current;
    setTimeout(() => {
      if (gen.current === at) fn();
    }, ms);
  };

  /** Hops and the coach think in the worker (Hard searches for most of a second). */
  function ask(kind: "bot", st: State, level: Level): Promise<Action | null>;
  function ask(kind: "teach", st: State, level: Level): Promise<Lesson | null>;
  function ask(kind: "bot" | "teach", st: State, level: Level): Promise<Action | Lesson | null> {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w) return new Promise((res) => setTimeout(() => res(kind === "bot" ? botAction(st, level) : teach(st)), 30));
    return new Promise((res) => {
      const onMsg = (e: MessageEvent<{ id: number; result: Action | Lesson | null }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.result);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, kind, s: st, level });
    });
  }

  const pointOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const d = flip ? CELLS - 1 - i : i;
    return { x: b.left - st.left + (((d % N) + 0.5) * b.width) / N, y: b.top - st.top + ((Math.floor(d / N) + 0.5) * b.height) / N };
  };

  /** A set: the first mover swaps every set (you open the first). */
  const newSet = (m: AnyVsMode, setNo: number) => {
    gen.current++;
    setG(newState(setNo % 2 === 0 ? 0 : 1));
    setBusy(false);
    setSetOver(null);
    setLesson(null);
    if (m !== "online" && m !== "2p" && setNo % 2 === 1) later(() => hopTurn(newState(1), m), 700);
    say("idle", m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : setNo % 2 === 1 ? v.hopTurn : r.doMove);
  };

  const newMatch = (m: AnyVsMode) => {
    setMode(m);
    setScore([0, 0]);
    scoreRef.current = [0, 0];
    setMatchOver(false);
    setEnd(null);
    setStarted(m !== "online");
    turns.current = 0;
    taught.current = false;
    t0.current = Date.now();
    setTally(readTally(`isolation-${m}`));
    newSet(m, 0);
  };

  const sound = (kind: "move" | "block", who: Side, at: number) => {
    const pt = pointOf(at);
    if (kind === "move") {
      sfx.pop(who === 0 ? 3 : 7);
      haptic(10);
      particles.current?.ripple(pt.x, pt.y, 30, who === 0 ? TURQ : COBALT);
    } else {
      sfx.snap();
      haptic(16);
      particles.current?.ripple(pt.x, pt.y, 26, CLAY);
    }
  };

  /** A whole turn is done: someone may be boxed in, else it's the other side's go. */
  const afterTurn = (st: State, m: AnyVsMode) => {
    turns.current++;
    if (st.winner !== null) {
      later(() => setDone(st.winner as Side, m), 450);
      return;
    }
    if (m === "2p") {
      setBusy(false);
      say("idle", st.turn === 0 ? v.p1Turn : v.p2Turn);
    } else if (st.turn === 1) hopTurn(st, m);
    else {
      setBusy(false);
      say("idle", r.doMove);
    }
  };

  const hopTurn = (st: State, m: AnyVsMode) => {
    setBusy(true);
    say("think", pick(v.hop.think));
    const started = Date.now();
    const at = gen.current;
    ask("bot", st, m as Level).then((a) => {
      if (gen.current !== at || !a) return;
      later(() => {
        const moved = stepMove(st, a.to);
        if (!moved) return;
        setG(moved);
        sound("move", 1, a.to);
        if (moved.phase === "move") {
          afterTurn(moved, m);
          return;
        }
        later(() => {
          const done = stepBlock(moved, a.block);
          if (!done) return;
          setG(done);
          sound("block", 1, a.block);
          afterTurn(done, m);
        }, 520);
      }, Math.max(0, 380 + Math.random() * 220 - (Date.now() - started)));
    });
  };

  const setDone = (w: Side, m: AnyVsMode) => {
    const old = scoreRef.current;
    const sc: [number, number] = [old[0] + (w === 0 ? 1 : 0), old[1] + (w === 1 ? 1 : 0)];
    scoreRef.current = sc;
    setScore(sc);
    const need = (bestRef.current + 1) / 2;
    const foe = m === "2p" ? r.p2 : "Hops";
    if (sc[0] < need && sc[1] < need) {
      setBusy(true);
      setSetOver(w);
      if (w === 0) {
        sfx.win();
        say(m === "2p" ? "happy" : "nervous", m === "2p" ? r.setWin(r.p1) : r.youSet);
      } else {
        sfx.unflag();
        say("happy", m === "2p" ? r.setWin(r.p2) : r.setWin(foe));
      }
      return;
    }
    finish(sc, w, m);
  };

  const finish = (sc: [number, number], w: Side, m: AnyVsMode) => {
    setMatchOver(true);
    setBusy(true);
    const won = sc[0] > sc[1];
    const res = finishVs("isolation", m, m === "2p" ? "won" : won ? "won" : "lost", profile, taught.current);
    setProfile(res.profile);
    setTally(res.tally);
    if (won || m === "2p") {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say(m === "2p" ? "happy" : "lost", m === "2p" ? (won ? v.p1Wins : v.p2Wins) : pick(v.hop.lost));
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(v.hop.win));
    }
    const loserName = w === 0 ? (m === "2p" ? r.p2 : "Hops") : m === "2p" ? r.p1 : null;
    const body = loserName === null ? r.youBoxed : r.boxed(loserName);
    later(
      () =>
        setEnd({
          result: won || m === "2p" ? "won" : "lost",
          title: m === "2p" ? (won ? v.p1Wins : v.p2Wins) : won ? v.youWin : v.hopWins,
          body,
          cells: [
            { label: r.score, value: `${sc[0]}–${sc[1]}` },
            { label: r.turns, value: String(turns.current) },
            { label: r.time, value: fmtTime(Math.round((Date.now() - t0.current) / 1000)) },
          ],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          primary: { label: c.playAgain, onClick: () => newMatch(m) },
        }),
      1300,
    );
  };

  // ---- online: the table owns the game -------------------------------------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "isolation",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("isolation-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = view?.g as State | undefined;
  const me: Side = online ? (view?.you === 1 ? 1 : 0) : 0;
  /** Your piece is always at the bottom: seat 1 sees the board turned round. */
  const flip = online && me === 1;
  const shown: State | null = online ? (og && Array.isArray(og.cells) ? og : null) : g;

  // a step arrived from the table: its sound
  const seen = useRef<string>("");
  useEffect(() => {
    if (!online || !og?.last || !view) return;
    const l = og.last;
    const key = `${view.round}:${og.plies}:${l.block}`;
    if (key === seen.current) return;
    seen.current = key;
    if (l.block >= 0) sound("block", l.side, l.block);
    else sound("move", l.side, l.to);
    if (og.winner === null) say(og.turn === me ? "idle" : "think", og.turn === me ? (og.phase === "move" ? r.doMove : r.doBlock) : o.theirTurn(round.nameOf(og.turn)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.plies, og?.phase, view?.round]);

  const canPlay = online
    ? round.myTurn
    : started && !matchOver && !busy && setOver === null && g.winner === null && (mode === "2p" || g.turn === 0);
  const targets = useMemo(() => {
    if (!canPlay || !shown) return new Set<number>();
    return new Set(shown.phase === "move" ? movesFor(shown, shown.turn) : blocksFor(shown));
  }, [canPlay, shown]);

  const tap = (i: number) => {
    unlock();
    if (!canPlay || !shown || !targets.has(i)) return;
    if (online) {
      table.send({ t: "move", m: shown.phase === "move" ? { to: i } : { b: i } });
      return;
    }
    setLesson(null);
    if (g.phase === "move") {
      const t = stepMove(g, i)!;
      setG(t);
      sound("move", g.turn, i);
      if (t.phase === "move") afterTurn(t, mode);
      else say("idle", r.doBlock);
      return;
    }
    const t = stepBlock(g, i)!;
    setG(t);
    sound("block", g.turn, i);
    afterTurn(t, mode);
  };

  const useTeach = () => {
    unlock();
    if (!canPlay || online) return;
    const at = gen.current;
    const ply = g.plies;
    const phase = g.phase;
    ask("teach", g, "hard").then((l) => {
      if (!l || gen.current !== at || g.plies !== ply || g.phase !== phase) return;
      const text = l.win ? r.teachWin : r.teach(l.mine, l.theirs);
      taught.current = true;
      setLesson({ to: l.to, block: l.block, text });
      say("think", text);
      sfx.flag();
    });
  };

  const nextSet = () => {
    unlock();
    newSet(mode, scoreRef.current[0] + scoreRef.current[1]);
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];

  // the plates: the other side on top / left, you at the bottom / right
  const nameOf = (side: Side) => {
    if (online && view) return side === me ? r.you : round.nameOf(side);
    if (mode === "2p") return side === 0 ? r.p1 : r.p2;
    return side === 0 ? r.you : "Hops";
  };
  const reachOf = (side: Side) => (shown ? movesFor(shown, side).length : 0);
  const setsOf = (side: Side) => (online ? 0 : score[side]);
  const need = (best + 1) / 2;
  const turnSide: Side | null = shown && shown.winner === null ? shown.turn : null;
  const them: Side = me === 0 ? 1 : 0;

  const plate = (side: Side) => (
    <div className={`${s.plate} ${turnSide === side ? s.plateOn : ""}`} data-side={side === me ? "me" : "them"}>
      <span className={`${s.token} ${side === 0 ? s.turq : s.cobalt}`} aria-hidden="true" />
      <span className={s.plateText}>
        <b>{nameOf(side)}</b>
        <small>{r.reach(reachOf(side))}</small>
      </span>
      {!online && best > 1 && (
        <span className={s.dots} aria-label={`${r.score}: ${setsOf(side)}`}>
          {Array.from({ length: need }, (_, k) => (
            <i key={k} className={k < setsOf(side) ? s.dotOn : ""} />
          ))}
        </span>
      )}
    </div>
  );

  // online: seat n plays side n; its token and ways out on its plate
  const plateToken = (seat: number) => <span className={`${s.token} ${seat === 0 ? s.turq : s.cobalt}`} />;
  const plateReach = (seat: number) => r.reach(reachOf(seat as Side));

  const phase = shown?.phase ?? "move";
  const cells = shown?.cells ?? new Array(CELLS).fill(0);
  const lastBlock = shown?.last?.block ?? -1;
  const inPlay = started && !matchOver && !online;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "isolation",
        title: gameName("isolation", locale),
        board: true,
        options: online
          ? undefined
          : [
              {
                label: r.setsLabel,
                items: [1, 3, 5].map((n) => ({ id: String(n), label: r.sets(n) })),
                value: String(best),
                onPick: (id) => {
                  const n = Number(id);
                  setBest(n);
                  try {
                    localStorage.setItem(BEST_KEY, id);
                  } catch {
                    /* storage blocked */
                  }
                },
              },
            ],
        onPlay: online ? undefined : (md) => newMatch(md as AnyVsMode),
        inPlay,
      }}
      scene="isolation"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seen.current = "";
        newMatch(m as AnyVsMode);
      }}
      stats={online ? null : (
        <>
          <span className="sr-only" aria-live="polite">
            {canPlay ? (phase === "move" ? r.doMove : r.doBlock) : ""}
          </span>
          {!online && (
            <Stat label={r.score}>
              <span className={sh.score3}>
                <b>{score[0]}</b>–<b>{score[1]}</b>
              </span>
            </Stat>
          )}
          <span className={s.tally}>
            <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
              <span className={sh.score3}>
                <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
              </span>
            </Stat>
          </span>
        </>
      )}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={r.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !canPlay } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="isolation" /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[TURQ, COBALT]} plates /> : undefined}
    >
      <div className={s.wrap}>
        <div className={`${s.layout} ${online && table.phase === "live" ? s.olLayout : ""}`}>
          {!online && <div className={s.top}>{plate(them)}</div>}
          <PlateStack
            on={online && table.phase === "live"}
            top={<SeatPlates className={s.plates} table={table} locale={locale} colors={[TURQ, COBALT]} who="them" piece={plateToken} stat={plateReach} />}
            bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={[TURQ, COBALT]} who="me" piece={plateToken} stat={plateReach} />}
          >
          <div className={s.boardBox}>
            <div ref={boardRef} className={`${s.board} ${phase === "block" && canPlay ? s.blocking : ""}`} role="grid" aria-label={gameName("isolation", locale)}>
              {Array.from({ length: CELLS }, (_, d) => {
                const i = flip ? CELLS - 1 - d : d;
                const blocked = cells[i] === 1;
                const target = targets.has(i);
                const isMe = shown?.pos[0] === i ? 0 : shown?.pos[1] === i ? 1 : null;
                const label = `${squareName(i)}${blocked ? ` ${r.blocked}` : isMe !== null ? ` ${nameOf(isMe as Side)}` : ""}`;
                return (
                  <button
                    key={i}
                    type="button"
                    role="gridcell"
                    aria-label={label}
                    aria-disabled={!target}
                    className={`${s.tile} ${target ? (phase === "move" ? s.canGo : s.canBlock) : ""} ${!online && lesson?.to === i ? s.teachGo : ""} ${!online && lesson?.block === i ? s.teachBlock : ""}`}
                    onClick={() => tap(i)}
                  >
                    {blocked && <span key={`b${i}`} className={`${s.plug} ${lastBlock === i ? s.plugLast : ""}`} />}
                  </button>
                );
              })}
              {shown &&
                ([0, 1] as Side[]).map((side) => {
                  const at = flip ? CELLS - 1 - shown.pos[side] : shown.pos[side];
                  return (
                    <span
                      key={side}
                      aria-hidden="true"
                      className={`${s.piece} ${side === 0 ? s.turq : s.cobalt} ${turnSide === side ? s.pieceOn : ""} ${shown.winner !== null && shown.winner !== side ? s.pieceLost : ""}`}
                      style={{ "--c": at % N, "--r": Math.floor(at / N) } as CSSProperties}
                    />
                  );
                })}
              {setOver !== null && !online && (
                <div className={s.setCard} role="status">
                  <b>{setOver === 0 ? (mode === "2p" ? r.setWin(r.p1) : r.youSet) : r.setWin(mode === "2p" ? r.p2 : "Hops")}</b>
                  <span>
                    {score[0]}–{score[1]}
                  </span>
                  <button type="button" className={s.nextBtn} onClick={nextSet}>
                    {r.nextSet}
                  </button>
                </div>
              )}
            </div>
          </div>
          </PlateStack>
          {!online && <div className={s.bottom}>{plate(me)}</div>}
        </div>
        <p className={s.steps} aria-hidden="true">
          <span className={phase === "move" ? s.stepOn : ""}>
            <i>1</i> {r.step1}
          </span>
          <span className={s.arrow}>→</span>
          <span className={phase === "block" ? s.stepOn : ""}>
            <i>2</i> {r.step2}
          </span>
        </p>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
