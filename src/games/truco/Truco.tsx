"use client";

import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type Tally } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  actor,
  apply,
  botMove,
  envidoOf,
  inHand,
  isEnvido,
  legalMoves,
  mulberry32,
  newMatch,
  power,
  teach,
  type Call,
  type Card,
  type Ev,
  type HandEnd,
  type Level,
  type Match,
  type Move,
} from "./engine";
import { trucoStrings } from "./strings";
import { TrucoBack, TrucoCard } from "./TrucoCard";
import s from "./truco.module.css";
import { warmDeck } from "../shared/napoletane/deck";

type Mode = Level | "online";
type Target = 15 | 30;
/** The online table's view of the game (tables/src/plugins/truco.ts). */
type OnlineG = {
  you: number;
  target: Target;
  score: [number, number];
  dealer: number;
  hand: Card[];
  theirs: number;
  played: [Card[], Card[]];
  tricks: (number | null)[];
  turn: number;
  truco: number;
  trucoBy: number | null;
  trucoLast: Match["trucoLast"];
  pending: { call: Call; by: number } | null;
  envChain: Match["envChain"];
  envDone: boolean;
  envShown: [number, number] | null;
  handPts: [number, number];
  phase: Match["phase"];
  handNo: number;
  log: Ev[];
  last: (HandEnd & { hands: [Card[], Card[]] }) | null;
};

const TARGET_KEY = "gl-truco-target";
const BOT_MS = 900;
const pick = <X,>(l: readonly X[]) => l[Math.floor(Math.random() * l.length)];

/** A Match the rules can work with, built from the online view (the other hand is unknown: only what's played). */
function matchOf(g: OnlineG): Match {
  const me = g.you;
  const hands: [Card[], Card[]] = [[], []];
  hands[me] = [...g.played[me], ...g.hand];
  hands[1 - me] = [...g.played[1 - me]];
  return {
    target: g.target,
    score: g.score,
    dealer: g.dealer,
    hands,
    played: g.played,
    tricks: g.tricks,
    turn: g.turn,
    leader: g.turn,
    truco: g.truco,
    trucoBy: g.trucoBy,
    trucoLast: g.trucoLast,
    pending: g.pending,
    envChain: g.envChain,
    envDone: g.envDone,
    handPts: g.handPts,
    envShown: g.envShown,
    phase: g.phase,
    end: null,
    winner: null,
    log: g.log,
    handNo: g.handNo,
  };
}

const sameMove = (a: Move, b: Move) =>
  a.k === b.k && (a.k !== "play" || a.c === (b as { c: Card }).c) && (a.k !== "call" || a.call === (b as { call: Call }).call);

