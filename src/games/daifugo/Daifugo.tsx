"use client";

/**
 * Daifugō / President (大富豪) against three bots, in the 「ネオン居酒屋」 look Shoaib approved (21 Nov 2026, canvas "GameLake Japan games:
 * looks and HUDs", look A): a night izakaya counter under paper lanterns, a pink neon sign, rank badges on every seat and the house rules
 * (8 cut, revolution) always on show. Own frame (Cozy kit). A match is 3 or 5 games; from the second game the poorest swap their best
 * cards with the richest.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, useCozy } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import type { Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import {
  JOKER,
  RANKS,
  SUITS,
  botMove,
  deal,
  giveBack,
  legalPlays,
  pass,
  placePoints,
  play,
  playFrom,
  rankOf,
  suitOf,
  teach,
  weakest,
  type Game,
  type Level,
  type Play,
  type Seat,
} from "./engine";
import { dfStrings, type DfStrings } from "./strings";
import s from "./daifugo.module.css";

const PICK = "gl-daifugo-pick";
const LENGTHS = [3, 5] as const;
type Len = (typeof LENGTHS)[number];
type Match = { game: number; total: Len; pts: [number, number, number, number]; ranks: Seat[] | null; firsts: number; best: number };
const NAMES = ["", "Mika", "Hops", "Ren"];
/** Finish place → rank name index (0 大富豪, 1 富豪, 3 貧民, 4 大貧民; 2 平民 = no rank yet). */
const PLACE_RANK = [0, 1, 3, 4];

function readPick(): { level: Level; len: Len } {
  try {
    const p = JSON.parse(localStorage.getItem(PICK) ?? "null") as { level?: Level; len?: number } | null;
    return { level: p?.level === "easy" || p?.level === "hard" ? p.level : "medium", len: p?.len === 3 ? 3 : 5 };
  } catch {
    return { level: "medium", len: 5 };
  }
}

const shapeOf = (t: DfStrings, p: Play) =>
  p.kind === "run" ? t.shape.run(p.n) : [t.shape.single, t.shape.pair, t.shape.triple, t.shape.quad][p.n - 1] ?? t.shape.quad;
const rankText = (t: DfStrings, p: Play) => (p.rank >= 13 ? t.joker : RANKS[p.rank]);
/** "J ×2", "10♦", "5–7♠", "Joker". */
const shortPlay = (t: DfStrings, p: Play) => {
  if (p.kind === "run") return `${RANKS[p.rank]}–${RANKS[p.rank + p.n - 1]}${SUITS[p.suit ?? 0]}`;
  if (p.n === 1) return p.cards[0] === JOKER ? t.joker : `${RANKS[rankOf(p.cards[0])]}${SUITS[suitOf(p.cards[0])]}`;
  return `${rankText(t, p)} ×${p.n}`;
};

function PCard({ id, small }: { id: number; small?: boolean }) {
  if (id === JOKER)
    return (
      <span className={`${s.pc} ${s.joker}`} data-small={small || undefined}>
        <b>JOKER</b>
        <i>★</i>
      </span>
    );
  const su = suitOf(id);
  return (
    <span className={s.pc} data-red={su === 1 || su === 2 || undefined} data-small={small || undefined}>
      <b>
        {RANKS[rankOf(id)]}
        <br />
        {SUITS[su]}
      </b>
      <i>{SUITS[su]}</i>
    </span>
  );
}

