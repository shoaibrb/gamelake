"use client";

/**
 * Shogi (将棋; look A 「榧と墨」 of the approved canvas "GameLake Japan games: looks and HUDs", 21 Nov 2026): a kaya-wood board on
 * washi, pentagon pieces with ink kanji (promoted ones in red), komadai stands for the pieces in hand, a card per player with its
 * thinking time and a live kifu (棋譜) column on computers. Tap a piece or a piece in hand, green squares show where it can go;
 * a move that may promote asks. Modes: against Hops (Easy / Normal / Hard, searched in a worker), two players on one device (the
 * board turns to the side to move) and online 1v1 (a minute a move). Take back (待った) and Resign (投了). Own frame (Cozy kit).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { peekPlayLink } from "../shared/playLink";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { finishVs } from "../shared/vs";
import {
  B,
  G,
  GOTE,
  K,
  L,
  NN,
  P,
  R,
  S,
  SENTE,
  apply,
  bestMove,
  colOf,
  decodeMove,
  encodeMove,
  inCheck,
  kingOf,
  legalMoves,
  newGame,
  points,
  resign,
  rowOf,
  sideOf,
  typeOf,
  why,
  type Level,
  type Move,
  type Side,
  type State,
} from "./engine";
import { shStrings, tsStrings } from "./strings";
import { dailyTsume, loadTsume, tsumeState, type Tsume, type TsumeSets } from "./tsume";
import { recordGame } from "../shared/profile";
import { takeDailyLink, todayKey } from "../shared/dailies";
import s from "./shogi.module.css";

type Mode = Level | "2p" | "online" | "tsume";
type Tz = { n: 1 | 3 | 5; idx: number; daily: boolean; p: Tsume; step: number; miss: number };
const TSUME_KEY = "gl-shogi-tsume";
type Phase = "menu" | "play";
type Sel = { from: number } | { drop: number } | null;
const PICK = "gl-shogi-pick";
const INK = "#2a1a0e";
const RED = "#b8302e";
/** One kanji per piece type (sente's king 玉, gote's 王); promoted lance, knight and silver as the single-glyph forms. */
const GLYPH = ["", "歩", "香", "桂", "銀", "金", "角", "飛", "玉", "と", "杏", "圭", "全", "", "馬", "龍"];
/** Kifu names (Japanese), and Western letters for the other languages. */
const KIFU_JA = ["", "歩", "香", "桂", "銀", "金", "角", "飛", "玉", "と", "成香", "成桂", "成銀", "", "馬", "龍"];
const LETTER = ["", "P", "L", "N", "S", "G", "B", "R", "K", "+P", "+L", "+N", "+S", "", "+B", "+R"];
const KAN = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
const HAND_ORDER = [R, B, G, S, NN, L, P];
/** Board drawing: 10 units a square, F units of frame round it (the coordinates sit in the frame). */
const U = 10;
const F = 5;
const BW = F * 2 + 9 * U;
/** The pentagon piece in a 10-unit square (from the mockup's 56 × 62 piece in a 64 px square), centred on (5, 5). */
const PIECE = "M5 0.47 L8.15 2.1 L9.03 9.53 L0.97 9.53 L1.85 2.1Z";

function store<T>(k: string, v?: T): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}
const mmss = (ms: number) => {
  const sec = Math.floor(ms / 1000);
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
};

/** A piece as a standalone picture (hands, start card, promotion choice). */
function PieceArt({ t, up, size, gote }: { t: number; up: boolean; size: number; gote?: boolean }) {
  const glyph = t === K && gote ? "王" : GLYPH[t];
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} aria-hidden="true" className={s.art}>
      <g transform={up ? undefined : "rotate(180 5 5)"}>
        <path d={PIECE} fill="#f0cf8e" stroke="#8a5a28" strokeWidth=".26" />
        <text x="5" y="7.05" textAnchor="middle" fontSize="4.4" className={s.kanji} fill={t > 8 ? RED : INK}>
          {glyph}
        </text>
      </g>
    </svg>
  );
}

