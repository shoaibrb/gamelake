"use client";

import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { gameName } from "@/lib/gameNames";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Locale } from "@/lib/i18n";
import { celebrate } from "../cards/Cascade";
import { useTableSize } from "../cards/useTableSize";
import { useTableHeight } from "../cards/meldLayout";
import { useEmbed } from "../shared/EmbedContext";
import { useWornBack } from "../shared/SponsorContext";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, noise, sfx, tone, unlock } from "../shared/sfx";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useTable } from "../shared/useTable";
import { finishVs, readTally, type Tally } from "../shared/vs";
import {
  botMove,
  clone,
  newMatch,
  playCard,
  rankOf,
  resolve,
  sortHand,
  suitOf,
  teach,
  teamOf,
  teamPoints,
  winnerOf,
  type Card,
  type Level,
  type Match,
  type Play,
  type Result,
} from "./engine";
import { ItalianBack, ItalianCard, SuitIcon } from "./ItalianCard";
import { briscolaStrings } from "./strings";
import sh from "../shared/shell.module.css";
import s from "./briscola.module.css";
import { warmDeck } from "../shared/napoletane/deck";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; coached: boolean };
type Lingering = { plays: Play[]; winner: number } | null;
/** What the table server sends for a Briscola table (tables/src/plugins/briscola.ts, `view`). */
type OnlineG = {
  size: number;
  hand: Card[];
  counts: number[];
  trick: Play[];
  stock: number;
  trump: Card;
  turn: number | null;
  phase: Match["phase"];
  taken: number[];
  result: Result | null;
  last: { plays: Play[]; winner: number; points: number } | null;
  n: number;
};

const SAVE = "gl-briscola-save";
const FAST = "gl-briscola-fast";

function store<V>(k: string, v?: V | null): V | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as V) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const pick = <V,>(l: readonly V[]) => l[Math.floor(Math.random() * l.length)];
const clamp = (x: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, x));