export function Daifugo({ locale }: { locale: Locale }) {
  const t = dfStrings[locale];
  const z = COZY[locale];
  const ctl = useCozy();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [level, setLevel] = useState<Level>("medium");
  const [len, setLen] = useState<Len>(5);
  const [g, setG] = useState<Game | null>(null);
  const [match, setMatch] = useState<Match | null>(null);
  const [sel, setSel] = useState<number[]>([]);
  const [hint, setHint] = useState<number[] | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.yourLead);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const coached = useRef(false);
  const recorded = useRef(false);
  const scored = useRef<Game | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const names = useMemo(() => [t.you, ...NAMES.slice(1)], [t.you]);

  useEffect(() => {
    const p = readPick();
    setLevel(p.level);
    setLen(p.len);
  }, []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const newGame = useCallback((ranks: Seat[] | null) => {
    setG(deal(Math.floor(Math.random() * 2 ** 31), ranks));
    setSel([]);
    setHint(null);
    setNote(null);
  }, []);

  const start = () => {
    unlock();
    try {
      localStorage.setItem(PICK, JSON.stringify({ level, len }));
    } catch {
      /* storage unavailable */
    }
    setEnd(null);
    coached.current = false;
    recorded.current = false;
    scored.current = null;
    setMatch({ game: 1, total: len, pts: [0, 0, 0, 0], ranks: null, firsts: 0, best: 4 });
    newGame(null);
    setPhase("play");
  };

  // what just happened: a short sign over the table
  useEffect(() => {
    const l = g?.last;
    if (!l) return;
    const msg = l.rev ? t.revolution : l.cut ? t.cut : l.cleared ? t.cleared : null;
    if (l.play) sfx.tap();
    if (!msg) return;
    setNote(msg);
    if (l.rev) {
      sfx.boom();
      haptic([30, 30, 60]);
    } else sfx.pop();
    const id = setTimeout(() => setNote(null), 1300);
    return () => clearTimeout(id);
  }, [g?.seq, g?.last, t]);

  // the bots' swap and moves, one step at a time
  useEffect(() => {
    if (!g || phase !== "play" || g.phase === "done") return;
    if (g.phase === "give") {
      const o = g.owe.find((x) => x.from !== 0);
      if (!o) return;
      const id = setTimeout(() => setG((cur) => (cur ? giveBack(cur, o.from, weakest(cur.hands[o.from], o.n)) : cur)), 500);
      return () => clearTimeout(id);
    }
    if (g.turn === 0) return;
    const youOut = g.out.includes(0);
    const id = setTimeout(
      () =>
        setG((cur) => {
          if (!cur || cur.turn === 0 || cur.phase !== "play") return cur;
          const p = botMove(cur, level);
          return p ? play(cur, p) : pass(cur);
        }),
      youOut ? 380 : g.last?.cleared ? 1100 : 760,
    );
    return () => clearTimeout(id);
  }, [g, phase, level]);

  // your turn's line
  useEffect(() => {
    if (!g || phase !== "play") return;
    if (g.phase === "give") {
      const o = g.owe.find((x) => x.from === 0);
      if (o) say("think", t.giveHint(o.n, names[o.to]));
      return;
    }
    if (g.phase === "play" && g.turn === 0) say("idle", g.field ? t.yourTurn : t.yourLead);
  }, [g, phase, say, t, names]);

  // a game ends: points and ranks
  useEffect(() => {
    if (!g || g.phase !== "done" || scored.current === g || !match) return;
    scored.current = g;
    const place = g.out.indexOf(0);
    setMatch((m) => {
      if (!m) return m;
      const pts = [...m.pts] as Match["pts"];
      g.out.forEach((seat, i) => (pts[seat] += placePoints(i)));
      return { ...m, pts, ranks: [...g.out], firsts: m.firsts + (place === 0 ? 1 : 0), best: Math.min(m.best, PLACE_RANK[place]) };
    });
    if (place === 0) {
      sfx.win();
      particles.current?.burst(window.innerWidth / 2, window.innerHeight / 2);
    }
    say(place <= 1 ? "lost" : "win", t.out(t.you, t.ranks[PLACE_RANK[place]]));
  }, [g, match, say, t]);

  const finishMatch = useCallback(
    (m: Match) => {
      if (recorded.current) return;
      recorded.current = true;
      const top = Math.max(...m.pts);
      const leaders = m.pts.filter((p) => p === top).length;
      const result = m.pts[0] < top ? "lost" : leaders > 1 ? "draw" : "won";
      const fr = finishVs("daifugo", level, result, profile, coached.current);
      setProfile(fr.profile);
      if (result === "won") particles.current?.fireworks();
      const order = [0, 1, 2, 3].sort((a, b) => m.pts[b] - m.pts[a]);
      setEnd({
        result,
        title: result === "won" ? t.wonTitle : result === "lost" ? t.lostTitle : t.drawTitle,
        body: order.map((seat) => `${names[seat]} ${m.pts[seat]}`).join(" · "),
        cells: [
          { label: t.points, value: String(m.pts[0]) },
          { label: t.firstPlaces, value: `${m.firsts} / ${m.total}` },
          { label: t.bestRank, value: t.ranks[m.best] },
        ],
        xp: fr.xp,
        hats: fr.hats,
        leveled: fr.leveled,
        primary: { label: t.again, onClick: start },
        secondary: { label: t.change, onClick: () => setPhase("menu") },
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, profile, t, names],
  );

  const nextGame = () => {
    if (!match || !g) return;
    if (match.game >= match.total) {
      finishMatch(match);
      return;
    }
    setMatch({ ...match, game: match.game + 1 });
    newGame(g.out as Seat[]);
  };

  /* ---- your moves ---- */
  const myOwe = g?.phase === "give" ? g.owe.find((o) => o.from === 0) : undefined;
  const mine = !!g && g.phase === "play" && g.turn === 0;
  const chosen = useMemo(() => (g && mine && sel.length ? playFrom(sel, g) : null), [g, mine, sel]);
  const canPlayAny = useMemo(() => (g && mine ? legalPlays(g).length > 0 : false), [g, mine]);
  const toggle = (id: number) => {
    if (!g || (!mine && !myOwe)) return;
    setHint(null);
    sfx.tap();
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : myOwe && cur.length >= myOwe.n ? [...cur.slice(1), id] : [...cur, id]));
  };
  const doPlay = () => {
    if (!g || !chosen) return;
    setSel([]);
    setG(play(g, chosen));
  };
  const doPass = () => {
    if (!g || !mine || !g.field) return;
    setSel([]);
    setG(pass(g));
  };
  const doGive = () => {
    if (!g || !myOwe || sel.length !== myOwe.n) return;
    setG(giveBack(g, 0, sel));
    setSel([]);
  };
  const useTeach = () => {
    if (!g) return;
    coached.current = true;
    if (myOwe) {
      const w = weakest(g.hands[0], myOwe.n);
      setHint(w);
      setSel(w);
      say("think", t.teachGive);
      return;
    }
    if (!mine) return;
    const p = teach(g);
    if (!p) {
      setHint([]);
      say("think", t.teachPass);
      return;
    }
    setHint(p.cards);
    setSel(p.cards);
    say("think", t.teachPlay(shortPlay(t, p)));
  };

  /* ---- view ---- */
  const levelLabel = level === "easy" ? t.easy : level === "hard" ? t.hard : t.medium;
  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.title} · ${levelLabel}`, stamp: <span className={s.crown}>{t.ranks[0]}</span> }), [t, levelLabel]);
  const rankOfSeat = (seat: number) => {
    if (!match?.ranks) return 2;
    return PLACE_RANK[match.ranks.indexOf(seat as Seat)];
  };
  const badge = (seat: number) => {
    const r = rankOfSeat(seat);
    return (
      <span className={s.rank} data-r={r}>
        {t.ranks[r]}
      </span>
    );
  };
  const seat = (i: number, pos: string) => {
    if (!g) return null;
    const out = g.out.indexOf(i as Seat);
    const turn = g.phase === "play" && g.turn === i;
    return (
      <div className={s.seat} data-pos={pos} data-turn={turn || undefined}>
        <div className={s.av} aria-hidden="true">
          {names[i][0]}
        </div>
        <b>{names[i]}</b>
        {badge(i)}
        {out < 0 && (
          <div className={s.backs} aria-hidden="true">
            {g.hands[i].slice(0, 8).map((c) => (
              <span key={c} className={s.back} />
            ))}
          </div>
        )}
        <small>
          {out >= 0 ? t.out(names[i], t.ranks[PLACE_RANK[out]]) : `${t.cards(g.hands[i].length)}${turn ? ` · ${t.thinking}` : ""}`}
        </small>
        {g.passed[i] && g.field && out < 0 && <span className={s.passTag}>{t.passed}</span>}
      </div>
    );
  };

  return (
    <GameShell
      locale={locale}
      scene="daifugo"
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
      lesson={hint ? quip : null}
      teach={phase === "play" && g && (mine || myOwe) ? { onClick: useTeach, disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <span className={s.lantern} data-side="l" aria-hidden="true">
          酒
        </span>
        <span className={s.lantern} data-side="r" aria-hidden="true">
          宴
        </span>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? levelLabel : undefined}
          onMenu={phase === "play" ? () => setPhase("menu") : undefined}
          ctl={ctl}
          stats={
            phase === "play" && match ? (
              <>
                <CozyStat label={t.length} value={`${match.game}/${match.total}`} />
                <CozyStat label={t.points} value={match.pts[0]} />
              </>
            ) : undefined
          }
        />
        {phase === "menu" || !g || !match ? (
          <div className={cz.body}>
            <CozyStart
              locale={locale}
              kicker={t.kicker}
              title={<span className={s.neon}>{t.title}</span>}
              blurb={t.blurb}
              hero={
                <div className={s.hero} aria-hidden="true">
                  {[44, 45, 46, 47, JOKER].map((id, i) => (
                    <span key={id} style={{ transform: `rotate(${(i - 2) * 8}deg) translateY(${Math.abs(i - 2) * 5}px)` }}>
                      <PCard id={id} />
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
              onDiff={(id) => setLevel(id as Level)}
              extra={
                <>
                  <span className={cz.label}>{t.length}</span>
                  <div className={cz.diffs} role="radiogroup" aria-label={t.length}>
                    {LENGTHS.map((n) => (
                      <button key={n} type="button" role="radio" aria-checked={len === n} className={cz.diff} data-on={len === n || undefined} onClick={() => setLen(n)}>
                        <b>{t.games(n)}</b>
                      </button>
                    ))}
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
            <div className={s.table}>
              <div className={s.rules}>
                <span>{t.gameOf(match.game, match.total)}</span>
                <span className={s.cutChip}>⚡ {t.cut}</span>
                <span>{t.noLock}</span>
                <span data-on={g.rev || undefined}>{g.rev ? t.revOn : t.revOff}</span>
              </div>
              {seat(1, "left")}
              {seat(2, "top")}
              {seat(3, "right")}

              <div className={s.field} aria-live="polite">
                <div className={s.pile}>
                  {g.field?.cards.map((c) => (
                    <PCard key={c} id={c} />
                  ))}
                </div>
                <span className={s.fieldLabel}>
                  {g.field && g.by !== null ? t.playedBy(names[g.by], `${rankText(t, g.field)} ${shapeOf(t, g.field)}`) : g.phase === "give" || !g.last ? "" : t.cleared}
                </span>
                {note && <span className={s.note}>{note}</span>}
              </div>

              <div className={s.me}>
                <div className={s.av} aria-hidden="true">
                  {t.you[0]}
                </div>
                <div>
                  <b>{t.you}</b>
                  <br />
                  {badge(0)}
                </div>
              </div>

              <div className={s.btns}>
                {myOwe ? (
                  <button type="button" className={s.go} disabled={sel.length !== myOwe.n} onClick={doGive}>
                    {t.give(myOwe.n)}
                  </button>
                ) : (
                  <>
                    <button type="button" className={s.passBtn} disabled={!mine || !g.field} onClick={doPass}>
                      {t.pass}
                    </button>
                    <button type="button" className={s.go} disabled={!chosen} onClick={doPlay}>
                      {t.play}
                      {chosen ? ` · ${shortPlay(t, chosen)}` : ""}
                    </button>
                  </>
                )}
              </div>

              <div className={s.hand} data-wait={(!mine && !myOwe) || (mine && !canPlayAny) || undefined}>
                {g.hands[0].map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={s.cardBtn}
                    data-sel={sel.includes(c) || undefined}
                    data-hint={hint?.includes(c) || undefined}
                    disabled={!mine && !myOwe}
                    onClick={() => toggle(c)}
                    aria-pressed={sel.includes(c)}
                    aria-label={c === JOKER ? t.joker : `${RANKS[rankOf(c)]}${SUITS[suitOf(c)]}`}
                  >
                    <PCard id={c} />
                  </button>
                ))}
              </div>

              {g.phase === "done" && !end && (
                <div className={s.done} role="dialog" aria-label={t.gameEnd}>
                  <span className={s.doneKick}>
                    {t.gameEnd} · {t.gameOf(match.game, match.total)}
                  </span>
                  <ol>
                    {g.out.map((seatI, i) => (
                      <li key={seatI}>
                        <span className={s.rank} data-r={PLACE_RANK[i]}>
                          {t.ranks[PLACE_RANK[i]]}
                        </span>
                        <b>{names[seatI]}</b>
                        <i>
                          +{placePoints(i)} · {match.pts[seatI]}
                        </i>
                      </li>
                    ))}
                  </ol>
                  <button type="button" className={s.go} onClick={nextGame}>
                    {match.game >= match.total ? t.results : t.nextGame}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
