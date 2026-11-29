"use client";

import dynamic from "next/dynamic";
import { visitStage } from "@/lib/visit";
import { setPlayLink } from "../shared/playLink";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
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
import { pickLine, pickRounds, textsOf, type Round } from "./engine";
import { loadSeen, saveSeen } from "./seen";
import { coupleStrings } from "./strings";
import type { DeckMeta, Item } from "./types";
import s from "./couples.module.css";
import { useVelvet, VelvetRoot, VelvetTitle, VGroup, VChoice, velvetEnd, velvetCss, NoteJar } from "../shared/velvet/Velvet";

// the question of the day draws nothing on the server; its push code loads after the page
const DailyQuestion = dynamic(() => import("./DailyQuestion").then((m) => m.DailyQuestion), { ssr: false });

type Mode = "same" | "online";
const rnd = Math.random;

/** Came from an assistant's answer or a search (hosts and utm tags): most of these people read alone and came for the questions. */
const READER_FROM = /(chatgp|perplexity|gemini|copilot|claud|bard|you\.com|google|bing|duckduckgo|yahoo|yandex|ecosia|naver|brave)/i;
function cameToRead(): boolean {
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("table") || q.get("play")) return false;
    const utm = q.get("utm_source") ?? "";
    let host = "";
    try {
      host = document.referrer ? new URL(document.referrer).hostname : "";
    } catch {
      host = "";
    }
    if (host.endsWith("gamelake.com")) return false;
    return READER_FROM.test(utm) || READER_FROM.test(host);
  } catch {
    return false;
  }
}
/** Reading this many questions in the list counts as a finished deck. */
const READ_DONE = 10;

