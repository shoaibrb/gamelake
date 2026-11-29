"use client";

import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { useTableSize } from "../cards/useTableSize";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  N,
  aim,
  allSunk,
  boatAt,
  cellsOf,
  fire,
  isSunk,
  randomFleet,
  teach,
  type Boat,
  type Board,
  type Lesson,
  type Level,
} from "./engine";
import { bsStrings } from "./strings";
import { BoatArt } from "./BoatArt";
import s from "./battleship.module.css";

type Phase = "place" | "you" | "hop" | "over";
const SAVE = "gl-bs-save";

type Save = { level: Level; phase: Phase; mine: Board; theirs: Board };

/** What the table server sends this seat (tables/src/plugins/battleship.ts). Never the other fleet. */
type OnlineG = {
  phase: "place" | "fire";
  placed: [boolean, boolean];
  mine: Board | null;
  theirs: { shots: number[]; hits: number[]; sunk: Boat[]; afloat: number };
  last: { by: 0 | 1; cell: number; result: "miss" | "hit" | "sunk" } | null;
};
const EMPTY: Board = { boats: [], shots: [] };

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

/** One sea grid. `reveal` shows every boat; otherwise only sunk boats show. */
function Grid({
  board,
  reveal,
  onFire,
  size,
  label,
  disabled,
  last,
  glow,
  hits,
  lesson,
}: {
  board: Board;
  reveal: boolean;
  onFire?: (cell: number) => void;
  size: number;
  label: string;
  disabled?: boolean;
  last?: number | null;
  glow?: boolean;
  /** Cells known to be hits, when `board` only holds the boats you've sunk (the other sea online). */
  hits?: number[];
  /** "Teach me": the square to fire at glows, the hits that explain it get a ring, `spots` a dashed outline. */
  lesson?: Lesson | null;
}) {
  const cell = size / N;
  const shots = new Set(board.shots);
  const hitSet = hits ? new Set(hits) : null;
  const teachCls = (x: number) =>
    !lesson
      ? ""
      : x === lesson.cell
        ? s.teachGo
        : lesson.src.includes(x)
          ? s.teachSrc
          : lesson.spots.includes(x)
            ? s.teachSpot
            : "";
  return (
    <div
      className={`${s.grid} ${onFire && !disabled ? s.live : ""} ${glow ? s.glow : ""}`}
      style={
        { width: size, height: size, "--cell": `${cell}px` } as CSSProperties
      }
      role="grid"
      aria-label={label}
    >
      {board.boats.map((b, i) => {
        const sunk = isSunk(board, i);
        if (!reveal && !sunk) return null;
        return (
          <span
            key={`b${i}`}
            className={s.boat}
            style={{
              left: b.c * cell + 1,
              top: b.r * cell + 1,
              width: (b.vertical ? 1 : b.len) * cell - 2,
              height: (b.vertical ? b.len : 1) * cell - 2,
            }}
            aria-hidden="true"
          >
            <BoatArt
              len={b.len}
              kind={
                board.boats.slice(0, i).filter((o) => o.len === b.len).length
              }
              vertical={b.vertical}
              sunk={sunk}
            />
          </span>
        );
      })}
      {Array.from({ length: N * N }, (_, x) => {
        const hit = shots.has(x) && (hitSet ? hitSet.has(x) : boatAt(board, x) >= 0);
        const miss = shots.has(x) && !hit;
        return (
          <button
            key={x}
            type="button"
            className={`${s.cell} ${hit ? s.hit : ""} ${miss ? s.miss : ""} ${last === x ? s.last : ""} ${teachCls(x)}`}
            onClick={() => onFire?.(x)}
            disabled={!onFire || disabled || shots.has(x)}
            aria-label={`${String.fromCharCode(65 + Math.floor(x / N))}${(x % N) + 1}${hit ? " hit" : miss ? " miss" : ""}`}
          />
        );
      })}
    </div>
  );
}

