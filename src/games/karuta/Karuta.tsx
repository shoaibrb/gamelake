"use client";

/**
 * Hyakunin Isshu karuta (百人一首かるた) against Hops, in the 「平安の座敷」 look Shoaib approved (21 Nov 2026, canvas "GameLake Japan games:
 * looks and HUDs", karuta look A): a tatami room with brocade borders, Hops' cards upside down across the top, yours below, the
 * reader's card filling as the poem is read, and the cards left on each side. Own frame (Cozy kit). Rules in engine.ts.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import type { Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import {
  AFTER_MS,
  close,
  current,
  deal,
  decidedAt,
  hopsAt,
  next,
  onTable,
  poems,
  readLength,
  SIDE_N,
  shown,
  touch,
  type Game,
  type Level,
  type Poem,
  type Take,
  type Who,
} from "./engine";
import { krStrings, type KrStrings } from "./strings";
import s from "./karuta.module.css";

const PICK = "gl-karuta-pick";
type Pick = { level: Level; romaji: boolean; kim: boolean };

function readPick(locale: Locale): Pick {
  const romaji = locale !== "ja";
  try {
    const p = JSON.parse(localStorage.getItem(PICK) ?? "null") as Partial<Pick> | null;
    return {
      level: p?.level === "easy" || p?.level === "hard" ? p.level : "medium",
      romaji: typeof p?.romaji === "boolean" ? p.romaji : romaji,
      kim: p?.kim !== false,
    };
  } catch {
    return { level: "medium", romaji, kim: true };
  }
}

/** A torifuda: the second half of the poem in three vertical kana lines, or in romaji. */
function Fuda({ p, romaji }: { p: Poem; romaji: boolean }) {
  if (romaji) {
    // a line may wrap only between morae (zero-width spaces), never inside one
    const lines = p.shimoR.join("\u200b").split("\u200b \u200b");
    return (
      <span className={s.fuda} data-r="1">
        <span className={s.face}>
          {lines.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </span>
      </span>
    );
  }
  return (
    <span className={s.fuda} lang="ja">
      <span className={s.face}>
        {p.fuda.map((l, i) => (
          <span key={i} className={s.col}>
            {l}
          </span>
        ))}
      </span>
    </span>
  );
}

/** One half of the reading, the morae read so far in ink (the rest keep their room so nothing jumps). */
function Line({ k, r, n, kim, romaji }: { k: string[]; r: string[]; n: number; kim: number; romaji: boolean }) {
  let real = 0;
  return (
    <span className={s.line}>
      <span className={s.kana} lang="ja">
        {k.map((m, i) => {
          if (m !== " ") real++;
          return (
            <span key={i} data-on={i < n || undefined} data-kim={(m !== " " && real <= kim) || undefined}>
              {m === " " ? "　" : m}
            </span>
          );
        })}
      </span>
      {romaji && (
        <span className={s.roma}>
          {r.map((m, i) => (
            <span key={i} data-on={i < n || undefined}>
              {m}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

/** The table's view (tables/src/plugins/karuta.ts), seat order. */
type KV = {
  sides: [number[], number[]];
  at: number;
  n: number;
  poem: number;
  closed: boolean;
  locked: [boolean, boolean];
  faults: [number, number];
  takes: Take[];
  last: Game["last"];
  done: boolean;
  winner: Who | null;
  readAt: number;
  seq: number;
};

/** The table's view as a Game seen from `me` (side 0 = mine), so the online table draws like the game against Hops. */
function fromView(v: KV, me: number): Game {
  const o = (x: number) => (x === me ? 0 : 1) as Who;
  const pair = <T,>(a: [T, T]): [T, T] => (me === 0 ? [a[0], a[1]] : [a[1], a[0]]);
  const reads: number[] = Array(v.n).fill(-1);
  if (v.at >= 0 && v.at < v.n) reads[v.at] = v.poem;
  return {
    sides: pair(v.sides),
    reads,
    at: v.at,
    locked: pair(v.locked),
    closed: v.closed,
    takes: v.takes.map((x) => ({ ...x, by: o(x.by), from: o(x.from) })),
    faults: pair(v.faults),
    last: v.last ? { ...v.last, who: o(v.last.who) } : null,
    rng: 0,
    done: v.done,
    winner: v.winner === null ? null : o(v.winner),
    seq: v.seq,
  };
}

const firstVerse = (a: string[]) => a.slice(0, Math.max(1, a.indexOf(" "))).join("");

export function Karuta({ locale }: { locale: Locale }) {
  const t: KrStrings = krStrings[locale];
  const z = COZY[locale];
  const ctl = useCozy();
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [mode, setMode] = useState<"solo" | "online">("solo");
  const [pending, setPending] = useState<number | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const [pick, setPick] = useState<Pick>({ level: "medium", romaji: locale !== "ja", kim: true });
  const [g, setG] = useState<Game | null>(null);
  const [t0, setT0] = useState(0);
  const [now, setNow] = useState(0);
  const [hint, setHint] = useState<number | null>(null);
  const [note, setNote] = useState<{ text: string; kind: string } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const coached = useRef(false);
  const recorded = useRef(false);
  const particles = useRef<ParticlesHandle>(null);
  const gRef = useRef<Game | null>(null);
  gRef.current = g;
  const { level, romaji, kim } = pick;
  const online = mode === "online";

  useEffect(() => setPick(readPick(locale)), [locale]);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /* ---- online: the table deals, reads and judges (tables/src/plugins/karuta.ts) ---- */
  const table = useTable({
    game: "karuta",
    locale,
    onNoOpponent: () => {
      setMode("solo");
      startSolo();
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "karuta",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const kv = online ? (round.view?.g as KV | undefined) : undefined;
  const me = online ? (round.view?.you ?? 0) : 0;
  const og = useMemo(() => (kv ? fromView(kv, me) : null), [kv, me]);
  /** The game on screen: the table's when online, else the one against Hops. */
  const G = online ? og : g;
  const T0 = online ? (kv ? table.local(kv.readAt) : 0) : t0;
  const oppName = online ? round.nameOf(1 - me) || "Hops" : "Hops";
  useEffect(() => setPending(null), [G?.seq]);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setPhase("play");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // a link from Together (`?play=…`) skips the start card and opens the online step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) startOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const startOnline = () => {
    unlock();
    setEnd(null);
    table.setProblem(null);
    setMode("online");
    setPhase("play");
  };
  const toMenu = () => {
    if (online) table.leave();
    setMode("solo");
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);

  const start = () => {
    if (online) table.leave();
    setMode("solo");
    startSolo();
  };
  function startSolo() {
    unlock();
    try {
      localStorage.setItem(PICK, JSON.stringify(pick));
    } catch {
      /* storage unavailable */
    }
    setEnd(null);
    coached.current = false;
    recorded.current = false;
    setHint(null);
    setNote({ text: t.ready, kind: "ready" });
    setG(deal(Math.floor(Math.random() * 2 ** 31), level));
    setPhase("play");
    say("idle", t.start);
  }

  // the clock: a tick while a poem is read
  const reading = !!G && !G.done && !G.closed && G.at >= 0;
  useEffect(() => {
    if (!reading) return;
    const id = setInterval(() => setNow(Date.now()), 50);
    return () => clearInterval(id);
  }, [reading]);

  // the reader: the first poem after a moment, the next one after each poem closes
  useEffect(() => {
    if (online || !g || phase !== "play" || g.done || !g.closed) return;
    const id = setTimeout(
      () => {
        const at = Date.now();
        setT0(at);
        setNow(at);
        setHint(null);
        setNote(null);
        setG((cur) => (cur && cur.closed && !cur.done ? next(cur) : cur));
      },
      g.at < 0 ? 1800 : AFTER_MS,
    );
    return () => clearTimeout(id);
  }, [g, phase]);

  // during a read: Hops' grab, and the end of a read nobody took
  const at = g?.at ?? -1;
  const live = !!g && reading && onTable(g, current(g));
  useEffect(() => {
    if (online || !reading || !g) return;
    const poem = current(g);
    const p = poems[poem];
    const ids: ReturnType<typeof setTimeout>[] = [];
    if (live && !g.locked[1]) {
      const when = hopsAt(p, level, Math.random());
      ids.push(
        setTimeout(() => {
          const cur = gRef.current;
          if (!cur || cur.at !== at || cur.closed) return;
          setG(touch(cur, 1, poem, 0, when)[0]);
        }, Math.max(0, t0 + when - Date.now())),
      );
    }
    ids.push(
      setTimeout(
        () => setG((cur) => (cur && cur.at === at ? close(cur) : cur)),
        Math.max(0, t0 + readLength(p) + 900 - Date.now()),
      ),
    );
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, reading, live, g?.locked[1], level, t0, online]);

  // what just happened
  useEffect(() => {
    const l = G?.last;
    if (!l) return;
    if (l.kind === "take") {
      const sent = l.sent !== null ? ` · ${l.who === 0 ? t.sentHops : t.sentYou}` : "";
      setNote({ text: (l.who === 0 ? t.youTook : online ? t.oppTook(oppName) : t.hopsTook) + (online ? "" : sent), kind: l.who === 0 ? "you" : "hops" });
      if (l.who === 0) {
        sfx.win();
        haptic(20);
        say("win", t.quipYou);
      } else {
        sfx.snap();
        say("happy", t.quipHops);
      }
    } else {
      setNote({ text: l.who === 0 ? t.fault : t.oppFault(oppName), kind: l.who === 0 ? "fault" : "dead" });
      sfx.boom();
      haptic([30, 30, 60]);
      say("lost", t.quipFault);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [G?.seq]);

  // a dead card read to the end, and a new poem clears the sign
  useEffect(() => {
    if (G && !G.closed && !G.last) setNote(null);
    if (G && G.closed && !G.done && G.at >= 0 && !G.last && G.reads[G.at] >= 0 && !onTable(G, current(G))) setNote({ text: t.dead, kind: "dead" });
  }, [G, t]);

  // the game ends
  useEffect(() => {
    if (online || !g || !g.done || recorded.current) return;
    recorded.current = true;
    const result = g.winner === 0 ? "won" : g.winner === 1 ? "lost" : "draw";
    const fr = finishVs("karuta", level, result, profile, coached.current);
    setProfile(fr.profile);
    if (result === "won") particles.current?.fireworks();
    const mine = g.takes.filter((x) => x.by === 0);
    const avg = mine.length ? mine.reduce((a, x) => a + x.ms, 0) / mine.length / 1000 : null;
    const id = setTimeout(
      () =>
        setEnd({
          result,
          title: result === "won" ? t.wonTitle : result === "lost" ? t.lostTitle : t.drawTitle,
          body: `${t.you} ${g.sides[0].length} · Hops ${g.sides[1].length} · ${t.left}`,
          cells: [
            { label: t.taken, value: String(mine.length) },
            { label: t.faults, value: String(g.faults[0]) },
            { label: t.reaction, value: avg === null ? "—" : t.sec(avg.toFixed(2)) },
          ],
          xp: fr.xp,
          hats: fr.hats,
          leveled: fr.leveled,
          primary: { label: t.again, onClick: start },
          secondary: { label: t.change, onClick: () => setPhase("menu") },
        }),
      900,
    );
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g?.done]);

  /* ---- your touch ---- */
  const onCard = (card: number, el: HTMLElement) => {
    if (online) {
      if (!G || !kv || G.done || G.closed || G.locked[0] || pending !== null) return;
      // the table judges; `e` = how far into the read this screen was
      table.send({ t: "live", d: { card, e: Math.max(0, Date.now() - T0), at: kv.at } });
      setPending(card);
      sfx.tap();
      const r = el.getBoundingClientRect();
      if (card === kv.poem) particles.current?.burst(r.left + r.width / 2, r.top + r.height / 2);
      return;
    }
    if (!g || g.done || g.closed || g.at < 0) return;
    const p = poems[current(g)];
    const elapsed = Date.now() - t0;
    const [ng, res] = touch(g, 0, card, Math.max(0, elapsed - decidedAt(p)), elapsed);
    if (res === "ignored") return;
    if (res === "took") {
      const r = el.getBoundingClientRect();
      particles.current?.burst(r.left + r.width / 2, r.top + r.height / 2);
    }
    setHint(null);
    setG(ng);
  };

  const useTeach = () => {
    if (!g || g.closed || g.at < 0) {
      say("think", t.teachWait);
      return;
    }
    coached.current = true;
    const poem = current(g);
    const p = poems[poem];
    if (!onTable(g, poem)) {
      setHint(null);
      say("think", t.teachDead);
      return;
    }
    setHint(poem);
    const a = romaji ? firstVerse(p.kamiR) : firstVerse(p.kamiK);
    const b = romaji ? firstVerse(p.shimoR) : firstVerse(p.shimoK);
    say("think", t.teachFind(a, b));
  };

  /* ---- view ---- */
  const levelLabel = level === "easy" ? t.easy : level === "hard" ? t.hard : t.medium;
  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.title} · ${online ? o.online : levelLabel}`, stamp: <span className={s.seal}>札</span> }), [t, levelLabel, online, o.online]);
  const poem = G && G.at >= 0 && G.at < G.reads.length && current(G) >= 0 ? poems[current(G)] : null;
  const elapsed = reading ? Math.max(0, now - T0) : poem ? 1e9 : 0;
  const shownNow = poem ? shown(poem, elapsed) : { kami: 0, shimo: 0 };
  const progress = poem ? Math.min(1, elapsed / readLength(poem)) : 0;
  const mine = G?.takes.filter((x) => x.by === 0) ?? [];
  const avg = mine.length ? (mine.reduce((a, x) => a + x.ms, 0) / mine.length / 1000).toFixed(2) : null;

  const side = (who: 0 | 1) =>
    G && (
      <div className={s.side} data-who={who} aria-label={who === 0 ? t.yourSide : t.hopsSide}>
        {G.sides[who].map((c) => (
          <button
            key={c}
            type="button"
            className={s.card}
            data-hint={hint === c || undefined}
            data-fresh={G.last?.sent === c || undefined}
            data-pend={pending === c || undefined}
            disabled={!reading || G.locked[0]}
            onClick={(e) => onCard(c, e.currentTarget)}
            aria-label={poems[c].shimo}
          >
            <Fuda p={poems[c]} romaji={romaji} />
          </button>
        ))}
      </div>
    );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t.kicker}
      title={<span className={s.titleText}>{t.title}</span>}
      blurb={t.blurb}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[2, 0, 1, 16, 76].map((i, k) => (
            <span key={i} style={{ transform: `rotate(${(k - 2) * 7}deg) translateY(${Math.abs(k - 2) * 6}px)` } as CSSProperties}>
              <Fuda p={poems[i]} romaji={false} />
            </span>
          ))}
        </div>
      }
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={level}
      onDiff={(id) => setPick((p) => ({ ...p, level: id as Level }))}
      extra={
        <>
          <span className={cz.label}>{t.options}</span>
          <div className={cz.diffs}>
            <button type="button" role="switch" aria-checked={romaji} className={cz.diff} data-on={romaji || undefined} onClick={() => setPick((p) => ({ ...p, romaji: !p.romaji }))}>
              <b>{t.romaji}</b>
            </button>
            <button type="button" role="switch" aria-checked={kim} className={cz.diff} data-on={kim || undefined} onClick={() => setPick((p) => ({ ...p, kim: !p.kim }))}>
              <b>{t.kimariji}</b>
            </button>
          </div>
        </>
      }
      cards={
        onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.users} />, title: o.online, sub: t.onlineSub, badge: "2", onClick: startOnline }]
          : []
      }
      playLabel={z.play}
      onPlay={start}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="karuta"
      modes={[{ id: level, label: levelLabel }]}
      mode={level}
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
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={hint !== null ? quip : null}
      teach={phase === "play" && !online && g && !g.done ? { onClick: useTeach, disabled: !!end } : null}
      overlay={online && phase === "play" && !end && round.view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="karuta" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <span className={s.heri} data-at="top" aria-hidden="true" />
        <span className={s.heri} data-at="bottom" aria-hidden="true" />
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? (online ? o.online : `${levelLabel} · ${t.cardsEach(SIDE_N[level])}`) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" && G ? (
              <>
                <CozyStat label={t.yourSide} value={G.sides[0].length} />
                <CozyStat label={oppName} value={G.sides[1].length} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "play" && online && !G ? (
          <div className={cz.body} />
        ) : phase === "menu" || !G ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <div className={cz.body}>
            <div
              className={s.table}
              data-romaji={romaji || undefined}
              data-online={online || undefined}
              style={{ "--n": Math.max(G.sides[0].length, G.sides[1].length, 1), "--n2": Math.ceil(Math.max(G.sides[0].length, G.sides[1].length, 1) / 2) } as CSSProperties}
            >
              <div className={s.hops}>{side(1)}</div>
              <div className={s.rule} aria-hidden="true" />
              <div className={s.mine}>{side(0)}</div>

              <section className={`${s.paper} ${s.reader}`} aria-live="polite">
                <div className={s.readHead}>
                  <span>{t.reader}</span>
                  <span>{G.at >= 0 ? t.poemOf(Math.min(G.at + 1, G.reads.length), G.reads.length) : ""}</span>
                </div>
                {poem ? (
                  <>
                    <Line k={poem.kamiK} r={poem.kamiR} n={shownNow.kami} kim={kim ? poem.kim : 0} romaji={romaji} />
                    <Line k={poem.shimoK} r={poem.shimoR} n={shownNow.shimo} kim={0} romaji={romaji} />
                    {G.closed && (
                      <span className={s.poet} lang="ja">
                        {poem.poet}
                        {romaji ? ` (${poem.poetR})` : ""} · {t.no(poem.no)}
                      </span>
                    )}
                  </>
                ) : (
                  <span className={s.wait}>{t.ready}</span>
                )}
                <span className={s.bar}>
                  <span style={{ width: `${progress * 100}%` }} />
                </span>
              </section>

              <section className={`${s.paper} ${s.score}`}>
                <div className={s.count}>
                  <b>{G.sides[0].length}</b>
                  <span>
                    {t.left} · {t.you}
                  </span>
                </div>
                <div className={s.count} data-hops="1">
                  <b>{G.sides[1].length}</b>
                  <span>
                    {t.left} · {oppName}
                  </span>
                </div>
                <div className={s.statLine}>
                  {t.reaction} {avg === null ? "—" : t.sec(avg)} · {t.faults} {G.faults[0]}
                </div>
              </section>

              {note && (
                <span className={s.note} data-kind={note.kind} role="status">
                  {note.text}
                </span>
              )}
            </div>
          </div>
        )}
        {online && phase === "play" && (
          <div className={cz.dock}>
            <OnlineBar table={table} locale={locale} />
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