/** `tsume`: the 詰将棋 page, which opens on the puzzle menu. */
export function Shogi({ locale, tsume = false }: { locale: Locale; tsume?: boolean }) {
  const t = shStrings[locale];
  const ts = tsStrings[locale];
  const o = onlineStrings[locale];
  const ja = locale === "ja";
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<Phase>("menu");
  const [menu, setMenu] = useState<"vs" | "tsume">(tsume ? "tsume" : "vs");
  const [tz, setTz] = useState<Tz | null>(null);
  const [tsets, setTsets] = useState<TsumeSets | null>(null);
  const [tlevel, setTlevel] = useState<1 | 3 | 5>(1);
  /** Solved problems per level (indexes), and whether today's daily is done. */
  const [solved, setSolved] = useState<Record<string, number[]>>({});
  const [dailyDone, setDailyDone] = useState(false);
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [g, setG] = useState<State>(() => newGame());
  const [sel, setSel] = useState<Sel>(null);
  const [promo, setPromo] = useState<{ yes: Move; no: Move } | null>(null);
  const [hint, setHint] = useState<Move | null>(null);
  const [thinking, setThinking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [now, setNow] = useState(0);
  const [sure, setSure] = useState(false);
  const [emote, setEmote] = useState<{
    text: string | null;
    mine: boolean;
    key: number;
  } | null>(null);
  const ctl = useCozy();
  const { slots, setTools, setChat } = useSlotEls();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const recorded = useRef(false);
  const taught = useRef(false);
  const startAt = useRef(0);
  /** Earlier states for Take back (offline only). */
  const past = useRef<State[]>([]);
  /** Thinking time per side, and when the current turn began. */
  const spent = useRef<[number, number]>([0, 0]);
  const turnAt = useRef(0);
  /** A stable id per piece, so a moved piece slides instead of popping. */
  const ids = useRef<number[]>([]);
  const nextId = useRef(1);
  const logList = useRef<HTMLOListElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sureTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const size = useBoxSize(body, phase === "play");
  const online = mode === "online";
  const level: Level = mode === "easy" || mode === "hard" ? mode : "medium";

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  const freshIds = (b: number[]) => {
    ids.current = b.map((v) => (v ? nextId.current++ : 0));
  };
  /** Keep ids in step with a new board: shift for its last move, else number the board afresh. */
  const follow = (prev: State, next: State) => {
    const l = next.last;
    if (!l || next.ply !== prev.ply + 1) return freshIds(next.b);
    ids.current = ids.current.slice();
    if (l.from >= 0 && ids.current[l.from]) {
      ids.current[l.to] = ids.current[l.from];
      ids.current[l.from] = 0;
    } else ids.current[l.to] = nextId.current++;
  };
  const tick = (prev: State, next: State) => {
    const at = Date.now();
    if (next.ply === prev.ply + 1) spent.current[prev.turn] += at - turnAt.current;
    turnAt.current = at;
  };

  // ---- online --------------------------------------------------------------------------------
  const table = useTable({
    game: "shogi",
    locale,
    onNoOpponent: () => {
      setPhase("play");
      begin("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "shogi",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as { g: State; sente: number } | undefined) : undefined;
  /** The side this device plays (2 players: the side to move). */
  const mySide: Side = online ? (tv && view && view.you === tv.sente ? SENTE : GOTE) : mode === "2p" ? g.turn : SENTE;
  const nameOf = (side: Side) => {
    if (online) return side === mySide ? t.you : round.nameOf(side === SENTE ? (tv?.sente ?? 0) : 1 - (tv?.sente ?? 0)) || t.side[side];
    if (mode === "2p") return t.side[side];
    if (mode === "tsume") return side === SENTE ? t.you : ts.defender;
    return side === SENTE ? t.you : t.hops;
  };
  const isHops = (side: Side) => !online && mode !== "2p" && mode !== "tsume" && side === GOTE;

  useEffect(() => {
    if (!online || !tv) return;
    setG((prev) => {
      if (prev === tv.g) return prev;
      if (tv.g.ply === 0) {
        spent.current = [0, 0];
        turnAt.current = Date.now();
        freshIds(tv.g.b);
      } else {
        follow(prev, tv.g);
        tick(prev, tv.g);
      }
      const l = tv.g.last;
      if (l && tv.g.ply === prev.ply + 1) {
        if (l.from >= 0 && prev.b[l.to]) sfx.pop(5);
        else sfx.tap();
        if (!tv.g.over && inCheck(tv.g.b, tv.g.turn)) sfx.flag();
      }
      return tv.g;
    });
    setSel(null);
    setPromo(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv?.g, view?.round]);

  useEffect(() => {
    setProfile(loadProfile());
    const prog = store<Record<string, number[]>>(TSUME_KEY);
    if (prog) setSolved(prog);
    setDailyDone(!!store(`gl-shogi-daily-${todayKey()}`));
    if (tsume) void loadTsume().then(setTsets);
    // the 詰将棋 page's #daily link opens today's problem
    if (tsume && takeDailyLink()) setTimeout(() => void startTsume(3, true), 0);
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "2p"].includes(saved)) setPick(saved);
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    }
    return () => worker.current?.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) start("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  const ask = (st: State, lv: Level): Promise<Move | null> => {
    const id = ++reqId.current;
    const w = worker.current;
    if (!w) return new Promise((res) => setTimeout(() => res(id === reqId.current ? bestMove(st, lv) : null), 30));
    return new Promise((res) => {
      const onMsg = (e: MessageEvent<{ id: number; move: Move | null }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        res(e.data.move);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, s: st, level: lv });
    });
  };

  // ---- the end -------------------------------------------------------------------------------
  const finish = useCallback(
    (st: State) => {
      if (recorded.current || online || !st.over) return;
      if (mode === "tsume") return;
      recorded.current = true;
      const w = st.over.winner;
      const draw = w === "draw";
      const youWon = !draw && (mode === "2p" || w === SENTE);
      const r = finishVs("shogi", mode === "2p" ? "2p" : level, draw ? "draw" : youWon ? "won" : "lost", profile, taught.current);
      setProfile(r.profile);
      if (youWon) {
        particles.current?.fireworks();
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      } else if (!draw) sfx.boom();
      const title = draw ? t.draw : mode === "2p" ? t.winner(t.side[w]) : w === SENTE ? t.won : t.lost;
      const why = st.over.why;
      const bodyText =
        why === "mate"
          ? t.mate
          : why === "resign"
            ? t.resigned(draw ? "" : nameOf((1 - w) as Side))
            : why === "repetition"
              ? t.repetition
              : why === "perpetual"
                ? t.perpetual
                : t.onPoints(String(points(st, SENTE)), String(points(st, GOTE)));
      say(youWon ? "win" : draw ? "idle" : "lost", title);
      const sec = Math.round((Date.now() - startAt.current) / 1000);
      const who: Side = mode === "2p" && !draw ? w : SENTE;
      const caught = st.hist.filter((h, k) => k % 2 === who && h % 1000000 >= 100000).length;
      setTimeout(
        () =>
          setEnd({
            result: youWon ? "won" : draw ? "draw" : "lost",
            title,
            body: bodyText,
            cells: [
              { label: t.moves, value: String(st.ply) },
              { label: t.captured, value: String(caught) },
              {
                label: t.time,
                value: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`,
              },
            ],
            xp: r.xp,
            hats: r.hats,
            leveled: r.leveled,
            primary: { label: t.next, onClick: () => begin(mode) },
          }),
        900,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [online, mode, level, profile, t, say],
  );

  const commit = useCallback(
    (prev: State, m: Move) => {
      const next = apply(prev, m);
      past.current.push(prev);
      follow(prev, next);
      tick(prev, next);
      setG(next);
      setSel(null);
      setPromo(null);
      setHint(null);
      setLesson(null);
      if (m.from >= 0 && prev.b[m.to]) {
        sfx.pop(5);
        haptic(12);
        if (isHops(sideOf(prev.b[m.to]))) say("lost", t.hop.ouch);
      } else sfx.tap();
      if (next.over) finish(next);
      else if (inCheck(next.b, next.turn)) {
        say(isHops(next.turn) ? "nervous" : "think", t.check);
        sfx.flag();
      } else if (mode === "2p") say("idle", t.turnOf(t.side[next.turn]));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [finish, t, say, mode],
  );

  // Hops moves
  useEffect(() => {
    if (online || phase !== "play" || end || g.over || !isHops(g.turn)) return;
    let live = true;
    setThinking(true);
    say("think", t.hop.thinking);
    const t0 = Date.now();
    void ask(g, level).then((m) => {
      if (!live) return;
      setTimeout(
        () => {
          if (!live) return;
          setThinking(false);
          const ok = m ? legalMoves(g).find((x) => x.from === m.from && x.to === m.to && !!x.promo === !!m.promo && (x.drop ?? 0) === (m.drop ?? 0)) : null;
          if (!ok) {
            // no legal move means Hops is mated already; resigning keeps the game from hanging if the worker failed
            const n = resign(g, GOTE);
            setG(n);
            finish(n);
            return;
          }
          commit(g, ok);
          if (!(ok.from >= 0 && g.b[ok.to])) say("idle", t.hop.nice[g.ply % t.hop.nice.length]);
        },
        Math.max(0, 550 - (Date.now() - t0)),
      );
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, end, g, level]);

  // the clocks
  useEffect(() => {
    if (phase !== "play" || end || g.over) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase, end, g.over]);

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setSel(null);
      setPromo(null);
      setHint(null);
      setLesson(null);
      setThinking(false);
      setSure(false);
      reqId.current++;
      recorded.current = false;
      taught.current = false;
      past.current = [];
      spent.current = [0, 0];
      startAt.current = Date.now();
      turnAt.current = Date.now();
      setNow(Date.now());
      if (m === "online") return;
      const st = newGame();
      freshIds(st.b);
      setG(st);
      say("idle", m === "2p" ? t.turnOf(t.side[SENTE]) : t.hop.start);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, say],
  );
  const start = (m: Mode) => {
    unlock();
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    setPhase("play");
    begin(m);
  };
  const choose = (m: Mode) => {
    setPick(m);
    store(PICK, m);
    sfx.tap();
  };
  // ---- tsume shogi ---------------------------------------------------------------------------
  const startTsume = async (n: 1 | 3 | 5, daily = false, after?: number) => {
    unlock();
    const sets2 = tsets ?? (await loadTsume());
    if (!tsets) setTsets(sets2);
    const list = sets2[String(n) as "1" | "3" | "5"];
    const done = new Set(solved[String(n)] ?? []);
    let idx = daily ? dailyTsume(todayKey(), list.length) : list.findIndex((_, i) => !done.has(i) && (after === undefined || i > after));
    if (idx < 0) idx = after !== undefined ? (after + 1) % list.length : 0;
    const p = list[idx];
    setMode("tsume");
    setPhase("play");
    setEnd(null);
    setSel(null);
    setPromo(null);
    setHint(null);
    setLesson(null);
    setThinking(false);
    recorded.current = false;
    taught.current = false;
    past.current = [];
    startAt.current = Date.now();
    const st = tsumeState(p);
    freshIds(st.b);
    setG(st);
    setTz({ n, idx, daily, p, step: 0, miss: 0 });
    say("idle", `${ts.n[[1, 3, 5].indexOf(n)]} · No. ${idx + 1}`);
  };
  const resetTsume = () => {
    if (!tz) return;
    const st = tsumeState(tz.p);
    freshIds(st.b);
    setG(st);
    setTz({ ...tz, step: 0 });
    setSel(null);
    setHint(null);
    setLesson(null);
    sfx.tap();
  };
  // the defender answers along the main line; a mate ends the problem
  useEffect(() => {
    if (mode !== "tsume" || !tz || phase !== "play" || end) return;
    if (g.over) {
      if (recorded.current) return;
      recorded.current = true;
      const key = String(tz.n);
      const next = { ...solved, [key]: Array.from(new Set([...(solved[key] ?? []), tz.idx])) };
      if (!tz.daily) {
        setSolved(next);
        store(TSUME_KEY, next);
      } else {
        store(`gl-shogi-daily-${todayKey()}`, 1);
        setDailyDone(true);
      }
      const p = profile ?? loadProfile();
      const r = recordGame(p, { won: true, score: 0, difficulty: "shogi-tsume", practice: true });
      setProfile({ ...p });
      particles.current?.fireworks();
      sfx.win();
      haptic([20, 40, 20, 40, 60]);
      say("win", ts.solved);
      const sec = Math.round((Date.now() - startAt.current) / 1000);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: ts.solved,
            body: ts.body(tz.n),
            cells: [
              { label: t.moves, value: String(tz.n) },
              { label: ts.misses, value: String(tz.miss) },
              { label: t.time, value: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            primary: { label: ts.next, onClick: () => void startTsume(tz.daily ? 3 : tz.n, false, tz.daily ? undefined : tz.idx) },
          }),
        900,
      );
      return;
    }
    if (tz.step % 2 === 1 && tz.step < tz.p.line.length) {
      const id = setTimeout(() => {
        const d = decodeMove(tz.p.line[tz.step]);
        setTz({ ...tz, step: tz.step + 1 });
        commit(g, d);
      }, 520);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, tz, g, phase, end]);

  const toMenu = () => {
    if (online) table.leave();
    reqId.current++;
    if (mode === "tsume") setMenu("tsume");
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- playing -------------------------------------------------------------------------------
  const live = phase === "play" && !end && !g.over && (!online || (view?.status === "playing" && table.phase === "live"));
  const canAct =
    live && !thinking && !isHops(g.turn) && (!online || g.turn === mySide) && (mode !== "tsume" || (g.turn === SENTE && !!tz && tz.step % 2 === 0));
  // in tsume shogi only checks may be played, so only checks are shown
  const legal = useMemo(() => (canAct ? (mode === "tsume" ? legalMoves(g).filter((m) => inCheck(apply(g, m).b, GOTE)) : legalMoves(g)) : []), [g, canAct, mode]);
  const mine = (m: Move) => (sel && "from" in sel ? m.from === sel.from : sel ? m.from < 0 && m.drop === sel.drop : false);
  const targets = sel ? legal.filter(mine) : [];
  const play = (m: Move) => {
    if (!canAct) return;
    unlock();
    setPromo(null);
    if (mode === "tsume" && tz) {
      const after = apply(g, m);
      if (!inCheck(after.b, GOTE)) {
        say("think", ts.mustCheck);
        setSel(null);
        sfx.flag();
        return;
      }
      if (encodeMove(m) !== tz.p.line[tz.step]) {
        // a check that isn't the answer: a soft "no", never the loud boom; after three tries Hops shows the move
        setTz({ ...tz, miss: tz.miss + 1 });
        setSel(null);
        haptic(15);
        sfx.unflag();
        if (tz.miss + 1 >= 3) teach();
        else say("think", ts.wrong);
        return;
      }
      setTz({ ...tz, step: tz.step + 1 });
      commit(g, m);
      return;
    }
    if (online) {
      table.send({
        t: "move",
        m: { from: m.from, to: m.to, promo: !!m.promo, drop: m.drop ?? 0 },
      });
      setSel(null);
    } else commit(g, m);
  };
  const tapSquare = (i: number) => {
    if (!canAct) return;
    setPromo(null);
    const here = targets.filter((m) => m.to === i);
    if (here.length === 2) {
      setPromo({
        yes: here.find((m) => m.promo) as Move,
        no: here.find((m) => !m.promo) as Move,
      });
      sfx.tap();
      return;
    }
    if (here.length === 1) return play(here[0]);
    if (g.b[i] && sideOf(g.b[i]) === g.turn && legal.some((m) => m.from === i)) {
      setSel(sel && "from" in sel && sel.from === i ? null : { from: i });
      sfx.tap();
    } else {
      if (mode === "tsume" && g.b[i] && sideOf(g.b[i]) === SENTE) say("think", ts.mustCheck);
      setSel(null);
    }
  };
  const tapHand = (side: Side, tp: number) => {
    if (!canAct || side !== g.turn || !legal.some((m) => m.drop === tp)) return;
    setPromo(null);
    setSel(sel && "drop" in sel && sel.drop === tp ? null : { drop: tp });
    sfx.tap();
  };
  const teach = () => {
    if (!canAct || online) return;
    unlock();
    if (mode === "tsume" && tz) {
      const h = decodeMove(tz.p.line[tz.step]);
      taught.current = true;
      setHint(h);
      setSel(h.from >= 0 ? { from: h.from } : { drop: h.drop as number });
      const w = why(g, h);
      const line = t.why[w.k](t.pieces[w.t]);
      setLesson(line);
      say("think", line);
      sfx.flag();
      return;
    }
    const m = bestMove(g, "medium");
    if (!m) return;
    taught.current = true;
    const w = why(g, m);
    const line = t.why[w.k](t.pieces[w.t]);
    setHint(m);
    setSel(m.from >= 0 ? { from: m.from } : { drop: m.drop as number });
    setLesson(line);
    say("think", line);
    sfx.flag();
  };
  const canUndo = !online && phase === "play" && !end && !g.over && past.current.length > 0 && !(mode !== "2p" && past.current.length < 2 && g.turn === GOTE);
  const undo = () => {
    if (!canUndo) return;
    reqId.current++;
    setThinking(false);
    // against Hops take back his reply and your move; two players take back one move
    let back = past.current.pop() as State;
    while (mode !== "2p" && back.turn !== SENTE && past.current.length) back = past.current.pop() as State;
    taught.current = true;
    freshIds(back.b);
    turnAt.current = Date.now();
    setG(back);
    setSel(null);
    setPromo(null);
    setHint(null);
    setLesson(null);
    say("idle", t.yourTurn);
    sfx.tap();
  };
  const doResign = () => {
    if (!live) return;
    if (!sure) {
      setSure(true);
      if (sureTimer.current) clearTimeout(sureTimer.current);
      sureTimer.current = setTimeout(() => setSure(false), 3000);
      return;
    }
    setSure(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    const n = resign(g, mode === "2p" ? g.turn : SENTE);
    reqId.current++;
    setThinking(false);
    setG(n);
    finish(n);
  };
  // keys: Escape lets go of the chosen piece
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSel(null);
      setPromo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  // ---- drawing -------------------------------------------------------------------------------
  const flip = mySide === GOTE;
  const cx = (i: number) => F + (flip ? 8 - colOf(i) : colOf(i)) * U;
  const cy = (i: number) => F + (flip ? 8 - rowOf(i) : rowOf(i)) * U;
  const top: Side = flip ? SENTE : GOTE;
  const bottom: Side = flip ? GOTE : SENTE;
  // wide frames: hands on the left, the kifu on the right, as in the mockup; narrow ones stack a strip, the board, a strip
  const wideBoard = Math.min(size.h - 12, size.w - 2 * 170 - 2 * 18, 680);
  const wide = !online && size.w >= 700 && wideBoard >= 300;
  const sideW = Math.max(170, Math.min(250, (size.w - wideBoard) / 2 - 18));
  const stripH = 54;
  // online on a narrow screen the seats sit under the board, so Resign moves into your strip and the kifu line goes
  const narrowBoard = Math.max(220, Math.min(size.w - 4, online ? size.h - 2 * 52 - 8 : size.h - stripH * 2 - 24 - 56 - 30));
  const boardW = wide ? wideBoard : narrowBoard;
  const hist = g.hist;
  const histLen = hist.length;
  useEffect(() => {
    const el = logList.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [histLen, wide]);
  const plyText = (k: number) => {
    const h = hist[k];
    const tp = Math.floor(h / 1000000);
    const m = decodeMove(h);
    const took = h % 1000000 >= 100000;
    const mark = k % 2 === 0 ? "▲" : "△";
    if (ja) {
      const prev = k > 0 ? decodeMove(hist[k - 1]).to : -1;
      const where = prev === m.to ? "同" : `${9 - colOf(m.to)}${KAN[rowOf(m.to)]}`;
      return `${mark}${where}${KIFU_JA[tp]}${m.from < 0 ? "打" : m.promo ? "成" : ""}`;
    }
    const to = `${9 - colOf(m.to)}${"abcdefghi"[rowOf(m.to)]}`;
    return `${mark}${LETTER[tp]}${m.from < 0 ? "*" : took ? "x" : "-"}${to}${m.promo ? "+" : ""}`;
  };
  const checked = !g.over && inCheck(g.b, g.turn) ? kingOf(g.b, g.turn) : -1;
  const last = g.last;
  const clock = (side: Side) => spent.current[side] + (live && g.turn === side ? Math.max(0, now - turnAt.current) : 0);

  const handRow = (side: Side, small: boolean) => {
    if (mode === "tsume" && side === GOTE)
      return (
        <div className={s.hand} data-small={small || undefined}>
          <span className={s.rest}>{ts.restHand}</span>
        </div>
      );
    const pcs = HAND_ORDER.filter((tp) => g.hand[side][tp] > 0);
    const up = side === bottom;
    return (
      <div className={s.hand} data-small={small || undefined} aria-label={`${nameOf(side)} · ${t.hand}`}>
        {pcs.map((tp) => {
          const on = sel && "drop" in sel && sel.drop === tp && side === g.turn;
          const usable = canAct && side === g.turn;
          return (
            <button
              key={tp}
              type="button"
              className={s.handPiece}
              data-on={on || undefined}
              data-hint={(hint && hint.drop === tp && side === g.turn) || undefined}
              disabled={!usable}
              onClick={() => tapHand(side, tp)}
              aria-label={`${t.pieces[tp]} × ${g.hand[side][tp]}`}
            >
              <PieceArt t={tp} up={up} size={small ? 30 : 40} />
              {g.hand[side][tp] > 1 && <b>{g.hand[side][tp]}</b>}
            </button>
          );
        })}
      </div>
    );
  };
  const card = (side: Side, strip: boolean) => (
    <div className={strip ? s.strip : s.card} data-turn={(g.turn === side && !g.over) || undefined}>
      <div className={s.who}>
        <b>
          {nameOf(side)} {strip ? (side === SENTE ? "▲" : "△") : ""}
        </b>
        {!strip && (
          <small>
            {t.side[side]} {side === SENTE ? "▲" : "△"}
            {g.turn === side && !g.over ? ` · ${side === mySide || mode === "2p" ? t.yourTurn : t.turnOf(nameOf(side))}` : ""}
          </small>
        )}
      </div>
      {strip && handRow(side, true)}
      {mode === "tsume" ? (
        side === SENTE && tz && <span className={s.tsTag}>{ts.n[[1, 3, 5].indexOf(tz.n)]}</span>
      ) : (
        <span className={s.clock}>{mmss(clock(side))}</span>
      )}
      {strip && online && side === mySide && (
        <button type="button" className={`${s.resign} ${s.mini}`} onClick={doResign} disabled={!live}>
          {sure ? `${t.resign}?` : t.resign}
        </button>
      )}
    </div>
  );
  const kifuTail = hist.length
    ? hist
        .slice(-3)
        .map((_, n) => plyText(hist.length - Math.min(3, hist.length) + n))
        .join(" ")
    : "";
  const resignBtn = (
    <button type="button" className={s.resign} onClick={doResign} disabled={!live}>
      {sure ? `${t.resign}?` : t.resign}
    </button>
  );
  const undoBtn =
    mode === "tsume" ? (
      <button type="button" className={s.soft} onClick={resetTsume} disabled={!tz || tz.step === 0 || !!g.over}>
        {ts.reset}
      </button>
    ) : (
      !online && (
        <button type="button" className={s.soft} onClick={undo} disabled={!canUndo}>
          {t.undo}
        </button>
      )
    );

  const boardSvg = (
    <div className={s.frame} style={{ width: boardW }}>
      <svg className={s.board} viewBox={`0 0 ${BW} ${BW}`} style={{ width: boardW, height: boardW }} role="grid" aria-label={t.title}>
        <defs>
          <linearGradient id="sg-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e7b86c" />
            <stop offset="1" stopColor="#d29a4a" />
          </linearGradient>
          <linearGradient id="sg-kaya" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#efc67e" />
            <stop offset=".55" stopColor="#e9bd73" />
            <stop offset="1" stopColor="#e2b166" />
          </linearGradient>
        </defs>
        <rect width={BW} height={BW} rx="1.4" fill="url(#sg-frame)" />
        <rect x={F} y={F} width={9 * U} height={9 * U} fill="url(#sg-kaya)" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={`w${i}`}
            d={`M${F} ${F + 3 + i * 7} Q ${BW / 2} ${F + 1 + i * 7 + (i % 3)} ${BW - F} ${F + 4 + i * 7}`}
            fill="none"
            stroke="#c99550"
            strokeWidth=".22"
            opacity=".45"
          />
        ))}
        {/* coordinates: files 9 → 1 along the top, rows down the right (kanji in Japanese, a–i elsewhere) */}
        {Array.from({ length: 9 }, (_, c) => (
          <text key={`f${c}`} x={F + c * U + U / 2} y={F - 1.4} textAnchor="middle" fontSize="2.8" className={s.coord}>
            {flip ? c + 1 : 9 - c}
          </text>
        ))}
        {Array.from({ length: 9 }, (_, r) => (
          <text key={`r${r}`} x={BW - F / 2} y={F + r * U + U / 2 + 1} textAnchor="middle" fontSize="2.8" className={s.coord}>
            {ja ? KAN[flip ? 8 - r : r] : "abcdefghi"[flip ? 8 - r : r]}
          </text>
        ))}
        {last &&
          [last.from, last.to].filter((i) => i >= 0).map((i) => <rect key={`l${i}`} x={cx(i)} y={cy(i)} width={U} height={U} fill="rgba(240,170,60,.35)" />)}
        {sel && "from" in sel && <rect x={cx(sel.from)} y={cy(sel.from)} width={U} height={U} fill="rgba(107,68,22,.22)" />}
        {targets.map((m) => (
          <rect key={`t${m.to}${m.promo ? "p" : ""}`} x={cx(m.to)} y={cy(m.to)} width={U} height={U} fill="rgba(80,180,120,.30)" />
        ))}
        {hint && (
          <rect
            x={cx(hint.to) + 0.5}
            y={cy(hint.to) + 0.5}
            width={U - 1}
            height={U - 1}
            fill="none"
            stroke="#e0a93d"
            strokeWidth=".7"
            strokeDasharray="1.4 .9"
          />
        )}
        {checked >= 0 && <rect x={cx(checked)} y={cy(checked)} width={U} height={U} fill="rgba(184,48,46,.25)" className={s.pulse} />}
        <g stroke="#6b4416" strokeWidth=".3">
          <rect x={F} y={F} width={9 * U} height={9 * U} fill="none" strokeWidth=".6" />
          {Array.from({ length: 8 }, (_, k) => (
            <g key={k}>
              <line x1={F + (k + 1) * U} y1={F} x2={F + (k + 1) * U} y2={F + 9 * U} />
              <line x1={F} y1={F + (k + 1) * U} x2={F + 9 * U} y2={F + (k + 1) * U} />
            </g>
          ))}
        </g>
        {[3, 6].flatMap((a) => [3, 6].map((b2) => <circle key={`${a}${b2}`} cx={F + a * U} cy={F + b2 * U} r=".55" fill="#6b4416" />))}
        {g.b.map((v, i) => {
          if (!v) return null;
          const tp = typeOf(v);
          const side = sideOf(v);
          const up = side === bottom;
          const glyph = tp === K && side === GOTE ? "王" : GLYPH[tp];
          return (
            <g key={ids.current[i] || `p${i}`} className={s.piece} style={{ transform: `translate(${cx(i)}px, ${cy(i)}px)` }}>
              <g transform={up ? undefined : "rotate(180 5 5)"}>
                <path d={PIECE} fill="#7a4d1e" opacity=".35" transform="translate(0 .45)" />
                <path d={PIECE} fill="#f0cf8e" stroke="#8a5a28" strokeWidth=".26" />
                <text x="5" y="7.05" textAnchor="middle" fontSize="4.4" className={s.kanji} fill={tp > 8 ? RED : INK}>
                  {glyph}
                </text>
              </g>
            </g>
          );
        })}
        {/* tap areas over every square (pieces and highlights under them stay purely visual) */}
        {g.b.map((v, i) => (
          <rect
            key={`a${i}`}
            x={cx(i)}
            y={cy(i)}
            width={U}
            height={U}
            fill="transparent"
            onClick={() => tapSquare(i)}
            className={canAct ? s.hit : undefined}
            role="gridcell"
            aria-label={`${9 - colOf(i)}${ja ? KAN[rowOf(i)] : "abcdefghi"[rowOf(i)]}${v ? ` ${t.pieces[typeOf(v)]}` : ""}`}
          />
        ))}
      </svg>
      {promo && (
        <div className={s.promo} role="dialog" aria-label={t.promoteQ}>
          <span>{t.promoteQ}</span>
          <div>
            <button type="button" onClick={() => play(promo.yes)}>
              <PieceArt t={typeOf(g.b[promo.yes.from]) + 8} up size={44} />
              {t.promote}
            </button>
            <button type="button" onClick={() => play(promo.no)}>
              <PieceArt t={typeOf(g.b[promo.no.from])} up size={44} />
              {t.keep}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const modeLabel = online
    ? o.online
    : mode === "2p"
      ? t.two
      : mode === "tsume"
        ? `${ts.tsume} · ${tz?.daily ? ts.daily : ts.n[[1, 3, 5].indexOf(tz?.n ?? 1)]}`
        : `vs Hops · ${t[mode]}`;
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        stamp: (
          <span className={s.stamp}>
            <PieceArt t={K} up size={64} />
          </span>
        ),
      }),
    [modeLabel],
  );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const tsumeCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={ts.n[[1, 3, 5].indexOf(tlevel)]}
      title={ts.tsume}
      blurb={ts.tsumeHelp}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[K, G, S, NN].map((tp, i) => (
            <PieceArt key={i} t={tp} up gote={i === 0} size={i === 0 ? 62 : 48} />
          ))}
        </div>
      }
      diffs={([1, 3, 5] as const).map((n, i) => ({
        id: String(n),
        label: ts.n[i],
        sub: tsets ? ts.solvedOf((solved[String(n)] ?? []).length, tsets[String(n) as "1" | "3" | "5"].length) : "",
      }))}
      diff={String(tlevel)}
      onDiff={(id) => {
        setTlevel(Number(id) as 1 | 3 | 5);
        sfx.tap();
      }}
      cards={[
        {
          id: "daily",
          icon: <Icon d={ICONS.cal} />,
          title: ts.daily,
          sub: dailyDone ? ts.dailyDone : ts.dailySub,
          onClick: () => void startTsume(3, true),
        },
        {
          id: "vs",
          icon: <Icon d={ICONS.users} />,
          title: ts.vsHops,
          sub: ts.vsHopsSub,
          stay: true,
          onClick: () => {
            setMenu("vs");
            sfx.tap();
          },
        },
      ]}
      onPlay={() => void startTsume(tlevel)}
    />
  );

  const vsCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={pick === "2p" ? t.two : t[pick === "easy" || pick === "hard" ? pick : "medium"]}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[R, B, K, G, P].map((tp, i) => (
            <PieceArt key={i} t={i === 4 ? 9 : tp} up size={tp === K ? 62 : 48} />
          ))}
        </div>
      }
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={pick === "2p" ? undefined : pick}
      onDiff={(id) => choose(id as Mode)}
      cards={[
        {
          id: "tsume",
          icon: <Icon d={ICONS.play} />,
          title: ts.tsume,
          sub: ts.tsumeSub,
          stay: true,
          onClick: () => {
            setMenu("tsume");
            if (!tsets) void loadTsume().then(setTsets);
            sfx.tap();
          },
        },
        {
          id: "2p",
          icon: <Icon d={ICONS.users} />,
          title: t.two,
          sub: t.twoSub,
          onClick: () => (choose("2p"), start("2p")),
        },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [
              {
                id: "online",
                icon: <Icon d={ICONS.play} />,
                title: o.online,
                sub: t.onlineSub,
                badge: "1:1",
                onClick: () => start("online"),
              },
            ]
          : []),
      ]}
      onPlay={() => start(pick === "2p" ? "medium" : pick)}
    />
  );

  // online: each seat's mark (▲ sente, △ gote) and pieces in hand on its plate (yours can be tapped to drop)
  const sideOfSeat = (seat: number): Side => (tv && seat === tv.sente ? SENTE : GOTE);
  const plateMark = (seat: number) => <span className={s.plateMark}>{sideOfSeat(seat) === SENTE ? "▲" : "△"}</span>;
  const plateHand = (seat: number) => handRow(sideOfSeat(seat), true);

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="shogi"
      modes={[{ id: mode, label: modeLabel }]}
      mode={mode}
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
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={t.help}
      lesson={lesson}
      teach={phase === "play" && !online && mode !== "2p" ? { onClick: () => void teach(), disabled: !canAct } : null}
      overlay={
        online && phase === "play" && !end && view?.status !== "playing" ? (
          <OnlineOverlay table={table} locale={locale} game="shogi" look={cz.online} />
        ) : undefined
      }
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={(phase === "menu" ? menu === "tsume" : mode === "tsume") ? ts.tsume : t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          slot={online && phase === "play" ? setTools : undefined}
          stats={phase === "play" && wide ? <CozyStat label={t.moves} value={g.ply} /> : undefined}
        />
        {peek.on && <CozyPeek>{menu === "tsume" ? tsumeCard(peek.props) : vsCard(peek.props)}</CozyPeek>}
        {phase === "menu" && menu === "tsume" ? (
          <div className={cz.body}>
            {tsumeCard()}
          </div>
        ) : phase === "menu" ? (
          <div className={cz.body}>
            {vsCard()}
          </div>
        ) : (
          <>
            <div className={cz.body}>
              <div className={cz.olRow}>
              <div ref={body} className={s.field}>
              {size.w > 0 &&
                (wide ? (
                  <div className={s.wide}>
                    <div className={s.side} style={{ height: boardW, width: sideW }}>
                      <div className={s.sideTop}>
                        {card(top, false)}
                        <div className={s.stand}>{handRow(top, false)}</div>
                      </div>
                      <div className={s.sideBottom}>
                        <div className={s.stand}>{handRow(bottom, false)}</div>
                        {card(bottom, false)}
                      </div>
                    </div>
                    {boardSvg}
                    <aside className={s.kifu} style={{ height: boardW, width: sideW }} aria-label={t.log}>
                      <b>{t.log}</b>
                      <ol ref={logList}>
                        {Array.from({ length: Math.ceil(hist.length / 2) }, (_, n) => (
                          <li key={n}>
                            <span>{plyText(n * 2)}</span>
                            <span>{n * 2 + 1 < hist.length ? plyText(n * 2 + 1) : ""}</span>
                          </li>
                        ))}
                      </ol>
                      <div className={s.ink}>{lesson ?? (thinking ? `${t.hops}: ${t.hop.thinking}` : `${t.hops}: ${quip}`)}</div>
                      <div className={s.btns}>
                        {undoBtn}
                        {mode === "tsume" ? (
                          <button type="button" className={s.dark} onClick={teach} disabled={!canAct}>
                            {t.hint}
                          </button>
                        ) : (
                          resignBtn
                        )}
                      </div>
                    </aside>
                  </div>
                ) : (
                  online ? (
                    <PlateStack
                      top={<SeatPlates className={`${cz.plates} ${s.plates}`} table={table} locale={locale} colors={["#f0cf8e", "#8a5a28"]} who="them" piece={plateMark} stat={plateHand} />}
                      bottom={
                        <SeatPlates className={`${cz.plates} ${s.plates}`} table={table} locale={locale} colors={["#f0cf8e", "#8a5a28"]} who="me" piece={plateMark} stat={plateHand}>
                          <button type="button" className={`${s.resign} ${s.mini}`} onClick={doResign} disabled={!live}>
                            {sure ? `${t.resign}?` : t.resign}
                          </button>
                        </SeatPlates>
                      }
                    >
                      {boardSvg}
                    </PlateStack>
                  ) : (
                  <div className={s.narrow} style={{ width: boardW }}>
                    {card(top, true)}
                    {boardSvg}
                    {card(bottom, true)}
                    {!online && <div className={s.tail}>{kifuTail}</div>}
                    {!online && (
                      <div className={s.btns}>
                        {undoBtn}
                        {!online && mode !== "2p" && (
                          <button type="button" className={s.dark} onClick={teach} disabled={!canAct}>
                            {t.hint}
                          </button>
                        )}
                        {mode !== "tsume" && resignBtn}
                      </div>
                    )}
                  </div>
                  )
                ))}
              </div>
              {online && <aside ref={setChat} className={cz.olChat} />}
              </div>
            </div>
            {online && (
              <div className={cz.dock}>
                <OnlineBar table={table} locale={locale} colors={["#f0cf8e", "#8a5a28"]} plates />
              </div>
            )}
          </>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}
