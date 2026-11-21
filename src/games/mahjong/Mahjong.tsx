"use client";

import { gameName } from "@/lib/gameNames";
import { UndoIcon } from "../shared/UndoIcon";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy } from "../shared/cozy/Cozy";
import {
  aliveMask,
  canMatch,
  deal,
  freeMask,
  moves,
  remaining,
  remove,
  shuffle,
  teach,
  type Difficulty,
  type State,
  XMAS_LAYOUTS,
} from "./engine";
import { mjStrings } from "./strings";
import { TileFace, tileName } from "./Tile";
import s from "./mahjong.module.css";
import { takeDailyLink } from "../shared/dailies";

type Mode = Difficulty | "daily";
const MULT: Record<Mode, number> = { easy: 1, medium: 2, hard: 3, daily: 2 };
const PAR: Record<Mode, number> = {
  easy: 150,
  medium: 260,
  hard: 380,
  daily: 260,
};
const SAVE_MAIN = "gl-mj-save";
const SAVE_XMAS = "gl-mj-save-xmas";
/** The game's name in its own bar and start card (the same names as the game page). */
const TITLE: Record<Locale, string> = {
  en: "Mahjong Solitaire",
  es: "Mahjong",
  pt: "Mahjong",
  tr: "Mahjong",
  fr: "Mahjong",
  de: "Mahjong",
  it: "Mahjong",
  pl: "Mahjong",
  nl: "Mahjong Solitaire",
  sv: "Mahjong",
  ja: "麻雀ソリティア",
  ko: "마작 솔리테어",
};
/** The start card's last table size. */
const PICK = "gl-mj-pick";

type Save = {
  mode: Mode;
  day: string | null;
  state: State;
  history: State[];
  score: number;
  elapsed: number;
  shuffles: number;
};

const fmt = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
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

