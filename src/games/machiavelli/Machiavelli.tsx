"use client";

import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { gameName } from "@/lib/gameNames";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { RANKS } from "../cards/cards";
import { celebrate } from "../cards/Cascade";
import { Face } from "../cards/Face";
import cs from "../cards/cards.module.css";
import { useTableSize } from "../cards/useTableSize";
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
  botTurn,
  clone,
  draw,
  groupState,
  isJoker,
  newMatch,
  ordered,
  play,
  rankOf,
  sortHand,
  suitOf,
  teach,
  validGroups,
  type Card,
  type Level,
  type Match,
  type Result,
} from "./engine";
import { machiavelliStrings } from "./strings";
import sh from "../shared/shell.module.css";
import s from "./machiavelli.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; coached: boolean };
type Hint = { cards?: Card[]; group?: number; stock?: boolean } | null;
/** What the table server sends for a Machiavelli table (tables/src/plugins/machiavelli.ts, `view`). */
type OnlineG = {
  size: number;
  hand: Card[];
  counts: number[];
  table: Card[][];
  stock: number;
  turn: number | null;
  phase: Match["phase"];
  result: Result | null;
  last: { seat: number; played: number } | null;
  n: number;
};

const SAVE = "gl-machiavelli-save";
const FAST = "gl-machiavelli-fast";
const SUITS = ["♠", "♥", "♦", "♣"];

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
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
const cardText = (c: Card, joker: string) => (isJoker(c) ? joker : `${RANKS[rankOf(c) - 1]}${SUITS[suitOf(c)]}︎`);

const sound = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  meld() {
    tone(523, 0.08, { type: "triangle", vol: 0.08 });
    setTimeout(() => tone(784, 0.12, { type: "triangle", vol: 0.08 }), 90);
  },
};

function CardBack({ sponsor }: { sponsor: string | null }) {
  return sponsor ? <span className={cs.sponsorBack} style={{ backgroundImage: `url(${sponsor})`, borderRadius: "inherit" }} /> : <span className={s.backFace} />;
}

/** A face-up card (or joker) in a box that is `cw` wide. */
function Pip({ c, cw, joker, compact }: { c: Card; cw: number; joker: string; compact?: boolean }) {
  return (
    <span className={s.cw} style={{ "--cw": `${cw}px`, "--ch": `${Math.round(cw * 1.4)}px` } as CSSProperties}>
      {isJoker(c) ? (
        <span className={s.joker} data-red={c % 2 === 0}>
          <small>{joker}</small>
          <b>★</b>
        </span>
      ) : (
        <span className={`${cs.card} ${suitOf(c) === 1 || suitOf(c) === 2 ? cs.red : cs.black}`}>
          <Face c={c} compact={compact} />
        </span>
      )}
    </span>
  );
}

