"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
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
import sh from "../shared/shell.module.css";
import { at, botMove, COLS, dropRow, empty, full, ROWS, winLine, type Disc, type Grid } from "./engine";
import s from "./connect4.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** Let the last disc land (and a "left"/"timeout" notice be read) before the end card covers the board. */
const reasonDelay = (r: string | null) => (r === "line" ? 1500 : 600);

export function Connect4({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.connect4[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("medium");
  const [grid, setGrid] = useState<Grid>(empty);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [starter, setStarter] = useState<1 | 2>(1);
  const [line, setLine] = useState<number[] | null>(null);
  const [over, setOver] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recordedRound = useRef(0);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const table = useTable({
    game: "connect4",
    locale,
    onNoOpponent: () => {
      reset("medium", 1);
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
  const view = online ? table.view : null;

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("connect4-medium"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("connect4-online"));
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = useCallback(
    (m: AnyVsMode, first: 1 | 2) => {
      setMode(m);
      setGrid(empty());
      setTurn(first);
      setStarter(first);
      setLine(null);
      setOver(false);
      setLast(null);
      setEnd(null);
      setTally(readTally(`connect4-${m}`));
      say("idle", m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, o],
  );

  const pointOf = (i: number) => {
    const b = board.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const r = Math.floor(i / COLS);
    const col = i % COLS;
    return { x: b.left - st.left + ((col + 0.5) * b.width) / COLS, y: b.top - st.top + ((r + 0.5) * b.height) / ROWS };
  };

  const finish = (g: Grid, w: number[] | null) => {
    setOver(true);
    const result: "won" | "lost" | "draw" = !w ? "draw" : mode === "2p" ? "won" : g[w[0]] === 1 ? "won" : "lost";
    const r = finishVs("connect4", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (w) {
      setLine(w);
      if (result === "won") {
        setTimeout(() => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
          particles.current?.fireworks();
        }, 380);
        if (mode !== "2p") say("lost", pick(v.hop.lost));
      } else {
        sfx.boom();
        haptic([60, 40, 120]);
        say("win", pick(v.hop.win));
      }
    } else say("think", v.drawBody);
    const title = !w ? v.draw : mode === "2p" ? (g[w[0]] === 1 ? v.p1Wins : v.p2Wins) : g[w[0]] === 1 ? v.youWin : v.hopWins;
    const next: 1 | 2 = starter === 1 ? 2 : 1;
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
      1500,
    );
  };

  const drop = (col: number, who: Disc) => {
    const r = dropRow(grid, col);
    if (r < 0) return;
    const g = grid.slice();
    const i = at(r, col);
    g[i] = who;
    setGrid(g);
    setLast(i);
    // splash where it lands, after the fall
    const delay = 120 + r * 45;
    setTimeout(() => {
      const pt = pointOf(i);
      particles.current?.ripple(pt.x, pt.y, 36, who === 1 ? "#C8F53B" : "#FF8A57");
      sfx.pop(who === 1 ? 2 : 5);
      haptic(12);
    }, delay);
    const w = winLine(g);
    if (w || full(g)) finish(g, w);
    else setTurn(who === 1 ? 2 : 1);
  };

  // Hop plays orange
  useEffect(() => {
    if (mode === "2p" || mode === "online" || turn !== 2 || over) return;
    say("think", pick(v.hop.think));
    const id = setTimeout(() => {
      const col = botMove(grid, 2, mode);
      drop(col, 2);
      say("idle", v.yourTurn);
    }, 500 + Math.random() * 300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, over]);

  const tap = (col: number) => {
    unlock();
    if (online) {
      if (canPlay && view?.grid && dropRow(view.grid as Grid, col) >= 0) table.send({ t: "move", col });
      return;
    }
    if (over || dropRow(grid, col) < 0) return;
    if (mode !== "2p" && turn !== 1) return;
    drop(col, turn);
    if (mode === "2p") say("idle", turn === 1 ? v.p2Turn : v.p1Turn);
    else {
      // player threatens three-in-a-row with an open end? Hop gets nervous.
      const g = grid.slice();
      g[at(dropRow(grid, col), col)] = 1;
      for (let cc = 0; cc < COLS; cc++) {
        const r = dropRow(g, cc);
        if (r < 0) continue;
        const h = g.slice();
        h[at(r, cc)] = 1;
        if (winLine(h)) {
          say("nervous", pick(v.hop.nervous));
          break;
        }
      }
    }
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(table.available && !embedded ? [{ id: "online" as const, label: o.online }] : []),
  ];

  // ---- online: the table server owns the board --------------------------------------------------
  const myDisc: Disc = view?.you === 1 ? 2 : 1;
  const them = view ? view.seats[view.you === 0 ? 1 : 0] : null;
  // a table that hasn't started yet has no board: show an empty one
  const shown: Grid = online ? (view?.grid?.length === ROWS * COLS ? (view.grid as Grid) : empty()) : grid;
  const shownLast = online ? (view?.last ?? null) : last;
  const shownLine = online ? (view?.line ?? null) : line;
  const onlineTurn: Disc = view?.turn === 1 ? 2 : 1;

  // a new disc arrived from the server: splash + sound where it lands
  const seenLast = useRef<number | null>(null);
  useEffect(() => {
    if (!online || view?.last == null || view.last === seenLast.current) return;
    seenLast.current = view.last;
    const i = view.last;
    const who = view.grid?.[i] ?? 1;
    const r = Math.floor(i / COLS);
    setTimeout(() => {
      const pt = pointOf(i);
      particles.current?.ripple(pt.x, pt.y, 36, who === 1 ? "#C8F53B" : "#FF8A57");
      sfx.pop(who === 1 ? 2 : 5);
      haptic(12);
    }, 120 + r * 45);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.last, view?.round]);

  // Hop narrates the online game
  useEffect(() => {
    if (!online || !view || table.phase !== "live") return;
    const name = them?.name ?? "";
    if (view.status === "playing") {
      if (view.turn === view.you) say("idle", v.yourTurn);
      else say("think", o.theirTurn(name));
    } else if (view.status === "over" && view.rematch[view.you === 0 ? 1 : 0] && !view.rematch[view.you]) say("happy", o.wantsRematch(name));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.status, view?.turn, view?.rematch?.[0], view?.rematch?.[1], table.phase]);

  // a round finished at the table: record it once and show the end card
  useEffect(() => {
    if (!online || !view || view.status !== "over" || view.round === 0 || recordedRound.current === view.round) return;
    recordedRound.current = view.round;
    const name = them?.name ?? "";
    const result: "won" | "lost" | "draw" = view.winner === "draw" ? "draw" : view.winner === view.you ? "won" : "lost";
    const r = finishVs("connect4", "online", result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 380);
    } else if (result === "lost") {
      sfx.boom();
      haptic([60, 40, 120]);
    }
    const why =
      view.reason === "left"
        ? result === "won" ? o.left(name) : ""
        : view.reason === "timeout"
          ? result === "won" ? o.timedOut(name) : o.youTimedOut
          : "";
    say(result === "won" ? "happy" : result === "lost" ? "lost" : "think", why || (result === "won" ? o.youWin : result === "lost" ? o.theyWin(name) : v.draw));
    const gone = view.reason === "left";
    setTimeout(
      () =>
        setEnd({
          result,
          title: result === "won" ? o.youWin : result === "lost" ? o.theyWin(name) : v.draw,
          body: why || (result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody),
          cells: [
            { label: o.tableScore, value: `${view.score[view.you]}–${view.score[view.you === 0 ? 1 : 0]}` },
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: gone
            ? { label: o.quickMatch, onClick: () => { setEnd(null); table.leave(); void table.quickMatch(); } }
            : {
                label: o.rematch,
                onClick: () => {
                  setEnd(null);
                  table.send({ t: "rematch" });
                  say("think", o.rematchWaiting(name));
                },
              },
          secondary: { label: o.leave, onClick: () => { setEnd(null); table.leave(); say("idle", o.pickTitle); } },
        }),
      reasonDelay(view.reason),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.status, view?.round]);

  // a new round started (rematch): clear the end card
  useEffect(() => {
    if (online && view?.status === "playing") setEnd(null);
  }, [online, view?.status, view?.round]);

  const turnLabel = online
    ? view?.status === "playing" ? (view.turn === view.you ? v.yourTurn : o.theirTurn(them?.name ?? "")) : ""
    : over ? "" : mode === "2p" ? (turn === 1 ? v.p1Turn : v.p2Turn) : turn === 1 ? v.yourTurn : v.hopTurn;
  const canPlay = online
    ? table.phase === "live" && view?.status === "playing" && view.turn === view.you && table.connected
    : !over && (mode === "2p" || turn === 1);
  const dotDisc: Disc = online ? onlineTurn : turn;
  const ghostDisc: Disc = online ? myDisc : turn;

  return (
    <GameShell
      locale={locale}
      scene="connect4"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenLast.current = null;
        reset(m as AnyVsMode, 1);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={`${sh.turnDot} ${dotDisc === 1 ? s.lime : s.orange}`} />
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
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} myColor={myDisc === 1 ? "#C8F53B" : "#FF8A57"} theirColor={myDisc === 1 ? "#FF8A57" : "#C8F53B"} />
        ) : undefined
      }
    >
      <div className={s.wrap}>
        <div className={s.preview} aria-hidden="true">
          {Array.from({ length: COLS }, (_, col) => (
            <span key={col} className={`${s.ghost} ${ghostDisc === 1 ? s.lime : s.orange} ${hover === col && canPlay ? s.ghostOn : ""}`} />
          ))}
        </div>
        <div ref={board} className={s.frame} role="grid" aria-label="4 in a Row" onPointerLeave={() => setHover(null)}>
          {Array.from({ length: COLS }, (_, col) => (
            <button
              key={col}
              type="button"
              className={s.col}
              aria-label={`${col + 1}`}
              disabled={!canPlay || dropRow(shown, col) < 0}
              onClick={() => tap(col)}
              onPointerEnter={() => setHover(col)}
            >
              {Array.from({ length: ROWS }, (_, r) => {
                const i = at(r, col);
                const d = shown[i];
                return (
                  <span key={r} className={s.hole}>
                    {d !== 0 && (
                      <span
                        className={`${s.disc} ${d === 1 ? s.lime : s.orange} ${shownLast === i ? s.falling : ""} ${shownLine?.includes(i) ? s.winDisc : ""}`}
                        style={{ "--fall": `${-(r + 1) * 112}%`, "--t": `${180 + r * 45}ms` } as CSSProperties}
                      />
                    )}
                  </span>
                );
              })}
            </button>
          ))}
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