export function Truco({ locale }: { locale: Locale }) {
  useEffect(() => warmDeck(), []);
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = trucoStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("medium");
  const [target, setTarget] = useState<Target>(15);
  // a fixed first deal so the page renders the same on the server and in the browser; the real deal comes on mount
  const [m, setM] = useState<Match>(() => newMatch(15, mulberry32(1), 1));
  const mref = useRef(m);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(x.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [lesson, setLesson] = useState<{ text: string; move: Move } | null>(null);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const seenLog = useRef<{ hand: number; n: number }>({ hand: 0, n: 0 });
  const shownLast = useRef(0);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const commit = (n: Match) => {
    mref.current = n;
    setM(n);
  };

  const reset = useCallback(
    (md: Mode, t: Target = target) => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      const n = newMatch(t, Math.random, Math.random() < 0.5 ? 0 : 1);
      mref.current = n;
      setM(n);
      setMode(md);
      setEnd(null);
      setLesson(null);
      setToast(null);
      seenLog.current = { hand: 0, n: 0 };
      setTally(readTally(`truco-${md}`));
      say("idle", md === "online" ? o.pickTitle : actor(n) === 0 ? x.yourLead : x.hopThinking);
    },
    [target, say, x, o.pickTitle],
  );

  const table = useTable({
    game: "truco",
    locale,
    onNoOpponent: () => {
      reset("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      later(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "truco",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("truco-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const og = online ? (round.view?.g as OnlineG | undefined) : undefined;

  useEffect(() => {
    setProfile(loadProfile());
    let t: Target = 15;
    try {
      t = localStorage.getItem(TARGET_KEY) === "30" ? 30 : 15;
    } catch {
      /* storage unavailable */
    }
    setTarget(t);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      reset("online", t);
      void table.join(code.toUpperCase());
    } else reset("medium", t);
    const tm = timers.current;
    return () => tm.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** What's on screen: the local match, or the online table's view of it. */
  const me = online ? (og?.you ?? 0) : 0;
  const them = 1 - me;
  const view: Match | null = online ? (og ? matchOf(og) : null) : m;
  const theirName = online ? round.nameOf(them) || x.them : x.hops;
  const who = (seat: number) => (seat === me ? x.you : theirName);
  const myMoves = useMemo(() => (view && !end ? legalMoves(view, me) : []), [view, me, end]);
  const can = (mv: Move) => myMoves.some((q) => sameMove(q, mv));

  /** Hops' lines and the sounds for what just happened. */
  const narrate = (evs: Ev[], md: Match) => {
    for (const ev of evs) {
      if (ev.k === "play") (ev.s === me ? sfx.tap : sfx.flag)();
      else if (ev.k === "call") {
        sfx.pop(5);
        if (ev.s !== me) {
          say("think", x.theyCalled(who(ev.s), x.call[ev.call]));
          haptic(12);
        } else say("idle", x.waitAnswer(theirName));
      } else if (ev.k === "quiero") say(ev.s === me ? "idle" : "happy", x.accepted(who(ev.s)));
      else if (ev.k === "noquiero") say(ev.s === me ? "nervous" : "happy", x.refused(who(1 - ev.s), ev.pts));
      else if (ev.k === "envido") {
        const mine = ev.pts[me];
        const theirs = ev.pts[them];
        setToast({ text: `${x.envidoShown(mine, theirs)} · ${x.envidoWon(who(ev.w), ev.won)}`, key: Date.now() });
        if (ev.w === me) sfx.cascade(8);
      } else if (ev.k === "fold") say(ev.s === me ? "nervous" : "happy", x.folded(who(ev.s), ev.pts));
      else if (ev.k === "trick" && ev.w === me) haptic(8);
      else if (ev.k === "hand") {
        if (ev.w === me) {
          sfx.cascade(10);
          say("lost", x.handWon(x.you, ev.pts));
        } else say("win", x.handWon(theirName, ev.pts));
      }
    }
    void md;
  };

  // new events: narrate them once (local and online)
  useEffect(() => {
    if (!view) return;
    const seen = seenLog.current;
    const from = seen.hand === view.handNo ? seen.n : 0;
    if (view.log.length > from) narrate(view.log.slice(from), view);
    seenLog.current = { hand: view.handNo, n: view.log.length };
    // nothing pending for me and it's my move: prompt
    const a = actor(view);
    if (a === me && !view.pending) say("idle", view.tricks.length === 0 && view.played[me].length === 0 && view.played[them].length === 0 ? x.yourLead : x.yourTurn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view?.handNo, view?.log.length]);

  // online: the hand that just ended (the next one is dealt at once)
  useEffect(() => {
    const last = og?.last;
    if (!og || !last || shownLast.current === og.handNo) return;
    shownLast.current = og.handNo;
    const mine = last.pts[me];
    const theirs = last.pts[them];
    setToast({ text: `${x.handSummary}: ${x.you} +${mine} · ${theirName} +${theirs}`, key: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.handNo]);

  // Hops plays his seat (local)
  useEffect(() => {
    if (online || end || m.phase !== "play" || actor(m) !== 1) return;
    const lvl = mode as Level;
    const id = setTimeout(() => {
      const cur = mref.current;
      if (actor(cur) !== 1 || cur.phase !== "play") return;
      const mv = botMove(cur, 1, lvl);
      const n = apply(cur, 1, mv);
      if (n) commit(n);
    }, BOT_MS + Math.random() * 400);
    return () => clearTimeout(id);
  }, [m, mode, online, end]);

  // local match over: the end card
  useEffect(() => {
    if (online || m.phase !== "over" || m.winner === null || end) return;
    const result = m.winner === 0 ? "won" : "lost";
    const r = finishVs("truco", mode, result, profile);
    setProfile(r.profile);
    setTally(r.tally);
    if (result === "won") {
      later(() => {
        sfx.win();
        particles.current?.fireworks();
      }, 300);
      say("lost", pick(x.hop.lost));
    } else {
      sfx.boom();
      say("win", pick(x.hop.win));
    }
    later(
      () =>
        setEnd({
          result,
          title: result === "won" ? v.youWin : v.hopWins,
          body: `${m.score[0]}–${m.score[1]}. ${result === "won" ? x.winBody : x.loseBody}`,
          cells: [
            { label: v.wins, value: String(r.tally.w) },
            { label: v.losses, value: String(r.tally.l) },
            { label: x.goal, value: String(m.target) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: () => reset(mode) },
        }),
      1200,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.phase]);

  /** The player's move, local or online. */
  const act = (mv: Move) => {
    unlock();
    if (!can(mv)) return;
    setLesson(null);
    if (online) {
      table.send({ t: "move", m: mv });
      return;
    }
    const n = apply(mref.current, 0, mv);
    if (n) commit(n);
  };

  const useTeach = () => {
    if (online || !view) return;
    const l = teach(view, 0);
    if (!l) return;
    const call = l.move.k === "call" ? x.call[l.move.call] : "";
    const card = l.card !== null ? x.cardName(l.card % 100, Math.floor(l.card / 100)) : "";
    const text = x.lesson(l.kind, l.env, card, call);
    setLesson({ text, move: l.move });
    say("think", text);
    sfx.flag();
  };
  const hinted = (mv: Move) => !!lesson && sameMove(lesson.move, mv);

  const chooseTarget = (t: Target) => {
    setTarget(t);
    try {
      localStorage.setItem(TARGET_KEY, String(t));
    } catch {
      /* storage unavailable */
    }
    reset(mode === "online" ? "medium" : mode, t);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const pend = view?.pending ?? null;
  const toMe = !!pend && pend.by === them;
  const myEnv = view ? envidoOf(view.hands[me]) : 0;
  const callButtons: Call[] = ["envido", "real", "falta", "truco", "retruco", "vale4"];
  const trickCount = 3;

  return (
    <GameShell
      locale={locale}
      room={{ id: "truco", title: gameName("truco", locale) }}
      scene="truco"
      modes={modes}
      mode={mode}
      onMode={(md) => {
        if (online && md !== "online") table.leave();
        if (md === "online") table.setProblem(null);
        reset(md as Mode);
      }}
      stats={
        <>
          <Stat label={`${x.you} / ${online ? theirName : x.hops}`}>
            <span className={sh.score3}>
              <b>{view?.score[me] ?? 0}</b>–<b>{view?.score[them] ?? 0}</b>
            </span>
          </Stat>
          <Stat label={`${v.wins} / ${v.losses}`}>
            <span className={sh.score3}>
              <b>{tally.w}</b>–<b>{tally.l}</b>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={online ? null : (lesson?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !view || actor(view) !== 0 || !!end } : null}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="truco" /> : undefined}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} />
        ) : (
          <div className={`${sh.controls} ${s.controls}`}>
            <div className={s.targets} role="group" aria-label={x.goal}>
              <span>{x.goal}</span>
              {([15, 30] as Target[]).map((t) => (
                <button key={t} type="button" className={s.targetBtn} aria-pressed={target === t} onClick={() => chooseTarget(t)}>
                  {t}
                </button>
              ))}
            </div>
            <button data-newgame type="button" className={sh.btn} onClick={() => reset(mode)}>
              {c.newGame}
            </button>
          </div>
        )
      }
    >
      <Particles ref={particles} />
      {view && (
        <div className={s.table} data-phase={view.phase} data-actor={actor(view) === me ? "me" : "them"}>
          <div className={s.top}>
            <div className={s.score} aria-label={`${x.you} ${view.score[me]}, ${theirName} ${view.score[them]}, ${x.to(view.target)}`}>
              <span>
                {x.you} <b>{view.score[me]}</b>
              </span>
              <span className={s.goal}>{x.to(view.target)}</span>
              <span>
                <b>{view.score[them]}</b> {theirName}
              </span>
            </div>
            <span className={`${s.worth} ${view.truco > 1 ? s.worthUp : ""}`}>{x.worth(view.truco)}</span>
          </div>

          <div className={s.oppHand} aria-label={theirName}>
            {Array.from({ length: online ? (og?.theirs ?? 0) : inHand(view, them).length }, (_, i) => (
              <TrucoBack key={i} small />
            ))}
          </div>

          <div className={s.tricks}>
            {Array.from({ length: trickCount }, (_, t) => {
              const a = view.played[them][t];
              const b = view.played[me][t];
              const w = view.tricks[t];
              return (
                <div key={t} className={s.trick} data-w={w === undefined ? "" : w === null ? "tie" : w === me ? "me" : "them"} aria-label={x.trick(t + 1)}>
                  <span className={s.slot}>{a !== undefined ? <TrucoCard c={a} small label={x.cardName(a % 100, Math.floor(a / 100))} /> : null}</span>
                  <span className={s.slot}>{b !== undefined ? <TrucoCard c={b} small label={x.cardName(b % 100, Math.floor(b / 100))} /> : null}</span>
                  {w === null && <em className={s.parda}>{x.parda}</em>}
                </div>
              );
            })}
          </div>

          {pend && (
            <div className={s.callBanner} role="status" data-to={toMe ? "me" : "them"}>
              <b>{x.call[pend.call]}!</b>
              <span>{toMe ? x.theyCalled(theirName, x.call[pend.call]) : x.waitAnswer(theirName)}</span>
            </div>
          )}
          {toast && (
            <div key={toast.key} className={s.toast} role="status" onAnimationEnd={() => setToast(null)}>
              {toast.text}
            </div>
          )}

          <div className={s.hand} role="group" aria-label={x.you}>
            {inHand(view, me)
              .slice()
              .sort((p, q) => power(q) - power(p))
              .map((card) => {
                const mv: Move = { k: "play", c: card };
                const ok = can(mv);
                return (
                  <button
                    key={card}
                    type="button"
                    className={`${s.handCard} ${hinted(mv) ? s.hinted : ""}`}
                    disabled={!ok}
                    onClick={() => act(mv)}
                    aria-label={x.cardName(card % 100, Math.floor(card / 100))}
                  >
                    <TrucoCard c={card} />
                  </button>
                );
              })}
          </div>

          <div className={s.actions}>
            {toMe && (
              <>
                <button type="button" className={`${s.act} ${s.yes} ${hinted({ k: "quiero" }) ? s.hinted : ""}`} disabled={!can({ k: "quiero" })} onClick={() => act({ k: "quiero" })}>
                  {x.quiero}
                </button>
                <button type="button" className={`${s.act} ${s.no} ${hinted({ k: "noquiero" }) ? s.hinted : ""}`} disabled={!can({ k: "noquiero" })} onClick={() => act({ k: "noquiero" })}>
                  {x.noQuiero}
                </button>
              </>
            )}
            {callButtons
              .filter((cl) => can({ k: "call", call: cl }))
              .map((cl) => (
                <button
                  key={cl}
                  type="button"
                  className={`${s.act} ${isEnvido(cl) ? s.env : s.tru} ${hinted({ k: "call", call: cl }) ? s.hinted : ""}`}
                  onClick={() => act({ k: "call", call: cl })}
                >
                  {x.call[cl]}
                  <small>{x.callHint[cl]}</small>
                </button>
              ))}
            {can({ k: "fold" }) && (
              <button type="button" className={`${s.act} ${s.fold}`} onClick={() => act({ k: "fold" })}>
                {x.fold}
              </button>
            )}
          </div>
          <p className={s.envNote}>{x.yourEnvido(myEnv)}</p>

          {!online && view.phase === "between" && view.end && (
            <div className={s.summary} role="dialog" aria-label={x.handSummary}>
              <h3>{x.handSummary}</h3>
              <p>
                {x.you} +{view.end.pts[0]} · {x.hops} +{view.end.pts[1]}
              </p>
              {view.end.env && <p className={s.note}>{x.envidoShown(view.end.env[0], view.end.env[1])}</p>}
              <div className={s.reveal} aria-label={x.hops}>
                {view.hands[1].map((card) => (
                  <TrucoCard key={card} c={card} small label={x.cardName(card % 100, Math.floor(card / 100))} />
                ))}
              </div>
              <button type="button" className={s.next} autoFocus onClick={() => commit(apply(mref.current, 0, { k: "next" }) ?? mref.current)}>
                {x.nextHand}
              </button>
            </div>
          )}
        </div>
      )}
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
    </GameShell>
  );
}
