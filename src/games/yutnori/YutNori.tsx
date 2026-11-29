"use client";

/**
 * Yut Nori (윷놀이, "Seollal Courtyard" from Shoaib's approved Korean set-2 mockup, 21 Nov 2026): the 29-spot board painted on
 * hanji over a straw mat, four wooden sticks thrown onto the mat and the throw called out (윷!), round lacquered pieces in the
 * four 오방색 colours. Modes: against Hops (Easy / Normal / Hard), 2–4 players on one device, and online 2–4 (the table throws
 * the sticks, Hops fills empty seats). Own frame (Cozy kit). Every change of the board goes through `present`, which animates
 * the throw or walks the piece spot by spot before the new state is shown, the same for local and online play.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import { CozyBar, CozyStart, CozyStat, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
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
  CENTRE,
  ROUTES,
  addThrow,
  hopsMove,
  moveTo,
  movesFor,
  newGame,
  nextTurn,
  play as playMove,
  spotXY,
  throwSticks,
  turnDone,
  type Level,
  type Move,
  type Piece,
  type State,
  RULES,
  type Rules,
} from "./engine";
import { ynStrings } from "./strings";
import s from "./yutnori.module.css";

type Mode = Level | "2p" | "online";
type Phase = "menu" | "play";
/** What just happened, for the animation: a throw, or a piece (and whatever rides on it) walking. */
type Ev =
  | { k: "throw"; seat: number; v: number; flat: boolean[]; n: number }
  | { k: "move"; seat: number; piece: number; roll: number; from: Piece; to: Piece; caught: number; stacked: boolean; n: number };
type Walk = { seat: number; count: number; path: number[]; i: number; from: number };

/** 오방색 tokens: you blue, Hops (or player 2) red, then yellow and white. */
const COLORS = ["#1f4f8f", "#c8302c", "#e0a91a", "#f4f0e6"];
const INK = ["#fff", "#fff", "#2a1b0c", "#2a1b0c"];
const PICK = "gl-yutnori-pick";
const PLAYERS = "gl-yutnori-players";
const RULES_KEY = "gl-yutnori-rules";
const STEP_MS = 150;
const TUMBLE_MS = 620;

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
const clone = (g: State): State => JSON.parse(JSON.stringify(g)) as State;

/** The spots a piece passes on its way (the last one is where it stops; −2 = home). */
function pathOf(p: Piece, n: number, to: Piece): number[] {
  if (n < 0) return [to.at >= 0 ? to.at : 0];
  const route = p.at === -1 ? ROUTES[0] : ROUTES[p.r];
  const from = p.at === -1 ? 0 : p.step;
  const out: number[] = [];
  for (let k = from + 1; k <= from + n; k++) {
    if (k >= route.length) {
      out.push(-2);
      break;
    }
    out.push(route[k]);
  }
  return out;
}
const sameSpot = (a: Piece, b: Piece) => (a.at === -1 || b.at === -1 ? a.at === b.at : a.at === b.at && a.r === b.r && a.step === b.step);

