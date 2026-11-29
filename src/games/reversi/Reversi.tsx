"use client";

import { gameName } from "@/lib/gameNames";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  botMove,
  count,
  isCorner,
  legalMoves,
  other,
  play,
  start,
  teach,
  type Board,
  type Lesson,
  type Level,
  type Side,
} from "./engine";
import { reversiUi, rvStrings } from "./strings";
import { DiscArt } from "./Disc";
import { ReversiStart } from "./ReversiStart";
import s from "./reversi.module.css";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** When the first disc starts turning, and the gap between discs in the wave. */
const FLIP0 = 140;
const STEP = 75;
/** Disc colours for sparkles and the online bar: black moves first, white second. */
const BLACK = "#3A4652";
const WHITE = "#F4F6F7";

/** What the table server sends for a Reversi game (see tables/src/plugins/reversi.ts). */
type OnlineGame = { board: Board; n: number; last: number | null; flipped: number[]; passed: number | null; moves?: string[]; resigned?: number | null };
/** One position to go back to with Undo. */
type Snap = { board: Board; turn: Side; last: number | null; log: string[] };
/** A pass in the move list. */
const PASS = "--";
const EMPTY: Board = new Array(64).fill(0);

const name = (i: number) =>
  `${String.fromCharCode(97 + (i % 8))}${8 - Math.floor(i / 8)}`;

