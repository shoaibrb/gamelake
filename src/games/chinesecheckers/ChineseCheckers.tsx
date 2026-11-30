"use client";

/**
 * Chinese Checkers "Seats at the points" (Shoaib approved the canvas "Chinese Checkers: start, game, online and chat", 30 Nov
 * 2026). The star is the screen: every player's glass seat card is parked at their own point of the star (avatar, name, flag,
 * level, ten little dots for marbles home), so you see who is racing where at a glance with 2, 3, 4 or 6 players. The middle
 * of the star holds Play on the start screen and the hop count while you plan a move (each hop of the chain numbered on the
 * board). Buttons are frosted glass marbles in the corners (the room's `floatBar`); the line and Resign sit bottom left (under
 * the star on phones). The end shows on the board: places stamped on the seat cards, the result in the star (no card).
 *
 * Play finds opponents (a quick table of the chosen size; fillers take the seats nobody takes; without a table server the
 * opponents play on this device). A friend code is ready on the start screen. Same device = everyone on one device, with
 * Hops' hint and Undo. No difficulty picker and no Hops in a match (the hard rule of 29 Nov 2026).
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { COZY } from "../shared/cozy/Cozy";
import { chatOpen } from "../shared/roomSlots";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { addFontCss } from "../shared/fontLink";
import { byBand } from "../shared/rivalSkill";
import { newRival, findMs, type Rival } from "../streetfootball/rivals";
import {
  applyMove,
  advance,
  botMove,
  CAMP_HOLES,
  HOLES,
  MARBLES,
  ROWS,
  legalMoves,
  neighbours,
  newGame,
  outcome,
  playersFor,
  remaining,
  target,
  teach,
  type Level,
  type Move,
  type Player,
  type Scored,
  type State,
} from "./engine";
import { BH, BW, BoardArt, COLORS, MarbleArt, holeNear, pctOf, xyOf } from "./Board";
import { ccStrings } from "./strings";
import { ccUi } from "./ui";
import { ccSfx } from "./sounds";
import { CCStart, readCount, saveCount } from "./CCStart";
import s from "./chinesecheckers.module.css";

const ID = "chinesecheckers";
type Mode = "local" | "2p" | "online";
type Shown = { board: number[]; ids: number[] };
type Anim = { id: number; pos: number; k: number; jump: boolean };
type Over = { winner: number; places: number[]; reason: "fill" | "limit" | "resign"; moves: number; resigned?: string };
/** What the table server sends (tables/src/plugins/chinesecheckers.ts). Seat i is engine player i. */
type OnlineG = {
  camps: number[];
  board: number[];
  cur: number;
  n: number;
  last: { seat: number; from: number; to: number; path: number[]; n: number } | null;
  end: "fill" | "limit" | "resign" | null;
  out?: number[];
  resigned?: number | null;
  moves?: number[];
};
type BotReply = { id: number; move?: Move | null; hint?: Scored | null };
type Snap = { game: State; shown: Shown; moves: number[] };

const EMPTY: number[] = new Array(HOLES).fill(-1);
const freshIds = (b: number[]) => b.map((p, h) => (p >= 0 ? h : -1));
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
/** A move as the table reports it: a single landing next to the start is a step, anything else jumps. */
const asMove = (from: number, to: number, path: number[]): Move => ({
  from,
  to,
  path,
  jumps: path.length === 1 && neighbours(from).includes(path[0]) ? 0 : path.length,
});
const homeOf = (board: number[], pi: number, camp: number) => CAMP_HOLES[target(camp)].reduce((a, h) => a + (board[h] === pi ? 1 : 0), 0);
const closer = (camp: number, m: Move) => ROWS[target(camp) * HOLES + m.from] - ROWS[target(camp) * HOLES + m.to];

/** Places at the end: the winner first, then by marbles home and how far the rest still have to go; anyone who resigned last. */
function placesOf(g: State, winner: number, out: number[] = []): number[] {
  const n = g.players.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => {
    if (a === winner) return -1;
    if (b === winner) return 1;
    const oa = out.includes(a) ? 1 : 0;
    const ob = out.includes(b) ? 1 : 0;
    if (oa !== ob) return oa - ob;
    const ha = homeOf(g.board, a, g.players[a].camp);
    const hb = homeOf(g.board, b, g.players[b].camp);
    if (ha !== hb) return hb - ha;
    return remaining(g, a) - remaining(g, b);
  });
  const places = new Array(n).fill(0);
  order.forEach((pi, k) => (places[pi] = k + 1));
  return places;
}

function Letter({ ch, tone }: { ch: string; tone: "me" | "them" | "wait" }) {
  return (
    <span className={s.letter} data-tone={tone} aria-hidden="true">
      {ch.slice(0, 1).toUpperCase()}
    </span>
  );
}

