"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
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
import { botMove, colorOf, fromFEN, inCheck, key, kingSq, legal, make, name, outcome, START, teach, type Color, type Lesson, type Move, type State } from "./engine";
import { chessOnline, chessTeach } from "./strings";
import s from "./chess.module.css";

/** The board while waiting for an opponent: no pieces at all. */
const BLANK: State = { b: new Array(64).fill(""), turn: "w", castle: "", ep: -1, half: 0, full: 1 };
/** The game as the table server sends it (tables/src/plugins/chess.ts). */
type OnlineG = { s: State; color: Color; last: Move | null; check: boolean; ply: number; end: string | null };

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function Chess({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.chess[locale];
  const xo = chessOnline[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [state, setState] = useState<State>(() => fromFEN(START));
  const [stack, setStack] = useState<State[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [last, setLast] = useState<Move | null>(null);
  const [promo, setPromo] = useState<Move[] | null>(null);
  const [over, setOver] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  /** "Teach me": the suggested move and why; cleared by any move, undo or new game. */
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [teaching, setTeaching] = useState(false);
  const teachId = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("chess-easy"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online");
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

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const reset = useCallback(
    (m: AnyVsMode) => {
      reqId.current++;
      teachId.current++;
      setLesson(null);
      setTeaching(false);
      setMode(m);
      setState(fromFEN(START));
      setStack([]);
      setHistory([]);
      setSel(null);
      setLast(null);
      setPromo(null);
      setOver(false);
      setThinking(false);
      setEnd(null);
      setTally(readTally(`chess-${m}`));
      say("idle", m === "2p" ? x.white : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, x.white, o.pickTitle],
  );

  const table = useTable({
    game: "chess",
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
  const round = useOnlineRound({
    table,
    locale,
    game: "chess",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("chess-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;
  const myColor: Color = og?.color ?? "w";
  /** Black sees the board turned round, so their own pieces sit at the bottom. */
  const flip = online && myColor === "b";
  /** Board square to screen square (the same mapping works both ways). */
  const disp = (i: number) => (flip ? 63 - i : i);
  const shown: State = online ? (og?.s ?? BLANK) : state;
  const shownLast = online ? (og?.ply ? og.last : null) : last;

  const centerOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const d = disp(i);
    return { x: b.left - st.left + ((d % 8) + 0.5) * (b.width / 8), y: b.top - st.top + (Math.floor(d / 8) + 0.5) * (b.height / 8) };
  };

  const finish = (n: State, hist: string[]) => {
    const o = outcome(n, hist);
    if (!o.over) return false;
    setOver(true);
    const result: "won" | "lost" | "draw" = o.result === "draw" ? "draw" : mode === "2p" ? "won" : o.result === "w" ? "won" : "lost";
    const r = finishVs("chess", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (mode !== "2p") say("lost", pick(v.hop.lost));
    } else if (result === "lost") {
      sfx.boom();
      say("win", pick(v.hop.win));
    } else say("think", v.drawBody);
    const reason = o.reason === "checkmate" ? x.checkmate : o.reason === "stalemate" ? x.stalemate : v.draw;
    const title = o.result === "draw" ? v.draw : mode === "2p" ? `${x.checkmate}: ${o.result === "w" ? x.white : x.black}` : o.result === "w" ? v.youWin : v.hopWins;
    setTimeout(
      () =>
        setEnd({
          result: mode === "2p" && o.result !== "draw" ? "won" : result,
          title,
          body: `${reason}. ${result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody}`,
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: v.draws, value: String(r.tally.d) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
        }),
      1300,
    );
    return true;
  };

  const apply = (m: Move, by: "human" | "hop") => {
    const n = make(state, m);
    const hist = [...history, key(n)];
    setStack((st) => [...st, state]);
    setState(n);
    setHistory(hist);
    setLast(m);
    setSel(null);
    teachId.current++;
    setLesson(null);
    setTeaching(false);
    const pt = centerOf(m.to);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      sfx.cascade(6);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, by === "hop" ? "#5FD8F0" : "#C8F53B");
      sfx.pop(by === "hop" ? 5 : 2);
      haptic(8);
    }
    if (finish(n, hist)) return;
    const check = inCheck(n);
    if (mode === "2p") say(check ? "nervous" : "idle", check ? x.check : n.turn === "w" ? x.white : x.black);
    else if (by === "human") {
      if (check) say("nervous", x.check);
      else if (m.capture) say("nervous", pick(v.hop.nervous));
    } else {
      if (check) say("happy", x.check);
      else if (m.capture) say("happy", pick(v.hop.happy));
      else say("idle", v.yourTurn);
    }
  };

  // Hop plays black
  useEffect(() => {
    if (mode === "2p" || mode === "online" || state.turn !== "b" || over) return;
    setThinking(true);
    say("think", pick(v.hop.think));
    const id = ++reqId.current;
    const level = mode as "easy" | "medium" | "hard";
    const started = Date.now();
    const done = (m: Move) => {
      if (id !== reqId.current) return;
      const wait = Math.max(0, 450 - (Date.now() - started));
      setTimeout(() => {
        if (id !== reqId.current) return;
        setThinking(false);
        apply(m, "hop");
      }, wait);
    };
    const w = worker.current;
    if (w) {
      const onMsg = (e: MessageEvent<{ id: number; move: Move }>) => {
        if (e.data.id === id) {
          w.removeEventListener("message", onMsg);
          done(e.data.move);
        }
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, state, level });
    } else setTimeout(() => done(botMove(state, level)), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, mode, over]);

  // ---- online: the table owns the board; splash and sound for each new move ----
  const seenPly = useRef("");
  useEffect(() => {
    if (!online || !og || !round.view) return;
    const k = `${round.view.round}:${og.ply}`;
    if (k === seenPly.current) return;
    const fresh = seenPly.current !== "";
    seenPly.current = k;
    setSel(null);
    setPromo(null);
    const m = og.last;
    if (!fresh || !m || !og.ply) return;
    const mine = colorOf(og.s.b[m.to]) === myColor;
    const pt = centerOf(m.to);
    if (m.capture) {
      particles.current?.splash(pt.x, pt.y, 1);
      sfx.cascade(6);
      haptic([10, 30, 10]);
    } else {
      particles.current?.ripple(pt.x, pt.y, 30, mine ? "#C8F53B" : "#5FD8F0");
      sfx.pop(mine ? 2 : 5);
      haptic(8);
    }
    if (og.check && !og.end && round.view.status === "playing") say("nervous", x.check);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, round.view?.round]);

  // a new round: say which colour you have
  useEffect(() => {
    if (!online || !og || round.view?.status !== "playing" || og.ply !== 0) return;
    say(myColor === "w" ? "idle" : "think", myColor === "w" ? xo.youWhite : xo.youBlack);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, round.view?.round, round.view?.status, myColor]);

  const myTurn = online ? round.myTurn && !!og && shown.turn === myColor : !over && !thinking && (mode === "2p" || state.turn === "w");
  const moves = myTurn ? legal(shown) : [];
  const targets = sel !== null ? moves.filter((m) => m.from === sel) : [];

  /** Play a move: online it goes to the table, which sends the new board back. */
  const choose = (m: Move) => {
    if (online) {
      table.send({ t: "move", m: { from: m.from, to: m.to, ...(m.promo ? { promo: m.promo } : {}) } });
      setSel(null);
      sfx.tap();
    } else apply(m, "human");
  };

  const tap = (i: number) => {
    unlock();
    if (!myTurn) return;
    const p = shown.b[i];
    if (sel !== null) {
      const opts = targets.filter((m) => m.to === i);
      if (opts.length > 1) {
        setPromo(opts);
        return;
      }
      if (opts.length === 1) {
        choose(opts[0]);
        return;
      }
    }
    if (p && colorOf(p) === shown.turn && moves.some((m) => m.from === i)) {
      setSel(i === sel ? null : i);
      sfx.tap();
    } else setSel(null);
  };

  const undo = () => {
    if (!stack.length || over || thinking) return;
    const back = mode === "2p" ? 1 : state.turn === "w" ? 2 : 1;
    const n = Math.min(back, stack.length);
    const prev = stack[stack.length - n];
    reqId.current++;
    setStack(stack.slice(0, stack.length - n));
    setHistory(history.slice(0, history.length - n));
    setState(prev);
    setLast(null);
    setSel(null);
    teachId.current++;
    setLesson(null);
    setTeaching(false);
    sfx.unflag();
  };

  // "Teach me" (solo games against Hop only): the bot worker searches, Hop points at the move and says why.
  const canTeach = !online && mode !== "2p" && myTurn && !promo;
  const showLesson = (l: Lesson | null) => {
    setTeaching(false);
    if (!l) return;
    const text = chessTeach[locale](l);
    setLesson({ ...l, text });
    setSel(l.move.from);
    say("think", text);
    sfx.flag();
  };
  const useTeach = () => {
    unlock();
    if (!canTeach || teaching) return;
    const id = ++teachId.current;
    const w = worker.current;
    if (!w) {
      showLesson(teach(state));
      return;
    }
    setTeaching(true);
    say("think", pick(v.hop.think));
    const onMsg = (e: MessageEvent<{ id: number; lesson?: Lesson | null }>) => {
      if (e.data.id !== -id || e.data.lesson === undefined) return;
      w.removeEventListener("message", onMsg);
      if (id === teachId.current) showLesson(e.data.lesson);
    };
    w.addEventListener("message", onMsg);
    w.postMessage({ id: -id, kind: "teach", state });
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const checkSq = online ? (og?.check ? kingSq(shown.b, shown.turn) : -1) : inCheck(state) ? kingSq(state.b, state.turn) : -1;
  const rv = round.view;
  const turnLabel = online
    ? rv?.status === "playing"
      ? rv.turn === rv.you
        ? v.yourTurn
        : o.theirTurn(round.nameOf(rv.turn))
      : ""
    : over
      ? ""
      : mode === "2p"
        ? state.turn === "w"
          ? x.white
          : x.black
        : state.turn === "w"
          ? v.yourTurn
          : v.hopTurn;
  // seat colours for the bar: whoever has white this round shows ivory
  const seat0White = !rv || (rv.you === 0) === (myColor === "w");
  const seatColors = seat0White ? ["#f3ead2", "#1d3566"] : ["#1d3566", "#f3ead2"];

  return (
    <GameShell
      locale={locale}
      scene="chess"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenPly.current = "";
        reset(m as AnyVsMode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={`${sh.turnDot} ${shown.turn === "w" ? s.dotW : s.dotB}`} />
            {turnLabel || "—"}
          </span>
          <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={online || mode === "2p" ? null : (lesson?.text ?? null)}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="chess" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={seatColors} />
        ) : (
        <div className={sh.controls}>
          <button type="button" className={sh.btn} onClick={undo} disabled={!stack.length || over || thinking || mode === "hard"}>
            ↶ {v.undo}
          </button>
          {mode !== "2p" && (
            <button type="button" className={`${sh.btn} ${s.teachBtn}`} onClick={useTeach} disabled={!canTeach || teaching} aria-busy={teaching || undefined}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
              </svg>
              {c.teachBtn}
            </button>
          )}
          <button type="button" className={sh.btn} onClick={() => reset(mode)}>
            {c.newGame}
          </button>
        </div>
        )
      }
    >
      <div ref={boardRef} className={s.board} role="grid" aria-label="Chess">
        {shown.b.map((_, d) => {
          const i = disp(d);
          const p = shown.b[i];
          const dark = (Math.floor(i / 8) + (i % 8)) % 2 === 1;
          const target = targets.find((m) => m.to === i);
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              aria-label={`${name(i)} ${p || ""}`}
              className={`${s.sq} ${dark ? s.dark : s.light} ${sel === i ? s.sel : ""} ${shownLast && (shownLast.from === i || shownLast.to === i) ? s.last : ""} ${checkSq === i ? s.check : ""} ${lesson && !online && lesson.move.from === i ? s.teachSrc : ""} ${lesson && !online && lesson.move.to === i ? s.teachTo : ""}`}
              onClick={() => tap(i)}
            >
              {d % 8 === 0 && <span className={s.rankLbl}>{8 - Math.floor(i / 8)}</span>}
              {d >= 56 && <span className={s.fileLbl}>{String.fromCharCode(97 + (i % 8))}</span>}
              {p && <Piece key={online ? `${i}${p}${shownLast?.to === i ? (og?.ply ?? 0) : ""}` : undefined} p={p} moved={shownLast?.to === i} />}
              {target && <span className={target.capture ? s.ring : s.dot} />}
            </button>
          );
        })}
        {promo && (
          <div className={s.promo} role="dialog" aria-label={x.promote}>
            <p>{x.promote}</p>
            <div>
              {promo.map((m) => (
                <button
                  key={m.promo}
                  type="button"
                  onClick={() => {
                    setPromo(null);
                    choose(m);
                  }}
                >
                  <Piece p={m.promo!} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- Pieces: ivory (white) and glossy navy (black) ---------------- */

const SHAPES: Record<string, string> = {
  p: "M38 78 Q40 62 45 56 Q34 51 36 41 Q38 30 50 30 Q62 30 64 41 Q66 51 55 56 Q60 62 62 78 Z",
  r: "M31 78 L35 47 H65 L69 78 Z M28 47 V24 H38 V32 H45 V24 H55 V32 H62 V24 H72 V47 Z",
  b: "M36 78 Q38 64 44 58 Q30 48 37 33 Q43 21 50 15 Q57 21 63 33 Q70 48 56 58 Q62 64 64 78 Z",
  q: "M34 78 Q38 63 42 57 L27 27 L40 40 L44 19 L50 37 L56 19 L60 40 L73 27 L58 57 Q62 63 66 78 Z",
  k: "M34 78 Q38 63 42 57 Q29 51 31 39 Q34 29 50 31 Q66 29 69 39 Q71 51 58 57 Q62 63 66 78 Z M46 5 H54 V13 H62 V21 H54 V30 H46 V21 H38 V13 H46 Z",
  n: "M33 78 Q33 64 41 55 Q31 56 26 51 Q21 45 29 38 L43 26 Q45 17 50 12 L55 21 Q73 27 73 51 Q73 66 67 78 Z",
};

function Piece({ p, moved }: { p: string; moved?: boolean }) {
  const white = p === p.toUpperCase();
  const t = p.toLowerCase();
  const id = white ? "gl-pc-w" : "gl-pc-b";
  return (
    <svg viewBox="0 0 100 100" className={`${s.piece} ${moved ? s.moved : ""}`} aria-hidden="true">
      <defs>
        <linearGradient id="gl-pc-w" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset=".45" stopColor="#f3ead2" />
          <stop offset="1" stopColor="#c9b88f" />
        </linearGradient>
        <linearGradient id="gl-pc-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a6fb0" />
          <stop offset=".45" stopColor="#1d3566" />
          <stop offset="1" stopColor="#0a1530" />
        </linearGradient>
      </defs>
      <ellipse cx="51" cy="91" rx="28" ry="5" fill="#06151e" opacity=".35" />
      <path d={SHAPES[t]} fill={`url(#${id})`} stroke={white ? "#7a6a45" : "#030a18"} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M22 90 Q22 80 33 78 H67 Q78 80 78 90 Z" fill={`url(#${id})`} stroke={white ? "#7a6a45" : "#030a18"} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M26 86 H74" stroke={white ? "#d8c9a2" : "#2c4c86"} strokeWidth="2" />
      {t === "p" && <circle cx="50" cy="42" r="0" />}
      {t === "b" && <path d="M56 28 L46 42" stroke={white ? "#9a8758" : "#5f86c8"} strokeWidth="3" strokeLinecap="round" />}
      {t === "b" && <circle cx="50" cy="11" r="5" fill={`url(#${id})`} stroke={white ? "#7a6a45" : "#030a18"} strokeWidth="2" />}
      {t === "q" && [27, 44, 56, 73].map((cx, k) => <circle key={k} cx={cx} cy={k === 0 || k === 3 ? 26 : 18} r="4.5" fill={white ? "#ffd75e" : "#ffb547"} stroke={white ? "#7a6a45" : "#030a18"} strokeWidth="1.5" />)}
      {t === "n" && (
        <>
          <circle cx="44" cy="33" r="3" fill={white ? "#3b2f1a" : "#9fc2ff"} />
          <path d="M53 22 Q62 28 64 40" stroke={white ? "#b3a173" : "#4a6fb0"} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {/* glossy highlight */}
      <path d="M40 74 Q41 62 46 57" stroke="#ffffff" strokeOpacity={white ? 0.7 : 0.35} strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
