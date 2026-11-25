"use client";

/**
 * Typing Practice (타자연습, Shoaib approved the "Study Desk" mockup, 21 Nov 2026): the line to type sits on a sheet of
 * paper, the player types into a real text box under it (so every input method works: Korean IME, Japanese romaji or
 * kana, phones' own keyboards) and each character turns green or red. On computers a keyboard map under the paper lights
 * the next key, with a coloured edge for the finger that presses it. Kinds: key positions, words, short sentences, long
 * passages; a Daily of five sentences (the same for everyone reading that language) and an online Challenge.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type CompositionEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, mulberry32, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { peekPlayLink } from "../shared/playLink";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { unlock } from "../shared/sfx";
import { tySfx } from "./audio";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, RaceCountdown, RaceStrip, useRaceClock, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  BOARD_ACC,
  MAX_KPM,
  DAILY_RUN,
  RACE_RUN,
  SHORT_RUN,
  dailyPicks,
  hangulKeys,
  keyLines,
  keystrokes,
  kpm,
  marks,
  normalize,
  passageLines,
  pickN,
  shown,
  starsOf,
  toRomaji,
  typedTarget,
  wordStarts,
  wordLines,
  type Item,
  type Kind,
  type Texts,
} from "./engine";
import { LAYOUTS, fingerOf, nextKey } from "./layouts";
import { typingStrings } from "./strings";
import s from "./typing.module.css";

type Mode = Kind | "daily" | "race";
const PICK = "gl-typing-pick";
const bestKey = (l: Locale, k: Mode) => `gl-typing-best-${l}-${k === "race" ? "short" : k}`;
const dailyKey = (l: Locale) => `gl-typing-daily-${l}-${todayKey()}`;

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

/** What one finished line adds up to. */
type LineDone = { keys: number; ms: number };

/** Lines are short on phones so the whole line fits the paper. */
const lineWidth = (locale: Locale, narrow: boolean) => (locale === "ko" ? (narrow ? 16 : 26) : narrow ? 26 : 44);

