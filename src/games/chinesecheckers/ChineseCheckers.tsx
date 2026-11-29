"use client";

import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import sh from "../shared/shell.module.css";
import { finishVs, readTally, type AnyVsMode, type Tally, type VsMode } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import {
  advance,
  applyMove,
  botMove,
  CAMP_HOLES,
  COUNTS,
  HOLES,
  MARBLES,
  legalMoves,
  neighbours,
  newGame,
  outcome,
  playersFor,
  target,
  teach,
  type Kind,
  type Level,
  type Move,
  type Outcome,
  type Player,
  type Scored,
  type State,
} from "./engine";
import { BH, BW, BoardArt, COLORS, MarbleArt, TAG_SLOTS, holeNear, pctOf, xyOf } from "./Board";
import { ccStrings } from "./strings";
import s from "./chinesecheckers.module.css";

type Phase = "setup" | "play" | "over";
/** The marbles on screen: who's in each hole, and a stable id per marble so it can slide from hole to hole. */
type Shown = { board: number[]; ids: number[] };
type Anim = { id: number; pos: number; k: number; jump: boolean };
type Stats = { jumps: number[]; longest: number[]; moves: number[] };
type Save = { mode: VsMode; count: number; game: State; stats: Stats };
type Hint = Scored & { text: string };
type Trail = { pi: number; char: number; from: number; path: number[] };
/** What the table server sends (tables/src/plugins/chinesecheckers.ts). Seat i is engine player i. */
type OnlineG = {
  camps: number[];
  board: number[];
  cur: number;
  n: number;
  last: { seat: number; from: number; to: number; path: number[]; n: number } | null;
  end: "fill" | "limit" | null;
};
type BotReply = { id: number; move?: Move | null; hint?: Scored | null };

const SAVE = "gl-chinesecheckers-save";
const FAST = "gl-chinesecheckers-fast";
const EMPTY: number[] = new Array(HOLES).fill(-1);
const freshIds = (b: number[]) => b.map((p, h) => (p >= 0 ? h : -1));
const freshStats = (n: number): Stats => ({ jumps: new Array(n).fill(0), longest: new Array(n).fill(0), moves: new Array(n).fill(0) });
const kindFor = (m: AnyVsMode) => (i: number): Kind => (m === "2p" || i === 0 ? "human" : "bot");
/** A move as the table reports it: a single landing next to the start is a step, anything else jumps. */
const asMove = (from: number, to: number, path: number[]): Move => ({
  from,
  to,
  path,
  jumps: path.length === 1 && neighbours(from).includes(path[0]) ? 0 : path.length,
});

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

function pick<V>(l: readonly V[]) {
  return l[Math.floor(Math.random() * l.length)];
}

const homeOf = (board: number[], pi: number, camp: number) =>
  CAMP_HOLES[target(camp)].reduce((a, h) => a + (board[h] === pi ? 1 : 0), 0);

