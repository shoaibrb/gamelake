"use client";

/**
 * Isolation (Abluka) "Stone & sunflower" (Shoaib approved the canvas "Isolation: Stone & sunflower", 1 Dec 2026, replacing the cobalt
 * "Tile frieze"). A pale stone floor; the board is a stone tray of white tiles, a blocked tile a dark pit; your piece is a sunflower
 * dome, the other side's teal. Computers: the two steps of a turn on top (1 Move · 2 Block), their card left of the board, yours
 * right (a big "ways out" number, set dots, flag, the clock online). Phones stack: their card, the board, yours, the steps. The end
 * shows on the board: the trapped piece cracks, places stamped on the cards, a plaque with the result (no end card).
 *
 * Play finds an opponent (a quick table; a filler takes the seat if nobody comes; without a table server Hops plays here at
 * Easy). A friend code is ready on the start screen. Same device = two people on one device, with Hops' hint and Undo. No
 * difficulty picker, no Hops in a match, no confetti, no loud sound at a loss.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, sfx, unlock } from "../shared/sfx";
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
import { blocksFor, botAction, movesFor, newState, other, squareName, stepBlock, stepMove, teach, type Action, type Lesson, type Side, type State } from "./engine";
import { isoStrings } from "./strings";
import { isoUi } from "./ui";
import { isoSfx } from "./sounds";
import { Board, type Mark } from "./Board";
import { IsoStart, readSets, saveSets } from "./IsoStart";
import s from "./isolation.module.css";

const ID = "isolation";
type Mode = "local" | "2p" | "online";
type Over = { winSide: Side; sub: string; final: [number, number] };
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

function Letter({ ch, side }: { ch: string; side: Side | 2 }) {
  return (
    <span className={s.letter} data-side={side} aria-hidden="true">
      {ch.slice(0, 1).toUpperCase()}
    </span>
  );
}

/** A player's medallion in the frieze: face, name and flag, what they're doing, set dots, the clock, and the big ways out. */
function Medallion({
  face,
  name,
  flag,
  status,
  dots,
  ways,
  waysLabel,
  active,
  clock,
  stamp,
  bubble,
  where,
}: {
  face: ReactNode;
  name: string;
  flag?: string;
  status: string;
  dots: [number, number];
  ways: string;
  waysLabel: string;
  active?: boolean;
  clock?: string | null;
  stamp?: string;
  bubble?: string | null;
  where: "top" | "bottom";
}) {
  return (
    <div className={s.medal} data-where={where} data-on={active || undefined}>
      <span className={s.face}>{face}</span>
      <span className={s.who}>
        <span className={s.name}>
          <b>{name}</b>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {flag && <img className={s.flag} src={`/flags/${flag.toLowerCase()}.svg`} alt={flag} width={18} height={13} loading="lazy" />}
        </span>
        <span className={s.status}>
          <span>{status}</span>
          {dots[1] > 0 && (
            <span className={s.dots} aria-hidden="true">
              {Array.from({ length: dots[1] }, (_, k) => (
                <i key={k} data-on={k < dots[0] || undefined} />
              ))}
            </span>
          )}
        </span>
      </span>
      {clock && <span className={s.clock}>{clock}</span>}
      <span className={s.ways}>
        <b>{ways}</b>
        <small>{waysLabel}</small>
      </span>
      {stamp && <span className={s.stamp}>{stamp}</span>}
      {bubble && (
        <span className={s.bubble} role="status">
          {bubble}
        </span>
      )}
    </div>
  );
}

