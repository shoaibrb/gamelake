"use client";

/**
 * Word Chain (끝말잇기 / しりとり, "Hanji Scroll" from Shoaib's approved Korean set-2 mockup, 21 Nov 2026): say a word that starts
 * with the end of the word before (Korean with 두음법칙, Japanese in kana where ん loses), no repeats, 15 seconds a turn on the
 * incense stick. Modes: against Hops (Easy / Normal / Hard: his vocabulary grows, and Hard allows killer words nobody can
 * follow), 2–4 players on one device, online for 2–4 (the table judges every word, Hops fills empty seats at Normal, last one
 * standing wins: tables/src/plugins/wordchain.ts), and a Daily (one start word for everyone, chain alone for 60 seconds). The chain runs as
 * hanji cards tied with red string; the letter to start with is red. Own frame (Cozy kit). Typing goes into a real text box,
 * so every input method works (Korean and Japanese IMEs, phone keyboards).
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, hashSeed, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy } from "../shared/cozy/Cozy";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { WcState } from "../../../tables/src/plugins/wordchain";
import { DAILY_MS, TURN_MS, dailyStart, endOf, hopsWord, judge, loses, makeDict, normalize, pointsOf, startsFor, type Dict, type Level } from "./engine";
import { wcStrings } from "./strings";
import s from "./wordchain.module.css";

type Mode = Level | "local" | "daily" | "online";
/** A link in the chain: the word and who said it (-1 = Hops, 0… = a player). */
type Link = { w: string; by: number };
type Phase = "menu" | "play";
const PICK = "gl-wordchain-pick";
const PLAYERS = "gl-wordchain-players";
const dailyKey = () => `gl-wordchain-daily-${todayKey()}`;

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

const dictCache = new Map<Locale, Promise<Dict>>();
function loadDict(locale: Locale): Promise<Dict> {
  let p = dictCache.get(locale);
  if (!p) {
    p = import(`./words/${locale}.json`).then((m) => makeDict(locale, (m.default ?? m) as string[]));
    dictCache.set(locale, p);
  }
  return p;
}

