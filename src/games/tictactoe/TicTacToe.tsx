"use client";

/**
 * Tic-Tac-Toe "Classroom chalkboard" (Shoaib approved the canvas "Tic-Tac-Toe: start, game, online and chat", 30 Nov 2026).
 * The whole frame is the green slate in its wooden frame: the buttons are
 * magnets stuck on the board (the room's floating bar), the players are chalked either side of the grid (above and below it
 * on phones) with their wins as tally marks, and the wooden chalk tray along the bottom holds two sticks of chalk (the one
 * lifted is whose turn it is) and the round's button. Matches are first to 3 rounds.
 *
 * Play finds an opponent (a quick 2-seat table; the table's filler players take the seat nobody comes for), Friends here is
 * two people on one device (Hops only gives hints there), and a friend code is ready on the start screen. No confetti at a
 * win and no sharp sound at a loss (Shoaib, 30 Nov 2026).
 */

import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, extra, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { levelFromXp } from "../shared/level";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { HopChip } from "../shared/HopChip";
import { COZY } from "../shared/cozy/Cozy";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { chatOpen } from "../shared/roomSlots";
import { newRival, findMs, type Rival } from "../streetfootball/rivals";
import { botMove, empty, teach, winner, type Cell, type Mark } from "./engine";
import { tttUi } from "./strings";
import { TttStart } from "./TttStart";
import { tttSfx } from "./audio";
import s from "./tictactoe.module.css";

/** Rounds to win a match. */
const TO_WIN = 3;
type Kind = "play" | "2p" | "online";
type Round = { who: Mark | null; line: number[] | null } | null;

/** One player as the board shows them. */
type SeatV = {
  name: string;
  sub: string;
  mark: Mark;
  wins: number;
  face: ReactNode;
  flag?: string;
  active: boolean;
  line?: string | null;
  clock?: string | null;
  bubble?: string | null;
};

