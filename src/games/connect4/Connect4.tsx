"use client";

import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { HopFace } from "../shared/HopFace";
import { chatOpen } from "../shared/roomSlots";
import { equippedOf } from "../shared/profile";
import { FramedAvatar, nameClass } from "@/components/Flair";
import { FRAME_LOOK, parseFlair } from "@/lib/rewards";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { at, botMove, COLS, dropRow, empty, full, ROWS, teach, winLine, type Disc, type Grid, type Lesson } from "./engine";
import { c4Strings, c4Ui } from "./strings";
import { c4Sfx } from "./audio";
import { C4Start } from "./C4Start";
import s from "./connect4.module.css";

/** Seat colours online: the first player drops red, the second yellow. */
const C4_SEATS = ["#E2392B", "#F4B526"];

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

export function Connect4({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.connect4[locale];
  const o = onlineStrings[locale];
  const ui = c4Ui[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("medium");
  const [grid, setGrid] = useState<Grid>(empty);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [starter, setStarter] = useState<1 | 2>(1);
  const [line, setLine] = useState<number[] | null>(null);
  const [over, setOver] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  /** Undo: the boards before each of your moves (vs Hops; every move with 2 players). */
  const [stack, setStack] = useState<{ grid: Grid; turn: 1 | 2; last: number | null }[]>([]);
  const [resignArmed, setResignArmed] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      if (!mine) c4Sfx.theirs();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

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
      setLesson(null);
      setEnd(null);
      setStack([]);
      setTally(readTally(`connect4-${m}`));
      say("idle", m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, o],
  );

  const finish = (g: Grid, w: number[] | null) => {
    setOver(true);
    const result: "won" | "lost" | "draw" = !w ? "draw" : mode === "2p" ? "won" : g[w[0]] === 1 ? "won" : "lost";
    const r = finishVs("connect4", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    // quiet sounds after the last disc has landed: no fireworks, no boom (Shoaib, 30 Nov 2026)
    if (w) {
      setLine(w);
      if (result === "won") {
        setTimeout(() => {
          c4Sfx.won();
          haptic([20, 40, 20]);
        }, 380);
        if (mode !== "2p") say("lost", pick(v.hop.lost));
      } else {
        setTimeout(() => c4Sfx.lost(), 380);
        haptic(40);
        say("win", pick(v.hop.win));
      }
    } else {
      setTimeout(() => c4Sfx.draw(), 380);
      say("think", v.drawBody);
    }
    const title = !w ? v.draw : mode === "2p" ? (g[w[0]] === 1 ? v.p1Wins : v.p2Wins) : g[w[0]] === 1 ? v.youWin : v.hopWins;
    const next: 1 | 2 = starter === 1 ? 2 : 1;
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
    setLesson(null);
    c4Sfx.drop(r, who === 1 || mode === "2p");
    setTimeout(() => haptic(10), 120 + r * 45);
    const w = winLine(g);
    if (w || full(g)) finish(g, w);
    else setTurn(who === 1 ? 2 : 1);
  };

  // Hops plays yellow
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
      if (canPlay && dropRow(shown, col) >= 0) table.send({ t: "move", m: { col } });
      return;
    }
    if (over) return;
    if (mode !== "2p" && turn !== 1) return;
    if (dropRow(grid, col) < 0) {
      c4Sfx.full();
      return;
    }
    setStack((st) => [...st.slice(-40), { grid, turn, last }]);
    drop(col, turn);
    if (mode === "2p") say("idle", turn === 1 ? v.p2Turn : v.p1Turn);
    else {
      // player threatens three-in-a-row with an open end? Hops gets nervous.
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

  // "Teach me" (solo against Hops only): Hops lights up a good column and says why.
  const canTeach = mode !== "2p" && mode !== "online";
  const useTeach = () => {
    unlock();
    if (!canTeach || over || turn !== 1) return;
    const l = teach(grid, 1);
    if (!l) return;
    const text = c4Strings[locale].teach[l.kind](l.move + 1, l.avoid === null ? 0 : (l.avoid % COLS) + 1);
    setLesson({ ...l, text });
    say("think", text);
    c4Sfx.bell();
  };

  // Undo: back to before your last move (vs Hops: his reply too); never on Hard, never online
  const canUndo = !online && !over && stack.length > 0 && mode !== "hard" && (mode === "2p" || turn === 1);
  const undo = () => {
    unlock();
    if (!canUndo) return;
    const prev = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setGrid(prev.grid);
    setTurn(prev.turn);
    setLast(prev.last);
    setLesson(null);
    c4Sfx.undo();
    if (mode === "2p") say("idle", prev.turn === 1 ? v.p1Turn : v.p2Turn);
  };
  const newGame = () => {
    unlock();
    c4Sfx.clear();
    reset(mode, 1);
  };
  const resign = () => {
    unlock();
    if (!online || view?.status !== "playing") return;
    if (!resignArmed) {
      setResignArmed(true);
      setTimeout(() => setResignArmed(false), 3000);
      return;
    }
    setResignArmed(false);
    table.send({ t: "act", d: { resign: true } });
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
    game: "connect4",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("connect4-online"));
    },
    setEnd,
    say,
    sounds: { won: c4Sfx.won, lost: c4Sfx.lost },
  });
  const view = round.view;
  const g = view?.g as { grid: number[]; last: number | null; line: number[] | null; resigned?: number | null } | undefined;
  const myDisc: Disc = view?.you === 1 ? 2 : 1;
  const shown: Grid = online ? (g?.grid?.length === ROWS * COLS ? (g.grid as Grid) : empty()) : grid;
  const shownLast = online ? (g?.last ?? null) : last;
  const shownLine = online ? (g?.line ?? null) : line;
  const onlineTurn: Disc = view?.turn === 1 ? 2 : 1;

  // a new disc arrived from the server: splash + sound where it lands
  const seenLast = useRef<number | null>(null);
  useEffect(() => {
    if (!online || g?.last == null || g.last === seenLast.current) return;
    seenLast.current = g.last;
    const i = g.last;
    const who = g.grid[i] ?? 1;
    const r = Math.floor(i / COLS);
    c4Sfx.drop(r, who === myDisc);
    setTimeout(() => haptic(10), 120 + r * 45);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.last, view?.round]);

  const turnLabel = online
    ? view?.status === "playing" ? (view.turn === view.you ? v.yourTurn : o.theirTurn(round.nameOf(view.turn))) : ""
    : over ? "" : mode === "2p" ? (turn === 1 ? v.p1Turn : v.p2Turn) : turn === 1 ? v.yourTurn : v.hopTurn;
  const canPlay = online
    ? round.myTurn
    : !over && (mode === "2p" || turn === 1);
  const ghostDisc: Disc = online ? myDisc : turn;
  const showLesson = canTeach && !!lesson;
  const holeTeach = (i: number) => {
    if (!lesson) return "";
    if (i === lesson.cell) return s.teachGo;
    if (i === lesson.avoid) return s.teachAvoid;
    if (lesson.spots.includes(i)) return s.teachSpot;
    if (lesson.src.includes(i)) return s.teachSrc;
    return "";
  };

  // ---- the two sides: you (or player 1) on the left, the other on the right ----
  useTick(online && view?.status === "playing", 500);
  const live = online && !!view && table.phase === "live";
  const played = (d: Disc) => shown.filter((x) => x === d).length;
  const leftDisc: Disc = online ? myDisc : 1;
  const rightDisc: Disc = leftDisc === 1 ? 2 : 1;
  const nowDisc: Disc | null = online ? (view?.status === "playing" ? onlineTurn : null) : over ? null : turn;
  const clock = live && view?.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  // a line from the other player while the chat is shut: a bubble over their name for a few seconds
  const lastChat = table.chat[table.chat.length - 1];
  const [bubble, setBubble] = useState<{ text: string; id: number } | null>(null);
  useEffect(() => {
    if (!live || !lastChat || lastChat.seat === view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble({ text: lastChat.text, id: lastChat.id });
    const id = setTimeout(() => setBubble(null), 4000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  const eq = profile ? equippedOf(profile) : null;
  type Who = { cap: ReactNode; name: string; nameClass?: string; nameColor?: string; flag?: string; sub: string; active: boolean };
  const seatWho = (seat: number, disc: Disc): Who => {
    const p = view?.seats[seat];
    const me = seat === view?.you;
    const fl = p && !p.bot ? parseFlair(p.hat) : null;
    const look = fl ? FRAME_LOOK[fl.frame] : undefined;
    const active = nowDisc === disc;
    const name = me ? o.you : p?.bot ? o.hop : (p?.name ?? "…");
    const sub = active ? [me ? v.yourTurn : "", clock !== null ? `0:${String(clock).padStart(2, "0")}` : ""].filter(Boolean).join(" · ") : p?.bot ? "" : `Lv ${p?.level ?? 1}`;
    return {
      cap: p?.bot ? <HopFace mood="idle" size={64} /> : fl && p ? <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <span className={`${s.capDisc} ${disc === 1 ? s.lime : s.orange}`} />,
      name,
      nameClass: fl ? nameClass(fl.frame) : undefined,
      nameColor: look?.name,
      flag: p && !p.bot && p.cc && /^[A-Z]{2}$/.test(p.cc) ? p.cc : undefined,
      sub,
      active,
    };
  };
  const discCap = (d: Disc) => <span className={`${s.capDisc} ${d === 1 ? s.lime : s.orange}`} />;
  const sides: [Who, Who] = live
    ? [seatWho(view!.you, leftDisc), seatWho(view!.you === 0 ? 1 : 0, rightDisc)]
    : mode === "2p"
      ? [
          { cap: discCap(1), name: ui.p1, sub: turn === 1 && !over ? v.yourTurn : "", active: nowDisc === 1 },
          { cap: discCap(2), name: ui.p2, sub: turn === 2 && !over ? v.yourTurn : "", active: nowDisc === 2 },
        ]
      : [
          {
            cap: <FramedAvatar name={ui.you} frame={eq?.frame ?? "none"} avatar={eq?.avatar ?? "letter"} size="sm" />,
            name: ui.you,
            sub: turn === 1 && !over ? v.yourTurn : "",
            active: nowDisc === 1,
          },
          {
            cap: <HopFace mood={mood} size={64} />,
            name: "Hops",
            sub: turn === 2 && !over ? v.hopTurn : (modes.find((m) => m.id === mode)?.label ?? ""),
            active: nowDisc === 2,
          },
        ];
  const side = (w: Who, d: Disc) => (
    <div className={s.side}>
      <span className={`${s.cap} ${w.active ? s.capOn : ""}`} aria-hidden="true">
        {w.cap}
      </span>
      <div className={`${s.tube} ${w.active ? s.tubeOn : ""}`} role="img" aria-label={`${w.name}: ${ui.left(21 - played(d))}`}>
        {Array.from({ length: Math.max(0, 21 - played(d)) }, (_, k) => (
          <span key={k} className={`${s.coin} ${d === 1 ? s.coinRed : s.coinYel}`} />
        ))}
      </div>
    </div>
  );
  const nameOf = (w: Who, right: boolean) => (
    <div className={`${s.who} ${right ? s.whoR : ""}`}>
      {right && bubble && live && (
        <p key={bubble.id} className={s.bubble} role="status">
          {bubble.text}
        </p>
      )}
      <span className={s.whoName}>
        {!right && w.flag && <img src={`/flags/${w.flag.toLowerCase()}.svg`} alt={w.flag} width={20} height={14} loading="lazy" />}
        <b className={w.nameClass} style={w.nameColor ? { color: w.nameColor } : undefined}>
          {w.name}
        </b>
        {right && w.flag && <img src={`/flags/${w.flag.toLowerCase()}.svg`} alt={w.flag} width={20} height={14} loading="lazy" />}
      </span>
      {w.sub && (w.active ? <span className={s.tag}>{w.sub}</span> : <span className={s.whoSub}>{w.sub}</span>)}
    </div>
  );

  // what to do now, under the board
  const lineSmall = online
    ? view?.status === "playing"
      ? view.turn === view.you
        ? myDisc === 1 ? ui.dropRed : ui.dropYellow
        : ui.wait
      : g?.resigned != null ? (g.resigned === view?.you ? ui.youResigned : ui.resigned(round.nameOf(g.resigned))) : ""
    : over
      ? ""
      : mode === "2p"
        ? turn === 1 ? ui.dropRed : ui.dropYellow
        : turn === 1 ? ui.dropRed : "";
  const lineBig = turnLabel || ((online ? view?.status === "over" : over) ? ui.over : "");

  // the scoreboard plaque in the floating bar
  const modeLabel = modes.find((m) => m.id === mode)?.label ?? "";
  const plaque = live ? (
    <div className={s.plaque}>
      <span className={s.plaqueTitle}>{ui.game(view!.round ?? 1)}</span>
      <span className={s.cell}>
        <b>{view!.score[view!.you] ?? 0}</b>
        <small>{ui.youShort}</small>
      </span>
      <span className={s.cell}>
        <b>{view!.score[view!.you === 0 ? 1 : 0] ?? 0}</b>
        <small>{ui.them}</small>
      </span>
    </div>
  ) : online ? null : mode === "2p" ? (
    <div className={s.plaque}>
      <span className={s.plaqueTitle}>{modeLabel}</span>
    </div>
  ) : (
    <div className={s.plaque}>
      <span className={s.plaqueTitle}>{modeLabel}</span>
      <span className={s.cell}>
        <b>{tally.w}</b>
        <small>{v.wins}</small>
      </span>
      <span className={s.cell}>
        <b>{tally.l}</b>
        <small>{v.losses}</small>
      </span>
      <span className={s.cell}>
        <b>{tally.d}</b>
        <small>{v.draws}</small>
      </span>
    </div>
  );

  const icon = (d: string) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
  const buttons = online ? (
    live && view?.status === "playing" ? (
      <div className={s.btns}>
        <button type="button" className={`${s.btn} ${resignArmed ? s.btnOn : ""}`} onClick={resign}>
          {icon("M5 21V4h11l-2 4 2 4H5")}
          {resignArmed ? ui.sure : ui.resign}
        </button>
      </div>
    ) : null
  ) : (
    <div className={s.btns}>
      {mode !== "hard" && (
        <button type="button" className={s.btn} onClick={undo} disabled={!canUndo}>
          {icon("M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3")}
          {v.undo}
        </button>
      )}
      <button type="button" className={s.btn} onClick={newGame}>
        {icon("M3 12a9 9 0 1 0 3-6.7M3 4v5h5")}
        {c.newGame}
      </button>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      room={{
        id: "connect4",
        title: gameName("connect4", locale),
        board: true,
        flat: true,
        floatBar: true,
        startScreen: (api) => <C4Start api={api} locale={locale} title={gameName("connect4", locale)} />,
      }}
      scene="connect4"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenLast.current = null;
        reset(m as AnyVsMode, 1);
      }}
      stats={plaque}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={x.help}
      lesson={canTeach ? (lesson?.text ?? null) : null}
      teach={canTeach ? { onClick: useTeach, disabled: over || turn !== 1 } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="connect4" /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={C4_SEATS} plates /> : undefined}
    >
      <div className={s.layout}>
        <div className={s.scene}>
          <div className={s.play}>
            <div className={s.row}>
              {side(sides[0], leftDisc)}
              <div className={s.wrap}>
                <div className={s.preview} aria-hidden="true">
                  {Array.from({ length: COLS }, (_, col) => (
                    <span
                      key={col}
                      className={`${s.ghost} ${ghostDisc === 1 ? s.lime : s.orange} ${hover === col && canPlay ? s.ghostOn : ""} ${showLesson && lesson?.move === col ? s.ghostTeach : ""}`}
                    />
                  ))}
                </div>
                <div className={s.frame} role="grid" aria-label={gameName("connect4", locale)} onPointerLeave={() => setHover(null)}>
                  {Array.from({ length: COLS }, (_, col) => (
                    <button
                      key={col}
                      type="button"
                      className={`${s.col} ${showLesson && lesson?.move === col ? s.teachCol : ""}`}
                      aria-label={`${col + 1}`}
                      disabled={!canPlay || dropRow(shown, col) < 0}
                      onClick={() => tap(col)}
                      onPointerEnter={() => setHover(col)}
                    >
                      {Array.from({ length: ROWS }, (_, r) => {
                        const i = at(r, col);
                        const d = shown[i];
                        return (
                          <span key={r} className={`${s.hole} ${showLesson ? holeTeach(i) : ""} ${shownLine?.includes(i) ? s.winHole : ""}`}>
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
                  <span className={s.face} aria-hidden="true" />
                </div>
              </div>
              {side(sides[1], rightDisc)}
            </div>
            <div className={s.names}>
              {nameOf(sides[0], false)}
              {nameOf(sides[1], true)}
            </div>
          </div>
          <div className={s.foot}>
            <div className={s.line} aria-live="polite">
              {lineBig && <b>{lineBig}</b>}
              {lineSmall && <small>{lineSmall}</small>}
            </div>
            {buttons}
          </div>
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
    </GameShell>
  );
}