export function WordChain({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const t = wcStrings[locale];
  const z = COZY[locale];
  const [dict, setDict] = useState<Dict | null>(null);
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [players, setPlayers] = useState(2);
  const [chain, setChain] = useState<Link[]>([]);
  /** Whose turn: -1 Hops, else a player index. `out` = players knocked out (same device). */
  const [turn, setTurn] = useState(0);
  const [out, setOut] = useState<number[]>([]);
  const [left, setLeft] = useState(TURN_MS);
  const [over, setOver] = useState(false);
  const [text, setText] = useState("");
  const [shake, setShake] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const ctl = useCozy();
  const stage = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const used = useRef(new Set<string>());
  const turnAt = useRef(0);
  const dailyAt = useRef(0);
  const recorded = useRef(false);
  const taught = useRef(false);
  const hopsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const composing = useRef(false);
  const started = useRef(false);
  /** Enter pressed while an input method was still composing: send once the composition ends. */
  const wantSend = useRef(false);
  const rand = useRef(Math.random);
  const level: Level = mode === "easy" || mode === "hard" ? mode : "medium";
  const online = mode === "online";
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);


  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);


  // ---- online --------------------------------------------------------------------------------
  const table = useTable({
    game: "wordchain",
    locale,
    onNoOpponent: () => {
      setPhase("play");
      started.current = true;
      begin("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "wordchain",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as WcState | undefined) : undefined;
  const me = view?.you ?? 0;
  /** The chain on screen: the table's online, else this page's. */
  /** The words' language: the table's online (a link can bring someone from a page in another language), else the page's. */
  const wl: Locale = online && tv ? tv.locale : locale;
  useEffect(() => {
    let live = true;
    setDict((d) => (d && d.lang === wl ? d : null));
    void loadDict(wl).then((d) => live && setDict(d));
    return () => {
      live = false;
    };
  }, [wl]);
  const keyOf = (w: string) => (wl === "ko" || wl === "ja" ? w : w.toLocaleLowerCase(wl));
  const tvChain = tv?.chain;
  const links: Link[] = useMemo(() => (online ? (tvChain ?? []) : chain), [online, tvChain, chain]);
  const myTurn = online && !!tv && view?.status === "playing" && table.phase === "live" && tv.winner === null && tv.turn === me;

  const nameOf = (by: number) => {
    if (online) return by === me ? t.you : round.nameOf(by) || t.player(by + 1);
    return by < 0 ? t.hops : mode === "local" ? t.player(by + 1) : t.you;
  };

  const clearHops = () => {
    if (hopsTimer.current) clearTimeout(hopsTimer.current);
    hopsTimer.current = null;
  };

  const begin = useCallback(
    (m: Mode, d: Dict | null = dict) => {
      clearHops();
      setMode(m);
      setEnd(null);
      setOver(false);
      setOut([]);
      setText("");
      setLesson(null);
      used.current = new Set();
      recorded.current = false;
      taught.current = false;
      turnAt.current = performance.now();
      setLeft(m === "daily" ? DAILY_MS : TURN_MS);
      if (m === "daily" && d) {
        const first = dailyStart(locale, d, hashSeed(`wordchain-${locale}-${todayKey()}`));
        used.current.add(keyOf(first));
        setChain([{ w: first, by: -2 }]);
        dailyAt.current = performance.now();
        store(dailyKey(), 1);
        setDailyDone(true);
        setTurn(0);
        say("happy", t.hop.daily);
      } else {
        setChain([]);
        setTurn(0);
        if (m !== "online") say("idle", m === "local" ? t.turnOf(t.player(1)) : t.hop.start);
      }
      setTimeout(() => input.current?.focus(), 60);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dict, locale, t, say],
  );

  useEffect(() => {
    setProfile(loadProfile());
    setDailyDone(!!store(dailyKey()));
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "local"].includes(saved)) setPick(saved);
    const n = store<number>(PLAYERS);
    if (n && n >= 2 && n <= 4) setPlayers(n);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      started.current = true;
      begin("online");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) {
      setPhase("play");
      setMode(store(dailyKey()) ? "medium" : "daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // a #daily link waits for the dictionary before it starts
  useEffect(() => {
    if (!dict || phase !== "play" || started.current) return;
    started.current = true;
    begin(mode, dict);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dict, phase]);

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // online: a new word clicks; someone going out gets Hops' line
  const seenLinks = useRef(0);
  const seenOut = useRef("");
  useEffect(() => {
    if (!online || !tv) return;
    if (tv.chain.length > seenLinks.current) {
      const w = tv.chain[tv.chain.length - 1];
      sfx.pop(Math.min(6, Array.from(w.w).length));
      if (w.by !== me) haptic(8);
    }
    seenLinks.current = tv.chain.length;
    const outKey = tv.last ? `${view?.round}:${tv.out.join()}` : "";
    if (tv.last && outKey !== seenOut.current && tv.winner === null) {
      const who = nameOf(tv.last.seat);
      say(tv.last.seat === me ? "lost" : "think", tv.last.why === "n" ? t.out.n(who, tv.last.w ?? "") : t.out[tv.last.why](who));
    }
    seenOut.current = outKey;
    if (myTurn) setTimeout(() => input.current?.focus(), 30);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv, view?.round]);

  const prev = links.length ? links[links.length - 1].w : null;
  const need = prev ? startsFor(wl, endOf(wl, prev)) : null;

  /** The game ends: `loser` broke the chain (-1 Hops, else a player), or the Daily's clock ran out. */
  const finish = useCallback(
    (why: "hops" | "time" | "gave" | "n" | "daily", loser: number, ch: Link[]) => {
      if (recorded.current) return;
      recorded.current = true;
      clearHops();
      setOver(true);
      const mine = ch.filter((l) => l.by >= 0);
      const pts = mine.reduce((a, l) => a + pointsOf(l.w), 0);
      const longest = mine.reduce((a, l) => (Array.from(l.w).length > Array.from(a).length ? l.w : a), "");
      const p = profile ?? loadProfile();
      const won = mode === "daily" ? mine.length > 0 : mode === "local" ? true : loser === -1;
      const r =
        mode === "local"
          ? null
          : recordGame(p, {
              won,
              score: pts,
              difficulty: `wordchain-${mode === "daily" ? "daily" : mode}`,
              daily: mode === "daily" ? todayKey() : null,
              ...(taught.current ? { practice: true } : {}),
            });
      if (r) setProfile({ ...p });
      if (won) {
        particles.current?.fireworks();
        sfx.win();
      } else sfx.boom();
      const last = ch.length ? ch[ch.length - 1].w : "";
      let title = t.gaveUp;
      let body = t.lostBody(last);
      if (mode === "daily") {
        title = t.dailyEnd;
        body = t.dailyBody(mine.length);
      } else if (why === "hops") {
        title = t.won;
        body = t.wonBody;
      } else if (why === "n") {
        title = t.nLose;
      } else if (why === "time") title = t.timeUp;
      if (mode === "local") {
        // the last one standing
        const alive = Array.from({ length: players }, (_, i) => i).filter((i) => i !== loser && !out.includes(i));
        if (alive.length === 1) title = t.winner(t.player(alive[0] + 1));
      }
      say(won ? "win" : "lost", title);
      setTimeout(
        () =>
          setEnd({
            result: won ? "won" : "lost",
            title,
            body,
            cells: [
              { label: t.words, value: String(mine.length) },
              { label: t.points, value: String(pts) },
              { label: t.longest, value: longest || "–" },
            ],
            xp: r?.xpGained ?? 0,
            hats: r?.newHats ?? [],
            leveled: r?.leveledUp ?? false,
            primary: { label: t.next, onClick: () => begin(mode === "daily" ? "medium" : mode) },
          }),
        650,
      );
    },
    [profile, mode, players, out, t, say, begin],
  );
  const finishRef = useRef(finish);
  finishRef.current = finish;

  /** Someone said a good word: add it and pass the turn. */
  const accept = useCallback(
    (w: string, by: number, ch: Link[]) => {
      const next = [...ch, { w, by }];
      used.current.add(keyOf(w));
      setChain(next);
      sfx.pop(Math.min(6, Array.from(w).length));
      if (loses(locale, w)) {
        finishRef.current("n", by, next);
        return;
      }
      if (mode === "daily") return;
      turnAt.current = performance.now();
      setLeft(TURN_MS);
      if (mode === "local") {
        let n = (by + 1) % players;
        while (out.includes(n)) n = (n + 1) % players;
        setTurn(n);
        say("idle", t.turnOf(t.player(n + 1)));
        return;
      }
      if (by >= 0) {
        setTurn(-1);
        say("think", t.hop.thinking);
        const delay = 700 + rand.current() * (level === "hard" ? 1400 : 1900);
        hopsTimer.current = setTimeout(() => {
          if (!dict) return;
          const hw = hopsWord(locale, dict, used.current, w, level, rand.current);
          if (!hw) {
            say("lost", t.hop.stumped);
            finishRef.current("hops", -1, next);
            return;
          }
          acceptRef.current(hw, -1, next);
          setTurn(0);
          say("happy", t.hop.nice[Math.floor(rand.current() * t.hop.nice.length)]);
          setTimeout(() => input.current?.focus(), 30);
        }, delay);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, mode, players, out, level, dict, t, say],
  );
  const acceptRef = useRef(accept);
  acceptRef.current = accept;

  const playing = phase === "play" && !!dict && !end && (online ? myTurn : !over && turn >= 0);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!playing || !dict || composing.current) return;
    const w = normalize(wl, text);
    if (!w) return;
    const usedNow = online ? new Set(links.map((l) => keyOf(l.w))) : used.current;
    const v = judge(wl, dict, usedNow, prev, w, mode === "local" || mode === "daily" || online ? "medium" : level);
    if (v !== "ok") {
      setShake((x) => x + 1);
      haptic([10, 30, 10]);
      sfx.tap();
      say("think", t.why[v]);
      return;
    }
    unlock();
    setText("");
    setLesson(null);
    if (online) {
      table.send({ t: "move", m: { word: w } });
      return;
    }
    accept(w, turn, chain);
  };

  // the incense stick: the turn's 15 seconds (the Daily's 60 for the whole chain)
  const turnEnds = online ? (view?.turnEnds ?? null) : null;
  useEffect(() => {
    if (!online || phase !== "play" || end) return;
    const id = setInterval(() => setLeft(turnEnds ? Math.max(0, table.local(turnEnds) - Date.now()) : TURN_MS), 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, end, turnEnds]);
  useEffect(() => {
    if (online || phase !== "play" || over || end || !dict) return;
    const id = setInterval(() => {
      if (mode === "daily") {
        const l = Math.max(0, DAILY_MS - (performance.now() - dailyAt.current));
        setLeft(l);
        if (l <= 0) finishRef.current("daily", 0, chain);
        return;
      }
      if (turn < 0) return;
      const l = Math.max(0, TURN_MS - (performance.now() - turnAt.current));
      setLeft(l);
      if (l > 0) return;
      if (mode === "local") {
        // that player is out; the last one standing wins
        const nowOut = [...out, turn];
        const alive = Array.from({ length: players }, (_, i) => i).filter((i) => !nowOut.includes(i));
        if (alive.length <= 1) {
          finishRef.current("time", turn, chain);
          return;
        }
        setOut(nowOut);
        let n = (turn + 1) % players;
        while (nowOut.includes(n)) n = (n + 1) % players;
        setTurn(n);
        turnAt.current = performance.now();
        say("lost", t.turnOf(t.player(n + 1)));
        return;
      }
      finishRef.current("time", turn, chain);
    }, 100);
    return () => clearInterval(id);
  }, [online, phase, over, end, dict, mode, turn, out, players, chain, say, t]);

  useEffect(
    () => () => {
      clearHops();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
    },
    [],
  );
  // keep the newest card in view
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, left: el.scrollWidth, behavior: "smooth" });
  }, [links.length]);

  const teach = () => {
    if (!dict || !playing || mode === "local" || online) return;
    unlock();
    const w = hopsWord(locale, dict, used.current, prev, "medium", rand.current);
    if (!w) return;
    taught.current = true;
    setLesson(t.teach(w));
    say("think", t.teach(w));
    sfx.flag();
  };

  const giveUp = () => {
    if (!playing) return;
    if (online) {
      table.send({ t: "move", m: { give: true } });
      return;
    }
    if (mode === "local") {
      // giving up on one device = running out of time at once
      turnAt.current = performance.now() - TURN_MS;
      return;
    }
    finishRef.current("gave", turn, chain);
  };

  const play = (m: Mode) => {
    unlock();
    if (online && m !== "online") table.leave();
    if (m === "online") {
      table.setProblem(null);
      setPhase("play");
      started.current = true;
      begin("online");
      return;
    }
    if (m === "daily" && store(dailyKey()) && !(mode === "daily" && !over)) {
      setPhase("play");
      started.current = true;
      begin("medium");
      say("think", z.dailyDone);
      return;
    }
    setPhase("play");
    started.current = !!dict;
    if (dict) begin(m);
    else setMode(m);
  };
  const choose = (m: Mode) => {
    setPick(m);
    store(PICK, m);
    sfx.tap();
  };
  const toMenu = () => {
    clearHops();
    if (online) table.leave();
    setPhase("menu");
  };
  useOnlineClose(toMenu);

  const modeLabel = mode === "daily" ? c.dailyTitle(dailyNumber()) : mode === "local" ? `${t.local} · ${t.players(players)}` : online ? o.online : t[mode];
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        extra: () => (
          <p className={s.endChain}>
            {links.slice(-10).map((l, i) => (
              <span key={i} data-hops={(online ? l.by !== me : l.by === -1) || undefined}>
                {l.w}
              </span>
            ))}
          </p>
        ),
      }),
    [modeLabel, links, online, me],
  );
  const total = mode === "daily" ? DAILY_MS : TURN_MS;
  const whoseTurn = online ? (tv && tv.winner === null ? nameOf(tv.turn) : "") : turn < 0 ? t.hops : nameOf(turn);
  const prompt = need ? t.startWith(need[0], need[1]) : t.anyWord;

  return (
    <GameShell
      locale={locale}
      scene="wordchain"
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
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" && mode !== "local" && !online ? { onClick: teach, disabled: !playing } : null}
      overlay={online && phase === "play" && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="wordchain" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? toMenu : undefined}
          ctl={ctl}
          stats={
            phase === "play" ? (
              <>
                <CozyStat label={t.words} value={links.filter((l) => (online ? l.by === me : l.by >= 0)).length} />
                <CozyStat label={t.time} value={Math.ceil(left / 1000)} />
              </>
            ) : undefined
          }
        />
        {phase === "menu" ? (
          <div className={cz.body}>
            <CozyStart
              locale={locale}
              kicker={pick === "local" ? t.local : t[pick === "daily" || pick === "online" ? "medium" : pick]}
              title={t.title}
              blurb={t.help}
              hero={
                <div className={s.hero} aria-hidden="true">
                  {(locale === "ko" ? ["사과", "과자", "자동차"] : locale === "ja" ? ["りんご", "ごりら", "らっぱ"] : ["apple", "eagle", "earth"]).map((w, i) => (
                    <span key={w} className={s.card} style={{ "--tilt": `${(i - 1) * 4}deg` } as CSSProperties}>
                      <b>{w}</b>
                    </span>
                  ))}
                </div>
              }
              diffs={[
                { id: "easy", label: t.easy, sub: t.easySub },
                { id: "medium", label: t.medium, sub: t.mediumSub },
                { id: "hard", label: t.hard, sub: t.hardSub },
              ]}
              diff={pick === "local" ? undefined : pick}
              onDiff={(id) => choose(id as Mode)}
              extra={
                <div className={s.localRow}>
                  <span>{t.local}</span>
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={s.seat}
                      data-on={(pick === "local" && players === n) || undefined}
                      onClick={() => {
                        setPlayers(n);
                        store(PLAYERS, n);
                        choose("local");
                      }}
                    >
                      {t.players(n)}
                    </button>
                  ))}
                </div>
              }
              cards={[
                {
                  id: "daily",
                  icon: <Icon d={ICONS.cal} />,
                  title: z.daily,
                  sub: t.dailySub,
                  badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`,
                  onClick: () => play("daily"),
                },
                ...(onlineMode(table, embedded, "online", o.online).length
                  ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: o.online, sub: t.onlineSub, badge: "2–4", onClick: () => play("online") }]
                  : []),
              ]}
              onPlay={() => play(pick)}
            />
          </div>
        ) : (
          <>
            <div className={`${cz.body} ${s.field}`}>
              <div className={s.stick} aria-hidden="true">
                <i style={{ width: `${(left / total) * 100}%` }} data-low={left < 5000 || undefined} />
              </div>
              <div ref={list} className={s.chain} aria-live="polite">
                {links.map((l, i) => {
                  const chars = Array.from(l.w);
                  const lastIdx = (() => {
                    if (wl !== "ja") return chars.length - 1;
                    let k = chars.length - 1;
                    while (k > 0 && chars[k] === "ー") k--;
                    return k;
                  })();
                  return (
                    <div key={i} className={s.card} data-hops={(online ? l.by !== me : l.by === -1) || undefined} data-start={l.by === -2 || undefined}>
                      <small>{l.by === -2 ? "" : nameOf(l.by)}</small>
                      <b>
                        {chars.map((ch, k) => (
                          <span key={k} data-end={(i === links.length - 1 && k === lastIdx) || undefined}>
                            {ch}
                          </span>
                        ))}
                      </b>
                      {l.by >= -1 && <i className={s.seal}>{pointsOf(l.w)}</i>}
                    </div>
                  );
                })}
                {!links.length && <p className={s.empty}>{t.anyWord}</p>}
              </div>
            </div>
            <div className={cz.dock}>
              {online && <OnlineBar table={table} locale={locale} />}
              <form ref={formRef} className={s.form} onSubmit={submit} data-shake={shake % 2 || undefined} key={shake}>
                <span className={s.who}>{!online && turn < 0 ? t.hop.thinking : whoseTurn}</span>
                <input
                  ref={input}
                  className={s.input}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onCompositionStart={() => (composing.current = true)}
                  onCompositionEnd={(e) => {
                    composing.current = false;
                    setText((e.target as HTMLInputElement).value);
                    if (wantSend.current) {
                      wantSend.current = false;
                      setTimeout(() => formRef.current?.requestSubmit(), 0);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.nativeEvent.isComposing || composing.current)) wantSend.current = true;
                  }}
                  placeholder={prompt}
                  aria-label={prompt}
                  disabled={!playing}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="send"
                  lang={wl}
                />
                <button type="submit" className={s.send} disabled={!playing || !text.trim()}>
                  {t.send}
                </button>
              </form>
              <div className={s.under}>
                <span>{t.typeHint}</span>
                {playing && mode !== "daily" && (
                  <button type="button" className={s.give} onClick={giveUp}>
                    {t.giveUp}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
