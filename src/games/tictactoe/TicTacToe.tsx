"use client";

import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { hiss } from "../shared/synth";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
import { botMove, empty, LINES, teach, winner, type Cell, type Lesson, type Level, type Mark } from "./engine";
import { tttStrings } from "./strings";
import s from "./tictactoe.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function TicTacToe({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.tictactoe[locale];
  const o = onlineStrings[locale];
  const tt = tttStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("medium");
  const [board, setBoard] = useState<Cell[]>(empty);
  const [turn, setTurn] = useState<"X" | "O">("X");
  const [starter, setStarter] = useState<"X" | "O">("X");
  const [win, setWin] = useState<{ who: "X" | "O"; line: number[] } | null>(null);
  const [draw, setDraw] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const table = useTable({
    game: "tictactoe",
    locale,
    onNoOpponent: () => {
      reset("medium", "X");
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
    setTally(readTally(`tictactoe-medium`));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("tictactoe-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = useCallback(
    (m: AnyVsMode, first: Mark) => {
      setMode(m);
      setBoard(empty());
      setTurn(first);
      setStarter(first);
      setWin(null);
      setDraw(false);
      setEnd(null);
      setLast(null);
      setLesson(null);
      setTally(readTally(`tictactoe-${m}`));
      say("idle", m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, o],
  );

  const centerOf = (i: number) => {
    const el = cells.current[i];
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };

  const finish = (b: Cell[], w: { who: "X" | "O"; line: number[] } | null) => {
    const result: "won" | "lost" | "draw" = !w ? "draw" : mode === "2p" ? "won" : w.who === "X" ? "won" : "lost";
    const r = finishVs("tictactoe", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (w) {
      setWin(w);
      const mid = centerOf(w.line[1]);
      if (result === "won") {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
        if (mode !== "2p") say("lost", pick(v.hop.lost));
      } else {
        sfx.boom();
        haptic([60, 40, 120]);
        particles.current?.splash(mid.x, mid.y, 1.6);
        say("win", pick(v.hop.win));
      }
    } else {
      setDraw(true);
      sfx.cascade(8);
      say("think", v.drawBody);
    }
    const title = !w ? v.draw : mode === "2p" ? (w.who === "X" ? v.p1Wins : v.p2Wins) : w.who === "X" ? v.youWin : v.hopWins;
    const next = starter === "X" ? "O" : "X";
    setTimeout(
      () =>
        setEnd({
          result: mode === "2p" && w ? "won" : result,
          title,
          body: result === "won" ? (mode === "2p" ? undefined : v.winBody) : result === "lost" ? v.loseBody : v.drawBody,
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: v.draws, value: String(r.tally.d) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode, next) },
        }),
      1100,
    );
    void b;
  };

  const play = (i: number, who: "X" | "O") => {
    if (board[i]) return;
    const b = board.slice();
    b[i] = who;
    setBoard(b);
    setLast(i);
    setLesson(null);
    chalk(who);
    haptic(10);
    const w = winner(b);
    if (w || b.every(Boolean)) finish(b, w);
    else setTurn(who === "X" ? "O" : "X");
  };

  // Hops' turn
  useEffect(() => {
    if (mode === "2p" || mode === "online" || turn !== "O" || win || draw) return;
    say("think", pick(v.hop.think));
    const id = setTimeout(() => {
      const i = botMove(board, "O", mode as Level);
      play(i, "O");
      // did Hops just set up a win threat?
      const threat = LINES.some((l) => l.filter((k) => (k === i ? "O" : board[k]) === "O").length === 2 && l.some((k) => k !== i && !board[k]));
      if (threat) say("happy", pick(v.hop.happy));
      else say("idle", v.yourTurn);
    }, 550 + Math.random() * 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, win, draw]);

  const tap = (i: number) => {
    unlock();
    if (online) {
      if (round.myTurn && !shown[i]) table.send({ t: "move", m: { i } });
      return;
    }
    if (board[i] || win || draw) return;
    if (mode !== "2p" && turn !== "X") return;
    play(i, turn);
    if (mode === "2p") say("idle", turn === "X" ? v.p2Turn : v.p1Turn);
    else {
      // player blocked or created a threat?
      const b = board.slice();
      b[i] = "X";
      const threat = LINES.some((l) => l.filter((k) => b[k] === "X").length === 2 && l.some((k) => !b[k]));
      if (threat) say("nervous", pick(v.hop.nervous));
    }
  };

  // "Teach me" (solo against Hops only): Hops lights up a good square and says why.
  const canTeach = mode !== "2p" && mode !== "online";
  const useTeach = () => {
    unlock();
    if (!canTeach || turn !== "X" || win || draw) return;
    const l = teach(board, "X");
    if (!l) return;
    const text = tt.teach[l.kind];
    setLesson({ ...l, text });
    say("think", text);
    sfx.flag();
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];

  // ---- online: the table server owns the board --------------------------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "tictactoe",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("tictactoe-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const g = view?.g as { board: Cell[]; last: number | null; line: number[] | null } | undefined;
  /** Seat 0 plays the coral X, seat 1 the teal O. */
  const myMark: Mark = view?.you === 1 ? "O" : "X";
  const shown: Cell[] = online ? (g?.board?.length === 9 ? g.board : empty()) : board;
  const shownLast = online ? (g?.last ?? null) : last;
  const shownLine = online ? (g?.line ?? null) : (win?.line ?? null);
  const shownTurn: Mark = online ? (view?.turn === 1 ? "O" : "X") : turn;
  const locked = online ? !round.myTurn : !!win || draw;

  // a new mark arrived from the server: the chalk sound
  const seenLast = useRef<string | null>(null);
  useEffect(() => {
    if (!online || g?.last == null) return;
    const key = `${view?.round}:${g.last}`;
    if (key === seenLast.current) return;
    seenLast.current = key;
    const who = g.board[g.last];
    if (who) chalk(who);
    haptic(10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.last, view?.round]);

  const turnLabel = online
    ? view?.status === "playing" ? (view.turn === view.you ? v.yourTurn : o.theirTurn(round.nameOf(view.turn))) : ""
    : win || draw ? "" : mode === "2p" ? (turn === "X" ? v.p1Turn : v.p2Turn) : turn === "X" ? v.yourTurn : v.hopTurn;

  return (
    <GameShell
      locale={locale}
      room={{ id: "tictactoe", title: gameName("tictactoe", locale), board: true }}
      scene="tictactoe"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenLast.current = null;
        reset(m as AnyVsMode, "X");
      }}
      stats={
        online ? null : (
        <>
          <span className={sh.turn}>
            {shownTurn === "X" ? <XMark size={18} /> : <Ring size={18} />}
            {turnLabel || "—"}
          </span>
          {online && view && (
            <Stat label={tt.youPlay}>{myMark === "X" ? <XMark size={18} /> : <Ring size={18} />}</Stat>
          )}
          <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
            </span>
          </Stat>
        </>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={canTeach ? (lesson?.text ?? null) : null}
      teach={canTeach ? { onClick: useTeach, disabled: turn !== "X" || !!win || draw } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="tictactoe" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={TTT_SEATS} plates />
        ) : undefined
      }
    >
      <PlateStack on={online && table.phase === "live"} top={<SeatPlates className={s.plates} table={table} locale={locale} colors={TTT_SEATS} who="them" piece={plateMark} />} bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={TTT_SEATS} who="me" piece={plateMark} />}>
      <div className={`${s.board} ${online && table.phase === "live" ? s.withPlates : ""}`}>
        <div className={s.cells} role="grid" aria-label={gameName("tictactoe", locale)}>
        <div className={s.grid} aria-hidden="true">
          {[1, 2].map((k) => (
            <span key={`v${k}`} className={`${s.groove} ${s.v}`} style={{ left: `${(k * 100) / 3}%` }} />
          ))}
          {[1, 2].map((k) => (
            <span key={`h${k}`} className={`${s.groove} ${s.h}`} style={{ top: `${(k * 100) / 3}%` }} />
          ))}
        </div>
        {shown.map((v2, i) => (
          <button
            key={i}
            ref={(el) => {
              cells.current[i] = el;
            }}
            type="button"
            role="gridcell"
            className={`${s.cell} ${shownLine?.includes(i) ? s.winCell : ""} ${shownLast === i ? s.last : ""} ${canTeach && lesson?.move === i ? s.teachGo : ""} ${canTeach && lesson?.src.includes(i) ? s.teachSrc : ""}`}
            aria-label={`${Math.floor(i / 3) + 1}, ${(i % 3) + 1}: ${v2 ?? "—"}`}
            onClick={() => tap(i)}
            disabled={!!v2 || locked}
          >
            {v2 === "X" && <XMark />}
            {v2 === "O" && <Ring />}
          </button>
        ))}
        </div>
      </div>
      </PlateStack>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

/** Online seat colours: seat 0 chalks X in white, seat 1 O in yellow. */
const TTT_SEATS = ["#ffffff", "#f6d36b"];
const plateMark = (seat: number) => (seat === 0 ? <XMark size={22} /> : <Ring size={22} />);

/** A chalk X: two white strokes drawn one after the other (the chalkboard look, 21 Nov 2026). The chalk grain is a fixed
 *  picture used as a mask (tictactoe.module.css): a live SVG noise filter made phones slow to show a mark. */
function XMark({ size }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size ?? "78%"} height={size ?? "78%"} className={size ? undefined : s.mark} aria-hidden="true">
      <g stroke="#fbfaf4" strokeWidth={size ? 14 : 11} strokeLinecap="round" fill="none">
        <path className={size ? undefined : s.stroke} pathLength={1} d="M22 20 Q50 47 79 81" />
        <path className={size ? undefined : `${s.stroke} ${s.stroke2}`} pathLength={1} d="M78 21 Q49 52 21 80" />
      </g>
    </svg>
  );
}

/** A chalk O in yellow chalk, left a little open where the stroke began. */
function Ring({ size }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size ?? "80%"} height={size ?? "80%"} className={size ? undefined : s.mark} aria-hidden="true">
      <path
        className={size ? undefined : `${s.stroke} ${s.ring}`}
        pathLength={1}
        d="M80 44 A31 31 0 1 0 77 63"
        stroke="#f6d36b"
        strokeWidth={size ? 14 : 11}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** The sound of a chalk stroke: a short dry scratch per stroke (two for an X, one longer sweep for an O). */
function chalk(who: "X" | "O") {
  if (who === "X") {
    hiss({ dur: 0.11, f: 3400, to: 2500, q: 2.2, vol: 0.09, attack: 0.012 });
    hiss({ dur: 0.11, f: 3100, to: 2300, q: 2.2, vol: 0.08, attack: 0.012, delay: 0.12 });
  } else hiss({ dur: 0.24, f: 2500, to: 3600, q: 2, vol: 0.08, attack: 0.02 });
}
