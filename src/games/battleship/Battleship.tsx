"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { useTableSize } from "../cards/useTableSize";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally } from "../shared/vs";
import {
  N,
  aim,
  allSunk,
  boatAt,
  cellsOf,
  fire,
  isSunk,
  randomFleet,
  type Board,
  type Level,
} from "./engine";
import { bsStrings } from "./strings";
import { BoatArt } from "./BoatArt";
import s from "./battleship.module.css";

type Phase = "place" | "you" | "hop" | "over";
const SAVE = "gl-bs-save";

type Save = { level: Level; phase: Phase; mine: Board; theirs: Board };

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

/** One lake grid. `reveal` shows every boat; otherwise only sunk boats show. */
function Grid({
  board,
  reveal,
  onFire,
  size,
  label,
  disabled,
  last,
  glow,
}: {
  board: Board;
  reveal: boolean;
  onFire?: (cell: number) => void;
  size: number;
  label: string;
  disabled?: boolean;
  last?: number | null;
  glow?: boolean;
}) {
  const cell = size / N;
  const shots = new Set(board.shots);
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
        const hit = shots.has(x) && boatAt(board, x) >= 0;
        const miss = shots.has(x) && !hit;
        return (
          <button
            key={x}
            type="button"
            className={`${s.cell} ${hit ? s.hit : ""} ${miss ? s.miss : ""} ${last === x ? s.last : ""}`}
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
  const [level, setLevel] = useState<Level>("easy");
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
      setLevel(l);
      setPhase("place");
      setMine({ boats: randomFleet(), shots: [] });
      setTheirs({ boats: randomFleet(), shots: [] });
      setEnd(null);
      setLastMine(null);
      setLastTheirs(null);
      setTally(readTally(`battleship-${l}`));
      say("idle", t.place);
    },
    [say, t.place],
  );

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mine || !theirs || phase === "over") return;
    store<Save>(SAVE, { level, phase, mine, theirs });
  }, [mine, theirs, phase, level]);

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

  // Hop's turn: keep firing while he hits
  useEffect(() => {
    if (phase !== "hop" || !mine || !theirs) return;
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
  }, [phase, mine, theirs, level, say, v, finish]);

  const shoot = (cell: number) => {
    if (phase !== "you" || !theirs || !mine) return;
    unlock();
    const r = fire(theirs, cell);
    setTheirs(r.board);
    setLastTheirs(cell);
    if (r.result === "miss") {
      sfx.tap();
      say("idle", t.miss);
      setPhase("hop");
      setTimeout(() => say("think", v.hopTurn), 350);
      return;
    }
    // splash where the shot landed
    const grid = wrap.current?.querySelector(`[aria-label="${t.hopLake}"]`);
    const st = stage.current;
    if (grid && st) {
      const g = grid.getBoundingClientRect();
      const b = st.getBoundingClientRect();
      const k = g.width / N;
      particles.current?.splash(
        g.left - b.left + ((cell % N) + 0.5) * k,
        g.top - b.top + (Math.floor(cell / N) + 0.5) * k,
        r.result === "sunk" ? 22 : 12,
      );
    }
    sfx.pop();
    haptic(r.result === "sunk" ? [10, 30, 10, 30] : 10);
    say("nervous", r.result === "sunk" ? t.sunk : t.hit);
    if (r.result === "sunk") sfx.cascade(6);
    if (allSunk(r.board)) finish("won", mine, r.board);
  };

  if (!mine || !theirs) return <div style={{ minHeight: 520 }} />;

  const W = Math.max(260, size.w);
  const phone = W < 620;
  const small = phone ? Math.max(120, Math.min(160, Math.floor(W * 0.4))) : 0;
  const bigSize = Math.floor(
    phone
      ? Math.min(W - 12, size.avail - small - 270, 420)
      : Math.min((W - 40) / 2, size.avail - 300, 440),
  );
  const big = Math.max(250, bigSize);
  const mineSize = phone ? small : big;
  const afloat = (b: Board) => b.boats.filter((_, i) => !isSunk(b, i)).length;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
  ];

  return (
    <GameShell
      locale={locale}
      scene="battleship"
      modes={modes}
      mode={level}
      onMode={(m) => begin(m as Level)}
      stats={
        <span className={sh.score3}>
          <Stat label={v.wins}>
            <b>{tally.w}</b>
          </Stat>
          <Stat label={v.losses}>
            <b>{tally.l}</b>
          </Stat>
        </span>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      progress={Math.round(((5 - afloat(theirs)) / 5) * 100)}
      end={end}
      help={t.help}
      below={
        phase === "place" ? (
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
                // on phones, bring Hop, his lake and yours into one screen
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
            <button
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
        {size.w > 0 &&
          (phase === "place" ? (
            <div className={s.col}>
              <span className={s.label}>{t.yourLake}</span>
              <Grid board={mine} reveal size={big} label={t.yourLake} />
            </div>
          ) : (
            <div className={phone ? s.stack : s.side}>
              <div className={s.col}>
                <span
                  className={`${s.label} ${phase === "you" ? s.turnOn : ""}`}
                >
                  🎯 {t.hopLake} · {t.boatsLeft}: {afloat(theirs)}
                </span>
                <Grid
                  board={theirs}
                  reveal={phase === "over"}
                  onFire={shoot}
                  size={big}
                  label={t.hopLake}
                  disabled={phase !== "you"}
                  last={lastTheirs}
                />
              </div>
              {phone ? (
                // your lake stays put underneath, small; it lights up while Hop fires
                <div className={s.mineRow}>
                  <Grid
                    board={mine}
                    reveal
                    size={small}
                    label={t.yourLake}
                    last={lastMine}
                    glow={phase === "hop"}
                  />
                  <div className={s.mineInfo}>
                    <span
                      className={`${s.label} ${phase === "hop" ? s.turnOn : ""}`}
                    >
                      🛶 {t.yourLake}
                    </span>
                    <b>
                      {t.boatsLeft}: {afloat(mine)}
                    </b>
                  </div>
                </div>
              ) : (
                <div className={s.col}>
                  <span
                    className={`${s.label} ${phase === "hop" ? s.turnOn : ""}`}
                  >
                    🛶 {t.yourLake} · {t.boatsLeft}: {afloat(mine)}
                  </span>
                  <Grid
                    board={mine}
                    reveal
                    size={mineSize}
                    label={t.yourLake}
                    last={lastMine}
                    glow={phase === "hop"}
                  />
                </div>
              )}
            </div>
          ))}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}

export { cellsOf };
