"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type Tally, type VsMode } from "../shared/vs";
import sh from "../shared/shell.module.css";
import s from "./tictactoe.module.css";

type Cell = "X" | "O" | null;
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function winner(b: Cell[]): { who: "X" | "O"; line: number[] } | null {
  for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { who: b[l[0]]!, line: l };
  return null;
}

function minimax(b: Cell[], me: "X" | "O", turn: "X" | "O", depth: number): number {
  const w = winner(b);
  if (w) return w.who === me ? 10 - depth : depth - 10;
  if (b.every(Boolean)) return 0;
  const scores: number[] = [];
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = turn;
    scores.push(minimax(b, me, turn === "X" ? "O" : "X", depth + 1));
    b[i] = null;
  }
  return turn === me ? Math.max(...scores) : Math.min(...scores);
}

/** Hop's move. Easy blunders often, medium sometimes, hard never. */
function botMove(b: Cell[], me: "X" | "O", mode: VsMode): number {
  const free = b.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
  const blunder = mode === "easy" ? 0.6 : mode === "medium" ? 0.25 : 0;
  if (Math.random() < blunder) {
    // even on easy, take an immediate win sometimes
    const win = free.find((i) => {
      const c = b.slice();
      c[i] = me;
      return winner(c)?.who === me;
    });
    if (win !== undefined && Math.random() < 0.5) return win;
    return free[Math.floor(Math.random() * free.length)];
  }
  let best = -Infinity;
  let moves: number[] = [];
  for (const i of free) {
    const c = b.slice();
    c[i] = me;
    const v = minimax(c, me, me === "X" ? "O" : "X", 1);
    if (v > best) {
      best = v;
      moves = [i];
    } else if (v === best) moves.push(i);
  }
  return moves[Math.floor(Math.random() * moves.length)];
}

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function TicTacToe({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.tictactoe[locale];
  const [mode, setMode] = useState<VsMode>("medium");
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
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
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally(`tictactoe-medium`));
  }, []);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const reset = useCallback(
    (m: VsMode, first: "X" | "O") => {
      setMode(m);
      setBoard(Array(9).fill(null));
      setTurn(first);
      setStarter(first);
      setWin(null);
      setDraw(false);
      setEnd(null);
      setLast(null);
      setTally(readTally(`tictactoe-${m}`));
      say("idle", m === "2p" ? v.p1Turn : pick(v.hop.idle));
    },
    [say, v],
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
          body: result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody,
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
    const pt = centerOf(i);
    particles.current?.ripple(pt.x, pt.y, 50, who === "X" ? "#C8F53B" : "#FF8A57");
    if (who === "X") sfx.flag();
    else sfx.pop(4);
    haptic(10);
    const w = winner(b);
    if (w || b.every(Boolean)) finish(b, w);
    else setTurn(who === "X" ? "O" : "X");
  };

  // Hop's turn
  useEffect(() => {
    if (mode === "2p" || turn !== "O" || win || draw) return;
    say("think", pick(v.hop.think));
    const id = setTimeout(() => {
      const i = botMove(board, "O", mode);
      play(i, "O");
      // did Hop just set up a win threat?
      const threat = LINES.some((l) => l.filter((k) => (k === i ? "O" : board[k]) === "O").length === 2 && l.some((k) => k !== i && !board[k]));
      if (threat) say("happy", pick(v.hop.happy));
      else say("idle", v.yourTurn);
    }, 550 + Math.random() * 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, win, draw]);

  const tap = (i: number) => {
    unlock();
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

  const modes: { id: VsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
  ];

  const turnLabel = win || draw ? "" : mode === "2p" ? (turn === "X" ? v.p1Turn : v.p2Turn) : turn === "X" ? v.yourTurn : v.hopTurn;

  return (
    <GameShell
      locale={locale}
      scene="tictactoe"
      modes={modes}
      mode={mode}
      onMode={(m) => reset(m as VsMode, "X")}
      stats={
        <>
          <span className={sh.turn}>
            {turn === "X" ? <XMark size={18} /> : <Ring size={18} />}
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
    >
      <div className={s.board} role="grid" aria-label="Tic-Tac-Toe">
        <div className={s.bamboo} aria-hidden="true">
          {[1, 2].map((k) => (
            <span key={`v${k}`} className={`${s.pole} ${s.v}`} style={{ left: `${(k * 100) / 3}%` }} />
          ))}
          {[1, 2].map((k) => (
            <span key={`h${k}`} className={`${s.pole} ${s.h}`} style={{ top: `${(k * 100) / 3}%` }} />
          ))}
          <span className={s.frame} />
        </div>
        {board.map((v2, i) => (
          <button
            key={i}
            ref={(el) => {
              cells.current[i] = el;
            }}
            type="button"
            role="gridcell"
            className={`${s.cell} ${win?.line.includes(i) ? s.winCell : ""} ${last === i ? s.last : ""}`}
            aria-label={`${Math.floor(i / 3) + 1}, ${(i % 3) + 1}: ${v2 ?? "—"}`}
            onClick={() => tap(i)}
            disabled={!!v2 || !!win || draw}
          >
            {v2 === "X" && <XMark />}
            {v2 === "O" && <Ring />}
          </button>
        ))}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

/** Two crossed bamboo sticks. */
function XMark({ size }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size ?? "78%"} height={size ?? "78%"} className={size ? undefined : `gl-pop ${s.mark}`} aria-hidden="true">
      <defs>
        <linearGradient id="gl-bam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5f8f1c" />
          <stop offset=".35" stopColor="#b9e65a" />
          <stop offset=".6" stopColor="#8cc53a" />
          <stop offset="1" stopColor="#4d7a14" />
        </linearGradient>
      </defs>
      {[45, -45].map((r) => (
        <g key={r} transform={`rotate(${r} 50 50)`}>
          <rect x="41" y="4" width="18" height="92" rx="9" fill="url(#gl-bam)" stroke="#3b5f0e" strokeWidth="2" />
          <path d="M41 32 h18 M41 66 h18" stroke="#3b5f0e" strokeWidth="3" />
          <path d="M45 8 v20 M45 37 v24" stroke="#e8ffb0" strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
        </g>
      ))}
    </svg>
  );
}

/** An orange lifebuoy ring. */
function Ring({ size }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size ?? "80%"} height={size ?? "80%"} className={size ? undefined : `gl-pop ${s.mark}`} aria-hidden="true">
      <defs>
        <radialGradient id="gl-ring" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffc59a" />
          <stop offset=".5" stopColor="#ff7a33" />
          <stop offset="1" stopColor="#c2410c" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="33" fill="none" stroke="url(#gl-ring)" strokeWidth="22" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#fff6e8" strokeWidth="22" strokeDasharray="10 41.8" strokeDashoffset="5" opacity=".9" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#8a2d06" strokeWidth="1.5" opacity=".5" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="#8a2d06" strokeWidth="1.5" opacity=".5" />
      <path d="M28 34 Q36 22 50 20" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
  );
}