/** A glass seat card at a player's point: who they are, their marble, and ten dots for marbles home. */
function Seat({
  slot,
  pct,
  name,
  sub,
  face,
  flag,
  char,
  home,
  active,
  place,
  wait,
  you,
  timer,
  homeText,
}: {
  homeText: string;
  slot: number;
  pct: [number, number];
  name: string;
  sub: string;
  face: ReactNode;
  flag?: string;
  char: number;
  home: number;
  active?: boolean;
  place?: string;
  wait?: boolean;
  you?: boolean;
  timer?: string;
}) {
  const style = { left: `${(pct[0] * 100).toFixed(3)}%`, top: `${(pct[1] * 100).toFixed(3)}%`, "--pc": COLORS[char] } as CSSProperties;
  if (wait)
    return (
      <div className={`${s.seat} ${s.seatWait}`} data-slot={slot} style={style}>
        <span className={s.seatFace}>
          <Letter ch="?" tone="wait" />
        </span>
        <span className={s.seatSub}>{name}</span>
      </div>
    );
  return (
    <div className={s.seat} data-slot={slot} data-active={active || undefined} data-you={you || undefined} style={style}>
      {place && <span className={s.place}>{place}</span>}
      <div className={s.seatTop}>
        <span className={s.seatFace}>{face}</span>
        <span className={s.seatWho}>
          <span className={s.seatName}>
            <b>{name}</b>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {flag && <img className={s.flag} src={`/flags/${flag.toLowerCase()}.svg`} alt={flag} width={16} height={12} loading="lazy" />}
            <span className={s.chip} aria-hidden="true" />
          </span>
          <small className={s.seatSub}>{sub}</small>
          <small className={s.homeS}>{homeText}</small>
        </span>
      </div>
      <div className={s.homeRow}>
        <span className={s.dots} aria-hidden="true">
          {Array.from({ length: MARBLES }, (_, k) => (
            <i key={k} data-on={k < home || undefined} />
          ))}
        </span>
        <span className={s.homeN}>{home}/10</span>
        {timer && <span className={s.timer}>{timer}</span>}
      </div>
    </div>
  );
}

