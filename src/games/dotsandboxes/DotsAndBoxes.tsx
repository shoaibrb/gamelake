"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { SponsorBoardMark } from "../shared/SponsorMark";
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
  advise,
  botLine,
  geo,
  isOver,
  lineBetween,
  newGame,
  play,
  safeCount,
  scores,
  SIZES,
  thirdSides,
  winners,
  type Advice,
  type Kind,
  type Level,
  type Player,
  type Size,
  type State,
} from "./engine";
import { Board, COLORS, Face } from "./Board";
import { dbStrings } from "./strings";
import s from "./dotsandboxes.module.css";

type Phase = "setup" | "play" | "over";
type Hint = Advice & { text: string };
/** Lines drawn in the current (or last) turn, by player `pi`. */
type Trail = { pi: number; lines: number[] };
type Stats = { best: number[]; run: number[] };
type Save = { mode: VsMode; count: number; size: Size; game: State; stats: Stats };
type Setup = { size: Size; count: number };
/** What the table server sends (tables/src/plugins/dotsandboxes.ts). Seat i is engine player i. */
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

const ID = "dotsandboxes";
const SAVE = "gl-dotsandboxes-save";
const FAST = "gl-dotsandboxes-fast";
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

function pick<V>(l: readonly V[]) {
  return l[Math.floor(Math.random() * l.length)];
}

const kindFor = (m: AnyVsMode) => (i: number): Kind => (m === "2p" || i === 0 ? "human" : "bot");
const playersFor = (n: number, m: AnyVsMode): Player[] => Array.from({ length: n }, (_, i) => ({ kind: kindFor(m)(i), char: i }));
const freshStats = (n: number): Stats => ({ best: new Array(n).fill(0), run: new Array(n).fill(0) });
const isSize = (x: unknown): x is Size => x === 3 || x === 5 || x === 7;

/** Distance from point (x, y) to the segment of line l, in box units. */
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
/** The free line nearest to (x, y), if the point is close enough to count as on it. */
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