export function TicTacToe({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = extra.tictactoe[locale];
  const o = onlineStrings[locale];
  const u = tttUi[locale];
  const cz = COZY[locale];
  const title = gameName("tictactoe", locale);
  const embedded = !!useEmbed();

  const [kind, setKind] = useState<Kind>("play");
  const kindRef = useRef<Kind>("play");
  kindRef.current = kind;
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  // ---- a match on this device: against a player found offline (no table server), or two friends here ----
  const [board, setBoard] = useState<Cell[]>(empty);
  const [turn, setTurn] = useState<Mark>("X");
  const [starter, setStarter] = useState<Mark>("X");
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [roundNo, setRoundNo] = useState(1);
  const [result, setResult] = useState<Round>(null);
  const [hist, setHist] = useState<number[]>([]);
  const [hint, setHint] = useState<number | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const [rival, setRival] = useState<Rival | null>(null);
  /** Looking for an opponent: `local` when there's no table server (the opponent then plays on this device). */
  const [finding, setFinding] = useState<{ local: boolean; at: number } | null>(null);
  /** The "Opponent found" card, for a moment after someone sits down. */
  const [found, setFound] = useState<{ name: string; lv: number; until: number } | null>(null);
  const [armed, setArmed] = useState(false);

  const table = useTable({
    game: "tictactoe",
    locale,
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      if (!mine) tttSfx.knock();
      setBubble({ seat, text: o.emotes[id] ?? "", at: Date.now() });
    },
  });
  const online = kind === "online";

  useEffect(() => {
    setProfile(loadProfile());
    // opened from an invite link: straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setKind("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const newRound = useCallback((first: Mark) => {
    setBoard(empty());
    setTurn(first);
    setStarter(first);
    setResult(null);
    setHist([]);
    setHint(null);
    setLast(null);
    setArmed(false);
  }, []);
  const newMatch = useCallback(() => {
    setScore([0, 0]);
    setRoundNo(1);
    setEnd(null);
    newRound("X");
  }, [newRound]);

  // ---- Play: find an opponent ----
  function startMatch() {
    unlock();
    setEnd(null);
    if (!embedded && table.available !== false) {
      setKind("online");
      setFinding({ local: false, at: Date.now() });
      table.setProblem(null);
      void table.quickMatch(false, 2);
    } else {
      setKind("play");
      newMatch();
      const r = newRival(locale);
      setRival(r);
      setFinding({ local: true, at: Date.now() });
    }
  }
  function startFriends() {
    unlock();
    if (table.view || table.phase !== "idle") table.leave();
    setKind("2p");
    setFinding(null);
    newMatch();
  }
  function cancelFind() {
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setKind("play");
    setOpenStart((n) => n + 1);
  }
  /** Bumped to ask the room for its start screen again (after Cancel or Leave). */
  const [openStart, setOpenStart] = useState(0);

  // offline finding: a moment, then the opponent sits down
  useEffect(() => {
    if (!finding?.local) return;
    const id = setTimeout(() => {
      setFinding(null);
      if (rival) setFound({ name: rival.name, lv: rival.level, until: Date.now() + 1800 });
      tttSfx.knock();
    }, findMs());
    return () => clearTimeout(id);
  }, [finding, rival]);

  // ---- the online table ----
  const view = online ? table.view : null;
  const g = view?.g as { board: Cell[]; last: number | null; line: number[] | null; resigned?: number | null } | undefined;
  const youSeat = view?.you ?? 0;
  const themSeat = youSeat === 0 ? 1 : 0;
  /** The score when this match began (the table keeps counting over rematches). */
  const [base, setBase] = useState<{ round: number; score: [number, number] }>({ round: 1, score: [0, 0] });
  const matchOver = useRef(false);
  const mineNow = view ? (view.score[youSeat] ?? 0) - base.score[0] : 0;
  const theirsNow = view ? (view.score[themSeat] ?? 0) - base.score[1] : 0;
  const decided = !!view && (mineNow >= TO_WIN || theirsNow >= TO_WIN || (g?.resigned ?? null) !== null);
  matchOver.current = decided;

  // the table is gone (Leave, or it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding) {
      wasAtTable.current = false;
      setEnd(null);
      setKind("play");
      setOpenStart((n) => n + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);

  // the quick table found someone: the finding card turns into "Opponent found" for a moment
  useEffect(() => {
    if (!finding || finding.local || !view || view.status === "waiting") return;
    const p = view.seats[themSeat];
    setFinding(null);
    if (p) setFound({ name: p.name, lv: p.level ?? 1, until: Date.now() + 1800 });
    tttSfx.knock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finding, view?.status]);
  useEffect(() => {
    if (!found) return;
    const id = setTimeout(() => setFound(null), Math.max(0, found.until - Date.now()));
    return () => clearTimeout(id);
  }, [found]);
  useTick(!!found, 250);

  // a new match starts on the table (after a match ended and both asked again): count from here
  const lastRound = useRef(0);
  useEffect(() => {
    if (!view || view.status !== "playing" || view.round === lastRound.current) return;
    const first = lastRound.current === 0;
    lastRound.current = view.round;
    if (first || wasDecided.current) {
      wasDecided.current = false;
      setBase({ round: view.round, score: [view.score[youSeat] ?? 0, view.score[themSeat] ?? 0] });
    }
    tttSfx.wipe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view?.status, view?.round]);
  const wasDecided = useRef(false);
  useEffect(() => {
    if (view?.status === "over" && decided) wasDecided.current = true;
  }, [view?.status, decided]);

  const round = useOnlineRound({
    table,
    locale,
    game: "tictactoe",
    active: online,
    profile,
    setProfile,
    // a round inside a match ends on the board (Next round in the tray); only the match's last one gets the end card
    setEnd: (e) => {
      if (!e) return setEnd(null);
      if (!matchOver.current) return;
      const won = e.result === "won";
      setEnd({
        ...e,
        title: won ? u.matchWin : u.matchLose(round.nameOf(themSeat)),
        cells: [{ label: o.tableScore, value: `${mineNow}–${theirsNow}` }],
      });
    },
    say,
    sounds: { won: tttSfx.won, lost: tttSfx.lost },
    narrate: false,
  });

  // a new mark from the table: its chalk sound
  const seenLast = useRef<string | null>(null);
  useEffect(() => {
    if (!online || g?.last == null) return;
    const key = `${view?.round}:${g.last}`;
    if (key === seenLast.current) return;
    seenLast.current = key;
    const who = g.board[g.last];
    if (who) tttSfx.mark(who);
    if (g.line) tttSfx.line();
    haptic(10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.last, view?.round]);

  // ---- a match on this device ----
  const finishRound = (b: Cell[], w: { who: Mark; line: number[] } | null) => {
    setResult({ who: w?.who ?? null, line: w?.line ?? null });
    const sc: [number, number] = [score[0] + (w?.who === "X" ? 1 : 0), score[1] + (w?.who === "O" ? 1 : 0)];
    setScore(sc);
    if (w) tttSfx.line();
    const done = sc[0] >= TO_WIN || sc[1] >= TO_WIN;
    const mineWon = w?.who === "X";
    if (kind === "2p") (w ? tttSfx.won : tttSfx.draw)();
    else if (!w) tttSfx.draw();
    else if (mineWon) tttSfx.won();
    else tttSfx.lost();
    if (done) setTimeout(() => endMatch(sc), 1300);
    void b;
  };
  function endMatch(sc: [number, number], resigned = false) {
    const two = kindRef.current === "2p";
    const won = sc[0] > sc[1] && !resigned;
    const r = finishVs("tictactoe", two ? "2p" : "medium", two ? "won" : won ? "won" : "lost", profile);
    setProfile(r.profile);
    setEnd({
      result: two || won ? "won" : "lost",
      title: two ? (sc[0] > sc[1] ? v.p1Wins : v.p2Wins) : won ? u.matchWin : u.matchLose(rival?.name ?? ""),
      body: `${sc[0]} – ${sc[1]}`,
      cells: [],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: two ? c.playAgain : o.rematch, onClick: () => newMatch() },
      secondary: {
        label: cz.menu,
        onClick: () => {
          setEnd(null);
          setOpenStart((n) => n + 1);
        },
      },
    });
  }

  const place = (i: number, who: Mark) => {
    const b = board.slice();
    b[i] = who;
    setBoard(b);
    setLast(i);
    setHist((h) => [...h, i]);
    setHint(null);
    tttSfx.mark(who);
    haptic(10);
    const w = winner(b);
    if (w || b.every(Boolean)) finishRound(b, w);
    else setTurn(who === "X" ? "O" : "X");
  };

  // the opponent's move (a player found offline plays the O's)
  useEffect(() => {
    if (kind !== "play" || finding || found || turn !== "O" || result || end) return;
    const id = setTimeout(() => place(botMove(board, "O", "medium"), "O"), 650 + Math.random() * 700);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, turn, result, finding, found, end]);

  const tap = (i: number) => {
    unlock();
    if (online) {
      if (view?.status === "playing" && view.turn === youSeat && !g?.board?.[i]) table.send({ t: "move", m: { i } });
      return;
    }
    if (board[i] || result || finding || found) return;
    if (kind === "play" && turn !== "X") return;
    place(i, turn);
  };

  const nextRound = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    setRoundNo((n) => n + 1);
    newRound(starter === "X" ? "O" : "X");
    tttSfx.wipe();
  };
  const undo = () => {
    if (!hist.length || result) return;
    const b = board.slice();
    const i = hist[hist.length - 1];
    b[i] = null;
    setBoard(b);
    setHist((h) => h.slice(0, -1));
    setTurn(turn === "X" ? "O" : "X");
    setLast(hist.length > 1 ? hist[hist.length - 2] : null);
    setHint(null);
    tttSfx.undo();
  };
  const resign = () => {
    if (!armed) {
      setArmed(true);
      setTimeout(() => setArmed(false), 3000);
      return;
    }
    setArmed(false);
    if (online) table.send({ t: "act", d: { resign: true } });
    else endMatch(score, true);
  };

  // Hops' hint (Friends here only): a dashed ring on a good square
  const canTeach = kind === "2p" && !result && !end;
  const useTeach = () => {
    unlock();
    if (!canTeach) return;
    const l = teach(board, turn);
    if (!l) return;
    setHint(l.move);
    say("think", u.hint);
    tttSfx.bell();
  };

  // ---- what the board shows ----
  const shown: Cell[] = online ? (g?.board?.length === 9 ? g.board : empty()) : board;
  const shownLast = online ? (g?.last ?? null) : last;
  const shownLine = online ? (g?.line ?? null) : (result?.line ?? null);
  const roundOver = online ? view?.status === "over" : !!result;
  const toMove: Mark | null = online
    ? view?.status === "playing" ? (view.turn === 0 ? "X" : "O") : null
    : result || finding ? null : turn;
  const myMark: Mark = online ? (youSeat === 0 ? "X" : "O") : "X";
  const locked = online ? !(view?.status === "playing" && view.turn === youSeat) : !!result || !!finding || !!found || (kind === "play" && turn !== "X");

  // chat lines and emotes pop up by their writer (while the chat is shut)
  const [bubble, setBubble] = useState<{ seat: number; text: string; at: number } | null>(null);
  const lastChat = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!lastChat || lastChat.seat === table.view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble({ seat: lastChat.seat, text: lastChat.text, at: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 3800);
    return () => clearTimeout(id);
  }, [bubble]);

  useTick(online && view?.status === "playing", 500);
  const seatOf = (seat: number, mark: Mark, wins: number): SeatV => {
    const p = view?.seats[seat];
    const me = seat === youSeat;
    const fl = p && !p.bot ? parseFlair(p.hat) : null;
    const active = view?.status === "playing" && view.turn === seat;
    const left = active && view?.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
    const name = me ? o.you : (p?.name ?? "…");
    return {
      name,
      sub: `Lv ${p?.level ?? 1}`,
      mark,
      wins,
      face: fl && p ? <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <Letter name={name} mark={mark} />,
      flag: p?.cc && /^[A-Z]{2}$/.test(p.cc) ? p.cc : undefined,
      active,
      line: !me && active ? u.thinking : null,
      clock: !me && left !== null ? `0:${String(left).padStart(2, "0")}` : null,
      bubble: bubble && bubble.seat === seat ? bubble.text : null,
    };
  };

  let me: SeatV;
  let them: SeatV;
  if (online && view && view.status !== "waiting") {
    me = seatOf(youSeat, myMark, mineNow);
    them = seatOf(themSeat, myMark === "X" ? "O" : "X", theirsNow);
  } else if (online || finding) {
    // looking for someone: you, and an empty place opposite
    me = { name: o.you, sub: profile ? `Lv ${levelFromXp(profile.xp ?? 0).level}` : "", mark: "X", wins: 0, face: <Letter name={o.you} mark="X" />, active: false };
    them = { name: "?", sub: u.looking, mark: "O", wins: 0, face: null, active: false };
  } else if (kind === "2p") {
    me = { name: u.p1, sub: "", mark: "X", wins: score[0], face: <Letter name="1" mark="X" />, active: toMove === "X" };
    them = { name: u.p2, sub: "", mark: "O", wins: score[1], face: <Letter name="2" mark="O" />, active: toMove === "O" };
  } else {
    me = { name: o.you, sub: profile ? `Lv ${levelFromXp(profile.xp ?? 0).level}` : "", mark: "X", wins: score[0], face: <Letter name={o.you} mark="X" />, active: toMove === "X" };
    them = rival
      ? {
          name: rival.name,
          sub: `Lv ${rival.level}`,
          mark: "O",
          wins: score[1],
          face: <FramedAvatar name={rival.name} frame={rival.frame} avatar={rival.avatar} size="sm" />,
          flag: rival.cc,
          active: toMove === "O",
          line: toMove === "O" && !found ? u.thinking : null,
        }
      : { name: "?", sub: "", mark: "O", wins: 0, face: null, active: false };
  }
  if (roundOver && !end) {
    const w = online ? (typeof view?.winner === "number" ? view.winner : null) : null;
    const winMark = online ? (w === null ? null : w === 0 ? "X" : "O") : (result?.who ?? null);
    if (winMark === me.mark) me = { ...me, line: u.youWinRound };
    if (winMark === them.mark) them = { ...them, line: u.winsRound(them.name) };
  }

  const roundShown = online ? (view ? view.round - base.round + 1 : 1) : roundNo;
  const both2 = me.wins === TO_WIN - 1 && them.wins === TO_WIN - 1;
  const label = both2 ? u.decides(roundShown, me.wins, them.wins) : online ? u.roundOnline(roundShown) : kind === "2p" ? u.roundFriends(roundShown) : u.round(roundShown);

  let line = "";
  if (finding) line = "";
  else if (roundOver) {
    const w = online ? (typeof view?.winner === "number" ? view.winner : "draw") : result?.who ? (result.who === "X" ? 0 : 1) : "draw";
    if (w === "draw") line = u.draw;
    else if (online) line = w === youSeat ? u.youWinRound : u.winsRound(them.name);
    else if (kind === "2p") line = u.winsRound(w === 0 ? me.name : them.name);
    else line = w === 0 ? u.youWinRound : u.winsRound(them.name);
  } else if (online) line = view?.status === "playing" ? (view.turn === youSeat ? u.yourTurnTap : o.theirTurn(them.name)) : "";
  else if (kind === "2p") line = u.nameTurn(turn === "X" ? me.name : them.name);
  else line = turn === "X" ? u.yourTurnTap : o.theirTurn(them.name);

  // the tray's button
  const waitingThem = online && view?.status === "over" && view.rematch[youSeat] && !view.rematch[themSeat];
  let action: ReactNode = null;
  if (roundOver && !decided && !(kind !== "online" && (score[0] >= TO_WIN || score[1] >= TO_WIN))) {
    action = waitingThem ? (
      <span className={s.trayNote}>{o.rematchWaiting(them.name)}</span>
    ) : (
      <button type="button" className={`${s.trayBtn} ${s.trayGo}`} onClick={nextRound}>
        {u.nextRound}
      </button>
    );
  } else if (!roundOver && !finding && !found) {
    if (kind === "2p")
      action = (
        <button type="button" className={s.trayBtn} onClick={undo} disabled={!hist.length}>
          <TrayIcon d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11" />
          {u.undo}
        </button>
      );
    else if (online ? view?.status === "playing" : !!rival)
      action = (
        <button type="button" className={`${s.trayBtn} ${armed ? s.trayArmed : ""}`} onClick={resign}>
          <TrayIcon d="M5 21V4h11l-2 4 2 4H5" />
          {armed ? `${u.resign}?` : u.resign}
        </button>
      );
  }

  const modes = useMemo(
    () => [
      { id: "play", label: cz.play },
      { id: "2p", label: v.twoPlayer },
      ...(!embedded ? [{ id: "online", label: o.online }] : []),
    ],
    [cz.play, v.twoPlayer, o.online, embedded],
  );

  const shellMode = kind;
  return (
    <GameShell
      locale={locale}
      room={{
        id: "tictactoe",
        title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: true,
        ask: openStart || undefined,
        onPlay: (m) => (m === "2p" ? startFriends() : startMatch()),
        startScreen: (api) => (
          <TttStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            onPlay={() => api.play()}
            onFriends={() => api.goTwo?.()}
            onJoined={() => {
              setEnd(null);
              setFinding(null);
              setKind("online");
              api.close();
            }}
          />
        ),
      }}
      scene="tictactoe"
      modes={modes}
      mode={shellMode}
      onMode={(m) => {
        if (m === "2p") startFriends();
        else if (m === "play") startMatch();
      }}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={x.help}
      teach={canTeach ? { onClick: useTeach, disabled: false } : null}
      overlay={online && !end && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game="tictactoe" /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={TTT_SEATS} plates /> : undefined}
    >
      <div className={s.frame} data-kind={kind}>
        <div className={s.slate}>
          {kind === "2p" && <HopChip className={s.hop} quiet />}
          <p className={s.label}>{finding ? "" : label}</p>
          <SeatView seat={them} u={u} side="them" />
          <div className={s.board}>
            <div className={s.cells} role="grid" aria-label={title}>
              <svg className={`${s.grid} ${s.chalk}`} viewBox="0 0 300 300" aria-hidden="true">
                <g stroke="#f4f1e6" strokeWidth="5.5" strokeLinecap="round" fill="none">
                  <path d="M101 10 Q99 150 102 291" />
                  <path d="M200 9 Q202 152 199 290" />
                  <path d="M9 100 Q150 98 291 101" />
                  <path d="M10 200 Q152 202 290 199" />
                </g>
              </svg>
              {shown.map((m, i) => (
                <button
                  key={i}
                  type="button"
                  role="gridcell"
                  className={`${s.cell} ${shownLast === i ? s.last : ""}`}
                  aria-label={`${Math.floor(i / 3) + 1}, ${(i % 3) + 1}: ${m ?? "—"}`}
                  onClick={() => tap(i)}
                  disabled={!!m || locked}
                >
                  {m === "X" && <XMark />}
                  {m === "O" && <Ring />}
                  {hint === i && !m && <span className={s.hint} aria-hidden="true" />}
                </button>
              ))}
              {shownLine && <WinLine line={shownLine} />}
            </div>
          </div>
          <SeatView seat={me} u={u} side="me" />
          <p className={s.turnLine} data-o={toMove === "O" || undefined}>
            {line}
          </p>
          {finding && (
            <div className={s.note} role="status">
              <b className={s.noteTitle}>
                {u.finding}
                <i className={s.dots} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </i>
              </b>
              <small>{u.findingSub}</small>
              <button type="button" className={s.noteBtn} onClick={cancelFind}>
                {o.cancel}
              </button>
            </div>
          )}
          {found && !finding && (
            <div className={s.note} role="status">
              <b className={s.noteTitle}>{u.found}</b>
              <small>
                {found.name} · Lv {found.lv}
              </small>
              <em className={s.noteGo}>{u.startingIn(Math.max(1, Math.ceil((found.until - Date.now()) / 1000)))}</em>
            </div>
          )}
        </div>
        <div className={s.tray}>
          <div className={s.sticks} aria-hidden="true">
            <span className={s.stick} data-up={toMove === "X" || undefined} />
            <span className={`${s.stick} ${s.stickO}`} data-up={toMove === "O" || undefined} />
          </div>
          <div className={s.trayActs}>{action}</div>
        </div>
      </div>
    </GameShell>
  );
}