export function ChineseCheckers({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = ccStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setModeState] = useState<AnyVsMode>("easy");
  const [count, setCount] = useState(2);
  const [game, setGameState] = useState<State>(() => newGame(playersFor(2, kindFor("easy"))));
  const [shown, setShownState] = useState<Shown>(() => {
    const b = newGame(playersFor(2, kindFor("easy"))).board;
    return { board: b, ids: freshIds(b) };
  });
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ dx: number; dy: number; over: number } | null>(null);
  const [anim, setAnim] = useState<Anim | null>(null);
  const [trail, setTrail] = useState<Trail | null>(null);
  const [hint, setHint] = useState<Hint | null>(null);
  const [thinking, setThinking] = useState(false);
  const [pending, setPending] = useState(false);
  const [fast, setFast] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.setupTitle);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tally, setTally] = useState<Tally>({ w: 0, l: 0, d: 0 });
  const [end, setEnd] = useState<EndCard | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (r: BotReply) => void>());
  const reqId = useRef(0);
  const teachSeq = useRef(0);
  const timers = useRef<number[]>([]);
  const animTimers = useRef<number[]>([]);

  // the latest values, for timers
  const gameRef = useRef(game);
  const shownRef = useRef(shown);
  const phaseRef = useRef<Phase>("setup");
  const modeRef = useRef<AnyVsMode>("easy");
  const countRef = useRef(2);
  const fastRef = useRef(false);
  const stats = useRef<Stats>(freshStats(2));
  /** Players Hops already warned about (one marble from winning). */
  const warned = useRef(new Set<number>());
  /** Hops just said something worth reading: don't cover it with "… is thinking". */
  const remark = useRef(false);
  const dragRef = useRef<{ from: number; x0: number; y0: number; moved: boolean } | null>(null);

  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setShown = (x: Shown) => {
    shownRef.current = x;
    setShownState(x);
  };
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const setMode = (m: AnyVsMode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
    animTimers.current.forEach((id) => clearTimeout(id));
    animTimers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const level = (): Level => {
    const m = modeRef.current;
    return m === "easy" || m === "medium" || m === "hard" ? m : "medium";
  };

  /** Ask the worker for a bot move or a hint (computed here if workers aren't available). */
  const ask = (req: { id: number; state: State } & ({ kind: "bot"; level: Level } | { kind: "teach" }), cb: (r: BotReply) => void) => {
    const w = worker.current;
    if (!w) {
      window.setTimeout(
        () => cb(req.kind === "bot" ? { id: req.id, move: botMove(req.state, req.level) } : { id: req.id, hint: teach(req.state) }),
        30,
      );
      return;
    }
    waiting.current.set(req.id, cb);
    w.postMessage(req);
  };

  /* ---------------- online table ---------------- */

  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const table = useTable({
    game: "chinesecheckers",
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      countRef.current = 2;
      setCount(2);
      setMode("medium");
      setTally(readTally("chinesecheckers-medium"));
      begin();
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
    game: "chinesecheckers",
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally("chinesecheckers-online"));
    },
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    // Hops says whose turn it is himself, with the pond friends' names
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = view?.you ?? 0;
  /** Online, the board turns so your own camp is at the bottom. */
  const rot = og ? (og.camps[me] ?? 0) : 0;
  const rotRef = useRef(0);
  rotRef.current = rot;
  /** Bots at the table get pond-friend names: the first is Hops, then Pip, Shelly… */
  const oName = (i: number) => {
    if (i === me) return o.you;
    const seats = view?.seats ?? [];
    if (seats[i]?.bot) {
      const k = seats.slice(0, i).filter((p) => p?.bot).length;
      return t.names[1 + (k % 5)];
    }
    return round.nameOf(i);
  };

  const nameOf = (g: State, pi: number) => {
    if (modeRef.current === "online") return oName(pi);
    if (modeRef.current === "2p") return t.player(pi + 1);
    return t.names[g.players[pi].char];
  };

  useEffect(() => {
    setProfile(loadProfile());
    const f = store<boolean>(FAST);
    fastRef.current = !!f;
    setFast(!!f);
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
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally("chinesecheckers-online"));
      setShown({ board: EMPTY, ids: freshIds(EMPTY) });
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.game?.players?.length && sv.game.board?.length === HOLES) {
        countRef.current = sv.count;
        setCount(sv.count);
        setMode(sv.mode);
        setTally(readTally(`chinesecheckers-${sv.mode}`));
        stats.current = sv.stats ?? freshStats(sv.game.players.length);
        setGame(sv.game);
        setShown({ board: sv.game.board, ids: freshIds(sv.game.board) });
        setPhase("play");
        say("happy", t.resume);
        if (sv.game.players[sv.game.cur].kind === "bot") later(() => botTurn(), 700);
      } else setTally(readTally("chinesecheckers-easy"));
    }
    return () => {
      clearTimers();
      worker.current?.terminate();
      worker.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- moving marbles ---------------- */

  const centerOf = (h: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const [px, py] = pctOf(h, rotRef.current);
    return { x: b.left - st.left + px * b.width, y: b.top - st.top + py * b.height };
  };

  /** Slide the marble hole by hole (a hop for each jump). Returns how long it takes, in ms. */
  function animate(m: Move, id: number, char: number): number {
    animTimers.current.forEach((x) => clearTimeout(x));
    animTimers.current = [];
    const step = m.jumps ? (fastRef.current ? 150 : 270) : fastRef.current ? 110 : 190;
    const jump = m.jumps > 0;
    setAnim({ id, pos: m.from, k: -1, jump });
    const at = (fn: () => void, ms: number) => animTimers.current.push(window.setTimeout(fn, ms));
    m.path.forEach((h, k) =>
      at(() => {
        setAnim({ id, pos: h, k, jump });
        sfx.pop(Math.min(9, 2 + k));
        if (jump) haptic(6);
      }, 30 + k * step),
    );
    const total = 30 + m.path.length * step;
    at(() => {
      setAnim(null);
      const pt = centerOf(m.to);
      particles.current?.ripple(pt.x, pt.y, 26, COLORS[char]);
      if (m.jumps >= 3) {
        sfx.cascade(Math.min(12, m.jumps * 2));
        particles.current?.burst(pt.x, pt.y);
      }
    }, total);
    return total;
  }

  /** Hops' running commentary after a move. True if he said something worth leaving up. */
  function narrate(before: State, m: Move, next: State): boolean {
    const pi = before.cur;
    const p = before.players[pi];
    const md = modeRef.current;
    const n = before.players.length;
    // one player away from winning: warn once
    for (let k = 0; k < n; k++) {
      if (warned.current.has(k) || homeOf(next.board, k, next.players[k].camp) < MARBLES - 1) continue;
      warned.current.add(k);
      if (next.players[k].kind === "human" && md !== "2p") say("happy", t.youAlmost);
      else say(next.players[k].char === 1 ? "happy" : "nervous", t.almost(nameOf(next, k)));
      return true;
    }
    if (m.jumps >= 3) {
      if (p.kind === "human" && md !== "2p") say("nervous", t.youChain(m.jumps));
      else say(p.char === 1 ? "happy" : "think", t.chain(nameOf(before, pi), m.jumps));
      return true;
    }
    const skipped = (pi + 1) % n;
    if (next.cur !== skipped && skipped !== pi) {
      say("think", t.passes(nameOf(next, skipped)));
      return true;
    }
    const q = next.players[next.cur];
    if (q.kind === "human") {
      if (md === "2p") say("idle", t.passTo(nameOf(next, next.cur)));
      else say("idle", t.pick);
    }
    return false;
  }

  function commit(g: State, m: Move) {
    if (phaseRef.current !== "play") return;
    const pi = g.cur;
    const g2 = applyMove(g, m);
    const cur = shownRef.current;
    const ids = cur.ids.slice();
    const id = ids[m.from];
    ids[m.to] = id;
    ids[m.from] = -1;
    setShown({ board: g2.board, ids });
    setSel(null);
    setDrag(null);
    setHint(null);
    setTrail({ pi, char: g.players[pi].char, from: m.from, path: m.path });
    const st = stats.current;
    st.moves[pi]++;
    st.jumps[pi] += m.jumps;
    st.longest[pi] = Math.max(st.longest[pi], m.jumps);
    const dur = animate(m, id, g.players[pi].char);
    const out = outcome(g2);
    if (out) {
      setGame(g2);
      setPhase("over");
      store(SAVE, null);
      later(() => finish(g2, out), dur + 200);
      return;
    }
    const g3 = advance(g2);
    setGame(g3);
    store<Save>(SAVE, { mode: modeRef.current as VsMode, count: countRef.current, game: g3, stats: st });
    remark.current = narrate(g, m, g3);
    if (g3.players[g3.cur].kind === "bot") later(() => botTurn(), dur + (fastRef.current ? 90 : 360));
  }

  function botTurn() {
    const g = gameRef.current;
    if (phaseRef.current !== "play") return;
    const p = g.players[g.cur];
    if (p.kind !== "bot") return;
    const id = ++reqId.current;
    setThinking(true);
    if (!remark.current) say(p.char === 1 ? "think" : "idle", t.thinking(nameOf(g, g.cur)));
    remark.current = false;
    const started = Date.now();
    ask({ id, kind: "bot", state: g, level: level() }, (r) => {
      if (id !== reqId.current) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          const mv = r.move;
          if (mv) commit(g, mv);
          else {
            const g2 = advance(g);
            setGame(g2);
            if (g2.players[g2.cur].kind === "bot") later(() => botTurn(), 300);
          }
        },
        Math.max(0, (fastRef.current ? 60 : 300) - (Date.now() - started)),
      );
    });
  }

  function finish(g: State, out: NonNullable<Outcome>) {
    const m = modeRef.current;
    const w = out.winner;
    const youWon = m === "2p" || w === 0;
    const result: "won" | "lost" = youWon ? "won" : "lost";
    const r = finishVs("chinesecheckers", m, result, null);
    setProfile(r.profile);
    setTally(r.tally);
    const winName = nameOf(g, w);
    if (youWon) {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say(m === "2p" ? "win" : "lost", m === "2p" ? t.wins(winName) : pick(v.hop.lost));
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
      const hops = g.players[w].char === 1;
      say(hops ? "win" : "think", hops ? pick(v.hop.win) : t.wins(winName));
    }
    if (out.reason === "limit") say("think", t.limit(winName));
    const who = m === "2p" ? w : 0;
    // stars: how close the best rival came
    const rivals = Math.max(0, ...g.players.map((p, i) => (i === w ? 0 : homeOf(g.board, i, p.camp))));
    const stars = rivals <= 3 ? 3 : rivals <= 7 ? 2 : 1;
    const st = stats.current;
    later(
      () =>
        setEnd({
          result,
          title: m === "2p" ? t.wins(winName) : youWon ? v.youWin : t.wins(winName),
          body: out.reason === "limit" ? t.limit(winName) : youWon ? (m === "2p" ? undefined : v.winBody) : v.loseBody,
          stars: m === "2p" ? undefined : youWon ? stars : 0,
          cells: [
            { label: t.moves, value: String(st.moves[who] ?? 0) },
            { label: t.jumps, value: String(st.jumps[who] ?? 0) },
            { label: t.longest, value: String(st.longest[who] ?? 0) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: begin },
          secondary: { label: t.changePlayers, onClick: () => toSetup(m) },
        }),
      1300,
    );
  }

  /** Back to the "who's playing" card for a mode. */
  const toSetup = (m: AnyVsMode) => {
    clearTimers();
    reqId.current++;
    setMode(m);
    setTally(readTally(`chinesecheckers-${m}`));
    setEnd(null);
    setAnim(null);
    setSel(null);
    setHint(null);
    setTrail(null);
    setThinking(false);
    setPending(false);
    store(SAVE, null);
    if (m === "online") {
      setShown({ board: EMPTY, ids: freshIds(EMPTY) });
      setPhase("setup");
      say("idle", o.pickTitle);
      return;
    }
    const g = newGame(playersFor(countRef.current, kindFor(m)));
    setGame(g);
    setShown({ board: g.board, ids: freshIds(g.board) });
    setPhase("setup");
    say("idle", t.setupTitle);
  };

  const pickCount = (n: number) => {
    countRef.current = n;
    setCount(n);
    sfx.tap();
    const g = newGame(playersFor(n, kindFor(modeRef.current)));
    setGame(g);
    setShown({ board: g.board, ids: freshIds(g.board) });
  };

  function begin() {
    unlock();
    clearTimers();
    reqId.current++;
    const n = countRef.current;
    const g = newGame(playersFor(n, kindFor(modeRef.current)));
    stats.current = freshStats(n);
    warned.current = new Set();
    remark.current = false;
    setEnd(null);
    setTrail(null);
    setSel(null);
    setHint(null);
    setAnim(null);
    setThinking(false);
    setShown({ board: g.board, ids: freshIds(g.board) });
    setGame(g);
    setPhase("play");
    sfx.flag();
    store<Save>(SAVE, { mode: modeRef.current as VsMode, count: n, game: g, stats: stats.current });
    say("idle", modeRef.current === "2p" ? t.passTo(nameOf(g, 0)) : t.pick);
  }

  /* ---------------- online: follow the table ---------------- */

  /** The table move the board shows: "round:n". */
  const oSeen = useRef<{ round: number; n: number } | null>(null);
  useEffect(() => {
    if (!online) {
      oSeen.current = null;
      return;
    }
    if (!og || !view) {
      if (oSeen.current) {
        oSeen.current = null;
        setShown({ board: EMPTY, ids: freshIds(EMPTY) });
        setTrail(null);
        setSel(null);
        setPending(false);
      }
      return;
    }
    const prev = oSeen.current;
    const same = !!prev && prev.round === view.round;
    const sayTurn = () => {
      if (view.status !== "playing") return;
      if (og.cur === me) say("idle", t.pick);
      else say("think", o.theirTurn(oName(og.cur)));
    };
    const resync = () => {
      oSeen.current = { round: view.round, n: og.n };
      animTimers.current.forEach((x) => clearTimeout(x));
      setAnim(null);
      setShown({ board: og.board, ids: freshIds(og.board) });
      const L = og.last;
      setTrail(L && og.n ? { pi: L.seat, char: L.seat, from: L.from, path: L.path } : null);
      setSel(null);
      setPending(false);
      if (og.n === 0 && view.status === "playing") {
        sfx.flag();
        say("idle", t.onlineStart);
      } else sayTurn();
    };
    if (same && prev.n === og.n) {
      // our own move came back from the table
      setPending(false);
      if (shownRef.current.board.join() !== og.board.join()) resync();
      else if (view.status === "playing" && og.cur !== me && !(og.last && og.last.path.length >= 3)) say("think", o.theirTurn(oName(og.cur)));
      return;
    }
    const L = og.last;
    if (same && og.n === prev.n + 1 && L && L.n === og.n) {
      const cur = shownRef.current;
      const b = cur.board.slice();
      b[L.to] = b[L.from];
      b[L.from] = -1;
      if (b.join() === og.board.join()) {
        oSeen.current = { round: view.round, n: og.n };
        const ids = cur.ids.slice();
        const id = ids[L.from];
        ids[L.to] = id;
        ids[L.from] = -1;
        setShown({ board: b, ids });
        setSel(null);
        setHint(null);
        setTrail({ pi: L.seat, char: L.seat, from: L.from, path: L.path });
        const mv = asMove(L.from, L.to, L.path);
        animate(mv, id, L.seat);
        if (mv.jumps >= 3) say(L.seat === me ? "nervous" : "think", L.seat === me ? t.youChain(mv.jumps) : t.chain(oName(L.seat), mv.jumps));
        else sayTurn();
        return;
      }
    }
    resync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round, !!og, view?.status]);

  // a player left mid-game and Hops took their seat: say so
  const bots = view ? view.seats.map((p) => !!p?.bot) : [];
  const botsSeen = useRef("");
  useEffect(() => {
    if (!online || !view) return;
    const key = `${view.round}:${bots.join()}`;
    const before = botsSeen.current;
    botsSeen.current = key;
    if (view.status !== "playing" || !before.startsWith(`${view.round}:`)) return;
    const was = before.slice(before.indexOf(":") + 1).split(",");
    const i = bots.findIndex((b, k) => b && was[k] === "false");
    if (i >= 0) say("happy", t.onlineHopTakes(view.seats[i]?.name ?? ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, bots.join()]);

  /* ---------------- input ---------------- */

  const oPlayers: Player[] = useMemo(
    () => (og ? og.camps.map((camp, i) => ({ camp, kind: "human" as const, char: i })) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [og?.camps.join()],
  );
  const players = online ? oPlayers : game.players;
  const curPi = online
    ? og && view?.status === "playing"
      ? og.cur
      : -1
    : phase === "play"
      ? game.cur
      : -1;
  const myTurn = online
    ? !!og && round.myTurn && og.cur === me && !pending
    : phase === "play" && !thinking && game.players[game.cur]?.kind === "human";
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

  const playHuman = (m: Move) => {
    unlock();
    if (!online) {
      commit(gameRef.current, m);
      return;
    }
    if (!og || !view) return;
    table.send({ t: "move", m: { from: m.from, to: m.to } });
    // show it straight away; the table's answer confirms it
    const cur = shownRef.current;
    const b = cur.board.slice();
    const ids = cur.ids.slice();
    const id = ids[m.from];
    b[m.to] = b[m.from];
    b[m.from] = -1;
    ids[m.to] = id;
    ids[m.from] = -1;
    oSeen.current = { round: view.round, n: og.n + 1 };
    setPending(true);
    setShown({ board: b, ids });
    setSel(null);
    setDrag(null);
    setTrail({ pi: me, char: me, from: m.from, path: m.path });
    animate(m, id, me);
    if (m.jumps >= 3) say("nervous", t.youChain(m.jumps));
  };

  const choose = (h: number): boolean => {
    unlock();
    if (!myTurn || h < 0 || !inputState) return false;
    if (sel !== null) {
      const m = dests.find((x) => x.to === h);
      if (m) {
        playHuman(m);
        return false;
      }
    }
    if (shown.board[h] === inputState.cur) {
      if (movable.has(h)) {
        if (sel !== h) sfx.tap();
        setSel(h);
        return true;
      }
      setSel(null);
      say("think", t.cantMove);
      sfx.unflag();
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
    if (e.button !== 0) return;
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
    if (!d) return;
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

  // Escape lets go of the picked marble
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------------- Teach me ---------------- */

  const showHint = (sc: Scored) => {
    const tt = t.teach;
    const r = Math.max(1, sc.rows);
    const text =
      sc.reason === "win"
        ? tt.win
        : sc.reason === "enter"
          ? tt.enter
          : sc.reason === "chain"
            ? tt.chain(sc.move.jumps, r)
            : sc.reason === "jump"
              ? tt.jump(r)
              : sc.reason === "deeper"
                ? tt.deeper
                : sc.reason === "straggler"
                  ? tt.straggler(r)
                  : sc.reason === "ladder"
                    ? tt.ladder
                    : sc.reason === "step"
                      ? tt.step(r)
                      : sc.reason === "only"
                        ? tt.only
                        : tt.sideways;
    setHint({ ...sc, text });
    setSel(sc.move.from);
    say("think", text);
    sfx.flag();
  };
  const useTeach = () => {
    unlock();
    if (online || !myTurn) return;
    const g = gameRef.current;
    const id = -1 - teachSeq.current++;
    ask({ id, kind: "teach", state: g }, (r) => {
      if (gameRef.current !== g || !r.hint) return;
      showHint(r.hint);
    });
  };

  const toggleFast = () => {
    const f = !fastRef.current;
    fastRef.current = f;
    setFast(f);
    store(FAST, f);
  };

  /* ---------------- drawing ---------------- */

  const modes: { id: AnyVsMode; label: string }[] = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    { id: "2p", label: t.friends },
    ...(onlineMode(table, embedded, "online", o.online) as { id: AnyVsMode; label: string }[]),
  ];

  const owners = [-1, -1, -1, -1, -1, -1];
  players.forEach((p) => (owners[p.camp] = p.char));
  // online: each seat's marble and how many of its marbles are home, on its plate
  const plateMarble = (seat: number) => (
    <span className={s.plateMarble}>
      <MarbleArt char={seat} />
    </span>
  );
  const plateHome = (seat: number) => (og ? `${t.home} ${homeOf(shown.board, seat, og.camps[seat] ?? 0)}/${MARBLES}` : null);
  const charOf = (pi: number) => players[pi]?.char ?? pi;
  const nameFor = (pi: number) => (online ? oName(pi) : nameOf(game, pi));

  const turnLabel =
    curPi < 0
      ? "—"
      : online
        ? curPi === me
          ? v.yourTurn
          : o.theirTurn(oName(curPi))
        : mode === "2p"
          ? t.turnOf(nameFor(curPi))
          : players[curPi]?.kind === "human"
            ? v.yourTurn
            : t.turnOf(nameFor(curPi));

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
  const dragPath = drag && sel !== null ? dests.find((m) => m.to === drag.over) : undefined;
  const hintMove = hint?.move;
  const stepMs = fast ? 150 : 270;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "chinesecheckers",
        title: gameName("chinesecheckers", locale),
        board: true,
        options: online
          ? undefined
          : [{ label: ROOM_STRINGS[locale].players, items: COUNTS.map((n) => ({ id: String(n), label: String(n) })), value: String(count), onPick: (id) => pickCount(Number(id)) }],
        onPlay: online
          ? undefined
          : (md) => {
              toSetup(md as AnyVsMode);
              begin();
            },
        inPlay: !online && phase === "play",
        ask: !online && phase === "setup",
      }}
      scene="sudoku"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        toSetup(m as AnyVsMode);
      }}
      stats={online ? null : (
        <>
          <span className={sh.turn}>
            <span
              className={sh.turnDot}
              style={{ background: curPi >= 0 ? COLORS[charOf(curPi)] : "var(--surface-raised)" }}
            />
            {turnLabel}
          </span>
          {mode !== "2p" && (
            <Stat label={`${v.wins} / ${v.losses}`}>
              <span className={sh.score3}>
                <b>{tally.w}</b>–<b>{tally.l}</b>
              </span>
            </Stat>
          )}
        </>
      )}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={online ? null : (hint?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !myTurn } : null}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={COLORS} plates />
        ) : (
          <div className={sh.controls}>
            <button data-newgame type="button" className={sh.btn} onClick={() => toSetup(mode)}>
              {c.newGame}
            </button>
            <button type="button" className={`${sh.btn} ${fast ? s.fastOn : ""}`} aria-pressed={fast} onClick={toggleFast}>
              <span aria-hidden="true">⏩</span> {t.fast}
            </button>
          </div>
        )
      }
      overlay={
        online ? (
          end ? null : (
            <OnlineOverlay table={table} locale={locale} game="chinesecheckers" />
          )
        ) : null
      }
    >
      <div className={`${s.wrap} ${og ? s.withPlates : ""}`}>
        <PlateStack
          on={!!og}
          top={<SeatPlates className={s.plates} table={table} locale={locale} colors={COLORS} who="them" piece={plateMarble} stat={plateHome} />}
          bottom={<SeatPlates className={s.plates} table={table} locale={locale} colors={COLORS} who="me" piece={plateMarble} stat={plateHome} />}
        >
        <div
          ref={boardRef}
          className={s.board}
          role="group"
          aria-label={t.board}
          style={{ "--step": `${stepMs}ms` } as CSSProperties}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            dragRef.current = null;
            setDrag(null);
          }}
        >
          <div className={s.art}>
            <BoardArt rot={rot} owners={owners} />
          </div>
          {/* the sponsor's logo in the middle of the star, under the marbles */}
          <svg className={s.trails} viewBox={`${-BW / 2} ${-BH / 2} ${BW} ${BH}`} aria-hidden="true">
            {trail && (
              <g className={s.trail} key={`${trail.from}-${trail.path.join()}`}>
                <polyline points={line([trail.from, ...trail.path])} stroke={COLORS[trail.char]} />
                <circle cx={xyOf(trail.from, rot)[0]} cy={xyOf(trail.from, rot)[1]} r={0.36} stroke={COLORS[trail.char]} />
              </g>
            )}
            {hintMove && <polyline className={s.hintLine} points={line([hintMove.from, ...hintMove.path])} />}
            {dragPath && <polyline className={s.dragLine} points={line([dragPath.from, ...dragPath.path])} />}
          </svg>
          {/* the players around the star: who they are, how many marbles are home, whose turn it is */}
          {players.map((p, i) => {
            const d = (p.camp - rot + 6) % 6;
            const [x, y] = TAG_SLOTS[d];
            const home = homeOf(shown.board, i, p.camp);
            return (
              <div
                key={`tag${i}`}
                className={`${s.tag} ${curPi === i ? s.tagOn : ""} ${nameFor(i).length > 7 ? s.tagLong : ""}`}
                style={
                  {
                    left: `${((x + BW / 2) / BW) * 100}%`,
                    top: `${((y + BH / 2) / BH) * 100}%`,
                    "--pc": COLORS[p.char],
                  } as CSSProperties
                }
              >
                <span className={s.tagAva}>
                  <MarbleArt char={p.char} />
                </span>
                <b>{nameFor(i)}</b>
                <small>
                  {home}/{MARBLES}
                </small>
              </div>
            );
          })}
          {dests.map((m) => (
            <span
              key={`d${m.to}`}
              className={`${m.jumps ? s.destJump : s.dest} ${hint && hint.move.to === m.to && hint.move.from === m.from ? s.destHint : ""}`}
              style={P(m.to)}
              data-hole={m.to}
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
              myTurn && sel === null && movable.has(h) ? s.movable : "",
              hint && hint.move.from === h && !moving ? s.hinted : "",
            ].join(" ");
            return (
              <span
                key={id}
                className={cls}
                style={
                  {
                    ...P(at),
                    "--dx": `${dragging ? drag.dx : 0}px`,
                    "--dy": `${dragging ? drag.dy : 0}px`,
                  } as CSSProperties
                }
              >
                <span key={moving && anim.jump ? anim.k : "still"} className={moving && anim.jump && anim.k >= 0 ? s.hop : s.rest}>
                  <MarbleArt char={charOf(p)} />
                </span>
              </span>
            );
          })}
          {/* keyboard: the marbles you can move and, once one is picked, the holes it can reach */}
          {myTurn &&
            (sel === null ? [...movable] : [sel, ...dests.map((m) => m.to)]).map((h) => (
              <button
                key={`k${h}`}
                type="button"
                className={s.key}
                style={P(h)}
                data-hole={h}
                aria-label={shown.board[h] >= 0 ? t.marble(nameFor(shown.board[h])) : t.hole}
                aria-pressed={sel === h ? true : undefined}
                onClick={(e) => {
                  // pointer input is handled on the board; this is for keyboard players
                  if (e.detail === 0) choose(h);
                }}
              />
            ))}
        </div>
        </PlateStack>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
