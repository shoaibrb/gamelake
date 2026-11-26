"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink, todayKey } from "../shared/dailies";
import { gameName } from "@/lib/gameNames";
import { dailyNumber } from "../minesweeper/engine";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  bandOf,
  bestPack,
  cardsOf,
  COUNT,
  DAILY_COUNT,
  dailyRounds,
  pickLine,
  pickRounds,
  talkAbout,
  PACKS,
  type Card,
  type PackChoice,
  type Round,
} from "./engine";
import { loadSeen, saveSeen } from "./seen";
import { GuessResults } from "./GuessResults";
import { totStrings, type TotStrings } from "./strings";
import s from "../couples/couples.module.css";
import { useVelvet, VelvetRoot, VelvetTitle, VGroup, VChoice, velvetEnd, velvetCss } from "../shared/velvet/Velvet";
import { VSTEPS } from "../shared/velvet/steps";

type Mode = "same" | "daily" | "online";
type Side = 0 | 1;
type Phase = "pick" | "guess" | "pass" | "reveal";
type Local = {
  rounds: Round[];
  i: number;
  who: Side;
  phase: Phase;
  picks: [number[], number[]];
  guesses: [number[], number[]];
  daily: string | null;
};

const rnd = Math.random;
const dailyKeyOf = (day: string) => `gl-tot-daily-${day}`;