/** Online seat colours: seat 0 chalks X in white, seat 1 O in yellow. */
const TTT_SEATS = ["#f4f1e6", "#f6d36b"];

/** A player chalked on the board: their mark (circled while it's their turn), avatar, name, flag, level and wins as tallies. */
function SeatView({ seat, u, side }: { seat: SeatV; u: (typeof tttUi)["en"]; side: "me" | "them" }) {
  const o = seat.mark === "O";
  return (
    <section className={s.seat} data-side={side} data-active={seat.active || undefined} aria-label={seat.name} aria-current={seat.active ? "true" : undefined}>
      <div className={s.seatMark}>
        {seat.active && <Circle o={o} />}
        {seat.face === null && !o ? null : seat.face === null ? <Ring dash /> : o ? <Ring /> : <XMark />}
        {seat.clock && <span className={s.clock}>{seat.clock}</span>}
      </div>
      <div className={s.seatWho}>
        <div className={s.seatName}>
          {seat.face && <span className={s.face}>{seat.face}</span>}
          <b>{seat.name}</b>
          {seat.flag && <img className={s.flag} src={`/flags/${seat.flag.toLowerCase()}.svg`} alt={seat.flag} width={20} height={14} loading="lazy" />}
        </div>
        <span className={s.seatSub} data-line={seat.line ? (o ? "o" : "x") : undefined}>
          {seat.line ?? seat.sub}
        </span>
      </div>
      <div className={s.seatWins}>
        <span>{u.wins}</span>
        <Tally n={seat.wins} />
      </div>
      {seat.bubble && (
        <p className={s.bubble} role="status">
          {seat.bubble}
        </p>
      )}
    </section>
  );
}