export function Battleship({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = bsStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [level, setLevel] = useState<Level>("easy");
  const [online, setOnline] = useState(false);
  /** The fleet you're arranging before you lock it in at an online table. */
  const [draft, setDraft] = useState<Boat[]>([]);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase, setPhase] = useState<Phase>("place");
  const [mine, setMine] = useState<Board | null>(null);
  const [theirs, setTheirs] = useState<Board | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.place);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [tally, setTally] = useState({ w: 0, l: 0, d: 0 });
  const [lastMine, setLastMine] = useState<number | null>(null);
  const [lastTheirs, setLastTheirs] = useState<number | null>(null);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, !!mine);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (l: Level) => {
      setOnline(false);
      setLevel(l);
      setPhase("place");
      setMine({ boats: randomFleet(), shots: [] });
      setTheirs({ boats: randomFleet(), shots: [] });
      setEnd(null);
      setLastMine(null);
      setLastTheirs(null);
      setLesson(null);
      setTally(readTally(`battleship-${l}`));
      say("idle", t.place);
    },
    [say, t.place],
  );

  const table = useTable({
    game: "battleship",
    locale,
    onNoOpponent: () => {
      begin("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const me = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: me, key: Date.now() });
      if (!me) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });

  const goOnline = useCallback(() => {
    setOnline(true);
    setLesson(null);
    setEnd(null);
    setDraft(randomFleet());
    setLastMine(null);
    setLastTheirs(null);
    setTally(readTally("battleship-online"));
    say("idle", o.pickTitle);
  }, [say, o.pickTitle]);

  useEffect(() => {
    setProfile(loadProfile());
    const sv = store<Save>(SAVE);
    if (sv && sv.phase !== "over") {
      setLevel(sv.level);
      setPhase(sv.phase === "hop" ? "you" : sv.phase);
      setMine(sv.mine);
      setTheirs(sv.theirs);
      setTally(readTally(`battleship-${sv.level}`));
    } else begin("easy");
    // opened from an invite link: go straight to that table (the game against Hops stays saved as it was)
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      goOnline();
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (online || !mine || !theirs || phase === "over") return;
    store<Save>(SAVE, { level, phase, mine, theirs });
  }, [mine, theirs, phase, level, online]);

  const finish = useCallback(
    (result: "won" | "lost", m: Board, th: Board) => {
      setPhase("over");
      store(SAVE, null);
      const r = finishVs("battleship", level, result, profile);
      setProfile(r.profile);
      setTally(r.tally);
      const myShots = th.shots.length;
      const myHits = th.shots.filter((x) => boatAt(th, x) >= 0).length;
      const acc = myShots ? Math.round((myHits / myShots) * 100) : 0;
      if (result === "won") {
        say("lost", v.hop.lost[0]);
        setTimeout(() => {
          sfx.win();
          particles.current?.fireworks();
        }, 200);
      } else {
        say("win", v.hop.win[0]);
        sfx.boom();
      }
      setTimeout(
        () =>
          setEnd({
            result,
            title: result === "won" ? v.youWin : v.hopWins,
            body: result === "won" ? v.winBody : v.loseBody,
            stars: result === "won" ? (acc >= 60 ? 3 : acc >= 40 ? 2 : 1) : 0,
            cells: [
              { label: t.shots, value: String(myShots) },
              { label: t.accuracy, value: `${acc}%` },
              { label: v.wins, value: String(r.tally.w) },
            ],
            xp: r.xp,
            hats: r.hats,
            leveled: r.leveled,
            primary: { label: c.playAgain, onClick: () => begin(level) },
          }),
        1100,
      );
      void m;
    },
    [level, profile, say, v, t, c, begin],
  );

  // Hops' turn: keep firing while he hits
  useEffect(() => {
    if (online || phase !== "hop" || !mine || !theirs) return;
    const id = setTimeout(() => {
      const target = aim(mine, level);
      const r = fire(mine, target);
      setMine(r.board);
      setLastMine(target);
      if (r.result === "miss") {
        sfx.tap();
        setPhase("you");
        say("idle", v.yourTurn);
      } else {
        sfx.boom();
        haptic([20, 30, 20]);
        say("happy", r.result === "sunk" ? v.hop.happy[1] : v.hop.happy[0]);
        if (allSunk(r.board)) finish("lost", r.board, theirs);
      }
    }, 850);
    return () => clearTimeout(id);
  }, [phase, mine, theirs, level, say, v, finish, online]);

  /** Splash where a shot landed on the grid labelled `label`. */
  const splash = (label: string, cell: number, big: boolean) => {
    const grid = wrap.current?.querySelector(`[aria-label="${label}"]`);
    const st = stage.current;
    if (grid && st) {
      const g = grid.getBoundingClientRect();
      const b = st.getBoundingClientRect();
      const k = g.width / N;
      particles.current?.splash(
        g.left - b.left + ((cell % N) + 0.5) * k,
        g.top - b.top + (Math.floor(cell / N) + 0.5) * k,
        big ? 22 : 12,
      );
    }
  };

  // ---- online: the table server holds both fleets and referees every shot ------------------------
  const round = useOnlineRound({
    table,
    locale,
    game: "battleship",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("battleship-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = view?.g as OnlineG | undefined;
  const them = view ? round.nameOf(1 - view.you) : "";
  const iPlaced = !!og && !!view && og.placed[view.you];
  const theirLake = online ? t.theirLake(them || "…") : t.hopLake;
  useTick(online && og?.phase === "place" && view?.status === "playing", 1000);

  // a fresh round at the table: arrange a new fleet
  useEffect(() => {
    if (online && view?.round) {
      setDraft(randomFleet());
      setLastMine(null);
      setLastTheirs(null);
    }
  }, [online, view?.round]);

  // placing: tell the player what's going on; firing starts: whose shot it is
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || !og) return;
    if (og.phase === "place") {
      if (!iPlaced) say("idle", t.placeOnline(them));
      else if (!og.placed[1 - view.you]) say("think", t.waitPlace(them));
    } else if (!og.last) say(view.turn === view.you ? "idle" : "think", view.turn === view.you ? t.youFirst : o.theirTurn(them));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.status, view?.round, og?.phase, iPlaced, og?.placed?.join()]);

  // a shot landed: sound, splash and a word from Hops, as in the game against him
  const seenShot = useRef("");
  useEffect(() => {
    if (!online || !view || !og?.last) return;
    const key = `${view.round}:${og.theirs.shots.length}:${og.mine?.shots.length ?? 0}`;
    if (seenShot.current === key) return;
    seenShot.current = key;
    const { by, cell, result } = og.last;
    const mineShot = by === view.you;
    if (mineShot) setLastTheirs(cell);
    else setLastMine(cell);
    if (view.status !== "playing") return;
    if (result === "miss") {
      sfx.tap();
      if (mineShot) {
        say("idle", t.miss);
        setTimeout(() => say("think", o.theirTurn(them)), 650);
      } else say("idle", o.yourTurn);
      return;
    }
    if (mineShot) {
      splash(theirLake, cell, result === "sunk");
      sfx.pop();
      haptic(result === "sunk" ? [10, 30, 10, 30] : 10);
      say("nervous", result === "sunk" ? t.sunk : t.hit);
      if (result === "sunk") sfx.cascade(6);
    } else {
      sfx.boom();
      haptic([20, 30, 20]);
      say("think", result === "sunk" ? t.theySunk(them) : t.theyHit(them));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.theirs?.shots?.length, og?.mine?.shots?.length, view?.round]);

  const lockIn = () => {
    unlock();
    if (!round.live || iPlaced) return;
    table.send({ t: "move", m: { boats: draft } });
    sfx.flag();
  };

  const shoot = (cell: number) => {
    if (online) {
      unlock();
      if (round.myTurn && og?.phase === "fire" && !og.theirs.shots.includes(cell)) table.send({ t: "move", m: { cell } });
      return;
    }
    if (phase !== "you" || !theirs || !mine) return;
    unlock();
    const r = fire(theirs, cell);
    setTheirs(r.board);
    setLastTheirs(cell);
    setLesson(null);
    if (r.result === "miss") {
      sfx.tap();
      say("idle", t.miss);
      setPhase("hop");
      setTimeout(() => say("think", v.hopTurn), 350);
      return;
    }
    splash(t.hopLake, cell, r.result === "sunk");
    sfx.pop();
    haptic(r.result === "sunk" ? [10, 30, 10, 30] : 10);
    say("nervous", r.result === "sunk" ? t.sunk : t.hit);
    if (r.result === "sunk") sfx.cascade(6);
    if (allSunk(r.board)) finish("won", mine, r.board);
  };

  // "Teach me" (against Hops only): Hops lights up a good square on his sea and says why.
  const useTeach = () => {
    unlock();
    if (online || phase !== "you" || !theirs) return;
    const l = teach(theirs);
    if (!l) return;
    const text = t.teach[l.kind](l.len);
    setLesson({ ...l, text });
    say("think", text);
    sfx.flag();
  };

  if (!mine || !theirs) return <div data-gl-wait="" style={{ minHeight: 520 }} />;

  const W = Math.max(260, size.w);
  // full screen: the grids grow into the room (the page keeps its old caps)
  const full = typeof document !== "undefined" && document.documentElement.classList.contains("gl-full");
  const phone = W < 620;
  const small = phone ? Math.max(120, Math.min(160, Math.floor(W * 0.4))) : 0;
  const bigSize = Math.floor(
    phone
      ? Math.min(W - 12, size.avail - small - 270 - (online && full ? 104 : 0), full ? 720 : 420)
      : Math.min((W - 40) / 2, size.avail - (full ? 220 : 300) - (online && full ? 104 : 0), full ? 900 : 440),
  );
  const big = Math.max(250, bigSize);
  const mineSize = phone ? small : big;
  const afloat = (b: Board) => b.boats.filter((_, i) => !isSunk(b, i)).length;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  // Online, the grids come from the table; while choosing or waiting they are empty.
  const live = online && !!view && view.status !== "waiting" && table.phase === "live" && !!og;
  const shownPhase: Phase = !online
    ? phase
    : !live || og.phase === "place"
      ? "place"
      : view.status === "over"
        ? "over"
        : view.turn === view.you
          ? "you"
          : "hop";
  const shownMine: Board = !online ? mine : !live ? EMPTY : (og.mine ?? { boats: draft, shots: [] });
  const shownTheirs: Board = !online ? theirs : !live ? EMPTY : { boats: og.theirs.sunk, shots: og.theirs.shots };
  const theirAfloat = online ? (og?.theirs.afloat ?? 5) : afloat(theirs);
  const placeLeft =
    live && og.phase === "place" && view.status === "playing" && view.turnEnds
      ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000))
      : null;
  const placingControls = !online ? phase === "place" : live && og.phase === "place" && !iPlaced && view.status === "playing";
  // online: ships still afloat on each seat's plate (no piece: the seas are told apart by their place)
  const noPiece = () => null;
  const plateShips = (seat: number) => `${t.boatsLeft}: ${seat === view?.you ? afloat(shownMine) : theirAfloat}`;

  return (
    <GameShell
      locale={locale}
      room={{ id: "battleship", title: gameName("battleship", locale), board: true }}
      scene="battleship"
      modes={modes}
      mode={online ? "online" : level}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") {
          table.setProblem(null);
          goOnline();
        } else begin(m as Level);
      }}
      stats={online ? null : (
        <span className={sh.score3}>
          <Stat label={v.wins}>
            <b>{tally.w}</b>
          </Stat>
          <Stat label={v.losses}>
            <b>{tally.l}</b>
          </Stat>
        </span>
      )}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round(((5 - theirAfloat) / 5) * 100)}
      end={end}
      help={t.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: phase !== "you" } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="battleship" /> : undefined}
      below={
        online ? (
          <>
            <OnlineBar table={table} locale={locale} colors={["#C8F53B", "#FF8A57"]} plates />
          </>
        ) : phase === "place" ? (
          <div className={sh.controls}>
            <button
              type="button"
              className={sh.btn}
              onClick={() => setMine({ boats: randomFleet(), shots: [] })}
            >
              🔀 {t.shuffle}
            </button>
            <button
              type="button"
              className={`${sh.btn} ${s.go}`}
              onClick={() => {
                unlock();
                setPhase("you");
                say("idle", v.yourTurn);
                sfx.flag();
                // on phones, bring Hops, his sea and yours into one screen
                const el = wrap.current;
                if (phone && el) {
                  const y = el.getBoundingClientRect().top + window.scrollY - 120;
                  if (y > window.scrollY + 8) window.scrollTo({ top: y, behavior: "smooth" });
                }
              }}
            >
              ⚓ {t.start}
            </button>
          </div>
        ) : (
          <div className={sh.controls}>
                        <button data-newgame
              type="button"
              className={sh.btn}
              onClick={() => begin(level)}
            >
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <div ref={wrap} className={s.wrap}>
        <PlateStack
          on={live}
          className={s.olStack}
          top={<SeatPlates className={s.plates} table={table} locale={locale} colors={["#C8F53B", "#FF8A57"]} who="them" piece={noPiece} stat={plateShips} />}
          bottom={
            <SeatPlates className={s.plates} table={table} locale={locale} colors={["#C8F53B", "#FF8A57"]} who="me" piece={noPiece} stat={plateShips}>
              {placingControls && (
                <>
                  <button type="button" className={`${sh.btn} ${s.mini}`} onClick={() => setDraft(randomFleet())}>
                    🔀 {t.shuffle}
                  </button>
                  <button type="button" className={`${sh.btn} ${s.go} ${s.mini}`} onClick={lockIn}>
                    ⚓ {t.lockIn}
                  </button>
                </>
              )}
            </SeatPlates>
          }
        >
        {size.w > 0 &&
          (shownPhase === "place" ? (
            <div className={s.col}>
              <span className={`${s.label} ${online && placingControls ? s.turnOn : ""}`}>
                {t.yourLake}
                {placeLeft !== null && !iPlaced ? ` · ⏱ ${o.secs(placeLeft)}` : ""}
                {live && og.phase === "place" && iPlaced ? ` · ✓ ${t.ready}` : ""}
              </span>
              <Grid board={shownMine} reveal size={big} label={t.yourLake} />
            </div>
          ) : (
            <div className={phone ? s.stack : s.side}>
              <div className={s.col}>
                <span
                  className={`${s.label} ${shownPhase === "you" ? s.turnOn : ""}`}
                >
                  🎯 {theirLake} · {t.boatsLeft}: {theirAfloat}
                </span>
                <Grid
                  board={shownTheirs}
                  hits={online ? og?.theirs.hits : undefined}
                  reveal={!online && shownPhase === "over"}
                  onFire={shoot}
                  size={big}
                  label={theirLake}
                  disabled={shownPhase !== "you"}
                  last={lastTheirs}
                  lesson={!online && shownPhase === "you" ? lesson : null}
                />
              </div>
              {phone ? (
                // your sea stays put underneath, small; it lights up while Hops fires
                <div className={s.mineRow}>
                  <Grid
                    board={shownMine}
                    reveal
                    size={small}
                    label={t.yourLake}
                    last={lastMine}
                    glow={shownPhase === "hop"}
                  />
                  <div className={s.mineInfo}>
                    <span
                      className={`${s.label} ${shownPhase === "hop" ? s.turnOn : ""}`}
                    >
                      🛶 {t.yourLake}
                    </span>
                    <b>
                      {t.boatsLeft}: {afloat(shownMine)}
                    </b>
                  </div>
                </div>
              ) : (
                <div className={s.col}>
                  <span
                    className={`${s.label} ${shownPhase === "hop" ? s.turnOn : ""}`}
                  >
                    🛶 {t.yourLake} · {t.boatsLeft}: {afloat(shownMine)}
                  </span>
                  <Grid
                    board={shownMine}
                    reveal
                    size={mineSize}
                    label={t.yourLake}
                    last={lastMine}
                    glow={shownPhase === "hop"}
                  />
                </div>
              )}
            </div>
          ))}
        </PlateStack>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

export { cellsOf };
