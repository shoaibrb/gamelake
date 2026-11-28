"use client";

/**
 * French Tarot (jeu de tarot) against Hops, 3, 4 or 5 players, in the look Shoaib approved (28 Nov 2026): a Parisian brasserie card
 * table. A lacquered shop-front fascia with gilt lettering for the bar, green baize in a walnut rail, cream enamel name plaques, a
 * paper cartouche for the contract and a Seyès school-notebook score sheet. The cards are the 1898 Tarot Nouveau (public domain,
 * cleaned: public/tarot/SOURCE.txt); nothing in the game names the deck or its maker. Own frame on the Cozy kit's mechanics.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { cozyEnd, cz, COZY, Icon, ICONS, useCozy, useMenuPeek, CozyPeek, useBoxSize, type PeekProps } from "../shared/cozy/Cozy";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { DndEye } from "../shared/DndEye";
import { MenuClose } from "../shared/MenuClose";
import { addFontCss } from "../shared/fontLink";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import type { Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { peekPlayLink } from "../shared/playLink";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  DOG_SIZE,
  EXCUSE,
  HAND_SIZE,
  HANDFUL,
  NEED,
  actor,
  attackers,
  bid,
  bidOptions,
  botBid,
  botCall,
  botDiscard,
  botPlay,
  botStep,
  callCard,
  callOptions,
  canDiscard,
  deal,
  discard,
  handfulOf,
  isOudler,
  isTrump,
  leadSuit,
  legalFor,
  playCard,
  pts2,
  rankOf,
  suitOf,
  trumpN,
  type Game,
  type Level,
  type Play,
} from "./engine";
import { tarotStrings, type TarotStrings } from "./strings";
import { trSfx } from "./audio";
import s from "./tarot.module.css";

const PICK = "gl-tarot-pick";
const NS = [3, 4, 5] as const;
const LENS = [3, 5, 10] as const;
type N = (typeof NS)[number];
type Len = (typeof LENS)[number];
const FONTS = ["/fonts/boardroom.css", "/fonts/letterpress.css", "/fonts/velvet.css"];
/** Hops' friends round the table (seat 0 is you). */
const NAMES = ["", "Mika", "Hops", "Ren", "Lou"];
/** Hops' seats at an online table, by engine seat. */
const TABLE_BOTS = ["Sora", "Mika", "Hops", "Ren", "Lou"];
const SUIT_SYM = ["♠", "♥", "♦", "♣"];
const SUIT_KEY = ["s", "h", "d", "c"];
/** Where each other seat sits, by how far round it is from you (play goes to the right: the next seat is on your right). */
const POS: Record<number, string[]> = { 3: ["b", "r", "l"], 4: ["b", "r", "t", "l"], 5: ["b", "r", "tr", "tl", "l"] };

type Row = { taker: number; contract: number; made: boolean; scores: number[] };
type Match = { n: number; total: number; deal: number; scores: number[]; hist: Row[]; made: number; taken: number; best: number };
/** The game as the online table shows it to this seat (engine seats as they are; `seat` = mine). */
type TView = { g: Game; seat: number; size: number; n: number; deal: number; total: number; scores: number[]; hist: Row[]; ready: boolean[]; over: boolean; k: number };

function readPick(): { level: Level; n: N; len: Len } {
  try {
    const p = JSON.parse(localStorage.getItem(PICK) ?? "null") as { level?: Level; n?: number; len?: number } | null;
    return {
      level: p?.level === "easy" || p?.level === "hard" ? p.level : "medium",
      n: p?.n === 3 || p?.n === 5 ? p.n : 4,
      len: p?.len === 3 || p?.len === 10 ? p.len : 5,
    };
  } catch {
    return { level: "medium", n: 4, len: 5 };
  }
}

const cardKey = (c: number) => {
  if (c === EXCUSE) return "tx";
  if (isTrump(c)) return `t${trumpN(c)}`;
  const r = rankOf(c);
  return SUIT_KEY[suitOf(c)] + (r <= 10 ? String(r) : ["J", "C", "Q", "K"][r - 11]);
};
/** Corner letters for Jack, Knight, Queen, King in the page's language (French cards read V C D R). */
const faceLetters = (locale: Locale) => (locale === "fr" ? ["V", "C", "D", "R"] : locale === "de" ? ["B", "R", "D", "K"] : ["J", "C", "Q", "K"]);
const short = (c: number, locale: Locale) => {
  if (c === EXCUSE) return "✦";
  if (isTrump(c)) return String(trumpN(c));
  const r = rankOf(c);
  return (r <= 10 ? String(r) : faceLetters(locale)[r - 11]) + SUIT_SYM[suitOf(c)];
};
const cardName = (t: TarotStrings, c: number, locale: Locale) => {
  if (c === EXCUSE) return t.excuse;
  if (isTrump(c)) return `${trumpN(c)} · ${t.trumps}`;
  const r = rankOf(c);
  if (r === 14) return t.kingName[suitOf(c)];
  if (r === 13) return t.queenName[suitOf(c)];
  return `${short(c, locale).slice(0, -1)} · ${t.suits[suitOf(c)]}`;
};