export function Reversi({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const r = rvStrings[locale];
  const o = onlineStrings[locale];
  const ui = reversiUi[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [board, setBoard] = useState<Board>(start);
  const [turn, setTurn] = useState<Side>(1);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  /** The moves so far as squares ("d3"), PASS for a pass: the move list. */
  const [log, setLog] = useState<string[]>([]);
  /** Positions to go back to: before each of your moves (vs Hops), before every move (2 players). */
  const [stack, setStack] = useState<Snap[]>([]);
  const [resignArmed, setResignArmed] = useState(false);
  /** The side that just had to pass (the card above the buttons), until the next disc goes down. */
  const [passBy, setPassBy] = useState<Side | null>(null);
  const [wave, setWave] = useState<{ n: number; order: number[] }>({
    n: 0,
    order: [],
  });
  const [lesson, setLesson] = useState<{
    move: number;
    avoid: number | null;
    text: string;
  } | null>(null);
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
  /** Bumped on every new game so stale timers and bot replies are ignored. */
  const gen = useRef(0);
  const moveNo = useRef(0);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const table = useTable({
    game: "reversi",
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

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("reversi-easy"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("reversi-online"));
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

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const later = (fn: () => void, ms: number) => {
    const g = gen.current;
    setTimeout(() => {
      if (gen.current === g) fn();
    }, ms);
  };

  /** Run the bot or the coach off the main thread when we can. */
  function ask(kind: "bot", b: Board, who: Side, level: Level): Promise<number>;
  function ask(
    kind: "teach",
    b: Board,
    who: Side,
    level: Level,
  ): Promise<Lesson | null>;
  function ask(
    kind: "bot" | "teach",
    b: Board,
    who: Side,
    level: Level,
  ): Promise<number | Lesson | null> {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w)
      return new Promise((res) =>
        setTimeout(
          () => res(kind === "bot" ? botMove(b, who, level) : teach(b, who)),
          30,
        ),
      );
    return new Promise((res) => {
      const onMsg = (
        e: MessageEvent<{ id: number; result: number | Lesson | null }>,
      ) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.result);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, kind, board: b, who, level });
    });
  }

  const reset = useCallback(
    (m: AnyVsMode) => {
      gen.current++;
      moveNo.current = 0;
      setMode(m);
      setBoard(start());
      setTurn(1);
      setBusy(false);
      setOver(false);
      setLast(null);
      setLog([]);
      setStack([]);
      setResignArmed(false);
      setPassBy(null);
      setWave({ n: 0, order: [] });
      setLesson(null);
      setEnd(null);
      setTally(readTally(`reversi-${m}`));
      say("idle", m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle));
    },
    [say, v, o],
  );

  const pointOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    return {
      x: b.left - st.left + (((i % 8) + 0.5) * b.width) / 8,
      y: b.top - st.top + ((Math.floor(i / 8) + 0.5) * b.height) / 8,
    };
  };

  /** The game is over: by the count, or because `resigned` gave up (the other side wins). */
  const finish = (b: Board, resigned: Side | null = null) => {
    setOver(true);
    setBusy(false);
    setResignArmed(false);
    setPassBy(null);
    const counted = count(b);
    // a resignation decides it whatever the count: the winner gets the board's discs in the end card all the same
    const n = resigned === null ? counted : resigned === 1 ? { 1: 0, 2: 1 } : { 1: 1, 2: 0 };
    const result: "won" | "lost" | "draw" =
      n[1] === n[2]
        ? "draw"
        : n[1] > n[2]
          ? "won"
          : mode === "2p"
            ? "won"
            : "lost";
    const res = finishVs("reversi", mode, result, profile);
    setProfile(res.profile);
    setTally(res.tally);
    const humanWon = mode === "2p" ? n[1] !== n[2] : n[1] > n[2];
    if (humanWon) {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      if (mode !== "2p") say("lost", pick(v.hop.lost));
      else say("happy", n[1] > n[2] ? v.p1Wins : v.p2Wins);
    } else if (result === "lost") {
      sfx.boom();
      haptic([60, 40, 120]);
      say("win", pick(v.hop.win));
    } else say("think", v.drawBody);
    const title =
      n[1] === n[2]
        ? v.draw
        : mode === "2p"
          ? n[1] > n[2]
            ? v.p1Wins
            : v.p2Wins
          : n[1] > n[2]
            ? v.youWin
            : v.hopWins;
    later(
      () =>
        setEnd({
          result: result === "draw" ? "draw" : result,
          title,
          body:
            resigned !== null
              ? mode === "2p"
                ? `${ui.resigned(resigned === 1 ? r.p1 : r.p2)}.`
                : `${ui.youResigned}. ${v.loseBody}`
              : result === "draw"
                ? v.drawBody
                : mode === "2p"
                  ? undefined
                  : result === "won"
                    ? v.winBody
                    : v.loseBody,
          cells: [
            { label: mode === "2p" ? r.p1 : r.you, value: String(counted[1]) },
            { label: mode === "2p" ? r.p2 : "Hops", value: String(counted[2]) },
            { label: v.wins, value: String(res.tally.w) },
          ],
          xp: res.xp,
          hats: res.hats,
          leveled: res.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
        }),
      1500,
    );
  };

  /** Place a disc, run the flip wave, then hand the turn over. */
  const place = (i: number, who: Side, b: Board) => {
    const { board: nb, flipped } = play(b, i, who);
    moveNo.current++;
    setBoard(nb);
    setLast(i);
    setLog((l) => [...l, name(i)]);
    setPassBy(null);
    setWave({ n: moveNo.current, order: flipped });
    setLesson(null);
    setBusy(true);
    const color = who === 1 ? BLACK : WHITE;
    const pt = pointOf(i);
    sfx.pop(who === 1 ? 2 : 6);
    haptic(12);
    particles.current?.ripple(pt.x, pt.y, 34, color);
    if (isCorner(i)) particles.current?.splash(pt.x, pt.y, 1.2);
    flipped.forEach((j, k) =>
      later(
        () => {
          if (k < 10) sfx.pop((who === 1 ? 4 : 8) + k);
          const q = pointOf(j);
          particles.current?.ripple(q.x, q.y, 22, color);
        },
        FLIP0 + k * STEP + 180,
      ),
    );
    if (who === 1 && flipped.length >= 6)
      later(() => particles.current?.burst(pt.x, pt.y), FLIP0 + 120);
    later(() => advance(nb, who), FLIP0 + flipped.length * STEP + 420);
    return flipped;
  };

  const hopTurn = (b: Board) => {
    setBusy(true);
    say("think", pick(v.hop.think));
    const t0 = Date.now();
    const g = gen.current;
    ask("bot", b, 2, mode as Level).then((m) => {
      if (gen.current !== g || m < 0) return;
      later(
        () => {
          place(m, 2, b);
          if (isCorner(m)) say("happy", pick(r.quips.cornerMine));
          else say("idle", v.yourTurn);
        },
        Math.max(0, 520 + Math.random() * 260 - (Date.now() - t0)),
      );
    });
  };

  const advance = (b: Board, who: Side) => {
    const next = other(who);
    if (legalMoves(b, next).length) {
      setTurn(next);
      if (mode === "2p") {
        setBusy(false);
        say("idle", next === 1 ? v.p1Turn : v.p2Turn);
      } else if (next === 2) hopTurn(b);
      else setBusy(false);
      return;
    }
    if (legalMoves(b, who).length) {
      // `next` has no move: it passes and `who` goes again
      sfx.unflag();
      setTurn(who);
      setLog((l) => [...l, PASS]);
      setPassBy(next);
      if (mode === "2p") {
        say(
          "think",
          `${r.playerPass(next)} ${who === 1 ? v.p1Turn : v.p2Turn}`,
        );
        setBusy(false);
      } else if (next === 1) {
        say("happy", r.youPass);
        later(() => hopTurn(b), 1500);
      } else {
        say("nervous", r.hopPass);
        setBusy(false);
      }
      return;
    }
    if (b.some((x) => !x)) say("think", r.noMoves);
    finish(b);
  };

  // ---- online: the table server owns the board --------------------------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "reversi",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("reversi-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const g = view?.g as OnlineGame | undefined;
  const shown: Board = online ? (g?.board?.length === 64 ? g.board : EMPTY) : board;
  const shownTurn: Side = online ? (view?.turn === 1 ? 2 : 1) : turn;
  const shownOver = online ? view?.status !== "playing" : over;
  const shownLast = online ? (g?.last ?? null) : last;
  // moves are numbered per round on the server; the round keeps the animation keys apart
  const shownWave = online ? { n: (view?.round ?? 0) * 1000 + (g?.n ?? 0), order: g?.flipped ?? [] } : wave;

  // a move arrived from the server: sound and ripples, and say so when someone has to pass
  const seenMove = useRef<string | null>(null);
  useEffect(() => {
    if (!online || !g || !view || g.last === null) return;
    const key = `${view.round}:${g.n}`;
    if (key === seenMove.current) return;
    seenMove.current = key;
    const i = g.last;
    const who = g.board[i] as Side;
    const color = who === 1 ? BLACK : WHITE;
    const pt = pointOf(i);
    sfx.pop(who === 1 ? 2 : 6);
    haptic(12);
    particles.current?.ripple(pt.x, pt.y, 34, color);
    if (isCorner(i)) particles.current?.splash(pt.x, pt.y, 1.2);
    g.flipped.forEach((j, k) =>
      later(() => {
        if (k < 10) sfx.pop((who === 1 ? 4 : 8) + k);
        const q = pointOf(j);
        particles.current?.ripple(q.x, q.y, 22, color);
      }, FLIP0 + k * STEP + 180),
    );
    if (g.passed !== null && view.status === "playing") {
      const foe = round.nameOf(view.you === 0 ? 1 : 0);
      later(() => {
        sfx.unflag();
        if (g.passed === view.you) say("think", r.onlineYouPass(foe));
        else say("happy", r.onlineTheyPass(foe));
      }, FLIP0 + g.flipped.length * STEP + 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, g?.n, view?.round]);

  const canPlay = online ? round.myTurn : !over && !busy && (mode === "2p" || turn === 1);
  const moves = useMemo(
    () => (canPlay ? new Set(legalMoves(shown, shownTurn)) : new Set<number>()),
    [canPlay, shown, shownTurn],
  );

  const tap = (i: number) => {
    unlock();
    if (online) {
      if (canPlay && moves.has(i)) table.send({ t: "move", m: { i } });
      return;
    }
    if (!canPlay || !moves.has(i)) return;
    setStack((st) => [...st, { board, turn, last, log }].slice(-80));
    setResignArmed(false);
    const flipped = place(i, turn, board);
    if (mode === "2p") return;
    if (isCorner(i)) say("nervous", pick(r.quips.cornerYours));
    else if (flipped.length >= 5) say("nervous", pick(r.quips.bigFlip));
  };

  const foe = mode === "2p" ? r.foe2p : "Hops";
  const lessonText = (l: Lesson) => {
    const t = r.teach;
    switch (l.kind) {
      case "corner":
        return t.corner;
      case "blockCorner":
        return t.blockCorner(foe);
      case "avoidX":
        return t.avoidX(foe);
      case "fewChoices":
        return t.fewChoices(foe, l.replies);
      case "foePass":
        return t.foePass(foe);
      case "edge":
        return t.edge(foe);
      case "endgame":
        return t.endgame(l.margin);
      default:
        return t.quiet(foe);
    }
  };

  const useTeach = () => {
    unlock();
    if (!canPlay) return;
    const g = gen.current;
    const at = moveNo.current;
    ask("teach", board, turn, "hard").then((l) => {
      if (!l || gen.current !== g || moveNo.current !== at) return;
      const text = lessonText(l);
      setLesson({
        move: l.move,
        avoid: l.kind === "avoidX" ? l.avoid : null,
        text,
      });
      say("think", text);
      sfx.flag();
    });
  };

  const undo = () => {
    if (!stack.length || over || busy || mode === "hard") return;
    const prev = stack[stack.length - 1];
    gen.current++;
    setStack(stack.slice(0, -1));
    setBoard(prev.board);
    setTurn(prev.turn);
    setLast(prev.last);
    setLog(prev.log);
    setPassBy(null);
    setWave({ n: ++moveNo.current, order: [] });
    setLesson(null);
    setResignArmed(false);
    sfx.unflag();
    say("idle", mode === "2p" ? (prev.turn === 1 ? v.p1Turn : v.p2Turn) : v.yourTurn);
  };

  const resign = () => {
    unlock();
    if (online) {
      if (view?.status !== "playing" || !g) return;
    } else if (over || busy || log.length < 1) return;
    if (!resignArmed) {
      setResignArmed(true);
      later(() => setResignArmed(false), 3000);
      return;
    }
    setResignArmed(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    gen.current++;
    finish(board, mode === "2p" ? turn : 1);
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const n = count(shown);
  const foeName = online && view ? round.nameOf(view.you === 0 ? 1 : 0) : "Hops";
  const turnName = online
    ? view?.status === "playing"
      ? view.turn === view.you
        ? v.yourTurn
        : o.theirTurn(round.nameOf(view.turn))
      : ""
    : mode === "2p"
      ? turn === 1
        ? v.p1Turn
        : v.p2Turn
      : turn === 1
        ? v.yourTurn
        : v.hopTurn;
  const moveList = online ? (g?.moves ?? []) : log;
  /** The newest real move (a pass is never highlighted). */
  let nowAt = moveList.length - 1;
  while (nowAt >= 0 && moveList[nowAt] === PASS) nowAt--;
  const rows: { n: number; a: string; b?: string; at: number }[] = [];
  for (let k = 0; k < moveList.length; k += 2) rows.push({ n: k / 2 + 1, a: moveList[k], b: moveList[k + 1], at: k });
  const mv = (m: string) => (m === PASS ? ui.pass : m);
  const moveNumber = Math.floor(moveList.length / 2) + 1;
  const places = shownOver ? 0 : legalMoves(shown, shownTurn).length;
  const filled = n[1] + n[2];
  const ended = online ? view?.status === "over" : over;

  // the move list follows the newest move (down the column; along the line on phones)
  const movesBox = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = movesBox.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
      el.scrollLeft = el.scrollWidth;
    }
  }, [moveList.length]);

  /** Who just had to pass, in words: the card (computers) and the line (phones). */
  const passNote: { title: string; sub: string; short: string } | null = (() => {
    if (online) {
      if (!g || !view || view.status !== "playing" || g.passed === null) return null;
      return g.passed === view.you
        ? { title: ui.youPassTitle, sub: ui.goesAgain(foeName), short: ui.youPassShort }
        : { title: ui.passTitle(foeName), sub: ui.again, short: ui.passShort(foeName) };
    }
    if (over || passBy === null) return null;
    if (mode === "2p") {
      const who = passBy === 1 ? r.p1 : r.p2;
      return { title: ui.passTitle(who), sub: ui.again, short: ui.passShort(who) };
    }
    return passBy === 2
      ? { title: ui.passTitle("Hops"), sub: ui.again, short: ui.passShort("Hops") }
      : { title: ui.youPassTitle, sub: ui.goesAgain("Hops"), short: ui.youPassShort };
  })();

  const countOf = (side: Side) => (
    <span className={s.count} role="img" aria-label={ui.discs(n[side])}>
      <DiscArt black={side === 1} />
      <b>{n[side]}</b>
    </span>
  );
  /** A player's strip on the board's edge (vs Hops and on one device; online the table's plates). */
  const strip = (who: "them" | "me") => {
    const side: Side = who === "me" ? 1 : 2;
    const active = !over && !end && turn === side;
    const label = mode === "2p" ? (side === 1 ? r.black : r.white) : who === "me" ? ui.you : "Hops";
    const level = mode === "easy" ? c.easy : mode === "medium" ? c.medium : c.hard;
    const sub = active ? (who === "them" && mode !== "2p" ? ui.thinking : v.yourTurn) : mode !== "2p" && who === "them" ? level : "";
    return (
      <div className={`${s.player} ${active ? s.playerOn : ""}`} data-who={who}>
        <span className={s.avatar} aria-hidden="true">
          <DiscArt black={side === 1} />
        </span>
        <span className={s.pName}>
          <span className={s.pLine}>
            <b>{label}</b>
          </span>
          {sub && <small className={active ? s.pTurn : s.pSub}>{sub}</small>}
        </span>
        {countOf(side)}
      </div>
    );
  };
  /** Online: seat 0 plays black, seat 1 white. */
  const seatSide = (seat: number): Side => (seat === 0 ? 1 : 2);
  const plates =
    online && view
      ? (who: "them" | "me") => (
          <SeatPlates
            className={s.strip}
            table={table}
            locale={locale}
            colors={[BLACK, WHITE]}
            who={who}
            piece={() => null}
            stat={(seat) => countOf(seatSide(seat))}
          />
        )
      : null;

  const ctl = (label: string, icon: string, onClick: () => void, opts: { disabled?: boolean; on?: boolean; main?: boolean; mid?: boolean } = {}) => (
    <button
      type="button"
      className={`${s.ctl} ${opts.on ? s.ctlOn : ""} ${opts.main ? s.ctlMain : ""} ${opts.mid ? s.ctlMid : ""}`}
      onClick={onClick}
      disabled={opts.disabled}
    >
      <Ico d={icon} />
      <span>{label}</span>
    </button>
  );
  const resignCtl = (mid: boolean) =>
    ctl(resignArmed ? ui.sure : ui.resign, "M5 21V4h11l-2 4 2 4H5", resign, {
      disabled: online ? !(view?.status === "playing" && g) : over || busy || log.length < 1,
      on: resignArmed,
      mid,
    });
  /** The buttons at the foot of the column (phones: the row under the board): no dock under the game. */
  const ctls = online ? (
    view?.status === "playing" && g ? <div className={s.ctls}>{resignCtl(true)}</div> : null
  ) : (
    <div className={s.ctls}>
      {ctl(v.undo, "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3", undo, { disabled: !stack.length || over || busy || mode === "hard" })}
      {resignCtl(false)}
      {ctl(c.newGame, "M3 12a9 9 0 1 0 3-6.7M3 4v5h5", () => reset(mode), { main: over })}
    </div>
  );
  const passIcon = <Ico d="M5 12h14M13 6l6 6-6 6" color="#ffb44a" size={20} />;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "reversi",
        title: gameName("reversi", locale),
        board: true,
        flat: true,
        startScreen: (api) => <ReversiStart api={api} locale={locale} title={gameName("reversi", locale)} />,
      }}
      scene="chess"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        seenMove.current = null;
        reset(m as AnyVsMode);
      }}
      stats={
        online || mode === "2p" ? null : (
          <span className={s.tally} aria-label={`${v.wins} ${tally.w}, ${v.losses} ${tally.l}, ${v.draws} ${tally.d}`}>
            <small>{v.wins}</small>
            <b>{tally.w}</b>
            <small>· {v.losses}</small>
            <b>{tally.l}</b>
            <small>· {v.draws}</small>
            <b>{tally.d}</b>
          </span>
        )
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={r.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !canPlay } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="reversi" /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={[BLACK, WHITE]} plates /> : null}
    >
      <DiscDefs />
      <span className="sr-only" aria-live="polite">
        {shownOver ? "" : turnName}
      </span>
      <div className={s.layout}>
        <div className={s.game}>
          <div className={s.col}>
            {plates ? plates("them") : strip("them")}
            <div className={s.boardWrap}>
              <div ref={boardRef} className={s.board} role="grid" aria-label={gameName("reversi", locale)}>
                {shown.map((d, i) => {
                  const legal = moves.has(i);
                  const k = shownWave.order.indexOf(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      role="gridcell"
                      aria-label={`${name(i)}${d ? ` ${d === 1 ? r.black : r.white}` : ""}`}
                      aria-disabled={!legal}
                      className={`${s.tile} ${legal ? s.legal : ""} ${shownLast === i ? s.last : ""} ${!online && lesson?.move === i ? s.teachGo : ""} ${!online && lesson?.avoid === i ? s.teachAvoid : ""}`}
                      onClick={() => tap(i)}
                    >
                      {i % 8 === 0 && (
                        <span className={s.rank} aria-hidden="true">
                          {8 - Math.floor(i / 8)}
                        </span>
                      )}
                      {i >= 56 && (
                        <span className={s.file} aria-hidden="true">
                          {String.fromCharCode(97 + (i % 8))}
                        </span>
                      )}
                      {d !== 0 && (
                        <Disc
                          key={k >= 0 ? `f${shownWave.n}` : shownLast === i ? `p${shownWave.n}` : "s"}
                          side={d}
                          flip={k >= 0}
                          placed={shownLast === i}
                          delay={FLIP0 + k * STEP}
                        />
                      )}
                      {legal && <span className={`${s.dot} ${shownTurn === 1 ? s.dotBlack : s.dotWhite}`} />}
                    </button>
                  );
                })}
              </div>
            </div>
            {plates ? plates("me") : strip("me")}
          </div>
          <aside className={s.side} aria-label={ui.moves}>
            <div className={s.sideHead}>
              <small className={s.headFull}>{ui.moveLine(moveNumber, places)}</small>
              <small className={s.headShort}>{ui.moveNo(moveNumber)}</small>
              <b>{ended ? (end?.title ?? "") : turnName || "—"}</b>
            </div>
            <div className={s.score}>
              <div className={s.scoreLine}>
                <span>
                  {r.black} {n[1]}
                </span>
                <span>{ui.left(64 - filled)}</span>
                <span>
                  {r.white} {n[2]}
                </span>
              </div>
              <div className={s.scoreBar} aria-hidden="true">
                <i style={{ width: `${filled ? (100 * n[1]) / filled : 50}%` }} />
                <b />
              </div>
            </div>
            <div ref={movesBox} className={s.moves}>
              {rows.map((row) => (
                <span key={row.n} className={s.mv}>
                  <i>{row.n}.</i>
                  <span className={`${s.mvBtn} ${row.at === nowAt ? s.mvNow : ""}`}>{mv(row.a)}</span>
                  {row.b !== undefined && <span className={`${s.mvBtn} ${row.at + 1 === nowAt ? s.mvNow : ""}`}>{mv(row.b)}</span>}
                </span>
              ))}
            </div>
            {passNote && (
              <div className={s.passCard} role="status">
                {passIcon}
                <span>
                  <b>{passNote.title}</b>
                  <small>{passNote.sub}</small>
                </span>
              </div>
            )}
            {passNote && (
              <div className={s.passLine} role="status">
                {passIcon}
                <b>{passNote.short}</b>
                <small>· {passNote.sub}</small>
              </div>
            )}
            {ctls}
          </aside>
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