export function YutNori({ locale }: { locale: Locale }) {
  const t = ynStrings[locale];
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [players, setPlayers] = useState(2);
  const [rules, setRules] = useState<Rules>(RULES);
  const setRule = (r: Rules) => {
    setRules(r);
    store(RULES_KEY, r);
    sfx.tap();
  };
  const [g, setG] = useState<State>(() => newGame(2));
  const [walk, setWalk] = useState<Walk | null>(null);
  const [sticks, setSticks] = useState<{ flat: boolean[]; v: number; key: number; tumbling: boolean } | null>(null);
  const [roll, setRoll] = useState<number | null>(null);
  const [armed, setArmed] = useState<number | null>(null);
  const [hint, setHint] = useState<{ piece: number; roll: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const ctl = useCozy();
  const { slots, setTools, setChat } = useSlotEls();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const rand = useRef(Math.random);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const recorded = useRef(false);
  const taught = useRef(false);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const size = useBoxSize(body, phase === "play");
  const online = mode === "online";
  const level: Level = mode === "easy" || mode === "hard" ? mode : "medium";

  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const flash = (text: string) => setToast({ text, key: Date.now() });

  // ---- online --------------------------------------------------------------------------------
  const table = useTable({
    game: "yutnori",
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
    game: "yutnori",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as { g: State; n: number; ev: Ev | null } | undefined) : undefined;
  const me = online ? (view?.you ?? 0) : 0;

  /** Who sits where: names and whether the seat is a person on this device. */
  const count = online ? (tv?.g.pieces.length ?? 2) : g.pieces.length;
  const nameOf = (i: number) => {
    if (online) return i === me ? t.you : round.nameOf(i) || t.player(i + 1);
    if (mode === "2p") return t.player(i + 1);
    return i === 0 ? t.you : t.hops;
  };
  const isHops = (i: number) => !online && mode !== "2p" && i === 1;
  const mineToPlay = (st: State) => st.winner === null && (online ? st.turn === me : !isHops(st.turn));

  // ---- the end of a game (offline; online games end through useOnlineRound) -----------------
  const finish = useCallback(
    (st: State) => {
      if (recorded.current || online) return;
      recorded.current = true;
      const w = st.winner ?? 0;
      const youWon = mode === "2p" || w === 0;
      const r = finishVs("yutnori", mode === "2p" ? "2p" : level, mode === "2p" ? "won" : w === 0 ? "won" : "lost", profile, taught.current);
      setProfile(r.profile);
      if (youWon) {
        particles.current?.fireworks();
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      } else sfx.boom();
      const title = mode === "2p" ? t.winner(nameOf(w)) : w === 0 ? t.won : t.lost;
      const bodyText = mode === "2p" ? t.winnerBody : w === 0 ? t.wonBody : t.lostBody;
      say(w === 0 || mode === "2p" ? "win" : "lost", title);
      later(
        () =>
          setEnd({
            result: youWon ? "won" : "lost",
            title,
            body: bodyText,
            cells: [
              { label: t.catches, value: String(st.caught[w]) },
              { label: t.mos, value: String(st.mo[w]) },
              { label: t.stacks, value: String(st.stacked[w]) },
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

  /**
   * Show a change: tumble the sticks (a throw) or walk the piece spot by spot (a move), then show `next`. `done` runs once
   * the new state is on the board.
   */
  const present = useCallback(
    (prev: State, next: State, ev: Ev, done?: () => void) => {
      setBusy(true);
      setArmed(null);
      setHint(null);
      if (ev.k === "throw") {
        setSticks({ flat: ev.flat, v: ev.v, key: ev.n, tumbling: true });
        sfx.tap();
        later(() => {
          setSticks({ flat: ev.flat, v: ev.v, key: ev.n, tumbling: false });
          setG(next);
          setRoll(null);
          if (ev.v === 4 || ev.v === 5) {
            flash(t.again);
            sfx.flag();
            haptic(20);
          } else sfx.pop(3);
          if (!next.rolls.length && next.turn !== prev.turn) flash(t.noMove);
          setBusy(false);
          done?.();
        }, TUMBLE_MS);
        return;
      }
      const count = prev.pieces[ev.seat].filter((p) => sameSpot(p, ev.from)).length || 1;
      const path = pathOf(ev.from, ev.roll, ev.to);
      const step = (i: number) => {
        setWalk({ seat: ev.seat, count, path, i, from: ev.from.at });
        sfx.pop(2 + (i % 3));
        if (i + 1 < path.length) later(() => step(i + 1), STEP_MS);
        else
          later(() => {
            setWalk(null);
            setG(next);
            setRoll(null);
            if (ev.caught) {
              flash(t.caught);
              sfx.boom();
              haptic([10, 30, 10]);
            } else if (ev.stacked) {
              flash(t.stacked);
              sfx.flag();
            } else if (ev.to.at === -2) {
              flash(t.home);
              sfx.flag();
            }
            setBusy(false);
            done?.();
          }, STEP_MS);
      };
      step(0);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t],
  );

  /** A local action on the current game: work out the new state and the event, then present it. */
  const act = useCallback(
    (kind: "throw" | Move) => {
      const prev = g;
      const next = clone(prev);
      let ev: Ev;
      const n = Date.now();
      if (kind === "throw") {
        const th = throwSticks(rand.current, g.back !== false);
        addThrow(next, th.value);
        ev = { k: "throw", seat: prev.turn, v: th.value, flat: th.flat, n };
      } else {
        const from = prev.pieces[kind.player][kind.piece];
        const r = playMove(next, kind);
        ev = { k: "move", seat: kind.player, piece: kind.piece, roll: kind.roll, from, to: kind.to, caught: r.caught, stacked: r.stacked, n };
      }
      const passes = next.winner === null && turnDone(next);
      if (passes) nextTurn(next);
      present(prev, next, ev, () => {
        if (next.winner !== null) finish(next);
        else if (passes) {
          const who = next.turn;
          say(isHops(who) ? "think" : "idle", isHops(who) ? t.hop.thinking : mode === "2p" ? t.turnOf(nameOf(who)) : t.turnOf(t.you));
        }
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [g, present, finish, mode, t, say],
  );

  // Hops takes his turn (one action at a time, so every throw and walk is seen)
  useEffect(() => {
    if (online || phase !== "play" || busy || end || g.winner !== null || !isHops(g.turn)) return;
    const id = setTimeout(
      () => {
        if (g.throws > 0) act("throw");
        else {
          const m = hopsMove(g, level, rand.current);
          if (m) {
            if (g.pieces[0].some((p) => p.at >= 0 && p.at === m.to.at)) say("happy", t.hop.nice[0]);
            act(m);
          }
        }
      },
      g.throws > 0 ? 700 : 900,
    );
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, busy, end, g, level]);

  const begin = useCallback(
    (m: Mode) => {
      clearTimers();
      setMode(m);
      setEnd(null);
      setWalk(null);
      setSticks(null);
      setRoll(null);
      setArmed(null);
      setHint(null);
      setBusy(false);
      recorded.current = false;
      taught.current = false;
      if (m === "online") return;
      const n = m === "2p" ? players : 2;
      const st = newGame(n, rules);
      setG(st);
      say("idle", m === "2p" ? t.turnOf(t.player(1)) : t.hop.start);
    },
    [players, rules, t, say],
  );

  // online: follow the table, animating each new throw or move in turn (a queue, so quick moves never overlap)
  const shownOnline = useRef<State | null>(null);
  const seen = useRef({ round: -1, n: -1 });
  const queue = useRef<{ prev: State; next: State; ev: Ev }[]>([]);
  const running = useRef(false);
  const runQueue = useCallback(() => {
    const job = queue.current.shift();
    if (!job) {
      running.current = false;
      return;
    }
    running.current = true;
    present(job.prev, job.next, job.ev, () => runQueue());
  }, [present]);
  useEffect(() => {
    if (!online || !tv || !view) return;
    const k = seen.current;
    if (k.round === view.round && k.n === tv.n) return;
    const prev = shownOnline.current;
    const step = k.round === view.round && tv.n === k.n + 1 && prev && tv.ev;
    seen.current = { round: view.round, n: tv.n };
    shownOnline.current = tv.g;
    if (!step || !prev || !tv.ev) {
      clearTimers();
      queue.current = [];
      running.current = false;
      setWalk(null);
      setBusy(false);
      setG(tv.g);
      return;
    }
    queue.current.push({ prev, next: tv.g, ev: tv.ev });
    if (!running.current) runQueue();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv?.n, view?.round]);

  useEffect(() => {
    setProfile(loadProfile());
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "2p"].includes(saved)) setPick(saved);
    const n = store<number>(PLAYERS);
    if (n && n >= 2 && n <= 4) setPlayers(n);
    const r = store<Rules>(RULES_KEY);
    if (r && typeof r === "object") setRules({ pieces: r.pieces === 2 ? 2 : 4, back: r.back !== false });
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // a link from Together (`?play=…`) skips the start card and opens the online step
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) start("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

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
  const toMenu = () => {
    if (online) table.leave();
    clearTimers();
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- what the player can do now --------------------------------------------------------------
  const live = phase === "play" && !end && (!online || (view?.status === "playing" && table.phase === "live"));
  const canAct = live && !busy && mineToPlay(g);
  const canThrow = canAct && g.throws > 0;
  const allMoves = canAct && g.throws <= 0 ? movesFor(g) : [];
  const rolls = Array.from(new Set(allMoves.map((m) => m.roll)));
  const curRoll = roll !== null && rolls.includes(roll) ? roll : (rolls[0] ?? null);
  const moves = allMoves.filter((m) => m.roll === curRoll);
  const moveOf = (piece: number) => {
    const p = g.pieces[g.turn]?.[piece];
    if (!p) return null;
    return moves.find((m) => sameSpot(g.pieces[g.turn][m.piece], p)) ?? null;
  };

  const doThrow = () => {
    if (!canThrow) return;
    unlock();
    if (online) table.send({ t: "move", m: { throw: true } });
    else act("throw");
  };
  const doMove = (m: Move) => {
    if (!canAct) return;
    unlock();
    if (online) table.send({ t: "move", m: { piece: m.piece, roll: m.roll } });
    else act(m);
  };
  const tapPiece = (piece: number) => {
    const m = moveOf(piece);
    if (!m) return;
    // a fine pointer (mouse) moves at once; a finger first shows where the piece lands
    const fine = typeof window !== "undefined" && window.matchMedia?.("(pointer: fine)").matches;
    if (fine || armed === m.piece) doMove(m);
    else {
      setArmed(m.piece);
      sfx.tap();
    }
  };
  // keys: Space/Enter throws, 1–4 move the piece of that number with the chosen throw
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if ((e.key === " " || e.key === "Enter") && canThrow) {
        e.preventDefault();
        doThrow();
      } else if (/^[1-4]$/.test(e.key)) {
        const m = moveOf(Number(e.key) - 1);
        if (m) doMove(m);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const teach = () => {
    if (!canAct || online) return;
    unlock();
    taught.current = true;
    if (g.throws > 0) {
      say("think", t.teachThrow);
      return;
    }
    const m = hopsMove(g, "hard", rand.current);
    if (!m) return;
    setRoll(m.roll);
    setHint({ piece: m.piece, roll: m.roll });
    setArmed(m.piece);
    say("think", t.teachMove(t.call[m.roll]));
    sfx.flag();
  };

  // Hops narrates the turn locally
  useEffect(() => {
    if (online || phase !== "play" || end || busy || g.winner !== null) return;
    if (isHops(g.turn)) return;
    if (g.throws > 0) setQuip(g.rolls.length ? t.again : mode === "2p" ? t.turnOf(nameOf(g.turn)) : t.throwSticks);
    else if (rolls.length > 1) setQuip(t.pickThrow);
    else if (rolls.length) setQuip(t.pickPiece);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, busy, phase, end, online]);

  // ---- drawing -----------------------------------------------------------------------------------
  const wide = size.w > size.h * 1.25;
  // online the players' plates (52 px each) sit on the board's edges and leave the panel
  const plateRoom = online ? 2 * 52 : 0;
  const panelMin = wide ? 0 : online ? 150 : 236;
  const boardPx = Math.max(200, Math.floor(wide ? Math.min(size.h - 8 - plateRoom, size.w * 0.6) : Math.min(size.w - 4, size.h - panelMin - plateRoom)));

  const walking = walk ? walk.path[walk.i] : null;
  // pieces drawn on the board: every stack once, with its size; the walking stack follows its path
  const stacks: { seat: number; piece: number; at: number; n: number }[] = [];
  g.pieces.forEach((ps, seat) => {
    const seen = new Set<string>();
    ps.forEach((p, k) => {
      if (p.at < 0) return;
      if (walk && walk.seat === seat && p.at === walk.from) return;
      const key = `${p.at}`;
      if (seen.has(key)) return;
      seen.add(key);
      stacks.push({ seat, piece: k, at: p.at, n: ps.filter((q) => q.at === p.at).length });
    });
  });
  const armedMove = armed !== null ? moveOf(armed) : null;
  const ghostAt = armedMove && armedMove.to.at >= 0 ? armedMove.to.at : null;
  const movable = new Set(moves.map((m) => m.piece));

  const modeLabel = online ? o.online : mode === "2p" ? `${t.local} · ${t.players(players)}` : t[mode];
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        extra: () => (
          <div className={s.endToks} aria-hidden="true">
            {Array.from({ length: g.pieces[g.winner ?? 0]?.length ?? 4 }, (_, i) => (
              <span key={i} className={s.tok} style={{ "--c": COLORS[g.winner ?? 0] } as CSSProperties} />
            ))}
          </div>
        ),
      }),
    [modeLabel, g.winner, g.pieces],
  );
  const homeOf = (seat: number) => g.pieces[seat]?.filter((p) => p.at === -2).length ?? 0;
  const waitingOf = (seat: number) =>
    (g.pieces[seat]?.filter((p) => p.at === -1).length ?? 0) - (walk && walk.seat === seat && walk.from === -1 ? walk.count : 0);
  const firstWaiting = (seat: number) => g.pieces[seat]?.findIndex((p) => p.at === -1) ?? -1;
  const showSticks = sticks ?? { flat: [false, true, false, true], v: 0, key: 0, tumbling: false };

  const board = (
    <div className={s.board} style={{ width: boardPx, height: boardPx }}>
      <svg viewBox="-6 -6 112 112" className={s.paper} aria-hidden="true">
        <rect x="-4" y="-4" width="108" height="108" rx="4" fill="#fbf1da" />
        <rect x="-4" y="-4" width="108" height="108" rx="4" fill="none" stroke="#b3261e" strokeWidth=".8" />
        <rect x="-2" y="-2" width="104" height="104" rx="3" fill="none" stroke="#c9b48c" strokeWidth=".4" />
        <path d="M8 8L92 92M92 8L8 92M8 8H92V92H8Z" fill="none" stroke="#3a2a17" strokeWidth=".7" strokeDasharray="1.2 1.4" />
        {Array.from({ length: 29 }, (_, i) => {
          const [x, y] = spotXY(i);
          const big = i === 0 || i === 5 || i === 10 || i === 15 || i === CENTRE;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={big ? 5.2 : 3.2} fill={big ? "#fff" : "#fbf1da"} stroke={big ? "#b3261e" : "#3a2a17"} strokeWidth={big ? 1.1 : 0.7} />
              {big && <circle cx={x} cy={y} r="3.4" fill="none" stroke="#b3261e" strokeWidth=".4" />}
            </g>
          );
        })}
        <text x="92" y="102.5" textAnchor="middle" fontSize="4.4" fill="#b3261e" className={s.start}>
          {locale === "ko" ? "출발" : locale === "ja" ? "スタート" : "START"}
        </text>
      </svg>
      {ghostAt !== null && <span className={s.ghost} style={pos(ghostAt, COLORS[g.turn])} aria-hidden="true" />}
      {stacks.map((st) => {
        const canTap = st.seat === g.turn && movable.has(st.piece);
        const m = canTap ? moveOf(st.piece) : null;
        return (
          <button
            key={`${st.seat}-${st.at}`}
            type="button"
            className={s.tok}
            style={pos(st.at, COLORS[st.seat], INK[st.seat])}
            data-can={canTap || undefined}
            data-hint={(hint && canTap && moveOf(hint.piece)?.piece === m?.piece) || undefined}
            data-armed={(armedMove && m && armedMove.piece === m.piece) || undefined}
            disabled={!canTap}
            onClick={() => tapPiece(st.piece)}
            aria-label={`${nameOf(st.seat)} ${st.n > 1 ? `×${st.n}` : ""}`}
          >
            {st.n > 1 && <b>{st.n}</b>}
          </button>
        );
      })}
      {walk && walking !== null && walking >= 0 && (
        <span className={`${s.tok} ${s.walking}`} style={pos(walking, COLORS[walk.seat], INK[walk.seat])} aria-hidden="true">
          {walk.count > 1 && <b>{walk.count}</b>}
        </span>
      )}
      {toast && (
        <span key={toast.key} className={s.toast} role="status">
          {toast.text}
        </span>
      )}
    </div>
  );

  const throwLabel = sticks && !sticks.tumbling && sticks.v !== 0 ? sticks.v : null;
  const panel = (
    <div className={s.panel} data-wide={wide || undefined}>
      {!online && (
      <div className={s.plates}>
        {Array.from({ length: count }, (_, seat) => {
          const waiting = waitingOf(seat);
          const enter = seat === g.turn && canAct ? moveOf(firstWaiting(seat)) : null;
          return (
            <div key={seat} className={s.plate} data-turn={(seat === g.turn && g.winner === null) || undefined}>
              <span className={s.dot} style={{ background: COLORS[seat] }} />
              <span className={s.pname}>{nameOf(seat)}</span>
              <span className={s.home}>{t.homeOf(homeOf(seat), g.pieces[seat]?.length ?? 4)}</span>
              <button
                type="button"
                className={s.tray}
                disabled={!enter}
                data-can={!!enter || undefined}
                data-armed={(enter && armed === enter.piece) || undefined}
                onClick={() => enter && tapPiece(enter.piece)}
                aria-label={`${t.waiting} ${waiting}`}
              >
                {Array.from({ length: waiting }, (_, i) => (
                  <i key={i} style={{ background: COLORS[seat] }} />
                ))}
              </button>
            </div>
          );
        })}
      </div>
      )}
      <button type="button" className={s.mat} onClick={doThrow} disabled={!canThrow} aria-label={t.throwSticks}>
        <span className={s.sticks} data-tumble={showSticks.tumbling || undefined} key={showSticks.key}>
          {showSticks.flat.map((f, i) => (
            <i key={i} className={s.stick} data-flat={f || undefined} data-mark={(i === 0 && f) || undefined} style={{ "--r": `${[-12, 6, -4, 14][i]}deg` } as CSSProperties} />
          ))}
        </span>
        {throwLabel !== null && (
          <span className={s.call} key={`c${showSticks.key}`}>
            {t.call[throwLabel]}!<small>{t.steps(throwLabel)}</small>
          </span>
        )}
      </button>
      {rolls.length > 1 && (
        <div className={s.rolls} role="group" aria-label={t.pickThrow}>
          {rolls.map((r) => (
            <button key={r} type="button" className={s.roll} data-on={r === curRoll || undefined} onClick={() => (setRoll(r), setArmed(null), sfx.tap())}>
              {t.call[r]} <small>{t.steps(r)}</small>
            </button>
          ))}
        </div>
      )}
      {g.rolls.length > 0 && rolls.length <= 1 && (
        <div className={s.rolls} aria-hidden="true">
          {g.rolls.map((r, i) => (
            <span key={i} className={s.roll} data-on>
              {t.call[r]}
            </span>
          ))}
        </div>
      )}
      <button type="button" className={s.throw} onClick={doThrow} disabled={!canThrow} data-newgame>
        {canThrow ? (g.rolls.length ? t.again : t.throwSticks) : isHops(g.turn) ? t.hop.thinking : rolls.length ? t.pickPiece : online && g.turn !== me ? o.theirTurn(nameOf(g.turn)) : t.throwSticks}
      </button>
    </div>
  );

  // online: each seat's pieces home and the ones still waiting (yours can be tapped to bring one on), on its plate
  const plateStat = (seat: number) => {
    const waiting = waitingOf(seat);
    const enter = seat === g.turn && canAct ? moveOf(firstWaiting(seat)) : null;
    return (
      <span className={s.plateStat}>
        {t.homeOf(homeOf(seat), g.pieces[seat]?.length ?? 4)}
        <button
          type="button"
          className={s.tray}
          disabled={!enter}
          data-can={!!enter || undefined}
          data-armed={(enter && armed === enter.piece) || undefined}
          onClick={() => enter && tapPiece(enter.piece)}
          aria-label={`${t.waiting} ${waiting}`}
        >
          {Array.from({ length: waiting }, (_, i) => (
            <i key={i} style={{ background: COLORS[seat] }} />
          ))}
        </button>
      </span>
    );
  };

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={pick === "2p" ? t.local : t[pick === "online" ? "medium" : pick]}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={s.stick} data-flat={i !== 2 || undefined} style={{ "--r": `${[-8, 4, -3, 9][i]}deg` } as CSSProperties} />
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
      extra={
        <>
        <div className={s.localRow}>
          <span>{t.local}</span>
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              className={s.seat}
              data-on={(pick === "2p" && players === n) || undefined}
              onClick={() => {
                setPlayers(n);
                store(PLAYERS, n);
                choose("2p");
              }}
            >
              {t.players(n)}
            </button>
          ))}
        </div>
        <div className={s.localRow}>
          <span>{o.opt.pieces.label}</span>
          {[4, 2].map((n) => (
            <button key={n} type="button" className={s.seat} data-on={rules.pieces === n || undefined} onClick={() => setRule({ ...rules, pieces: n })}>
              {n}
            </button>
          ))}
          <span>{o.opt.backdo.label}</span>
          {[true, false].map((b) => (
            <button key={String(b)} type="button" className={s.seat} data-on={rules.back === b || undefined} onClick={() => setRule({ ...rules, back: b })}>
              {o.opt.backdo.names[b ? "on" : "off"]}
            </button>
          ))}
        </div>
        </>
      }
      cards={
        onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.users} />, title: o.online, sub: t.onlineSub, badge: "2–4", onClick: () => start("online") }]
          : []
      }
      onPlay={() => start(pick)}
    />
  );

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="yutnori"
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
      lesson={hint ? t.teachMove(t.call[hint.roll]) : null}
      teach={phase === "play" && !online && mode !== "2p" ? { onClick: teach, disabled: !canAct } : null}
      overlay={online && phase === "play" && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="yutnori" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={t.title}
          mode={phase === "play" ? modeLabel : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          slot={online && phase === "play" ? setTools : undefined}
          stats={
            phase === "play" && !online ? (
              <>
                <CozyStat label={nameOf(online ? me : 0)} value={`${homeOf(online ? me : 0)}/${g.pieces[online ? me : 0]?.length ?? 4}`} />
                {count === 2 && <CozyStat label={nameOf(online ? 1 - me : 1)} value={`${homeOf(online ? 1 - me : 1)}/${g.pieces[online ? 1 - me : 1]?.length ?? 4}`} />}
              </>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>
            {startCard()}
          </div>
        ) : (
          <>
            <div className={cz.body}>
            <div className={cz.olRow}>
            <div ref={body} className={s.field} data-wide={wide || undefined}>
              {size.w > 0 && (
                <>
                  <PlateStack
                    on={online && table.phase === "live"}
                    top={<SeatPlates className={`${cz.plates} ${s.seatPlates}`} table={table} locale={locale} colors={COLORS} who="them" stat={plateStat} />}
                    bottom={<SeatPlates className={`${cz.plates} ${s.seatPlates}`} table={table} locale={locale} colors={COLORS} who="me" stat={plateStat} />}
                    flatten={false}
                  >
                    {online ? (
                      /* the paper is drawn 2/112 inside the board's box: the plates attach to the paper, not the box */
                      <div className={s.olBoard} style={{ width: (boardPx * 108) / 112, height: (boardPx * 108) / 112 }}>
                        <div className={s.olBoardIn} style={{ left: (-boardPx * 2) / 112, top: (-boardPx * 2) / 112 }}>
                          {board}
                        </div>
                      </div>
                    ) : (
                      board
                    )}
                  </PlateStack>
                  {panel}
                </>
              )}
            </div>
            {online && <aside ref={setChat} className={cz.olChat} />}
            </div>
            </div>
            {online && (
              <div className={cz.dock}>
                <OnlineBar table={table} locale={locale} colors={COLORS} plates />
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

function pos(at: number, c: string, ink = "#fff"): CSSProperties {
  const [x, y] = spotXY(at);
  // the svg's viewBox runs −6…106, so a spot at x sits at (x + 6) / 112 of the board
  return { left: `${((x + 6) / 112) * 100}%`, top: `${((y + 6) / 112) * 100}%`, "--c": c, "--ink": ink } as CSSProperties;
}
