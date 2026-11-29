"use client";

import dynamic from "next/dynamic";
import { setPlayLink } from "../shared/playLink";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { TableGame } from "../shared/tableProtocol";
import { bandOf, bestPack, optionsOf, pickLine, pickRounds, talkAbout, textsOf, type Opt, type Round } from "./engine";
import { loadSeen, saveSeen } from "./seen";
import { coupleStrings } from "./strings";
import { GuessResults } from "../thisorthat/GuessResults";
import type { DeckMeta, Item } from "./types";
import s from "./couples.module.css";
import { useVelvet, VelvetRoot, VelvetTitle, VGroup, VChoice, velvetEnd, velvetCss } from "../shared/velvet/Velvet";

// the question of the day draws nothing on the server; its push code loads after the page
const DailyQuestion = dynamic(() => import("./DailyQuestion").then((m) => m.DailyQuestion), { ssr: false });

type Mode = "same" | "online";
type Phase = "pick" | "guess" | "pass" | "reveal";
type Local = {
  rounds: Round[];
  i: number;
  who: 0 | 1;
  phase: Phase;
  picks: [number[], number[]];
  guesses: [number[], number[]];
};

const rnd = Math.random;
const LETTERS = "ABCD";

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

/** The answers of a question. `chips`: who chose what, on the reveal. */
function Options({
  opts,
  mine,
  onPick,
  locked,
  chips,
}: {
  opts: Opt[];
  mine: number | null;
  onPick?: (side: number) => void;
  locked?: boolean;
  chips?: (side: number) => { text: string }[];
}) {
  const two = opts.length === 2;
  return (
    <div className={`${s.opts} ${two ? s.two : opts.length === 3 ? s.one : ""}`} style={two ? { position: "relative" } : undefined}>
      {opts.map((o, k) => {
        const on = mine === o.side;
        return (
          <button
            key={o.side}
            type="button"
            className={`${s.card} ${k % 2 === 0 ? s.cream : s.teal} ${on ? s.on : ""} ${mine !== null && !on && !chips ? s.dim : ""}`}
            onClick={() => onPick?.(o.side)}
            disabled={locked || !onPick}
            aria-pressed={onPick ? on : undefined}
          >
            <span className={s.tag}>{LETTERS[k]}</span>
            {o.pic && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={s.small} src={o.pic} alt="" width={78} height={78} draggable={false} />
            )}
            <span className={s.label}>{o.text}</span>
            <span className={s.chips}>
              {chips?.(o.side).map((ch, n) => (
                <span key={n} className={s.chip}>
                  {ch.text}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function CoupleGuess({ locale, meta, items }: { locale: Locale; meta: DeckMeta; items: Item[] }) {
  const vel = useVelvet(meta.id);
  const t = coupleStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const packName = useCallback(
    (id: string) => (id === "mix" ? t.mixName : (meta.packs.find((p) => p.id === id)?.name[locale] ?? id)),
    [meta, locale, t.mixName],
  );
  const [mode, setMode] = useState<Mode>("same");
  const [pack, setPack] = useState<string>("mix");
  const [count, setCount] = useState(meta.rounds[0]);
  const [g, setG] = useState<Local | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  // someone on their own meets "pass the phone" and leaves: offer every question as a list, or the deck sent to a partner
  const [list, setList] = useState(false);
  const [aloneOff, setAloneOff] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(meta.hint[locale]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lines = useRef<Record<string, number[]>>({});

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const line = (key: string, pool: string[]) => {
    const seen = (lines.current[key] ??= []);
    const { line: l, i } = pickLine(pool, rnd, seen.slice(-Math.max(1, pool.length - 2)));
    seen.push(i);
    return l;
  };

  const table = useTable({
    game: meta.id as TableGame,
    locale,
    onEmote: (seat, id) => {
      const mineSeat = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineSeat, key: Date.now() });
      if (!mineSeat) sfx.pop(4);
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const optsFor = useCallback((r: Round) => optionsOf(meta, items[r.id], locale, r.flip), [meta, items, locale]);
  const promptOf = useCallback((r: Round) => textsOf(items[r.id], locale)[0], [items, locale]);
  const textOf = (r: Round, side: number) => optsFor(r).find((x) => x.side === side)?.text ?? "";

  /* ---------------- how a finished game is told ---------------- */
  const endCardFor = useCallback(
    (rounds: Round[], picks: [number[], number[]], guesses: [number[], number[]]): Omit<EndCard, "primary" | "secondary" | "xp" | "hats" | "leveled"> => {
      const n = rounds.length;
      const right = [0, 1].map((p) => guesses[p].filter((gv, j) => gv === picks[1 - p][j]).length);
      const correct = right[0] + right[1];
      const same = rounds.map((_, j) => picks[0][j] === picks[1][j]);
      const sameN = same.filter(Boolean).length;
      const band = bandOf(correct, 2 * n);
      const { line: l } = pickLine(t.bands[band], rnd, []);
      let extra = "";
      if (band === "mid" || band === "low") {
        const k = talkAbout(picks, guesses);
        if (k !== null) extra = ` ${t.worthLine(textOf(rounds[k], picks[0][k]), textOf(rounds[k], picks[1][k]))}`;
      } else {
        const b = bestPack(items, rounds, same);
        if (b && meta.packs.length > 1) extra = ` ${t.bestLine(packName(b.pack), b.all)}`;
      }
      return {
        result: "won",
        title: l[0],
        body: `${l[1]}${extra}`,
        cells: [
          { label: t.scoreLabel, value: `${correct} / ${2 * n}` },
          { label: t.matchLabel, value: `${sameN} / ${n}` },
        ],
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, t, items, meta, packName],
  );

  /* ---------------- same phone ---------------- */
  const start = () => {
    unlock();
    setEnd(null);
    setSel(null);
    const rounds = pickRounds(items, !!meta.fixed, pack, count, rnd, loadSeen(meta.id));
    saveSeen(meta.id, rounds.map((r) => r.id));
    const blank = () => rounds.map(() => -1);
    setG({ rounds, i: 0, who: 0, phase: "pick", picks: [blank(), blank()], guesses: [blank(), blank()] });
    setList(false);
    say("happy", meta.hint[locale]);
  };

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setSel(null);
    setEnd(null);
    say("happy", m === "online" ? o.pickTitle : meta.hint[locale]);
  };

  const finishLocal = (gg: Local) => {
    const card = endCardFor(gg.rounds, gg.picks, gg.guesses);
    const correct = [0, 1].reduce((a, p) => a + gg.guesses[p].filter((v, j) => v === gg.picks[1 - p][j]).length, 0);
    const r = recordGame(profile ?? loadProfile(), { won: true, score: 100 + correct * 25, difficulty: `${meta.id}-same`, daily: null, practice: false });
    setProfile(loadProfile());
    const band = bandOf(correct, 2 * gg.rounds.length);
    vel.sfx.done();
    haptic([20, 40, 20]);
    particles.current?.fireworks();
    const good = band === "top" || band === "good";
    say(good ? "win" : "happy", good ? t.hopsGuessed[0] : t.hopsMissed[0]);
    const warm = band === "mid" || band === "low";
    setTimeout(
      () =>
        setEnd({
          ...card,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: { label: warm ? t.keepDiscovering : t.playAgain, onClick: start },
          secondary: {
            label: t.newGame,
            onClick: () => {
              setEnd(null);
              setG(null);
              say("happy", meta.hint[locale]);
            },
          },
        }),
      900,
    );
  };

  const cur = g ? g.rounds[g.i] : null;
  const first = (i: number): 0 | 1 => (i % 2 === 0 ? 0 : 1);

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
        ng.who = (1 - g.who) as 0 | 1;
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
    say("happy", i === Math.floor(g.rounds.length / 2) ? line("mid", t.hopsMid) : meta.hint[locale]);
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
      const card = endCardFor(ov.rounds, picks, guesses);
      const band = bandOf([0, 1].reduce((a, p) => a + guesses[p].filter((x, j) => x === picks[1 - p][j]).length, 0), 2 * ov.rounds.length);
      say("happy", card.title);
      setEnd({ ...e, ...card, primary: { ...e.primary, label: band === "mid" || band === "low" ? t.keepDiscovering : t.playAgain } });
    },
    [table.view, endCardFor, t, say],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: meta.id as TableGame,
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
  const ocur = ov && ov.rounds[ov.i] ? ov.rounds[ov.i] : null;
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

  const modes = [{ id: "same", label: t.same }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  const hearts = (rounds: Round[], upto: number, res: (j: number) => number) =>
    rounds.map((_, j) => <Heart key={j} fill={j >= upto ? "none" : res(j) === 2 ? "full" : res(j) === 1 ? "half" : "none"} />);

  /** The reveal block, shared by both modes: a = first box (Player 1 / you), b = second; ga/gb = their guesses. */
  const reveal = (r: Round, a: number, b: number, ga: number, gb: number, na: string, nb: string, you: boolean) => {
    const same = a === b;
    return (
      <>
        <p className={s.q}>{promptOf(r)}</p>
        <Options
          opts={optsFor(r)}
          mine={null}
          chips={(side) => [...(a === side ? [{ text: na }] : []), ...(b === side ? [{ text: nb }] : [])]}
        />
        <div className={s.reveal}>
          <h2 className={s.revealTitle}>{same ? t.sameTitle : t.diffTitle}</h2>
          <p className={s.revealSub}>{same ? t.sameSub(textOf(r, a)) : you ? t.diffSub(textOf(r, a), textOf(r, b), nb) : t.diffLocal(textOf(r, a), na, textOf(r, b), nb)}</p>
          <GuessResults
            answerLabel={t.answerLabel}
            spot={t.spot}
            miss={t.miss}
            boxes={[
              { name: na, answer: textOf(r, a), guessLabel: t.guessFor(nb), guess: textOf(r, ga), ok: ga === b },
              { name: nb, answer: textOf(r, b), guessLabel: you ? t.guessForYou : t.guessFor(na), guess: textOf(r, gb), ok: gb === a },
            ]}
          />
        </div>
      </>
    );
  };

  let body: React.ReactNode = null;
  let topHearts: React.ReactNode = null;
  let counter = "";

  // the title card, also laid over a round in progress by Menu (VelvetFrame's peek)
  const packs = [...meta.packs.map((p) => ({ id: p.id, name: p.name[locale], eg: p.eg[locale] })), { id: "mix", name: t.mixName, eg: t.allName }];
  const titleCard = (
    <VelvetTitle today={<DailyQuestion locale={locale} deck={meta.id} items={items} />} locale={locale} title={meta.name[locale]} tagline={meta.intro[locale]} steps={meta.quickstart[locale]} play={{ label: t.start, onClick: start }} quit={g ? () => toMode("same") : undefined} pair={!g && modes.some((m) => m.id === "online") ? { table, name: meta.name[locale], options: { pack, ...(meta.rounds.length > 1 ? { rounds: String(count) } : {}) }, summary: [meta.packs.length > 1 ? packs.find((p) => p.id === pack)?.name : null, meta.rounds.length > 1 ? t.rounds(count).split(" · ")[0] : null].filter(Boolean).join(" · ") || undefined, onSame: start, onAlone: () => { start(); setList(true); setAloneOff(true); }, onJoined: () => toMode("online") } : undefined}>
      {meta.packs.length > 1 && (
        <VGroup label={t.packTitle}>
          {packs.map((p) => (
            <VChoice key={p.id} on={pack === p.id} onClick={() => { setPack(p.id); vel.sfx.pick(); }} title={p.name} sub={p.eg} />
          ))}
        </VGroup>
      )}
      {meta.rounds.length > 1 && (
        <VGroup label={t.roundsTitle} cols={2}>
          {meta.rounds.map((n) => {
            const [cnt, time] = t.rounds(n).split(" · ");
            return <VChoice key={n} on={count === n} onClick={() => { setCount(n); vel.sfx.pick(); }} title={cnt} sub={time} />;
          })}
        </VGroup>
      )}
    </VelvetTitle>
  );

  const canSend = modes.some((m) => m.id === "online");
  const toPartner = () => {
    setPlayLink({ kind: "invite" });
    toMode("online");
  };
  if (!online) {
    if (!g) {
      body = titleCard;
    } else if (list) {
      body = (
        <div className={s.allList}>
          <ol>
            {g.rounds.map((r, k) => (
              <li key={r.id}>
                <div className={s.allItem}>
                  <span>{k + 1}</span>
                  <div>
                    {promptOf(r)}
                    <small>{optsFor(r).map((x) => x.text).join(" · ")}</small>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className={s.aloneRow}>
            <button type="button" className={s.go} onClick={() => setList(false)}>
              {t.talk.toCards}
            </button>
            {canSend && (
              <button type="button" className={s.ghost} onClick={toPartner}>
                {t.talk.sendPartner}
              </button>
            )}
          </div>
        </div>
      );
      counter = t.round(g.i + 1, g.rounds.length);
    } else if (g.phase === "pass") {
      body = (
        <>
          <div className={`${s.panel} ${s.pass}`}>
            <h2>{t.passTo(t.player(g.who + 1))}</h2>
            <p>{t.passBody}</p>
            <button
              type="button"
              className={s.go}
              onClick={() => {
                unlock();
                setG({ ...g, phase: "pick" });
                say("happy", t.answerHint);
              }}
            >
              {t.imReady(t.player(g.who + 1))}
            </button>
          </div>
          {!aloneOff && (
            <div className={s.alone} role="region" aria-label={t.talk.aloneTitle}>
              <div className={s.aloneHead}>
                <strong>{t.talk.aloneTitle}</strong>
                <button type="button" className={s.aloneX} aria-label={t.talk.close} onClick={() => setAloneOff(true)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <p>{t.talk.aloneSub}</p>
              <div className={s.aloneRow}>
                <button type="button" className={s.go} onClick={() => { setList(true); setAloneOff(true); }}>
                  {t.talk.seeAll(g.rounds.length)}
                </button>
                {canSend && (
                  <button type="button" className={s.ghost} onClick={toPartner}>
                    {t.talk.sendPartner}
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      );
      counter = t.round(g.i + 1, g.rounds.length);
    } else if (cur) {
      counter = t.round(g.i + 1, g.rounds.length);
      const res = (j: number) => (g.guesses[0][j] === g.picks[1][j] ? 1 : 0) + (g.guesses[1][j] === g.picks[0][j] ? 1 : 0);
      topHearts = hearts(g.rounds, g.phase === "reveal" ? g.i + 1 : g.i, res);
      if (g.phase === "reveal") {
        const p0 = g.picks[0][g.i];
        const p1 = g.picks[1][g.i];
        body = (
          <>
            {reveal(cur, p0, p1, g.guesses[0][g.i], g.guesses[1][g.i], t.player(1), t.player(2), false)}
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
            <h2 className={s.title}>{g.phase === "pick" ? t.answerTitle(name) : t.guessTitle(other)}</h2>
            <p className={s.hint}>{g.phase === "pick" ? meta.hint[locale] : t.guessHint}</p>
            <p className={s.q}>{promptOf(cur)}</p>
            <Options opts={optsFor(cur)} mine={sel} onPick={(sd) => { unlock(); setSel(sd); vel.sfx.pick(); }} />
            <button type="button" className={s.go} disabled={sel === null} onClick={lockLocal}>
              {t.lockIn}
            </button>
          </>
        );
      }
    }
  } else if (ov && view && table.phase === "live" && ocur) {
    const i = ov.i;
    counter = t.round(i + 1, ov.rounds.length);
    const res = (j: number) => (ov.myGuess[j] === ov.theirs[j] ? 1 : 0) + (ov.theirGuess[j] === ov.mine[j] ? 1 : 0);
    topHearts = hearts(ov.rounds, ov.phase === "reveal" || ov.done ? i + 1 : i, res);
    if (ov.done || ov.phase === "reveal") {
      const mp = ov.mine[i] as number;
      const tp = ov.theirs[i] as number;
      body = (
        <>
          {reveal(ocur, mp, tp, ov.myGuess[i] as number, ov.theirGuess[i] as number, t.you, them, true)}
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
    } else {
      const picking = ov.phase === "pick";
      const mineNow = picking ? ov.mine[i] : ov.myGuess[i];
      const sent = mineNow !== null && mineNow !== undefined;
      body = (
        <>
          <h2 className={s.title}>{picking ? t.answerTitle(t.yours) : t.guessTitle(them)}</h2>
          <p className={s.hint}>{picking ? meta.hint[locale] : t.guessHint}</p>
          <p className={s.q}>{promptOf(ocur)}</p>
          <Options opts={optsFor(ocur)} mine={sent ? (mineNow as number) : sel} onPick={sent ? undefined : (sd) => { unlock(); setSel(sd); vel.sfx.pick(); }} locked={sent} />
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

  useEffect(() => {
    setSel(null);
  }, [ov?.i, ov?.phase]);

  const gameId = meta.id;
  void useMemo;
  return (
    <GameShell
      locale={locale}
      scene={gameId}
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
      velvet={{ peek: !online && g ? titleCard : null }}
      noCoach
      edge
      help={meta.intro[locale]}
      teach={null}
      together
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game={gameId as TableGame} intro={t.onlineIntro} look={velvetCss.online} /> : undefined}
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