export function Isolation({ locale }: { locale: Locale }) {
  const r = isoStrings[locale];
  const u = isoUi[locale];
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
  const [sets, setSets] = useState(3);
  const setsRef = useRef(3);
  setsRef.current = sets;
  const [g, setG] = useState<State>(() => newState(0));
  const gref = useRef(g);
  const [stack, setStack] = useState<State[]>([]);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const scoreRef = useRef<[number, number]>([0, 0]);
  const [setWon, setSetWon] = useState<Side | null>(null);
  const [over, setOver] = useState<Over | null>(null);
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [teaching, setTeaching] = useState(false);
  const [lesson, setLesson] = useState<(Lesson & { text: string }) | null>(null);
  const [rival, setRival] = useState<Rival | null>(null);
  const [finding, setFinding] = useState(false);
  const [armed, setArmed] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [openStart, setOpenStart] = useState(0);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const turns = useRef(0);

  const commit = (st: State) => {
    gref.current = st;
    setG(st);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  const clearAll = () => {
    reqId.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  /* ---------------- the online table ---------------- */
  const [bubble, setBubble] = useState<string | null>(null);
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat !== table.view?.you) {
        isoSfx.knock();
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
    // the end shows on the board (the approved canvas: no separate card)
    setEnd: (e) => {
      if (e) onlineEnd(e.result ?? "draw");
    },
    say,
    sounds: { won: isoSfx.won, lost: isoSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const og = online ? (round.view?.g as State | undefined) : undefined;
  const me: Side = online ? (view?.you === 1 ? 1 : 0) : 0;
  const themSeat = view ? (view.seats[1 - view.you] ?? null) : null;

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
    addFontCss("/fonts/letterpress.css");
    setProfile(loadProfile());
    setSets(readSets());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    try {
      worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
    } catch {
      worker.current = null;
    }
    const t = timers.current;
    return () => {
      worker.current?.terminate();
      t.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- sets and matches on this device ---------------- */
  const newSet = (setNo: number) => {
    clearAll();
    const st = newState(setNo % 2 === 0 ? 0 : 1);
    commit(st);
    setStack([]);
    setSetWon(null);
    setLesson(null);
    setBusy(false);
    setThinking(false);
    setTeaching(false);
  };
  const freshMatch = () => {
    scoreRef.current = [0, 0];
    setScore([0, 0]);
    setOver(null);
    setEnd(null);
    setArmed(false);
    turns.current = 0;
    newSet(0);
  };

  function startMatch() {
    unlock();
    if (table.phase !== "idle") table.leave();
    freshMatch();
    if (!embedded && table.available !== false) {
      setMode("online");
      setFinding(true);
      table.setProblem(null);
      void table.quickMatch(false, 2);
    } else {
      // no table server (no internet, or an embed): Hops plays, at Easy, straight away
      setMode("local");
      setFinding(false);
      setRival(hopsRival(locale));
    }
  }
  function beginTwo() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(false);
    setMode("2p");
    freshMatch();
  }
  // the quick table started: the looking turns into the opponent's name
  useEffect(() => {
    if (finding && view?.status === "playing") {
      setFinding(false);
      isoSfx.knock();
    }
  }, [finding, view?.status]);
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

  const nameOfSide = (sd: Side) => {
    const m = modeRef.current;
    if (m === "2p") return sd === 0 ? r.p1 : r.p2;
    if (m === "online" && view) return sd === me ? r.you : round.nameOf(sd) || "…";
    return sd === 0 ? r.you : (rival?.name ?? "Hops");
  };

  const setDone = (w: Side, resigned = false) => {
    const m = modeRef.current;
    const old = scoreRef.current;
    const sc: [number, number] = resigned ? (w === 0 ? [Math.max(old[0], old[1] + 1), old[1]] : [old[0], Math.max(old[1], old[0] + 1)]) : [old[0] + (w === 0 ? 1 : 0), old[1] + (w === 1 ? 1 : 0)];
    scoreRef.current = sc;
    setScore(sc);
    const need = (setsRef.current + 1) / 2;
    if (!resigned && sc[0] < need && sc[1] < need) {
      setBusy(true);
      setSetWon(w);
      isoSfx.set();
      return;
    }
    // the match is over
    const result: "won" | "lost" = m === "2p" || w === 0 ? "won" : "lost";
    const res = finishVs(ID, m === "2p" ? "2p" : "easy", result, profile);
    setProfile(res.profile);
    if (result === "won") isoSfx.won();
    else isoSfx.lost();
    haptic(result === "won" ? [20, 40, 20] : 30);
    const loser = other(w);
    const sub = resigned
      ? m === "2p"
        ? u.resigned(nameOfSide(loser))
        : u.youResigned
      : loser === 0 && m !== "2p"
        ? u.youNoWayOut(sc[0], sc[1])
        : u.noWayOut(nameOfSide(loser), sc[w], sc[loser]);
    setBusy(true);
    later(() => setOver({ winSide: w, sub, final: sc }), 380);
  };

  /** A whole turn is done here: someone may be boxed in, else it's the other side's go. */
  const afterTurn = (st: State) => {
    turns.current++;
    if (st.winner !== null) {
      setBusy(true);
      later(() => setDone(st.winner as Side), 450);
    }
  };

  // Hops plays the other piece (no table server only)
  useEffect(() => {
    if (mode !== "local" || !rival || finding || g.turn !== 1 || g.phase !== "move" || g.winner !== null || over || setWon !== null || busy) return;
    setThinking(true);
    const id = ++reqId.current;
    const started = Date.now();
    const st0 = g;
    const done = (a: Action | null) => {
      if (id !== reqId.current || !a) return;
      later(
        () => {
          if (id !== reqId.current) return;
          setThinking(false);
          setBusy(true);
          const moved = stepMove(st0, a.to);
          if (!moved) return;
          commit(moved);
          isoSfx.step();
          if (moved.phase === "move") {
            setBusy(false);
            afterTurn(moved);
            return;
          }
          later(() => {
            if (id !== reqId.current) return;
            const t = stepBlock(moved, a.block);
            if (!t) return;
            commit(t);
            isoSfx.block();
            setBusy(false);
            afterTurn(t);
          }, 560);
        },
        Math.max(0, 520 + Math.random() * 380 - (Date.now() - started)),
      );
    };
    const w = worker.current;
    if (w) {
      const onMsg = (e: MessageEvent<{ id: number; result: Action | null }>) => {
        if (e.data.id !== id) return;
        w.removeEventListener("message", onMsg);
        done(e.data.result);
      };
      w.addEventListener("message", onMsg);
      w.postMessage({ id, kind: "bot", s: st0, level: "easy" });
    } else later(() => done(botAction(st0, "easy")), 40);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g, mode, over, setWon, busy, rival, finding]);

  /* ---------------- online: the table's game, its sounds, its end ---------------- */
  const heard = useRef("");
  useEffect(() => {
    if (!online || !og?.last || !round.view) return;
    const k = `${round.view.round}:${og.plies}:${og.phase}:${og.last.block}`;
    if (k === heard.current) return;
    heard.current = k;
    if (og.phase === "block" || og.last.block < 0) isoSfx.step();
    else isoSfx.block();
    if (og.winner === null && og.turn === me && og.phase === "move" && og.last.side !== me) isoSfx.knock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.plies, og?.phase, round.view?.round]);

  function onlineEnd(result: "won" | "lost" | "draw") {
    const tv = table.view;
    const st = tv?.g as State | undefined;
    if (!tv || !st) return;
    const mine = (tv.you === 1 ? 1 : 0) as Side;
    const w: Side = result === "won" ? mine : other(mine);
    const loser = other(w);
    const sc: [number, number] = [tv.score[0] ?? 0, tv.score[1] ?? 0];
    const oname = round.nameOf(1 - tv.you) || "…";
    const sub =
      st.resigned !== null && st.resigned !== undefined
        ? st.resigned === mine
          ? u.youResigned
          : u.resigned(oname)
        : loser === mine
          ? u.youNoWayOut(sc[mine], sc[other(mine)])
          : u.noWayOut(oname, sc[w], sc[loser]);
    setOver({ winSide: w, sub, final: sc });
  }
  useEffect(() => {
    if (online && view?.status === "playing") setOver(null);
  }, [online, view?.status, view?.round]);

  /* ---------------- what can be done now ---------------- */
  useTick(online && view?.status === "playing", 1000);
  const st: State | null = online ? (og && Array.isArray(og.cells) ? og : null) : g;
  const flip = online && me === 1;
  const localReady = mode === "local" ? !!rival && !finding : true;
  const myTurn = online
    ? round.myTurn && !!st && st.winner === null && !finding && view?.status === "playing"
    : !over && !busy && !thinking && setWon === null && localReady && g.winner === null && (mode === "2p" || g.turn === 0);
  const phase = st?.phase ?? "move";
  const marks = useMemo(() => {
    const m = new Map<number, Mark>();
    if (!myTurn || !st) return m;
    if (st.phase === "move") for (const i of movesFor(st, st.turn)) m.set(i, "go");
    else for (const i of blocksFor(st)) m.set(i, "block");
    if (lesson && !online) {
      if (lesson.to >= 0 && st.phase === "move") m.set(lesson.to, "teachGo");
      if (lesson.block >= 0) m.set(lesson.block, "teachBlock");
    }
    return m;
  }, [myTurn, st, lesson, online]);

  const tap = (i: number) => {
    unlock();
    const mk = marks.get(i);
    if (!myTurn || !st || !mk) {
      if (myTurn) isoSfx.nope();
      return;
    }
    if (online) {
      table.send({ t: "move", m: st.phase === "move" ? { to: i } : { b: i } });
      return;
    }
    if (g.phase === "move") {
      const t = stepMove(g, i);
      if (!t) return;
      setStack((sk) => [...sk, g]);
      commit(t);
      isoSfx.step();
      haptic(8);
      setLesson((l) => (l && l.block >= 0 && t.phase === "block" ? { ...l, to: -1 } : null));
      if (t.phase === "move") afterTurn(t);
      return;
    }
    const t = stepBlock(g, i);
    if (!t) return;
    commit(t);
    isoSfx.block();
    haptic(14);
    setLesson(null);
    afterTurn(t);
  };

  /* ---------------- buttons ---------------- */
  const undo = () => {
    if (mode !== "2p" || over || busy || setWon !== null || !stack.length) return;
    clearAll();
    // back to the start of the turn being played (or, between turns, of the last one)
    const target = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    commit(target);
    setLesson(null);
    sfx.unflag();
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
    // the side to play gives up (vs Hops that's always you)
    const loser: Side = mode === "2p" ? gref.current.turn : 0;
    setDone(other(loser), true);
  };
  const nextSet = () => {
    unlock();
    newSet(scoreRef.current[0] + scoreRef.current[1]);
  };
  const toMenu = () => {
    clearAll();
    if (online || table.phase !== "idle") table.leave();
    setFinding(false);
    setOver(null);
    setMode("local");
    setOpenStart((n) => n + 1);
  };
  const again = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    freshMatch();
  };
  const newOpponent = () => {
    if (online) table.leave();
    startMatch();
  };
  const cancelFind = () => {
    clearAll();
    if (finding) table.leave();
    setFinding(false);
    setMode("local");
    setOpenStart((n) => n + 1);
  };

  /* ---------------- Hops' hint (Same device only) ---------------- */
  const canTeach = mode === "2p" && myTurn;
  const useTeach = () => {
    unlock();
    if (!canTeach || teaching) return;
    const st0 = gref.current;
    const id = ++reqId.current;
    const show = (l: Lesson | null) => {
      setTeaching(false);
      if (!l || id !== reqId.current) return;
      const text = l.win ? r.teachWin : st0.phase === "block" ? r.teachBlock(l.mine, l.theirs) : r.teach(l.mine, l.theirs);
      setLesson({ ...l, text });
      say("think", text);
      sfx.flag();
    };
    const w = worker.current;
    if (!w) {
      show(teach(st0));
      return;
    }
    setTeaching(true);
    const onMsg = (e: MessageEvent<{ id: number; result: Lesson | null }>) => {
      if (e.data.id !== id) return;
      w.removeEventListener("message", onMsg);
      show(e.data.result);
    };
    w.addEventListener("message", onMsg);
    w.postMessage({ id, kind: "teach", s: st0, level: "hard" });
  };

  /* ---------------- the people ---------------- */
  const topSide: Side = online ? other(me) : 1;
  const botSide: Side = online ? me : 0;
  const playing = !over && !finding && setWon === null && (online ? view?.status === "playing" : mode !== "local" || !!rival);
  const turnSide: Side | null = playing && st && st.winner === null ? st.turn : null;
  const secs = online && view?.status === "playing" && view.turnEnds ? Math.max(0, Math.ceil((table.local(view.turnEnds) - Date.now()) / 1000)) : null;

  const themName = finding ? u.looking : nameOfSide(topSide);
  const themFlair = online && themSeat ? parseFlair(themSeat.hat) : null;
  const themFace: ReactNode = finding ? (
    <Letter ch="?" side={2} />
  ) : online && themSeat && themFlair ? (
    <FramedAvatar name={themSeat.name} frame={themFlair.frame} avatar={themFlair.avatar} size="sm" />
  ) : mode === "local" && rival ? (
    <FramedAvatar name={rival.name} frame={rival.frame} avatar={rival.avatar} size="sm" />
  ) : (
    <Letter ch={mode === "2p" ? "2" : themName} side={1} />
  );
  const themCc = online ? (themSeat?.cc && /^[A-Z]{2}$/.test(themSeat.cc) ? themSeat.cc : undefined) : undefined;
  const mySeat = online && view ? view.seats[view.you] : null;
  const myFlair = mySeat ? parseFlair(mySeat.hat) : null;
  const myName = mode === "2p" ? r.p1 : r.you;
  const myFace: ReactNode = myFlair ? <FramedAvatar name={mySeat?.name ?? myName} frame={myFlair.frame} avatar={myFlair.avatar} size="sm" /> : <Letter ch={mode === "2p" ? "1" : myName} side={0} />;
  const myCc = mySeat?.cc && /^[A-Z]{2}$/.test(mySeat.cc) ? mySeat.cc : undefined;
  const themLv = online ? (themSeat?.level ?? 1) : (rival?.level ?? 1);
  const myLv = online ? (mySeat?.level ?? 1) : profile ? levelFromXp(profile.xp ?? 0).level : 1;

  const need = (sets + 1) / 2;
  const dotsOf = (sd: Side): [number, number] => {
    if (online) {
      const n = Math.min(5, view?.score?.[sd] ?? 0);
      return [n, n];
    }
    return sets > 1 ? [score[sd], need] : [0, 0];
  };
  const waysOf = (sd: Side) => (finding || !st ? "–" : String(movesFor(st, sd).length));
  const statusOf = (sd: Side, top: boolean) => {
    if (finding && top) return u.lookingSub;
    if (over) return over.winSide === sd ? u.winner : u.trapped;
    if (turnSide === sd) {
      if (mode === "2p" || sd === botSide) return u.yourTurn;
      return u.thinking;
    }
    if (mode === "2p") return u.waiting;
    return `Lv ${top ? themLv : myLv}`;
  };
  const stampOf = (sd: Side) => (over ? (over.winSide === sd ? u.first : u.second) : undefined);

  /* ---------------- the middle of the frieze ---------------- */
  let line = "";
  if (finding) line = u.finding;
  else if (over) line = "";
  else if (setWon !== null) line = setWon === 0 ? (mode === "2p" ? r.setWin(r.p1) : r.youSet) : r.setWin(nameOfSide(1));
  else if (myTurn) {
    line = phase === "move" ? u.lineMove : u.lineBlock;
    if (lesson) line = `${u.hint}: ${lesson.text}`;
  } else if (playing && turnSide !== null) line = phase === "move" ? u.moving(nameOfSide(turnSide)) : u.blocking(nameOfSide(turnSide));

  const middle = over ? (
    <div className={s.mid} data-final="">
      <span className={s.finalLabel}>{u.final}</span>
      <b className={s.finalScore}>
        {over.final[topSide]} – {over.final[botSide]}
      </b>
    </div>
  ) : (
    <div className={s.mid} aria-live="polite">
      <div className={s.steps} data-idle={finding || turnSide === null || undefined}>
        <span data-on={(!finding && turnSide !== null && phase === "move") || undefined} data-done={(turnSide !== null && phase === "block") || undefined}>
          <b>1</b>
          {r.step1}
        </span>
        <span data-on={(!finding && turnSide !== null && phase === "block") || undefined}>
          <b>2</b>
          {r.step2}
        </span>
      </div>
      <p className={s.line}>{line}</p>
    </div>
  );

  const flagIcon = (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 21V4h11l-2 4 2 4H5" />
    </svg>
  );
  let buttons: ReactNode = null;
  if (finding) {
    buttons = (
      <button type="button" className={s.ghost} onClick={cancelFind}>
        {u.cancel}
      </button>
    );
  } else if (!over) {
    buttons = (
      <>
        {mode === "2p" && (
          <button type="button" className={s.ghost} onClick={undo} disabled={!stack.length || busy || setWon !== null}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />
            </svg>
            {u.undo}
          </button>
        )}
        <button type="button" className={s.ghost} data-armed={armed || undefined} onClick={resign} disabled={!playing}>
          {flagIcon}
          {armed ? `${u.resign}?` : u.resign}
        </button>
      </>
    );
  }

  const cells = st?.cells ?? new Array(49).fill(0);
  const trapped: Side | null = over ? (st?.resigned ?? null) === null && st?.winner !== null && st?.winner !== undefined ? other(st.winner) : null : null;
  const resultTitle = over ? (mode === "2p" ? u.wins(nameOfSide(over.winSide)) : over.winSide === botSide ? u.youWin : u.wins(nameOfSide(over.winSide))) : "";

  const board = (
    <div className={s.boardCell}>
      <Board
        cells={cells}
        pos={st ? st.pos : null}
        flip={flip}
        marks={marks}
        lastBlock={st?.last?.block ?? -1}
        active={turnSide}
        trapped={trapped}
        dim={!!over || setWon !== null}
        you={botSide}
        label={r.help}
        labelOf={(i) => `${squareName(i)}${cells[i] === 1 ? ` ${r.blocked}` : st?.pos[0] === i ? ` ${nameOfSide(0)}` : st?.pos[1] === i ? ` ${nameOfSide(1)}` : ""}`}
        onTap={tap}
      >
        {finding && <span className={s.spinner} aria-hidden="true" />}
        {setWon !== null && !over && (
          <div className={s.plaque} role="status">
            <b>{setWon === 0 ? (mode === "2p" ? r.setWin(r.p1) : r.youSet) : r.setWin(nameOfSide(1))}</b>
            <span>
              {score[1]} – {score[0]}
            </span>
            <div className={s.plaqueBtns}>
              <button type="button" className={s.goldBtn} onClick={nextSet}>
                {r.nextSet}
              </button>
            </div>
          </div>
        )}
        {over && (
          <div className={s.plaque} role="status">
            <b>{resultTitle}</b>
            <span>{over.sub}</span>
            <div className={s.plaqueBtns}>
              <button type="button" className={s.goldBtn} onClick={again}>
                {online ? o.rematch : u.playAgain}
              </button>
              {mode !== "2p" && (
                <button type="button" className={s.lineBtn} onClick={newOpponent}>
                  {u.newOpponent}
                </button>
              )}
              <button type="button" className={s.lineBtn} onClick={toMenu}>
                {cz.menu}
              </button>
            </div>
          </div>
        )}
      </Board>
    </div>
  );

  const hopsHere = mode === "2p";
  const vs = mode === "2p" ? u.sameDevice : finding ? u.finding : `vs ${nameOfSide(topSide)}`;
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
          <IsoStart
            api={api}
            locale={locale}
            title={title}
            table={table}
            canOnline={!embedded && table.available !== false}
            sets={sets}
            onSets={(n) => {
              setSets(n);
              saveSets(n);
            }}
            onPlay={() => api.play()}
            onSame={() => {
              beginTwo();
              api.close();
            }}
            onJoined={() => {
              freshMatch();
              setFinding(false);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene="isolation"
      modes={[{ id: "play", label: "" }]}
      mode="play"
      onMode={() => startMatch()}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      help={r.help}
      lesson={hopsHere ? (lesson?.text ?? null) : null}
      teach={hopsHere ? { onClick: useTeach, disabled: !canTeach || teaching, busy: teaching } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={me === 0 ? ["#f2ae00", "#0f6e6a"] : ["#0f6e6a", "#f2ae00"]} plates /> : undefined}
    >
      <div className={s.desk} data-mode={mode}>
        <div className={s.game}>
          <div className={s.frieze}>
            <Medallion
              where="top"
              face={themFace}
              name={themName}
              flag={finding ? undefined : themCc}
              status={statusOf(topSide, true) + (turnSide === topSide && secs !== null ? ` · ${fmt(secs)}` : "")}
              dots={finding ? [0, 0] : dotsOf(topSide)}
              ways={waysOf(topSide)}
              waysLabel={u.waysOut}
              active={turnSide === topSide}
              stamp={stampOf(topSide)}
              bubble={bubble}
            />
            {middle}
            <Medallion
              where="bottom"
              face={myFace}
              name={myName}
              flag={myCc}
              status={statusOf(botSide, false) + (turnSide === botSide && online && secs !== null ? ` · ${fmt(secs)}` : "")}
              dots={dotsOf(botSide)}
              ways={waysOf(botSide)}
              waysLabel={u.waysOut}
              active={turnSide === botSide}
              stamp={stampOf(botSide)}
            />
          </div>
          {board}
          {buttons && <div className={s.btns}>{buttons}</div>}
        </div>
      </div>
    </GameShell>
  );
}