/** A face for a seat without an avatar of its own: a chalk-coloured disc with its first letter. */
function Letter({ name, mark }: { name: string; mark: Mark }) {
  return (
    <span className={s.letter} data-o={mark === "O" || undefined} aria-hidden="true">
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

/** Wins as chalk tally marks, a gate of five. */
function Tally({ n }: { n: number }) {
  const paths: string[] = [];
  for (let i = 0; i < n; i++) {
    if (i % 5 === 4) continue;
    paths.push(`M${6 + (i % 5) * 9 + Math.floor(i / 5) * 58} 4 L${4 + (i % 5) * 9 + Math.floor(i / 5) * 58} 30`);
  }
  for (let k = 0; k < Math.floor(n / 5); k++) paths.push(`M${k * 58} 26 L${k * 58 + 40} 8`);
  const w = 60 * Math.max(1, Math.ceil(n / 5));
  return (
    <svg className={`${s.tally} ${s.chalk}`} viewBox={`0 0 ${w} 34`} width={w * 0.8} height={27} aria-label={String(n)} role="img">
      <g stroke="#f4f1e6" strokeWidth="4" strokeLinecap="round" fill="none">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}

/** The chalk circle round the mark of whoever is to move. */
function Circle({ o }: { o: boolean }) {
  return (
    <svg className={`${s.circle} ${s.chalk}`} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 8 C 96 6 114 30 112 62 C 110 96 84 114 56 112 C 24 110 6 86 8 56 C 10 28 32 9 66 10" stroke={o ? "#f6d36b" : "#f4f1e6"} strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** The winning line, chalked through the three marks. */
function WinLine({ line }: { line: number[] }) {
  const a = line[0];
  const b = line[2];
  const ax = ((a % 3) + 0.5) * 100;
  const ay = (Math.floor(a / 3) + 0.5) * 100;
  const bx = ((b % 3) + 0.5) * 100;
  const by = (Math.floor(b / 3) + 0.5) * 100;
  const dx = (bx - ax) * 0.18;
  const dy = (by - ay) * 0.18;
  return (
    <svg className={`${s.winLine} ${s.chalk}`} viewBox="0 0 300 300" aria-hidden="true">
      <path pathLength={1} d={`M${ax - dx} ${ay - dy} L${bx + dx} ${by + dy}`} stroke="#f4f1e6" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

function TrayIcon({ d }: { d: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** A chalk X: two white strokes drawn one after the other. The grain is a fixed picture used as a mask (the CSS). */
function XMark() {
  return (
    <svg viewBox="0 0 100 100" className={`${s.mark} ${s.chalk}`} aria-hidden="true">
      <g stroke="#fbfaf4" strokeWidth="11" strokeLinecap="round" fill="none">
        <path className={s.stroke} pathLength={1} d="M22 20 Q50 47 79 81" />
        <path className={`${s.stroke} ${s.stroke2}`} pathLength={1} d="M78 21 Q49 52 21 80" />
      </g>
    </svg>
  );
}

/** A chalk O in yellow chalk, left a little open where the stroke began (dashed: a place still empty). */
function Ring({ dash }: { dash?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={`${s.mark} ${s.chalk}`} aria-hidden="true">
      <path
        className={dash ? undefined : `${s.stroke} ${s.ring}`}
        pathLength={dash ? undefined : 1}
        d="M80 44 A31 31 0 1 0 77 63"
        stroke="#f6d36b"
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={dash ? "10 12" : undefined}
        opacity={dash ? 0.7 : undefined}
        fill="none"
      />
    </svg>
  );
}
