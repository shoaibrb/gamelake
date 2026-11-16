"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { RANKS, isRed, mulberry32, suitOf, type Card } from "../cards/cards";
import { celebrate } from "../cards/Cascade";
import { useTableSize } from "../cards/useTableSize";
import { SponsorBoardMark } from "../shared/SponsorMark";
import { TokenArt } from "../ludo/Board";
import { useEmbed } from "../shared/EmbedContext";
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
import { CardFace, CardView, NL_RANKS, RankCtx, cardText } from "../klaverjassen/KlaverCard";
import {
  DEFAULT_RULES,
  actor,
  alive,
  answer,
  botAnswer,
  botKnock,
  botPlay,
  canKnock,
  decisionRand,
  knock as doKnock,
  legal,
  newMatch,
  nextHand,
  play as doPlay,
  wash,
  winChance,
  type Ev,
  type HandResult,
  type Level,
  type Match,
  type Play,
  type Rules,
} from "./engine";
import { toepStrings } from "./strings";
import k from "../klaverjassen/klaverjassen.module.css";
import s from "./toepen.module.css";

type Mode = "easy" | "medium" | "hard" | "online";
type Save = { mode: Mode; m: Match; seed: number; coached: boolean };
/** What the table server sends (tables/src/plugins/toepen.ts): the match with the other hands hidden. */
type OnlineGame = Omit<Match, "hands" | "stock"> & { hand: Card[]; counts: number[]; size: number; ready: boolean[]; n: number; /** Whose decision it is. */ act: number | null };

const SAVE = "gl-toepen-save";
const RULES = "gl-toepen-rules";
const CHAR = [0, 2, 1, 3];
const POS = [0, 3, 2, 1];

function store<V>(key: string, v?: V | null): V | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as V) : null;
    }
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const pick = <V,>(l: readonly V[]) => l[Math.floor(Math.random() * l.length)];
const cleanRules = (r: Partial<Rules> | null): Rules => ({ limit: r?.limit === 15 ? 15 : 10, laundry: r?.laundry !== false });

const toepSfx = {
  flick() {
    noise(0.06, { from: 4200, to: 1500, vol: 0.18 });
    tone(320, 0.04, { type: "triangle", vol: 0.05 });
  },
  gather() {
    noise(0.18, { from: 2400, to: 600, vol: 0.12 });
  },
  /** two knuckle raps on the wooden table */
  knock() {
    noise(0.05, { from: 900, to: 200, vol: 0.5 });
    tone(110, 0.08, { type: "sine", vol: 0.35, slide: 0.5 });
    setTimeout(() => {
      noise(0.05, { from: 900, to: 200, vol: 0.5 });
      tone(105, 0.08, { type: "sine", vol: 0.35, slide: 0.5 });
    }, 140);
  },
};

/** Replay a hand's log: the trick on the table, the last trick, who knocked/stayed/folded. */
function replay(log: Ev[], upto: number) {
  let trick: Play[] = [];
  let last: { trick: Play[]; w: number } | null = null;
  let trickNo = 0;
  let justDone = false;
  const chips: (null | "knock" | "stay" | "fold")[] = [null, null, null, null];
  const played = [0, 0, 0, 0];
  let stake = 1;
  for (let i = 0; i < Math.min(upto, log.length); i++) {
    const e = log[i];
    justDone = false;
    if (e.t === "play") {
      trick = [...trick, { s: e.s, c: e.c }];
      played[e.s]++;
    } else if (e.t === "trick") {
      last = { trick, w: e.w };
      trick = [];
      trickNo++;
      justDone = true;
    } else if (e.t === "knock") {
      stake = e.stake;
      for (let q = 0; q < 4; q++) if (chips[q] !== "fold") chips[q] = null;
      chips[e.s] = "knock";
    } else if (e.t === "stay") chips[e.s] = "stay";
    else if (e.t === "fold") chips[e.s] = "fold";
  }
  return { trick, last, trickNo, justDone, chips, played, stake };
}

/** Penalty points drawn as tally marks, the way they go on a beer mat. */
function Tally({ n, limit }: { n: number; limit: number }) {
  const groups = Math.floor(n / 5);
  const rest = n % 5;
  return (
    <span className={s.tally} aria-label={`${n}/${limit}`}>
      {Array.from({ length: groups }, (_, i) => (
        <i key={`g${i}`} className={s.five} />
      ))}
      {rest > 0 && <i className={s.ones} style={{ "--n": rest } as CSSProperties} />}
      {n === 0 && <i className={s.zero}>0</i>}
    </span>
  );
}

