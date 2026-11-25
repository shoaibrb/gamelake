"use client";

import { MenuLayer, useOwnPeek } from "../shared/MenuClose";
import { DndEye } from "../shared/DndEye";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fromJamo, keyEventJamo } from "../shared/hangul";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { whSfx } from "./audio";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { dailyNumber } from "../minesweeper/engine";
import { romaji } from "../shared/kana";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { DONE_RANK, RANKS, dailyIndex, hint, hiveOf, isPangram, judge, minLen, norm, points, pointsFor, rankOf, type Hive, type HiveData } from "./engine";
import { whStrings } from "./strings";
import s from "./wordhive.module.css";
import { TurnExit } from "../shared/TurnExit";
import { useTurnHeld } from "../shared/turnHold";

type Mode = "daily" | "solo";
type Phase = "menu" | "play";
const FONTS = "/fonts/velvet.css"; // Fraunces, self-hosted
/** The daily walks every puzzle once per round, from this day. */
const DAILY_FROM = "2026-11-18";
const KEY = (l: Locale, m: Mode, day: string | null) => (m === "daily" ? `gl-wordhive-${l}-${day}` : `gl-wordhive-${l}-solo`);
type Save = { idx: number; found: string[]; done?: boolean };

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

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const icon = (d: React.ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
/** Hex corners (flat top) round 0,0 with radius r. */
const hexPts = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

function untilTomorrow(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const min = Math.max(0, Math.round((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(min / 60), min % 60];
}

export function WordHive({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = whStrings[locale];
  const [data, setData] = useState<HiveData | null>(null);
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("daily");
  const [idx, setIdx] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [word, setWord] = useState<string[]>([]);
  const [order, setOrder] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [toast, setToast] = useState<{ text: string; kind: "good" | "bad" | "gold"; n: number } | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [pressed, setPressed] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const full = useFull();
  const { touch, sideways } = useSideways();
  const turnHeld = useTurnHeld();
  const rootRef = useRef<HTMLDivElement>(null);
  const fullH = useFullHeight(rootRef, full);
  const stage = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const kbuf = useRef("");
  const toastN = useRef(0);
  const doneRef = useRef(false);
  const teachesRef = useRef(0);

  const hive: Hive | null = useMemo(() => (data ? hiveOf(data, idx) : null), [data, idx]);
  const score = useMemo(() => (hive ? found.reduce((sum, w) => sum + points(hive, w), 0) : 0), [hive, found]);
  const rank = hive ? rankOf(hive, score) : 0;
  const day = todayKey();

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  useEffect(() => {
    let live = true;
    if (!document.querySelector("link[data-wh-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.whFonts = "1";
      document.head.appendChild(l);
    }
    setProfile(loadProfile());
    import(`./words/${locale}.json`).then((m) => {
      if (!live) return;
      setData(m.default as HiveData);
      setDailyDone(!!store<Save>(KEY(locale, "daily", todayKey()))?.done);
      if (takeDailyLink()) beginWith(m.default as HiveData, "daily");
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // keep progress (the daily all day, the practice hive until a new one)
  useEffect(() => {
    if (phase !== "play" || !data) return;
    store<Save>(KEY(locale, mode, day), { idx, found, done: doneRef.current });
  }, [found, phase, mode, idx, locale, data, day]);

  function beginWith(d: HiveData, m: Mode, fresh = false) {
    unlock();
    let i: number;
    let f: string[] = [];
    const sv = store<Save>(KEY(locale, m, todayKey()));
    if (m === "daily") {
      i = dailyIndex(todayKey(), d.puzzles.length, DAILY_FROM);
      if (sv && sv.idx === i) f = sv.found;
    } else if (sv && !fresh) {
      i = sv.idx;
      f = sv.found;
    } else i = Math.floor(Math.random() * d.puzzles.length);
    doneRef.current = !!(sv && sv.idx === i && sv.done && !fresh);
    teachesRef.current = 0;
    setMode(m);
    setIdx(i);
    setFound(f);
    setWord([]);
    setOrder([1, 2, 3, 4, 5, 6]);
    setEnd(null);
    setLesson(null);
    setShowAll(false);
    setPhase("play");
    say("idle", t.rules[1]);
  }
  const begin = (m: Mode, fresh = false) => data && beginWith(data, m, fresh);
  const toMenu = () => {
    setEnd(null);
    setPhase("menu");
    setDailyDone(!!store<Save>(KEY(locale, "daily", todayKey()))?.done);
  };  // Menu lays the menu over the game (Shoaib, 22 Nov 2026): ✕ / Escape go back to it untouched
  const peek = useOwnPeek(phase === "play");


  const flash = (text: string, kind: "good" | "bad" | "gold") => {
    toastN.current++;
    setToast({ text, kind, n: toastN.current });
    const n = toastN.current;
    window.setTimeout(() => setToast((x) => (x && x.n === n ? null : x)), 1400);
  };

  const finishRank = (newFound: string[], newScore: number) => {
    if (!hive || doneRef.current) return;
    doneRef.current = true;
    const p = profile ?? loadProfile();
    const r = recordGame(p, { won: true, score: newScore, difficulty: `wordhive-${mode}`, daily: mode === "daily" ? todayKey() : null });
    setProfile({ ...p });
    if (mode === "daily") setDailyDone(true);
    store<Save>(KEY(locale, mode, day), { idx, found: newFound, done: true });
    whSfx.win();
    const box = stage.current?.getBoundingClientRect();
    if (box) particles.current?.burst(box.width / 2, box.height / 2);
    window.setTimeout(() => {
      setEnd({
        result: "won",
        title: t.reachedTitle(t.ranks[DONE_RANK]),
        body: t.reachedBody(newFound.length, newScore),
        cells: [
          { label: t.points, value: String(newScore) },
          { label: t.wordsLabel, value: `${newFound.length}/${hive.answers.length}` },
          { label: c.teachBtn, value: String(teachesRef.current) },
        ],
        xp: r.xpGained,
        hats: r.newHats,
        leveled: r.leveledUp,
        newBest: r.newBestScore,
        primary: { label: t.keepGoing, onClick: () => setEnd(null) },
        secondary: mode === "solo" ? { label: t.newHive, onClick: () => begin("solo", true) } : { label: t.menu, onClick: toMenu },
      });
    }, 900);
  };

  const submit = () => {
    if (!hive || end) return;
    const w = word.join("");
    if (!w) return;
    const v = judge(hive, w, found, locale);
    if (v !== "ok") {
      flash(v === "short" ? t.verdict.short(minLen(locale)) : t.verdict[v], "bad");
      setShake(true);
      window.setTimeout(() => setShake(false), 380);
      haptic(30);
      whSfx.unflag();
      setWord([]);
      return;
    }
    const nf = [w, ...found];
    const pts = points(hive, w);
    const pang = isPangram(hive, w);
    setFound(nf);
    setWord([]);
    setLesson(null);
    flash(`${pang ? t.pangram : pick(t.cheer)} +${pts}`, pang ? "gold" : "good");
    if (pang) {
      whSfx.win();
      haptic([15, 30, 50]);
    } else {
      whSfx.pop();
      haptic(12);
    }
    const ns = score + pts;
    const before = rankOf(hive, score), after = rankOf(hive, ns);
    if (after > before) say("happy", t.ranks[after]);
    if (after >= DONE_RANK && !doneRef.current) finishRank(nf, ns);
    if (nf.length === hive.answers.length) say("win", t.fullTitle);
  };

  const add = (ch: string) => {
    if (!hive || end) return;
    unlock();
    setWord((w) => (w.length >= 19 ? w : [...w, ch]));
    whSfx.tap();
  };
  const del = () => setWord((w) => w.slice(0, -1));
  const shuffle = () => {
    setOrder((o) => {
      const n = o.slice();
      for (let i = n.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [n[i], n[j]] = [n[j], n[i]];
      }
      return n;
    });
    whSfx.snap();
  };

  // keyboard: letters of the hive, Backspace, Enter, Space shuffles; Japanese types romaji
  useEffect(() => {
    if (phase !== "play" || !hive) return;
    const on = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tgt = e.target as HTMLElement | null;
      if (tgt && (tgt.tagName === "INPUT" || tgt.tagName === "TEXTAREA")) return;
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        kbuf.current = "";
        del();
      } else if (e.key === " ") {
        e.preventDefault();
        shuffle();
      } else if (locale === "ko") {
        // 두벌식 keys type jamo; a key that types two (ㅐ = ㅏㅣ) adds both if the hive has them
        const j = keyEventJamo(e);
        if (j && Array.from(j).every((c) => hive.letters.includes(c))) {
          e.preventDefault();
          Array.from(j).forEach(add);
        }
      } else if (locale === "ja") {
        const r = romaji(kbuf.current, e.key);
        kbuf.current = r.buf;
        for (const k of r.out) {
          const big = norm(k, "ja");
          if (big && hive.letters.includes(big)) add(big);
        }
      } else if (e.key.length === 1) {
        const ch = norm(e.key, locale);
        if (ch && hive.letters.includes(ch)) add(ch);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  const teach = () => {
    if (!hive) return;
    teachesRef.current++;
    const h = hint(hive, found);
    const text = h ? t.hint(h.start, h.len) : t.noHint;
    setLesson(text);
    say("think", text);
  };

  const skin = (p: EndParts) => {
    const e = p.end;
    return (
      <div className={s.endCard}>
        <svg className={s.endComb} viewBox="0 0 120 104" aria-hidden="true">
          <polygon points={hexPts(60, 52, 48)} />
        </svg>
        <h2 className={s.endTitle}>{e.title}</h2>
        {e.body && <p className={s.endBody}>{e.body}</p>}
        <div className={s.endStats}>
          {e.cells.map((x) => (
            <span key={x.label}>
              <small>{x.label}</small>
              <b>{x.value}</b>
            </span>
          ))}
        </div>
        {mode === "daily" && <p className={s.endNote}>{t.newIn(...untilTomorrow())}</p>}
        {p.badges}
        <div className={s.endRewards}>{p.rewards}</div>
        {p.goal && <p className={s.endNote}>{p.goal}</p>}
        <button type="button" className={s.primary} onClick={e.primary.onClick} autoFocus>
          {e.primary.label}
        </button>
        <div className={s.endRow}>
          {p.share}
          {e.secondary && (
            <button type="button" className={s.ghost} onClick={e.secondary.onClick}>
              {e.secondary.label}
            </button>
          )}
        </div>
        {p.foot}
      </div>
    );
  };

  // ---- the hive drawing ----
  const R = 46, D = R * 1.76, C = 160;
  const spots = [[C, C], ...Array.from({ length: 6 }, (_, k) => [C + D * Math.cos(Math.PI / 2 + (Math.PI / 3) * k), C + D * Math.sin(Math.PI / 2 + (Math.PI / 3) * k)])];
  const comb = hive && (
    <svg className={s.hive} viewBox="0 0 320 320" role="group" aria-label={t.hiveLabel}>
      <defs>
        <radialGradient id="whGold" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffd45a" />
          <stop offset="1" stopColor="#e09400" />
        </radialGradient>
        <radialGradient id="whCream" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#f6e2b0" />
        </radialGradient>
      </defs>
      {spots.map(([x, y], k) => {
        const li = k === 0 ? 0 : order[k - 1];
        const ch = hive.letters[li];
        const centre = k === 0;
        return (
          <g
            key={k}
            className={s.cellG}
            data-centre={centre || undefined}
            data-down={pressed === k || undefined}
            role="button"
            tabIndex={0}
            aria-label={t.letter(ch, centre)}
            onPointerDown={(e) => {
              e.preventDefault();
              setPressed(k);
              add(ch);
            }}
            onPointerUp={() => setPressed(null)}
            onPointerLeave={() => setPressed(null)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                add(ch);
              }
            }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            <polygon points={hexPts(x, y, R * 0.95)} fill={centre ? "url(#whGold)" : "url(#whCream)"} />
            <text x={x} y={y + (locale === "ja" ? 13 : 14)} textAnchor="middle">
              {ch}
            </text>
          </g>
        );
      })}
    </svg>
  );

  const total = hive?.total ?? 0;
  const nextRank = hive && rank < RANKS.length - 1 ? rank + 1 : null;
  const shownWords = showAll ? found : found.slice(0, 8);

  const bar = (
    <div className={s.bar} data-gl-bar>
      <button type="button" className={s.iconBtn} onClick={phase === "play" ? peek.open : undefined} aria-label={t.menu} disabled={phase !== "play"}>
        {icon(<path d="M4 7h16M4 12h16M4 17h16" />)}
      </button>
      <HopChip className={s.hop} quiet />
      <div className={s.barTitle}>
        <b>{t.title}</b>
        {phase === "play" && <small>{mode === "daily" ? c.dailyTitle(dailyNumber()) : t.practice}</small>}
      </div>
      <AudioMenu locale={locale} className={s.iconBtn} noMusic />
      <DndEye locale={locale} className={s.iconBtn} />
      <button type="button" className={s.iconBtn} onClick={() => toggleFull(full, touch)} aria-label={full ? t.fullOff : t.fullOn}>
        {full ? icon(<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />) : icon(<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />)}
      </button>
    </div>
  );

  const soloSave = data ? store<Save>(KEY(locale, "solo", null)) : null;
  const menu = (
    <div className={s.menu}>
      <svg className={s.menuComb} viewBox="0 0 320 300" aria-hidden="true">
        {spots.map(([x, y], k) => (
          <polygon key={k} points={hexPts(x, y - 10, R * 0.95)} data-centre={k === 0 || undefined} />
        ))}
      </svg>
      <h2 className={s.menuTitle}>{t.title}</h2>
      <p className={s.tagline}>{t.tagline}</p>
      <ol className={s.rules}>
        {t.rules.map((r, k) => (
          <li key={k}>{r}</li>
        ))}
      </ol>
      <button type="button" className={s.dailyBtn} onClick={() => begin("daily")} data-done={dailyDone || undefined} disabled={!data}>
        <svg viewBox="0 0 120 104" aria-hidden="true">
          <polygon points={hexPts(60, 52, 48)} />
        </svg>
        <span>
          <b>{t.daily}</b>
          <small>{dailyDone ? t.dailyDone : c.dailyTitle(dailyNumber())}</small>
        </span>
      </button>
      <button type="button" className={s.primary} onClick={() => begin("solo", !soloSave)} disabled={!data}>
        {soloSave && soloSave.found.length ? t.resume : t.practice}
      </button>
      {soloSave && soloSave.found.length > 0 && (
        <button type="button" className={s.ghost} onClick={() => begin("solo", true)} disabled={!data}>
          {t.newHive}
        </button>
      )}
    </div>
  );

  return (
    <GameShell
      noMusic
      locale={locale}
      scene="wordhive"
      modes={[{ id: mode, label: mode === "daily" ? t.daily : t.practice }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      hopInside
      noAudio
      look={s.look}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={skin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" && hive ? { onClick: teach, disabled: false } : null}
    >
      <div ref={rootRef} className={s.root} data-phase={phase} data-gl-whole={full || undefined} style={full && fullH ? { height: fullH } : undefined}>
        <svg className={s.backComb} aria-hidden="true">
          <defs>
            <pattern id="whBg" width="78" height="90" patternUnits="userSpaceOnUse">
              <polygon points={hexPts(26, 22, 26)} />
              <polygon points={hexPts(65, 67, 26)} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#whBg)" />
        </svg>
        {bar}
        {peek.on && (
          <MenuLayer locale={locale} onClose={peek.close} onLeave={toMenu} className={s.peekLayer} belowPrev>
            {menu}
          </MenuLayer>
        )}
        {phase === "menu" || !hive ? (
          menu
        ) : (
          <div className={s.play}>
            <div className={s.rankRow}>
              <b className={s.score}>{score}</b>
              <div className={s.pips} role="img" aria-label={`${t.ranks[rank]}: ${score}`}>
                {RANKS.map((r, k) => (
                  <span key={k} data-on={k <= rank || undefined} style={{ left: `${r * 100}%` }} />
                ))}
                <i style={{ width: `${Math.min(100, (score / Math.max(1, total)) * 100)}%` }} />
              </div>
              <span className={s.rankName}>{t.ranks[rank]}</span>
            </div>
            {nextRank !== null && <p className={s.next}>{t.nextRank(t.ranks[nextRank], Math.max(0, pointsFor(hive, nextRank) - score))}</p>}
            <div className={s.found} data-all={showAll || undefined}>
              <span className={s.foundCount}>{t.found(found.length, hive.answers.length)}</span>
              <div className={s.chips}>
                {shownWords.map((w) => (
                  <span key={w} className={s.chip} data-pan={isPangram(hive, w) || undefined}>
                    {locale === "ko" ? fromJamo(w) : w}
                  </span>
                ))}
              </div>
              {found.length > 8 && (
                <button type="button" className={s.more} onClick={() => setShowAll((v) => !v)}>
                  {showAll ? t.hideAll : t.showAll}
                </button>
              )}
            </div>
            <div className={s.entry} data-shake={shake || undefined} aria-live="polite">
              {word.map((ch, k) => (
                <span key={k} data-centre={ch === hive.centre || undefined} data-off={!hive.letters.includes(ch) || undefined}>
                  {ch}
                </span>
              ))}
              <i className={s.caret} aria-hidden="true" />
              {toast && (
                <em key={toast.n} className={s.toast} data-kind={toast.kind} role="status">
                  {toast.text}
                </em>
              )}
            </div>
            <div className={s.hiveBox}>{comb}</div>
            {lesson && <p className={s.lesson}>{lesson}</p>}
            <div className={s.actions}>
              <button type="button" className={s.ghost} onClick={del} disabled={!word.length}>
                {t.del}
              </button>
              <button type="button" className={`${s.ghost} ${s.round}`} onClick={shuffle} aria-label={t.shuffle}>
                {icon(<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />)}
              </button>
              <button type="button" className={s.primary} onClick={submit} disabled={!word.length}>
                {t.enter}
              </button>
            </div>
          </div>
        )}
        <Particles ref={particles} />
      </div>
      {sideways && !turnHeld &&
        createPortal(
          <div className={s.turnCard} role="dialog" aria-label={t.turnTitle}>
            <svg viewBox="0 0 24 24" className={s.turnIcon} aria-hidden="true">
              <rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <b>{t.turnTitle}</b>
            <span>{t.turnSub}</span>
            <TurnExit locale={locale} />
          </div>,
          document.body,
        )}
    </GameShell>
  );
}
