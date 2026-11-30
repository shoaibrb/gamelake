"use client";

import { MenuClose, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { HopFace } from "../shared/HopFace";
import { NO_HELP } from "../shared/HopChip";
import { AudioMenu } from "../shared/AudioMenu";
import { finishVs, readTally, type AnyVsMode, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { RoomSlotsContext } from "../shared/roomSlots";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import {
  botMove,
  CELLS,
  danger,
  empty,
  full,
  lineThrough,
  N,
  other,
  STARS,
  stones,
  teach,
  type Grid,
  type Lesson,
  type Level,
  type Stone,
} from "./engine";
import { gomokuStrings } from "./strings";
import s from "./gomoku.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

const INK = "#1d1a16";
const VERMILION = "#c2352b";

function pick<T>(l: T[]) {
  return l[Math.floor(Math.random() * l.length)];
}

/** Where cell i sits on the board, in the 0…N viewBox of the lines (centre of the intersection). */
const xy = (i: number) => ({ x: (i % N) + 0.5, y: Math.floor(i / N) + 0.5 });

export function Gomoku({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const g = gomokuStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<AnyVsMode>("medium");
  /** Full screen (the frame puts gl-full on <html>): the game then fills the screen and holds its own buttons. */
  const [fullScreen, setFullScreen] = useState(false);
  const [fullH, setFullH] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  /** Hops' bubble over his button: only when tapped (a hint or what he last said), gone after a few seconds. */
  const [bubble, setBubble] = useState<string | null>(null);
  /** Online: the score, reactions, chat and table menu sit in the game's own bar (OnlineBar `plates`). */
  const [toolsEl, setToolsEl] = useState<HTMLElement | null>(null);
  const [chatEl, setChatEl] = useState<HTMLElement | null>(null);
  const slots = useMemo(() => ({ tools: toolsEl, chat: chatEl }), [toolsEl, chatEl]);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showBubble = (text: string) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), 6000);
  };
  /** Phones play upright, like Pool: a touch screen on its side gets a card asking to turn it back. */
  const [sideways, setSideways] = useState(false);
  const turnHeld = useTurnHeld();
  useEffect(() => {
    const mq = window.matchMedia(
      "(pointer: coarse) and (orientation: landscape) and (max-height: 560px)",
    );
    const on = () => setSideways(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  /** The start card ("menu") or the board ("play"). */
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [grid, setGrid] = useState<Grid>(empty);
  const [turn, setTurn] = useState<Stone>(1);
  /** Who plays Black this game: the human (1) or Hops / player 2 (2). Swaps every game. */
  const [blackIs, setBlackIs] = useState<1 | 2>(1);
  const [line, setLine] = useState<number[] | null>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const [pending, setPending] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(
    null,
  );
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
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const table = useTable({
    game: "gomoku",
    locale,
    onNoOpponent: () => {
      setPhase("play");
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

  // full screen: watch the frame's class and fill from our top edge to the bottom of the screen
  useEffect(() => {
    const html = document.documentElement;
    const measure = () => {
      const on = html.classList.contains("gl-full");
      setFullScreen((was) => {
        // entering full screen on a phone: hold it upright where the browser allows it (Android); iPhones get the card
        if (on && !was && window.matchMedia("(pointer: coarse)").matches)
          (
            screen.orientation as ScreenOrientation & {
              lock?: (o: string) => Promise<void>;
            }
          )
            ?.lock?.("portrait")
            .catch(() => {});
        return on;
      });
      // the stage the shell gives us is the whole screen in full screen (see .look in the CSS): take exactly its height
      const stageEl = rootRef.current?.closest(
        "[data-gl-stage]",
      ) as HTMLElement | null;
      const h = stageEl?.clientHeight ?? window.innerHeight;
      setFullH(on ? Math.max(320, Math.floor(h)) : null);
    };
    measure();
    const mo = new MutationObserver(() => requestAnimationFrame(measure));
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", measure);
    window.addEventListener("gl-relayout", measure);
    return () => {
      mo.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("gl-relayout", measure);
    };
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    setTally(readTally("gomoku-medium"));
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code || peekPlayLink()) {
      setPhase("play");
      setMode("online");
      setTally(readTally("gomoku-online"));
      if (code) void table.join(code.toUpperCase());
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

  /** Hops and the coach think off the main thread when they can (Hard searches a few hundred ms). */
  function ask(kind: "bot", b: Grid, who: Stone, level: Level): Promise<number>;
  function ask(
    kind: "teach",
    b: Grid,
    who: Stone,
    level: Level,
  ): Promise<Lesson | null>;
  function ask(
    kind: "bot" | "teach",
    b: Grid,
    who: Stone,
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
      w.postMessage({ id, kind, grid: b, who, level });
    });
  }

  const reset = useCallback(
    (m: AnyVsMode, black: 1 | 2) => {
      gen.current++;
      setMode(m);
      setGrid(empty());
      setBlackIs(black);
      setTurn(1);
      setLine(null);
      setOver(false);
      setBusy(false);
      setLast(null);
      setPending(null);
      setLesson(null);
      setEnd(null);
      setTally(readTally(`gomoku-${m}`));
      say(
        "idle",
        m === "2p" ? v.p1Turn : m === "online" ? o.pickTitle : pick(v.hop.idle),
      );
    },
    [say, v, o],
  );

  const toMenu = () => {
    if (mode === "online") table.leave();
    gen.current++;
    setEnd(null);
    setPhase("menu");
  };
  // Menu lays the start card over the game (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");
  const start = (m: AnyVsMode) => {
    unlock();
    if (mode === "online" && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    seenLast.current = null;
    reset(m, 1);
    setPhase("play");
  };

  /** Side 1 = you / player 1, side 2 = Hops / player 2: which side plays this stone colour. */
  const sideOf = (st: Stone): 1 | 2 =>
    st === 1 ? blackIs : blackIs === 1 ? 2 : 1;

  const pointOf = (i: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const p = xy(i);
    return {
      x: b.left - st.left + (p.x * b.width) / N,
      y: b.top - st.top + (p.y * b.height) / N,
    };
  };

  const splash = (i: number, st: Stone) => {
    const pt = pointOf(i);
    particles.current?.ripple(pt.x, pt.y, 26, st === 1 ? INK : VERMILION);
    sfx.pop(st === 1 ? 2 : 6);
    haptic(10);
  };

  const finish = (b: Grid, w: number[] | null) => {
    setOver(true);
    setBusy(false);
    const winner = w ? sideOf(b[w[0]]) : null;
    const result: "won" | "lost" | "draw" = !w
      ? "draw"
      : mode === "2p"
        ? "won"
        : winner === 1
          ? "won"
          : "lost";
    const r = finishVs("gomoku", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (w) {
      setLine(w);
      if (result === "won") {
        later(() => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
          particles.current?.fireworks();
        }, 420);
        if (mode !== "2p") say("lost", pick(v.hop.lost));
      } else {
        sfx.boom();
        haptic([60, 40, 120]);
        say("win", pick(v.hop.win));
      }
    } else say("think", v.drawBody);
    const title = !w
      ? v.draw
      : mode === "2p"
        ? winner === 1
          ? v.p1Wins
          : v.p2Wins
        : winner === 1
          ? v.youWin
          : v.hopWins;
    const moves = stones(b);
    later(
      () =>
        setEnd({
          result,
          title,
          body:
            result === "won"
              ? mode === "2p"
                ? undefined
                : v.winBody
              : result === "lost"
                ? v.loseBody
                : v.drawBody,
          cells: [
            { label: g.moves, value: String(moves) },
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          // the loser of a 2-player game, or you after losing to Hops, gets Black (the first move) next
          primary: {
            label: c.playAgain,
            onClick: () => reset(mode, blackIs === 1 ? 2 : 1),
          },
          secondary: { label: g.menu, onClick: toMenu },
        }),
      1600,
    );
  };

  /** Put a stone down and pass the turn (Black is always stone 1, so `turn` is the stone colour to move). */
  const place = (i: number, st: Stone, b: Grid) => {
    if (b[i]) return b;
    const nb = b.slice() as Grid;
    nb[i] = st;
    setGrid(nb);
    setLast(i);
    setPending(null);
    setLesson(null);
    splash(i, st);
    const w = lineThrough(nb, i);
    if (w || full(nb)) finish(nb, w);
    else setTurn(other(st));
    return nb;
  };

  // Hops' turn
  useEffect(() => {
    if (
      phase !== "play" ||
      mode === "2p" ||
      online ||
      over ||
      sideOf(turn) !== 2
    )
      return;
    setBusy(true);
    say("think", pick(v.hop.think));
    const t0 = Date.now();
    const at = gen.current;
    const b = grid;
    ask("bot", b, turn, mode as Level).then((m) => {
      if (gen.current !== at || m < 0) return;
      later(
        () => {
          const nb = place(m, turn, b);
          setBusy(false);
          // you have a four (or an open four coming): Hops gets nervous
          if (!lineThrough(nb, m)) {
            if (danger(nb, other(turn))) say("nervous", pick(v.hop.nervous));
            else say("idle", v.yourTurn);
          }
        },
        Math.max(0, 450 + Math.random() * 250 - (Date.now() - t0)),
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, over, blackIs, phase]);

  // ---- online: the table owns the board -------------------------------------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "gomoku",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("gomoku-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = view?.g as
    | {
        grid: Stone[];
        last: number | null;
        line: number[] | null;
        first: 0 | 1;
      }
    | undefined;
  const myStone: Stone = view && tv ? (view.you === tv.first ? 1 : 2) : 1;
  const shown: Grid = online
    ? tv?.grid?.length === CELLS
      ? (tv.grid as Grid)
      : empty()
    : grid;
  const shownLast = online ? (tv?.last ?? null) : last;
  const shownLine = online ? (tv?.line ?? null) : line;

  // a stone arrived from the table: splash where it landed
  const seenLast = useRef<number | null>(null);
  useEffect(() => {
    if (!online || tv?.last == null || tv.last === seenLast.current) return;
    seenLast.current = tv.last;
    splash(tv.last, tv.grid[tv.last] ?? 1);
    setPending(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv?.last, view?.round]);

  const canPlay = online
    ? round.myTurn
    : !over && !busy && (mode === "2p" || sideOf(turn) === 1);
  const toPlay: Stone = online ? myStone : turn;

  const commit = (i: number) => {
    if (online) {
      table.send({ t: "move", m: { i } });
      setPending(null);
      return;
    }
    const st = turn;
    place(i, st, grid);
    if (mode === "2p") say("idle", sideOf(st) === 1 ? v.p2Turn : v.p1Turn);
  };

  const tap = (i: number, touch: boolean) => {
    unlock();
    if (!canPlay || shown[i]) return;
    // on a touch screen the first tap only shows the stone (a 15×15 board has small points), the second places it
    if (touch && pending !== i) {
      setPending(i);
      sfx.pop(9);
      return;
    }
    commit(i);
  };

  // "Teach me" against Hops
  const canTeach = mode !== "2p" && !online;
  const askTeach = () => {
    unlock();
    if (!canTeach || !canPlay) return;
    const at = gen.current;
    ask("teach", grid, turn, "hard").then((l) => {
      if (!l || gen.current !== at) return;
      const text = g.teach[l.kind];
      setLesson({ ...l, text });
      setPending(null);
      setMood("think"); // the hint shows only in the bubble Hops was tapped for
      showBubble(text);
      sfx.flag();
    });
  };

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: v.twoPlayer },
    ...(onlineMode(table, embedded, "online", o.online) as {
      id: AnyVsMode;
      label: string;
    }[]),
  ];
  const canOnline = modes.some((m) => m.id === "online");

  // ---- the two plates: who plays which stone, whose turn it is ----------------------------------
  type Plate = {
    name: string;
    stone: Stone;
    active: boolean;
    wins: number | null;
  };
  const plates: [Plate, Plate] = (() => {
    if (online) {
      const me = view?.you ?? 0;
      const playing = view?.status === "playing";
      const mine: Plate = {
        name: g.you,
        stone: myStone,
        active: playing && view?.turn === me,
        wins: null,
      };
      const theirs: Plate = {
        name: round.nameOf(me === 0 ? 1 : 0) || o.online,
        stone: other(myStone),
        active: playing && view?.turn !== me,
        wins: null,
      };
      return [mine, theirs];
    }
    const live = !over;
    return [
      {
        name: mode === "2p" ? g.p1 : g.you,
        stone: blackIs === 1 ? 1 : 2,
        active: live && sideOf(turn) === 1,
        wins: mode === "2p" ? null : tally.w,
      },
      {
        name: mode === "2p" ? g.p2 : "Hops",
        stone: blackIs === 1 ? 2 : 1,
        active: live && sideOf(turn) === 2,
        wins: mode === "2p" ? null : tally.l,
      },
    ];
  })();
  const turnLabel =
    online || over
      ? ""
      : mode === "2p"
        ? sideOf(turn) === 1
          ? v.p1Turn
          : v.p2Turn
        : sideOf(turn) === 1
          ? v.yourTurn
          : v.hopTurn;
  const ghostAt = pending ?? (hover !== null && !shown[hover] ? hover : null);
  const winA = shownLine ? xy(shownLine[0]) : null;
  const winB = shownLine ? xy(shownLine[shownLine.length - 1]) : null;
  const moves = stones(shown);
  const levelName =
    mode === "easy"
      ? c.easy
      : mode === "medium"
        ? c.medium
        : mode === "hard"
          ? c.hard
          : mode === "2p"
            ? v.twoPlayer
            : o.online;

  /** Online plates: your stone and the other one, as on the old plates. */
  const plateStone = (seat: number) => {
    const st = seat === view?.you ? myStone : other(myStone);
    return <span className={`${s.chip} ${st === 1 ? s.ink : s.red}`} aria-hidden="true" />;
  };

  const plate = (p: Plate, k: number) => (
    <div className={`${s.plate} ${p.active ? s.plateOn : ""}`} data-side={k}>
      <span
        className={`${s.chip} ${p.stone === 1 ? s.ink : s.red}`}
        aria-hidden="true"
      />
      <span className={s.plateText}>
        <b>{p.name}</b>
        <small>
          {p.stone === 1 ? g.black : g.white}
          {p.wins !== null && (
            <>
              {" "}
              · {v.wins} {p.wins}
            </>
          )}
        </small>
      </span>
    </div>
  );

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="gomoku"
      modes={modes}
      mode={mode}
      onMode={(m) => start(m as AnyVsMode)}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
      mood={mood}
      quip={phase === "menu" ? g.tagline : quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={sumiEnd}
      help={g.help}
      lesson={canTeach ? (lesson?.text ?? null) : null}
      teach={null}
      overlay={
        online && phase === "play" && !end && view?.status !== "playing" ? (
          <div className={s.onlineWrap}>
            <OnlineOverlay
              table={table}
              locale={locale}
              game="gomoku"
              look={s.olLook}
            />
          </div>
        ) : undefined
      }
      below={
        online && phase === "play" ? (
          <OnlineBar table={table} locale={locale} colors={[INK, VERMILION]} plates />
        ) : undefined
      }
    >
      <div
        ref={rootRef}
        className={s.root}
        data-phase={phase}
        data-full={fullScreen || undefined}
        data-gl-whole={fullScreen || undefined}
        style={fullScreen && fullH ? { height: fullH } : undefined}
      >
        <div className={s.bar} data-gl-bar role="toolbar" aria-label={gameName(locale)}>
          <button
            type="button"
            className={s.barBtn}
            data-gl-menu-btn=""
            onClick={peek.open}
            aria-label={g.menu}
            title={g.menu}
          >
            <MenuIcon />
          </button>
          <span className={s.hopWrap}>
            <button
              type="button"
              className={s.hopBtn}
              data-teach={canTeach && phase === "play" ? "" : undefined}
              aria-label={canTeach && phase === "play" ? c.teachBtn : "Hops"}
              aria-expanded={!!bubble}
              onClick={() => {
                unlock();
                if (bubble) return setBubble(null);
                // against Hops: a hint for this move; otherwise (two players, online) whatever Hops last said
                if (online && phase === "play") showBubble(NO_HELP[locale]);
                else if (canTeach && phase === "play" && canPlay) askTeach();
                else if (quip) showBubble(quip);
              }}
            >
              <HopFace mood={mood} size={32} />
            </button>
            {bubble && (
              <p
                className={s.hopBubble}
                role="status"
                aria-live="polite"
                onClick={() => setBubble(null)}
              >
                {bubble}
              </p>
            )}
          </span>
          <span className={s.barTitle}>
            <b>{gameName(locale)}</b>
            {phase !== "menu" && <span>{levelName}</span>}
          </span>
          <span className={s.barGap} aria-hidden="true" />
          {online && phase === "play" && <span ref={setToolsEl} className={s.olTools} />}
          <AudioMenu locale={locale} className={s.barBtn} noMusic />
          {!online && (
            <button
              type="button"
              className={s.barBtn}
              onClick={() => reset(mode, blackIs === 1 ? 2 : 1)}
              aria-label={c.newGame}
              title={c.newGame}
            >
              <RestartIcon />
            </button>
          )}
          <DndEye locale={locale} className={s.barBtn} />
          <button
            type="button"
            className={s.barBtn}
            onClick={() => window.dispatchEvent(new Event(fullScreen ? "gl-want-exit" : "gl-want-full"))}
            aria-label={fullLabel(locale, fullScreen)}
            title={fullLabel(locale, fullScreen)}
          >
            {fullScreen ? <ExitIcon /> : <FullIcon />}
          </button>
        </div>
        {online && phase === "play" ? null : (
        <header className={s.hud}>
          {plate(plates[0], 0)}
          <div className={s.mid} aria-live="polite">
            <span className={s.moves}>
              {g.moves} <b>{moves}</b>
            </span>
          </div>
          {plate(plates[1], 1)}
        </header>
        )}

        <PlateStack
          on={table.phase === "live" && online && phase === "play"}
          pin
          room={false}
          board={`.${s.paper}`}
          className={s.olStack}
          top={<SeatPlates className={s.olPlates} table={table} locale={locale} colors={[INK, VERMILION]} who="them" piece={plateStone} />}
          bottom={<SeatPlates className={s.olPlates} table={table} locale={locale} colors={[INK, VERMILION]} who="me" piece={plateStone} />}
        >
        <div className={s.olRow}>
        <div className={s.area}>
          <div className={s.paper}>
            <div
              ref={boardRef}
              className={s.board}
              role="grid"
              aria-label={g.board}
              onPointerLeave={() => setHover(null)}
            >
              <svg
                className={s.lines}
                viewBox={`0 0 ${N} ${N}`}
                aria-hidden="true"
              >
                {Array.from({ length: N }, (_, k) => (
                  <g key={k}>
                    <line x1={0.5} y1={k + 0.5} x2={N - 0.5} y2={k + 0.5} />
                    <line x1={k + 0.5} y1={0.5} x2={k + 0.5} y2={N - 0.5} />
                  </g>
                ))}
                {STARS.map((i) => (
                  <circle
                    key={i}
                    className={s.star}
                    cx={xy(i).x}
                    cy={xy(i).y}
                    r={0.09}
                  />
                ))}
                {canTeach && lesson && (
                  <circle
                    className={s.teachRing}
                    cx={xy(lesson.cell).x}
                    cy={xy(lesson.cell).y}
                    r={0.46}
                  />
                )}
              </svg>
              {Array.from({ length: CELLS }, (_, i) => {
                const st = shown[i];
                const src = canTeach && lesson?.src.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    className={s.pt}
                    aria-label={`${String.fromCharCode(65 + (i % N))}${N - Math.floor(i / N)}${st ? `, ${st === 1 ? g.black : g.white}` : ""}`}
                    disabled={phase !== "play" || !canPlay || !!st}
                    onPointerEnter={(e) =>
                      e.pointerType === "mouse" && setHover(i)
                    }
                    onClick={(e) =>
                      tap(
                        i,
                        (e.nativeEvent as PointerEvent).pointerType ===
                          "touch" ||
                          (e.nativeEvent as PointerEvent).pointerType === "pen",
                      )
                    }
                  >
                    {st !== 0 && (
                      <span
                        className={`${s.stone} ${st === 1 ? s.ink : s.red} ${shownLast === i ? s.fresh : ""} ${shownLine?.includes(i) ? s.win : ""} ${src ? s.src : ""}`}
                      >
                        {shownLast === i && !shownLine && (
                          <span className={s.lastMark} />
                        )}
                      </span>
                    )}
                    {st === 0 &&
                      ghostAt === i &&
                      canPlay &&
                      phase === "play" && (
                        <span
                          className={`${s.stone} ${toPlay === 1 ? s.ink : s.red} ${s.ghost} ${pending === i ? s.pending : ""}`}
                        />
                      )}
                  </button>
                );
              })}
              {/* the seal line goes OVER the winning stones, in the other side's colour so it reads on them */}
              {winA && winB && (
                <svg
                  className={s.over}
                  viewBox={`0 0 ${N} ${N}`}
                  aria-hidden="true"
                >
                  <line
                    className={`${s.winLine} ${shownLine && shown[shownLine[0]] === 2 ? s.winInk : ""}`}
                    x1={winA.x}
                    y1={winA.y}
                    x2={winB.x}
                    y2={winB.y}
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
        {online && phase === "play" && <aside ref={setChatEl} className={s.olChat} />}
        </div>
        </PlateStack>
        <p className={s.hint} aria-live="polite">
          {pending !== null && canPlay
            ? g.tapAgain
            : online
              ? "\u00a0"
              : turnLabel || "\u00a0"}
        </p>

        {(phase === "menu" || peek.on) && (
          <StartCard
            locale={locale}
            onClose={peek.on ? peek.close : undefined}
            levels={modes.filter(
              (m) => m.id === "easy" || m.id === "medium" || m.id === "hard",
            )}
            pick={mode === "2p" || mode === "online" ? "medium" : mode}
            twoPlayer={v.twoPlayer}
            online={canOnline ? o.online : null}
            onStart={
              peek.on
                ? (m) => {
                    peek.close();
                    toMenu();
                    start(m);
                  }
                : start
            }
          />
        )}
      </div>
      {/* over the whole screen (a portal: the shell's fit box is transformed, which would trap a fixed layer) */}
      {sideways && !turnHeld &&
        createPortal(
          <div className={s.turnCard} role="dialog" aria-label={g.turnTitle}>
            <svg
              viewBox="0 0 64 64"
              width="72"
              height="72"
              aria-hidden="true"
              className={s.turnIcon}
            >
              <rect
                x="20"
                y="8"
                width="24"
                height="44"
                rx="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="32" cy="46" r="2" fill="currentColor" />
              <path
                d="M8 34a24 24 0 0 1 10-20 M8 34l-3-6 M8 34l6-2"
                fill="none"
                stroke="#c2352b"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <b>{g.turnTitle}</b>
            <span>{g.turnSub}</span>
            <TurnExit locale={locale} />
          </div>,
          document.body,
        )}
      {online && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
function ExitIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  );
}
/** The frame's own wording for full screen, in and out. */
function fullLabel(locale: Locale, on: boolean): string {
  const L: Record<Locale, [string, string]> = {
    en: ["Full screen", "Exit full screen"],
    es: ["Pantalla completa", "Salir de pantalla completa"],
    pt: ["Tela cheia", "Sair da tela cheia"],
    tr: ["Tam ekran", "Tam ekrandan çık"],
    fr: ["Plein écran", "Quitter le plein écran"],
    de: ["Vollbild", "Vollbild beenden"],
    it: ["Schermo intero", "Esci da schermo intero"],
    pl: ["Pełny ekran", "Zamknij pełny ekran"],
    nl: ["Volledig scherm", "Volledig scherm sluiten"],
    sv: ["Helskärm", "Avsluta helskärm"],
    ja: ["全画面", "全画面を終了"],
    ko: ["전체 화면", "전체 화면 끝내기"],
  };
  return L[locale][on ? 1 : 0];
}
function FullIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
function RestartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** The start card: washi sheet with the title, three rule lines, the opponent and Play. */
function StartCard({
  locale,
  levels,
  pick,
  twoPlayer,
  online,
  onStart,
  onClose,
}: {
  locale: Locale;
  /** Opened from Menu over a game in progress: a ✕ (and Escape) back to it, in the seal's place. */
  onClose?: () => void;
  levels: { id: AnyVsMode; label: string }[];
  pick: AnyVsMode;
  twoPlayer: string;
  online: string | null;
  onStart: (m: AnyVsMode) => void;
}) {
  const g = gomokuStrings[locale];
  const [sel, setSel] = useState<AnyVsMode>(pick);
  const notes: Record<string, string> = {
    easy: g.levelNote.easy,
    medium: g.levelNote.medium,
    hard: g.levelNote.hard,
    "2p": g.sameDevice,
    online: g.onlineNote,
  };
  const opts = [
    ...levels,
    { id: "2p" as AnyVsMode, label: twoPlayer },
    ...(online ? [{ id: "online" as AnyVsMode, label: online }] : []),
  ];
  return (
    <div className={s.cover} data-gl-menu="">
      <section className={s.card} aria-labelledby="gm-title">
        {onClose ? (
          <MenuClose locale={locale} onClose={onClose} className={s.cardClose} />
        ) : (
          <span className={s.seal} aria-hidden="true">
            五
          </span>
        )}
        <h2 id="gm-title" className={s.title}>
          {gameName(locale)}
        </h2>
        <p className={s.tag}>{g.tagline}</p>
        <ol className={s.rules}>
          {g.rules.map((r, k) => (
            <li key={k}>
              <span
                className={`${s.ruleStone} ${k === 1 ? s.red : s.ink}`}
                aria-hidden="true"
              />
              {r}
            </li>
          ))}
        </ol>
        <p className={s.label} id="gm-opp">
          {g.opponent}
        </p>
        <div className={s.opps} role="radiogroup" aria-labelledby="gm-opp">
          {opts.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={sel === m.id}
              className={`${s.opp} ${sel === m.id ? s.oppOn : ""}`}
              onClick={() => setSel(m.id)}
            >
              <b>{m.label}</b>
              <small>{notes[m.id]}</small>
              {(m.id === "easy" || m.id === "medium" || m.id === "hard") && (
                <span className={s.dots} aria-hidden="true">
                  {[0, 1, 2].map((k) => (
                    <i
                      key={k}
                      data-on={
                        k <= ["easy", "medium", "hard"].indexOf(m.id) ||
                        undefined
                      }
                    />
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
        <button type="button" className={s.go} onClick={() => onStart(sel)}>
          {g.play}
        </button>
      </section>
    </div>
  );
}

/** The game's name on its own card (五目並べ in Japanese, the page's name elsewhere). */
function gameName(locale: Locale): string {
  return (
    (
      { nl: "Vijf op een rij", sv: "Luffarschack", ja: "五目並べ" } as Partial<
        Record<Locale, string>
      >
    )[locale] ?? "Gomoku"
  );
}

/** The end card on a washi sheet with a vermilion seal: 勝 a win, 負 a loss, 和 a draw. */
function sumiEnd(parts: EndParts): ReactNode {
  const { end } = parts;
  const mark =
    end.result === "won" ? "勝" : end.result === "lost" ? "負" : "和";
  return (
    <div className={s.endCard} data-result={end.result}>
      <span className={s.endSeal} aria-hidden="true">
        {mark}
      </span>
      <h2 className={s.endTitle}>{end.title}</h2>
      {end.body && <p className={s.endBody}>{end.body}</p>}
      {end.cells.length > 0 && (
        <dl className={s.endCells}>
          {end.cells.slice(0, 3).map((x) => (
            <div key={x.label}>
              <dt>{x.label}</dt>
              <dd>{x.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className={s.endBadges}>{parts.badges}</div>
      {parts.rewards && <div className={s.endRewards}>{parts.rewards}</div>}
      {parts.goal && <p className={s.endGoal}>{parts.goal}</p>}
      <div className={s.endActions}>
        <button
          type="button"
          className={s.go}
          onClick={end.primary.onClick}
          autoFocus
        >
          {end.primary.label}
        </button>
        <div className={s.endRow}>
          {end.secondary && (
            <button
              type="button"
              className={s.ghostBtn}
              onClick={end.secondary.onClick}
            >
              {end.secondary.label}
            </button>
          )}
          <span className={s.share}>{parts.share}</span>
        </div>
      </div>
      <div className={s.endFoot}>{parts.foot}</div>
    </div>
  );
}