function Heart({ fill }: { fill: "full" | "half" | "none" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z"
        fill={fill === "full" ? "#FF7AA2" : fill === "half" ? "#FFC2D6" : "none"}
        stroke={fill === "none" ? "#4B6C78" : "#FF7AA2"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** The two cards of a question. `chips`: who picked what, on the reveal. */
function Pair({
  cards,
  mine,
  onPick,
  locked,
  chips,
}: {
  cards: [Card, Card];
  mine: number | null;
  onPick?: (side: Side) => void;
  locked?: boolean;
  chips?: (side: Side) => { text: string; guess?: boolean }[];
}) {
  return (
    <div className={s.pair}>
      {cards.map((c, k) => {
        const on = mine === c.side;
        return (
          <button
            key={k}
            type="button"
            className={`${s.card} ${k === 0 ? s.cream : s.teal} ${on ? s.on : ""} ${mine !== null && !on && !chips ? s.dim : ""}`}
            onClick={() => onPick?.(c.side)}
            disabled={locked || !onPick}
            aria-pressed={onPick ? on : undefined}
          >
            <span className={s.tag}>{k === 0 ? "A" : "B"}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.pic} src={`/tot/${c.pic}.svg`} alt="" width={92} height={92} draggable={false} />
            <span className={s.label}>{c.text}</span>
            <span className={s.chips}>
              {chips?.(c.side).map((ch, n) => (
                <span key={n} className={`${s.chip} ${ch.guess ? s.guess : ""}`}>
                  {ch.text}
                </span>
              ))}
            </span>
          </button>
        );
      })}
      <span className={s.or} aria-hidden="true">
        or
      </span>
    </div>
  );
}

const sideCard = (cards: [Card, Card], side: number) => cards.find((c) => c.side === side)!;

export function ThisOrThat({ locale }: { locale: Locale }) {
  const vel = useVelvet("thisorthat");
  const t = totStrings[locale];
  const c = chrome(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("same");
  const [pack, setPack] = useState<PackChoice>("mix");
  const [count, setCount] = useState(8);
  const [g, setG] = useState<Local | null>(null);
  const [sel, setSel] = useState<Side | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(t.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState<{ c: number; n: number } | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lines = useRef<Record<string, number[]>>({});

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  /** A line from `pool` that wasn't just used. */
  const line = (key: string, pool: string[]) => {
    const seen = (lines.current[key] ??= []);
    const { line: l, i } = pickLine(pool, rnd, seen.slice(-Math.max(1, pool.length - 2)));
    seen.push(i);
    return l;
  };

  const table = useTable({
    game: "thisorthat",
    locale,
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
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) {
      toMode("daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const readDaily = (day: string) => {
    try {
      const raw = localStorage.getItem(dailyKeyOf(day));
      return raw ? (JSON.parse(raw) as { c: number; n: number }) : null;
    } catch {
      return null;
    }
  };
  useEffect(() => {
    setDailyDone(readDaily(todayKey()));
  }, []);

  /* ---------------- how a finished game is told ---------------- */
  const endCardFor = useCallback(
    (
      rounds: Round[],
      picks: [number[], number[]],
      guesses: [number[], number[]],
      names: [string, string],
      daily: string | null,
      extraCard: Partial<EndCard> = {},
    ): Omit<EndCard, "primary" | "secondary" | "xp" | "hats" | "leveled"> => {
      const n = rounds.length;
      const right = [0, 1].map((p) => guesses[p].filter((gv, j) => gv === picks[1 - p][j]).length);
      const correct = right[0] + right[1];
      const same = rounds.map((_, j) => picks[0][j] === picks[1][j]);
      const sameN = same.filter(Boolean).length;
      const band = bandOf(correct, 2 * n);
      const { line: l } = pickLine(t.bands[band], rnd, []);
      const warm = band === "mid" || band === "low";
      let extra = "";
      if (warm) {
        const k = talkAbout(rounds, picks, guesses);
        if (k !== null) {
          const cs = cardsOf(locale, rounds[k].id);
          extra = ` ${t.worthLine(sideCard(cs, picks[0][k]).text, sideCard(cs, picks[1][k]).text)}`;
        }
      } else {
        const b = bestPack(rounds, same);
        if (b) extra = ` ${t.bestLine(t.packNames[b.pack], b.all)}`;
      }
      return {
        result: "won",
        title: daily ? `${t.dailyTitle(dailyNumber(daily))} · ${l[0]}` : l[0],
        body: `${l[1]}${extra}`,
        cells: [
          { label: t.scoreLabel, value: `${correct} / ${2 * n}` },
          { label: t.matchLabel, value: `${sameN} / ${n}` },
        ],
        share: daily ? t.dailyShare(dailyNumber(daily), Math.round((correct / (2 * n)) * n), n) : undefined,
        ...extraCard,
      };
      void names;
    },
    [locale, t],
  );

  /* ---------------- same phone & daily ---------------- */
  const start = (m: Mode) => {
    unlock();
    setEnd(null);
    setSel(null);
    let rounds: Round[];
    let daily: string | null = null;
    if (m === "daily") {
      daily = todayKey();
      rounds = dailyRounds(daily);
    } else rounds = pickRounds(pack, count, rnd, loadSeen());
    saveSeen(rounds.map((r) => r.id));
    setG({ rounds, i: 0, who: 0, phase: "pick", picks: [rounds.map(() => -1), rounds.map(() => -1)], guesses: [rounds.map(() => -1), rounds.map(() => -1)], daily });
    say("happy", t.hopsStart);
  };

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setSel(null);
    setEnd(null);
    say("happy", m === "online" ? o.pickTitle : t.hopsStart);
    if (m === "daily") setDailyDone(readDaily(todayKey()));
  };

  const finishLocal = (gg: Local) => {
    const names: [string, string] = [t.player(1), t.player(2)];
    const card = endCardFor(gg.rounds, gg.picks, gg.guesses, names, gg.daily);
    const correct = [0, 1].reduce((a, p) => a + gg.guesses[p].filter((v, j) => v === gg.picks[1 - p][j]).length, 0);
    const first = gg.daily ? !readDaily(gg.daily) : true;
    const r = recordGame(profile ?? loadProfile(), {
      won: true,
      score: 100 + correct * 25,
      difficulty: gg.daily ? "thisorthat-daily" : "thisorthat-same",
      daily: gg.daily && first ? gg.daily : null,
      practice: !!gg.daily && !first,
    });
    if (gg.daily && first) {
      try {
        localStorage.setItem(dailyKeyOf(gg.daily), JSON.stringify({ c: correct, n: gg.rounds.length * 2 }));
      } catch {
        /* storage unavailable */
      }
      setDailyDone({ c: correct, n: gg.rounds.length * 2 });
    }
    setProfile(loadProfile());
    const band = bandOf(correct, 2 * gg.rounds.length);
    vel.sfx.done();
    haptic([20, 40, 20]);
    particles.current?.fireworks();
    say(band === "top" || band === "good" ? "win" : "happy", band === "top" || band === "good" ? t.hopsGuessed[0] : t.hopsMissed[0]);
    const warm = band === "mid" || band === "low";
    setTimeout(
      () =>
        setEnd({
          ...card,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: {
            label: warm ? t.keepDiscovering : t.playAgain,
            onClick: () => (gg.daily ? toMode("same") : start("same")),
          },
          secondary: gg.daily
            ? undefined
            : {
                label: t.newGame,
                onClick: () => {
                  setEnd(null);
                  setG(null);
                },
              },
        }),
      900,
    );
  };

  const cur = g ? cardsOf(locale, g.rounds[g.i].id, g.rounds[g.i].flip) : null;
  const first = (i: number): Side => (i % 2 === 0 ? 0 : 1);

  const lockLocal = () => {
    if (!g || sel === null) return;
    unlock();
    vel.sfx.tap();
    haptic(10);
    const ng: Local = { ...g, picks: [g.picks[0].slice(), g.picks[1].slice()], guesses: [g.guesses[0].slice(), g.guesses[1].slice()] };
    if (g.phase === "pick") {
      ng.picks[g.who][g.i] = sel;
      ng.phase = "guess";
      say("think", t.guessHint);
    } else {
      ng.guesses[g.who][g.i] = sel;
      if (g.who === first(g.i)) {
        ng.phase = "pass";
        ng.who = (1 - g.who) as Side;
        say("happy", t.passBody);
      } else {
        ng.phase = "reveal";
        const same = ng.picks[0][g.i] === ng.picks[1][g.i];
        if (same) {
          vel.sfx.match();
          const b = stage.current?.getBoundingClientRect();
          particles.current?.ripple((b?.width ?? 300) / 2, (b?.height ?? 300) / 2, 90, vel.theme.accent);
        } else vel.sfx.miss();
        say("happy", same ? line("same", t.hopsSame) : line("diff", t.hopsDiff));
      }
    }
    setSel(null);
    setG(ng);
  };

  const nextLocal = () => {
    if (!g) return;
    unlock();
    if (g.i + 1 >= g.rounds.length) {
      finishLocal(g);
      return;
    }
    const i = g.i + 1;
    setG({ ...g, i, who: first(i), phase: "pick" });
    setSel(null);
    say("happy", i === Math.floor(g.rounds.length / 2) ? line("mid", t.hopsMid) : t.hopsStart);
  };

  /* ---------------- online ---------------- */
  type OV = {
    rounds: Round[];
    i: number;
    phase: "pick" | "guess" | "reveal";
    mine: (number | null)[];
    myGuess: (number | null)[];
    theirs: (number | null)[];
    theirGuess: (number | null)[];
    theyPicked: boolean;
    theyGuessed: boolean;
    theyReady: boolean;
    ready: boolean;
    done: boolean;
  };
  const setOnlineEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      const v = table.view;
      const ov = v?.g as OV | undefined;
      if (!v || !ov?.done) return setEnd(e);
      const y = v.you;
      const picks: [number[], number[]] = [[], []];
      const guesses: [number[], number[]] = [[], []];
      picks[y] = ov.mine.map((x) => x ?? -1);
      picks[1 - y] = ov.theirs.map((x) => x ?? -1);
      guesses[y] = ov.myGuess.map((x) => x ?? -1);
      guesses[1 - y] = ov.theirGuess.map((x) => x ?? -1);
      const card = endCardFor(ov.rounds, picks, guesses, ["", ""], null);
      const band = bandOf(
        [0, 1].reduce((a, p) => a + guesses[p].filter((x, j) => x === picks[1 - p][j]).length, 0),
        2 * ov.rounds.length,
      );
      say("happy", card.title);
      setEnd({
        ...e,
        ...card,
        primary: { ...e.primary, label: band === "mid" || band === "low" ? t.keepDiscovering : t.playAgain },
      });
    },
    [table.view, endCardFor, t, say],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: "thisorthat",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const view = round.view;
  const ov = online ? (view?.g as OV | undefined) : undefined;
  const ocards = useMemo(() => (ov && ov.rounds[ov.i] ? cardsOf(locale, ov.rounds[ov.i].id, ov.rounds[ov.i].flip) : null), [ov, locale]);
  const them = view ? round.nameOf(view.seats.findIndex((_, k) => k !== view.you)) || t.player(2) : t.player(2);
  const lastRev = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "reveal" || ov.done) return;
    const key = `${view?.round}:${ov.i}`;
    if (key === lastRev.current) return;
    lastRev.current = key;
    const same = ov.mine[ov.i] === ov.theirs[ov.i];
    if (same) {
      vel.sfx.match();
      particles.current?.ripple((stage.current?.clientWidth ?? 300) / 2, (stage.current?.clientHeight ?? 300) / 2, 90, vel.theme.accent);
    } else vel.sfx.miss();
    say("happy", same ? line("same", t.hopsSame) : line("diff", t.hopsDiff));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.i, view?.round]);

  /* ---------------- what's on the table ---------------- */
  const modes = [
    { id: "same", label: t.same },
    { id: "daily", label: t.daily, daily: true, done: !!dailyDone },
    ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[]),
  ];

  const hearts = (rounds: Round[], upto: number, res: (j: number) => number) =>
    rounds.map((_, j) => <Heart key={j} fill={j >= upto ? "none" : res(j) === 2 ? "full" : res(j) === 1 ? "half" : "none"} />);

  let body: React.ReactNode = null;
  let topHearts: React.ReactNode = null;
  let counter = "";

  // the title card, also laid over a round in progress by Menu (VelvetFrame's peek)
  const titleCard =
    mode === "daily" ? (
      <VelvetTitle
        locale={locale}
        title={t.dailyTitle(dailyNumber())}
        tagline={dailyDone ? `${t.introDaily} ${t.dailyDone}` : t.introDaily}
        steps={VSTEPS.thisorthat[locale]}
        play={{ label: t.start, onClick: () => start("daily") }}
        side={{ title: t.packsBack, onClick: () => toMode("same"), icon: "back" }}
        quit={g ? () => toMode("same") : undefined}
      />
    ) : (
      <VelvetTitle
        locale={locale}
        title={gameName("thisorthat", locale)}
        tagline={t.introSame}
        steps={VSTEPS.thisorthat[locale]}
        play={{ label: t.start, onClick: () => start("same") }}
        pair={
          // not over a round in progress (Menu lays this card over it): no new table then
          !g && modes.some((m) => m.id === "online")
            ? {
                table,
                name: gameName("thisorthat", locale),
                options: { pack, rounds: String(count) },
                summary: `${t.packs[pack].name} · ${t.rounds(count)}`,
                onSame: () => start("same"),
                onJoined: () => toMode("online"),
              }
            : undefined
        }
        side={!g ? { title: t.dailyTitle(dailyNumber()), sub: dailyDone ? t.dailyPlayed : t.dailySub, onClick: () => toMode("daily"), icon: "sun" } : undefined}
        quit={g ? () => toMode("same") : undefined}
      >
        <VGroup label={t.packTitle}>
          {(["everyday", "date", "travel", "food", "dreams", "mix"] as PackChoice[]).map((p) => (
            <VChoice key={p} on={pack === p} onClick={() => { setPack(p); vel.sfx.pick(); }} title={t.packs[p].name} sub={t.packs[p].eg} />
          ))}
        </VGroup>
        <VGroup label={t.roundsTitle} cols={2}>
          {[8, 12].map((n) => (
            <VChoice key={n} on={count === n} onClick={() => { setCount(n); vel.sfx.pick(); }} title={t.rounds(n)} />
          ))}
        </VGroup>
      </VelvetTitle>
    );

  if (!online) {
    if (!g) {
      body = titleCard;
    } else if (g.phase === "pass") {
      body = (
        <div className={`${s.panel} ${s.pass}`}>
          <h2>{t.passTo(t.player(g.who + 1))}</h2>
          <p>{t.passBody}</p>
          <button
            type="button"
            className={s.go}
            onClick={() => {
              unlock();
              setG({ ...g, phase: "pick" });
              say("happy", t.pickHint);
            }}
          >
            {t.imReady(t.player(g.who + 1))}
          </button>
        </div>
      );
      counter = t.round(g.i + 1, g.rounds.length);
    } else if (cur) {
      counter = t.round(g.i + 1, g.rounds.length);
      const res = (j: number) => (g.guesses[0][j] === g.picks[1][j] ? 1 : 0) + (g.guesses[1][j] === g.picks[0][j] ? 1 : 0);
      topHearts = hearts(g.rounds, g.phase === "reveal" ? g.i + 1 : g.i, res);
      if (g.phase === "reveal") {
        const p0 = g.picks[0][g.i];
        const p1 = g.picks[1][g.i];
        const same = p0 === p1;
        const ok0 = g.guesses[0][g.i] === p1;
        const ok1 = g.guesses[1][g.i] === p0;
        body = (
          <>
            <Pair
              cards={cur}
              mine={null}
              chips={(side) => [
                ...(p0 === side ? [{ text: t.player(1) }] : []),
                ...(p1 === side ? [{ text: t.player(2) }] : []),
              ]}
            />
            <div className={s.reveal}>
              <h2 className={s.revealTitle}>{same ? t.sameTitle : t.diffTitle}</h2>
              <p className={s.revealSub}>{same ? t.sameSub(sideCard(cur, p0).text) : t.diffLocal(sideCard(cur, p0).text, t.player(1), sideCard(cur, p1).text, t.player(2))}</p>
              <GuessResults
                answerLabel={t.answerLabel}
                spot={t.spot}
                miss={t.miss}
                boxes={[
                  { name: t.player(1), answer: sideCard(cur, p0).text, guessLabel: t.guessFor(t.player(2)), guess: sideCard(cur, g.guesses[0][g.i] as Side).text, ok: ok0 },
                  { name: t.player(2), answer: sideCard(cur, p1).text, guessLabel: t.guessFor(t.player(1)), guess: sideCard(cur, g.guesses[1][g.i] as Side).text, ok: ok1 },
                ]}
              />
            </div>
            <button type="button" className={s.go} onClick={nextLocal}>
              {g.i + 1 >= g.rounds.length ? t.seeEnd : t.next}
            </button>
          </>
        );
      } else {
        const name = t.player(g.who + 1);
        const other = t.player(2 - g.who);
        body = (
          <>
            <h2 className={s.title}>{g.phase === "pick" ? t.pickTitle(name) : t.guessTitle(other)}</h2>
            <p className={s.hint}>{g.phase === "pick" ? t.pickHint : t.guessHint}</p>
            <Pair cards={cur} mine={sel} onPick={(sd) => { unlock(); setSel(sd); vel.sfx.pick(); }} />
            <button type="button" className={s.go} disabled={sel === null} onClick={lockLocal}>
              {t.lockIn}
            </button>
          </>
        );
      }
    }
  } else if (ov && view && table.phase === "live" && ocards) {
    const i = ov.i;
    counter = t.round(i + 1, ov.rounds.length);
    const y = view.you;
    const res = (j: number) => (ov.myGuess[j] === ov.theirs[j] ? 1 : 0) + (ov.theirGuess[j] === ov.mine[j] ? 1 : 0);
    topHearts = hearts(ov.rounds, ov.phase === "reveal" || ov.done ? i + 1 : i, res);
    if (ov.done || ov.phase === "reveal") {
      const mp = ov.mine[i];
      const tp = ov.theirs[i];
      const same = mp === tp;
      const myOk = ov.myGuess[i] === tp;
      const theirOk = ov.theirGuess[i] === mp;
      body = (
        <>
          <Pair
            cards={ocards}
            mine={null}
            chips={(side) => [
              ...(mp === side ? [{ text: t.you }] : []),
              ...(tp === side ? [{ text: them }] : []),
            ]}
          />
          <div className={s.reveal}>
            <h2 className={s.revealTitle}>{same ? t.sameTitle : t.diffTitle}</h2>
            <p className={s.revealSub}>{same ? t.sameSub(sideCard(ocards, mp as number).text) : t.diffSub(sideCard(ocards, mp as number).text, sideCard(ocards, tp as number).text, them)}</p>
            <GuessResults
              answerLabel={t.answerLabel}
              spot={t.spot}
              miss={t.miss}
              boxes={[
                { name: t.you, answer: sideCard(ocards, mp as Side).text, guessLabel: t.guessFor(them), guess: sideCard(ocards, ov.myGuess[i] as Side).text, ok: myOk },
                { name: them, answer: sideCard(ocards, tp as Side).text, guessLabel: t.guessForYou, guess: sideCard(ocards, ov.theirGuess[i] as Side).text, ok: theirOk },
              ]}
            />
          </div>
          {!ov.done &&
            (ov.ready ? (
              <p className={s.wait}>{t.waitNext(them)}</p>
            ) : (
              <button type="button" className={s.go} onClick={() => table.send({ t: "move", m: { next: true } })}>
                {i + 1 >= ov.rounds.length ? t.seeEnd : t.next}
              </button>
            ))}
        </>
      );
      void y;
    } else {
      const picking = ov.phase === "pick";
      const mineNow = picking ? ov.mine[i] : ov.myGuess[i];
      const sent = mineNow !== null && mineNow !== undefined;
      body = (
        <>
          <h2 className={s.title}>{picking ? t.pickTitle(t.yours) : t.guessTitle(them)}</h2>
          <p className={s.hint}>{picking ? t.pickHint : t.guessHint}</p>
          <Pair cards={ocards} mine={sent ? (mineNow as number) : sel} onPick={sent ? undefined : (sd) => { unlock(); setSel(sd); vel.sfx.pick(); }} locked={sent} />
          {sent ? (
            <p className={s.wait}>{picking ? t.waitPick(them) : t.waitGuess(them)}</p>
          ) : (
            <button
              type="button"
              className={s.go}
              disabled={sel === null || !round.live}
              onClick={() => {
                if (sel === null) return;
                unlock();
                vel.sfx.tap();
                haptic(10);
                table.send({ t: "move", m: picking ? { pick: sel } : { guess: sel } });
                setSel(null);
              }}
            >
              {t.lockIn}
            </button>
          )}
        </>
      );
    }
  }

  // a new phase online: forget the tentative tap
  useEffect(() => {
    setSel(null);
  }, [ov?.i, ov?.phase]);

  return (
    <GameShell
      locale={locale}
      scene="thisorthat"
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={
        <>
          <span className={s.count}>{counter}</span>
          <span className={s.hearts} aria-label={t.inSync}>
            {topHearts}
          </span>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      endSkin={velvetEnd(locale)}
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ peek: !online && g ? titleCard : null, modeLabel: online ? o.online : mode === "daily" ? t.daily : null }}
      noCoach
      edge
      help={t.help}
      teach={null}
      together
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="thisorthat" intro={t.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#FF7AA2", "#2EC4B6"]} /> : undefined}
    >
      <VelvetRoot theme={vel.theme} screen={g || online ? "play" : "title"}>
        {g || online ? <div className={s.wrap}>{body}</div> : body}
      </VelvetRoot>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

// the pack list is exported for the game page and the guides
export { PACKS, COUNT, DAILY_COUNT };
export type { TotStrings };
