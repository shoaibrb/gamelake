"use client";

/**
 * Dots and Boxes "Notebook" (Shoaib approved the canvas "Dots and Boxes: start, game, online and chat", 30 Nov 2026).
 * An open spiral notebook on the desk: the left page is a handwritten
 * score table (a highlighter stripe and a pen on whoever is drawing), the right page is the graph paper with the grid; on a
 * phone it's a pad bound at the top with the players as chips across it. Index tabs along the top edge are the buttons
 * (the room's floating bar). The end of a game is written on the score page (no separate card).
 *
 * Play finds opponents for the picked grid and number of players (a quick table; filler players take the seats nobody comes
 * for), Friends here is 2–4 people on one device (Hops only gives hints there), and a friend code is ready on the start
 * screen. No confetti at a win, no sharp sound at a loss (Shoaib, 30 Nov 2026).
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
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
import { HopChip } from "../shared/HopChip";
import { COZY } from "../shared/cozy/Cozy";
import { chatOpen } from "../shared/roomSlots";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { newRival, findMs, type Rival } from "../streetfootball/rivals";
import { advise, botLine, geo, isOver, lineBetween, newGame, play, safeCount, scores, thirdSides, winners, type Advice, type Player, type Size, type State } from "./engine";
import { Board, COLORS, Face } from "./Board";
import { dbStrings, dbUi } from "./strings";
import { DotsStart } from "./DotsStart";
import { dbSfx } from "./audio";
import { addFontCss } from "../shared/fontLink";
import s from "./dotsandboxes.module.css";

type Kind = "play" | "2p" | "online";
type Trail = { pi: number; lines: number[] };
type Setup = { size: Size; count: number };
type OnlineG = {
  size: number;
  lines: number[];
  boxes: number[];
  cur: number;
  seats: number;
  n: number;
  last: { seat: number; line: number; boxes: number[]; n: number } | null;
};
type BotReply = { id: number; line?: number; advice?: Advice };
/** A finished game, written on the score page. */
type Over = { result: "won" | "lost" | "draw"; winner: number | null };

const ID = "dotsandboxes";
const SETUP = "gl-dotsandboxes-setup";
const COUNTS = [2, 3, 4];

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
const isSize = (x: unknown): x is Size => x === 3 || x === 5 || x === 7;
const playersFor = (n: number, two: boolean): Player[] => Array.from({ length: n }, (_, i) => ({ kind: two || i === 0 ? "human" : "bot", char: i }));

function distTo(n: number, l: number, x: number, y: number) {
  const g = geo(n);
  const x1 = g.ends[4 * l];
  const y1 = g.ends[4 * l + 1];
  const x2 = g.ends[4 * l + 2];
  const y2 = g.ends[4 * l + 3];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}
function nearestLine(n: number, lines: number[], x: number, y: number, reach = 0.42): number | null {
  let best: number | null = null;
  let bd = reach;
  for (let l = 0; l < lines.length; l++) {
    if (lines[l] !== -1) continue;
    const d = distTo(n, l, x, y);
    if (d < bd) {
      bd = d;
      best = l;
    }
  }
  return best;
}
const mid = (n: number, l: number): [number, number] => {
  const g = geo(n);
  return [(g.ends[4 * l] + g.ends[4 * l + 2]) / 2, (g.ends[4 * l + 1] + g.ends[4 * l + 3]) / 2];
};

/** One player as the score page shows them. */
type Row = { name: string; sub: string; char: number; score: number; face: ((uid: string) => ReactNode) | null; flag?: string; active: boolean; note?: string | null; waiting?: boolean; bubble?: string | null };

