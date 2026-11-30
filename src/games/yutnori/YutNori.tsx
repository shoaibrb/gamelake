"use client";

/**
 * Yut Nori (윷놀이), "Madang mat" (Shoaib approved the canvas "Yut Nori: start, game, online and chat", 30 Nov 2026). The whole
 * screen is a straw mat rolled out in a courtyard, as yut is played at Seollal: a straw rope runs across the top and every player
 * hangs from it as a hanji tag (avatar, name, flag, level, their pieces: filled = waiting, ring = on the board, gold = home); the
 * board is a hanji cloth with a red silk border; the sticks are thrown onto the mat beside the board (under it on phones), the
 * throw is stamped in red brush, the throws still to use wait as hanji slips, and Throw is a red lacquer button holding the
 * bundle of sticks. Buttons are black lacquer coins (the room's floating bar).
 * Play finds the other players (2–4, a quick table: people first, fillers for the rest); with no table server (no internet, or an
 * embed) the others are Hops, at Easy. Same device: 2–4 on one device, with Hops' hint. The end shows on the board: places on
 * the tags and a red 승 seal, no end card. Every change goes through `present`, which tumbles the sticks or walks the piece spot by
 * spot before the new state shows, for local and online play alike.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, equippedOf, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay, useOnlineClose, useTick } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { finishVs } from "../shared/vs";
import { hopsName } from "../shared/hopsRoom";
import { HopFace } from "../shared/HopFace";
import { chatOpen } from "../shared/roomSlots";
import { addFontCss } from "../shared/fontLink";
import { COZY } from "../shared/cozy/Cozy";
import {
  ROUTES,
  addThrow,
  hopsMove,
  movesFor,
  newGame,
  nextTurn,
  placesOf,
  play as playMove,
  resign as resignSeat,
  throwSticks,
  turnDone,
  type Move,
  type Piece,
  type State,
  RULES,
  type Rules,
} from "./engine";
import { BoardCloth, Bundle, LACQUER, Mal, Slots, ThrowZone, BRUSH, at } from "./Art";
import { YutStart } from "./YutStart";
import { yutSfx } from "./sounds";
import { ynStrings } from "./strings";
import { yutUi } from "./ui";
import s from "./yutnori.module.css";

const ID = "yutnori";
type Mode = "local" | "2p" | "online";
/** What just happened, for the animation: a throw, a piece (and whatever rides on it) walking, or a seat resigning. */
type Ev =
  | { k: "throw"; seat: number; v: number; flat: boolean[]; n: number }
  | { k: "move"; seat: number; piece: number; roll: number; from: Piece; to: Piece; caught: number; stacked: boolean; n: number }
  | { k: "resign"; seat: number; n: number };
type Walk = { seat: number; count: number; path: number[]; i: number; from: Piece };
type Over = { winner: number; places: number[]; resigned?: boolean };

const PLAYERS = "gl-yutnori-players";
const RULES_KEY = "gl-yutnori-rules";
const STEP_MS = 160;
const TUMBLE_MS = 680;
/** Letter avatars in the players' colours (Same device). */
const AV = ["#3f6fa9", "#b4472a", "#a77a14", "#3a7a5a"];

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
const CORNERS = new Set([5, 10, 22]);

