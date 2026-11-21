"use client";

/**
 * Hyakunin Isshu karuta (百人一首かるた) against Hops, in the 「平安の座敷」 look Shoaib approved (21 Nov 2026, canvas "GameLake Japan games:
 * looks and HUDs", karuta look A): a tatami room with brocade borders, Hops' cards upside down across the top, yours below, the
 * reader's card filling as the poem is read, and the cards left on each side. Own frame (Cozy kit). Rules in engine.ts.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, useCozy } from "../shared/cozy/Cozy";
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

const firstVerse = (a: string[]) => a.slice(0, Math.max(1, a.indexOf(" "))).join("");

export function Karuta({ locale }: { locale: Locale }) {
  const t: KrStrings = krStrings[locale];
  const z = COZY[locale];
  const ctl = useCozy();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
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

  useEffect(() => setPick(readPick(locale)), [locale]);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const start = () => {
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
  };

  // the clock: a tick while a poem is read
  const reading = !!g && !g.done && !g.closed && g.at >= 0;
  useEffect(() => {
    if (!reading) return;
    const id = setInterval(() => setNow(performance.now()), 50);
    return () => clearInterval(id);
  }, [reading]);

  // the reader: the first poem after a moment, the next one after each poem closes
  useEffect(() => {
    if (!g || phase !== "play" || g.done || !g.closed) return;
    const id = setTimeout(
      () => {
        const at = performance.now();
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
    if (!reading || !g) return;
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
        }, Math.max(0, t0 + when - performance.now())),
      );
    }
    ids.push(
      setTimeout(
        () => setG((cur) => (cur && cur.at === at ? close(cur) : cur)),
        Math.max(0, t0 + readLength(p) + 900 - performance.now()),
      ),
    );
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, reading, live, g?.locked[1], level, t0]);

  // what just happened
  useEffect(() => {
    const l = g?.last;
    if (!l) return;
    if (l.kind === "take") {
      const sent = l.sent !== null ? ` · ${l.who === 0 ? t.sentHops : t.sentYou}` : "";
      setNote({ text: (l.who === 0 ? t.youTook : t.hopsTook) + sent, kind: l.who === 0 ? "you" : "hops" });
      if (l.who === 0) {
        sfx.win();
        haptic(20);
        say("win", t.quipYou);
      } else {
        sfx.snap();
        say("happy", t.quipHops);
      }
    } else {
      setNote({ text: t.fault, kind: "fault" });
      sfx.boom();
      haptic([30, 30, 60]);
      say("lost", t.quipFault);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g?.seq]);

  // a dead card read to the end
  useEffect(() => {
    if (g && g.closed && !g.done && g.at >= 0 && !g.last && !onTable(g, current(g))) setNote({ text: t.dead, kind: "dead" });
  }, [g, t]);

  // the game ends
  useEffect(() => {
    if (!g || !g.done || recorded.current) return;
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
    if (!g || g.done || g.closed || g.at < 0) return;
    const p = poems[current(g)];
    const elapsed = performance.now() - t0;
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
  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.title} · ${levelLabel}`, stamp: <span className={s.seal}>札</span> }), [t, levelLabel]);
  const poem = g && g.at >= 0 && g.at < g.reads.length ? poems[current(g)] : null;
  const elapsed = reading ? now - t0 : poem ? 1e9 : 0;
  const shownNow = poem ? shown(poem, elapsed) : { kami: 0, shimo: 0 };
  const progress = poem ? Math.min(1, elapsed / readLength(poem)) : 0;
  const mine = g?.takes.filter((x) => x.by === 0) ?? [];
  const avg = mine.length ? (mine.reduce((a, x) => a + x.ms, 0) / mine.length / 1000).toFixed(2) : null;

  const side = (who: 0 | 1) =>
    g && (
      <div className={s.side} data-who={who} aria-label={who === 0 ? t.yourSide : t.hopsSide}>
        {g.sides[who].map((c) => (
          <button
            key={c}
            type="button"
            className={s.card}
            data-hint={hint === c || undefined}
            data-fresh={g.last?.sent === c || undefined}
            disabled={!reading || g.locked[0]}
            onClick={(e) => onCard(c, e.currentTarget)}
            aria-label={poems[c].shimo}
          >
            <Fuda p={poems[c]} romaji={romaji} />
          </button>
        ))}
      </div>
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
      teach={phase === "play" && g && !g.done ? { onClick: useTeach, disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <span className={s.heri} data-at="top" aria-hidden="true" />
        <span className={s.heri} data-at="bottom" aria-hidden="true" />
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? `${levelLabel} · ${t.cardsEach(SIDE_N[level])}` : undefined}
          onMenu={phase === "play" ? () => setPhase("menu") : undefined}
          ctl={ctl}
          stats={
            phase === "play" && g ? (
              <>
                <CozyStat label={t.yourSide} value={g.sides[0].length} />
                <CozyStat label="Hops" value={g.sides[1].length} />
              </>
            ) : undefined
          }
        />
        {phase === "menu" || !g ? (
          <div className={cz.body}>
            <CozyStart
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
              cards={[]}
              playLabel={z.play}
              onPlay={start}
            />
          </div>
        ) : (
          <div className={cz.body}>
            <div
              className={s.table}
              data-romaji={romaji || undefined}
              style={{ "--n": Math.max(g.sides[0].length, g.sides[1].length, 1), "--n2": Math.ceil(Math.max(g.sides[0].length, g.sides[1].length, 1) / 2) } as CSSProperties}
            >
              <div className={s.hops}>{side(1)}</div>
              <div className={s.rule} aria-hidden="true" />
              <div className={s.mine}>{side(0)}</div>

              <section className={`${s.paper} ${s.reader}`} aria-live="polite">
                <div className={s.readHead}>
                  <span>{t.reader}</span>
                  <span>{g.at >= 0 ? t.poemOf(Math.min(g.at + 1, g.reads.length), g.reads.length) : ""}</span>
                </div>
                {poem ? (
                  <>
                    <Line k={poem.kamiK} r={poem.kamiR} n={shownNow.kami} kim={kim ? poem.kim : 0} romaji={romaji} />
                    <Line k={poem.shimoK} r={poem.shimoR} n={shownNow.shimo} kim={0} romaji={romaji} />
                    {g.closed && (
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
                  <b>{g.sides[0].length}</b>
                  <span>
                    {t.left} · {t.you}
                  </span>
                </div>
                <div className={s.count} data-hops="1">
                  <b>{g.sides[1].length}</b>
                  <span>{t.left} · Hops</span>
                </div>
                <div className={s.statLine}>
                  {t.reaction} {avg === null ? "—" : t.sec(avg)} · {t.faults} {g.faults[0]}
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
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
