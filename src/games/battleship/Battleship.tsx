"use client";

/**
 * Sea Battle "Chart Room" (Shoaib approved the canvas "Sea Battle: start, battle, online and chat", 30 Nov 2026; he asked for
 * it to be really good, it's one of the most played games). A navy chart table at night: the other side's waters are the big
 * parchment chart you fire at (their name, flag and level on its cartouche), your own waters a smaller chart beside it, and
 * under that the Fleet log, both fleets ship by ship. Phones stack it: their chart, the turn line, your chart small with your
 * fleet beside it. The end shows on the charts themselves (their whole fleet, a stamp, the numbers): no separate card.
 *
 * Play finds an opponent (a quick table; a filler takes the seat if nobody comes), and you lay out your fleet while it looks.
 * Without a table server (embeds, offline) the opponent plays on this device. A friend code is ready on the start screen.
 * No vs-Hops levels and no Hops in a match (the hard rule of 29 Nov 2026); no confetti, no loud sound at a loss.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";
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
import type { Rival } from "../streetfootball/rivals";
import { hopsRival } from "../shared/hopsRoom";
import { N, aim, allSunk, boatAt, cellsOf, fire, fitsAt, isSunk, randomFleet, FLEET, type Boat, type Board } from "./engine";
import { Chart, cellName, gridInset, kindOf, shipIndex } from "./art";
import { bsStrings } from "./strings";
import { bsUi } from "./ui";
import { bsSfx } from "./audio";
import { SeaStart } from "./SeaStart";
import s from "./battleship.module.css";

const ID = "battleship";
type Mode = "local" | "online";
type Phase = "place" | "you" | "them" | "over";
/** What the table sends this seat (tables/src/plugins/battleship.ts). Never the other fleet while it floats. */
type OnlineG = {
  phase: "place" | "fire";
  placed: [boolean, boolean];
  mine: Board | null;
  theirs: { shots: number[]; hits: number[]; sunk: KBoat[]; afloat: number; left?: KBoat[] };
  last: { by: 0 | 1; cell: number; result: "miss" | "hit" | "sunk" } | null;
};
/** A boat of theirs with `k`: which of the two threes it is (0 rowboat, 1 sailboat). */
type KBoat = Boat & { k?: number };
type Over = { result: "won" | "lost" | "draw" };
const EMPTY: Board = { boats: [], shots: [] };

