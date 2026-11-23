"use client";

/**
 * Hanafuda Koi-Koi (花札 こいこい) against Hops, in the "漆と金" look Shoaib approved (21 Nov 2026, canvas "GameLake Japan games:
 * looks and HUDs", look A): black lacquer, gold lines, the table's cards on a dark felt, scoring plates left and right on wide
 * screens, the こいこい / 勝負 call as a gold card. Own frame (Cozy kit): own bar, start card and end card. A match is 3, 6 or 12
 * months; the winner of a month deals the next.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import type { Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { peekPlayLink } from "../shared/playLink";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";

import {
  CARDS,
  botKoi,
  botMove,
  botPick,
  deal,
  decide,
  matchesOf,
  pick,
  play,
  pointsOf,
  progressOf,
  teach,
  yakuOf,
  type Level,
  type Round,
  type Side,
  type YakuId,
} from "./engine";
import { HBack, HCard } from "./Card";
import { koiStrings, type KoiStrings } from "./strings";
import s from "./koikoi.module.css";

const PICK = "gl-koikoi-pick";
const LENGTHS = [3, 6, 12] as const;
type Len = (typeof LENGTHS)[number];
type Match = { month: number; total: Len; score: [number, number]; won: [number, number]; best: { id: YakuId; pts: number } | null; dealer: Side };
const STEP_MS = 700;

function readPick(): { level: Level; len: Len } {
  try {
    const p = JSON.parse(localStorage.getItem(PICK) ?? "null") as { level?: Level; len?: number } | null;
    const level = p?.level === "easy" || p?.level === "hard" ? p.level : "medium";
    const len = (LENGTHS as readonly number[]).includes(p?.len ?? 0) ? (p!.len as Len) : 6;
    return { level, len };
  } catch {
    return { level: "medium", len: 6 };
  }
}

const cardName = (t: KoiStrings, locale: Locale, id: number) => {
  const c = CARDS[id];
  const mn = t.monthNames[c.month];
  const k = t.kinds[c.kind];
  if (locale === "ja") return `${mn}の${k}`;
  if (locale === "ko") return `${mn} ${k}`;
  return `${mn} (${k.toLowerCase()})`;
};

/** The yaku a pile is closest to, for the plates: label, have / need, sorted nearest first. */
function nearYaku(t: KoiStrings, pile: number[]) {
  const p = progressOf(pile);
  const rows: { k: string; have: number; need: number }[] = [
    { k: t.progress.bright, have: p.bright, need: p.bright >= 3 ? Math.min(5, p.bright + 1) : 3 },
    { k: t.progress.shikacho, have: p.shikacho, need: 3 },
    { k: t.progress.red, have: p.red, need: 3 },
    { k: t.progress.blue, have: p.blue, need: 3 },
    { k: t.progress.tane, have: p.tane, need: Math.max(5, p.tane + (p.tane >= 5 ? 1 : 0)) },
    { k: t.progress.ribbon, have: p.ribbon, need: Math.max(5, p.ribbon + (p.ribbon >= 5 ? 1 : 0)) },
    { k: t.progress.kasu, have: p.kasu, need: Math.max(10, p.kasu + (p.kasu >= 10 ? 1 : 0)) },
  ];
  return rows.filter((r) => r.have > 0).sort((a, b) => b.have / b.need - a.have / a.need);
}

/** The round as the online table shows it to this seat (its own cards are side 0). */
type KoiView = { r: Round; month: number; total: number; score: [number, number]; won: [number, number]; ready: [boolean, boolean]; over: boolean; n: number };