/** `xmas`: the Christmas Mahjong page (tiles stacked as a Christmas tree, red cloth, own save, no Daily). */
export function Mahjong({ locale, xmas = false }: { locale: Locale; xmas?: boolean }) {
  const SAVE = xmas ? SAVE_XMAS : SAVE_MAIN;
  const c = chrome(locale);
  const t = mjStrings[locale];
  const [mode, setMode] = useState<Mode>("easy");
  const [state, setState] = useState<State | null>(null);
  const [history, setHistory] = useState<State[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [hintPair, setHintPair] = useState<[number, number] | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [shuffles, setShuffles] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "won">("ready");
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  // the game's own frame (approved mockups, 18 Nov 2026): start card first, then the table under its own bar
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [diffPick, setDiffPick] = useState<Difficulty>("medium");
  const ctl = useCozy();
  const size = useBoxSize(wrap, phase === "play" && !!state);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const tileEls = useRef(new Map<number, HTMLButtonElement>());
  const day = useRef<string | null>(null);
  const lastMatch = useRef(0);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const begin = useCallback(
    (m: Mode) => {
      const d: Difficulty = m === "daily" ? "medium" : m;
      const seed =
        m === "daily"
          ? hashSeed(`mj-${todayKey()}`)
          : Math.floor(Math.random() * 2 ** 31);
      day.current = m === "daily" ? todayKey() : null;
      setMode(m);
      setState(deal(d, seed, xmas ? XMAS_LAYOUTS[d] : undefined));
      setHistory([]);
      setSel(null);
      setHintPair(null);
      setLesson(null);
      setScore(0);
      setCombo(0);
      setElapsed(0);
      setShuffles(0);
      setStatus("ready");
      setEnd(null);
      say("idle", m === "daily" ? c.dailyTitle(dailyNumber()) : t.hop.start);
    },
    [c, t.hop.start, say, xmas],
  );
  /** Start (or carry on) from the start card: the saved table of the same mode is picked up again. */
  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m !== mode || !state || status === "won" || (m === "daily" && day.current !== todayKey())) begin(m);
  };
  const toMenu = () => {
    setSel(null);
    setHintPair(null);
    setLesson(null);
    setPhase("menu");
  };
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : c[mode];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel, stamp: <span className={s.seal}>清</span> }), [modeLabel]);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setDailyDone(!!store(`gl-mj-daily-${todayKey()}`));
    const sv = store<Save>(SAVE);
    const deep = xmas ? false : takeDailyLink();
    addFontCss("/fonts/cormorant.css");
    const savedPick = store<Difficulty>(PICK);
    if (savedPick === "easy" || savedPick === "medium" || savedPick === "hard") setDiffPick(savedPick);
    if (deep) setPhase("play");
    if (sv && (!deep || sv.mode === "daily") && (sv.mode !== "daily" || sv.day === todayKey())) {
      setMode(sv.mode);
      day.current = sv.day;
      setState(sv.state);
      setHistory(sv.history.slice(-40));
      setScore(sv.score);
      setElapsed(sv.elapsed);
      setShuffles(sv.shuffles);
      setStatus(
        remaining(sv.state) < sv.state.slots.length ? "playing" : "ready",
      );
    } else begin(deep ? "daily" : "easy");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "playing" || phase !== "play") return;
    const id = setInterval(
      () => !document.hidden && setElapsed((e) => e + 1),
      1000,
    );
    return () => clearInterval(id);
  }, [status, phase]);

  useEffect(() => {
    if (!state || status === "won") return;
    store<Save>(SAVE, {
      mode,
      day: day.current,
      state,
      history: history.slice(-40),
      score,
      elapsed,
      shuffles,
    });
  }, [state, history, score, elapsed, shuffles, mode, status]);

  const free = useMemo(
    () => (state ? freeMask(state.slots, aliveMask(state)) : []),
    [state],
  );
  const available = useMemo(() => (state ? moves(state) : []), [state]);

  // tell the player when they're stuck
  useEffect(() => {
    if (
      state &&
      status !== "won" &&
      remaining(state) > 0 &&
      available.length === 0
    )
      say("nervous", t.hop.stuck);
  }, [available, state, status, say, t.hop.stuck]);

  const finish = useCallback(
    (fScore: number) => {
      setStatus("won");
      store(SAVE, null);
      const time = Math.max(1, elapsed);
      const bonus = Math.max(0, Math.round((PAR[mode] * 2 - time) * 3));
      const total = Math.max(0, (fScore + bonus - shuffles * 50) * MULT[mode]);
      const stars =
        time <= PAR[mode] && shuffles === 0 ? 3 : time <= PAR[mode] * 2 ? 2 : 1;
      const key = `gl-mj-best-${mode}`;
      const prev = store<number>(key);
      const newBest = prev === null || time < prev;
      if (newBest) store(key, time);
      if (mode === "daily") {
        store(`gl-mj-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, {
        won: true,
        score: total,
        difficulty: `mahjong-${mode === "daily" ? "medium" : mode}`,
        daily: mode === "daily" ? todayKey() : null,
      });
      setProfile({ ...p });
      say("win", "🀄🎉");
      setTimeout(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 250);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: t.solved,
            body: t.solvedBody,
            stars,
            cells: [
              { label: c.score, value: total.toLocaleString(locale) },
              { label: c.time, value: fmt(time) },
              { label: t.shuffle, value: String(shuffles) },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            newBest,
            primary: {
              label: c.playAgain,
              onClick: () => begin(mode === "daily" ? "easy" : mode),
            },
          }),
        1300,
      );
    },
    [elapsed, mode, shuffles, profile, say, t, c, locale, begin],
  );

  const centerOf = (i: number) => {
    const el = tileEls.current.get(i);
    const st = stage.current;
    if (!el || !st) return { x: 0, y: 0 };
    const a = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    return {
      x: a.left - b.left + a.width / 2,
      y: a.top - b.top + a.height / 2,
    };
  };

  const tap = (i: number) => {
    if (!state || status === "won" || state.kinds[i] === null) return;
    unlock();
    if (!free[i]) {
      setShake(i);
      setTimeout(() => setShake(null), 400);
      sfx.unflag();
      haptic(12);
      if (Math.random() < 0.4) say("think", t.hop.blocked);
      return;
    }
    if (sel === null || sel === i) {
      setSel(sel === i ? null : i);
      sfx.tap();
      return;
    }
    if (canMatch(state, sel, i)) {
      const now = performance.now();
      const nCombo =
        now - lastMatch.current < 4000 ? Math.min(5, combo + 1) : 1;
      lastMatch.current = now;
      const gain = 10 * nCombo;
      const a = centerOf(sel);
      const b = centerOf(i);
      particles.current?.splash(a.x, a.y, 10);
      particles.current?.splash(b.x, b.y, 10);
      const next = remove(state, sel, i);
      setHistory((h) => [...h.slice(-39), state]);
      setState(next);
      setSel(null);
      setHintPair(null);
      setLesson(null);
      setCombo(nCombo);
      setScore(score + gain);
      if (status === "ready") setStatus("playing");
      sfx.pop();
      haptic(8);
      if (nCombo >= 3 || Math.random() < 0.2)
        say(
          "happy",
          t.hop.nice[
            Math.min(
              t.hop.nice.length - 1,
              nCombo >= 3 ? 2 : Math.floor(Math.random() * 2),
            )
          ],
        );
      if (!remaining(next)) finish(score + gain);
    } else {
      setSel(i);
      sfx.tap();
    }
  };

  const undo = () => {
    if (!history.length || status === "won") return;
    setState(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setSel(null);
    setHintPair(null);
    setLesson(null);
    setScore((x) => Math.max(0, x - 10));
    sfx.unflag();
  };

  const doShuffle = () => {
    if (!state || status === "won") return;
    const next = shuffle(state, Math.floor(Math.random() * 2 ** 31));
    if (next === state || !moves(next).length) {
      say("nervous", t.hop.noShuffle);
      return;
    }
    setHistory((h) => [...h.slice(-39), state]);
    setState(next);
    setSel(null);
    setHintPair(null);
    setLesson(null);
    setShuffles((n) => n + 1);
    sfx.cascade(8);
    say("think", t.hop.start);
  };

  // "Teach me": Hops lights up the pair a careful player would take and says why.
  const useTeach = () => {
    if (!state || status === "won") return;
    const l = teach(state);
    const text = l.kind === "frees" ? t.teach.frees(l.n ?? 1) : t.teach[l.kind];
    setLesson(text);
    setHintPair(l.pair);
    say(l.pair ? "think" : "nervous", text);
    if (!l.pair) return;
    sfx.flag();
    setScore((x) => Math.max(0, x - 5));
    tileEls.current
      .get(l.pair[0])
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  // ---- geometry ----
  const geo = useMemo(() => {
    if (!state) return null;
    const cols = Math.max(...state.slots.map((p) => p.x)) + 1;
    const rows = Math.max(...state.slots.map((p) => p.y)) + 1;
    const layers = Math.max(...state.slots.map((p) => p.z)) + 1;
    const W = Math.max(240, size.w);
    const availH = Math.max(240, size.h - 4);
    // tile width from the space we have, both ways; a tile is 1.3 times as tall as wide
    const depthK = 0.14;
    let tw = Math.min(
      (W - 8) / (cols + layers * depthK + 0.12),
      availH / ((rows + layers * depthK) * 1.3 + 0.12),
      70,
    );
    tw = Math.floor(tw);
    const th = Math.round(tw * 1.3);
    const dz = Math.round(tw * depthK);
    const width = cols * tw + layers * dz + 8;
    const height = rows * th + layers * dz + 8;
    return { tw, th, dz, cols, rows, layers, width, height };
  }, [state, size]);

  if (!state || !geo) return <div style={{ minHeight: 520 }} />;

  const showBlocked = mode === "easy";
  const left = remaining(state);
  const z = COZY[locale];
  const tilesOf: Record<Difficulty, number> = { easy: 72, medium: 108, hard: 144 };
  const sizes: { id: Difficulty; faces: number[] }[] = [
    { id: "easy", faces: [11, 19] },
    { id: "medium", faces: [4, 13, 31] },
    { id: "hard", faces: [28, 32, 17] },
  ];

  return (
    <GameShell
      locale={locale}
      scene="mahjong"
      sceneGame={xmas ? "mahjong-christmas" : undefined}
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${xmas ? s.lookXmas : s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" ? { onClick: useTeach, disabled: status === "won" } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={TITLE[locale]}
          mode={phase === "play" ? `${modeLabel} · ${tilesOf[mode === "daily" ? "medium" : mode]}` : undefined}
          onMenu={phase === "play" ? toMenu : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={c.time} value={fmt(elapsed)} />
                <CozyStat label={c.score} value={score.toLocaleString(locale)} />
                <CozyStat label={t.pairs} value={left / 2} />
              </>
            ) : undefined
          }
        />
        {phase === "menu" ? (
          <div className={cz.body}>
            <CozyStart
              locale={locale}
              kicker={xmas ? "🎄" : c.dailyTitle(dailyNumber())}
              title={TITLE[locale]}
              blurb={t.help}
              hero={
                <div className={s.hero} aria-hidden="true">
                  {[34, 34].map((k, i) => (
                    <span key={i} className={`${s.tile} ${s.sel}`} style={{ position: "relative", ["--tw" as string]: "58px", ["--th" as string]: "75px" }}>
                      <TileFace k={k} />
                    </span>
                  ))}
                </div>
              }
              diffs={sizes.map((d) => ({
                id: d.id,
                label: c[d.id],
                sub: String(tilesOf[d.id]),
                art: (
                  <span className={s.mini} aria-hidden="true">
                    {d.faces.map((k) => (
                      <span key={k} className={s.tile} style={{ position: "relative", ["--tw" as string]: "20px", ["--th" as string]: "26px" }}>
                        <TileFace k={k} />
                      </span>
                    ))}
                  </span>
                ),
              }))}
              diff={diffPick}
              onDiff={(id) => {
                setDiffPick(id as Difficulty);
                store(PICK, id);
                sfx.tap();
              }}
              cards={
                xmas
                  ? []
                  : [
                      {
                        id: "daily",
                        icon: <Icon d={ICONS.cal} />,
                        title: z.daily,
                        sub: z.dailySub,
                        badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
                        onClick: () => play("daily"),
                      },
                    ]
              }
              onPlay={() => play(diffPick)}
            />
          </div>
        ) : (
          <>
      <div ref={wrap} className={`${cz.body} ${s.wrap} ${xmas ? s.xmas : ""}`}>
        {size.w > 0 && (
          <div
            className={s.board}
            style={
              {
                width: geo.width,
                height: geo.height,
                "--tw": `${geo.tw}px`,
                "--th": `${geo.th}px`,
              } as CSSProperties
            }
            role="group"
            aria-label={gameName("mahjong", locale)}
          >
            {/* the sponsor's logo sits under the tiles and shows as the middle clears */}
            {xmas && (
              // the star on top of the tree (picture only)
              <svg className={s.treeStar} viewBox="0 0 40 40" aria-hidden="true" style={{ width: geo.tw * 1.3, left: geo.width / 2 - geo.tw * 0.65 - geo.dz * 2, top: -geo.tw * 1.05 }}>
                <path d="M20 2 L25 14 L38 15 L28 24 L31 37 L20 30 L9 37 L12 24 L2 15 L15 14Z" fill="#FFD36B" stroke="#FFF3C4" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            )}
            {state.slots.map((p, i) => {
              const k = state.kinds[i];
              const gone = k === null;
              // higher layers sit up and to the left, so their sides show
              const x =
                4 + (geo.layers - 1) * geo.dz + p.x * geo.tw - p.z * geo.dz;
              const y =
                4 + (geo.layers - 1) * geo.dz + p.y * geo.th - p.z * geo.dz;
              const z = p.z * 1000 + (geo.rows - p.y) * 30 + (geo.cols - p.x);
              const cls = [
                s.tile,
                gone ? s.gone : "",
                sel === i ? s.sel : "",
                hintPair && (hintPair[0] === i || hintPair[1] === i)
                  ? s.hint
                  : "",
                shake === i ? s.shake : "",
                showBlocked && !gone && !free[i] ? s.blocked : "",
              ].join(" ");
              return (
                <button
                  key={i}
                  ref={(el) => {
                    if (el) tileEls.current.set(i, el);
                    else tileEls.current.delete(i);
                  }}
                  type="button"
                  className={cls}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0)`,
                    zIndex: z,
                  }}
                  onClick={() => tap(i)}
                  aria-label={gone ? undefined : tileName(k!)}
                  tabIndex={gone ? -1 : 0}
                  disabled={gone}
                >
                  {!gone && <TileFace k={k!} />}
                </button>
              );
            })}
          </div>
        )}
      </div>
            <div className={cz.dock}>
              <div className={cz.btnRow}>
                <button type="button" className={cz.btn} onClick={undo} disabled={!history.length || status === "won"} aria-label={t.undo}>
                  <UndoIcon />
                  {t.undo}
                </button>
                <button
                  type="button"
                  className={`${cz.btn} ${(available.length === 0 || lesson === t.teach.lost) && left ? s.glow : ""}`}
                  onClick={doShuffle}
                  disabled={status === "won" || !left}
                >
                  {t.shuffle}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
