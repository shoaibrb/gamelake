"use client";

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

type Mode = "same" | "online";
const rnd = Math.random;

/** A deck you read aloud: one card at a time, you take turns reading, both answer. */
export function CoupleTalk({ locale, meta, items }: { locale: Locale; meta: DeckMeta; items: Item[] }) {
  const t = coupleStrings(locale);
  const x = t.talk;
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
    const r = recordGame(profile ?? loadProfile(), { won: true, score: 100 + n * 10, difficulty: `${meta.id}-same`, daily: null, practice: false });
    setProfile(loadProfile());
    sfx.win();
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

  const goNext = () => {
    if (!g) return;
    unlock();
    sfx.flag();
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
    return (
      <>
        <div className={s.progress} aria-hidden="true">
          <i style={{ width: `${((i + 1) / n) * 100}%` }} />
        </div>
        <div className={s.talkcard}>
          {meta.packs.length > 1 && <span className={s.kind}>{packName(item.p)}</span>}
          <span className={s.who}>{you ? x.readsYou : x.reads(reader)}</span>
          {pic && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.pic} src={pic} alt="" width={64} height={64} draggable={false} />
          )}
          <p className={s.text}>{txt}</p>
          <p className={s.both}>{x.both}</p>
        </div>
      </>
    );
  };

  let body: React.ReactNode = null;
  let counter = "";

  if (!online) {
    if (!g) {
      body = (
        <div className={s.panel}>
          <h2>{t.newGame}</h2>
          <p>{meta.intro[locale]}</p>
          {meta.packs.length > 1 && (
            <>
              <span className={s.group}>{meta.fixed ? t.packTitle : t.packTitle}</span>
              <div className={s.packs}>
                {[...meta.packs.map((p) => ({ id: p.id, name: p.name[locale], eg: p.eg[locale] })), { id: "mix", name: meta.fixed ? t.allName : t.mixName, eg: meta.fixed ? "" : t.allName }].map((p) => (
                  <button key={p.id} type="button" className={`${s.pack} ${pack === p.id ? s.on : ""}`} aria-pressed={pack === p.id} onClick={() => setPack(p.id)}>
                    <b>{p.name}</b>
                    {p.eg && <small>{p.eg}</small>}
                  </button>
                ))}
              </div>
            </>
          )}
          {!meta.fixed && meta.rounds.length > 1 && (
            <>
              <span className={s.group}>{t.talk.sizeTitle}</span>
              <div className={s.rounds}>
                {meta.rounds.map((n) => (
                  <button key={n} type="button" className={`${s.pack} ${count === n ? s.on : ""}`} aria-pressed={count === n} onClick={() => setCount(n)}>
                    <b>{t.talk.size(n)}</b>
                  </button>
                ))}
              </div>
            </>
          )}
          <button type="button" className={s.go} onClick={start}>
            {x.start}
          </button>
        </div>
      );
    } else {
      counter = x.card(g.i + 1, g.rounds.length);
      body = (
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
                sfx.flag();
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
      stats={<span className={s.count}>{counter || (online ? o.online : t.same)}</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      teach={null}
      together
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game={meta.id as TableGame} intro={t.onlineIntro} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#FF7AA2", "#2EC4B6"]} /> : undefined}
    >
      <div className={s.wrap}>{body}</div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