export function KoiKoi({ locale }: { locale: Locale }) {
  const t = koiStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const z = COZY[locale];
  const ctl = useCozy();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [level, setLevel] = useState<Level>("medium");
  const [len, setLen] = useState<Len>(6);
  const [r0, setR] = useState<Round | null>(null);
  const [online, setOnline] = useState(false);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [match, setMatch] = useState<Match | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [hint, setHint] = useState<{ card: number; field: number | null } | null>(null);
  const [fresh, setFresh] = useState<Set<number>>(new Set());
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.yourTurn);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const coached = useRef(false);
  const recorded = useRef(false);
  const seen = useRef(0);
  const particles = useRef<ParticlesHandle>(null);

  useEffect(() => {
    const p = readPick();
    setLevel(p.level);
    setLen(p.len);
  }, []);
  const savePick = (l: Level, n: Len) => {
    try {
      localStorage.setItem(PICK, JSON.stringify({ level: l, len: n }));
    } catch {
      /* storage unavailable */
    }
  };

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online ----------------------------------------------------------------------------------
  const table = useTable({
    game: "koikoi",
    locale,
    onNoOpponent: () => {
      setOnline(false);
      start();
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mineE = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineE, key: Date.now() });
      if (!mineE) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "koikoi", active: online, profile, setProfile, setEnd, say, fireworks: () => particles.current?.fireworks() });
  const kv = online ? (round.view?.g as KoiView | undefined) : undefined;
  const r: Round | null = online ? (kv?.r ?? null) : r0;
  const oppName = online ? round.nameOf(1 - (round.view?.you ?? 0)) || t.hops : t.hops;
  const send = (m: Record<string, unknown>) => table.send({ t: "move", m });
  const goOnline = () => {
    unlock();
    table.setProblem(null);
    setOnline(true);
    setEnd(null);
    setPhase("play");
  };
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      goOnline();
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) goOnline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const newRound = useCallback((dealer: Side) => {
    const nr = deal(Math.floor(Math.random() * 2 ** 31), dealer);
    seen.current = 0;
    setR(nr);
    setSel(null);
    setHint(null);
    setFresh(new Set());
  }, []);

  const start = () => {
    unlock();
    if (online) table.leave();
    setOnline(false);
    savePick(level, len);
    setEnd(null);
    coached.current = false;
    recorded.current = false;
    setMatch({ month: 1, total: len, score: [0, 0], won: [0, 0], best: null, dealer: 0 });
    newRound(0);
    setPhase("play");
    say("idle", t.yourTurn);
  };

  // cards that just moved glow for a moment
  useEffect(() => {
    if (!r) return;
    if (r.log.length > seen.current) {
      const moved = r.log.slice(seen.current).flatMap((m) => (m.took.length ? m.took : [m.card]));
      seen.current = r.log.length;
      setFresh(new Set(moved));
      if (r.log[r.log.length - 1].took.length) sfx.pop();
      else sfx.tap();
      const id = setTimeout(() => setFresh(new Set()), 1100);
      return () => clearTimeout(id);
    }
  }, [r]);

  // Hops' turn, one step at a time
  useEffect(() => {
    if (online || !r || phase !== "play" || r.turn !== 1 || r.step === "done") return;
    const id = setTimeout(() => {
      setR((cur) => {
        if (!cur || cur.turn !== 1) return cur;
        if (cur.step === "play") {
          const m = botMove(cur, level);
          return play(cur, m.card, m.choice);
        }
        if (cur.step === "pickHand" || cur.step === "pickDraw") return pick(cur, botPick(cur));
        if (cur.step === "decide") {
          const koi = botKoi(cur, level);
          say(koi ? "happy" : "think", koi ? t.hopsKoi : t.hopsStop);
          return decide(cur, koi);
        }
        return cur;
      });
    }, r.step === "play" ? STEP_MS + 200 : STEP_MS);
    say("think", t.hopsTurn);
    return () => clearTimeout(id);
  }, [r, phase, level, say, t]);

  // your turn's line
  useEffect(() => {
    if (!r || r.turn !== 0) return;
    if (r.step === "play") say("idle", t.yourTurn);
    else if (r.step === "pickHand" || r.step === "pickDraw") say("think", t.pickField);
    else if (r.step === "decide") {
      sfx.win();
      haptic([20, 30, 20]);
    }
  }, [r, say, t]);

  // a month ends: add the points
  const doneFor = useRef<Round | null>(null);
  useEffect(() => {
    if (!r || r.step !== "done" || doneFor.current === r || (!match && !online)) return;
    doneFor.current = r;
    if (online) {
      if (r.winner === 0) {
        sfx.win();
        say("happy", t.roundWin(t.you, r.score));
      } else if (r.winner === 1) say("think", t.roundWin(oppName, r.score));
      else say("think", t.roundNone);
      return;
    }
    setMatch((m) => {
      if (!m) return m;
      const score = [...m.score] as [number, number];
      const won = [...m.won] as [number, number];
      let best = m.best;
      if (r.winner !== null) {
        score[r.winner] += r.score;
        won[r.winner]++;
        if (r.winner === 0) for (const y of yakuOf(r.caps[0])) if (!best || y.pts > best.pts) best = y;
      }
      return { ...m, score, won, best, dealer: r.winner ?? m.dealer };
    });
    if (r.winner === 0) {
      sfx.win();
      particles.current?.burst(window.innerWidth / 2, window.innerHeight / 2);
      say("lost", t.roundWin(t.you, r.score));
    } else if (r.winner === 1) {
      sfx.boom();
      say("win", t.roundWin(t.hops, r.score));
    } else say("think", t.roundNone);
  }, [r, match, say, t]);

  const finishMatch = useCallback(
    (m: Match) => {
      if (recorded.current) return;
      recorded.current = true;
      const [a, b] = m.score;
      const result = a > b ? "won" : a < b ? "lost" : "draw";
      const fr = finishVs("koikoi", level, result, profile, coached.current);
      setProfile(fr.profile);
      if (result === "won") {
        particles.current?.fireworks();
        haptic([20, 40, 20, 40, 60]);
      }
      setEnd({
        result,
        title: result === "won" ? t.wonTitle : result === "lost" ? t.lostTitle : t.drawTitle,
        body: `${t.you} ${a} ${t.pts} · ${t.hops} ${b} ${t.pts}`,
        cells: [
          { label: t.finalScore, value: `${a} – ${b}` },
          { label: t.monthsWon, value: `${m.won[0]} / ${m.total}` },
          { label: t.bestYaku, value: m.best ? t.yaku[m.best.id] : "–" },
        ],
        xp: fr.xp,
        hats: fr.hats,
        leveled: fr.leveled,
        primary: { label: t.again, onClick: start },
        secondary: { label: t.change, onClick: () => setPhase("menu") },
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, profile, t],
  );

  const nextMonth = () => {
    if (online) {
      if (kv && !kv.ready[0]) send({ next: true });
      return;
    }
    if (!match) return;
    if (match.month >= match.total) {
      finishMatch(match);
      return;
    }
    setMatch({ ...match, month: match.month + 1 });
    newRound(match.dealer);
  };

  /* ---- your moves ---- */
  const liveOnline = !online || (round.view?.status === "playing" && table.phase === "live");
  const mine = !!r && r.turn === 0 && liveOnline;
  const tapHand = (card: number) => {
    if (!r || !mine || r.step !== "play") return;
    setHint(null);
    const m = matchesOf(r.field, card);
    if (sel !== card && m.length > 0) {
      setSel(card);
      sfx.tap();
      if (m.length === 2) say("think", t.pickField);
      return;
    }
    setSel(null);
    if (online) send({ card, choice: null });
    else setR(play(r, card, null));
  };
  const tapField = (f: number) => {
    if (!r || !mine) return;
    setHint(null);
    if (r.step === "pickHand" || r.step === "pickDraw") {
      if (online) send({ pick: f });
      else setR(pick(r, f));
      return;
    }
    if (r.step === "play" && sel !== null && matchesOf(r.field, sel).includes(f)) {
      const card = sel;
      setSel(null);
      if (online) send({ card, choice: f });
      else setR(play(r, card, f));
    }
  };
  const call = (koi: boolean) => {
    if (!r || r.step !== "decide" || !mine) return;
    unlock();
    if (online) send({ koi });
    else setR(decide(r, koi));
    if (koi) say("nervous", t.koiCalled(t.you));
  };

  const useTeach = () => {
    if (!r || !mine) return;
    coached.current = true;
    if (r.step === "pickHand" || r.step === "pickDraw") {
      const f = botPick(r);
      setHint({ card: r.step === "pickHand" ? r.holding! : r.drawn!, field: f });
      say("think", t.teachTake(cardName(t, locale, f), null));
      return;
    }
    if (r.step !== "play") return;
    const h = teach(r);
    setHint({ card: h.card, field: h.took.length ? (h.choice ?? h.took[1] ?? null) : null });
    say("think", h.took.length ? t.teachTake(cardName(t, locale, h.card), h.yaku ? t.yaku[h.yaku] : null) : t.teachLay(cardName(t, locale, h.card)));
  };

  /* ---- view ---- */
  const mo = online ? kv : match;
  const levelLabel = online ? o.online : level === "easy" ? t.easy : level === "hard" ? t.hard : t.medium;
  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.title} · ${levelLabel}`, stamp: <span className={s.seal}>花</span> }), [t.title, levelLabel]);
  const active = r && mine && (r.step === "pickHand" || r.step === "pickDraw") ? (r.step === "pickHand" ? r.holding : r.drawn) : sel;
  const targets = useMemo(() => new Set(r && active !== null ? matchesOf(r.field, active) : []), [r, active]);
  const myYaku = r ? yakuOf(r.caps[0]) : [];
  const myPts = pointsOf(myYaku);
  const near = r ? nearYaku(t, r.caps[0]) : [];
  const hopsNear = r ? nearYaku(t, r.caps[1]) : [];
  const fan = (pile: number[]) => (
    <div className={s.fan} aria-label={t.cards}>
      {pile.slice(-12).map((id) => (
        <span key={id} className={s.mini} data-fresh={fresh.has(id) || undefined}>
          <HCard id={id} />
        </span>
      ))}
    </div>
  );
  const rows = (list: { k: string; have: number; need: number }[]) =>
    list.slice(0, 4).map((y) => (
      <div key={y.k} className={s.yk} data-near={y.have >= y.need - 1 || undefined}>
        <span>{y.k}</span>
        <i>
          {y.have} / {y.need}
        </i>
      </div>
    ));

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const toMenu = () => (online && table.leave(), setOnline(false), setPhase("menu"));
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t.kicker}
      title={t.title}
      blurb={t.blurb}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[8, 28, 24, 32, 36].map((id, i) => (
            <span key={id} style={{ transform: `rotate(${(i - 2) * 9}deg) translateY(${Math.abs(i - 2) * 6}px)` }}>
              <HCard id={id} />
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
                <b>{t.months(n)}</b>
              </button>
            ))}
          </div>
        </>
      }
      cards={
        onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: o.online, sub: t.onlineSub, badge: "1:1", onClick: goOnline }]
          : []
      }
      playLabel={z.play}
      onPlay={start}
    />
  );

  return (
    <GameShell
      locale={locale}
      scene="koikoi"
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
      overlay={online && phase === "play" && !end && round.view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="koikoi" look={cz.online} /> : undefined}
      teach={phase === "play" && !online && r && mine && r.step !== "decide" && r.step !== "done" ? { onClick: useTeach, disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? levelLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" && (online ? kv : match) ? (
              <>
                <CozyStat label={t.length} value={online ? `${kv!.month}/${kv!.total}` : `${match!.month}/${match!.total}`} />
                <CozyStat label={t.you} value={online ? kv!.score[0] : match!.score[0]} />
                <CozyStat label={oppName} value={online ? kv!.score[1] : match!.score[1]} />
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" || !r || (!match && !online) ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <div className={cz.body}>
            <div className={s.table} data-online={online || undefined}>
              <div className={s.opp}>
                <div className={s.backs} aria-label={`${oppName}: ${r.hands[1].length}`}>
                  {r.hands[1].map((id, k) => (
                    <span key={`${id}-${k}`} className={s.back}>
                      <HBack />
                    </span>
                  ))}
                </div>
                <span className={s.pill}>
                  {oppName} · {pointsOf(yakuOf(r.caps[1]))} {t.pts}
                  {r.koi[1] > 0 && <b className={s.koiTag}>{t.koi}</b>}
                </span>
                {r.dealer === 1 && <span className={s.pill}>{t.dealer}</span>}
              </div>

              <aside className={`${s.plate} ${s.left}`}>
                <h4>{online ? oppName : t.hopsCards}</h4>
                {fan(r.caps[1])}
                {rows(hopsNear)}
              </aside>

              <div className={s.felt}>
                <div className={s.field}>
                  {r.field.map((id) => {
                    const tgt = targets.has(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        className={s.card}
                        data-target={tgt || undefined}
                        data-hint={hint?.field === id || undefined}
                        data-fresh={fresh.has(id) || undefined}
                        disabled={!mine || !tgt}
                        onClick={() => tapField(id)}
                        aria-label={cardName(t, locale, id)}
                      >
                        <HCard id={id} />
                      </button>
                    );
                  })}
                </div>
                <div className={s.deck}>
                  {r.drawn !== null ? (
                    <span className={s.card} data-drawn>
                      <HCard id={r.drawn} />
                    </span>
                  ) : (
                    <span className={s.card}>{r.pile.length > 0 && <HBack />}</span>
                  )}
                  <small>{t.pileLeft(r.pile.length)}</small>
                </div>
              </div>

              <aside className={`${s.plate} ${s.right}`}>
                <h4>{t.yourCards}</h4>
                {fan(r.caps[0])}
                {rows(near)}
                <div className={s.score}>
                  <span className={s.big}>{myPts}</span>
                  <span>{t.pts}</span>
                  {r.koi[0] > 0 && <b className={s.koiTag}>{t.koi}</b>}
                </div>
              </aside>

              <div className={s.mineRow}>
                <span className={s.pill}>
                  {t.you} · {myPts} {t.pts}
                  {near[0] ? ` · ${near[0].k} ${near[0].have}/${near[0].need}` : ""}
                </span>
                {r.dealer === 0 && <span className={s.pill}>{t.dealer}</span>}
              </div>

              <div className={s.hand} data-wait={!mine || r.step !== "play" || undefined}>
                {r.hands[0].map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={s.card}
                    data-sel={sel === id || r.holding === id || undefined}
                    data-hint={hint?.card === id || undefined}
                    data-match={(r.step === "play" && mine && matchesOf(r.field, id).length > 0) || undefined}
                    disabled={!mine || r.step !== "play"}
                    onClick={() => tapHand(id)}
                    aria-label={cardName(t, locale, id)}
                  >
                    <HCard id={id} />
                  </button>
                ))}
              </div>

              {r.step === "decide" && mine && (
                <div className={s.koi} role="dialog" aria-label={t.yakuMade}>
                  <span className={s.koiKick}>{t.yakuMade}</span>
                  <b className={s.koiName}>
                    {myYaku.map((y) => t.yaku[y.id]).join(" · ")} · {myPts} {t.pts}
                  </b>
                  <p>{t.koiSub}</p>
                  <div className={s.koiBtns}>
                    <button type="button" className={s.gold} onClick={() => call(true)}>
                      {t.koi}
                    </button>
                    <button type="button" className={s.line} onClick={() => call(false)}>
                      {t.stop}
                    </button>
                  </div>
                </div>
              )}

              {r.step === "done" && !end && mo && (
                <div className={s.koi} role="dialog" aria-label={t.monthOf(mo.month, mo.total)}>
                  <span className={s.koiKick}>
                    {t.monthOf(mo.month, mo.total)} · {t.monthNames[(mo.month - 1) % 12]}
                  </span>
                  <b className={s.koiName}>{r.winner === null ? t.roundNone : t.roundWin(r.winner === 0 ? t.you : oppName, r.score)}</b>
                  {r.winner !== null && <p>{yakuOf(r.caps[r.winner]).map((y) => `${t.yaku[y.id]} ${y.pts}`).join(" · ")}</p>}
                  <div className={s.koiBtns}>
                    <button type="button" className={s.gold} onClick={nextMonth} disabled={online && !!kv?.ready[0]}>
                      {online && kv?.ready[0] ? t.waitOther(oppName) : mo.month >= mo.total ? t.finalScore : t.nextMonth}
                    </button>
                  </div>
                </div>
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