const sound = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  take() {
    tone(523, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(784, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
};

export function Briscola({ locale }: { locale: Locale }) {
  useEffect(() => warmDeck(), []);
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = briscolaStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [players, setPlayers] = useState(2);
  const [mLocal, setMState] = useState<Match | null>(null);
  const [setup, setSetup] = useState(false);
  const [hint, setHint] = useState<Card | null>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [linger, setLinger] = useState<Lingering>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const coached = useRef(false);
  const fast = useRef(false);
  const timers = useRef<number[]>([]);
  const profileRef = useRef<Profile | null>(null);
  profileRef.current = profile;
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const size = useTableSize(wrap, true);
  const sponsorBack = useWornBack() ?? null;

  const ms = (x: number) => Math.round(fast.current ? x * 0.15 : x);
  const later = (x: number, fn: () => void) =>
    timers.current.push(window.setTimeout(fn, ms(x)));
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);
  const setM = (x: Match | null) => {
    mRef.current = x;
    setMState(x);
  };
  const setMode = (x: Mode) => {
    modeRef.current = x;
    setModeState(x);
  };

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{
    text: string;
    mine: boolean;
    key: number;
  } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "briscola",
    locale,
    onNoOpponent: () => {
      toSetup("medium");
      say("happy", o.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "briscola",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("briscola-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = online ? (view?.you ?? 0) : 0;

  /** The server's table turned so that I sit at seat 0: the drawing below then works the same online and against Hops. */
  const vm = useMemo<Match | null>(() => {
    if (!og) return null;
    const N = og.size;
    const rot = (j: number) => (me + j) % N;
    const back = (seat: number) => (seat - me + N) % N;
    const mine = teamOf(N, me);
    const result: Result | null = og.result
      ? {
          winner:
            og.result.winner === null
              ? null
              : og.result.winner === mine
                ? 0
                : 1,
          score:
            og.result.score[mine] === undefined
              ? [0, 0]
              : ([og.result.score[mine], og.result.score[1 - mine]] as [
                  number,
                  number,
                ]),
        }
      : null;
    return {
      seed: 0,
      players: N,
      turn: og.turn === null ? -1 : back(og.turn),
      trick: og.trick.map((p) => ({ seat: back(p.seat), card: p.card })),
      hands: Array.from({ length: N }, (_, j) =>
        j === 0 ? og.hand : (Array(og.counts[rot(j)]).fill(-1) as Card[]),
      ),
      stock: Array(og.stock).fill(-1),
      trump: og.trump,
      trumpSuit: suitOf(og.trump),
      taken: Array.from({ length: N }, (_, j) => og.taken[rot(j)]),
      won: Array.from({ length: N }, () => []),
      phase: og.phase,
      last: og.last
        ? {
            plays: og.last.plays.map((p) => ({
              seat: back(p.seat),
              card: p.card,
            })),
            winner: back(og.last.winner),
            points: og.last.points,
          }
        : null,
      result,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, og?.phase, me]);
  const m = online ? vm : mLocal;
  if (online) mRef.current = vm;
  const seatName = (j: number) =>
    online ? round.nameOf((me + j) % (og?.size ?? 2)) || "…" : t.names[j];
  const sendMove = (mv: Record<string, unknown>) =>
    table.send({ t: "move", m: mv });

  // online: show the trick that was just taken for a moment (the server resolves it at once)
  const lastKey = og?.last ? og.last.plays.map((p) => p.card).join(",") : "";
  const lastN = useRef(-1);
  useEffect(() => {
    if (!og || !vm) return;
    if (lastN.current >= 0 && og.last && og.n !== lastN.current) {
      if (
        og.last.plays.length &&
        og.last.plays[og.last.plays.length - 1].seat !== me
      )
        sound.flick();
    }
    lastN.current = og.n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n]);
  useEffect(() => {
    if (!lastKey || !vm?.last) return;
    setLinger({ plays: vm.last.plays, winner: vm.last.winner });
    sound.take();
    const id = window.setTimeout(() => setLinger(null), ms(1300));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastKey]);

  useEffect(() => {
    setProfile(loadProfile());
    fast.current = store<string>(FAST) === "1";
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("briscola-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.m?.hands && sv.mode !== "online") {
      setMode(sv.mode);
      setPlayers(sv.m.players);
      coached.current = sv.coached;
      setTally(readTally(`briscola-${sv.mode}`));
      if (sv.m.phase === "resolve") resolve(sv.m);
      setM(sv.m);
      say("happy", t.resume);
      if (sv.m.phase === "over") store(SAVE, null);
      else if (sv.m.turn !== 0) {
        setBusy(true);
        later(900, () => hopsMove());
      }
    } else {
      setTally(readTally("briscola-easy"));
      setSetup(true);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mLocal || mode === "online") return;
    if (mLocal.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m: mLocal, coached: coached.current });
  }, [mLocal, mode]);

  const begin = (md: Mode, np: number = players) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setHint(null);
    setLesson(null);
    setBusy(false);
    setLinger(null);
    coached.current = false;
    setMode(md);
    setPlayers(np);
    setTally(readTally(`briscola-${md}`));
    const nm = newMatch((Math.random() * 2 ** 31) >>> 0, np, 0);
    setM(nm);
    sfx.flag();
    say("happy", t.yourTurn);
    settle(nm);
  };

  const toSetup = (md: Mode) => {
    clearTimers();
    store(SAVE, null);
    setMode(md);
    setEnd(null);
    setM(null);
    setHint(null);
    setLesson(null);
    setBusy(false);
    setLinger(null);
    setTally(readTally(`briscola-${md}`));
    if (md === "online") {
      setSetup(false);
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    setSetup(true);
    say("idle", t.setupBody);
  };

  // ---- flow --------------------------------------------------------------------------------------
  const finishGame = (mm: Match) => {
    const r0 = mm.result;
    const w = r0?.winner;
    const won = w === 0;
    const drew = w === null || w === undefined;
    const r = finishVs(
      "briscola",
      modeRef.current,
      won ? "won" : drew ? "draw" : "lost",
      profileRef.current,
      coached.current,
    );
    setProfile(r.profile);
    setTally(r.tally);
    const sc = r0?.score ?? [0, 0];
    const team = mm.players === 4;
    const card: EndCard = {
      result: won ? "won" : drew ? "draw" : "lost",
      title: won
        ? team
          ? t.teamWinsTitle
          : v.youWin
        : drew
          ? t.drawTitle
          : team
            ? t.teamLosesTitle
            : t.winsTitle(t.names[1]),
      body: won ? v.winBody : drew ? undefined : v.loseBody,
      stars: won ? (sc[0] >= (team ? 81 : 91) ? 3 : 2) : 0,
      cells: [
        { label: t.myPts, value: String(sc[0]) },
        { label: t.theirPts, value: String(sc[1]) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: c.playAgain, onClick: () => toSetup(modeRef.current) },
    };
    if (won) {
      say("win", pick(v.hop.lost));
      celebrate({
        cheer: () => {
          sfx.win();
          haptic([20, 40, 20, 40, 60]);
        },
        lake: () => particles.current?.fireworks(),
        show: () => setEnd(card),
      });
    } else {
      if (!drew) sfx.boom();
      say("win", pick(v.hop.win));
      later(1400, () => setEnd(card));
    }
  };

  const settle = (mm: Match) => {
    setM(mm);
    if (mm.phase === "over") {
      later(700, () => finishGame(mm));
      return;
    }
    if (mm.turn !== 0) {
      setBusy(true);
      later(950, () => hopsMove());
    } else setBusy(false);
  };

  /** A card was played: if it filled the trick, show it, then give it to its winner. */
  const afterPlay = (mm: Match) => {
    if (mm.phase !== "resolve") return settle(mm);
    setM(mm);
    setBusy(true);
    later(1250, () => {
      const m2 = clone(mm);
      const w = winnerOf(m2.trick, m2.trumpSuit);
      resolve(m2);
      sound.take();
      const k = m2.last?.points ?? 0;
      say(
        teamOf(m2.players, w) === 0 ? "happy" : "think",
        t.takesTxt(t.names[w], k),
      );
      settle(m2);
    });
  };

  const cardLabel = (cd: Card) =>
    t.cardName(t.ranks[rankOf(cd) - 1], t.suits[suitOf(cd)]);

  const hopsMove = () => {
    const cur = mRef.current;
    if (!cur || cur.turn <= 0 || cur.phase !== "play") return;
    const lvl: Level =
      modeRef.current === "online" ? "medium" : (modeRef.current as Level);
    const seat = cur.turn;
    const mm = clone(cur);
    const ch = botMove(mm, lvl);
    if (!ch) return;
    sound.flick();
    say("think", t.playsTxt(t.names[seat], cardLabel(ch.card)));
    afterPlay(mm);
  };

  // ---- my actions --------------------------------------------------------------------------------
  const myTurn =
    !!m &&
    m.turn === 0 &&
    !busy &&
    m.phase === "play" &&
    !end &&
    !linger &&
    (!online || round.live);

  const onPlay = (card: Card) => {
    const cur = mRef.current;
    if (!cur || !myTurn) return;
    unlock();
    setHint(null);
    setLesson(null);
    sound.flick();
    if (online) {
      sendMove({ play: card });
      return;
    }
    const mm = clone(cur);
    if (!playCard(mm, card)) return;
    say("idle", t.playsTxt(t.names[0], cardLabel(card)));
    afterPlay(mm);
  };

  const teachNow = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || online) return;
    const ch = teach(cur, 0);
    if (!ch) return;
    coached.current = true;
    setHint(ch.card);
    const text =
      ch.kind === "lead"
        ? t.lessonLead
        : ch.kind === "leadPts"
          ? t.lessonLeadPts
          : ch.kind === "trump"
            ? t.lessonTrump(t.suits[cur.trumpSuit])
            : ch.kind === "higher"
              ? t.lessonHigher
              : ch.kind === "partner"
                ? t.lessonPartner
                : ch.kind === "cheap"
                  ? t.lessonCheap
                  : t.lessonSave;
    setLesson(text);
    say("happy", text);
  };

  // ---- derived -----------------------------------------------------------------------------------
  const W = size.w || 360;
  // the table's own height (approved table layout, 23 Nov 2026): cards grow with it on the page and in full screen alike
  const availH = useTableHeight(wrap);
  const N = m?.players ?? players;
  const cwH = clamp(Math.floor(Math.min(W * 0.2, (availH * 0.25) / 1.7)), 54, 150);
  const baseT = clamp(Math.floor(W * (N === 4 ? 0.13 : 0.15)), 40, 70);
  const cwD = clamp(Math.floor(W * 0.085), 28, 42);
  const cwO = clamp(Math.floor(W * (N === 4 ? 0.075 : 0.1)), 24, 44);
  const feltF = N === 4 ? 1.95 : 1.9;
  // in full screen the felt takes the height left after the opponents and the hand
  const feltRoom = availH - (cwO * 1.7 + 40) - (cwH * 1.7 + 30) - 30;
  const cwT = Math.max(baseT, clamp(Math.floor(feltRoom / (1.7 * feltF)), baseT, Math.min(140, Math.floor(W * (N === 4 ? 0.18 : 0.22)))));
  const feltH = Math.max(feltRoom, cwT * 1.7 * feltF);
  const hand = m ? sortHand(m.hands[0], m.trumpSuit) : [];
  const plays = linger ? linger.plays : (m?.trick ?? []);
  const winSeat = linger
    ? linger.winner
    : m && m.phase === "resolve"
      ? winnerOf(m.trick, m.trumpSuit)
      : -1;
  const sc = m ? teamPoints(m) : [0, 0];
  const turnLabel =
    !m
      ? ""
      : m.phase === "over"
      ? "—"
      : m.turn > 0
        ? t.hopsTurn(seatName(m.turn))
        : m.turn === 0 && !linger
          ? v.yourTurn
          : "";
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const showTable = online ? !!m && table.phase === "live" : !!m && !setup;
  const opps = m ? Array.from({ length: N - 1 }, (_, i) => i + 1) : [];

  /** Where seat j puts its card on the felt (j = 0 is me). */
  const slot = (j: number): CSSProperties => {
    if (N === 2)
      return j === 0
        ? {
            left: `calc(50% - var(--ct) * 0.5 + var(--ct) * 0.28)`,
            bottom: "5%",
            ["--from" as string]: "40px",
          }
        : {
            left: `calc(50% - var(--ct) * 0.5 - var(--ct) * 0.28)`,
            top: "5%",
            ["--from" as string]: "-40px",
          };
    if (j === 0)
      return {
        left: "calc(50% - var(--ct) * 0.5)",
        bottom: 0,
        ["--from" as string]: "40px",
      };
    if (j === 2)
      return {
        left: "calc(50% - var(--ct) * 0.5)",
        top: 0,
        ["--from" as string]: "-40px",
      };
    if (j === 1)
      return {
        left: "3%",
        top: "calc(50% - var(--ct) * 0.85)",
        ["--from" as string]: "-30px",
      };
    return {
      right: "3%",
      top: "calc(50% - var(--ct) * 0.85)",
      ["--from" as string]: "30px",
    };
  };

  return (
    <GameShell
      locale={locale}
      room={{
        id: "briscola",
        title: gameName("briscola", locale),
        options: online ? undefined : [{ label: ROOM_STRINGS[locale].players, items: [2, 4].map((n) => ({ id: String(n), label: n === 2 ? t.players2 : t.players4 })), value: String(players), onPick: (id) => setPlayers(Number(id)) }],
        onPlay: online ? undefined : (md) => begin(md as Mode, players),
        inPlay: showTable,
      }}
      scene="briscola"
      modes={modes}
      mode={mode}
      onMode={(x) => {
        if (online && x !== "online") table.leave();
        toSetup(x as Mode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: m && m.turn === 0 && turnLabel ? "var(--splash)" : m && m.turn > 0 ? "#f2b84b" : "var(--surface-raised)" }} />
            {turnLabel}
          </span>
          <Stat label={t.pointsLabel}>
            <b>{sc[0]}</b>–<b>{sc[1]}</b>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={lesson}
      teach={online ? null : { onClick: teachNow, disabled: !myTurn }}
      below={online ? <OnlineBar table={table} locale={locale} /> : undefined}
      overlay={
        online && !end ? (
          <OnlineOverlay table={table} locale={locale} game="briscola" />
        ) : undefined
      }
    >
      <div className={s.wrap} ref={wrap}>
        {!showTable || !m ? (
          online ? null : (
            <div className={s.panel}>
              <h3>{t.setupTitle}</h3>
              <p>{t.setupBody}</p>
              <div className={s.buttons} role="group" aria-label={t.setupTitle}>
                {[2, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`${s.btn} ${players === n ? "" : s.ghost}`}
                    aria-pressed={players === n}
                    onClick={() => setPlayers(n)}
                  >
                    {n === 2 ? t.players2 : t.players4}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={s.btn}
                onClick={() => begin(mode, players)}
              >
                {t.deal}
              </button>
            </div>
          )
        ) : (
          <div
            className={s.table}
            role="group"
            aria-label={t.help}
            data-phase={m.phase}
            style={{ "--ct": `${cwT}px` } as CSSProperties}
          >
            <div className={s.opps}>
              {opps.map((j) => (
                <span
                  key={j}
                  className={s.opp}
                  data-turn={(m.turn === j && m.phase === "play") || undefined}
                >
                  <span>{seatName(j)}</span>
                  <span
                    className={s.fan}
                    style={{ "--cw": `${cwO}px` } as CSSProperties}
                    aria-hidden
                  >
                    {m.hands[j].map((_, k, all) => {
                      const d = k - (all.length - 1) / 2;
                      return (
                        <span key={k} style={{ "--r": `${d * 4}deg`, "--y": `${d * d * 0.5}px` } as CSSProperties}>
                          <ItalianBack cw={cwO} sponsor={sponsorBack} />
                        </span>
                      );
                    })}
                  </span>
                  {N === 4 && j === 2 && <small>{t.partner}</small>}
                </span>
              ))}
            </div>

            <div className={s.mid}>
              <div
                className={s.deck}
                style={{ "--cw": `${cwD}px` } as CSSProperties}
              >
                {m.stock.length > 0 ? (
                  <>
                    <div className={s.deckBox}>
                      <span className={s.trumpCard}>
                        <ItalianCard c={m.trump} cw={cwD} />
                      </span>
                      {m.stock.length > 1 && (
                        <span className={s.deckBack}>
                          <ItalianBack cw={cwD} sponsor={sponsorBack} />
                          <ItalianBack cw={cwD} sponsor={sponsorBack} />
                        </span>
                      )}
                      <span className={s.deckCount} aria-label={t.deck}>
                        {m.stock.length}
                      </span>
                    </div>
                    <span className={s.trumpTag}>
                      {t.trump} <SuitIcon suit={m.trumpSuit} size={14} />
                    </span>
                  </>
                ) : (
                  <span className={s.trumpTag}>
                    {t.trump} <SuitIcon suit={m.trumpSuit} size={16} />
                  </span>
                )}
              </div>
              <div
                className={s.felt}
                style={
                  {
                    "--ct": `${cwT}px`,
                    height: `${Math.round(feltH)}px`,
                  } as CSSProperties
                }
                aria-live="polite"
              >
                {plays.length === 0 && (
                  <span className={s.hint}>{myTurn ? t.pickCard : ""}</span>
                )}
                {plays.map((p) => (
                  <span
                    key={`${p.seat}-${p.card}`}
                    className={s.slot}
                    style={slot(p.seat)}
                    data-win={winSeat === p.seat || undefined}
                  >
                    <ItalianCard c={p.card} cw={cwT} />
                  </span>
                ))}
              </div>
            </div>

            <div className={s.hand}>
              {hand.map((cd) => (
                <button
                  key={cd}
                  type="button"
                  className={s.hc}
                  style={{ "--cw": `${cwH}px` } as CSSProperties}
                  data-trump={suitOf(cd) === m.trumpSuit || undefined}
                  aria-label={cardLabel(cd)}
                  disabled={!myTurn}
                  onClick={() => onPlay(cd)}
                >
                  <ItalianCard c={cd} cw={cwH} hint={hint === cd} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {online && (
        <EmoteBubble
          key={emote?.key}
          text={emote?.text ?? null}
          mine={!!emote?.mine}
        />
      )}
      <Particles ref={particles} />
    </GameShell>
  );
}