function Face({ c, w, locale }: { c: number; w: number; locale: Locale }) {
  const k = cardKey(c);
  const tr = isTrump(c) || c === EXCUSE;
  const red = !tr && (suitOf(c) === 1 || suitOf(c) === 2);
  return (
    <span className={s.face} style={{ width: w, height: Math.round(w * 1.8), "--w": `${w}px` } as CSSProperties}>
      <img src={`/tarot/m/${k}.webp`} srcSet={`/tarot/m/${k}.webp 200w, /tarot/${k}.webp 400w`} sizes={`${Math.round(w)}px`} alt="" draggable={false} decoding="async" />
      {tr ? (
        <i className={s.tIdx}>{c === EXCUSE ? "✦" : trumpN(c)}</i>
      ) : (
        <i className={s.sIdx} data-red={red || undefined}>
          {short(c, locale).slice(0, -1)}
          <br />
          {SUIT_SYM[suitOf(c)]}
        </i>
      )}
    </span>
  );
}
const Back = ({ w }: { w: number }) => <span className={s.back} style={{ width: w, height: Math.round(w * 1.8) }} />;

const half = (v2: number, locale: Locale) => (v2 / 2).toLocaleString(locale, { maximumFractionDigits: 1 });
const signed = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

export function Tarot({ locale }: { locale: Locale }) {
  const t = tarotStrings[locale];
  const o = onlineStrings[locale];
  const z = COZY[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [level, setLevel] = useState<Level>("medium");
  const [nPick, setNPick] = useState<N>(4);
  const [len, setLen] = useState<Len>(5);
  const [g0, setG] = useState<Game | null>(null);
  const [match, setMatch] = useState<Match | null>(null);
  const [online, setOnline] = useState(false);
  const [sel, setSel] = useState<number[]>([]);
  const [hint, setHint] = useState<number[] | null>(null);
  const [hintBid, setHintBid] = useState<number | null>(null);
  const [showHf, setShowHf] = useState(true);
  const [note, setNote] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.help);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coached = useRef(false);
  const recorded = useRef(false);
  const scored = useRef<Game | null>(null);
  const prev = useRef<{ revealed: boolean; hf: number; seq: number }>({ revealed: false, hf: 0, seq: -1 });
  const particles = useRef<ParticlesHandle>(null);
  const feltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    FONTS.forEach(addFontCss);
    const p = readPick();
    setLevel(p.level);
    setNPick(p.n);
    setLen(p.len);
  }, []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /* ---- online ---- */
  const table = useTable({
    game: "tarot",
    locale,
    onNoOpponent: () => start(),
    onEmote: (seatE, id) => {
      const mineE = seatE === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineE, key: Date.now() });
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({ table, locale, game: "tarot", active: online, profile, setProfile, setEnd, say: (m, q) => say(m, q), fireworks: () => particles.current?.fireworks() });
  const dv = online ? (round.view?.g as TView | undefined) : undefined;
  const g: Game | null = online ? (dv?.g ?? null) : g0;
  const me = online ? (dv?.seat ?? 0) : 0;
  const n = g?.n ?? nPick;
  const nameOf = useCallback(
    (e: number) => {
      if (e === me) return t.you;
      if (!online) return NAMES[e] ?? "Hops";
      return dv && e < dv.size ? round.nameOf(e) || TABLE_BOTS[e] : TABLE_BOTS[e];
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [me, online, t.you, dv?.size, round.view],
  );
  const send = (m: Record<string, unknown>) => table.send({ t: "move", m });
  const goOnline = () => {
    unlock();
    table.setProblem(null);
    setOnline(true);
    setEnd(null);
    setSel([]);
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

  const newDeal = useCallback((nn: number, dealer: number) => {
    setG(deal(nn, Math.floor(Math.random() * 2 ** 31), dealer));
    setSel([]);
    setHint(null);
    setHintBid(null);
    setNote(null);
    setShowHf(true);
    trSfx.deal();
  }, []);

  const start = () => {
    unlock();
    if (online) table.leave();
    setOnline(false);
    try {
      localStorage.setItem(PICK, JSON.stringify({ level, n: nPick, len }));
    } catch {
      /* storage unavailable */
    }
    setEnd(null);
    setSheetOpen(false);
    coached.current = false;
    recorded.current = false;
    scored.current = null;
    setMatch({ n: nPick, total: len, deal: 1, scores: new Array(nPick).fill(0), hist: [], made: 0, taken: 0, best: -Infinity });
    newDeal(nPick, Math.floor(Math.random() * nPick));
    setPhase("play");
  };

  /* ---- what just happened ---- */
  useEffect(() => {
    if (!g || g.seq === prev.current.seq) return;
    const p = prev.current;
    prev.current = { revealed: g.revealed, hf: g.handfuls.length, seq: g.seq };
    const l = g.last;
    if (!l) return;
    let msg: string | null = null;
    if (l.kind === "bid") trSfx.bid(l.bid === 0);
    if (l.kind === "redeal") {
      msg = t.redeal;
      trSfx.deal();
    }
    if (l.kind === "call" && l.card !== undefined) msg = t.called(nameOf(l.seat), cardName(t, l.card, locale));
    if (l.kind === "play" || l.kind === "trick") trSfx.card();
    if (l.kind === "trick") setTimeout(() => trSfx.sweep(), 380);
    if (g.handfuls.length > p.hf && g.seq === p.seq + 1) {
      const h = g.handfuls[g.handfuls.length - 1];
      msg = t.handfulBy(nameOf(h.s), t.handfulNames[h.k]);
      trSfx.show();
    }
    if (g.n === 5 && g.revealed && !p.revealed && g.seq === p.seq + 1 && g.partner >= 0) {
      msg = t.partnerFound(nameOf(g.partner), nameOf(g.taker));
      trSfx.show();
    }
    if (!msg) return;
    setNote(msg);
    const id = setTimeout(() => setNote(null), 2200);
    return () => clearTimeout(id);
  }, [g, t, locale, nameOf]);

  /* ---- Hops' seats, one step at a time ---- */
  useEffect(() => {
    if (online || !g || phase !== "play" || g.phase === "done") return;
    const a = actor(g);
    if (a === 0 || a < 0) return;
    const wait =
      g.phase === "dog" ? 2400 : g.phase === "bid" ? 700 : g.phase === "call" ? 900 : g.last?.kind === "trick" ? 1350 : g.last?.kind === "redeal" ? 1300 : 640;
    // test runs (window.__GL_TEST__) play Hops' seats fast
    const fast = (window as unknown as { __GL_TEST__?: boolean }).__GL_TEST__ ? 0.08 : 1;
    const id = setTimeout(() => setG((cur) => (cur && actor(cur) === a && cur.seq === g.seq ? botStep(cur, level) : cur)), wait * fast);
    return () => clearTimeout(id);
  }, [g, phase, level, online]);

  /* ---- a deal ends ---- */
  useEffect(() => {
    if (!g || g.phase !== "done" || !g.result || scored.current === g) return;
    scored.current = g;
    const mine = g.result.scores[me];
    if (mine > 0) {
      trSfx.made();
      haptic(30);
    } else trSfx.down();
    const att = g.result.attack.includes(me);
    say(mine > 0 ? "happy" : "think", g.result.made ? t.madeTitle(nameOf(g.taker), t.contracts[g.contract]) : t.downTitle(nameOf(g.taker), t.contracts[g.contract]));
    if (att && mine > 0) particles.current?.burst(window.innerWidth / 2, window.innerHeight / 2);
    if (online) return;
    const r = g.result;
    setMatch((m) =>
      m
        ? {
            ...m,
            scores: m.scores.map((v, i) => v + r.scores[i]),
            hist: [...m.hist, { taker: g.taker, contract: g.contract, made: r.made, scores: r.scores.slice() }],
            taken: m.taken + (g.taker === 0 ? 1 : 0),
            made: m.made + (g.taker === 0 && r.made ? 1 : 0),
            best: Math.max(m.best, r.scores[0]),
          }
        : m,
    );
  }, [g, me, online, say, t, nameOf]);

  const finishMatch = useCallback(
    (m: Match) => {
      if (recorded.current) return;
      recorded.current = true;
      const top = Math.max(...m.scores);
      const leaders = m.scores.filter((p) => p === top).length;
      const result = m.scores[0] < top ? "lost" : leaders > 1 ? "draw" : "won";
      const fr = finishVs("tarot", level, result, profile, coached.current);
      setProfile(fr.profile);
      if (result === "won") particles.current?.fireworks();
      const order = Array.from({ length: m.n }, (_, i) => i).sort((a, b) => m.scores[b] - m.scores[a]);
      const place = order.indexOf(0);
      setEnd({
        result,
        title: result === "won" ? t.matchWon : t.places[place],
        body: order.map((e) => `${e === 0 ? t.you : NAMES[e]} ${signed(m.scores[e])}`).join(" · "),
        cells: [
          { label: t.points, value: signed(m.scores[0]) },
          { label: t.contractsMade, value: `${m.made} / ${m.taken}` },
          { label: t.bestDeal, value: Number.isFinite(m.best) ? signed(m.best) : "0" },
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

  const nextDeal = () => {
    if (online) {
      if (dv && !dv.ready[me]) send({ next: true });
      return;
    }
    if (!match || !g) return;
    if (match.deal >= match.total) {
      finishMatch(match);
      return;
    }
    setMatch({ ...match, deal: match.deal + 1 });
    newDeal(match.n, (g.dealer + 1) % match.n);
  };

  /* ---- your moves ---- */
  const liveOnline = !online || (round.view?.status === "playing" && table.phase === "live");
  const myTurn = !!g && liveOnline && g.phase !== "done" && actor(g) === me;
  const hand = g ? g.hands[me] ?? [] : [];
  const legal = useMemo(() => (g && myTurn && g.phase === "play" ? legalFor(g, hand, g.trick) : []), [g, myTurn, hand]);
  const myHandful = useMemo(() => (g && myTurn && g.phase === "play" && !g.played[me] ? handfulOf(g, me) : null), [g, myTurn, me]);
  const dogK = DOG_SIZE[n];

  const doBid = (b: number) => {
    if (!g || !myTurn || g.phase !== "bid") return;
    setHintBid(null);
    if (online) send({ bid: b });
    else setG(bid(g, me, b));
  };
  const doCall = (c: number) => {
    if (!g || !myTurn || g.phase !== "call") return;
    setHint(null);
    if (online) send({ call: c });
    else setG(callCard(g, me, c));
  };
  const toggle = (c: number) => {
    if (!g || !myTurn) return;
    if (g.phase === "dog") {
      if (!canDiscard(g, hand, c)) return;
      trSfx.pick();
      setHint(null);
      setSel((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : cur.length >= dogK ? [...cur.slice(1), c] : [...cur, c]));
      return;
    }
    if (g.phase !== "play" || !legal.includes(c)) return;
    setHint(null);
    const show = !!myHandful && showHf;
    if (online) send({ card: c, show });
    else setG(playCard(g, me, c, show));
  };
  const doDiscard = () => {
    if (!g || !myTurn || g.phase !== "dog" || sel.length !== dogK) return;
    if (online) send({ discard: sel });
    else setG(discard(g, me, sel));
    setSel([]);
  };
  const useTeach = () => {
    if (!g || !myTurn || online) return;
    coached.current = true;
    trSfx.bell();
    if (g.phase === "bid") {
      const b = botBid(g, me, "hard");
      setHintBid(b);
      say("think", b ? t.teachBid(t.contracts[b]) : t.teachPass);
    } else if (g.phase === "call") {
      setHint([botCall(g)]);
      say("think", t.teachCall);
    } else if (g.phase === "dog") {
      const d = botDiscard(g);
      setSel(d);
      setHint(d);
      say("think", t.teachDog);
    } else if (g.phase === "play") {
      const m = botPlay(g, me, "hard");
      setHint([m.c]);
      say("think", t.teach[m.why]);
    }
  };

  /* ---- sizes from the baize ---- */
  const box = useBoxSize(feltRef);
  const W = box.w || 900;
  const H = box.h || 600;
  const narrow = W < 720;
  const wideSide = W >= 1040;
  const handLay = useMemo(() => {
    const count = Math.max(1, hand.length);
    const room = W - 16;
    const maxCw = narrow ? Math.min(66, H * 0.105) : Math.min(104, H * 0.165);
    const rows = count > 9 && room / count < maxCw * 0.46 ? 2 : 1;
    const per = Math.ceil(count / rows);
    // the hand never takes more than about a third of the table's height
    const byHeight = ((narrow ? 0.36 : 0.34) * H - (rows - 1) * 6) / rows / 1.8;
    let cw = Math.min(maxCw, byHeight, room / (per * 0.56 + 0.44));
    cw = Math.max(36, Math.floor(cw));
    const step = per > 1 ? Math.min(cw * 1.04, (room - cw) / (per - 1)) : 0;
    return { rows, per, cw, step, ch: Math.round(cw * 1.8) };
  }, [hand.length, W, H, narrow]);
  const handH = handLay.rows * handLay.ch + (handLay.rows - 1) * 6 + 18;
  // the trick fits the room left between the seats and your hand
  const tcw = Math.round(
    narrow ? Math.min(56, (W - 40) / Math.max(3, n) - 6, H * 0.1) : Math.max(44, Math.min(84, H * 0.12, (H - 104 - handH - 70) / (1.8 * 2.15))),
  );
  const pcw = narrow ? 18 : 26;

  /* ---- the table's words ---- */
  const levelLabel = online ? o.online : level === "easy" ? t.easy : level === "hard" ? t.hard : t.medium;
  const dealNo = online ? dv?.deal ?? 1 : match?.deal ?? 1;
  const dealTotal = online ? dv?.total ?? 5 : match?.total ?? len;
  const scores = online ? dv?.scores ?? [] : match?.scores ?? [];
  const hist = online ? dv?.hist ?? [] : match?.hist ?? [];
  const rel = (e: number) => (((e - me) % n) + n) % n;
  const att = g && g.taker >= 0 ? attackers(g) : [];
  const attPts2 = g ? att.reduce((a, e) => a + (g.won[e] ?? []).reduce((x, c) => x + pts2(c), 0), 0) : 0;
  const allPts2 = g ? g.won.reduce((a, w) => a + w.reduce((x, c) => x + pts2(c), 0), 0) : 0;
  const attOud = g ? att.reduce((a, e) => a + (g.won[e] ?? []).filter(isOudler).length, 0) : 0;
  const trumpTop = g ? Math.max(0, ...g.trick.filter((p) => isTrump(p.c)).map((p) => trumpN(p.c))) : 0;

  const prompt = (): string => {
    if (!g) return "";
    if (g.phase === "done") return "";
    const a = actor(g);
    if (!myTurn) {
      if (g.phase === "bid") return t.waitBid(nameOf(a));
      if (g.phase === "dog" && g.dogShown) return t.dogOf(nameOf(g.taker));
      return t.waitTurn(nameOf(a));
    }
    if (g.phase === "bid") return t.yourBid;
    if (g.phase === "call") return t.callSub;
    if (g.phase === "dog") return t.dogSub(dogK);
    if (!g.trick.length) return t.lead;
    const ls = leadSuit(g.trick);
    const hasEx = hand.includes(EXCUSE) && hand.length > 1;
    const ex = hasEx ? t.orExcuse : "";
    if (ls < 0) return t.lead;
    if (ls < 4 && hand.some((c) => !isTrump(c) && c !== EXCUSE && suitOf(c) === ls)) return t.follow(t.suits[ls]) + ex;
    const hasTrump = hand.some(isTrump);
    if (ls < 4 && hasTrump) return (trumpTop ? t.overTrump(trumpTop) : t.mustTrump(t.suits[ls])) + ex;
    if (ls === 4 && hasTrump) return (trumpTop ? t.overTrump(trumpTop) : t.follow(t.trumps)) + ex;
    return t.anyCard;
  };

  /* ---- pieces ---- */
  const plaque = (e: number) => {
    if (!g) return null;
    const pos = POS[n][rel(e)];
    const turn = g.phase !== "done" && actor(g) === e;
    const bidV = g.phase === "bid" ? g.bids[e] : -1;
    const isTaker = g.taker === e && g.phase !== "bid";
    const isPartner = g.n === 5 && g.partner === e && g.partner !== g.taker && (g.revealed || g.phase === "done");
    const role = g.taker < 0 || g.phase === "bid" ? "" : isTaker ? "" : isPartner ? t.partner : t.defence;
    return (
      <div key={e} className={s.seat} data-pos={pos} data-turn={turn || undefined}>
        <div className={s.backs} aria-hidden="true">
          {Array.from({ length: Math.min(5, g.hands[e].length) }, (_, k) => (
            <Back key={k} w={pcw} />
          ))}
        </div>
        <div className={s.plaque}>
          <b>{nameOf(e)}</b>
          <span className={s.count}>{narrow ? g.hands[e].length : t.cards(g.hands[e].length)}</span>
          {isTaker && <span className={s.takerTag}>{t.taker}</span>}
          {role && <span className={s.role}>{role}</span>}
          {bidV >= 0 && <span className={s.said}>« {bidV === 0 ? t.passed : t.contracts[bidV]} »</span>}
          {turn && g.phase === "play" && <span className={s.dots} aria-hidden="true" />}
        </div>
      </div>
    );
  };

  const shownTrick: Play[] = g ? (g.trick.length ? g.trick : g.last?.kind === "trick" && g.tricks.length ? g.tricks[g.tricks.length - 1].cards : []) : [];
  const trickDone = !!g && !g.trick.length && shownTrick.length > 0;
  const winner = trickDone && g ? g.tricks[g.tricks.length - 1].w : -1;

  const center = () => {
    if (!g) return null;
    if (g.phase === "bid" || (g.phase === "call" && !myTurn)) {
      return (
        <div className={s.dogRow} aria-label={t.dogLabel(dogK)}>
          {Array.from({ length: dogK }, (_, k) => (
            <Back key={k} w={Math.round(tcw * 0.72)} />
          ))}
          <span className={s.dogCap}>{t.dogLabel(dogK)}</span>
        </div>
      );
    }
    if (g.phase === "dog" && g.dogShown && g.taker !== me) {
      return (
        <div className={s.dogRow}>
          {g.dog.map((c, k) => (c >= 0 ? <Face key={c} c={c} w={tcw} locale={locale} /> : <Back key={k} w={tcw} />))}
          <span className={s.dogCap}>{t.dogOf(nameOf(g.taker))}</span>
        </div>
      );
    }
    if (g.phase !== "play" && g.phase !== "done") return null;
    return (
      <div className={s.trick} style={{ "--tw": `${tcw}px` } as CSSProperties} data-done={trickDone || undefined} data-row={narrow || undefined}>
        {shownTrick.map((p) => (
          <span key={p.c} className={s.tc} data-pos={POS[n][rel(p.s)]} data-win={p.s === winner || undefined}>
            <Face c={p.c} w={tcw} locale={locale} />
            {narrow && <small className={s.tcName}>{nameOf(p.s)}</small>}
          </span>
        ))}
        {myTurn && g.phase === "play" && !g.trick.some((p) => p.s === me) && <span className={s.tc} data-pos="b" data-slot />}
      </div>
    );
  };

  const contractBox = (compact: boolean) => {
    if (!g || g.taker < 0 || g.phase === "bid") return null;
    const need = NEED[Math.min(3, attOud)];
    const share = Math.min(1, attPts2 / 2 / need);
    return (
      <div className={`${s.cart} ${s.contract}`} data-compact={compact || undefined}>
        <span className={s.cartKick}>{t.contract}</span>
        <b className={s.cartTitle}>
          {t.takes(nameOf(g.taker), t.contracts[g.contract])}
          {compact && g.n === 5 && g.called >= 0 && <small> · {cardName(t, g.called, locale)}</small>}
        </b>
        {!compact && g.n === 5 && g.called >= 0 && <span className={s.cartLine}>{t.called(nameOf(g.taker), cardName(t, g.called, locale))}</span>}
        <span className={s.cartLine}>{t.needs(attOud, need)}</span>
        <span className={s.bar}>
          <i style={{ width: `${Math.round(share * 100)}%` }} />
        </span>
        <span className={s.sides}>
          <span>{t.sides(half(attPts2, locale), half(allPts2 - attPts2, locale))}</span>
          {!compact && g.phase === "play" && <span>{t.trickOf(Math.min(g.tricks.length + 1, HAND_SIZE[g.n]), HAND_SIZE[g.n])}</span>}
        </span>
      </div>
    );
  };

  const scoreSheet = () => {
    const cols = Array.from({ length: n }, (_, e) => e);
    const rows = hist.slice(-6);
    const first = hist.length - rows.length;
    return (
      <div className={s.sheet} style={{ "--cols": n } as CSSProperties} aria-label={t.sheet}>
        <b className={s.sheetTitle}>{t.sheet}</b>
        <div className={s.sheetRow} data-head>
          <span>{t.dealCol}</span>
          {cols.map((e) => (
            <span key={e}>{nameOf(e)}</span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={first + i} className={s.sheetRow}>
            <span>{first + i + 1}</span>
            {cols.map((e) => (
              <span key={e} data-taker={r.taker === e || undefined}>
                {signed(r.scores[e])}
              </span>
            ))}
          </div>
        ))}
        <div className={s.sheetRow} data-total>
          <span>{t.total}</span>
          {cols.map((e) => (
            <span key={e}>{signed(scores[e] ?? 0)}</span>
          ))}
        </div>
      </div>
    );
  };

  const dealCard = () => {
    if (!g || g.phase !== "done" || !g.result || end) return null;
    const r = g.result;
    const waiting = online && !!dv?.ready[me];
    const last = dealNo >= dealTotal;
    return (
      <div className={s.overlay}>
        <div className={`${s.cart} ${s.dealEnd}`} role="dialog" aria-label={r.made ? t.made : t.down}>
          <span className={s.stamp} data-down={!r.made || undefined}>
            {r.made ? t.made : t.down}
          </span>
          <span className={s.cartKick}>{t.dealOf(dealNo, dealTotal)}</span>
          <b className={s.cartTitle}>{r.made ? t.madeTitle(nameOf(g.taker), t.contracts[g.contract]) : t.downTitle(nameOf(g.taker), t.contracts[g.contract])}</b>
          <dl className={s.lines}>
            <dt>{t.oudlers}</dt>
            <dd>{r.oudlers}</dd>
            <dt>{t.needed}</dt>
            <dd>{r.need}</dd>
            <dt>{t.won}</dt>
            <dd>{half(r.att2, locale)}</dd>
            <dt>{r.made ? t.over : t.short}</dt>
            <dd>{r.diff}</dd>
            <dt>
              {t.contractLine} · {t.contracts[g.contract]}
            </dt>
            <dd>
              (25 + {r.diff}) × {r.mult} = {signed(r.base)}
            </dd>
            {r.pb !== 0 && (
              <>
                <dt>{t.petitAuBout}</dt>
                <dd>{signed(r.pb)}</dd>
              </>
            )}
            {r.hand !== 0 && (
              <>
                <dt>{t.poignee}</dt>
                <dd>{signed(r.hand)}</dd>
              </>
            )}
            {r.slam !== 0 && (
              <>
                <dt>{t.slam}</dt>
                <dd>{signed(r.slam)}</dd>
              </>
            )}
            <dt>{t.eachDefender}</dt>
            <dd>{signed(-r.unit)}</dd>
          </dl>
          <div className={s.mine}>
            <span>{t.thisDeal}</span>
            <b data-neg={r.scores[me] < 0 || undefined}>{signed(r.scores[me])}</b>
          </div>
          <button type="button" className={s.gilt} onClick={nextDeal} disabled={waiting}>
            {waiting ? t.waitOthers : last ? t.results : t.nextDeal}
          </button>
        </div>
      </div>
    );
  };

  const actions = () => {
    if (!g || g.phase === "done") return null;
    if (myTurn && g.phase === "bid") {
      const opts = bidOptions(g);
      return (
        <div className={`${s.cart} ${s.bids}`}>
          <span className={s.cartKick}>{t.bidsKicker}</span>
          <b className={s.cartTitle}>{t.bidsTitle}</b>
          <div className={s.bidTiles}>
            {[1, 2, 3, 4].map((b) => (
              <button key={b} type="button" className={s.bidTile} disabled={!opts.includes(b)} data-hint={hintBid === b || undefined} onClick={() => doBid(b)}>
                <b>{t.contracts[b]}</b>
                <small>{t.contractSub[b]}</small>
              </button>
            ))}
          </div>
          <button type="button" className={s.ghost} data-hint={hintBid === 0 || undefined} onClick={() => doBid(0)}>
            {t.pass}
          </button>
        </div>
      );
    }
    if (myTurn && g.phase === "call") {
      return (
        <div className={`${s.cart} ${s.bids}`}>
          <b className={s.cartTitle}>{t.callTitle}</b>
          <div className={s.callRow}>
            {callOptions(g).map((c) => (
              <button key={c} type="button" className={s.callBtn} data-hint={hint?.includes(c) || undefined} onClick={() => doCall(c)} aria-label={cardName(t, c, locale)}>
                <Face c={c} w={narrow ? 56 : 72} locale={locale} />
              </button>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const handView = () => {
    if (!g) return null;
    const { rows, per, cw, step, ch } = handLay;
    const dog = g.phase === "dog" && myTurn;
    return (
      <div className={s.hand} data-hand style={{ height: rows * ch + (rows - 1) * 6 + 18 }} data-wait={(!myTurn && g.phase === "play") || undefined}>
        {Array.from({ length: rows }, (_, r) => {
          const cards = hand.slice(r * per, (r + 1) * per);
          const wRow = cw + step * (cards.length - 1);
          return (
            <div key={r} className={s.handRow} style={{ width: wRow, height: ch }}>
              {cards.map((c, i) => {
                const playable = g.phase === "play" ? legal.includes(c) : dog ? canDiscard(g, hand, c) : false;
                const dim = myTurn && (g.phase === "play" || dog) && !playable;
                return (
                  <button
                    key={c}
                    type="button"
                    className={s.cardBtn}
                    style={{ left: i * step }}
                    data-dim={dim || undefined}
                    data-sel={sel.includes(c) || undefined}
                    data-hint={hint?.includes(c) || undefined}
                    data-new={(dog && g.dog.includes(c)) || undefined}
                    disabled={!myTurn || !playable}
                    onClick={() => toggle(c)}
                    aria-pressed={dog ? sel.includes(c) : undefined}
                    aria-label={cardName(t, c, locale)}
                  >
                    <Face c={c} w={cw} locale={locale} />
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  /* ---- menu ---- */
  const toMenu = () => {
    if (online) table.leave();
    setOnline(false);
    setPhase("menu");
  };
  useOnlineClose(toMenu);
  const peek = useMenuPeek(phase === "play", toMenu);
  const showRules = () => {
    const go = () => document.getElementById("how-to-play")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (ctl.full) {
      ctl.toggleFull();
      setTimeout(go, 400);
    } else go();
  };
  const pickRow = <T extends string | number>(label: string, items: { id: T; label: string; sub?: string }[], on: T, set: (v: T) => void) => (
    <div className={s.pick}>
      <span className={s.pickLabel}>{label}</span>
      <div className={s.pickRow} role="radiogroup" aria-label={label}>
        {items.map((it) => (
          <button key={String(it.id)} type="button" role="radio" aria-checked={on === it.id} data-on={on === it.id || undefined} onClick={() => set(it.id)}>
            {it.label}
            {it.sub && <small>{it.sub}</small>}
          </button>
        ))}
      </div>
    </div>
  );
  const canOnline = onlineMode(table, embedded, "online", o.online).length > 0;
  const startCard = (pk: PeekProps = {}) => (
    <div className={s.startWrap}>
      <div className={`${s.cart} ${s.start}`}>
        {pk.onClose && <MenuClose locale={locale} className={s.close} onClose={pk.onClose} />}
        <div className={s.fan} aria-hidden="true">
          {[56, EXCUSE, 76].map((c, i) => (
            <span key={c} data-i={i}>
              <Face c={c} w={54} locale={locale} />
            </span>
          ))}
        </div>
        <h2 className={s.startTitle}>{t.title}</h2>
        <p className={s.startKick}>{t.kicker}</p>
        <p className={s.startBlurb}>{t.blurb}</p>
        {pickRow(
          t.hopsPlays,
          [
            { id: "easy" as Level, label: t.easy },
            { id: "medium" as Level, label: t.medium },
            { id: "hard" as Level, label: t.hard },
          ],
          level,
          setLevel,
        )}
        {pickRow(
          t.players,
          NS.map((v, i) => ({ id: v, label: String(v), sub: t.playersSub[i] })),
          nPick,
          setNPick,
        )}
        {pickRow(
          t.match,
          LENS.map((v) => ({ id: v, label: t.deals(v) })),
          len,
          setLen,
        )}
        <div className={s.sideCards}>
          {canOnline && (
            <button
              type="button"
              className={s.sideCard}
              onClick={() => {
                pk.onLeave?.();
                goOnline();
              }}
            >
              <span className={s.sideIco}>
                <Icon d={ICONS.play} />
              </span>
              <span>
                <b>{o.online}</b>
                <small>{t.onlineSub}</small>
              </span>
            </button>
          )}
          <button type="button" className={s.sideCard} onClick={showRules}>
            <span className={s.sideIco} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 4h10l4 4v12H5z" />
                <path d="M9 11h6M9 15h6" />
              </svg>
            </span>
            <span>
              <b>{t.rules}</b>
              <small>{t.rulesSub}</small>
            </span>
          </button>
        </div>
        <button
          type="button"
          className={`${s.gilt} ${s.playBtn}`}
          data-gl-play
          onClick={() => {
            pk.onLeave?.();
            start();
          }}
        >
          {t.play}
        </button>
      </div>
    </div>
  );

  /* ---- the bar: a shop-front fascia ---- */
  const subtitle = phase === "play" && g ? (online ? `${o.online} · ${t.dealOf(dealNo, dealTotal)}` : t.vs(levelLabel, n)) : t.kicker;
  const info = phase === "play" && g ? `${t.dealOf(dealNo, dealTotal)} · ${t.you} ${signed(scores[me] ?? 0)}` : "";
  const fascia = (
    <header className={s.fascia} data-gl-bar>
      <div className={s.fLeft}>
        {phase === "play" && (
          <button type="button" className={s.brass} onClick={peek.open} aria-label={z.menu} title={z.menu}>
            <Icon d={ICONS.menu} />
          </button>
        )}
        <HopChip className={s.hop} quiet />
        {info && <span className={s.info}>{info}</span>}
      </div>
      <div className={s.sign}>
        <span className={s.signTitle}>{t.title}</span>
        <span className={s.signSub}>{subtitle}</span>
      </div>
      <div className={s.fRight}>
        {phase === "play" && !wideSide && (
          <button type="button" className={s.brass} data-sheet onClick={() => setSheetOpen((v) => !v)} aria-label={t.sheet} title={t.sheet} aria-pressed={sheetOpen}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h3" />
            </svg>
          </button>
        )}
        <AudioMenu locale={locale} className={s.brass} track={t.title} />
        <DndEye locale={locale} className={s.brass} />
        <button type="button" className={s.brass} onClick={ctl.toggleFull} aria-label={ctl.full ? z.exitFull : z.full} title={ctl.full ? z.exitFull : z.full}>
          <Icon d={ctl.full ? ICONS.exitFull : ICONS.full} />
        </button>
      </div>
    </header>
  );

  const endSkin = useMemo(() => cozyEnd({ kicker: `${t.title} · ${levelLabel}`, stamp: <span className={s.endStamp}>✦</span> }), [t, levelLabel]);
  const others = g ? Array.from({ length: n }, (_, e) => e).filter((e) => e !== me) : [];

  return (
    <GameShell
      locale={locale}
      scene="tarot"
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
      lesson={hint || hintBid !== null ? quip : null}
      overlay={online && phase === "play" && !end && round.view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="tarot" look={cz.online} /> : undefined}
      teach={phase === "play" && !online && myTurn ? { onClick: useTeach, disabled: !!end } : null}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.frame}`}>
        {fascia}
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        <div className={`${cz.body} ${s.rail}`}>
          <div className={s.felt} ref={feltRef} data-narrow={narrow || undefined} data-n={n} data-menu={phase === "menu" || !g || undefined}>
            {phase === "menu" || !g ? (
              startCard()
            ) : (
              <>
                <div className={s.seats}>{others.map(plaque)}</div>
                {narrow ? (
                  <div className={s.strip}>{contractBox(true)}</div>
                ) : (
                  <div className={s.sideCol}>
                    {contractBox(!wideSide)}
                    {wideSide && scoreSheet()}
                  </div>
                )}
                <div className={s.middle}>
                  {center()}
                  {note && !narrow && (
                    <span className={s.note} role="status">
                      {note}
                    </span>
                  )}
                </div>
                <div className={s.bottom}>
                  {actions()}
                  {g.phase !== "done" && (g.phase !== "bid" || !myTurn) && (g.phase !== "call" || !myTurn) && (
                    <div className={s.promptRow}>
                      <span className={s.ribbon} aria-live="polite" data-note={(narrow && !!note) || undefined}>
                        {narrow && note ? note : prompt()}
                      </span>
                      {myTurn && g.phase === "dog" && (
                        <button type="button" className={s.gilt} disabled={sel.length !== dogK} onClick={doDiscard}>
                          {t.confirmAside} {sel.length}/{dogK}
                        </button>
                      )}
                      {myHandful && (
                        <button type="button" className={s.hfChip} aria-pressed={showHf} data-on={showHf || undefined} onClick={() => setShowHf((v) => !v)}>
                          {t.handful(myHandful.k, HANDFUL[g.n][myHandful.k - 1])}
                        </button>
                      )}
                    </div>
                  )}
                  {handView()}
                </div>
                {sheetOpen && !wideSide && (
                  <div className={s.sheetPop} onClick={() => setSheetOpen(false)}>
                    {scoreSheet()}
                  </div>
                )}
                {dealCard()}
              </>
            )}
          </div>
        </div>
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