/** Longest run of hits in a row among a list of shots (a miss ends the run, and a turn). */
function longestRun(shots: number[], isHit: (c: number) => boolean) {
  let best = 0;
  let run = 0;
  for (const c of shots) {
    run = isHit(c) ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}
/** Hits since your last miss: the streak the turn line counts. */
function currentRun(shots: number[], isHit: (c: number) => boolean) {
  let run = 0;
  for (let i = shots.length - 1; i >= 0 && isHit(shots[i]); i--) run++;
  return run;
}
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** A cartouche: who these waters belong to, and what's left of them. */
function Cartouche({ title, sub, face, flag, left, leftLabel, active }: { title: string; sub: string; face: ReactNode; flag?: string; left?: number; leftLabel?: string; active?: boolean }) {
  return (
    <div className={s.cart} data-active={active || undefined}>
      <span className={s.cartFace}>{face}</span>
      <span className={s.cartWho}>
        <span className={s.cartName}>
          <b>{title}</b>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {flag && <img className={s.flag} src={`/flags/${flag.toLowerCase()}.svg`} alt={flag} width={18} height={13} loading="lazy" />}
        </span>
        <small>{sub}</small>
      </span>
      {left !== undefined && (
        <span className={s.left}>
          <small>{leftLabel}</small>
          <Pips n={left} />
        </span>
      )}
    </div>
  );
}
function Pips({ n }: { n: number }) {
  return (
    <span className={s.pips} aria-label={`${n}/5`}>
      {Array.from({ length: 5 }, (_, k) => (
        <i key={k} data-on={k < n || undefined} />
      ))}
    </span>
  );
}
function Letter({ ch, tone }: { ch: string; tone: "them" | "me" | "wait" }) {
  return (
    <span className={s.letter} data-tone={tone} aria-hidden="true">
      {ch.slice(0, 1).toUpperCase()}
    </span>
  );
}

export function Battleship({ locale }: { locale: Locale }) {
  const t = bsStrings[locale];
  const u = bsUi[locale];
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
  const [phase, setPhaseState] = useState<Phase>("place");
  const phaseRef = useRef<Phase>("place");
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  /** Your fleet while you lay it out (both modes). */
  const [draft, setDraft] = useState<Boat[]>(() => randomFleet());
  /** Ready pressed: locked locally, sent to the table as soon as it can take it. */
  const [ready, setReady] = useState(false);
  const [mine, setMine] = useState<Board>(EMPTY);
  const [theirs, setTheirs] = useState<Board>(EMPTY);
  const mineRef = useRef<Board>(EMPTY);
  const theirsRef = useRef<Board>(EMPTY);
  const [rival, setRival] = useState<Rival | null>(null);
  const [finding, setFinding] = useState<{ local: boolean } | null>(null);
  const [over, setOver] = useState<Over | null>(null);
  const [aimAt, setAimAt] = useState<number | null>(null);
  const [lastMine, setLastMine] = useState<number | null>(null);
  const [lastTheirs, setLastTheirs] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [openStart, setOpenStart] = useState(0);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<string | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) {
        bsSfx.ping();
        setBubble(o.emotes[id] ?? "");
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
    // the end shows on the charts (the approved canvas: no separate card)
    setEnd: (e) => {
      if (e) setOver({ result: e.result ?? "draw" });
    },
    say,
    sounds: { won: bsSfx.won, lost: bsSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const og = online && view?.g ? (view.g as OnlineG) : null;
  const me = view?.you ?? 0;
  const themSeat = view?.seats[1 - me] ?? null;
  const iPlaced = !!og && og.placed[me];

  const lastChat = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!lastChat || lastChat.seat === table.view?.you || chatOpen.now || Date.now() - lastChat.at > 10_000) return;
    setBubble(lastChat.text);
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
    try {
      localStorage.removeItem("gl-bs-save");
    } catch {
      /* storage unavailable */
    }
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- Play ---------------- */
  function freshFleet() {
    setDraft(randomFleet());
    setReady(false);
    setAimAt(null);
    setLastMine(null);
    setLastTheirs(null);
    setOver(null);
    setEnd(null);
  }
  function startMatch() {
    unlock();
    clearTimers();
    seenRound.current = -1;
    freshFleet();
    setPhase("place");
    if (!embedded && table.available !== false) {
      setMode("online");
      setFinding({ local: false });
      table.setProblem(null);
      void table.quickMatch(false, 2);
    } else {
      // no table server (no internet, or an embed): Hops is the other side, at Easy, straight away
      setMode("local");
      setFinding(null);
      setRival(hopsRival(locale));
    }
  }
  /** Ready: lock the fleet. Offline the battle starts (once the opponent is there); online it goes to the table. */
  function pressReady() {
    unlock();
    if (ready) return;
    setReady(true);
    bsSfx.bell();
    if (modeRef.current === "local" && !finding) beginLocal();
  }
  // offline: Ready pressed while still looking, then the opponent arrives
  useEffect(() => {
    if (mode === "local" && ready && !finding && rival && phaseRef.current === "place") beginLocal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finding, rival]);
  function beginLocal() {
    const m: Board = { boats: draft, shots: [] };
    const th: Board = { boats: randomFleet(), shots: [] };
    mineRef.current = m;
    theirsRef.current = th;
    setMine(m);
    setTheirs(th);
    // whoever goes first changes from match to match
    const first: Phase = Math.random() < 0.5 ? "you" : "them";
    setPhase(first);
    if (first === "them") later(theirShot, 1100);
    else bsSfx.turn();
  }
  // online: send the fleet once the table is in its placing step and Ready is pressed
  useEffect(() => {
    if (!online || !ready || !og || og.phase !== "place" || iPlaced || view?.status !== "playing") return;
    table.send({ t: "move", m: { boats: draft } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ready, og?.phase, iPlaced, view?.status]);
  // the quick table started: the looking turns into the opponent's name
  useEffect(() => {
    if (finding && !finding.local && view?.status === "playing") {
      setFinding(null);
      bsSfx.knock();
    }
  }, [finding, view?.status]);
  // a new round at the table (rematch): a fresh fleet to lay out
  const seenRound = useRef(-1);
  useEffect(() => {
    if (!online || !view) return;
    if (view.round !== seenRound.current && view.status === "playing") {
      // the first round keeps the fleet laid out (and Ready pressed) while it looked for the opponent
      if (seenRound.current >= 0) freshFleet();
      seenRound.current = view.round;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);
  // the table is gone (Leave, or it closed): back to the start screen
  const wasAtTable = useRef(false);
  useEffect(() => {
    if (!online) return;
    if (table.phase !== "idle") wasAtTable.current = true;
    else if (wasAtTable.current && !finding) {
      wasAtTable.current = false;
      setOver(null);
      setMode("local");
      setOpenStart((n) => n + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, table.phase]);

  /* ---------------- the battle on this device ---------------- */
  function theirShot() {
    if (phaseRef.current !== "them") return;
    const m = mineRef.current;
    const cell = aim(m, "easy");
    const r = fire(m, cell);
    mineRef.current = r.board;
    setMine(r.board);
    setLastMine(cell);
    if (r.result === "miss") {
      bsSfx.splash();
      later(() => {
        setPhase("you");
        bsSfx.turn();
      }, 500);
      return;
    }
    bsSfx.struck();
    haptic([20, 30, 20]);
    if (allSunk(r.board)) {
      finishLocal("lost");
      return;
    }
    later(theirShot, 800 + Math.random() * 500);
  }
  function finishLocal(result: "won" | "lost") {
    setPhase("over");
    const r = finishVs(ID, "easy", result, profile);
    setProfile(r.profile);
    if (result === "won") bsSfx.won();
    else bsSfx.lost();
    setOver({ result });
  }
  const shootLocal = (cell: number) => {
    if (phaseRef.current !== "you" || theirsRef.current.shots.includes(cell)) return;
    const r = fire(theirsRef.current, cell);
    theirsRef.current = r.board;
    setTheirs(r.board);
    setLastTheirs(cell);
    bsSfx.fire();
    if (r.result === "miss") {
      bsSfx.splash();
      setPhase("them");
      later(theirShot, 1100);
      return;
    }
    if (r.result === "sunk") bsSfx.sunk();
    else bsSfx.hit();
    haptic(r.result === "sunk" ? [10, 30, 10, 30] : 10);
    if (allSunk(r.board)) finishLocal("won");
  };

  /* ---------------- online: follow the table's shots ---------------- */
  const seenShot = useRef("");
  useEffect(() => {
    if (!online || !view || !og?.last) return;
    const key = `${view.round}:${og.theirs.shots.length}:${og.mine?.shots.length ?? 0}`;
    if (seenShot.current === key) return;
    seenShot.current = key;
    const { by, cell, result } = og.last;
    if (by === me) {
      setLastTheirs(cell);
      if (result === "miss") bsSfx.splash();
      else if (result === "sunk") bsSfx.sunk();
      else bsSfx.hit();
    } else {
      setLastMine(cell);
      if (result === "miss") {
        bsSfx.splash();
        bsSfx.turn();
      } else {
        bsSfx.struck();
        haptic([20, 30, 20]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.theirs?.shots?.length, og?.mine?.shots?.length, view?.round]);
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- what's on screen ---------------- */
  useTick(online && view?.status === "playing", 1000);
  const placing = online ? !og || og.phase === "place" || !!finding : phase === "place";
  const battleOver = !!over;
  const myTurn = online ? !!og && og.phase === "fire" && view?.status === "playing" && view.turn === me : phase === "you";
  const myBoard: Board = online ? (og?.mine ?? { boats: draft, shots: [] }) : phase === "place" ? { boats: draft, shots: [] } : mine;
  const theirShots = online ? (og?.theirs.shots ?? []) : theirs.shots;
  const theirHitSet = new Set(online ? (og?.theirs.hits ?? []) : theirs.shots.filter((c) => boatAt(theirs, c) >= 0));
  const theirMisses = theirShots.filter((c) => !theirHitSet.has(c));
  const theirHits = theirShots.filter((c) => theirHitSet.has(c));
  const tagged: KBoat[] = theirs.boats.map((b, i) => ({ ...b, k: kindOf(theirs.boats, i) }));
  const theirSunkBoats: KBoat[] = online ? (og?.theirs.sunk ?? []) : tagged.filter((_, i) => isSunk(theirs, i));
  const theirLeft: KBoat[] = online ? (og?.theirs.left ?? []) : tagged.filter((_, i) => !isSunk(theirs, i));
  const theirAfloat = online ? (og?.theirs.afloat ?? 5) : 5 - theirSunkBoats.length;
  const myAfloat = myBoard.boats.filter((_, i) => !isSunk(myBoard, i)).length;
  const myHitSet = new Set(myBoard.shots.filter((c) => boatAt(myBoard, c) >= 0));
  const run = currentRun(theirShots, (c) => theirHitSet.has(c));

  // names, faces and flags
  const them = online ? (themSeat ? (round.nameOf(1 - me) || "…") : "…") : (rival?.name ?? "…");
  const themLevel = online ? (themSeat?.level ?? 1) : (rival?.level ?? 1);
  const lvTag = !online && rival?.hops ? "" : `Lv ${themLevel} · `;
  const themCc = online ? (themSeat?.cc && /^[A-Z]{2}$/.test(themSeat.cc) ? themSeat.cc : undefined) : rival?.cc;
  const themFlair = online && themSeat ? parseFlair(themSeat.hat) : null;
  const themFace: ReactNode = online
    ? themSeat
      ? themFlair
        ? <FramedAvatar name={themSeat.name} frame={themFlair.frame} avatar={themFlair.avatar} size="sm" />
        : <Letter ch={themSeat.name} tone="them" />
      : <Letter ch="?" tone="wait" />
    : rival
      ? <FramedAvatar name={rival.name} frame={rival.frame} avatar={rival.avatar} size="sm" />
      : <Letter ch="?" tone="wait" />;
  const mySeat = online ? view?.seats[me] : null;
  const myFlair = mySeat ? parseFlair(mySeat.hat) : profile ? parseFlair((profile as unknown as { hat?: string }).hat ?? "") : null;
  const myName = mySeat?.name ?? u.you;
  const myFace: ReactNode = myFlair ? <FramedAvatar name={myName} frame={myFlair.frame} avatar={myFlair.avatar} size="sm" /> : <Letter ch={myName} tone="me" />;
  const myCc = mySeat?.cc && /^[A-Z]{2}$/.test(mySeat.cc) ? mySeat.cc : undefined;
  const myLv = online ? (mySeat?.level ?? 1) : profile ? levelFromXp(profile.xp ?? 0).level : 1;
  const opponentHere = online ? !!themSeat && !finding : !!rival;
  const placeLeft =
    online && og?.phase === "place" && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;
  const themReady = online ? !!og && og.placed[1 - me] : !!rival;

  /* ---------------- firing: hover/tap to aim, tap again (or click) to fire ---------------- */
  const lastPointer = useRef<string>("mouse");
  const fireAt = (cell: number) => {
    unlock();
    if (!myTurn || theirShots.includes(cell)) return;
    setAimAt(null);
    if (!online) {
      shootLocal(cell);
      return;
    }
    if (og?.phase === "fire") {
      table.send({ t: "move", m: { cell } });
      bsSfx.fire();
    }
  };
  const onCell = (cell: number) => {
    if (!myTurn || theirShots.includes(cell)) return;
    if (lastPointer.current === "mouse" || aimAt === cell) fireAt(cell);
    else {
      setAimAt(cell);
      bsSfx.turn();
    }
  };
  const onGridKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (!myTurn) return;
    const d: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -N, ArrowDown: N };
    if (e.key in d) {
      e.preventDefault();
      const cur = aimAt ?? 44;
      const next = cur + d[e.key];
      const sameRow = Math.floor(next / N) === Math.floor(cur / N);
      if (next >= 0 && next < N * N && (d[e.key] === -N || d[e.key] === N || sameRow)) setAimAt(next);
    } else if ((e.key === "Enter" || e.key === " ") && aimAt !== null) {
      e.preventDefault();
      fireAt(aimAt);
    }
  };

  /* ---------------- laying out the fleet: drag to move, tap to turn ---------------- */
  const placeRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ i: number; dr: number; dc: number; x0: number; y0: number; moved: boolean } | null>(null);
  const [dragTo, setDragTo] = useState<{ i: number; b: Boat; ok: boolean } | null>(null);
  const canEdit = placing && !ready && !battleOver;
  const cellAt = (x: number, y: number, el: HTMLElement | null, labels = true) => {
    const r = el?.getBoundingClientRect();
    if (!r) return null;
    const inset = gridInset(labels) * r.width;
    const k = (r.width - 2 * inset) / N;
    return { r: Math.floor((y - r.top - inset) / k), c: Math.floor((x - r.left - inset) / k) };
  };
  const onPlaceDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (!canEdit || e.button !== 0) return;
    const p = cellAt(e.clientX, e.clientY, placeRef.current);
    if (!p) return;
    const i = boatAt({ boats: draft, shots: [] }, p.r * N + p.c);
    if (i < 0) return;
    unlock();
    drag.current = { i, dr: p.r - draft[i].r, dc: p.c - draft[i].c, x0: e.clientX, y0: e.clientY, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* gone */
    }
  };
  const onPlaceMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 8) return;
    d.moved = true;
    const p = cellAt(e.clientX, e.clientY, placeRef.current);
    if (!p) return;
    const b0 = draft[d.i];
    const b = { ...b0, r: Math.max(0, Math.min(N - 1, p.r - d.dr)), c: Math.max(0, Math.min(N - 1, p.c - d.dc)) };
    setDragTo({ i: d.i, b, ok: fitsAt(draft, d.i, b) });
  };
  const onPlaceUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.moved) {
      // a tap turns the boat about its first square (or stays put if it can't)
      const b0 = draft[d.i];
      const b = { ...b0, vertical: !b0.vertical };
      if (fitsAt(draft, d.i, b)) {
        setDraft(draft.map((x, k) => (k === d.i ? b : x)));
        bsSfx.knock();
      } else bsSfx.bump();
      return;
    }
    const to = dragTo;
    setDragTo(null);
    if (to && to.ok) {
      setDraft(draft.map((x, k) => (k === to.i ? to.b : x)));
      bsSfx.knock();
    } else bsSfx.bump();
  };
  const shuffle = () => {
    unlock();
    if (!canEdit) return;
    setDraft(randomFleet());
    bsSfx.knock();
  };

  /* ---------------- leaving, rematch ---------------- */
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
    clearTimers();
    finishLocal("lost");
  };
  const toMenu = () => {
    clearTimers();
    if (online || table.phase !== "idle") table.leave();
    setFinding(null);
    setOver(null);
    setMode("local");
    setPhase("place");
    setOpenStart((n) => n + 1);
  };
  const again = () => {
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    clearTimers();
    freshFleet();
    setPhase("place");
  };
  const newOpponent = () => {
    if (online) table.leave();
    startMatch();
  };
  const cancelFind = () => {
    clearTimers();
    if (finding && !finding.local) table.leave();
    setFinding(null);
    setMode("local");
    setOpenStart((n) => n + 1);
  };

  /* ---------------- pieces of the screen ---------------- */
  const drawnDraft = draft.map((b, i) => (dragTo && dragTo.i === i ? { b: dragTo.b, kind: kindOf(draft, i), bad: !dragTo.ok } : { b, kind: kindOf(draft, i), ghost: dragTo?.i === i }));
  const myBoats = myBoard.boats.map((b, i) => ({ b, kind: kindOf(myBoard.boats, i) }));
  const theirSunk = theirSunkBoats.map((b) => ({ b, kind: b.k ?? 0 }));
  const sunkRows = new Set<number>(theirSunk.map((x) => shipIndex(x.b.len, x.kind)));
  const theirLeftShown = battleOver ? theirLeft.map((b) => ({ b, kind: b.k ?? 0 })) : [];
  const yoursHits = FLEET.map((_, i) => {
    const b = myBoard.boats.find((x, k) => shipIndex(x.len, kindOf(myBoard.boats, k)) === i);
    return b ? cellsOf(b).filter((c) => myHitSet.has(c)).length : 0;
  });

  // the turn line
  let turnTone: "you" | "them" | "hit" = "them";
  let turnText = "";
  let turnSub = "";
  if (myTurn) {
    turnTone = "you";
    const last = online ? og?.last : lastTheirs !== null ? { by: me, cell: lastTheirs, result: theirHitSet.has(lastTheirs) ? (theirSunkBoats.some((b) => cellsOf(b).includes(lastTheirs)) ? "sunk" : "hit") : "miss" } : null;
    if (last && last.by === me && last.result !== "miss") turnText = last.result === "sunk" ? u.sunkAgain : u.hitAgain;
    else turnText = u.yourShot;
    turnSub = aimAt !== null && lastPointer.current !== "mouse" ? u.tapAgain(cellName(aimAt)) : run >= 2 ? `${u.yourShot} · ${u.streak(run)}` : u.tapSquare;
  } else if (!battleOver) {
    turnText = u.theirTurn(them);
    turnSub = online && view?.turnEnds ? `${u.aimingAtYou} · ${fmt(Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)))}` : u.aimingAtYou;
  }

  const fleetRows = (mine: boolean) =>
    u.ships.map((name, i) => {
      const len = [5, 4, 3, 3, 2][i];
      const hit = mine ? yoursHits[i] : 0;
      const sunk = mine ? hit >= len : sunkRows.has(i);
      return (
        <li key={i} className={s.shipRow} data-sunk={sunk || undefined}>
          <span className={s.shipName}>{name}</span>
          <span className={s.shipPips}>
            {Array.from({ length: len }, (_, k) => (
              <i key={k} data-tone={sunk || k < hit ? "hit" : mine ? "ok" : "unknown"} />
            ))}
          </span>
        </li>
      );
    });

  const theirChart = (uid: string) => (
    <div className={s.chartWrap} data-live={myTurn || undefined}>
      <Chart
        uid={uid}
        hits={theirHits}
        misses={theirMisses}
        last={lastTheirs}
        sunk={theirSunk}
        boats={theirLeftShown}
        aim={myTurn ? aimAt : null}
        stamp={over ? (over.result === "won" ? { text: u.victory, color: "#d8452b", rot: -9 } : over.result === "lost" ? { text: u.sunkStamp, color: "#2c4f6a", rot: 7 } : null) : null}
      />
      {!battleOver && (
        <div
          className={s.cells}
          role="grid"
          aria-label={u.waters(them)}
          tabIndex={myTurn ? 0 : -1}
          onKeyDown={onGridKey}
          onPointerLeave={() => lastPointer.current === "mouse" && setAimAt(null)}
          style={{ ["--inset" as string]: `${gridInset(true) * 100}%` }}
        >
          {Array.from({ length: N * N }, (_, c) => {
            const shot = theirShots.includes(c);
            return (
              <button
                key={c}
                type="button"
                className={s.cell}
                disabled={!myTurn || shot}
                aria-label={`${cellName(c)}${shot ? (theirHitSet.has(c) ? ` ${t.hit}` : ` ${u.missed}`) : ""}`}
                onPointerDown={(e) => {
                  lastPointer.current = e.pointerType;
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && myTurn && !shot) setAimAt(c);
                }}
                onClick={() => onCell(c)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
  const myChart = (uid: string, labels: boolean) => (
    <div className={s.chartWrap} data-small="">
      <Chart uid={uid} labels={labels} boats={myBoats} hits={[...myHitSet]} misses={myBoard.shots.filter((c) => !myHitSet.has(c))} last={lastMine} />
    </div>
  );

  // end numbers
  const shotsN = theirShots.length;
  const hitsN = theirHits.length;
  const aimPct = shotsN ? Math.round((hitsN / shotsN) * 100) : 0;
  const longest = longestRun(theirShots, (c) => theirHitSet.has(c));

  let body: ReactNode;
  if (placing && !battleOver) {
    const cart = opponentHere ? (
      <Cartouche title={u.joined(them)} sub={`${lvTag}${themReady ? u.theyReady : u.placing}`} face={themFace} flag={themCc} />
    ) : (
      <Cartouche title={u.looking} sub={u.lookingSub} face={<Letter ch="?" tone="wait" />} />
    );
    body = (
      <div className={s.place}>
        <div className={s.placeHead}>
          <h2 className={s.h2}>{u.layOut}</h2>
          <p className={s.hint}>
            <span data-long="">{u.layHint}</span>
            <span data-short="">{u.layHintShort}</span>
          </p>
        </div>
        <div className={s.placeChart}>
          <div
            ref={placeRef}
            className={s.chartWrap}
            data-edit={canEdit || undefined}
            onPointerDown={onPlaceDown}
            onPointerMove={onPlaceMove}
            onPointerUp={onPlaceUp}
            onPointerCancel={() => {
              drag.current = null;
              setDragTo(null);
            }}
          >
            <Chart uid="pl" boats={drawnDraft} />
          </div>
        </div>
        <div className={s.placeSide}>
          <div className={s.placeCart}>
            {cart}
            {placeLeft !== null && !ready && <span className={s.timer}>{fmt(placeLeft)}</span>}
          </div>
          {!opponentHere && (
            <div className={s.sonar} aria-hidden="true">
              <span>{u.searching}</span>
              <i className={s.sweep} />
              <i className={s.blip} />
            </div>
          )}
          <div className={s.placeBtns}>
            <button type="button" className={s.ghost} onClick={shuffle} disabled={!canEdit}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>
              {t.shuffle}
            </button>
            <button type="button" className={s.brass} onClick={pressReady} disabled={ready} data-done={ready || undefined}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5 9-10" />
              </svg>
              {t.ready}
            </button>
          </div>
          {(ready || placeLeft !== null) && <p className={s.note}>{ready ? u.readyWait(opponentHere ? them : "…") : u.readyNote(fmt(placeLeft ?? 0))}</p>}
          {finding && (
            <button type="button" className={s.link} onClick={cancelFind}>
              {o.cancel}
            </button>
          )}
        </div>
      </div>
    );
  } else {
    const theirCart = (
      <Cartouche
        title={u.waters(them)}
        sub={battleOver ? `${lvTag}${theirAfloat === 0 ? u.allSunk : u.leftHidden(theirAfloat)}` : `${lvTag}${myTurn ? u.yourTarget : u.aimingYou}`}
        face={themFace}
        flag={themCc}
        left={theirAfloat}
        leftLabel={t.boatsLeft}
        active={myTurn}
      />
    );
    const turnRow = battleOver ? null : (
      <div className={s.turnRow}>
        <div className={s.turn} data-tone={turnTone} role="status">
          <i />
          <span>
            <b>{turnText}</b>
            <small>{turnSub}</small>
          </span>
        </div>
        <button type="button" className={`${s.ghost} ${s.resign}`} data-armed={armed || undefined} onClick={resign}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 21V4h11l-2 4 2 4H5" />
          </svg>
          {armed ? `${u.resign}?` : u.resign}
        </button>
      </div>
    );
    const endPanel = over ? (
      <div className={s.endPanel}>
        <span className={s.kick}>{u.matchOver}</span>
        <h2 className={s.endTitle}>{over.result === "won" ? u.youSank(them) : over.result === "lost" ? u.theySank(them) : u.matchOver}</h2>
        <p className={s.endSub}>{over.result === "won" ? u.stillAfloat(myAfloat) : theirLeftShown.length ? u.shownHid : ""}</p>
        <dl className={s.stats}>
          <div>
            <dt>{u.shots}</dt>
            <dd>{shotsN}</dd>
          </div>
          <div>
            <dt>{u.hits}</dt>
            <dd>{hitsN}</dd>
          </div>
          <div>
            <dt>{u.aim}</dt>
            <dd>{aimPct}%</dd>
          </div>
          <div>
            <dt>{u.longest}</dt>
            <dd>{u.hitsN(longest)}</dd>
          </div>
        </dl>
        <div className={s.endBtns}>
          <button type="button" className={`${s.brass} ${s.big}`} onClick={again}>
            {o.rematch}
          </button>
          <div>
            <button type="button" className={s.ghost} onClick={newOpponent}>
              {u.newOpponent}
            </button>
            <button type="button" className={s.ghost} onClick={toMenu}>
              {cz.menu}
            </button>
          </div>
        </div>
      </div>
    ) : null;
    body = (
      <div className={s.battle} data-over={battleOver || undefined}>
        <div className={s.main}>
          <div className={s.theirCart}>
            {theirCart}
            {bubble && (
              <p className={s.bubble} role="status">
                {bubble}
              </p>
            )}
          </div>
          <div className={s.bigChart}>{theirChart("e")}</div>
        </div>
        <div className={s.side}>
          {turnRow}
          {endPanel}
          {!battleOver && (
            <>
              <div className={s.mineCard} data-active={(!myTurn && !battleOver) || undefined}>
                <Cartouche
                  title={u.yourWaters}
                  sub={online && themSeat ? u.fired(them, myBoard.shots.length) : `Lv ${myLv}`}
                  face={myFace}
                  flag={myCc}
                  left={myAfloat}
                  leftLabel={t.boatsLeft}
                />
                <div className={s.mineBody}>
                  <div className={s.smallChart}>{myChart("m", true)}</div>
                  <ul className={s.phoneFleet} aria-label={u.yourBoats}>
                    {fleetRows(true)}
                    <li className={s.sunkOf}>{u.sunkOf(theirSunkBoats.length)}</li>
                  </ul>
                </div>
              </div>
              <section className={s.log} aria-label={u.fleetLog}>
                <h3>{u.fleetLog}</h3>
                <div className={s.logCols}>
                  <div>
                    <span className={s.logHead}>{u.theirs}</span>
                    <ul>{fleetRows(false)}</ul>
                  </div>
                  <div>
                    <span className={s.logHead}>{u.yours}</span>
                    <ul>{fleetRows(true)}</ul>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    );
  }

  const modeSub = finding ? u.looking : opponentHere ? `vs ${them}` : u.layOut;
  return (
    <GameShell
      locale={locale}
      room={{
        id: ID,
        title,
        board: true,
        flat: true,
        hopInGame: true,
        modeSub,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <SeaStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            onPlay={() => api.play()}
            onJoined={() => {
              seenRound.current = -1;
              setOver(null);
              setFinding(null);
              freshFleet();
              setPhase("place");
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="battleship"
      modes={[{ id: "play", label: "" }]}
      mode="play"
      onMode={() => startMatch()}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={u.help}
      teach={null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#ecd49a", "#8fc3dc"]} plates /> : undefined}
    >
      <div className={s.sea} data-mode={mode}>
        {body}
      </div>
    </GameShell>
  );
}

export { cellsOf };