export function YutNori({ locale }: { locale: Locale }) {
  const t = ynStrings[locale];
  const u = yutUi[locale];
  const c = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("local");
  const modeRef = useRef<Mode>("local");
  modeRef.current = mode;
  const [players, setPlayers] = useState(2);
  const [rules, setRules] = useState<Rules>(RULES);
  const [g, setG] = useState<State>(() => newGame(2));
  const gref = useRef(g);
  gref.current = g;
  const [walk, setWalk] = useState<Walk | null>(null);
  const [sticks, setSticks] = useState<{ flat: boolean[]; v: number; key: number; tumbling: boolean } | null>(null);
  const [roll, setRoll] = useState<number | null>(null);
  const [armed, setArmed] = useState<number | null>(null);
  const [hint, setHint] = useState<{ piece: number; roll: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [over, setOver] = useState<Over | null>(null);
  const [finding, setFinding] = useState(false);
  const [openStart, setOpenStart] = useState(0);
  const [armedResign, setArmedResign] = useState(false);
  /** Throws used this turn (shown as faded slips), and whose turn they belong to. */
  const [used, setUsed] = useState<{ turn: number; rolls: number[] }>({ turn: -1, rolls: [] });
  const [last, setLast] = useState<number | null>(null);
  const [bubble, setBubble] = useState<{ seat: number; text: string; key: number } | null>(null);
  const rand = useRef(Math.random);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const recorded = useRef(false);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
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
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat === table.view?.you) return;
      yutSfx.pick();
      setBubble({ seat, text: o.emotes[id] ?? "", key: Date.now() });
    },
  });
  const online = mode === "online";
  useOnlineRound({
    table,
    locale,
    game: ID,
    active: online,
    profile,
    setProfile,
    // the end shows on the board (places on the tags, the 승 seal): no card
    setEnd: (e) => {
      if (e) endOnline();
    },
    say,
    sounds: { won: yutSfx.won, lost: yutSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const tv = online ? (view?.g as { g: State; n: number; ev: Ev | null } | undefined) : undefined;
  const me = online ? (view?.you ?? 0) : 0;

  // a line from someone else while the chat is shut: a bubble under their tag for a few seconds
  const lastChat = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!online || !lastChat || lastChat.seat === view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble({ seat: lastChat.seat, text: lastChat.text, key: lastChat.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastChat]);
  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 3800);
    return () => clearTimeout(id);
  }, [bubble]);

  // ---- who sits where --------------------------------------------------------------------------
  const count = g.pieces.length;
  const eq = profile ? equippedOf(profile) : null;
  const myLevel = profile ? levelFromXp(profile.xp).level : 1;
  const isHops = (i: number) => mode === "local" && i !== 0;
  const nameOf = (i: number) => {
    if (online) {
      if (i === me) return o.you;
      const sp = view?.seats[i];
      return sp?.bot ? o.hop : sp?.name || t.player(i + 1);
    }
    if (mode === "2p") return t.player(i + 1);
    if (i === 0) return t.you;
    return count > 2 ? `${hopsName(locale)} ${i}` : hopsName(locale);
  };
  const mineToPlay = (st: State) => st.winner === null && (online ? st.turn === me : !isHops(st.turn));

  // ---- the end -----------------------------------------------------------------------------------
  const finishLocal = (st: State, resigned = false) => {
    if (recorded.current) return;
    recorded.current = true;
    const w = st.winner ?? 0;
    const m = modeRef.current;
    const result = m === "2p" || (w === 0 && !resigned) ? "won" : "lost";
    // no table server: Hops at Easy, practice (Shoaib, 30 Nov 2026)
    const r = finishVs(ID, m === "2p" ? "2p" : "easy", result, profile, m !== "2p");
    setProfile(r.profile);
    if (result === "won") {
      yutSfx.won();
      haptic([20, 40, 20]);
    } else yutSfx.lost();
    later(() => setOver({ winner: w, places: placesOf(st), resigned }), 450);
  };
  function endOnline() {
    const st = (table.view?.g as { g: State } | undefined)?.g;
    if (!st) return;
    setOver({ winner: st.winner ?? 0, places: placesOf(st) });
  }

  /**
   * Show a change: tumble the sticks (a throw) or walk the piece spot by spot (a move), then show `next`. `done` runs once
   * the new state is on the board.
   */
  const present = useCallback(
    (prev: State, next: State, ev: Ev, done?: () => void) => {
      setBusy(true);
      setArmed(null);
      setHint(null);
      if (ev.k === "resign") {
        setG(next);
        setBusy(false);
        done?.();
        return;
      }
      if (ev.k === "throw") {
        setSticks({ flat: ev.flat, v: ev.v, key: ev.n, tumbling: true });
        yutSfx.throw();
        later(() => {
          setSticks({ flat: ev.flat, v: ev.v, key: ev.n, tumbling: false });
          setG(next);
          setRoll(null);
          if (ev.v === 4 || ev.v === 5) {
            yutSfx.again();
            haptic(20);
          } else yutSfx.land();
          if (!next.rolls.length && next.turn !== prev.turn) flash(t.noMove);
          setBusy(false);
          done?.();
        }, TUMBLE_MS);
        return;
      }
      const count = prev.pieces[ev.seat].filter((p) => sameSpot(p, ev.from)).length || 1;
      const path = pathOf(ev.from, ev.roll, ev.to);
      setUsed((uu) => ({ turn: prev.turn, rolls: uu.turn === prev.turn ? [...uu.rolls, ev.roll] : [ev.roll] }));
      const step = (i: number) => {
        setWalk({ seat: ev.seat, count, path, i, from: ev.from });
        yutSfx.step(i);
        if (i + 1 < path.length) later(() => step(i + 1), STEP_MS);
        else
          later(() => {
            setWalk(null);
            setG(next);
            setRoll(null);
            setLast(ev.to.at >= 0 ? ev.to.at : null);
            if (ev.caught) {
              flash(t.caught);
              yutSfx.caught();
              haptic([10, 30, 10]);
            } else if (ev.stacked) {
              flash(t.stacked);
              yutSfx.stacked();
            } else if (ev.to.at === -2) {
              flash(t.home);
              yutSfx.home();
            }
            setBusy(false);
            done?.();
          }, STEP_MS);
      };
      step(0);
    },
    [t],
  );

  /** A local action on the current game: work out the new state and the event, then present it. */
  const act = (kind: "throw" | Move) => {
    const prev = gref.current;
    const next = clone(prev);
    let ev: Ev;
    const n = Date.now();
    if (kind === "throw") {
      const th = throwSticks(rand.current, prev.back !== false);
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
      if (next.winner !== null) finishLocal(next);
    });
  };

  // Hops takes his seats' turns (one action at a time, so every throw and walk is seen), at Easy
  useEffect(() => {
    if (online || mode !== "local" || busy || over || finding || g.winner !== null || !isHops(g.turn)) return;
    const id = setTimeout(
      () => {
        const st = gref.current;
        if (st.throws > 0) act("throw");
        else {
          const m = hopsMove(st, "easy", rand.current);
          if (m) act(m);
        }
      },
      g.throws > 0 ? 650 : 850,
    );
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, mode, busy, over, finding, g]);

  const freshGame = (n: number, r: Rules) => {
    clearTimers();
    setOver(null);
    setWalk(null);
    setSticks(null);
    setRoll(null);
    setArmed(null);
    setHint(null);
    setBusy(false);
    setLast(null);
    setToast(null);
    setArmedResign(false);
    setUsed({ turn: -1, rolls: [] });
    recorded.current = false;
    const st = newGame(n, r);
    gref.current = st;
    setG(st);
  };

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
    if (k.round !== view.round) {
      // a new round (a rematch): a clean board
      setOver(null);
      setLast(null);
      setUsed({ turn: -1, rolls: [] });
      setSticks(null);
    }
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
    addFontCss("/fonts/yutnori.css");
    setProfile(loadProfile());
    const n = store<number>(PLAYERS);
    if (n && n >= 2 && n <= 4) setPlayers(n);
    const r = store<Rules>(RULES_KEY);
    if (r && typeof r === "object") setRules({ pieces: r.pieces === 2 ? 2 : 4, back: r.back !== false });
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- starting things -----------------------------------------------------------------------------
  /** Play: the others at a quick table when the table server answers (fillers take the seats nobody comes for); with no
   *  table server (no internet, or an embed) Hops takes the other seats here, at Easy, straight away (Shoaib, 30 Nov 2026). */
  function startMatch() {
    unlock();
    if (table.phase !== "idle") table.leave();
    freshGame(players, rules);
    if (!embedded && table.available !== false) {
      setMode("online");
      setFinding(true);
      table.setProblem(null);
      void table.quickMatch(false, players, { pieces: String(rules.pieces), backdo: rules.back ? "on" : "off" });
    } else {
      setMode("local");
      setFinding(false);
    }
  }
  function beginTwo() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(false);
    setMode("2p");
    freshGame(players, rules);
  }
  // the quick table started: the looking turns into the players' tags
  useEffect(() => {
    if (finding && view?.status === "playing") {
      setFinding(false);
      yutSfx.sat();
    }
  }, [finding, view?.status]);
  // the table server stopped answering while looking: Hops plays here instead
  useEffect(() => {
    if (finding && table.problem && table.phase === "idle") {
      setFinding(false);
      setMode("local");
      freshGame(players, rules);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finding, table.problem, table.phase]);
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

  const toMenu = () => {
    clearTimers();
    if (online || table.phase !== "idle") table.leave();
    setFinding(false);
    setOver(null);
    setMode("local");
    setOpenStart((k) => k + 1);
  };
  // the online card's × goes back to the start screen
  useOnlineClose(toMenu);
  const cancelFind = () => {
    if (finding) table.leave();
    toMenu();
  };
  const again = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    freshGame(count, rules);
  };
  const newPlayers = () => {
    if (online) table.leave();
    startMatch();
  };

  // ---- what the player can do now --------------------------------------------------------------
  const live = !over && !finding && (!online || (view?.status === "playing" && table.phase === "live"));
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
  // reset the faded slips when the turn passes
  useEffect(() => {
    setUsed((uu) => (uu.turn === g.turn ? uu : { turn: g.turn, rolls: [] }));
  }, [g.turn]);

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
  const fine = () => typeof window !== "undefined" && !!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const tapPiece = (piece: number) => {
    const m = moveOf(piece);
    if (!m) return;
    // a mouse moves at once (pointing already showed the way); a finger first shows where the piece lands, then moves
    if (fine() || armed === m.piece) doMove(m);
    else {
      setArmed(m.piece);
      yutSfx.pick();
    }
  };
  const hover = (piece: number | null) => {
    if (!fine()) return;
    setArmed(piece !== null && moveOf(piece) ? piece : null);
  };
  // keys: Space/Enter throws, 1–4 move the piece of that number with the chosen throw
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "BUTTON" || el.isContentEditable)) return;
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

  // Hops' hint (Same device only): the move he'd make
  const teach = () => {
    if (!canAct || mode !== "2p") return;
    unlock();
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
    yutSfx.pick();
  };

  const resign = () => {
    if (!armedResign) {
      setArmedResign(true);
      window.setTimeout(() => setArmedResign(false), 3000);
      return;
    }
    setArmedResign(false);
    if (online) {
      table.send({ t: "act", d: { resign: true } });
      return;
    }
    clearTimers();
    setBusy(false);
    setWalk(null);
    const next = clone(gref.current);
    // on this device a resign ends the game: the best of the others wins
    resignSeat(next, 0);
    if (next.winner === null) next.winner = placesOf(next).find((i) => i !== 0) ?? 1;
    setG(next);
    finishLocal(next, true);
  };

  // ---- drawing -----------------------------------------------------------------------------------
  useTick(online && view?.status === "playing", 500);
  const clock = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  const waitingOf = (seat: number) => (g.pieces[seat]?.filter((p) => p.at === -1).length ?? 0) - (walk && walk.seat === seat && walk.from.at === -1 ? walk.count : 0);
  const homeOf = (seat: number) => g.pieces[seat]?.filter((p) => p.at === -2).length ?? 0;
  const onOf = (seat: number) => (g.pieces[seat]?.length ?? 0) - waitingOf(seat) - homeOf(seat);
  const firstWaiting = (seat: number) => g.pieces[seat]?.findIndex((p) => p.at === -1) ?? -1;

  const walking = walk ? walk.path[walk.i] : null;
  // pieces on the board: every stack once, with its size; the walking stack follows its path
  const stacks: { seat: number; piece: number; at: number; n: number }[] = [];
  g.pieces.forEach((ps, seat) => {
    const done = new Set<number>();
    ps.forEach((p, k) => {
      if (p.at < 0 || done.has(p.at)) return;
      if (walk && walk.seat === seat && walk.from.at >= 0 && sameSpot(p, walk.from)) return;
      done.add(p.at);
      stacks.push({ seat, piece: k, at: p.at, n: ps.filter((q) => q.at === p.at).length });
    });
  });
  const movable = new Set(moves.map((m) => m.piece));
  const armedMove = armed !== null ? moveOf(armed) : null;
  const armedFrom = armedMove ? g.pieces[g.turn][armedMove.piece] : null;
  const armedPath = armedMove && armedFrom ? pathOf(armedFrom, armedMove.roll, armedMove.to) : null;
  const drawPath = armedPath && armedFrom ? [armedFrom.at >= 0 ? armedFrom.at : 0, ...armedPath.map((x) => (x === -2 ? 0 : x))] : null;
  const ghostAt = armedMove ? (armedMove.to.at >= 0 ? armedMove.to.at : 0) : null;
  const catchAt = armedMove && armedMove.to.at >= 0 && g.pieces.some((ps, o) => o !== g.turn && ps.some((p) => sameSpot(p, armedMove.to)));
  const entry = canAct && g.throws <= 0 ? moveOf(firstWaiting(g.turn)) : null;

  const pos = (spot: number): CSSProperties => {
    const [x, y] = at(spot);
    return { left: `${x}%`, top: `${y}%` };
  };
  const tagSeat = (seat: number) => (
    <Slots seat={seat} wait={Math.max(0, waitingOf(seat))} on={Math.max(0, onOf(seat))} home={homeOf(seat)} />
  );

  const winnerName = over ? nameOf(over.winner) : "";
  const iWon = over ? (mode === "2p" ? true : over.winner === me && !over.resigned) : false;
  const seal = over && (
    <div className={s.seal} role="status">
      <b>승</b>
      <span>{mode !== "2p" && over.winner === me ? u.youWin : u.wins(winnerName)}</span>
    </div>
  );

  const board = (
    <div className={s.board} data-armed={armedMove ? "" : undefined}>
      <BoardCloth uid="yg" path={drawPath} last={last} />
      {stacks.map((st) => {
        const canTap = st.seat === g.turn && movable.has(st.piece) && !!moveOf(st.piece);
        const m = canTap ? moveOf(st.piece) : null;
        return (
          <button
            key={`${st.seat}-${st.at}`}
            type="button"
            className={s.mal}
            style={pos(st.at)}
            data-can={canTap || undefined}
            data-hint={(hint && m && moveOf(hint.piece)?.piece === m.piece) || undefined}
            data-armed={(armedMove && m && armedMove.piece === m.piece) || undefined}
            disabled={!canTap}
            onClick={() => tapPiece(st.piece)}
            onPointerEnter={() => hover(st.piece)}
            onPointerLeave={() => hover(null)}
            aria-label={`${nameOf(st.seat)}${st.n > 1 ? ` ×${st.n}` : ""}`}
          >
            <Mal seat={st.seat} n={st.n} />
          </button>
        );
      })}
      {entry && (
        <button
          type="button"
          className={`${s.mal} ${s.entry}`}
          style={{ left: `${at(0)[0]}%`, top: "100%" }}
          data-can=""
          data-armed={(armedMove && armedMove.piece === entry.piece) || undefined}
          data-hint={(hint && moveOf(hint.piece)?.piece === entry.piece) || undefined}
          onClick={() => tapPiece(entry.piece)}
          onPointerEnter={() => hover(entry.piece)}
          onPointerLeave={() => hover(null)}
          aria-label={`${t.waiting} ${waitingOf(g.turn)}`}
        >
          <Mal seat={g.turn} n={waitingOf(g.turn)} />
        </button>
      )}
      {armedPath &&
        drawPath &&
        drawPath.slice(1, -1).map((spot, k) => (
          <span key={`n${k}`} className={s.stepNo} style={pos(spot)} aria-hidden="true">
            {k + 1}
          </span>
        ))}
      {ghostAt !== null && (
        <span className={s.ghost} style={pos(ghostAt)} aria-hidden="true">
          <Mal seat={g.turn} ghost />
          {catchAt && <b className={s.catchTag}>{u.catchTag}</b>}
        </span>
      )}
      {walk && walking !== null && (
        <span className={`${s.mal} ${s.walking}`} style={pos(walking === -2 ? 0 : walking)} aria-hidden="true">
          <Mal seat={walk.seat} n={walk.count} />
        </span>
      )}
      {finding && (
        <div className={s.centreCard} role="status">
          <b>{u.finding}</b>
          <small>{u.seated(view?.seats.filter((p) => p && !p.bot).length || 1, players)}</small>
        </div>
      )}
      {seal}
      {toast && !over && (
        <span key={toast.key} className={s.toast} role="status">
          {toast.text}
        </span>
      )}
    </div>
  );

  // ---- the tags on the rope ----
  const tagCount = finding ? players : count;
  const tags: ReactNode[] = [];
  for (let seat = 0; seat < tagCount; seat++) {
    const sp = online ? view?.seats[seat] : null;
    if (finding && (!sp || (sp.bot && seat !== me))) {
      tags.push(
        <div key={seat} className={s.tag} data-wait="">
          <span className={s.string} aria-hidden="true" />
          <div className={s.card}>
            <span className={s.av} data-wait="">
              ?
            </span>
            <span className={s.who}>
              <b>{u.looking}</b>
            </span>
          </div>
        </div>,
      );
      continue;
    }
    let avatar: ReactNode;
    let lv: string | null = null;
    let cc: string | undefined;
    if (online) {
      const fl = sp && !sp.bot ? parseFlair(sp.hat) : null;
      avatar = sp?.bot ? <HopFace mood="idle" size={32} /> : fl && sp ? <FramedAvatar name={sp.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : null;
      lv = sp && !sp.bot ? `Lv ${sp.level ?? 1}` : null;
      cc = sp && !sp.bot && sp.cc && /^[A-Z]{2}$/.test(sp.cc) ? sp.cc : undefined;
    } else if (mode === "2p") avatar = null;
    else if (seat === 0) {
      avatar = <FramedAvatar name={t.you} frame={eq?.frame ?? "none"} avatar={eq?.avatar ?? "letter"} size="sm" />;
      lv = `Lv ${myLevel}`;
    } else avatar = <HopFace mood={seat === g.turn && !over ? "think" : "idle"} size={32} />;
    if (!avatar)
      avatar = (
        <span className={s.av} style={{ background: AV[seat] }}>
          {nameOf(seat).slice(0, 1).toUpperCase()}
        </span>
      );
    const active = !over && !finding && g.winner === null && seat === g.turn;
    const mine = online ? seat === me : mode === "2p" || seat === 0;
    let sub = lv ?? "";
    if (over) sub = homeOf(seat) === (g.pieces[seat]?.length ?? 4) ? u.allHome(homeOf(seat)) : u.someHome(homeOf(seat));
    else if (active && mine) sub = lv && mode !== "2p" ? `${lv} · ${u.yourTurn}` : u.yourTurn;
    else if (active) sub = clock !== null ? `${u.thinking} 0:${String(clock).padStart(2, "0")}` : u.thinking;
    const place = over ? over.places.indexOf(seat) : -1;
    tags.push(
      <div key={seat} className={s.tag} data-active={active || undefined} style={{ "--pc": LACQUER[seat][0], "--pd": LACQUER[seat][1] } as CSSProperties}>
        <span className={s.string} aria-hidden="true" />
        <div className={s.card}>
          {place >= 0 && <span className={s.place}>{u.places[place]}</span>}
          <div className={s.cardTop}>
            <span className={s.avWrap}>{avatar}</span>
            <span className={s.who}>
              <span className={s.nameRow}>
                <b>{nameOf(seat)}</b>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {cc && <img src={`/flags/${cc.toLowerCase()}.svg`} alt={cc} width={16} height={12} loading="lazy" />}
              </span>
              {sub && <small>{sub}</small>}
            </span>
          </div>
          {tagSeat(seat)}
        </div>
        {bubble && bubble.seat === seat && (
          <span key={bubble.key} className={s.bubble} role="status">
            {bubble.text}
          </span>
        )}
      </div>,
    );
  }

  // ---- the line, slips and buttons ----
  const turnName = nameOf(g.turn);
  let lineT = "";
  let lineS = "";
  if (over) {
    const thrown = g.thrown?.[over.winner] ?? 0;
    lineT = over.resigned ? u.resigned : mode !== "2p" && over.winner === me ? u.winIn(thrown) : u.wonIn(winnerName, thrown);
    lineS = u.endSub(g.caught[over.winner] ?? 0, g.mo[over.winner] ?? 0, g.stacked[over.winner] ?? 0);
  } else if (finding) {
    lineT = u.finding;
  } else if (canThrow) {
    const lastRoll = g.rolls[g.rolls.length - 1];
    if (g.rolls.length && (lastRoll === 4 || lastRoll === 5)) {
      lineT = u.lineAgain(t.call[lastRoll]);
      lineS = mode === "2p" ? `${turnName} · ${u.lineAgainSub}` : u.lineAgainSub;
    } else {
      lineT = mode === "2p" ? `${t.turnOf(turnName)} · ${u.lineThrow}` : u.lineThrow;
      lineS = u.lineThrowSub;
    }
  } else if (canAct && curRoll !== null) {
    lineT = u.lineMove(curRoll);
    if (armedMove) {
      if (catchAt) {
        const victim = g.pieces.findIndex((ps, o) => o !== g.turn && ps.some((p) => sameSpot(p, armedMove.to)));
        lineS = u.subCatch(nameOf(victim));
      } else if (armedMove.to.at === -2) lineS = u.subHome;
      else if (g.pieces[g.turn].some((p, k) => k !== armedMove.piece && sameSpot(p, armedMove.to) && !sameSpot(p, g.pieces[g.turn][armedMove.piece]))) lineS = u.subStack;
      else if (CORNERS.has(armedMove.to.at) && armedMove.to.r === 0) lineS = u.subCorner;
      else lineS = u.subPlain;
    } else lineS = u.subPlain;
  } else if (live || busy) {
    lineT = mineToPlay(g) ? (mode === "2p" ? t.turnOf(turnName) : o.yourTurn) : o.theirTurn(turnName);
    lineS = online && clock !== null && !mineToPlay(g) ? u.toMove(clock) : isHops(g.turn) ? t.hop.thinking : "";
  }

  const slipsShown = !over && !finding && (g.rolls.length > 0 || (used.turn === g.turn && used.rolls.length > 0));
  const slips = slipsShown ? (
    <div className={s.slips}>
      {mineToPlay(g) && g.rolls.length > 0 && <span className={s.slipsLabel}>{u.throws}</span>}
      <div className={s.slipRow} role="group" aria-label={u.throws}>
        {used.turn === g.turn &&
          used.rolls.map((r, k) => (
            <span key={`u${k}`} className={s.slip} data-used="">
              <i>{BRUSH[r]}</i>
              <span>
                <b>{t.call[r]}</b>
                <small>{u.thrown}</small>
              </span>
            </span>
          ))}
        {g.rolls.map((r, k) => {
          const pickable = canAct && rolls.length > 1 && rolls.includes(r);
          return (
            <button
              key={`r${k}`}
              type="button"
              className={s.slip}
              data-on={(canAct && r === curRoll) || undefined}
              disabled={!pickable}
              onClick={() => {
                setRoll(r);
                setArmed(null);
                yutSfx.pick();
              }}
            >
              <i>{BRUSH[r]}</i>
              <span>
                <b>{t.call[r]}</b>
                <small>{t.steps(r)}</small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  ) : null;

  const throwBtn = canThrow ? (
    <div className={s.throwWrap}>
      <button type="button" className={s.lacquer} data-small="" onClick={doThrow} aria-label={u.throwBtn}>
        <Bundle />
        <span className={s.sheen} aria-hidden="true" />
      </button>
      <span className={s.lacquerLabel}>{u.throwBtn}</span>
    </div>
  ) : null;

  const shownSticks = sticks ?? { flat: [false, true, false, true], v: 0, key: 0, tumbling: false };
  const zone = (
    <div className={s.zone}>
      <ThrowZone flat={shownSticks.flat} call={sticks && sticks.v !== 0 ? sticks.v : null} tumble={shownSticks.tumbling} back={g.back !== false} k={shownSticks.key} />
      {sticks && !sticks.tumbling && sticks.v !== 0 && (
        <span className={s.zoneSub}>
          {t.call[sticks.v]} · {t.steps(sticks.v)}
        </span>
      )}
    </div>
  );

  const buttons = over ? (
    <div className={s.endBtns}>
      <button type="button" className={s.redPill} onClick={again}>
        {online ? o.rematch : mode === "2p" ? u.playAgain : u.rematch}
      </button>
      {mode !== "2p" && (
        <button type="button" className={s.pill} onClick={newPlayers}>
          {u.newPlayers}
        </button>
      )}
      <button type="button" className={s.pill} onClick={toMenu}>
        {c.menu}
      </button>
    </div>
  ) : finding ? (
    <div className={s.actions}>
      <button type="button" className={s.pill} onClick={cancelFind}>
        {u.cancel}
      </button>
    </div>
  ) : mode !== "2p" && live ? (
    <div className={s.actions}>
      <button type="button" className={s.pill} data-armed={armedResign || undefined} onClick={resign}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
        </svg>
        {armedResign ? u.resignSure : u.resign}
      </button>
    </div>
  ) : null;

  const hopsHere = mode === "2p";
  const title = t.title;
  const modeSub = mode === "2p" ? u.sameDevice : finding ? u.finding : online ? o.online : hopsName(locale);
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
        modeSub,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <YutStart
            api={api}
            locale={locale}
            title={title}
            lead={t.help}
            table={table}
            canOnline={!embedded && table.available !== false}
            players={players}
            onPlayers={(n) => {
              setPlayers(n);
              store(PLAYERS, n);
              yutSfx.pick();
            }}
            rules={rules}
            onRules={(r) => {
              setRules(r);
              store(RULES_KEY, r);
              yutSfx.pick();
            }}
            onPlay={() => api.play()}
            onSame={() => {
              beginTwo();
              api.close();
            }}
            onJoined={() => {
              freshGame(players, rules);
              setFinding(false);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="yutnori"
      modes={[
        { id: "play", label: "" },
        { id: "online", label: o.online },
      ]}
      mode={online && !finding ? "online" : "play"}
      onMode={(m) => {
        if (m === "online") {
          if (table.phase !== "idle") table.leave();
          freshGame(players, rules);
          setFinding(false);
          setMode("online");
        } else startMatch();
      }}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={t.help}
      lesson={hopsHere && hint ? t.teachMove(t.call[hint.roll]) : null}
      teach={hopsHere ? { onClick: teach, disabled: !canAct } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={LACQUER.map((l) => l[0])} plates /> : undefined}
    >
      <div className={s.mat} data-mode={mode} data-over={over ? "" : undefined} data-won={over && iWon ? "" : undefined}>
        <div className={s.rope} aria-hidden="true" />
        <div className={s.tags} data-n={tagCount}>
          {tags}
        </div>
        <div className={s.main}>
          <div className={s.boardCell}>{board}</div>
          <div className={s.side}>
            {!over && !finding && zone}
            {slips}
            <div className={s.lineRow}>
              <div className={s.line} role="status" aria-live="polite">
                {lineT && <b>{lineT}</b>}
                {lineS && <small>{lineS}</small>}
              </div>
              {throwBtn}
            </div>
            {buttons}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