/** A deck you read aloud: one card at a time, you take turns reading, both answer. */
export function CoupleTalk({ locale, meta, items }: { locale: Locale; meta: DeckMeta; items: Item[] }) {
  const t = coupleStrings(locale);
  const x = t.talk;
  const vel = useVelvet(meta.id);
  const jar = vel.theme.arch === "jar";
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("same");
  const [pack, setPack] = useState<string>("mix");
  const [count, setCount] = useState(meta.rounds[0]);
  const [g, setG] = useState<{ rounds: Round[]; i: number } | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.startHint);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenLines = useRef<number[]>([]);
  // every card of the deck as a list (people from AI answers often came for the questions, not a game of cards)
  const [list, setList] = useState(false);
  const [aloneOff, setAloneOff] = useState(false);
  // opened straight on the list (a reader): the list then leads with the way into the card game
  const [reader, setReader] = useState(false);
  const read = useRef<Set<number>>(new Set());
  const readDone = useRef(false);
  const listRef = useRef<HTMLOListElement>(null);

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const hop = () => {
    const { line, i } = pickLine(x.hops, rnd, seenLines.current.slice(-Math.max(1, x.hops.length - 2)));
    seenLines.current.push(i);
    return line;
  };
  const packName = (id: string) => (id === "mix" ? t.mixName : (meta.packs.find((p) => p.id === id)?.name[locale] ?? id));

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
    } else if (!embedded && cameToRead()) {
      start();
      setList(true);
      setAloneOff(true);
      setReader(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const endBase = useCallback(
    (n: number): Omit<EndCard, "primary" | "secondary" | "xp" | "hats" | "leveled"> => {
      const { line } = pickLine(x.end, rnd, []);
      return { result: "won", title: line[0], body: line[1], cells: [{ label: x.cardsLabel, value: String(n) }] };
    },
    [x],
  );

  /* ---------------- same phone ---------------- */
  const start = () => {
    unlock();
    setEnd(null);
    const rounds = pickRounds(items, !!meta.fixed, pack, meta.fixed ? 999 : count, rnd, loadSeen(meta.id));
    saveSeen(meta.id, rounds.map((r) => r.id));
    setG({ rounds, i: 0 });
    setList(false);
    read.current = new Set();
    readDone.current = false;
    say("happy", x.startHint);
  };

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setMode(m);
    setG(null);
    setEnd(null);
    say("happy", m === "online" ? o.pickTitle : x.startHint);
  };

  const finishLocal = (n: number) => {
    // the list already counted this deck as read: no second finish
    const r = readDone.current ? { xpGained: 0, newHats: [], leveledUp: false } : recordGame(profile ?? loadProfile(), { won: true, score: 100 + n * 10, difficulty: `${meta.id}-same`, daily: null, practice: false });
    readDone.current = true;
    setProfile(loadProfile());
    vel.sfx.done();
    haptic([20, 40, 20]);
    particles.current?.fireworks();
    const card = endBase(n);
    say("win", card.title);
    setTimeout(
      () =>
        setEnd({
          ...card,
          xp: r.xpGained,
          hats: r.newHats,
          leveled: r.leveledUp,
          primary: { label: x.startAgain, onClick: start },
          secondary: {
            label: x.newDeck,
            onClick: () => {
              setEnd(null);
              setG(null);
              say("happy", x.startHint);
            },
          },
        }),
      700,
    );
  };

  // how far a deck got (Admin › Games › the deck › Modes shows where quitters stopped)
  useEffect(() => {
    if (g) visitStage(meta.id, `card${g.i + 1}/${g.rounds.length}`);
  }, [g?.i, g?.rounds.length, meta.id, g]);

  // reading the list counts: 10 questions seen (or the whole deck, if shorter) is a finished deck,
  // recorded quietly so the reader isn't interrupted by an end card
  useEffect(() => {
    const ol = listRef.current;
    if (!list || !g || !ol || typeof IntersectionObserver === "undefined") return;
    const need = Math.min(READ_DONE, g.rounds.length);
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) read.current.add(Number((e.target as HTMLElement).dataset.k));
        if (!readDone.current && read.current.size >= need) {
          readDone.current = true;
          recordGame(profile ?? loadProfile(), { won: true, score: 100 + read.current.size * 10, difficulty: `${meta.id}-same`, daily: null, practice: false });
          setProfile(loadProfile());
        }
      },
      { threshold: 0.6 },
    );
    ol.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, g?.rounds]);

  const goNext = () => {
    if (!g) return;
    unlock();
    vel.sfx.next();
    haptic(8);
    if (g.i + 1 >= g.rounds.length) return finishLocal(g.rounds.length);
    setG({ ...g, i: g.i + 1 });
    say("happy", (g.i + 1) % 4 === 0 ? hop() : x.startHint);
  };

  /* ---------------- online ---------------- */
  type OV = { rounds: Round[]; i: number; done: boolean };
  const setOnlineEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) return setEnd(null);
      const ov = table.view?.g as OV | undefined;
      if (!ov?.done) return setEnd(e);
      const card = endBase(ov.rounds.length);
      say("happy", card.title);
      setEnd({ ...e, ...card, primary: { ...e.primary, label: x.startAgain } });
    },
    [table.view, endBase, x, say],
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
  const them = view ? round.nameOf(view.seats.findIndex((_, k) => k !== view.you)) || t.player(2) : t.player(2);

  const modes = [{ id: "same", label: t.same }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  const cardView = (r: Round, i: number, n: number, reader: string, you = false) => {
    const item = items[r.id];
    const txt = textsOf(item, locale)[0];
    const pic = item.pic?.[0];
    const card = (
      <div className={s.talkcard} key={r.id}>
        {meta.packs.length > 1 && !jar && <span className={s.kind}>{packName(item.p)}</span>}
        <span className={s.who}>{jar ? `${x.card(i + 1, n)} · ${you ? x.readsYou : x.reads(reader)}` : you ? x.readsYou : x.reads(reader)}</span>
        {pic && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.pic} src={pic} alt="" width={64} height={64} draggable={false} />
        )}
        <p className={s.text}>{txt}</p>
        <p className={s.both}>{jar ? meta.hint[locale] : x.both}</p>
      </div>
    );
    return (
      <>
        <div className={s.progress} aria-hidden="true">
          <i style={{ width: `${((i + 1) / n) * 100}%` }} />
        </div>
        {jar ? (
          <div className={s.jarRow}>
            <div className={s.jarSide}>
              <NoteJar left={n - i - 1} total={n} />
            </div>
            {card}
          </div>
        ) : (
          card
        )}
      </>
    );
  };

  let body: React.ReactNode = null;
  let counter = "";

  // the title card, also laid over a deck in progress by Menu (VelvetFrame's peek)
  const packs = [...meta.packs.map((p) => ({ id: p.id, name: p.name[locale], eg: p.eg[locale] })), { id: "mix", name: meta.fixed ? t.allName : t.mixName, eg: meta.fixed ? "" : t.allName }];
  const titleCard = (
    <VelvetTitle today={<DailyQuestion locale={locale} deck={meta.id} items={items} />} locale={locale} title={meta.name[locale]} tagline={meta.intro[locale]} steps={meta.quickstart[locale]} play={{ label: x.start, onClick: start }} quit={g ? () => toMode("same") : undefined} pair={!g && modes.some((m) => m.id === "online") ? { table, name: meta.name[locale], options: { pack, ...(meta.rounds.length > 1 && !meta.fixed ? { rounds: String(count) } : {}) }, summary: [meta.packs.length > 1 ? packs.find((p) => p.id === pack)?.name : null, !meta.fixed && meta.rounds.length > 1 ? t.talk.size(count) : null].filter(Boolean).join(" · ") || undefined, onSame: start, onAlone: () => { start(); setList(true); setAloneOff(true); }, onJoined: () => toMode("online") } : undefined} emblem={jar ? <NoteJar left={21} /> : undefined}>
      {meta.packs.length > 1 && (
        <VGroup label={t.packTitle}>
          {packs.map((p) => (
            <VChoice key={p.id} on={pack === p.id} onClick={() => { setPack(p.id); vel.sfx.pick(); }} title={p.name} sub={p.eg || undefined} />
          ))}
        </VGroup>
      )}
      {!meta.fixed && meta.rounds.length > 1 && (
        <VGroup label={t.talk.sizeTitle} cols={2}>
          {meta.rounds.map((n) => (
            <VChoice key={n} on={count === n} onClick={() => { setCount(n); vel.sfx.pick(); }} title={t.talk.size(n)} />
          ))}
        </VGroup>
      )}
    </VelvetTitle>
  );

  if (!online) {
    if (!g) {
      body = titleCard;
    } else {
      counter = x.card(g.i + 1, g.rounds.length);
      const canSend = modes.some((m) => m.id === "online");
      const toPartner = () => {
        setPlayLink({ kind: "invite" });
        toMode("online");
      };
      body = list ? (
        <div className={s.allList}>
          {reader && (
            <div className={s.readerHead}>
              <h2>{x.listTitle(g.rounds.length)}</h2>
              <DailyQuestion locale={locale} deck={meta.id} items={items} />
              <button type="button" className={s.go} onClick={() => { setList(false); setReader(false); vel.sfx.pick(); }}>
                {x.asGame}
              </button>
            </div>
          )}
          <p className={s.mini}>{x.listHint}</p>
          <ol ref={listRef}>
            {g.rounds.map((r, k) => (
              <li key={r.id} data-k={k}>
                <button type="button" aria-current={k === g.i || undefined} onClick={() => { setG({ ...g, i: k }); setList(false); vel.sfx.pick(); }}>
                  <span>{k + 1}</span>
                  {textsOf(items[r.id], locale)[0]}
                </button>
              </li>
            ))}
          </ol>
          <div className={s.aloneRow}>
            <button type="button" className={s.go} onClick={() => setList(false)}>
              {x.toCards}
            </button>
            {canSend && (
              <button type="button" className={s.ghost} onClick={toPartner}>
                {x.sendPartner}
              </button>
            )}
          </div>
          <button type="button" className={s.doneNow} onClick={() => finishLocal(g.rounds.length)}>
            {x.doneNow}
          </button>
        </div>
      ) : (
        <>
          {cardView(g.rounds[g.i], g.i, g.rounds.length, t.player((g.i % 2) + 1))}
          <div className={s.nav}>
            <button type="button" className={s.ghost} disabled={g.i === 0} onClick={() => setG({ ...g, i: g.i - 1 })}>
              {x.back}
            </button>
            <button type="button" className={s.go} onClick={goNext}>
              {g.i + 1 >= g.rounds.length ? x.finish : x.next}
            </button>
          </div>
          {g.i >= 2 && !aloneOff && g.rounds.length > 3 && (
            <div className={s.alone} role="region" aria-label={x.aloneTitle}>
              <div className={s.aloneHead}>
                <strong>{x.aloneTitle}</strong>
                <button type="button" className={s.aloneX} aria-label={x.close} onClick={() => setAloneOff(true)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <p>{x.aloneSub}</p>
              <div className={s.aloneRow}>
                <button type="button" className={s.go} onClick={() => { setList(true); setAloneOff(true); }}>
                  {x.seeAll(g.rounds.length)}
                </button>
                {canSend && (
                  <button type="button" className={s.ghost} onClick={toPartner}>
                    {x.sendPartner}
                  </button>
                )}
              </div>
            </div>
          )}
          {(aloneOff || g.i < 2) && g.rounds.length > 3 && (
            <button type="button" className={s.doneNow} onClick={() => setList(true)}>
              {x.seeAll(g.rounds.length)}
            </button>
          )}
          {g.i >= 4 && g.i + 1 < g.rounds.length && (
            <button type="button" className={s.doneNow} onClick={() => finishLocal(g.i + 1)}>
              {x.doneNow}
            </button>
          )}
        </>
      );
    }
  } else if (ov && view && table.phase === "live" && ov.rounds[ov.i]) {
    counter = x.card(ov.i + 1, ov.rounds.length);
    const mineTurn = ov.i % 2 === view.you;
    body = (
      <>
        {cardView(ov.rounds[ov.i], ov.i, ov.rounds.length, them, mineTurn)}
        {!ov.done && (
          <>
            <button
              type="button"
              className={s.go}
              disabled={!round.live}
              onClick={() => {
                unlock();
                vel.sfx.next();
                table.send({ t: "move", m: { next: true } });
              }}
            >
              {ov.i + 1 >= ov.rounds.length ? x.finish : x.next}
            </button>
            <p className={s.mini}>{x.waitMe}</p>
          </>
        )}
      </>
    );
  }

  return (
    <GameShell
      locale={locale}
      scene={meta.id}
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={<span className={s.count}>{counter}</span>}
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
      help={x.help}
      teach={null}
      together
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game={meta.id as TableGame} intro={t.onlineIntro} look={velvetCss.online} /> : undefined}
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