function Ico({ d, color = "currentColor", size = 18 }: { d: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Disc({
  side,
  flip,
  placed,
  delay,
}: {
  side: Side;
  flip: boolean;
  placed: boolean;
  delay: number;
}) {
  return (
    <span
      className={`${s.disc} ${side === 2 ? s.isWhite : ""} ${flip ? (side === 2 ? s.toWhite : s.toBlack) : ""} ${placed ? s.placed : ""}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      <span className={`${s.face} ${s.front}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <use href="#rv-black" />
        </svg>
      </span>
      <span className={`${s.face} ${s.back}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <use href="#rv-white" />
        </svg>
      </span>
    </span>
  );
}

/** The two faces: glossy black and white discs with a rounded edge and a highlight (as on the cover). */
function DiscDefs() {
  const face = (id: string, edge: string, rim: string, hi: number) => (
    <symbol id={id} viewBox="0 0 100 100">
      <circle cx="50" cy="53" r="45" fill={edge} />
      <circle cx="50" cy="49" r="45" fill={`url(#${id}G)`} />
      <circle cx="50" cy="49" r="44" fill="none" stroke={rim} strokeWidth="2" opacity=".6" />
      <path d="M22 36 A32 30 0 0 1 46 19" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity={hi} />
    </symbol>
  );
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="rv-blackG" cx="36%" cy="30%" r="80%">
          <stop offset="0" stopColor="#56626E" />
          <stop offset="0.55" stopColor="#222B33" />
          <stop offset="1" stopColor="#0E1418" />
        </radialGradient>
        <radialGradient id="rv-whiteG" cx="36%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F1F3F5" />
          <stop offset="1" stopColor="#D2D8DD" />
        </radialGradient>
        {face("rv-black", "#05080A", "#6B7783", 0.35)}
        {face("rv-white", "#A9B2B9", "#FFFFFF", 0.9)}
      </defs>
    </svg>
  );
}