export function DotsAndBoxes({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const t = dbStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setModeState] = useState<AnyVsMode>("easy");
  const [count, setCount] = useState(2);
  const [size, setSize] = useState<Size>(5);
  const [game, setGameState] = useState<State>(() => newGame(5, playersFor(2, "easy")));
  const [phase, setPhaseState] = useState<Phase>("setup");
  const [trail, setTrailState] = useState<Trail | null>(null);
  const [hint, setHint] = useState<Hint | null>(null);
  const [thinking, setThinking] = useState(false);
  const [teachBusy, setTeachBusy] = useState(false);
  const [press, setPress] = useState<number | null>(null);
  const [kb, setKb] = useState<number | null>(null);
  const [kbOn, setKbOn] = useState(false);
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

  // the latest values, for timers
  const gameRef = useRef(game);
  const phaseRef = useRef<Phase>("setup");
  const modeRef = useRef<AnyVsMode>("easy");
  const countRef = useRef(2);
  const sizeRef = useRef<Size>(5);
  const fastRef = useRef(false);
  const trailRef = useRef<Trail | null>(null);
  const stats = useRef<Stats>(freshStats(2));
  /** Hops already said there are no safe lines left. */
  const saidNoSafe = useRef(false);
  /** Hops just said something worth reading: don't cover it with "… is thinking". */
  const remark = useRef(false);
  const pressRef = useRef<{ x0: number; y0: number; dot: [number, number] | null; drag: boolean } | null>(null);

  const setGame = (g: State) => {
    gameRef.current = g;
    setGameState(g);
  };
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const setMode = (m: AnyVsMode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const setTrail = (x: Trail | null) => {
    trailRef.current = x;
    setTrailState(x);
  };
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

  const level = (): Level => {
    const m = modeRef.current;
    return m === "easy" || m === "medium" || m === "hard" ? m : "medium";
  };

  /** Ask the worker for a bot line or a hint (worked out here if workers aren't available). */
  const ask = (req: { id: number; state: State } & ({ kind: "bot"; level: Level } | { kind: "teach" }), cb: (r: BotReply) => void) => {
    const w = worker.current;
    if (!w) {
      window.setTimeout(
        () => cb(req.kind === "bot" ? { id: req.id, line: botLine(req.state, req.level) } : { id: req.id, advice: advise(req.state) }),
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
    game: ID,
    locale,
    // quick match found nobody: a normal Medium game against Hops
    onNoOpponent: () => {
      countRef.current = 2;
      setCount(2);
      setMode("medium");
      setTally(readTally(`${ID}-medium`));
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
    game: ID,
    active: online,
    profile,
    setProfile: (p) => {
      setProfile(p);
      setTally(readTally(`${ID}-online`));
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
  /** Bots at the table get pond-friend names: the first is Hops, then Pip, Shelly. */
  const oName = (i: number) => {
    if (i === me) return o.you;
    const seats = view?.seats ?? [];
    if (seats[i]?.bot) {
      const k = seats.slice(0, i).filter((p) => p?.bot).length;
      return t.names[1 + (k % 3)];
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
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      setTally(readTally(`${ID}-online`));
      say("idle", o.pickTitle);
      void table.join(code.toUpperCase());
    } else {
      const sv = store<Save>(SAVE);
      if (sv && sv.game?.players?.length && isSize(sv.size) && sv.game.lines?.length === geo(sv.size).L && !isOver(sv.game)) {
        countRef.current = sv.count;
        setCount(sv.count);
        sizeRef.current = sv.size;
        setSize(sv.size);
        setMode(sv.mode);
        setTally(readTally(`${ID}-${sv.mode}`));
        stats.current = sv.stats ?? freshStats(sv.game.players.length);
        setGame(sv.game);
        setPhase("play");
        saidNoSafe.current = safeCount(sv.game) === 0;
        say("happy", t.resume);
        remark.current = true;
        if (sv.game.players[sv.game.cur].kind === "bot") later(() => botTurn(), 800);
      } else {
        setTally(readTally(`${ID}-easy`));
        setGame(newGame(sizeRef.current, playersFor(countRef.current, "easy")));
        say("idle", t.setupTitle);
      }
    }
    return () => {
      clearTimers();
      worker.current?.terminate();
      worker.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- drawing lines ---------------- */

  /** Where a board point is on the stage, for particles. */
  const stageXY = (n: number, x: number, y: number) => {
    const b = boardRef.current?.getBoundingClientRect();
    const st = stage.current?.getBoundingClientRect();
    if (!b || !st) return { x: 0, y: 0 };
    const u = b.width / (n + 1);
    return { x: b.left - st.left + (x + 0.5) * u, y: b.top - st.top + (y + 0.5) * u };
  };

  /** Sound and sparkle for a line and the boxes it closes. `chain`: boxes this player has closed this turn so far. */
  function effects(n: number, line: number, claimed: number[], char: number, chain: number, mine: boolean) {
    const [mx, my] = mid(n, line);
    const pt = stageXY(n, mx, my);
    particles.current?.ripple(pt.x, pt.y, 10, COLORS[char % 4]);
    sfx.snap();
    if (mine) haptic(6);
    if (!claimed.length) return;
    // calm effects: a soft ring per box, and one splash when a run reaches five boxes
    claimed.forEach((b) => {
      const p = stageXY(n, (b % n) + 0.5, Math.floor(b / n) + 0.5);
      particles.current?.ripple(p.x, p.y, 16, COLORS[char % 4]);
    });
    if (chain < 5 && chain + claimed.length >= 5) {
      const b = claimed[claimed.length - 1];
      const p = stageXY(n, (b % n) + 0.5, Math.floor(b / n) + 0.5);
      particles.current?.burst(p.x, p.y);
    }
    sfx.pop(Math.min(9, 2 + chain));
    if (chain + claimed.length >= 3) sfx.cascade(Math.min(10, chain + claimed.length));
    if (mine) haptic([12, 30, 12]);
  }

  /** Follow the turn's lines for the highlight. */
  const extendTrail = (pi: number, line: number) => {
    const tr = trailRef.current;
    setTrail(tr && tr.pi === pi && tr.lines.length < 60 ? { pi, lines: [...tr.lines, line] } : { pi, lines: [line] });
  };

  function commit(g: State, line: number) {
    if (phaseRef.current !== "play") return;
    const pi = g.cur;
    const safeBefore = safeCount(g);
    const gives = thirdSides(g, line);
    const r = play(g, line);
    if (!r) return;
    const g2 = r.state;
    const st = stats.current;
    const runBefore = st.run[pi];
    // a new turn starts a new trail
    if (trailRef.current?.pi !== pi || runBefore === 0) setTrail({ pi, lines: [line] });
    else extendTrail(pi, line);
    setHint(null);
    setPress(null);
    const p = g.players[pi];
    effects(g.n, line, r.claimed, p.char, runBefore, p.kind === "human");
    st.run[pi] += r.claimed.length;
    if (!r.claimed.length) {
      st.best[pi] = Math.max(st.best[pi], st.run[pi]);
      st.run[pi] = 0;
    }
    if (isOver(g2)) {
      st.best[pi] = Math.max(st.best[pi], st.run[pi]);
      setGame(g2);
      setPhase("over");
      store(SAVE, null);
      later(() => finish(g2), 650);
      return;
    }
    setGame(g2);
    store<Save>(SAVE, { mode: modeRef.current as VsMode, count: countRef.current, size: sizeRef.current, game: g2, stats: st });
    remark.current = narrate(g, r.claimed, g2, safeBefore, gives, runBefore);
    const next = g2.players[g2.cur];
    if (next.kind === "bot") later(() => botTurn(), r.claimed.length ? (fastRef.current ? 140 : 420) : fastRef.current ? 180 : 520);
  }

  /** Hops' running commentary after a line. True if he said something worth leaving up. */
  function narrate(before: State, claimed: number[], next: State, safeBefore: number, gives: number[], runBefore: number): boolean {
    const pi = before.cur;
    const p = before.players[pi];
    const md = modeRef.current;
    const human = p.kind === "human";
    const q = next.players[next.cur];
    const run = runBefore + claimed.length;
    // took boxes, then handed two back on purpose: double-dealing
    if (!claimed.length && runBefore > 0 && gives.length && safeBefore === 0) {
      if (human && md !== "2p") say("happy", t.youDealt);
      else if (q.kind === "human" && md !== "2p") say(p.char === 1 ? "happy" : "think", t.dealt(nameOf(before, pi)));
      else say("think", t.dealt(nameOf(before, pi)));
      return true;
    }
    // a third side while safe lines were still around
    if (!claimed.length && gives.length && safeBefore > 0) {
      if (human) say(md === "2p" ? "think" : "nervous", t.thirdSide);
      else if (q.kind === "human") say("happy", md === "2p" ? t.thirdSide : t.gave(nameOf(before, pi)));
      else say("think", t.thirdSide);
      return true;
    }
    if (!saidNoSafe.current && safeCount(next) === 0 && !claimed.length) {
      saidNoSafe.current = true;
      say("think", t.noSafe);
      return true;
    }
    // the end of a big turn
    if (!claimed.length && runBefore >= 3) {
      if (human && md !== "2p") say("nervous", t.youTook(runBefore));
      else say(p.char === 1 && md !== "2p" ? "happy" : "think", t.took(nameOf(before, pi), runBefore));
      return true;
    }
    if (claimed.length && q.kind === "human") {
      if (md === "2p") say("happy", t.againName(nameOf(next, next.cur)));
      else say(run >= 3 ? "nervous" : "happy", run >= 3 ? t.youTook(run) : t.again);
      return true;
    }
    if (q.kind === "human") {
      if (md === "2p") say("idle", t.passTo(nameOf(next, next.cur)));
      else say("idle", t.pick);
      return false;
    }
    // the next player is Hops or a friend: say so straight away
    say(q.char === 1 ? "think" : "idle", t.thinking(nameOf(next, next.cur)));
    return true;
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
          if (typeof r.line === "number") commit(g, r.line);
        },
        Math.max(0, (fastRef.current ? 40 : 160) - (Date.now() - started)),
      );
    });
  }

  function finish(g: State) {
    const m = modeRef.current;
    const w = winners(g) ?? [];
    const sc = scores(g);
    const tie = w.length > 1;
    const youWon = m === "2p" ? !tie : w.length === 1 && w[0] === 0;
    const draw = m === "2p" ? tie : tie && w.includes(0);
    const result: "won" | "lost" | "draw" = draw ? "draw" : youWon ? "won" : "lost";
    const r = finishVs(ID, m, result, null);
    setProfile(r.profile);
    setTally(r.tally);
    const winName = w.length ? nameOf(g, w[0]) : "";
    if (result === "won") {
      later(() => {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
      }, 300);
      say(m === "2p" ? "win" : "lost", m === "2p" ? t.wins(winName) : pick(v.hop.lost));
    } else if (result === "draw") {
      sfx.flag();
      say("think", t.tie);
    } else {
      sfx.boom();
      haptic([60, 40, 120]);
      const hops = g.players[w[0]]?.char === 1;
      say(hops ? "win" : "think", hops ? pick(v.hop.win) : t.wins(winName));
    }
    const who = m === "2p" ? (w[0] ?? 0) : 0;
    const rival = Math.max(0, ...sc.filter((_, i) => i !== who));
    const margin = sc[who] - rival;
    const B = g.n * g.n;
    const stars = margin >= Math.ceil(B * 0.3) ? 3 : margin >= Math.ceil(B * 0.1) ? 2 : 1;
    const st = stats.current;
    later(
      () =>
        setEnd({
          result,
          title: m === "2p" ? (tie ? t.tie : t.wins(winName)) : result === "won" ? v.youWin : result === "draw" ? t.tie : t.wins(winName),
          body: result === "won" ? (m === "2p" ? undefined : v.winBody) : result === "draw" ? v.drawBody : v.loseBody,
          stars: m === "2p" ? undefined : result === "won" ? stars : 0,
          cells: [
            { label: t.boxes, value: `${sc[who]}–${rival}` },
            { label: t.bestTurn, value: String(st.best[who] ?? 0) },
            m === "2p" ? { label: t.grid, value: `${g.n}×${g.n}` } : { label: v.wins, value: String(r.tally.w) },
          ],
          xp: r.xp,
          hats: r.hats,
          leveled: r.leveled,
          primary: { label: c.playAgain, onClick: begin },
          secondary: { label: t.changePlayers, onClick: () => toSetup(m) },
        }),
      1200,
    );
  }

  /** Back to the setup card for a mode. */
  const toSetup = (m: AnyVsMode) => {
    clearTimers();
    reqId.current++;
    setMode(m);
    setTally(readTally(`${ID}-${m}`));
    setEnd(null);
    setHint(null);
    setTrail(null);
    setPress(null);
    setThinking(false);
    store(SAVE, null);
    setGame(newGame(sizeRef.current, playersFor(countRef.current, m)));
    setPhase("setup");
    say("idle", m === "online" ? o.pickTitle : t.setupTitle);
  };

  const remember = () => store<Setup>(SETUP, { size: sizeRef.current, count: countRef.current });
  const pickCount = (n: number) => {
    countRef.current = n;
    setCount(n);
    sfx.tap();
    remember();
  };
  const pickSize = (n: Size) => {
    sizeRef.current = n;
    setSize(n);
    sfx.tap();
    remember();
    setGame(newGame(n, playersFor(countRef.current, modeRef.current)));
  };

  function begin() {
    unlock();
    clearTimers();
    reqId.current++;
    const n = countRef.current;
    const g = newGame(sizeRef.current, playersFor(n, modeRef.current));
    stats.current = freshStats(n);
    saidNoSafe.current = false;
    remark.current = false;
    setEnd(null);
    setTrail(null);
    setHint(null);
    setPress(null);
    setThinking(false);
    setGame(g);
    setPhase("play");
    sfx.flag();
    store<Save>(SAVE, { mode: modeRef.current as VsMode, count: n, size: sizeRef.current, game: g, stats: stats.current });
    say("idle", modeRef.current === "2p" ? t.passTo(nameOf(g, 0)) : t.pick);
  }

  /* ---------------- online: follow the table ---------------- */

  /** The line this browser just sent, shown until the table answers. */
  const [pending, setPending] = useState<number | null>(null);
  // if the table never answers (a move it refused), free the board again
  useEffect(() => {
    if (pending === null) return;
    const id = window.setTimeout(() => setPending(null), 3000);
    return () => window.clearTimeout(id);
  }, [pending]);
  const oSeen = useRef<{ round: number; n: number } | null>(null);
  const oLast = useRef<OnlineG["last"]>(null);
  useEffect(() => {
    if (!online) {
      oSeen.current = null;
      return;
    }
    if (!og || !view) {
      if (oSeen.current) {
        oSeen.current = null;
        setTrail(null);
        setPending(null);
      }
      return;
    }
    const prev = oSeen.current;
    const same = !!prev && prev.round === view.round;
    if (same && prev.n === og.n) return;
    oSeen.current = { round: view.round, n: og.n };
    setPending(null);
    const playing = view.status === "playing";
    const sayTurn = () => {
      if (!playing) return;
      if (og.cur === me) say("idle", t.pick);
      else say("think", o.theirTurn(oName(og.cur)));
    };
    const L = og.last;
    const prevL = oLast.current;
    oLast.current = L;
    if (!same || !L || og.n !== prev.n + 1 || L.n !== og.n) {
      // a new round, or (re)joining: just show it
      setTrail(L && og.n ? { pi: L.seat, lines: [L.line] } : null);
      if (og.n === 0 && playing) {
        sfx.flag();
        say("idle", `${t.onlineStart} ${t.onlineGrid}`);
      } else sayTurn();
      return;
    }
    // a turn goes on after a claim: keep the trail going
    const tr = trailRef.current;
    const cont = !!tr && !!prevL && prevL.seat === L.seat && prevL.boxes.length > 0 && tr.pi === L.seat && tr.lines.length < 60;
    setTrail(cont && tr ? { pi: L.seat, lines: [...tr.lines, L.line] } : { pi: L.seat, lines: [L.line] });
    const ownLine = L.seat === me;
    effects(og.size, L.line, L.boxes, L.seat, 0, ownLine);
    if (L.boxes.length && playing && og.cur === me && ownLine) say("happy", t.again);
    else sayTurn();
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

  /* ---------------- what's on the board ---------------- */

  const bn = online ? (og?.size ?? 5) : game.n;
  let bLines: number[] = online ? (og?.lines ?? new Array<number>(geo(bn).L).fill(-1)) : game.lines;
  let bBoxes: number[] = online ? (og?.boxes ?? new Array<number>(bn * bn).fill(-1)) : game.boxes;
  if (online && og && pending !== null && og.lines[pending] === -1) {
    // show our own line straight away; the table's answer confirms it
    const r = play({ n: og.size, lines: og.lines, boxes: og.boxes, players: [], cur: me, moves: og.n }, pending);
    if (r) {
      bLines = r.state.lines;
      bBoxes = r.state.boxes;
    }
  }
  const nPlayers = online ? (og?.seats ?? view?.size ?? 2) : game.players.length;
  const charOf = (pi: number) => (online ? pi : (game.players[pi]?.char ?? pi));
  const nameFor = (pi: number) => (online ? oName(pi) : nameOf(game, pi));
  const curPi = online ? (og && view?.status === "playing" ? og.cur : -1) : phase === "play" ? game.cur : -1;
  const myTurn = online
    ? !!og && round.myTurn && og.cur === me && pending === null
    : phase === "play" && !thinking && game.players[game.cur]?.kind === "human";
  const myChar = online ? me : charOf(game.cur);
  const boardScores = new Array<number>(nPlayers).fill(0);
  for (const b of bBoxes) if (b >= 0 && b < nPlayers) boardScores[b]++;

  const playHuman = (line: number) => {
    unlock();
    if (!myTurn || bLines[line] !== -1) return;
    setPress(null);
    if (!online) {
      commit(gameRef.current, line);
      return;
    }
    if (!og) return;
    const gives = thirdSides({ n: og.size, lines: og.lines, boxes: og.boxes, players: [], cur: me, moves: og.n }, line);
    table.send({ t: "move", m: { line } });
    setPending(line);
    if (gives.length && safeCount({ n: og.size, lines: og.lines, boxes: og.boxes, players: [], cur: me, moves: og.n }) > 0) say("nervous", t.thirdSide);
  };

  /* ---------------- input ---------------- */

  const toBoard = (cx: number, cy: number): [number, number] => {
    const b = boardRef.current?.getBoundingClientRect();
    if (!b || !b.width) return [-9, -9];
    const u = b.width / (bn + 1);
    return [(cx - b.left) / u - 0.5, (cy - b.top) / u - 0.5];
  };
  const dotNear = (x: number, y: number, reach: number): [number, number] | null => {
    const dx = Math.round(x);
    const dy = Math.round(y);
    if (dx < 0 || dy < 0 || dx > bn || dy > bn || Math.hypot(x - dx, y - dy) > reach) return null;
    return [dx, dy];
  };
  /** What a press at (x, y) would draw: a drag from one dot to the next, or the nearest free line. */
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
      /* pointer already gone */
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const [x, y] = toBoard(e.clientX, e.clientY);
    const pr = pressRef.current;
    if (!pr) {
      // mouse hover: show the line a click would draw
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
  const onCancel = () => {
    pressRef.current = null;
    setPress(null);
  };

  // keyboard: arrows move along the free lines, Enter or Space draws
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
    let best: number | null = null;
    let bd = Infinity;
    for (const l of free) {
      if (l === kb) continue;
      const [x, y] = mid(bn, l);
      const along = (x - from[0]) * d[0] + (y - from[1]) * d[1];
      if (along <= 0.01) continue;
      const side = Math.abs((x - from[0]) * d[1] - (y - from[1]) * d[0]);
      const score = along + side * 2;
      if (score < bd) {
        bd = score;
        best = l;
      }
    }
    if (best !== null) setKb(best);
  };

  /* ---------------- Teach me ---------------- */

  const teachText = (a: Advice, g: State) => {
    const tt = t.teach;
    const rival = nameOf(g, (g.cur + 1) % g.players.length);
    switch (a.reason) {
      case "take":
        return tt.take(Math.max(1, a.count));
      case "takeAll":
        return tt.takeAll(a.count);
      case "double":
        return tt.double(rival);
      case "doubleLoop":
        return tt.doubleLoop(rival);
      case "control":
        return tt.control(rival);
      case "safe":
        return tt.safe;
      case "giveOne":
        return tt.giveOne;
      case "giveMiddle":
        return tt.giveMiddle;
      case "giveLoop":
        return tt.giveLoop(a.count);
      case "giveChain":
        return tt.giveChain(a.count);
      case "sacrifice":
        return tt.sacrifice(Math.max(1, a.count));
      case "least":
        return tt.least(a.count);
      default:
        return tt.only;
    }
  };
  const useTeach = () => {
    unlock();
    if (online || !myTurn) return;
    const g = gameRef.current;
    const id = -1 - teachSeq.current++;
    setTeachBusy(true);
    ask({ id, kind: "teach", state: g }, (r) => {
      setTeachBusy(false);
      if (gameRef.current !== g || !r.advice) return;
      const text = teachText(r.advice, g);
      setHint({ ...r.advice, text });
      setKb(null);
      say("think", text);
      sfx.flag();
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

  const turnLabel =
    curPi < 0
      ? "—"
      : online
        ? curPi === me
          ? v.yourTurn
          : o.theirTurn(oName(curPi))
        : mode === "2p"
          ? t.turnOf(nameFor(curPi))
          : game.players[curPi]?.kind === "human"
            ? v.yourTurn
            : t.turnOf(nameFor(curPi));

  const showBoard = !online || !!og;
  const trailLines = trail ? trail.lines.filter((l) => bLines[l] >= 0) : [];

  return (
    <GameShell
      locale={locale}
      scene="tictactoe"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        toSetup(m as AnyVsMode);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: curPi >= 0 ? COLORS[charOf(curPi) % 4] : "var(--surface-raised)" }} />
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
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={online ? null : (hint?.text ?? null)}
      teach={!online ? { onClick: useTeach, disabled: !myTurn, busy: teachBusy } : null}
      below={
        online ? (
          <OnlineBar table={table} locale={locale} colors={COLORS} />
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
            <OnlineOverlay table={table} locale={locale} game={ID} />
          )
        ) : phase === "setup" ? (
          <div className={s.setupLayer}>
            <div className={s.setup} role="dialog" aria-label={t.setupTitle}>
              <h2>{t.setupTitle}</h2>
              <p>{mode === "2p" ? t.setupFriends : t.setupBots}</p>
              <h3 className={s.setupLabel}>{t.grid}</h3>
              <div className={s.sizes} role="group" aria-label={t.grid}>
                {SIZES.map((n, i) => (
                  <button key={n} type="button" aria-pressed={size === n} className={s.sizeBtn} onClick={() => pickSize(n)}>
                    <span className={s.mini} style={{ gridTemplateColumns: `repeat(${n + 1}, 1fr)` }} aria-hidden="true">
                      {Array.from({ length: (n + 1) * (n + 1) }, (_, k) => (
                        <i key={k} />
                      ))}
                    </span>
                    <b>{t.sizes[i]}</b>
                    <small>{t.boxesOf(n)}</small>
                  </button>
                ))}
              </div>
              <h3 className={s.setupLabel}>{t.playersLabel}</h3>
              <div className={s.counts} role="group" aria-label={t.playersLabel}>
                {COUNTS.map((n) => (
                  <button key={n} type="button" aria-pressed={count === n} className={s.countBtn} onClick={() => pickCount(n)}>
                    <span className={s.faces}>
                      {Array.from({ length: n }, (_, i) => (
                        <span key={i} className={s.face0} title={mode === "2p" ? t.player(i + 1) : t.names[i]}>
                          <Face char={i} />
                        </span>
                      ))}
                    </span>
                    <b>{t.players(n)}</b>
                  </button>
                ))}
              </div>
              <button type="button" className={s.go} onClick={begin} autoFocus>
                {t.start}
              </button>
            </div>
          </div>
        ) : null
      }
    >
      <div className={s.wrap}>
        {showBoard && (
          <div className={`${s.bars} ${nPlayers > 2 ? s.barsMany : ""}`}>
            {Array.from({ length: nPlayers }, (_, i) => (
              <div
                key={i}
                className={`${s.bar} ${curPi === i ? s.barOn : ""}`}
                style={{ "--pc": COLORS[charOf(i) % 4] } as CSSProperties}
              >
                <span className={s.barAva}>
                  <Face char={charOf(i)} />
                </span>
                <span className={s.barName}>{nameFor(i)}</span>
                <b className={s.barScore}>{boardScores[i]}</b>
              </div>
            ))}
          </div>
        )}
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
          onPointerCancel={onCancel}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse" && !pressRef.current) setPress(null);
          }}
        >
          {/* the sponsor's logo in the middle of the grid, under the lines */}
          <SponsorBoardMark locale={locale} size={0.34} opacity={0.2} z={0} />
          {showBoard && (
            <Board
              n={bn}
              lines={bLines}
              boxes={bBoxes}
              charOf={charOf}
              trail={trailLines}
              hint={hint && !online ? hint.line : null}
              preview={myTurn ? press : null}
              previewChar={myChar}
              kb={kbOn && myTurn ? kb : null}
              live={myTurn}
            />
          )}
        </div>
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