export function ChineseCheckers({ locale }: { locale: Locale }) {
  const t = ccStrings[locale];
  const u = ccUi[locale];
  const o = onlineStrings[locale];
  const cz = COZY[locale];
  const title = gameName(ID, locale);
  const embedded = !!useEmbed();

  const [mode, setModeState] = useState<Mode>("local");
  const modeRef = useRef<Mode>("local");
  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const [count, setCountState] = useState(2);
  const countRef = useRef(2);
  const setCount = (n: number) => {
    countRef.current = n;
    setCountState(n);
  };
  const [game, setGameState] = useState<State>(() => newGame(playersFor(2, () => "human")));
  const gameRef = useRef(game);
  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const [shown, setShownState] = useState<Shown>(() => ({ board: game.board, ids: freshIds(game.board) }));
  const shownRef = useRef(shown);
  const setShown = (x: Shown) => {
    shownRef.current = x;
    setShownState(x);
  };
  const [stack, setStack] = useState<Snap[]>([]);
  const moves = useRef<number[]>([0, 0]);
  const [sel, setSel] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number; over: number } | null>(null);
  const dragRef = useRef<{ from: number; x0: number; y0: number; moved: boolean } | null>(null);
  const [anim, setAnim] = useState<Anim | null>(null);
  const [landed, setLanded] = useState<number | null>(null);
  const [trail, setTrail] = useState<{ char: number; from: number; path: number[] } | null>(null);
  const [lesson, setLesson] = useState<(Scored & { text: string }) | null>(null);
  const [thinking, setThinking] = useState(false);
  const [teaching, setTeaching] = useState(false);
  const [pending, setPending] = useState(false);
  const [over, setOver] = useState<Over | null>(null);
  const overRef = useRef<Over | null>(null);
  overRef.current = over;
  const [rivals, setRivals] = useState<Rival[]>([]);
  const rivalsRef = useRef<Rival[]>([]);
  rivalsRef.current = rivals;
  /** Looking for players: `seated` counts who is in so far (you included). */
  const [finding, setFinding] = useState<{ local: boolean; seated: number } | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [openStart, setOpenStart] = useState(0);
  const [armed, setArmed] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (r: BotReply) => void>());
  const reqId = useRef(0);
  const timers = useRef<number[]>([]);
  const animTimers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearAll = () => {
    reqId.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    animTimers.current.forEach(clearTimeout);
    animTimers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const ask = (req: { id: number; state: State } & ({ kind: "bot"; level: Level } | { kind: "teach" }), cb: (r: BotReply) => void) => {
    const w = worker.current;
    if (!w) {
      window.setTimeout(() => cb(req.kind === "bot" ? { id: req.id, move: botMove(req.state, req.level) } : { id: req.id, hint: teach(req.state) }), 30);
      return;
    }
    waiting.current.set(req.id, cb);
    w.postMessage(req);
  };

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<{ seat: number; text: string } | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) {
        ccSfx.knock();
        setBubble({ seat, text: o.emotes[id] ?? "" });
      }
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: ID,
    active: online,
    profile,
    setProfile,
    // the end shows on the board (no separate card)
    setEnd: (e) => {
      if (e) setOnlineEnd(e.result ?? "draw");
    },
    say,
    sounds: { won: ccSfx.won, lost: ccSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const og = online && round.view?.g ? (round.view.g as OnlineG) : null;
  const me = view?.you ?? 0;
  /** Online, the board turns so your own camp is at the bottom. */
  const rot = og ? (og.camps[me] ?? 0) : 0;
  const rotRef = useRef(0);
  rotRef.current = rot;

  const lastChat = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!lastChat || lastChat.seat === table.view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble({ seat: lastChat.seat, text: lastChat.text });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 3800);
    return () => clearTimeout(id);
  }, [bubble]);

  useEffect(() => {
    addFontCss("/fonts/boardroom.css");
    setProfile(loadProfile());
    const n = readCount();
    setCount(n);
    const g = newGame(playersFor(n, () => "human"));
    setGame(g);
    setShown({ board: g.board, ids: freshIds(g.board) });
    try {
      const w = new Worker(new URL("./bot.worker.ts", import.meta.url));
      w.onmessage = (e: MessageEvent<BotReply>) => {
        const cb = waiting.current.get(e.data.id);
        if (!cb) return;
        waiting.current.delete(e.data.id);
        cb(e.data);
      };
      worker.current = w;
    } catch {
      worker.current = null;
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setShown({ board: EMPTY, ids: freshIds(EMPTY) });
      void table.join(code.toUpperCase());
    }
    return () => {
      clearAll();
      worker.current?.terminate();
      worker.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- moving marbles ---------------- */

  /** Slide the marble hole by hole (a hop for each jump). Returns how long it takes, in ms. */
  function animate(m: Move, id: number): number {
    animTimers.current.forEach(clearTimeout);
    animTimers.current = [];
    const step = m.jumps ? 250 : 190;
    const jump = m.jumps > 0;
    setAnim({ id, pos: m.from, k: -1, jump });
    const at = (fn: () => void, ms: number) => animTimers.current.push(window.setTimeout(fn, ms));
    m.path.forEach((h, k) =>
      at(() => {
        setAnim({ id, pos: h, k, jump });
        if (jump) {
          ccSfx.hop(k);
          haptic(6);
        } else ccSfx.step();
      }, 30 + k * step),
    );
    const total = 30 + m.path.length * step;
    at(() => {
      setAnim(null);
      setLanded(m.to);
      if (jump) ccSfx.land();
    }, total);
    at(() => setLanded(null), total + 600);
    return total;
  }

  const freshBoard = (n: number) => {
    clearAll();
    const g = newGame(playersFor(n, (i) => (modeRef.current === "local" && i > 0 ? "bot" : "human")));
    setGame(g);
    setShown({ board: g.board, ids: freshIds(g.board) });
    moves.current = new Array(n).fill(0);
    setStack([]);
    setSel(null);
    setHover(null);
    setDrag(null);
    dragRef.current = null;
    setAnim(null);
    setLanded(null);
    setTrail(null);
    setLesson(null);
    setThinking(false);
    setTeaching(false);
    setPending(false);
    setOver(null);
    setEnd(null);
    setArmed(false);
    synced.current = "";
    say("idle", "");
  };

  /* ---------------- the end (on this device) ---------------- */
  function finishLocal(g: State, winner: number, reason: Over["reason"]) {
    const m = modeRef.current;
    const youWon = m === "2p" || winner === 0;
    const result: "won" | "lost" = youWon ? "won" : "lost";
    const r = finishVs(ID, m === "2p" ? "2p" : "medium", result, profile);
    setProfile(r.profile);
    if (youWon) ccSfx.won();
    else ccSfx.lost();
    haptic(youWon ? [20, 40, 20] : 30);
    const out = reason === "resign" ? [0] : [];
    later(
      () =>
        setOver({
          winner,
          places: placesOf(g, winner, out),
          reason,
          moves: moves.current[m === "2p" ? winner : 0] ?? 0,
          resigned: reason === "resign" ? u.youResigned : undefined,
        }),
      450,
    );
  }

  function commit(g: State, m: Move) {
    if (overRef.current) return;
    const pi = g.cur;
    if (modeRef.current === "2p") setStack((sk) => [...sk.slice(-40), { game: g, shown: shownRef.current, moves: moves.current.slice() }]);
    const g2 = applyMove(g, m);
    const ids = shownRef.current.ids.slice();
    const id = ids[m.from];
    ids[m.to] = id;
    ids[m.from] = -1;
    setShown({ board: g2.board, ids });
    setSel(null);
    setHover(null);
    setDrag(null);
    setLesson(null);
    setTrail({ char: g.players[pi].char, from: m.from, path: m.path });
    moves.current[pi] = (moves.current[pi] ?? 0) + 1;
    const dur = animate(m, id);
    const out = outcome(g2);
    if (out) {
      setGame(g2);
      later(() => finishLocal(g2, out.winner, out.reason), dur + 150);
      return;
    }
    const g3 = advance(g2);
    setGame(g3);
    if (g3.players[g3.cur].kind === "bot") later(() => botTurn(), dur + 320);
    else if (modeRef.current === "local") later(() => ccSfx.knock(), dur + 80);
  }

  function botTurn() {
    const g = gameRef.current;
    if (overRef.current || modeRef.current !== "local") return;
    const p = g.players[g.cur];
    if (p.kind !== "bot") return;
    const id = ++reqId.current;
    setThinking(true);
    const started = Date.now();
    const rv = rivalsRef.current[g.cur - 1];
    const level: Level = rv ? byBand<Level>(rv.level, ["easy", "easy", "medium", "medium", "hard"]) : "medium";
    ask({ id, kind: "bot", state: g, level }, (r) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          if (r.move) commit(g, r.move);
          else {
            const g2 = advance(g);
            setGame(g2);
            if (g2.players[g2.cur].kind === "bot") later(() => botTurn(), 300);
          }
        },
        Math.max(0, 600 + Math.random() * 500 - (Date.now() - started)),
      );
    });
  }

  /* ---------------- starting things ---------------- */
  function startMatch(n = countRef.current) {
    unlock();
    if (table.phase !== "idle") table.leave();
    setCount(n);
    if (!embedded && table.available !== false) {
      setMode("online");
      freshBoard(n);
      setShown({ board: EMPTY, ids: freshIds(EMPTY) });
      setFinding({ local: false, seated: 1 });
      table.setProblem(null);
      void table.quickMatch(false, n);
      return;
    }
    setMode("local");
    freshBoard(n);
    setRivals([]);
    setFinding({ local: true, seated: 1 });
    const taken: string[] = [];
    const list: Rival[] = [];
    for (let k = 1; k < n; k++) {
      const r = newRival(locale, taken[taken.length - 1], ID);
      taken.push(r.name);
      list.push(r);
    }
    let at = 0;
    list.forEach((r, k) => {
      at += findMs() * (k === 0 ? 1 : 0.45);
      later(() => {
        setRivals(list.slice(0, k + 1));
        setFinding({ local: true, seated: k + 2 });
        ccSfx.knock();
      }, at);
    });
    later(() => {
      setFinding(null);
      if (gameRef.current.players[gameRef.current.cur].kind === "bot") later(() => botTurn(), 500);
    }, at + 500);
  }
  function beginTwo(n = countRef.current) {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(null);
    setMode("2p");
    setCount(n);
    freshBoard(n);
  }
  // the quick table: count who sat down, then the looking turns into the match
  useEffect(() => {
    if (!finding || finding.local || !view) return;
    const seated = view.seats.filter(Boolean).length;
    if (view.status === "playing") {
      setFinding(null);
      ccSfx.knock();
    } else if (seated !== finding.seated) {
      setFinding({ local: false, seated });
      if (seated > finding.seated) ccSfx.knock();
    }
  }, [finding, view, view?.status]);
  // the table is gone (Leave, or it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding) {
      wasAtTable.current = false;
      setOver(null);
      setMode("local");
      setOpenStart((k) => k + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);

  /* ---------------- online: follow the table ---------------- */
  const synced = useRef("");
  useEffect(() => {
    if (!online) return;
    const tv = round.view;
    if (!og || !tv) return;
    const k = `${tv.round}:${og.n}`;
    if (k === synced.current) {
      setPending(false);
      return;
    }
    const [r0, n0] = synced.current.split(":").map(Number);
    synced.current = k;
    const L = og.last;
    if (r0 === tv.round && og.n === n0 + 1 && L && L.n === og.n) {
      const cur = shownRef.current;
      const b = cur.board.slice();
      b[L.to] = b[L.from];
      b[L.from] = -1;
      if (b.join() === og.board.join()) {
        const ids = cur.ids.slice();
        const id = ids[L.from];
        ids[L.to] = id;
        ids[L.from] = -1;
        setShown({ board: b, ids });
        setSel(null);
        setTrail({ char: L.seat, from: L.from, path: L.path });
        animate(asMove(L.from, L.to, L.path), id);
        if (og.cur === me && tv.status === "playing") later(() => ccSfx.knock(), 300);
        return;
      }
    }
    // our own move already shown, a new round, a reconnect: show the table's board as it is
    if (shownRef.current.board.join() !== og.board.join()) {
      animTimers.current.forEach(clearTimeout);
      setAnim(null);
      setShown({ board: og.board, ids: freshIds(og.board) });
    }
    setTrail(og.last && og.n ? { char: og.last.seat, from: og.last.from, path: og.last.path } : null);
    setSel(null);
    setPending(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, round.view?.round, !!og, round.view?.status]);

  function setOnlineEnd(result: "won" | "lost" | "draw") {
    const g = table.view?.g as OnlineG | undefined;
    const tv = table.view;
    if (!g || !tv) return;
    const st: State = { players: g.camps.map((camp, i) => ({ camp, kind: "human", char: i })), board: g.board, cur: g.cur, ply: 0, prev: g.camps.map(() => null) };
    let winner = -1;
    for (let i = 0; i < g.camps.length; i++) if (homeOf(g.board, i, g.camps[i]) === MARBLES) winner = i;
    if (winner < 0) winner = result === "won" ? tv.you : g.camps.findIndex((_, i) => i !== tv.you && !(g.out ?? []).includes(i));
    const nameAt = (i: number) => (i === tv.you ? u.you : round.nameOf(i) || "…");
    setOver({
      winner,
      places: placesOf(st, winner, g.out ?? []),
      reason: g.end ?? "fill",
      moves: g.moves?.[tv.you] ?? 0,
      resigned: g.resigned === null || g.resigned === undefined ? undefined : g.resigned === tv.you ? u.youResigned : u.resigned(nameAt(g.resigned)),
    });
  }
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- what can be done now ---------------- */
  useTick(online && view?.status === "playing", 1000);
  const oPlayers: Player[] = useMemo(
    () => (og ? og.camps.map((camp, i) => ({ camp, kind: "human" as const, char: i })) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [og?.camps.join()],
  );
  const players = online ? oPlayers : game.players;
  const playing = !over && !finding && (online ? view?.status === "playing" && !!og : mode !== "local" || rivals.length === count - 1);
  const curPi = !playing ? -1 : online ? (og?.cur ?? -1) : game.cur;
  const myTurn = online
    ? playing && !!og && round.myTurn && og.cur === me && !pending
    : playing && !thinking && !anim && game.players[game.cur]?.kind === "human";
  const inputState: State | null = online
    ? og
      ? { players: oPlayers, board: shown.board, cur: og.cur, ply: 0, prev: oPlayers.map(() => null) }
      : null
    : game;
  const movesNow = useMemo(
    () => (myTurn && inputState ? legalMoves(inputState) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [myTurn, inputState?.board, inputState?.cur],
  );
  const movable = useMemo(() => new Set(movesNow.map((m) => m.from)), [movesNow]);
  const dests = sel !== null ? movesNow.filter((m) => m.from === sel) : [];
  const meCamp = players[curPi]?.camp ?? 0;
  /** The chain to number on the board: the hole pointed at, else the best hop from the picked marble. */
  const preview: Move | null = useMemo(() => {
    if (sel === null || !dests.length) return null;
    const pointed = drag ? drag.over : hover;
    const hit = pointed !== null ? dests.find((m) => m.to === pointed) : undefined;
    if (hit) return hit;
    if (lesson && lesson.move.from === sel) return dests.find((m) => m.to === lesson.move.to) ?? null;
    const jumps = dests.filter((m) => m.jumps > 0);
    if (!jumps.length) return null;
    return jumps.reduce((a, b) => (closer(meCamp, b) > closer(meCamp, a) || (closer(meCamp, b) === closer(meCamp, a) && b.jumps > a.jumps) ? b : a));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, hover, drag?.over, dests.length, lesson]);

  const playHuman = (m: Move) => {
    unlock();
    if (!online) {
      commit(gameRef.current, m);
      return;
    }
    const tv = round.view;
    if (!og || !tv) return;
    table.send({ t: "move", m: { from: m.from, to: m.to } });
    const cur = shownRef.current;
    const b = cur.board.slice();
    const ids = cur.ids.slice();
    const id = ids[m.from];
    b[m.to] = b[m.from];
    b[m.from] = -1;
    ids[m.to] = id;
    ids[m.from] = -1;
    synced.current = `${tv.round}:${og.n + 1}`;
    setPending(true);
    setShown({ board: b, ids });
    setSel(null);
    setHover(null);
    setDrag(null);
    setTrail({ char: me, from: m.from, path: m.path });
    animate(m, id);
  };

  const choose = (h: number): boolean => {
    unlock();
    if (!myTurn || h < 0 || !inputState) return false;
    if (sel !== null) {
      const m = dests.find((q) => q.to === h);
      if (m) {
        playHuman(m);
        return false;
      }
    }
    if (shown.board[h] === inputState.cur) {
      if (movable.has(h)) {
        if (sel !== h) ccSfx.pick();
        setSel(h);
        return true;
      }
      setSel(null);
      ccSfx.nope();
      haptic(20);
      return false;
    }
    setSel(null);
    return false;
  };

  const toBoard = (cx: number, cy: number): [number, number] => {
    const b = boardRef.current?.getBoundingClientRect();
    if (!b || !b.width) return [99, 99];
    return [((cx - b.left) / b.width) * BW - BW / 2, ((cy - b.top) / b.height) * BH - BH / 2];
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const [x, y] = toBoard(e.clientX, e.clientY);
    const h = holeNear(x, y, rot);
    if (choose(h)) {
      dragRef.current = { from: h, x0: e.clientX, y0: e.clientY, moved: false };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) {
      if (e.pointerType === "mouse" && sel !== null) {
        const [x, y] = toBoard(e.clientX, e.clientY);
        const h = holeNear(x, y, rot, 0.6);
        setHover(dests.some((m) => m.to === h) ? h : null);
      }
      return;
    }
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) > 8) d.moved = true;
    if (d.moved) {
      const [x, y] = toBoard(e.clientX, e.clientY);
      setDrag({ dx, dy, over: holeNear(x, y, rot, 0.7) });
    }
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    setDrag(null);
    if (!d.moved) return;
    const [x, y] = toBoard(e.clientX, e.clientY);
    const to = holeNear(x, y, rot, 0.7);
    const m = movesNow.find((q) => q.from === d.from && q.to === to);
    if (m) playHuman(m);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------------- Same device: Hops' hint and Undo ---------------- */
  const canTeach = mode === "2p" && myTurn;
  const useTeach = () => {
    unlock();
    if (!canTeach || teaching) return;
    const g = gameRef.current;
    const id = -1 - reqId.current;
    setTeaching(true);
    ask({ id, kind: "teach", state: g }, (r) => {
      setTeaching(false);
      if (gameRef.current !== g || !r.hint) return;
      const sc = r.hint;
      const tt = t.teach;
      const rr = Math.max(1, sc.rows);
      const text =
        sc.reason === "win"
          ? tt.win
          : sc.reason === "enter"
            ? tt.enter
            : sc.reason === "chain"
              ? tt.chain(sc.move.jumps, rr)
              : sc.reason === "jump"
                ? tt.jump(rr)
                : sc.reason === "deeper"
                  ? tt.deeper
                  : sc.reason === "straggler"
                    ? tt.straggler(rr)
                    : sc.reason === "ladder"
                      ? tt.ladder
                      : sc.reason === "step"
                        ? tt.step(rr)
                        : sc.reason === "only"
                          ? tt.only
                          : tt.sideways;
      setLesson({ ...sc, text });
      setSel(sc.move.from);
      say("think", text);
      ccSfx.pick();
    });
  };
  const undo = () => {
    const last = stack[stack.length - 1];
    if (!last || anim) return;
    clearAll();
    setStack((sk) => sk.slice(0, -1));
    setGame(last.game);
    setShown(last.shown);
    moves.current = last.moves;
    setSel(null);
    setLesson(null);
    setTrail(null);
    setOver(null);
  };
  const resign = () => {
    if (!armed) {
      setArmed(true);
      window.setTimeout(() => setArmed(false), 3000);
      return;
    }
    setArmed(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    clearAll();
    setThinking(false);
    const g = gameRef.current;
    // the rival closest to finishing takes it
    let best = 1;
    for (let i = 2; i < g.players.length; i++) if (remaining(g, i) < remaining(g, best)) best = i;
    finishLocal(g, best, "resign");
  };
  const toMenu = () => {
    clearAll();
    if (online || table.phase !== "idle") table.leave();
    setFinding(null);
    setOver(null);
    setMode("local");
    setOpenStart((k) => k + 1);
  };
  const again = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    if (mode === "local") {
      freshBoard(count);
      if (gameRef.current.players[gameRef.current.cur].kind === "bot") later(() => botTurn(), 500);
      return;
    }
    freshBoard(count);
  };
  const newPlayers = () => {
    if (online) table.leave();
    startMatch();
  };
  const cancelFind = () => {
    clearAll();
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setMode("local");
    setOpenStart((k) => k + 1);
  };

  /* ---------------- who sits where ---------------- */
  const seatInfo = (pi: number) => {
    if (online) {
      const p = view?.seats[pi] ?? null;
      const fl = p ? parseFlair(p.hat) : null;
      const name = pi === me ? u.you : p?.name || "…";
      return {
        name,
        face: p && fl ? <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <Letter ch={name} tone={pi === me ? "me" : "them"} />,
        cc: p?.cc && /^[A-Z]{2}$/.test(p.cc) ? p.cc : undefined,
        lv: `Lv ${p?.level ?? 1}`,
        here: !!p,
      };
    }
    if (mode === "2p") return { name: t.player(pi + 1), face: <Letter ch={String(pi + 1)} tone={pi === 0 ? "me" : "them"} />, cc: undefined, lv: u.sameDevice, here: true };
    if (pi === 0) return { name: u.you, face: <Letter ch={u.you} tone="me" />, cc: undefined, lv: `Lv ${profile ? levelFromXp(profile.xp ?? 0).level : 1}`, here: true };
    const r = rivals[pi - 1];
    return r
      ? { name: r.name, face: <FramedAvatar name={r.name} frame={r.frame} avatar={r.avatar} size="sm" />, cc: r.cc, lv: `Lv ${r.level}`, here: true }
      : { name: u.looking, face: <Letter ch="?" tone="wait" />, cc: undefined, lv: "", here: false };
  };
  const nameOf = (pi: number) => seatInfo(pi).name;
  const outSeats = og?.out ?? [];
  const secs = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;

  // finding with no board yet: show the camps of the chosen size, each lighting up as someone sits
  const seatCamps = online && og ? og.camps : (players.length ? players : playersFor(count, () => "human")).map((p) => p.camp);
  const seatCount = seatCamps.length;
  const showBoard = finding && !finding.local && !og ? newGame(playersFor(count, () => "human")).board : shown.board;
  const owners = [-1, -1, -1, -1, -1, -1];
  seatCamps.forEach((c, i) => (owners[c] = i));

  /* ---------------- the middle of the star and the line ---------------- */
  let midBig = "";
  let midSmall = "";
  if (over) {
    midBig = mode === "2p" ? t.wins(nameOf(over.winner)) : over.winner === (online ? me : 0) ? u.youWin : t.wins(nameOf(over.winner));
    midSmall = over.reason === "limit" ? u.limitSub : over.reason === "resign" ? (over.resigned ?? "") : u.allHome(over.moves);
  } else if (finding) {
    midBig = u.finding;
    midSmall = u.seated(finding.seated, online && view ? view.seats.length || count : count);
  } else if (preview && preview.jumps > 0) {
    midBig = u.hops(preview.jumps);
    const c = closer(meCamp, preview);
    if (c > 0) midSmall = u.closer(c);
  }

  let lineT = "";
  let lineS = "";
  if (over) {
    lineT = midBig;
    lineS = over.resigned ?? "";
  } else if (finding) {
    lineT = u.finding;
  } else if (myTurn) {
    if (preview && preview.jumps > 0) {
      lineT = u.tapNum(preview.path.length);
      lineS = u.tapNumSub;
    } else if (sel !== null) {
      lineT = u.tapRing;
      lineS = u.tapRingSub;
    } else lineT = mode === "2p" ? t.turnOf(nameOf(curPi)) : u.pickMarble;
    if (mode === "2p") lineS = lesson ? `${u.hint} · ${lesson.text}` : lineS || u.pickMarble;
  } else if (playing && curPi >= 0) {
    lineT = t.turnOf(nameOf(curPi));
    lineS = online && secs !== null ? u.toMove(fmt(secs)) : u.lineWait;
  }

  /* ---------------- drawing ---------------- */
  const P = (h: number) => {
    const [x, y] = pctOf(h, rot);
    return { left: `${(x * 100).toFixed(3)}%`, top: `${(y * 100).toFixed(3)}%` };
  };
  const line = (holes: number[]) =>
    holes
      .map((h) => {
        const [x, y] = xyOf(h, rot);
        return `${x.toFixed(3)},${y.toFixed(3)}`;
      })
      .join(" ");

  const flagIcon = (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 21V4h11l-2 4 2 4H5" />
    </svg>
  );
  let buttons: ReactNode;
  if (over)
    buttons = (
      <div className={s.btns} data-end="">
        <button type="button" className={s.goldBtn} onClick={again}>
          {online ? o.rematch : u.playAgain}
        </button>
        {mode !== "2p" && (
          <button type="button" className={s.ghost} onClick={newPlayers}>
            {u.newPlayers}
          </button>
        )}
        <button type="button" className={s.ghost} onClick={toMenu}>
          {cz.menu}
        </button>
      </div>
    );
  else if (finding)
    buttons = (
      <div className={s.btns}>
        <button type="button" className={s.ghost} onClick={cancelFind}>
          {o.cancel}
        </button>
      </div>
    );
  else
    buttons = (
      <div className={s.btns}>
        {mode === "2p" ? (
          <button type="button" className={s.ghost} onClick={undo} disabled={!stack.length || !!anim}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />
            </svg>
            {u.undo}
          </button>
        ) : (
          <button type="button" className={s.ghost} data-armed={armed || undefined} onClick={resign} disabled={!playing || outSeats.includes(me)}>
            {flagIcon}
            {armed ? `${u.resign}?` : u.resign}
          </button>
        )}
      </div>
    );

  const seats = seatCamps.map((camp, pi) => {
    const slot = (camp - rot + 6) % 6;
    const pct = pctOf(CAMP_HOLES[camp][0], rot);
    const info = seatInfo(pi);
    const waitSeat = finding ? (online ? !view?.seats[pi] : pi >= finding.seated) : !info.here;
    const home = homeOf(shown.board, pi, camp);
    const active = curPi === pi;
    const isMe = mode !== "2p" && pi === (online ? me : 0);
    let sub = info.lv;
    if (outSeats.includes(pi)) sub = `${info.lv} · ${u.out}`;
    else if (over) sub = `${info.lv} · ${u.place(over.places[pi])}`;
    else if (active && isMe) sub = `${info.lv} · ${u.yourTurn}`;
    else if (active && mode !== "2p" && (thinking || online)) sub = `${info.lv} · ${u.thinking}`;
    else if (active && mode === "2p") sub = u.yourTurn;
    return (
      <Seat
        key={`seat${pi}`}
        slot={slot}
        pct={pct}
        name={waitSeat ? u.looking : info.name}
        sub={sub}
        face={info.face}
        flag={info.cc}
        char={pi}
        home={home}
        active={active}
        you={isMe}
        wait={waitSeat}
        place={over ? u.place(over.places[pi]) : undefined}
        timer={active && online && secs !== null ? fmt(secs) : undefined}
        homeText={u.homeN(home)}
      />
    );
  });

  const bubbleSeat = bubble ? seatCamps[bubble.seat] : undefined;

  const board = (
    <div className={s.boardWrap}>
      <div
        ref={boardRef}
        className={`${s.board} ${finding ? s.dim : ""}`}
        role="group"
        aria-label={t.board}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={() => setHover(null)}
        onPointerCancel={() => {
          dragRef.current = null;
          setDrag(null);
        }}
      >
        <div className={s.art}>
          <BoardArt rot={rot} owners={owners} />
        </div>
        <svg className={s.trails} viewBox={`${-BW / 2} ${-BH / 2} ${BW} ${BH}`} aria-hidden="true">
          {trail && !preview && (
            <g className={s.trail} key={`${trail.from}-${trail.path.join()}`}>
              <polyline points={line([trail.from, ...trail.path])} stroke={COLORS[trail.char]} />
              <circle cx={xyOf(trail.from, rot)[0]} cy={xyOf(trail.from, rot)[1]} r={0.36} stroke={COLORS[trail.char]} />
            </g>
          )}
          {preview && preview.jumps > 0 && <polyline className={s.chain} points={line([preview.from, ...preview.path])} />}
        </svg>
        {dests.map((m) => (
          <span
            key={`d${m.to}`}
            className={`${s.dest} ${preview && preview.to === m.to ? s.destOn : ""} ${lesson && lesson.move.to === m.to && lesson.move.from === m.from ? s.destHint : ""}`}
            style={P(m.to)}
            aria-hidden="true"
          />
        ))}
        {shown.board.map((p, h) => {
          if (p < 0) return null;
          const id = shown.ids[h];
          const moving = anim && anim.id === id;
          const at = moving ? anim.pos : h;
          const dragging = !!drag && sel === h && !moving;
          const cls = [
            s.marble,
            sel === h ? s.lifted : "",
            dragging ? s.dragging : "",
            moving ? s.moving : "",
            landed === h && !moving ? s.landed : "",
            myTurn && sel === null && movable.has(h) ? s.movable : "",
            lesson && lesson.move.from === h && !moving ? s.hinted : "",
            finding && !finding.local && (online ? !view?.seats[p] : false) ? s.ghostMarble : "",
          ].join(" ");
          return (
            <span
              key={id}
              className={cls}
              style={{ ...P(at), "--dx": `${dragging ? drag.dx : 0}px`, "--dy": `${dragging ? drag.dy : 0}px` } as CSSProperties}
            >
              <span key={moving && anim.jump ? anim.k : "still"} className={moving && anim.jump && anim.k >= 0 ? s.hop : s.rest}>
                <MarbleArt char={online ? p : (players[p]?.char ?? p)} />
              </span>
            </span>
          );
        })}
        {finding &&
          !finding.local &&
          !og &&
          showBoard.map((p, h) =>
            p < 0 ? null : (
              <span key={`f${h}`} className={`${s.marble} ${view?.seats[p] ? "" : s.ghostMarble}`} style={P(h)}>
                <span className={s.rest}>
                  <MarbleArt char={p} />
                </span>
              </span>
            ),
          )}
        {preview &&
          preview.jumps > 0 &&
          preview.path.map((h, k) => (
            <span key={`n${h}`} className={`${s.num} ${k === preview.path.length - 1 ? s.numLast : ""}`} style={P(h)} aria-hidden="true">
              {k + 1}
            </span>
          ))}
        {(midBig || midSmall) && (
          <div className={s.middle} data-over={over ? "" : undefined} aria-live="polite">
            {midBig && <b>{midBig}</b>}
            {midSmall && <small>{midSmall}</small>}
          </div>
        )}
        {myTurn &&
          (sel === null ? [...movable] : [sel, ...dests.map((m) => m.to)]).map((h) => (
            <button
              key={`k${h}`}
              type="button"
              className={s.key}
              style={P(h)}
              data-hole={h}
              aria-label={shown.board[h] >= 0 ? t.marble(nameOf(shown.board[h])) : t.hole}
              aria-pressed={sel === h ? true : undefined}
              onClick={(e) => {
                // pointer input is handled on the board; this is for keyboard players
                if (e.detail === 0) choose(h);
              }}
            />
          ))}
      </div>
      <div className={s.seats}>{seats}</div>
      {bubble && bubbleSeat !== undefined && (
        <p
          className={s.bubble}
          data-slot={(bubbleSeat - rot + 6) % 6}
          style={{ left: `${(pctOf(CAMP_HOLES[bubbleSeat][0], rot)[0] * 100).toFixed(2)}%`, top: `${(pctOf(CAMP_HOLES[bubbleSeat][0], rot)[1] * 100).toFixed(2)}%` }}
          role="status"
        >
          {bubble.text}
        </p>
      )}
    </div>
  );

  const hopsHere = mode === "2p";
  const vs = mode === "2p" ? u.sameDevice : finding ? u.finding : `${seatCount}`;
  return (
    <GameShell
      locale={locale}
      room={{
        id: ID,
        title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: !hopsHere,
        modeSub: vs,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <CCStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            count={count}
            onCount={(n) => {
              setCount(n);
              saveCount(n);
            }}
            onPlay={() => api.play()}
            onSame={() => {
              beginTwo();
              api.close();
            }}
            onJoined={() => {
              freshBoard(countRef.current);
              setFinding(null);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="chinesecheckers"
      modes={[{ id: "play", label: "" }]}
      mode="play"
      onMode={() => startMatch()}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={t.help}
      lesson={hopsHere ? (lesson?.text ?? null) : null}
      teach={hopsHere ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} plates /> : undefined}
    >
      <div className={s.desk} data-mode={mode}>
        <div className={s.game}>
          <div className={s.boardCell}>{board}</div>
          <div className={s.lower}>
            <div className={s.line} role="status" aria-live="polite">
              {lineT && <b>{lineT}</b>}
              {lineS && <small>{lineS}</small>}
            </div>
            {buttons}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