export function Toepen({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = toepStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ranks = locale === "nl" ? NL_RANKS : RANKS;
  const ct = (x: Card) => cardText(x, ranks);

  const [mode, setModeState] = useState<Mode>("easy");
  const [m, setMState] = useState<Match | null>(null);
  const [rules, setRules] = useState<Rules>(DEFAULT_RULES);
  const [setup, setSetup] = useState(false);
  const [sel, setSel] = useState<Card | null>(null);
  const [sweep, setSweep] = useState<"show" | "sweeping" | "gone">("gone");
  const [callout, setCallout] = useState<{ seat: number; text: string; key: number } | null>(null);
  const [teachFor, setTeachFor] = useState<unknown>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupBody);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const [shake, setShake] = useState<Card | null>(null);
  const [visible, setVisible] = useState(true);

  const mRef = useRef<Match | null>(null);
  const modeRef = useRef<Mode>("easy");
  const seedRef = useRef(1);
  const coached = useRef(false);
  const timers = useRef<number[]>([]);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const seatEls = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const size = useTableSize(wrap, true);

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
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
  const levelOf = (md: Mode): Level => (md === "hard" ? "hard" : md === "medium" ? "medium" : "easy");

  // ---- online ------------------------------------------------------------------------------------
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "toepen",
    locale,
    onNoOpponent: () => {
      chooseMode("medium");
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
    game: "toepen",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("toepen-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;

  useEffect(() => {
    setProfile(loadProfile());
    setRules(cleanRules(store<Rules>(RULES)));
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("toepen-online"));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.m?.hands && sv.m.rules && sv.mode !== "online") {
        setMode(sv.mode);
        seedRef.current = sv.seed;
        coached.current = sv.coached;
        setTally(readTally(`toepen-${sv.mode}`));
        setM(sv.m);
        say("happy", t.resume);
      } else {
        setTally(readTally("toepen-easy"));
        setSetup(true);
      }
    }
    return () => {
      clearTimers();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const begin = (md: Mode, r: Rules = rules) => {
    unlock();
    clearTimers();
    setEnd(null);
    setSetup(false);
    setSel(null);
    setSweep("gone");
    coached.current = false;
    seedRef.current = (Math.random() * 2 ** 31) >>> 0;
    const fresh = newMatch(r, mulberry32(seedRef.current), 1);
    setM(fresh);
    setTally(readTally(`toepen-${md}`));
    sfx.flag();
    toepSfx.gather();
    later(600, () => mRef.current === fresh && prompt(fresh));
  };

  function chooseMode(md: Mode) {
    clearTimers();
    setEnd(null);
    setSel(null);
    setMode(md);
    if (md === "online") {
      setM(null);
      setSetup(false);
      setTally(readTally("toepen-online"));
      table.setProblem(null);
      say("idle", o.pickTitle);
      return;
    }
    store(SAVE, null);
    setM(null);
    setTally(readTally(`toepen-${md}`));
    setSetup(true);
    say("idle", t.setupBody);
  }

  useEffect(() => {
    if (!m || mode === "online") return;
    if (m.phase === "over") store(SAVE, null);
    else store<Save>(SAVE, { mode, m, seed: seedRef.current, coached: coached.current });
  }, [m, mode]);

  // ---- names and events ------------------------------------------------------------------------------
  const me = online ? (view?.you ?? 0) : 0;
  const rel = (seat: number) => (seat - me + 4) % 4;
  const pos = (seat: number) => POS[rel(seat)];
  const size_ = online ? (og?.size ?? 4) : 4;
  const nameOf = (seat: number) => {
    if (!online) return t.names[seat];
    if (seat === me) return o.you;
    if (seat >= size_) return o.hop;
    return round.nameOf(seat) || "…";
  };
  const sparkAt = (seat: number, burst: boolean) => {
    const el = seatEls.current[rel(seat)];
    const st = stage.current?.getBoundingClientRect();
    const b = el?.getBoundingClientRect();
    if (!st || !b) return;
    const x = b.left - st.left + b.width / 2;
    const y = b.top - st.top + b.height / 2;
    if (burst) particles.current?.burst(x, y);
    else particles.current?.ripple(x, y, 26, "#C8F53B");
  };
  const call = (seat: number, text: string) => {
    setCallout({ seat, text, key: Date.now() + seat });
    later(1800, () => setCallout((x) => (x && x.seat === seat && x.text === text ? null : x)));
  };

  const announce = (log: Ev[], i: number) => {
    const e = log[i];
    if (!e) return;
    if (e.t === "play") {
      toepSfx.flick();
      if (e.s === me) haptic(6);
      return;
    }
    if (e.t === "trick") {
      later(120, () => {
        toepSfx.gather();
        sparkAt(e.w, false);
      });
      const n = replay(log, i + 1).trickNo;
      if (n < 4) say(e.w === me ? "happy" : "think", e.w === me ? t.youTrick : t.trickWon(nameOf(e.w)));
      else {
        sparkAt(e.w, true);
        say(e.w === me ? "win" : "think", e.w === me ? t.youWinHand : t.handWinner(nameOf(e.w)));
      }
      return;
    }
    if (e.t === "knock") {
      toepSfx.knock();
      haptic([12, 60, 12]);
      call(e.s, t.chipKnock);
      say(e.s === me ? "happy" : "nervous", e.s === me ? t.youKnock(e.stake) : t.knockSaid(nameOf(e.s), e.stake));
      return;
    }
    if (e.t === "stay") {
      sfx.tap();
      if (e.s !== me) say("think", t.staySaid(nameOf(e.s)));
      return;
    }
    if (e.t === "fold") {
      sfx.unflag();
      if (e.s !== me) say("think", t.foldSaid(nameOf(e.s), e.pts));
      return;
    }
    if (e.t === "laundry") {
      sfx.pop(5);
      call(e.s, t.washTitle);
      say("think", t.washSaid(nameOf(e.s)));
    }
  };

  const prompt = (mm: Pick<Match, "phase"> & { turn: number | null; trick: Play[]; trickNo: number }) => {
    if (mm.turn !== me || mm.phase !== "play") return;
    say("idle", mm.trickNo === 3 ? t.yourLast : mm.trick.length ? t.yourPlay : t.yourLead);
  };

  // ---- offline: bots act ------------------------------------------------------------------------------
  useEffect(() => {
    if (online || !m || setup || end || !visible) return;
    if (m.phase === "between" || m.phase === "over") return;
    const who = actor(m);
    if (who === null || who === 0) return;
    const lastEv = m.log[m.log.length - 1];
    const delay = lastEv?.t === "trick" ? 1250 : lastEv?.t === "knock" ? 1100 : m.phase === "respond" ? 800 : m.phase === "laundry" ? 900 : 650;
    const id = window.setTimeout(() => {
      const cur = mRef.current;
      if (!cur || cur !== m) return;
      const seat = actor(cur);
      if (seat === null || seat === 0) return;
      const lv = levelOf(modeRef.current);
      const r = decisionRand(seedRef.current, cur, seat);
      let next: Match | null = null;
      if (cur.phase === "laundry") next = wash(cur, seat, true);
      else if (cur.phase === "respond") next = answer(cur, seat, botAnswer(cur, seat, lv, r));
      else if (botKnock(cur, seat, lv, r)) next = doKnock(cur, seat);
      else next = doPlay(cur, seat, botPlay(cur, seat, lv, r).c);
      if (next) apply(next);
    }, delay);
    if (m.phase === "play" && lastEv?.t !== "trick" && lastEv?.t !== "knock") say("think", t.thinking(t.names[who]));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, online, setup, end, visible]);

  function apply(next: Match) {
    const prev = mRef.current;
    const from = prev && prev.handNo === next.handNo ? prev.log.length : 0;
    setM(next);
    setSel(null);
    for (let i = from; i < next.log.length; i++) {
      const e = next.log[i];
      const ii = i;
      if (e.t === "trick") {
        setSweep("show");
        later(650, () => announce(next.log, ii));
        later(1000, () => setSweep("sweeping"));
        later(1350, () => setSweep("gone"));
      } else announce(next.log, ii);
    }
    const last = next.log[next.log.length - 1];
    if (last?.t === "play") setSweep("gone");
    if (next.phase === "play" && next.turn === 0) later(last?.t === "trick" ? 1400 : 200, () => mRef.current === next && prompt(next));
    if (next.phase === "between" || next.phase === "over") later(1700, () => handOver(next, prev));
  }

  function handOver(mm: Match, prev: Match | null) {
    if (mRef.current !== mm) return;
    const res = mm.last!;
    const allFolded = res.folded.filter(Boolean).length > 0 && mm.log[mm.log.length - 1]?.t === "fold";
    if (allFolded) say(res.winner === 0 ? "win" : "think", t.allFolded(nameOf(res.winner)));
    const outNow = [0, 1, 2, 3].filter((q) => prev && alive(prev, q) && !alive(mm, q));
    if (outNow.length) later(900, () => say(outNow.includes(0) ? "lost" : "happy", t.isOut(outNow.map(nameOf).join(", "))));
    if (mm.phase === "over") later(1400, () => finishMatch(mm));
  }

  function finishMatch(mm: Match) {
    const won = mm.winner === 0;
    const md = modeRef.current as "easy" | "medium" | "hard";
    const r = finishVs("toepen", md, won ? "won" : "lost", profile, coached.current);
    setProfile(r.profile);
    setTally(r.tally);
    say(won ? "win" : "lost", won ? pick(t.quips.hopWin) : pick(t.quips.hopOops));
    const show = () =>
      setEnd({
        result: won ? "won" : "lost",
        title: won ? v.youWin : v.loseBody.split(".")[0] + ".",
        body: won ? v.winBody : v.loseBody,
        cells: [
          { label: t.pointsWord, value: `${mm.pts[0]}/${mm.rules.limit}` },
          { label: t.handTitle(mm.handNo).replace(/\d+/, "").trim() || "#", value: String(mm.handNo) },
          { label: v.wins, value: String(r.tally.w) },
        ],
        xp: r.xp,
        hats: r.hats,
        leveled: r.leveled,
        primary: { label: c.playAgain, onClick: () => begin(md) },
        secondary: { label: t.newGame, onClick: () => chooseMode(md) },
      });
    if (!won) {
      sfx.boom();
      setTimeout(show, 900);
      return;
    }
    celebrate({
      cheer: () => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      },
      lake: () => particles.current?.fireworks(),
      show,
    });
  }

  // ---- online reveal ---------------------------------------------------------------------------------
  const [shown, setShown] = useState(0);
  const shownKey = useRef("");
  const revealing = online && !!og && shown < og.log.length;
  useEffect(() => {
    if (!online || !og || !view) {
      shownKey.current = "";
      return;
    }
    const key = `${view.round}:${og.handNo}`;
    if (shownKey.current !== key) {
      const first = shownKey.current === "";
      shownKey.current = key;
      const start = first && og.log.length > 4 ? og.log.length : 0;
      setShown(start);
      setSweep("gone");
      setSel(null);
      if (og.handNo > 1 && start === 0) toepSfx.gather();
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);
  useEffect(() => {
    if (!online || !og || shown >= og.log.length) return;
    const e = og.log[shown];
    const prev = replay(og.log, shown);
    const delay = shown === 0 ? 400 : e.t === "trick" ? 650 : prev.justDone ? 700 : e.t === "knock" ? 300 : 520;
    const id = window.setTimeout(() => {
      const n = shown + 1;
      setShown(n);
      announce(og.log, shown);
      if (e.t === "trick") {
        setSweep("show");
        later(300, () => setSweep("sweeping"));
        later(650, () => setSweep("gone"));
      } else if (e.t === "play") setSweep("gone");
      if (n === og.log.length) {
        const after = replay(og.log, n);
        later(after.justDone ? 900 : 60, () => prompt({ phase: og.phase, turn: og.turn, trick: after.trick, trickNo: after.trickNo }));
      }
    }, delay);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, shown, og?.n]);

  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, q) => b && was[q] === "false");
    if (i >= 0) say("happy", t.hopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  // ---- state to draw -----------------------------------------------------------------------------------
  const cur: (Omit<Match, "hands" | "stock"> & { hands?: Card[][] }) | null = online ? og : m;
  const log = cur?.log ?? [];
  const upto = online ? shown : log.length;
  const d = replay(log, upto);
  const phase = cur ? (online && revealing ? "play" : cur.phase) : null;
  const pts = cur?.pts ?? [0, 0, 0, 0];
  const limit = cur?.rules.limit ?? rules.limit;
  const myHand: Card[] = useMemo(() => {
    if (!online) return m?.hands[0] ?? [];
    if (!og) return [];
    const later_ = og.log.slice(shown).filter((e): e is Extract<Ev, { t: "play" }> => e.t === "play" && e.s === me).map((e) => e.c);
    return [...og.hand, ...later_];
  }, [online, m, og, shown, me]);
  const counts = [0, 1, 2, 3].map((q) => (online ? (og ? Math.max(0, (og.counts?.[q] ?? 0) + og.log.slice(shown).filter((e) => e.t === "play" && e.s === q).length) : 0) : (m?.hands[q].length ?? 0)));
  const actNow = cur && !(online && revealing) ? (online ? og!.act : actor(m!)) : null;
  const myTurn = online ? !!og && round.live && actNow === me : !!m && actNow === 0 && !setup && !end;
  const inHand = cur?.inHand ?? [true, true, true, true];
  const tableTrick = d.trick.length ? d.trick : d.justDone && d.last && sweep !== "gone" ? d.last.trick : [];
  const trickWinner = !d.trick.length && d.justDone && d.last ? d.last.w : null;
  const stake = online && revealing ? d.stake : (cur?.stake ?? 1);

  const myLegal = useMemo(() => {
    if (!myTurn || phase !== "play" || !cur) return [] as Card[];
    return legal({ hands: [0, 1, 2, 3].map((q) => (q === me ? myHand : [])), trick: cur.trick }, me);
  }, [myTurn, phase, cur, me, myHand]);
  const knockOk = myTurn && phase === "play" && !!cur && cur.lastKnocker !== me && pts[me] + stake + 1 <= limit && inHand.filter(Boolean).length > 1;

  // ---- the player's moves ------------------------------------------------------------------------------
  const send = (mv: unknown) => table.send({ t: "move", m: mv });
  const doMove = (fn: (mm: Match) => Match | null, mv: unknown) => {
    unlock();
    if (online) {
      if (!myTurn) return;
      send(mv);
      return;
    }
    const cm = mRef.current;
    if (!cm || !myTurn) return;
    const next = fn(cm);
    if (next) apply(next);
  };
  const playCard = (card: Card) => {
    if (!myTurn || phase !== "play") return;
    if (!myLegal.includes(card)) {
      sfx.unflag();
      haptic([10, 30, 10]);
      setShake(card);
      setTimeout(() => setShake(null), 380);
      if (cur?.trick.length) say("nervous", t.follow(t.suits[suitOf(cur.trick[0].c)]));
      return;
    }
    setSel(null);
    doMove((mm) => doPlay(mm, 0, card), { card });
  };
  const knockNow = () => doMove((mm) => doKnock(mm, 0), { knock: true });
  const respond = (stay: boolean) => doMove((mm) => answer(mm, 0, stay), { stay });
  const washNow = (yes: boolean) => doMove((mm) => wash(mm, 0, yes), { wash: yes });

  // Teach me
  const lesson = useMemo(() => {
    if (teachFor !== m || online || !m || !myTurn || setup) return null;
    const r = mulberry32(seedRef.current ^ (m.log.length * 7919));
    if (m.phase === "laundry") return { card: null as Card | null, act: "wash" as const, text: t.teach.wash };
    if (m.phase === "respond") {
      const stay = botAnswer(m, 0, "hard", r);
      const p = Math.round(100 * winChance(m, 0, mulberry32(seedRef.current ^ 7), 160, null));
      return { card: null, act: stay ? ("stay" as const) : ("fold" as const), text: stay ? t.teach.stay(p) : t.teach.fold(p) };
    }
    if (botKnock(m, 0, "hard", mulberry32(seedRef.current ^ 99)) && canKnock(m, 0)) {
      const p = Math.round(100 * winChance(m, 0, mulberry32(seedRef.current ^ 7), 160, null));
      if (p >= 50) return { card: null, act: "knock" as const, text: t.teach.knock(p) };
    }
    const bp = botPlay(m, 0, "hard", r);
    return { card: bp.c, act: null, text: t.teach.card[bp.why](ct(bp.c)) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teachFor, online, m, myTurn, setup, t]);
  useEffect(() => {
    if (lesson) say("think", lesson.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.text]);

  // keyboard
  const kb = useRef({ legal: myLegal, sel, play: playCard, hand: myHand });
  kb.current = { legal: myLegal, sel, play: playCard, hand: myHand };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      const q = kb.current;
      if (!q.legal.length) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const order = q.hand.filter((x) => q.legal.includes(x));
        const i = q.sel === null ? -1 : order.indexOf(q.sel);
        const n = e.key === "ArrowRight" ? (i + 1) % order.length : (i - 1 + order.length) % order.length;
        setSel(order[i < 0 ? 0 : n]);
        sfx.tap();
      } else if ((e.key === "Enter" || e.key === " ") && q.sel !== null && !(el && el.tagName === "BUTTON")) {
        e.preventDefault();
        q.play(q.sel);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ---- geometry: four big cards, the table fits the screen --------------------------------------------
  const W = Math.max(280, size.w || 340);
  const [topOff, setTopOff] = useState(320);
  const tableOn = !!m || !!og;
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const id = window.setTimeout(() => setTopOff(Math.max(0, el.getBoundingClientRect().top + window.scrollY)), 60);
    return () => clearTimeout(id);
  }, [size.w, size.avail, tableOn]);
  const geo = useMemo(() => {
    const phone = W < 520;
    const byHeight = (size.avail - topOff - 200) / 3.9;
    const cw = Math.round(phone ? Math.max(62, Math.min(96, W / 4.4, Math.max(64, byHeight))) : Math.max(76, Math.min(150, W / 5.2, byHeight)));
    const tw = Math.round(phone ? Math.max(54, Math.min(80, cw * 0.86)) : Math.max(62, Math.min(124, cw * 0.84)));
    return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
  }, [W, size.avail, topOff]);
  const n = myHand.length;
  const step = n > 1 ? Math.min(geo.cw * 1.04, (W - 8 - geo.cw) / (n - 1)) : 0;
  const x0 = (W - (geo.cw + step * Math.max(0, n - 1))) / 2;

  const drag = useRef<{ id: number; moved: boolean; start: Card | null; x: number } | null>(null);
  const cardAt = (clientX: number, el: HTMLElement) => {
    const x = clientX - el.getBoundingClientRect().left - x0;
    if (!n) return null;
    const i = x >= step * (n - 1) ? n - 1 : Math.max(0, Math.floor(x / Math.max(1, step)));
    if (x < 0 || x > step * (n - 1) + geo.cw) return null;
    return myHand[i];
  };
  const canPlay = myTurn && phase === "play";
  const onHandDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (!canPlay) return;
    const card = cardAt(e.clientX, e.currentTarget);
    if (card === null) return;
    if (e.pointerType === "mouse") return playCard(card);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, moved: false, start: sel, x: e.clientX };
    if (card !== sel) {
      setSel(card);
      sfx.tap();
    }
  };
  const onHandMove = (e: RPointerEvent<HTMLDivElement>) => {
    const dr = drag.current;
    if (!dr || dr.id !== e.pointerId) return;
    if (Math.abs(e.clientX - dr.x) > 6) dr.moved = true;
    const card = cardAt(e.clientX, e.currentTarget);
    if (card !== null && card !== sel) {
      setSel(card);
      sfx.tap();
    }
  };
  const onHandUp = (e: RPointerEvent<HTMLDivElement>) => {
    const dr = drag.current;
    drag.current = null;
    if (!dr || dr.id !== e.pointerId) return;
    const card = cardAt(e.clientX, e.currentTarget);
    if (!dr.moved && card !== null && card === dr.start && canPlay) playCard(card);
    else if (card !== null && canPlay && myLegal.includes(card)) say("idle", t.tapAgain);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const avatar = (seat: number) => {
    if (!online) return <TokenArt char={CHAR[seat]} />;
    const p = view?.seats[seat];
    if (seat >= size_ || p?.bot) return <TokenArt char={1} />;
    return <TokenArt char={seat === me ? 0 : CHAR[rel(seat)] === 1 ? 0 : CHAR[rel(seat)]} />;
  };
  const chipText = (seat: number) => {
    if (!alive({ pts, rules: { limit } as Rules }, seat)) return t.chipOut;
    const ch = d.chips[seat];
    if (ch === "knock") return t.chipKnock;
    if (ch === "fold" || !inHand[seat]) return t.chipFold;
    if (ch === "stay") return t.chipStay;
    if (actNow === seat) return "…";
    return "";
  };
  const seatBox = (seat: number) => {
    const r = rel(seat);
    const out = !alive({ pts, rules: { limit } as Rules }, seat);
    return (
      <div
        key={seat}
        ref={(el) => {
          seatEls.current[r] = el;
        }}
        className={`${k.seat} ${k[`seat${POS[r]}`]} ${actNow === seat ? k.active : ""} ${s.seat} ${out || !inHand[seat] ? s.folded : ""}`}
      >
        <span className={k.avatar}>{avatar(seat)}</span>
        <span className={`${k.seatText} ${s.seatText}`}>
          <b>{nameOf(seat)}</b>
          <Tally n={pts[seat]} limit={limit} />
          <small className={`${k.chip} ${d.chips[seat] === "knock" ? s.chipKnock : ""}`}>{chipText(seat) || " "}</small>
        </span>
        {r !== 0 && (
          <span className={k.backs} aria-label={`${counts[seat]}`}>
            {Array.from({ length: counts[seat] }, (_, q) => (
              <i key={q} />
            ))}
          </span>
        )}
        {callout && callout.seat === seat && (
          <span key={callout.key} className={`${k.callout} ${s.knockCall}`} role="status">
            {callout.text}
          </span>
        )}
      </div>
    );
  };

  const summary = (online ? (og && !revealing && (og.phase === "between" || og.phase === "over") ? og.last : null) : m && m.phase === "between" && sweep === "gone" ? m.last : null) as HandResult | null;
  const [summaryOpen, setSummaryOpen] = useState(false);
  useEffect(() => {
    if (!summary) {
      setSummaryOpen(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryOpen(true), 900);
    return () => clearTimeout(id);
  }, [summary]);
  const nextHandOffline = () => {
    const cm = mRef.current;
    if (!cm || cm.phase !== "between") return;
    unlock();
    const nm = nextHand(cm, mulberry32(seedRef.current + cm.handNo * 101));
    setSweep("gone");
    setM(nm);
    toepSfx.gather();
    later(400, () => prompt(nm));
  };
  const handNo = cur?.handNo ?? 1;
  const showTable = online ? !!og && table.phase === "live" : !!m;
  const knocker = cur?.knock?.by ?? null;
  const respondingMe = myTurn && phase === "respond";
  const washingMe = myTurn && phase === "laundry";
  const trickLabel = d.trickNo >= 3 ? t.lastTrick : t.trickOf(d.trickNo + 1);

  return (
    <RankCtx.Provider value={ranks}>
      <GameShell
        locale={locale}
        scene="toepen"
        edge
        modes={modes}
        mode={mode}
        onMode={(id) => {
          if (online && id !== "online") table.leave();
          chooseMode(id as Mode);
        }}
        stats={
          <>
            <Stat label={t.pointsWord}>
              <span className={s.myPts}>
                <small>{t.pointsWord}</small>
                <b>{t.points(pts[me], limit)}</b>
              </span>
            </Stat>
            <Stat label={t.stake}>
              <span className={s.stakeStat}>
                <small>{t.stake}</small>
                <b>{stake}</b>
              </span>
            </Stat>
            {mode !== "online" && (
              <Stat label={`${v.wins} / ${v.losses}`}>
                <span className="sr-only">{`${tally.w}–${tally.l}`}</span>
              </Stat>
            )}
          </>
        }
        mood={mood}
        quip={quip}
        profile={profile}
        onProfile={setProfile}
        stageRef={stage}
        end={end}
        help={t.help}
        lesson={online ? null : (lesson?.text ?? null)}
        teach={
          online
            ? null
            : {
                onClick: () => {
                  if (!m || !myTurn || setup) return;
                  unlock();
                  coached.current = true;
                  setTeachFor(m);
                },
                disabled: !m || !myTurn || !!setup,
              }
        }
        below={
          online ? (
            <OnlineBar table={table} locale={locale} />
          ) : (
            <div className={k.controls}>
              <span className={k.meta}>
                {t.handTitle(handNo)} · {t.limit(limit)}
              </span>
              <button data-newgame type="button" className={k.ctl} onClick={() => chooseMode(mode)}>
                {t.newGame}
              </button>
            </div>
          )
        }
        overlay={
          online ? (
            end ? null : (
              <OnlineOverlay table={table} locale={locale} game="toepen" />
            )
          ) : setup ? (
            <div className={k.layer}>
              <div className={`${k.panel} ${k.setup}`} role="dialog" aria-label={t.setupTitle}>
                <h2>{t.setupTitle}</h2>
                <p>{t.setupBody}</p>
                <div className={k.lengths} role="group" aria-label={t.limit(10)}>
                  {([10, 15] as const).map((x) => (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={rules.limit === x}
                      className={k.lenBtn}
                      onClick={() => {
                        const r = { ...rules, limit: x };
                        setRules(r);
                        store(RULES, r);
                        sfx.tap();
                      }}
                    >
                      {t.limit(x)}
                    </button>
                  ))}
                </div>
                <label className={k.toggle}>
                  <input
                    type="checkbox"
                    checked={rules.laundry}
                    onChange={(e) => {
                      const r = { ...rules, laundry: e.target.checked };
                      setRules(r);
                      store(RULES, r);
                    }}
                  />
                  <span>
                    <b>{t.laundryOpt}</b>
                    <small>{t.laundryOptBody}</small>
                  </span>
                </label>
                <button type="button" className={k.go} onClick={() => begin(modeRef.current)} autoFocus>
                  {t.start}
                </button>
              </div>
            </div>
          ) : null
        }
      >
        <div
          ref={wrap}
          className={`${k.wrap} ${s.wrap} ${geo.phone ? k.phone : ""}`}
          style={{ "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px`, "--tw": `${geo.tw}px`, "--th": `${geo.th}px` } as CSSProperties}
        >
          {showTable ? (
            <>
              <div className={k.tableGrid}>
                {[2, 1, 3].map((r) => seatBox((me + r) % 4))}
                <div className={k.center}>
                  <SponsorBoardMark locale={locale} size={0.55} opacity={0.2} />
                  <div className={`${s.stakeMat} ${stake > 1 ? s.raised : ""}`} aria-label={t.stakeIs(stake)}>
                    <b>{stake}</b>
                    <small>{t.stake}</small>
                  </div>
                  <span className={`${s.trickTag} ${d.trickNo >= 3 ? s.lastTag : ""}`}>{trickLabel}</span>
                  {tableTrick.map((p, q) => {
                    const won = trickWinner !== null;
                    const dead = !inHand[p.s] && !won;
                    return (
                      <CardView
                        key={`${p.c}`}
                        c={p.c}
                        className={`${k.tcard} ${k[`from${pos(p.s)}`]} ${won && p.s === trickWinner ? k.winner : ""} ${won && sweep === "sweeping" ? k[`to${pos(trickWinner!)}`] : ""} ${dead ? s.dead : ""}`}
                        style={{ zIndex: q + 1 }}
                      />
                    );
                  })}
                  {respondingMe && (
                    <div className={`${k.panel} ${k.bidPanel}`} role="group" aria-label={t.respondTitle(nameOf(knocker ?? 0), stake)}>
                      <p className={k.bidTitle}>
                        <b>{t.respondTitle(nameOf(knocker ?? 0), stake)}</b> {t.respondBody(stake, stake - 1)}
                      </p>
                      <div className={k.bidRow}>
                        <button type="button" className={`${k.bidBtn} ${k.bidMain} ${lesson?.act === "stay" ? k.hinted : ""}`} onClick={() => respond(true)}>
                          {t.stay}
                        </button>
                        <button type="button" className={`${k.bidBtn} ${k.passBtn} ${lesson?.act === "fold" ? k.hinted : ""}`} onClick={() => respond(false)}>
                          {t.fold}
                        </button>
                      </div>
                    </div>
                  )}
                  {washingMe && (
                    <div className={`${k.panel} ${k.bidPanel}`} role="group" aria-label={t.washTitle}>
                      <p className={k.bidTitle}>
                        <b>{t.washTitle}</b> {t.washBody}
                      </p>
                      <div className={k.bidRow}>
                        <button type="button" className={`${k.bidBtn} ${k.bidMain} ${lesson?.act === "wash" ? k.hinted : ""}`} onClick={() => washNow(true)}>
                          {t.washYes}
                        </button>
                        <button type="button" className={`${k.bidBtn} ${k.passBtn}`} onClick={() => washNow(false)}>
                          {t.washNo}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className={k.meRow}>
                {seatBox(me)}
                {knockOk && (
                  <button type="button" className={`${s.knockBtn} ${lesson?.act === "knock" ? k.hinted : ""}`} onClick={knockNow}>
                    <span aria-hidden="true">✊</span> {t.knock}
                  </button>
                )}
              </div>
              <div
                className={k.hand}
                style={{ height: geo.ch + 18 }}
                onPointerDown={onHandDown}
                onPointerMove={onHandMove}
                onPointerUp={onHandUp}
                onPointerCancel={() => (drag.current = null)}
                role="group"
                aria-label={t.yourPlay}
              >
                {myHand.map((card, i) => {
                  const ok = canPlay ? myLegal.includes(card) : true;
                  const up = sel === card && canPlay;
                  return (
                    <button
                      key={card}
                      type="button"
                      tabIndex={canPlay && ok ? 0 : -1}
                      className={`${k.hcard} ${isRed(card) ? k.red : k.black} ${ok ? "" : k.dim} ${up ? k.raised : ""} ${lesson?.card === card ? k.hinted : ""} ${shake === card ? k.shake : ""} ${!inHand[me] ? s.foldedHand : ""}`}
                      style={{ transform: `translate3d(${x0 + i * step}px, ${up ? 0 : 14}px, 0)`, zIndex: i + 1 }}
                      aria-label={ct(card)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          playCard(card);
                        }
                      }}
                      onFocus={() => setSel(card)}
                    >
                      <CardFace c={card} compact={geo.cw < 46} />
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className={k.placeholder} />
          )}
          {summary && summaryOpen && !end && (
            <div className={k.layer}>
              <div className={`${k.panel} ${k.summary}`} role="dialog" aria-label={t.handTitle(handNo)}>
                <h2>{summary.winner === me ? t.youWinHand : t.handWinner(nameOf(summary.winner))}</h2>
                <p className={k.sumSub}>
                  {t.handTitle(handNo)} · {t.stakeIs(summary.stake)}
                </p>
                <table className={k.sumTable}>
                  <thead>
                    <tr>
                      <th />
                      <th>{t.took}</th>
                      <th>{t.total}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3]
                      .map((q) => (me + q) % 4)
                      .map((q) => (
                        <tr key={q} className={q === summary.winner ? s.winRow : undefined}>
                          <th>{nameOf(q)}</th>
                          <td>{summary.pts[q] ? `+${summary.pts[q]}` : "—"}</td>
                          <td>
                            <Tally n={pts[q]} limit={limit} />
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                {online ? (
                  og?.phase === "between" &&
                  (og.ready[me] ? (
                    <p className={k.wait}>{t.waitingFor(og.ready.filter((x) => !x).length)}</p>
                  ) : (
                    <button type="button" className={k.go} onClick={() => send({ next: true })} autoFocus>
                      {t.nextHand}
                    </button>
                  ))
                ) : (
                  m?.phase === "between" && (
                    <button type="button" className={k.go} onClick={nextHandOffline} autoFocus>
                      {t.nextHand}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>
        {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
        <Particles ref={particles} />
      </GameShell>
    </RankCtx.Provider>
  );
}