export function DotsAndBoxes({ locale }: { locale: Locale }) {
  const t = dbStrings[locale];
  const u = dbUi[locale];
  const o = onlineStrings[locale];
  const cz = COZY[locale];
  const title = gameName(ID, locale);
  const embedded = !!useEmbed();

  const [kind, setKindState] = useState<Kind>("play");
  const kindRef = useRef<Kind>("play");
  const setKind = (k: Kind) => {
    kindRef.current = k;
    setKindState(k);
  };
  const [size, setSize] = useState<Size>(5);
  const [count, setCount] = useState(2);
  const sizeRef = useRef<Size>(5);
  const countRef = useRef(2);
  const [game, setGameState] = useState<State>(() => newGame(5, playersFor(2, false)));
  const gameRef = useRef(game);
  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  const [over, setOver] = useState<Over | null>(null);
  const [trail, setTrailState] = useState<Trail | null>(null);
  const trailRef = useRef<Trail | null>(null);
  const setTrail = (x: Trail | null) => {
    trailRef.current = x;
    setTrailState(x);
  };
  const [hint, setHint] = useState<number | null>(null);
  const [thinking, setThinking] = useState(false);
  const [teachBusy, setTeachBusy] = useState(false);
  const [press, setPress] = useState<number | null>(null);
  const [kb, setKb] = useState<number | null>(null);
  const [kbOn, setKbOn] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupTitle);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [rivals, setRivals] = useState<Rival[]>([]);
  const rivalsRef = useRef<Rival[]>([]);
  /** Looking for opponents: `local` when there's no table server (the others then play on this device). */
  const [finding, setFinding] = useState<{ local: boolean } | null>(null);
  const [armed, setArmed] = useState(false);
  /** The 2-players-here history, for Undo. */
  const undoStack = useRef<State[]>([]);
  /** Longest run of boxes per player this game. */
  const best = useRef<number[]>([0, 0, 0, 0]);
  const run = useRef<number[]>([0, 0, 0, 0]);
  const [openStart, setOpenStart] = useState(0);

  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (r: BotReply) => void>());
  const reqId = useRef(0);
  const teachSeq = useRef(0);
  const timers = useRef<number[]>([]);
  const pressRef = useRef<{ x0: number; y0: number; dot: [number, number] | null; drag: boolean } | null>(null);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const ask = (req: { id: number; state: State } & ({ kind: "bot" } | { kind: "teach" }), cb: (r: BotReply) => void) => {
    const w = worker.current;
    if (!w) {
      window.setTimeout(() => cb(req.kind === "bot" ? { id: req.id, line: botLine(req.state, "medium") } : { id: req.id, advice: advise(req.state) }), 30);
      return;
    }
    waiting.current.set(req.id, cb);
    w.postMessage(req.kind === "bot" ? { ...req, level: "medium" } : req);
  };

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<{ seat: number; text: string } | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) dbSfx.knock();
      setBubble({ seat, text: o.emotes[id] ?? "" });
    },
  });
  const online = kind === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: ID,
    active: online,
    profile,
    setProfile,
    // the end of a game is written on the score page (the approved mockup: no separate card)
    setEnd: (e) => {
      if (!e) return;
      const v = table.view;
      setOver({ result: e.result ?? "draw", winner: typeof v?.winner === "number" ? v.winner : null });
    },
    say,
    sounds: { won: dbSfx.won, lost: dbSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = view?.you ?? 0;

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

  const nameOf = (pi: number) => {
    const k = kindRef.current;
    if (k === "online") return pi === me ? o.you : round.nameOf(pi);
    if (k === "2p") return t.player(pi + 1);
    return pi === 0 ? o.you : (rivalsRef.current[pi - 1]?.name ?? t.player(pi + 1));
  };

  useEffect(() => {
    addFontCss("/fonts/velvet.css");
    setProfile(loadProfile());
    const su = store<Setup>(SETUP);
    if (su && isSize(su.size)) {
      sizeRef.current = su.size;
      setSize(su.size);
    }
    if (su && COUNTS.includes(su.count)) {
      countRef.current = su.count;
      setCount(su.count);
    }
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
      setKind("online");
      void table.join(code.toUpperCase());
    }
    return () => {
      clearTimers();
      worker.current?.terminate();
      worker.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const remember = () => store<Setup>(SETUP, { size: sizeRef.current, count: countRef.current });
  const pickSize = (n: Size) => {
    sizeRef.current = n;
    setSize(n);
    remember();
    dbSfx.tick();
  };
  const pickCount = (n: number) => {
    countRef.current = n;
    setCount(n);
    remember();
    dbSfx.tick();
  };

  /* ---------------- a game on this device ---------------- */
  function begin(two: boolean) {
    unlock();
    clearTimers();
    reqId.current++;
    const n = countRef.current;
    const g = newGame(sizeRef.current, playersFor(n, two));
    best.current = [0, 0, 0, 0];
    run.current = [0, 0, 0, 0];
    undoStack.current = [];
    playingRef.current = true;
    setPlaying(true);
    setOver(null);
    setEnd(null);
    setTrail(null);
    setHint(null);
    setPress(null);
    setThinking(false);
    setGame(g);
    dbSfx.page();
    say("idle", two ? t.passTo(nameOf(0)) : t.pick);
  }

  function commit(g: State, line: number) {
    if (!playingRef.current) return;
    const pi = g.cur;
    const r = play(g, line);
    if (!r) return;
    if (kindRef.current === "2p") undoStack.current.push(g);
    const g2 = r.state;
    const before = run.current[pi];
    if (trailRef.current?.pi !== pi || before === 0) setTrail({ pi, lines: [line] });
    else setTrail({ pi, lines: [...(trailRef.current?.lines ?? []), line].slice(-60) });
    setHint(null);
    setPress(null);
    dbSfx.line();
    if (r.claimed.length) {
      dbSfx.box(before + r.claimed.length);
      if (g.players[pi].kind === "human") haptic([12, 30, 12]);
      run.current[pi] += r.claimed.length;
    } else {
      best.current[pi] = Math.max(best.current[pi], run.current[pi]);
      run.current[pi] = 0;
    }
    setGame(g2);
    if (isOver(g2)) {
      best.current[pi] = Math.max(best.current[pi], run.current[pi]);
      playingRef.current = false;
      setPlaying(false);
      later(() => finishLocal(g2), 500);
      return;
    }
    const next = g2.players[g2.cur];
    if (kindRef.current === "2p") say("idle", r.claimed.length ? t.againName(nameOf(g2.cur)) : t.passTo(nameOf(g2.cur)));
    if (next.kind === "bot") later(() => botTurn(), r.claimed.length ? 420 : 560);
  }

  function botTurn() {
    const g = gameRef.current;
    if (!playingRef.current || g.players[g.cur].kind !== "bot") return;
    const id = ++reqId.current;
    setThinking(true);
    const started = Date.now();
    ask({ id, kind: "bot", state: g }, (r) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          if (typeof r.line === "number") commit(g, r.line);
        },
        Math.max(0, 260 + Math.random() * 380 - (Date.now() - started)),
      );
    });
  }

  function finishLocal(g: State) {
    const two = kindRef.current === "2p";
    const w = winners(g) ?? [];
    const tie = w.length > 1;
    const result: Over["result"] = two ? (tie ? "draw" : "won") : tie && w.includes(0) ? "draw" : w.length === 1 && w[0] === 0 ? "won" : "lost";
    const r = finishVs(ID, two ? "2p" : "medium", result, profile);
    setProfile(r.profile);
    if (result === "won") dbSfx.won();
    else if (result === "lost") dbSfx.lost();
    else dbSfx.draw();
    setOver({ result, winner: w.length === 1 ? w[0] : null });
  }

  const undo = () => {
    const prev = undoStack.current.pop();
    if (!prev || !playingRef.current) return;
    setGame(prev);
    setTrail(null);
    setHint(null);
    dbSfx.undo();
  };

  /* ---------------- Play / Friends here ---------------- */
  function startMatch() {
    unlock();
    clearTimers();
    setOver(null);
    setEnd(null);
    if (!embedded && table.available !== false) {
      setKind("online");
      setFinding({ local: false });
      table.setProblem(null);
      void table.quickMatch(false, countRef.current, { size: String(sizeRef.current) });
    } else {
      setKind("play");
      const taken: string[] = [];
      const rs = Array.from({ length: countRef.current - 1 }, () => {
        const r = newRival(locale, taken[taken.length - 1]);
        taken.push(r.name);
        return r;
      });
      rivalsRef.current = rs;
      setRivals(rs);
      setGame(newGame(sizeRef.current, playersFor(countRef.current, false)));
      setFinding({ local: true });
      later(() => {
        setFinding(null);
        begin(false);
      }, findMs());
    }
  }
  function startFriends() {
    unlock();
    if (table.view || table.phase !== "idle") table.leave();
    setFinding(null);
    setKind("2p");
    begin(true);
  }
  function cancelFind() {
    clearTimers();
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setKind("play");
    setOpenStart((n) => n + 1);
  }
  const resign = () => {
    if (!armed) {
      setArmed(true);
      window.setTimeout(() => setArmed(false), 3000);
      return;
    }
    setArmed(false);
    if (online) {
      table.leave();
      return;
    }
    clearTimers();
    playingRef.current = false;
    setPlaying(false);
    const r = finishVs(ID, "medium", "lost", profile);
    setProfile(r.profile);
    dbSfx.lost();
    setOver({ result: "lost", winner: null });
  };
  const toMenu = () => {
    clearTimers();
    if (online) table.leave();
    setOver(null);
    setKind("play");
    setOpenStart((n) => n + 1);
  };
  const again = () => {
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    begin(kindRef.current === "2p");
  };
  const newOpponent = () => {
    if (online) table.leave();
    startMatch();
  };

  // the table is gone (Leave, or it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding) {
      wasAtTable.current = false;
      setOver(null);
      setKind("play");
      setOpenStart((n) => n + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);
  // the quick table started: the looking page becomes the game
  useEffect(() => {
    if (finding && !finding.local && view?.status === "playing") setFinding(null);
  }, [finding, view?.status]);
  // a new round at the table clears the result
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- online: follow the table ---------------- */
  const [pending, setPending] = useState<number | null>(null);
  useEffect(() => {
    if (pending === null) return;
    const id = window.setTimeout(() => setPending(null), 3000);
    return () => window.clearTimeout(id);
  }, [pending]);
  const oSeen = useRef<{ round: number; n: number } | null>(null);
  const oLast = useRef<OnlineG["last"]>(null);
  useEffect(() => {
    if (!online || !og || !view) {
      oSeen.current = null;
      return;
    }
    const prev = oSeen.current;
    const same = !!prev && prev.round === view.round;
    if (same && prev.n === og.n) return;
    oSeen.current = { round: view.round, n: og.n };
    setPending(null);
    const L = og.last;
    const prevL = oLast.current;
    oLast.current = L;
    if (!same || !L || og.n !== prev.n + 1 || L.n !== og.n) {
      setTrail(L && og.n ? { pi: L.seat, lines: [L.line] } : null);
      if (og.n === 0) dbSfx.page();
      return;
    }
    const tr = trailRef.current;
    const cont = !!tr && !!prevL && prevL.seat === L.seat && prevL.boxes.length > 0 && tr.pi === L.seat;
    setTrail(cont && tr ? { pi: L.seat, lines: [...tr.lines, L.line].slice(-60) } : { pi: L.seat, lines: [L.line] });
    dbSfx.line();
    if (L.boxes.length) dbSfx.box(L.boxes.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og]);

  /* ---------------- what's on the board ---------------- */
  const bn = online ? (og?.size ?? size) : game.n;
  let bLines: number[] = online ? (og?.lines ?? new Array<number>(geo(bn).L).fill(-1)) : game.lines;
  let bBoxes: number[] = online ? (og?.boxes ?? new Array<number>(bn * bn).fill(-1)) : game.boxes;
  if (online && og && pending !== null && og.lines[pending] === -1) {
    const r = play({ n: og.size, lines: og.lines, boxes: og.boxes, players: [], cur: me, moves: og.n }, pending);
    if (r) {
      bLines = r.state.lines;
      bBoxes = r.state.boxes;
    }
  }
  const nPlayers = online ? (og?.seats ?? view?.size ?? countRef.current) : game.players.length;
  const charOf = (pi: number) => (online ? pi : (game.players[pi]?.char ?? pi));
  const curPi = online ? (og && view?.status === "playing" ? og.cur : -1) : playing ? game.cur : -1;
  const myTurn = online
    ? !!og && view?.status === "playing" && og.cur === me && pending === null
    : playing && !thinking && !finding && game.players[game.cur]?.kind === "human";
  const myChar = online ? me : charOf(game.cur);
  const boardScores = new Array<number>(nPlayers).fill(0);
  for (const b of bBoxes) if (b >= 0 && b < nPlayers) boardScores[b]++;
  const left = bBoxes.filter((b) => b < 0).length;

  const playHuman = (line: number) => {
    unlock();
    if (!myTurn || bLines[line] !== -1) return;
    setPress(null);
    if (!online) {
      commit(gameRef.current, line);
      return;
    }
    if (!og) return;
    table.send({ t: "move", m: { line } });
    setPending(line);
  };

  /* ---------------- input ---------------- */
  const toBoard = (cx: number, cy: number): [number, number] => {
    const b = boardRef.current?.getBoundingClientRect();
    if (!b || !b.width) return [-9, -9];
    const un = b.width / (bn + 1);
    return [(cx - b.left) / un - 0.5, (cy - b.top) / un - 0.5];
  };
  const dotNear = (x: number, y: number, reach: number): [number, number] | null => {
    const dx = Math.round(x);
    const dy = Math.round(y);
    if (dx < 0 || dy < 0 || dx > bn || dy > bn || Math.hypot(x - dx, y - dy) > reach) return null;
    return [dx, dy];
  };
  const candidate = (x: number, y: number): number | null => {
    const pr = pressRef.current;
    if (pr?.drag && pr.dot) {
      const to = dotNear(x, y, 0.45);
      if (!to) return null;
      const l = lineBetween(bn, pr.dot[0], pr.dot[1], to[0], to[1]);
      return l >= 0 && bLines[l] === -1 ? l : null;
    }
    return nearestLine(bn, bLines, x, y);
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !myTurn) return;
    unlock();
    setKbOn(false);
    const [x, y] = toBoard(e.clientX, e.clientY);
    pressRef.current = { x0: x, y0: y, dot: dotNear(x, y, 0.3), drag: false };
    setPress(candidate(x, y));
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* gone */
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const [x, y] = toBoard(e.clientX, e.clientY);
    const pr = pressRef.current;
    if (!pr) {
      if (e.pointerType === "mouse" && myTurn) setPress(nearestLine(bn, bLines, x, y));
      return;
    }
    if (!pr.drag && pr.dot && Math.hypot(x - pr.x0, y - pr.y0) > 0.45) pr.drag = true;
    setPress(candidate(x, y));
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const pr = pressRef.current;
    if (!pr) return;
    const [x, y] = toBoard(e.clientX, e.clientY);
    const l = candidate(x, y);
    pressRef.current = null;
    setPress(e.pointerType === "mouse" ? l : null);
    if (l !== null) playHuman(l);
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const free = bLines.map((x, l) => (x === -1 ? l : -1)).filter((l) => l >= 0);
    if (!free.length) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (kb !== null && bLines[kb] === -1) playHuman(kb);
      return;
    }
    const dir: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = dir[e.key];
    if (!d) return;
    e.preventDefault();
    setKbOn(true);
    const from = kb !== null ? mid(bn, kb) : [bn / 2, bn / 2];
    if (kb === null) {
      const near = free.slice().sort((a, b) => Math.hypot(mid(bn, a)[0] - from[0], mid(bn, a)[1] - from[1]) - Math.hypot(mid(bn, b)[0] - from[0], mid(bn, b)[1] - from[1]))[0];
      setKb(near);
      return;
    }
    let bestL: number | null = null;
    let bd = Infinity;
    for (const l of free) {
      if (l === kb) continue;
      const [x, y] = mid(bn, l);
      const along = (x - from[0]) * d[0] + (y - from[1]) * d[1];
      if (along <= 0.01) continue;
      const side = Math.abs((x - from[0]) * d[1] - (y - from[1]) * d[0]);
      const sc = along + side * 2;
      if (sc < bd) {
        bd = sc;
        bestL = l;
      }
    }
    if (bestL !== null) setKb(bestL);
  };

  /* ---------------- Hops' hint (Friends here only) ---------------- */
  const canTeach = kind === "2p" && playing && !over;
  const useTeach = () => {
    unlock();
    if (!canTeach || !myTurn) return;
    const g = gameRef.current;
    const id = -1 - teachSeq.current++;
    setTeachBusy(true);
    ask({ id, kind: "teach", state: g }, (r) => {
      setTeachBusy(false);
      if (gameRef.current !== g || !r.advice) return;
      setHint(r.advice.line);
      say("think", u.hint);
      dbSfx.tick();
    });
  };

  /* ---------------- the score page ---------------- */
  useTick(online && view?.status === "playing", 500);
  const rows: Row[] = [];
  const lvOf = (xp: number | undefined) => `Lv ${levelFromXp(xp ?? 0).level}`;
  if (online && view) {
    for (let i = 0; i < view.size; i++) {
      const p = view.seats[i];
      if (!p) {
        rows.push({ name: u.looking, sub: u.another, char: i, score: 0, face: null, active: false, waiting: true });
        continue;
      }
      const fl = !p.bot ? parseFlair(p.hat) : null;
      const active = view.status === "playing" && curPi === i;
      const secs = active && i !== me && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
      rows.push({
        name: i === me ? o.you : p.name,
        sub: `Lv ${p.level ?? 1}`,
        char: i,
        score: boardScores[i] ?? 0,
        face: (k) => (fl ? <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <Face char={i} uid={k} />),
        flag: p.cc && /^[A-Z]{2}$/.test(p.cc) ? p.cc : undefined,
        active,
        note: view.status === "waiting" && i !== me ? u.joined : secs !== null ? u.thinking(`0:${String(secs).padStart(2, "0")}`) : null,
        bubble: bubble?.seat === i ? bubble.text : null,
      });
    }
  } else if (online || finding) {
    rows.push({ name: o.you, sub: profile ? lvOf(profile.xp) : "", char: 0, score: 0, face: (k) => <Face char={0} uid={k} />, active: false });
    for (let i = 1; i < countRef.current; i++) rows.push({ name: u.looking, sub: u.another, char: i, score: 0, face: null, active: false, waiting: true });
  } else {
    for (let i = 0; i < game.players.length; i++) {
      const rv = kind === "play" && i > 0 ? rivals[i - 1] : null;
      rows.push({
        name: nameOf(i),
        sub: kind === "2p" ? "" : i === 0 ? (profile ? lvOf(profile.xp) : "") : rv ? `Lv ${rv.level}` : "",
        char: charOf(i),
        score: boardScores[i] ?? 0,
        face: (k) => (rv ? <FramedAvatar name={rv.name} frame={rv.frame} avatar={rv.avatar} size="sm" /> : <Face char={charOf(i)} uid={k} />),
        flag: rv?.cc,
        active: curPi === i,
        note: kind === "play" && curPi === i && i > 0 ? u.thinking("") .replace(/\s+$/, "") : null,
      });
    }
  }

  const n2 = bn * bn;
  const shownCount = online ? (view?.size ?? countRef.current) : rows.length;
  const titleLine = shownCount === 2 ? u.firstTo(bn, Math.floor(n2 / 2) + 1) : u.players(bn, shownCount);
  const lastBy = online ? (og?.last ? og.last.seat : null) : trail ? trail.pi : null;

  // the result on the score page
  const winScore = over?.winner !== null && over?.winner !== undefined ? (boardScores[over.winner] ?? 0) : Math.max(0, ...boardScores);
  const rest = over?.winner !== null && over?.winner !== undefined ? Math.max(0, ...boardScores.filter((_, i) => i !== over.winner)) : winScore;
  let headline = "";
  if (over) {
    const myIdx = online ? me : 0;
    if (over.result === "draw" || over.winner === null) headline = u.tie(winScore);
    else if (kind !== "2p" && over.winner === myIdx) headline = u.youWin(winScore, rest);
    else headline = u.wins(online ? nameOf(over.winner) : nameOf(over.winner), winScore, rest);
  }
  const myBest = Math.max(best.current[online ? me : 0] ?? 0, 0);

  let line = "";
  let sub = "";
  if (finding || (online && view?.status === "waiting")) {
    line = u.finding;
  } else if (!over && curPi >= 0) {
    const mine = online ? curPi === me : game.players[curPi]?.kind === "human";
    line = kind === "2p" ? t.turnOf(nameOf(curPi)) : mine ? u.yourTurn : t.turnOf(nameOf(curPi));
    sub = [u.boxesLeft(left), lastBy !== null && lastBy !== curPi ? u.drewLast(nameOf(lastBy)) : ""].filter(Boolean).join(" · ");
  }

  const btns: ReactNode[] = [];
  if (over) {
    btns.push(
      <button key="again" type="button" className={`${s.btn} ${s.btnGo}`} onClick={again} data-wide="">
        {online ? o.rematch : kind === "2p" ? cz.play : o.rematch}
      </button>,
    );
    if (kind !== "2p")
      btns.push(
        <button key="new" type="button" className={s.btn} onClick={newOpponent}>
          {u.newOpponent}
        </button>,
      );
    btns.push(
      <button key="menu" type="button" className={s.btn} onClick={toMenu}>
        {cz.menu}
      </button>,
    );
  } else if (finding || (online && view?.status === "waiting")) {
    btns.push(
      <button key="cancel" type="button" className={s.btn} onClick={cancelFind}>
        {o.cancel}
      </button>,
    );
  } else if (kind === "2p" && playing) {
    btns.push(
      <button key="undo" type="button" className={s.btn} onClick={undo} disabled={!undoStack.current.length}>
        <Ico d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11" />
        {u.undo}
      </button>,
    );
  } else if ((online && view?.status === "playing") || (kind === "play" && playing)) {
    btns.push(
      <button key="resign" type="button" className={`${s.btn} ${armed ? s.btnArmed : ""}`} onClick={resign}>
        <Ico d="M5 21V4h11l-2 4 2 4H5" />
        {armed ? `${u.resign}?` : u.resign}
      </button>,
    );
  }

  const trailLines = trail ? trail.lines.filter((l) => bLines[l] >= 0) : [];
  const showGrid = !online || !!og || !!view;
  const modes = useMemo(
    () => [
      { id: "play", label: cz.play },
      { id: "2p", label: u.here },
      ...(!embedded ? [{ id: "online", label: u.online }] : []),
    ],
    [cz.play, u.here, u.online, embedded],
  );
  const youWon = !!over && over.result === "won" && kind !== "2p";

  return (
    <GameShell
      locale={locale}
      room={{
        id: "dotsandboxes",
        title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: true,
        ask: openStart || undefined,
        onPlay: (m) => (m === "2p" ? startFriends() : startMatch()),
        startScreen: (api) => (
          <DotsStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            size={size}
            count={count}
            onSize={pickSize}
            onCount={pickCount}
            onPlay={() => api.play()}
            onFriends={() => api.goTwo?.()}
            onJoined={() => {
              setOver(null);
              setFinding(null);
              setKind("online");
              api.close();
            }}
          />
        ),
      }}
      scene="dotsandboxes"
      modes={modes}
      mode={kind}
      onMode={(m) => (m === "2p" ? startFriends() : m === "play" ? startMatch() : undefined)}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={t.help}
      teach={canTeach ? { onClick: useTeach, disabled: !myTurn, busy: teachBusy } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} plates /> : undefined}
    >
      <div className={s.desk} data-kind={kind}>
        {kind === "2p" && <HopChip className={s.hop} quiet />}
        <div className={s.book}>
          <div className={s.left}>
            <span className={s.kicker}>{over ? u.finalScore : u.score}</span>
            <h3 className={s.headline}>{over ? headline : titleLine}</h3>
            <ol className={s.rows}>
              {rows.map((r, i) => (
                <li key={i} className={s.row} data-active={r.active || undefined} data-waiting={r.waiting || undefined}>
                  {r.active && (
                    <svg className={s.pen} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke={COLORS[r.char % 4]} strokeWidth="2" strokeLinejoin="round" />
                      <path d="M14 7l3 3" stroke={COLORS[r.char % 4]} strokeWidth="2" />
                    </svg>
                  )}
                  <span className={s.rowFace}>{r.face?.("r") ?? <span className={s.empty} aria-hidden="true" />}</span>
                  <span className={s.rowWho}>
                    <span className={s.rowName}>
                      <b>{r.name}</b>
                      {r.flag && <img className={s.flag} src={`/flags/${r.flag.toLowerCase()}.svg`} alt={r.flag} width={18} height={13} loading="lazy" />}
                    </span>
                    {r.sub && <small>{r.sub}</small>}
                    {(over && i === (online ? me : 0) && myBest >= 3 && !r.waiting) || r.note ? (
                      <em className={s.rowNote} style={{ color: COLORS[r.char % 4] }}>
                        {r.note ?? u.chain(myBest)}
                      </em>
                    ) : null}
                  </span>
                  <span className={s.rowScore} style={{ color: r.waiting ? "#5a6478" : COLORS[r.char % 4] }}>
                    {r.waiting ? "?" : r.score}
                  </span>
                  {r.bubble && (
                    <p className={s.bubble} role="status">
                      {r.bubble}
                    </p>
                  )}
                </li>
              ))}
            </ol>
            {/* phones: the players as chips across the top of the pad */}
            <div className={s.chips}>
              {rows.map((r, i) => (
                <div key={i} className={s.chip} data-active={r.active || undefined} style={{ ["--pc" as string]: COLORS[r.char % 4] }}>
                  <span className={s.chipFace}>{r.face?.("c") ?? <span className={s.empty} aria-hidden="true" />}</span>
                  <b>{r.name}</b>
                  {r.flag && <img className={s.flag} src={`/flags/${r.flag.toLowerCase()}.svg`} alt={r.flag} width={16} height={12} loading="lazy" />}
                  <span className={s.chipScore}>{r.waiting ? "?" : r.score}</span>
                  {r.bubble && (
                    <p className={s.bubble} role="status">
                      {r.bubble}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className={s.lineBox}>
              {line && (
                <p className={s.line}>
                  {line}
                  {(finding || (online && view?.status === "waiting")) && (
                    <i className={s.dots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </i>
                  )}
                </p>
              )}
              {sub && <p className={s.sub}>{sub}</p>}
            </div>
            <div className={s.btns}>{btns}</div>
          </div>
          <div className={s.spiral} aria-hidden="true" />
          <div className={s.right}>
            <div className={s.boardBox}>
              <div
                ref={boardRef}
                className={`${s.board} ${myTurn ? s.boardLive : ""}`}
                role="group"
                aria-label={t.board}
                tabIndex={0}
                onKeyDown={onKey}
                onBlur={() => setKbOn(false)}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={() => {
                  pressRef.current = null;
                  setPress(null);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse" && !pressRef.current) setPress(null);
                }}
              >
                {showGrid && (
                  <Board
                    n={bn}
                    lines={bLines}
                    boxes={bBoxes}
                    charOf={charOf}
                    trail={trailLines}
                    hint={hint}
                    preview={myTurn ? press : null}
                    previewChar={myChar}
                    kb={kbOn && myTurn ? kb : null}
                    live={myTurn}
                  />
                )}
              </div>
              {youWon && <span className={s.stamp}>{u.stamp}</span>}
            </div>
          </div>
        </div>
      </div>
    </GameShell>
  );
}

function Ico({ d }: { d: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
