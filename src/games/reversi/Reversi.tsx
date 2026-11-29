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
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import sh from "../shared/shell.module.css";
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
import { rvStrings } from "./strings";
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
type OnlineGame = { board: Board; n: number; last: number | null; flipped: number[]; passed: number | null };
const EMPTY: Board = new Array(64).fill(0);

const name = (i: number) =>
  `${String.fromCharCode(97 + (i % 8))}${8 - Math.floor(i / 8)}`;

export function Reversi({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const r = rvStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("easy");
  const [board, setBoard] = useState<Board>(start);
  const [turn, setTurn] = useState<Side>(1);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [last, setLast] = useState<number | null>(null);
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

  const finish = (b: Board) => {
    setOver(true);
    setBusy(false);
    const n = count(b);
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
            result === "draw"
              ? v.drawBody
              : mode === "2p"
                ? undefined
                : result === "won"
                  ? v.winBody
                  : v.loseBody,
          cells: [
            { label: mode === "2p" ? r.p1 : r.you, value: String(n[1]) },
            { label: mode === "2p" ? r.p2 : "Hops", value: String(n[2]) },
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
  /** Seat 0 plays black, seat 1 white. */
  const mySide: Side = view?.you === 1 ? 2 : 1;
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

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];
  const n = count(shown);
  /** Online, the counters say whose discs they are. */
  const sideLabel = (sd: Side) =>
    online && view
      ? sd === mySide
        ? r.you
        : round.nameOf(view.you === 0 ? 1 : 0)
      : sd === 1
        ? r.black
        : r.white;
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

  /** Online plates: seat 0 plays black (side 1), seat 1 white; each shows its disc and how many it has. */
  const plateDisc = (seat: number) => <DiscIcon side={seat === 0 ? 1 : 2} />;
  const plateCount = (seat: number) => <b>{n[seat === 0 ? 1 : 2]}</b>;

  return (
    <GameShell
      locale={locale}
      room={{ id: "reversi", title: gameName("reversi", locale), board: true }}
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
        online ? (
          <span className="sr-only" aria-live="polite">
            {shownOver ? "" : turnName}
          </span>
        ) : (
        <>
          <span className="sr-only" aria-live="polite">
            {shownOver ? "" : turnName}
          </span>
          <Stat label={sideLabel(1)}>
            <span
              className={`${s.chip} ${!shownOver && shownTurn === 1 ? s.chipOn : ""}`}
            >
              <DiscIcon side={1} />
              <b>{n[1]}</b>
            </span>
          </Stat>
          <Stat label={sideLabel(2)}>
            <span
              className={`${s.chip} ${!shownOver && shownTurn === 2 ? s.chipOn : ""}`}
            >
              <DiscIcon side={2} />
              <b>{n[2]}</b>
            </span>
          </Stat>
          <span className={s.tally}>
            <Stat label={`${v.wins} / ${v.losses} / ${v.draws}`}>
              <span className={sh.score3}>
                <b>{tally.w}</b>–<b>{tally.l}</b>–<b>{tally.d}</b>
              </span>
            </Stat>
          </span>
        </>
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
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={[BLACK, WHITE]} plates />
        ) : (
        <div className={sh.controls}>
                    <button data-newgame type="button" className={sh.btn} onClick={() => reset(mode)}>
            {c.newGame}
          </button>
        </div>
        )
      }
    >
      <DiscDefs />
      <PlateStack on={online && table.phase === "live"} top={<SeatPlates className={s.plates} table={table} locale={locale} colors={[BLACK, WHITE]} who="them" piece={plateDisc} stat={plateCount} />} bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={[BLACK, WHITE]} who="me" piece={plateDisc} stat={plateCount} />}>
      <div className={`${s.wrap} ${online && table.phase === "live" ? s.withPlates : ""}`}>
        <div
          ref={boardRef}
          className={s.board}
          role="grid"
          aria-label={gameName("reversi", locale)}
        >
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
                {d !== 0 && (
                  <Disc
                    key={
                      k >= 0
                        ? `f${shownWave.n}`
                        : shownLast === i
                          ? `p${shownWave.n}`
                          : "s"
                    }
                    side={d}
                    flip={k >= 0}
                    placed={shownLast === i}
                    delay={FLIP0 + k * STEP}
                  />
                )}
                {legal && (
                  <span
                    className={`${s.dot} ${shownTurn === 1 ? s.dotBlack : s.dotWhite}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      </PlateStack>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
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

function DiscIcon({ side }: { side: Side }) {
  return (
    <svg className={s.icon} viewBox="0 0 100 100" aria-hidden="true">
      <use href={side === 1 ? "#rv-black" : "#rv-white"} />
    </svg>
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