export function Machiavelli({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = machiavelliStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("easy");
  const [players, setPlayers] = useState(2);
  const [mLocal, setMState] = useState<Match | null>(null);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card[]>([]);
  const [wg, setWg] = useState<Card[][]>([]);
  const [wh, setWh] = useState<Card[]>([]);
  const [hint, setHint] = useState<Hint>(null);
  const [lesson, setLesson] = useState<string | null>(null);
  const [byRank, setByRank] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad: boolean } | null>(null);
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
  const sponsorBack = useWornBack();

  const ms = (x: number) => Math.round(fast.current ? x * 0.15 : x);
  const later = (x: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms(x)));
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
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "machiavelli",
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
    game: "machiavelli",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("machiavelli-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = online ? (view?.you ?? 0) : 0;

  /** The server's table turned so that I sit at seat 0: the drawing and checking below then work the same online and against Hops. */
  const vm = useMemo<Match | null>(() => {
    if (!og) return null;
    const N = og.size;
    const rot = (j: number) => (me + j) % N;
    const back = (seat: number) => (seat < 0 ? -1 : (seat - me + N) % N);
    const result: Result | null = og.result
      ? { winner: og.result.winner === null ? null : back(og.result.winner), left: Array.from({ length: N }, (_, j) => og.result!.left[rot(j)]), stuck: og.result.stuck }
      : null;
    return {
      seed: 0,
      players: N,
      turn: og.turn === null ? 0 : back(og.turn),
      stock: Array(og.stock).fill(-1),
      hands: Array.from({ length: N }, (_, j) => (rot(j) === me ? og.hand : (Array(og.counts[rot(j)]).fill(-1) as Card[]))),
      table: og.table,
      phase: og.phase,
      passes: 0,
      turns: og.n,
      result,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n, og?.phase, me]);
  const m = online ? vm : mLocal;
  if (online) mRef.current = vm;
  const seatName = (j: number) => (online ? round.nameOf((me + j) % (og?.size ?? 2)) || "…" : t.names[j]);
  const sendMove = (mv: Record<string, unknown>) => table.send({ t: "move", m: mv });

  const lastN = useRef(-1);
  useEffect(() => {
    if (!og) return;
    if (lastN.current >= 0 && og.last && og.last.seat !== me && og.n !== lastN.current) sound.flick();
    lastN.current = og.n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [og?.n]);

  useEffect(() => {
    setProfile(loadProfile());
    fast.current = store<string>(FAST) === "1";
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("machiavelli-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
      return clearTimers;
    }
    const sv = store<Save>(SAVE);
    if (sv && sv.m?.hands && sv.m.table && sv.mode !== "online") {
      setMode(sv.mode);
      setPlayers(sv.m.players);
      coached.current = sv.coached;
      setTally(readTally(`machiavelli-${sv.mode}`));
      setM(sv.m);
      say("happy", t.resume);
      if (sv.m.turn !== 0 && sv.m.phase === "play") {
        setBusy(true);
        later(900, () => hopsMove());
      }
    } else {
      setTally(readTally("machiavelli-easy"));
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

  // ---- my working copy of the table: rebuilt at the start of every one of my turns -------------------
  const turnKey = m ? `${m.turns}-${m.turn}-${m.phase}` : "";
  useEffect(() => {
    if (!m) return;
    setWg(m.table.map((g) => g.slice()));
    setWh(m.hands[0].slice());
    setSel([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnKey]);

  const resetWork = () => {
    const cur = mRef.current;
    if (!cur) return;
    setWg(cur.table.map((g) => g.slice()));
    setWh(cur.hands[0].slice());
    setSel([]);
    setHint(null);
    setNote(null);
  };

  const begin = (md: Mode, np: number = players) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setSel([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    setBusy(false);
    coached.current = false;
    setMode(md);
    setPlayers(np);
    setTally(readTally(`machiavelli-${md}`));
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
    setSel([]);
    setHint(null);
    setLesson(null);
    setNote(null);
    setBusy(false);
    setTally(readTally(`machiavelli-${md}`));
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
    const w = mm.result?.winner;
    const won = w === 0;
    const drew = w === null || w === undefined;
    const r = finishVs("machiavelli", modeRef.current, won ? "won" : drew ? "draw" : "lost", profileRef.current, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    const left = mm.result?.left ?? [];
    const card: EndCard = {
      result: won ? "won" : drew ? "draw" : "lost",
      title: won ? v.youWin : drew ? t.drawTitle : t.winsTitle(t.names[w as number]),
      body: won ? v.winBody : drew ? undefined : v.loseBody,
      stars: won ? (left.length && Math.min(...left.filter((_, i) => i !== 0)) >= 30 ? 3 : 2) : 0,
      cells: [
        { label: t.left, value: String(left[0] ?? 0) },
        { label: t.stockLeft, value: String(mm.stock.length) },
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
      if (mm.result?.stuck) say("think", t.stockOut);
      later(900, () => finishGame(mm));
      return;
    }
    if (mm.turn !== 0) {
      setBusy(true);
      later(1000, () => hopsMove());
    } else setBusy(false);
  };

  const hopsMove = () => {
    const cur = mRef.current;
    if (!cur || cur.turn === 0 || cur.phase !== "play") return;
    const lvl: Level = modeRef.current === "online" ? "medium" : (modeRef.current as Level);
    const seat = cur.turn;
    const name = t.names[seat];
    const mm = clone(cur);
    const r = botTurn(mm, lvl);
    sound.flick();
    if (r.played) sound.meld();
    const text = r.played ? t.playsTxt(name, r.added) : t.drawsTxt(name);
    const full = mm.phase === "over" && mm.result?.winner === seat ? `${text} ${t.goesOut(name)}` : text;
    say(r.played ? "happy" : "think", mm.phase === "play" && mm.turn === 0 ? `${full} ${t.yourTurn}` : full);
    settle(mm);
  };

  // ---- my actions --------------------------------------------------------------------------------
  const myTurn = !!m && m.turn === 0 && !busy && m.phase === "play" && !end && (!online || round.live);
  const flash = (text: string, bad = true) => {
    setNote({ text, bad });
    if (bad) {
      sfx.pop(1);
      haptic(10);
    }
  };

  const orig = m?.hands[0];
  const origSet = useMemo(() => new Set(orig ?? []), [orig]);
  const played = orig ? orig.filter((x) => !wh.includes(x)) : [];
  const valid = validGroups(wg);

  const onCard = (card: Card) => {
    if (!myTurn) return;
    setNote(null);
    setHint(null);
    unlock();
    sfx.pop(2);
    setSel((p) => (p.includes(card) ? p.filter((x) => x !== card) : [...p, card]));
  };

  /** The groups without the selected cards, same positions (empty ones stay so the target index holds). */
  const without = () => wg.map((g) => g.filter((x) => !sel.includes(x)));

  const onNewMeld = () => {
    if (!myTurn || !sel.length) return;
    const gs = without().filter((g) => g.length);
    setWg([...gs, ordered(sel.slice())]);
    setWh((h) => h.filter((x) => !sel.includes(x)));
    setSel([]);
    setNote(null);
    sound.meld();
  };

  const onAddTo = (i: number) => {
    if (!myTurn || !sel.length) return;
    const gs = without();
    gs[i] = ordered([...gs[i], ...sel]);
    setWg(gs.filter((g) => g.length));
    setWh((h) => h.filter((x) => !sel.includes(x)));
    setSel([]);
    setNote(null);
    sound.flick();
  };

  /** Cards of my own hand that I put on the table this turn go back; table cards stay put. */
  const onToHand = () => {
    if (!myTurn) return;
    const back = sel.filter((x) => origSet.has(x) && !wh.includes(x));
    if (!back.length) return;
    setWg(wg.map((g) => g.filter((x) => !back.includes(x))).filter((g) => g.length));
    setWh((h) => [...h, ...back]);
    setSel([]);
  };

  const onEnd = () => {
    const cur = mRef.current;
    if (!cur || !myTurn) return;
    if (!played.length) {
      // nothing played: draw a card
      const mm = clone(cur);
      draw(mm);
      setSel([]);
      setNote(null);
      sound.flick();
      if (online) sendMove({ draw: true });
      else {
        say("idle", t.drawsTxt(t.names[0]));
        settle(mm);
      }
      return;
    }
    if (!valid) return flash(t.tableBad);
    const mm = clone(cur);
    const r = play(mm, wg);
    if (!r.ok) return flash(t.tableBad);
    sound.meld();
    setSel([]);
    setNote(null);
    if (online) sendMove({ play: wg.map((g) => g.slice()) });
    else {
      say("happy", mm.phase === "over" ? t.goesOut(t.names[0]) : t.playsTxt(t.names[0], played.length));
      settle(mm);
    }
  };

  const teachNow = () => {
    const cur = mRef.current;
    if (!cur || !myTurn || online) return;
    const l = teach(cur, 0);
    if (!l) return;
    coached.current = true;
    resetWork();
    let text = "";
    if (l.kind === "draw") {
      setHint({ stock: true });
      text = t.lessonDraw;
    } else if (l.kind === "attach") {
      setHint({ cards: l.cards, group: l.to });
      text = t.lessonAttach(cardText(l.cards[0], t.joker));
    } else if (l.kind === "meld") {
      setHint({ cards: l.cards });
      text = t.lessonMeld;
    } else if (l.kind === "take") {
      setHint({ cards: [l.card, ...l.cards], group: l.from });
      text = t.lessonTake(cardText(l.card, t.joker));
    } else {
      setHint({ cards: [l.card], group: l.to });
      text = t.lessonSwap(cardText(l.card, t.joker));
    }
    setLesson(text);
    say("happy", text);
  };

  // ---- derived -----------------------------------------------------------------------------------
  const hand = useMemo(() => (byRank ? wh.slice().sort((a, b) => (isJoker(a) ? 99 : rankOf(a)) - (isJoker(b) ? 99 : rankOf(b)) || a - b) : sortHand(wh)), [wh, byRank]);
  const W = size.w || 360;
  const cwHand = clamp(Math.floor(W * 0.13), 38, 64);
  const cwMeld = clamp(Math.floor(W * 0.085), 28, 44);
  const cwPile = clamp(Math.floor(W * 0.12), 40, 60);
  const step = cwHand * 0.6;
  const perRow = Math.max(4, Math.floor((W - 12 - cwHand) / step) + 1);
  const rows = Math.max(1, Math.ceil(hand.length / perRow));
  const chunk = Math.ceil(hand.length / rows) || 1;
  const handRows: Card[][] = [];
  for (let i = 0; i < hand.length; i += chunk) handRows.push(hand.slice(i, i + chunk));

  const N = m?.players ?? players;
  const hintCards = new Set(hint?.cards ?? []);
  const status = !myTurn
    ? ""
    : note?.text ?? (played.length ? (valid ? t.tableOk : t.tableBad) : sel.length ? "" : t.pickCards);
  const turnLabel = !m || m.phase === "over" ? "—" : m.turn !== 0 ? t.hopsTurn(seatName(m.turn)) : v.yourTurn;
  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const showTable = online ? !!m && table.phase === "live" : !!m && !setup;
  const canBack = myTurn && sel.some((x) => origSet.has(x) && !wh.includes(x));

  return (
    <GameShell
      locale={locale}
      room={{
        id: "machiavelli",
        title: gameName("machiavelli", locale),
        options: online ? undefined : [{ label: ROOM_STRINGS[locale].players, items: [2, 3, 4].map((n) => ({ id: String(n), label: n === 2 ? t.players2 : n === 3 ? t.players3 : t.players4 })), value: String(players), onPick: (id) => setPlayers(Number(id)) }],
        onPlay: online ? undefined : (md) => begin(md as Mode, players),
        inPlay: showTable,
      }}
      scene="machiavelli"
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
          <Stat label={`${v.wins} / ${v.losses}`}>
            <b>{tally.w}</b>–<b>{tally.l}</b>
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
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="machiavelli" /> : undefined}
    >
      <div className={s.wrap} ref={wrap}>
        {!showTable || !m ? (
          online ? null : (
            <div className={s.panel}>
              <h3>{t.setupTitle}</h3>
              <p>{t.setupBody}</p>
              <div className={s.buttons} role="group" aria-label={t.setupTitle}>
                {[2, 3, 4].map((n) => (
                  <button key={n} type="button" className={`${s.btn} ${players === n ? "" : s.ghost}`} aria-pressed={players === n} onClick={() => setPlayers(n)}>
                    {n === 2 ? t.players2 : n === 3 ? t.players3 : t.players4}
                  </button>
                ))}
              </div>
              <button type="button" className={s.btn} onClick={() => begin(mode, players)}>
                {t.deal}
              </button>
            </div>
          )
        ) : (
          <div className={s.table} role="group" aria-label={t.help} data-phase={m.phase}>
            <div className={s.opps}>
              {Array.from({ length: N }, (_, j) => (
                <span key={j} className={s.opp} data-turn={(m.turn === j && m.phase === "play") || undefined}>
                  {seatName(j)}
                  <small>{`${m.hands[j].length} ♦`}</small>
                </span>
              ))}
              <span className={s.opp}>
                <small>
                  {t.stock} {m.stock.length}
                </small>
              </span>
            </div>

            <div className={s.area}>
              <p className={s.areaTitle}>
                <span>{t.onTable}</span>
              </p>
              {wg.length ? (
                <div className={s.groups}>
                  {wg.map((g, i) => (
                    <div key={g.join("-")} className={s.group} data-state={groupState(g)} data-hint={hint?.group === i || undefined}>
                      {g.map((cd) => (
                        <button
                          key={cd}
                          type="button"
                          className={s.gc}
                          style={{ "--cw": `${cwMeld}px` } as CSSProperties}
                          data-sel={sel.includes(cd) || undefined}
                          data-hint={hintCards.has(cd) || undefined}
                          data-new={(origSet.has(cd) && !wh.includes(cd)) || undefined}
                          aria-pressed={sel.includes(cd)}
                          aria-label={cardText(cd, t.joker)}
                          disabled={!myTurn}
                          onClick={() => onCard(cd)}
                        >
                          <Pip c={cd} cw={cwMeld} joker={t.joker} compact />
                        </button>
                      ))}
                      <button type="button" className={s.addBtn} disabled={!myTurn || !sel.length || sel.every((x) => g.includes(x))} onClick={() => onAddTo(i)} aria-label={t.addHere}>
                        +
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <span className={s.none}>{t.none}</span>
              )}
            </div>

            <div className={s.preview} data-bad={(note?.bad || (played.length > 0 && !valid)) || undefined} aria-live="polite">
              {status}
            </div>

            <div className={s.hand}>
              {handRows.map((row, ri) => (
                <div key={ri} className={s.handRow}>
                  {row.map((cd) => (
                    <button
                      key={cd}
                      type="button"
                      className={s.hc}
                      style={{ "--cw": `${cwHand}px`, "--ch": `${Math.round(cwHand * 1.4)}px`, "--over": -0.4 } as CSSProperties}
                      data-sel={sel.includes(cd) || undefined}
                      data-hint={hintCards.has(cd) || undefined}
                      aria-pressed={sel.includes(cd)}
                      aria-label={cardText(cd, t.joker)}
                      onClick={() => onCard(cd)}
                    >
                      <Pip c={cd} cw={cwHand} joker={t.joker} compact={cwHand < 50} />
                    </button>
                  ))}
                </div>
              ))}
            </div>

            <div className={s.buttons}>
              <button type="button" className={`${s.btn} ${s.ghost}`} onClick={() => setByRank((x) => !x)}>
                {t.sort}
              </button>
              <button type="button" className={s.btn} disabled={!myTurn || !sel.length} onClick={onNewMeld}>
                {t.newMeld}
              </button>
              <button type="button" className={`${s.btn} ${s.ghost}`} disabled={!canBack} onClick={onToHand}>
                {t.toHand}
              </button>
              <button type="button" className={`${s.btn} ${s.ghost}`} disabled={!myTurn || (!played.length && JSON.stringify(wg) === JSON.stringify(m.table))} onClick={resetWork}>
                {t.undo}
              </button>
              <button type="button" className={s.btn} data-hint={hint?.stock || undefined} disabled={!myTurn || (played.length > 0 && !valid)} onClick={onEnd}>
                {played.length ? t.endTurn : t.drawBtn}
              </button>
            </div>
            <div className={s.row} aria-hidden>
              <div className={s.pileBox}>
                <span className={s.pile} style={{ "--cw": `${cwPile}px`, "--ch": `${Math.round(cwPile * 1.4)}px` } as CSSProperties} data-empty={!m.stock.length || undefined} data-hint={hint?.stock || undefined}>
                  {m.stock.length > 0 && <CardBack sponsor={sponsorBack ?? null} />}
                  <span className={s.count}>{m.stock.length}</span>
                </span>
                {t.stock}
              </div>
            </div>
          </div>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