export function Typing({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = typingStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const ja = locale === "ja";
  const [mode, setMode] = useState<Mode>("short");
  const race = mode === "race";
  const kind: Kind = mode === "daily" || mode === "race" ? "short" : mode;
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [pick, setPick] = useState<Kind>("short");
  const [texts, setTexts] = useState<Texts | null>(null);
  const [words, setWords] = useState<string[] | null>(null);
  const [lines, setLines] = useState<Item[]>([]);
  const [li, setLi] = useState(0);
  const [value, setValue] = useState("");
  const [composing, setComposing] = useState(false);
  const compFrom = useRef(Infinity);
  const [done, setDone] = useState<LineDone[]>([]);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hopStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [now, setNow] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [keyboard, setKeyboard] = useState(true);
  const [dailyDone, setDailyDone] = useState(false);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const input = useRef<HTMLInputElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  /** When the first key of the run was typed (performance.now()), 0 = not yet; and when the current line began. */
  const t0 = useRef(0);
  const lineAt = useRef(0);
  /** Characters typed so far on this line (how many were judged), all judged, the wrong ones, and which target letters. */
  const judged = useRef(0);
  const inputs = useRef(0);
  const misses = useRef(0);
  const missed = useRef<Record<string, number>>({});
  const recorded = useRef(false);
  const raceRound = useRef(0);
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // the language's texts and words come in their own small files
  useEffect(() => {
    let on = true;
    void import(`./text/${locale}`).then((m: { texts: Texts }) => on && setTexts(m.texts));
    void import(`./words/${locale}.json`).then((m: { default: string[] }) => on && setWords(m.default));
    return () => {
      on = false;
    };
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const set = () => {
      setNarrow(mq.matches);
      setKeyboard(fine.matches);
    };
    set();
    mq.addEventListener("change", set);
    fine.addEventListener("change", set);
    return () => {
      mq.removeEventListener("change", set);
      fine.removeEventListener("change", set);
    };
  }, []);

  /** The lines of a run. Race and Daily pick the same sentences for everyone (by seed / by day). */
  const makeLines = useCallback(
    (m: Mode, seed?: number): Item[] => {
      if (!texts || !words) return [];
      const rand = mulberry32(seed ?? Math.floor(Math.random() * 2 ** 31));
      const w = lineWidth(locale, narrow);
      if (m === "daily") return dailyPicks(locale, todayKey(), texts.short.length).map((i) => texts.short[i]);
      if (m === "race") return pickN(texts.short.length, RACE_RUN, rand).map((i) => texts.short[i]);
      if (m === "short") return pickN(texts.short.length, SHORT_RUN, rand).map((i) => texts.short[i]);
      if (m === "words") return wordLines(words, rand, 6, locale === "ko" || ja ? Math.round(w * 0.7) : w);
      if (m === "keys") return keyLines(LAYOUTS[locale].rows, rand, locale === "ko");
      const p = texts.long[Math.floor(rand() * texts.long.length)];
      return passageLines(p, w);
    },
    [texts, words, locale, narrow, ja],
  );

  const resetRun = () => {
    t0.current = 0;
    judged.current = 0;
    inputs.current = 0;
    misses.current = 0;
    missed.current = {};
    recorded.current = false;
    setLi(0);
    setValue("");
    setDone([]);
    setComposing(false);
    compFrom.current = Infinity;
  };

  const begin = useCallback(
    (m: Mode, seed?: number) => {
      setMode(m);
      setEnd(null);
      setRaceEnd(null);
      resetRun();
      setLines(m === "race" && seed === undefined ? [] : makeLines(m, seed));
      if (m === "daily") {
        // one go a day: starting it counts
        store(dailyKey(locale), 1);
        setDailyDone(true);
      }
      say("idle", m === "race" ? t.raceIntro : m === "daily" ? c.dailyTitle(dailyNumber()) : t.hopStart);
      setTimeout(() => input.current?.focus(), 60);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [makeLines, say, t, c, locale],
  );
  const beginRef = useRef(begin);
  beginRef.current = begin;

  // ---- the numbers ------------------------------------------------------------------------------------------------
  const target = lines[li] ? typedTarget(locale, lines[li], kind) : "";
  const norm = normalize(locale, value, kind);
  /** Keys of the characters typed right on this line so far. */
  const lineKeys = (typed: string) => {
    const tg = Array.from(target);
    let k = 0;
    Array.from(typed).forEach((ch, i) => {
      if (tg[i] === ch) k += kind === "keys" ? 1 : keystrokes(locale, ch);
    });
    return k;
  };
  const doneKeys = done.reduce((a, d) => a + d.keys, 0);
  const elapsed = t0.current ? (end || raceEnd ? (done.length ? done.reduce((a, d) => a + d.ms, 0) : 0) : now - t0.current) : 0;
  const speedNow = shown(locale, kpm(doneKeys + (end ? 0 : lineKeys(norm.text)), Math.max(elapsed, 1)));
  const acc = inputs.current ? (inputs.current - misses.current) / inputs.current : 1;

  // a ticking clock while typing
  useEffect(() => {
    if (phase !== "play" || end || raceEnd) return;
    const id = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(id);
  }, [phase, end, raceEnd]);

  // ---- online Challenge: the same three sentences for both -------------------------------------------------------
  const table = useTable({
    game: "typing",
    locale,
    onNoOpponent: () => {
      beginRef.current("short");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) tySfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "typing",
    active: race,
    profile,
    setProfile,
    setEnd: setRaceEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const raceLive = race && round.live && !clock.counting;
  useEffect(() => {
    if (!race || !racePub || !view || !texts || view.round === raceRound.current) return;
    raceRound.current = view.round;
    resetRun();
    const ls = makeLines("race", racePub.seed);
    const have = (view.race?.mine as { n?: number } | undefined)?.n ?? 0;
    setLines(ls);
    setLi(Math.min(have, ls.length - 1));
    say("think", o.getReady);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [race, view?.round, racePub, texts]);
  useEffect(() => {
    if (race && table.phase !== "live" && raceRound.current !== 0) beginRef.current("race");
  }, [race, table.phase]);
  const wasCounting = useRef(false);
  useEffect(() => {
    if (wasCounting.current && !clock.counting && race && view?.status === "playing") {
      say("happy", o.go);
      tySfx.flag();
      input.current?.focus();
    }
    wasCounting.current = clock.counting;
  }, [clock.counting, race, view?.status, say, o.go]);

  // ---- finishing ------------------------------------------------------------------------------------------------------
  const finish = useCallback(
    (all: LineDone[]) => {
      if (recorded.current) return;
      recorded.current = true;
      const keys = all.reduce((a, d) => a + d.keys, 0);
      const ms = all.reduce((a, d) => a + d.ms, 0);
      const k = kpm(keys, ms);
      const a = inputs.current ? (inputs.current - misses.current) / inputs.current : 1;
      const sp = shown(locale, k);
      const p = profile ?? loadProfile();
      // boards: Short sentences and the Daily, at 95% accuracy or better (keystrokes a minute in every language)
      const onBoard = (mode === "short" || mode === "daily") && a >= BOARD_ACC && k > 0 && k <= MAX_KPM;
      const r = recordGame(p, {
        won: true,
        score: Math.min(k, MAX_KPM),
        difficulty: `typing-${mode === "daily" ? "daily" : "solo"}`,
        daily: mode === "daily" ? todayKey() : null,
        ...(onBoard ? {} : { practice: true }),
      });
      setProfile({ ...p });
      const prev = store<number>(bestKey(locale, mode)) ?? 0;
      if (sp > prev) store(bestKey(locale, mode), sp);
      const stars = starsOf(locale, k, a);
      if (stars >= 2) particles.current?.fireworks();
      tySfx.win();
      say(stars === 3 ? "win" : "happy", t.hopGood);
      const top = Object.entries(missed.current)
        .sort((x, y) => y[1] - x[1])
        .slice(0, 3)
        .map(([ch]) => (ch === " " ? "␣" : ch));
      const secs = Math.round(ms / 1000);
      setEnd({
        result: "won",
        title: `${sp} ${t.unit}`,
        body: top.length ? `${t.missed}: ${top.join(" ")}` : t.done.replace("{n}", String(all.length)),
        stars,
        cells: [
          { label: t.best, value: `${Math.max(prev, sp)}` },
          { label: t.acc, value: `${Math.round(a * 100)}%` },
          { label: t.time, value: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` },
        ],
        xp: r?.xpGained ?? 0,
        hats: r?.newHats ?? [],
        leveled: r?.leveledUp ?? false,
        newBest: sp > prev && prev > 0,
        primary: { label: c.playAgain, onClick: () => begin(mode === "daily" ? "short" : mode) },
        secondary: { label: z.menu, onClick: () => setPhase("menu") },
      });
    },
    [profile, mode, locale, say, t, c, z, begin],
  );

  /** A line is typed (all its characters): count it and move on. */
  const lineDone = (typed: string) => {
    const at = performance.now();
    const d: LineDone = { keys: lineKeys(typed), ms: at - (lineAt.current || t0.current || at) };
    lineAt.current = at;
    const all = [...done, d];
    setDone(all);
    judged.current = 0;
    setValue("");
    if (race) table.send({ t: "race", d: { n: all.length } });
    if (li + 1 >= lines.length) {
      if (!race) finish(all);
      else say("happy", t.hopGood);
      return;
    }
    setLi(li + 1);
    tySfx.pop(2);
    if (Math.random() < 0.3) say("happy", t.hopLine);
  };

  /** Judge whatever became final since last time, and finish the line when it's all there. */
  const judge = (raw: string, comp: boolean) => {
    if (!target || (race && !raceLive)) return;
    const n = normalize(locale, raw, kind);
    const typed = Array.from(n.text);
    const tg = Array.from(target);
    if (!t0.current && raw) {
      t0.current = performance.now();
      lineAt.current = t0.current;
      setNow(t0.current);
    }
    const upto = comp ? Math.min(typed.length, compFrom.current) : typed.length;
    for (let i = judged.current; i < Math.min(upto, tg.length); i++) {
      inputs.current++;
      if (typed[i] !== tg[i]) {
        misses.current++;
        missed.current[tg[i]] = (missed.current[tg[i]] ?? 0) + 1;
        if (misses.current % 4 === 1) say("nervous", t.hopTypo);
        tySfx.tap();
      }
    }
    judged.current = Math.min(upto, tg.length);
    // a lone "n" at the end of a Japanese line is ん
    const pendOk = !n.pending || (n.pending === "n" && tg[tg.length - 1] === "ん" && typed.length === tg.length - 1);
    if (!comp && pendOk && typed.length + (n.pending === "n" && pendOk ? 1 : 0) >= tg.length) lineDone(n.pending === "n" ? n.text + "ん" : n.text);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    // a space typed right after the last line ended is not part of the next one
    setValue(v === " " && !judged.current ? "" : v);
    const native = e.nativeEvent as InputEvent;
    if (!native.isComposing && !composing) judge(v, false);
    else judge(v, true);
  };
  const onCompStart = () => {
    setComposing(true);
    compFrom.current = Array.from(normalize(locale, input.current?.value.slice(0, input.current.selectionStart ?? undefined) ?? "", kind).text).length;
  };
  const onCompEnd = (e: CompositionEvent<HTMLInputElement>) => {
    setComposing(false);
    compFrom.current = Infinity;
    const v = e.currentTarget.value;
    setValue(v);
    judge(v, false);
  };

  // ---- start up ---------------------------------------------------------------------------------------------------
  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey(locale)));
    const saved = store<Kind>(PICK);
    if (saved === "keys" || saved === "words" || saved === "short" || saved === "long") setPick(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const started = useRef(false);
  useEffect(() => {
    if (started.current || !texts || !words) return;
    started.current = true;
    const deep = takeDailyLink();
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("race");
      void table.join(code.toUpperCase());
    } else if (deep) {
      setPhase("play");
      begin(store(dailyKey(locale)) ? "short" : "daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texts, words]);

  const play = (m: Mode) => {
    unlock();
    setPhase("play");
    if (m === "daily" && store(dailyKey(locale))) {
      begin("short");
      say("think", z.dailyDone);
      return;
    }
    begin(m);
  };
  const toMenu = () => {
    if (race) table.leave();
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded || !texts) return;
    if (peekPlayLink()) play("race");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available, texts]);

  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: mode === "daily" ? c.dailyTitle(dailyNumber()) : race ? o.race : t[kind],
        extra: () =>
          done.length > 1 ? (
            <svg className={s.spark} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
              <polyline
                points={(() => {
                  const sp = done.map((d) => kpm(d.keys, d.ms));
                  const hi = Math.max(...sp, 1);
                  return sp.map((v, i) => `${(i / (sp.length - 1)) * 100},${28 - (v / hi) * 24}`).join(" ");
                })()}
              />
            </svg>
          ) : null,
      }),
    [mode, race, kind, done, c, o.race, t],
  );

  // ---- what the paper and the keyboard show ------------------------------------------------------------------------
  const mk = marks(target, norm.text, composing ? compFrom.current : Infinity);
  const tgChars = Array.from(target);
  const gaps = lines[li] ? wordStarts(locale, lines[li], kind) : new Set<number>();
  /** The next key: Korean counts the jamo of the syllable being composed, Japanese the romaji letters already typed. */
  const next = useMemo(() => {
    if (!target) return null;
    const typed = Array.from(norm.text);
    if (locale === "ko" && kind !== "keys") {
      const at = composing && typed.length ? typed.length - 1 : typed.length;
      const cur = composing && typed.length ? typed[typed.length - 1] : "";
      const curKeys = cur >= "가" && cur <= "힣" ? hangulKeys(cur).length : cur ? 1 : 0;
      const want = tgChars[at] ? hangulKeys(tgChars[at]).length : 0;
      if (curKeys >= want) return nextKey(locale, tgChars.slice(at + 1).join(""));
      return nextKey(locale, tgChars.slice(at).join(""), curKeys);
    }
    if (ja && kind !== "keys") {
      const r = toRomaji(tgChars.slice(typed.length).join(""));
      const k = r[norm.pending.length];
      return k ? ([k, false] as [string, boolean]) : null;
    }
    const ch = tgChars[typed.length];
    return ch === undefined ? null : nextKey(locale === "ja" ? "en" : locale, ch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, value, composing, kind, locale]);

  const raceOk = onlineMode(table, embedded, "race", o.race).length > 0;
  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : race ? o.race : t[kind];
  const hidePaper = race && (clock.counting || table.phase !== "live");
  const secs = Math.round(elapsed / 1000);
  const best = store<number>(bestKey(locale, pick)) ?? 0;
  const lay = LAYOUTS[locale];
  const keyName = (k: string) => (k === ";" ? ";" : k.toLocaleUpperCase(locale === "tr" ? "tr" : "en"));
  const kindArt = { keys: locale === "ko" ? "ㄱ" : "F", words: locale === "ko" ? "가" : ja ? "あ" : "Aa", short: locale === "ko" ? "글" : ja ? "文" : "¶", long: locale === "ko" ? "책" : ja ? "章" : "≡" };

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={`${t.best} ${best ? `${best} ${t.unit}` : "–"}`}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          <span className={s.heroLine}>
            <i data-m="ok">{locale === "ko" ? "천 리 길도" : ja ? "千里の道も" : "Practice"}</i>
            <i className={s.caret} />
            <i data-m="todo">{locale === "ko" ? " 한 걸음부터." : ja ? "一歩から。" : " makes perfect."}</i>
          </span>
        </div>
      }
      diffLabel={t.kindLabel}
      diffs={(["keys", "words", "short", "long"] as const).map((k) => ({
        id: k,
        label: t[k],
        sub: k === "keys" && !keyboard ? t.keyboardOnly : t[`${k}Sub` as "keysSub"],
        art: <span className={s.kindArt}>{kindArt[k]}</span>,
      }))}
      diff={pick}
      onDiff={(id) => {
        setPick(id as Kind);
        store(PICK, id);
        tySfx.tap();
      }}
      cards={[
        { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => play("daily") },
        ...(raceOk ? [{ id: "race", icon: <Icon d={ICONS.users} />, title: z.challenge, sub: t.raceIntro, badge: z.online, onClick: () => play("race") }] : []),
      ]}
      onPlay={() => play(pick)}
    />
  );

  return (
    <GameShell
      noMusic
      locale={locale}
      scene="typing"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={race ? raceEnd : end}
      endSkin={endSkin}
      help={race ? t.raceHelp : t.help}
      overlay={
        phase === "play" && race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="typing" look={cz.online} />
          ) : (
            <RaceCountdown table={table} locale={locale} game="typing" />
          )
        ) : undefined
      }
      lesson={null}
      teach={!race && phase === "play" ? { onClick: () => say("think", t.teach), disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          noMusic
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${modeLabel} · ${Math.min(li + 1, lines.length || 1)}/${lines.length || 1}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" || !texts ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div className={cz.body}>
              <div className={s.desk} style={hidePaper ? { filter: "blur(8px)" } : undefined}>
                <div className={s.meters}>
                  <div>
                    {t.speed}
                    <b>
                      {speedNow}
                      <small> {t.unit}</small>
                    </b>
                  </div>
                  <div>
                    {t.acc}
                    <b>{Math.round(acc * 100)}%</b>
                  </div>
                  <div>
                    {t.time}
                    <b>{`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`}</b>
                  </div>
                </div>
                <div className={s.paper} onClick={() => input.current?.focus()}>
                  {ja && kind !== "keys" && lines[li]?.r && <div className={s.kanji}>{lines[li].t}</div>}
                  <div className={s.line} lang={locale} data-kind={kind}>
                    {tgChars.map((ch, i) => (
                      <span key={i} data-m={mk[i]} data-gap={gaps.has(i) || undefined} data-cur={i === Array.from(norm.text).length || undefined}>
                        {ch === " " && mk[i] === "bad" ? "·" : ch}
                      </span>
                    ))}
                    {Array.from(norm.text).length >= tgChars.length && <span data-cur="" />}
                  </div>
                  <input
                    ref={input}
                    className={s.input}
                    value={value}
                    onChange={onChange}
                    onCompositionStart={onCompStart}
                    onCompositionEnd={onCompEnd}
                    // the line has to be typed, not pasted
                    onPaste={(e) => e.preventDefault()}
                    onDrop={(e) => e.preventDefault()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !composing) e.preventDefault();
                    }}
                    disabled={!!end || (race && !raceLive)}
                    placeholder={t.typeHere}
                    aria-label={t.typeHere}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    lang={locale}
                  />
                  {!t0.current && <p className={s.hint}>{t.startHint}</p>}
                  {lines[li + 1] && (
                    <p className={s.next}>
                      {t.next} {lines[li + 1].t}
                    </p>
                  )}
                </div>
                {keyboard && (
                  <div className={s.kb} aria-hidden="true">
                    {lay.rows.map((row, r) => (
                      <div key={r} className={s.kr}>
                        {row.map((k, ci) => (
                          <span key={k} className={s.k} data-f={fingerOf(row, ci)} data-next={next?.[0] === k || undefined}>
                            {keyName(k)}
                          </span>
                        ))}
                      </div>
                    ))}
                    <div className={s.kr}>
                      <span className={s.k} data-shift data-next={next?.[1] || undefined}>
                        ⇧
                      </span>
                      <span className={`${s.k} ${s.space}`} data-next={next?.[0] === " " || undefined} />
                      <span className={s.k} data-shift data-next={next?.[1] || undefined}>
                        ⇧
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {race && (
              <div className={cz.dock}>
                <div className={s.raceBox}>
                  <RaceStrip table={table} locale={locale} />
                  <OnlineBar table={table} locale={locale} showTurn={false} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {race && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

