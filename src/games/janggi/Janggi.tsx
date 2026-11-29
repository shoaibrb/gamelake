"use client";

/**
 * Janggi (장기, Korean chess; "Honey Wood" from Shoaib's approved Korean set-2 mockup, 21 Nov 2026): the 9 × 10 board with both
 * palaces burnt into honey wood on a dark study desk, octagonal pieces in three sizes with carved hanja (green 楚 at the bottom,
 * red 漢 at the top). Tap a piece, dots show where it can go. Modes: against Hops (Easy / Normal / Hard, searched in a worker so
 * the page never freezes), two players on one device (the board turns to the side to move) and online 1v1 (a minute a move).
 * You pick your 상차림 on the start card. Own frame (Cozy kit).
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
  A,
  C,
  CHO,
  E,
  H,
  HAN,
  K,
  P,
  R,
  SETUPS,
  apply,
  bestMove,
  canPass,
  facing,
  fileOf,
  generalOf,
  inCheck,
  legalMoves,
  newGame,
  points,
  rankOf,
  sideOf,
  typeOf,
  why,
  type Level,
  type Move,
  type Setup,
  type Side,
  type State,
} from "./engine";
import { jgStrings } from "./strings";
import s from "./janggi.module.css";

type Mode = Level | "2p" | "online";
type Phase = "menu" | "play";
const PICK = "gl-janggi-pick";
const SETUP = "gl-janggi-setup";
const GREEN = "#1f6b45";
const RED = "#b3261e";
const HANJA: Record<number, [string, string]> = { [K]: ["楚", "漢"], [R]: ["車", "車"], [C]: ["包", "包"], [H]: ["馬", "馬"], [E]: ["象", "象"], [A]: ["士", "士"], [P]: ["卒", "兵"] };
const SIZE: Record<number, number> = { [K]: 4.6, [R]: 4.1, [C]: 4.1, [H]: 4.1, [E]: 4.1, [A]: 3.4, [P]: 3.4 };
const SETUP_IDS: Setup[] = ["mshs", "smsm", "mssm", "smms"];
const setupHanja = (st: Setup) => SETUPS[st].map((t) => (t === H ? "馬" : "象")).join("");
/** Board drawing: 10 units a point, 8 units of margin. */
const U = 10;
const M = 8;
const W = M * 2 + 8 * U;
const HGT = M * 2 + 9 * U;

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
const oct = (x: number, y: number, r: number) =>
  Array.from({ length: 8 }, (_, k) => {
    const a = Math.PI / 8 + (k * Math.PI) / 4;
    return `${(x + r * Math.cos(a)).toFixed(2)},${(y + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

export function Janggi({ locale }: { locale: Locale }) {
  const t = jgStrings[locale];
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [setup, setSetup] = useState<Setup>("mshs");
  const [g, setG] = useState<State>(() => newGame());
  const [sel, setSel] = useState<number | null>(null);
  const [hint, setHint] = useState<Move | null>(null);
  const [thinking, setThinking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [secs, setSecs] = useState(0);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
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
  /** A stable id per piece, so a moved piece slides instead of popping. */
  const ids = useRef<number[]>([]);
  const logList = useRef<HTMLOListElement>(null);
  const nextId = useRef(1);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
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
    if (l && "from" in l && ids.current[l.from] && prev.b[l.from] === next.b[l.to]) {
      ids.current = ids.current.slice();
      ids.current[l.to] = ids.current[l.from];
      ids.current[l.from] = 0;
    } else if (!(l && "pass" in l)) freshIds(next.b);
  };

  // ---- online --------------------------------------------------------------------------------
  const table = useTable({
    game: "janggi",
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
    game: "janggi",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as { g: State; cho: number } | undefined) : undefined;
  /** The side this device plays (2 players: the side to move). */
  const mySide: Side = online ? (tv && view && view.you === tv.cho ? CHO : HAN) : mode === "2p" ? g.turn : CHO;
  const nameOf = (side: Side) => {
    if (online) return side === mySide ? t.you : round.nameOf(side === CHO ? (tv?.cho ?? 0) : 1 - (tv?.cho ?? 0)) || t.side[side];
    if (mode === "2p") return t.side[side];
    return side === CHO ? t.you : t.hops;
  };
  const isHops = (side: Side) => !online && mode !== "2p" && side === HAN;

  useEffect(() => {
    if (!online || !tv) return;
    setG((prev) => {
      if (prev === tv.g) return prev;
      if (tv.g.ply === 0 || tv.g.ply !== prev.ply + 1) freshIds(tv.g.b);
      else follow(prev, tv.g);
      return tv.g;
    });
    setSel(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv?.g, view?.round]);

  useEffect(() => {
    setProfile(loadProfile());
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "2p"].includes(saved)) setPick(saved);
    const st = store<Setup>(SETUP);
    if (st && SETUP_IDS.includes(st)) setSetup(st);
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
    if (!w) return new Promise((res) => setTimeout(() => res(bestMove(st, lv)), 30));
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
      recorded.current = true;
      const w = st.over.winner;
      const youWon = mode === "2p" || w === CHO;
      const r = finishVs("janggi", mode === "2p" ? "2p" : level, youWon ? "won" : "lost", profile, taught.current);
      setProfile(r.profile);
      if (youWon) {
        particles.current?.fireworks();
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
      } else sfx.boom();
      const title = mode === "2p" ? t.winner(t.side[w]) : w === CHO ? t.won : t.lost;
      const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
      const bodyText = st.over.why === "mate" ? t.mate : t.onPoints(fmt(points(st.b, w)), fmt(points(st.b, (1 - w) as Side)));
      say(youWon ? "win" : "lost", title);
      const sec = Math.round((Date.now() - startAt.current) / 1000);
      setTimeout(
        () =>
          setEnd({
            result: youWon ? "won" : "lost",
            title,
            body: bodyText,
            cells: [
              { label: t.moves, value: String(Math.ceil(st.ply / 2)) },
              { label: t.taken, value: String(st.taken[w].length) },
              { label: t.time, value: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` },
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
    (prev: State, m: Move | null) => {
      const next = apply(prev, m);
      follow(prev, next);
      setG(next);
      setSel(null);
      setHint(null);
      setLesson(null);
      if (m && prev.b[m.to]) {
        sfx.pop(5);
        haptic(12);
        if (isHops(sideOf(prev.b[m.to]))) say("lost", t.hop.ouch);
      } else sfx.tap();
      if (next.over) finish(next);
      else if (inCheck(next.b, next.turn)) {
        say(isHops(next.turn) ? "nervous" : "think", t.check);
        sfx.flag();
      } else if (facing(next.b)) say("think", t.bikjang);
      else if (!m) say("idle", t.passed(nameOf(prev.turn)));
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
          commit(g, m && legalMoves(g).some((x) => x.from === m.from && x.to === m.to) ? m : null);
          if (!g.b[m?.to ?? -1]) say("idle", t.hop.nice[g.ply % t.hop.nice.length]);
        },
        Math.max(0, 550 - (Date.now() - t0)),
      );
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, phase, end, g, level]);

  // the clock on the bar
  useEffect(() => {
    if (phase !== "play" || end || g.over) return;
    const id = setInterval(() => setSecs(Math.round((Date.now() - startAt.current) / 1000)), 1000);
    return () => clearInterval(id);
  }, [phase, end, g.over]);

  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setSel(null);
      setHint(null);
      setLesson(null);
      setThinking(false);
      recorded.current = false;
      taught.current = false;
      startAt.current = Date.now();
      setSecs(0);
      if (m === "online") return;
      const hanSetup = m === "2p" ? setup : SETUP_IDS[Math.floor(Math.random() * 4)];
      const st = newGame(setup, hanSetup);
      freshIds(st.b);
      setG(st);
      say("idle", m === "2p" ? t.turnOf(t.side[CHO]) : t.hop.start);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setup, t, say],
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
  const toMenu = () => {
    if (online) table.leave();
    setPhase("menu");
  };
  // the online card's × goes back to this game's own start card
  useOnlineClose(toMenu);


  // ---- playing -------------------------------------------------------------------------------
  const live = phase === "play" && !end && !g.over && (!online || (view?.status === "playing" && table.phase === "live"));
  const canAct = live && !thinking && !isHops(g.turn) && (!online || g.turn === mySide);
  const legal = useMemo(() => (canAct ? legalMoves(g) : []), [g, canAct]);
  const targets = sel !== null ? legal.filter((m) => m.from === sel) : [];
  // no piece can move and you're not in check: the turn passes by itself
  useEffect(() => {
    if (!canAct || legal.length || !canPass(g)) return;
    const id = setTimeout(() => play(null), 900);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canAct, legal.length, g]);
  const play = (m: Move | null) => {
    if (!canAct) return;
    unlock();
    if (online) table.send({ t: "move", m: m ? { from: m.from, to: m.to } : { pass: true } });
    else commit(g, m);
  };
  const tapPoint = (i: number) => {
    if (!canAct) return;
    const tgt = targets.find((m) => m.to === i);
    if (tgt) {
      play(tgt);
      return;
    }
    if (g.b[i] && sideOf(g.b[i]) === g.turn && legal.some((m) => m.from === i)) {
      setSel(sel === i ? null : i);
      sfx.tap();
    } else setSel(null);
  };
  const teach = () => {
    if (!canAct || online) return;
    unlock();
    const m = bestMove(g, "medium");
    if (!m) return;
    taught.current = true;
    const w = why(g, m);
    const line = t.why[w.k](t.pieces[w.t]);
    setHint(m);
    setSel(m.from);
    setLesson(line);
    say("think", line);
    sfx.flag();
  };
  // keys: Escape lets go of the chosen piece
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  // ---- drawing -------------------------------------------------------------------------------
  const flip = mySide === HAN;
  const px = (i: number) => {
    const f = flip ? 8 - fileOf(i) : fileOf(i);
    const r = flip ? 9 - rankOf(i) : rankOf(i);
    return [M + f * U, M + r * U];
  };
  const plateH = 52;
  const boardW = Math.max(220, Math.min(size.w - 8, ((size.h - plateH * 2 - (online ? 8 : 24)) * W) / HGT));
  // the move list (기보) sits beside the board when the frame has room for it (computers), as in the mockup
  const logW = Math.min(300, size.w - boardW - 32);
  const showLog = logW >= 200;
  const hist = g.hist ?? [];
  const where = (i: number) => `${fileOf(i) + 1},${rankOf(i) + 1}`;
  const histLen = hist.length;
  useEffect(() => {
    const el = logList.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [histLen, showLog]);
  const plyText = (h: number, side: Side) => {
    if (h < 0) return t.pass;
    const v = h % 1000000;
    const tp = Math.floor(v / 10000);
    return `${HANJA[tp][side]} ${where(Math.floor(v / 100) % 100)} ${h >= 1000000 ? "×" : "→"} ${where(v % 100)}`;
  };
  const checked = !g.over && inCheck(g.b, g.turn) ? generalOf(g.b, g.turn) : -1;
  const lastMove = g.last && "from" in g.last ? g.last : null;
  const top: Side = flip ? CHO : HAN;
  const bottom: Side = flip ? HAN : CHO;

  const plate = (side: Side) => (
    <div className={s.plate} data-turn={(g.turn === side && !g.over) || undefined}>
      <span className={s.seal} style={{ color: side === CHO ? GREEN : RED }}>
        {HANJA[K][side]}
      </span>
      <span className={s.pname}>
        {nameOf(side)}
        {side === HAN && <small> +1.5</small>}
      </span>
      <span className={s.taken} aria-label={t.taken}>
        {g.taken[side].map((tp, k) => (
          <i key={k} style={{ color: side === CHO ? RED : GREEN }}>
            {HANJA[tp][1 - side]}
          </i>
        ))}
      </span>
    </div>
  );

  // online: each seat's general seal and the pieces it has taken, on its plate
  const sideOfSeat = (seat: number): Side => (tv && seat === tv.cho ? CHO : HAN);
  const seatCols = tv?.cho === 1 ? [RED, GREEN] : [GREEN, RED];
  const plateSeal = (seat: number) => {
    const sd = sideOfSeat(seat);
    return (
      <span className={s.seal} style={{ color: sd === CHO ? GREEN : RED }}>
        {HANJA[K][sd]}
      </span>
    );
  };
  const plateTaken = (seat: number) => {
    const sd = sideOfSeat(seat);
    return (
      <span className={s.taken} aria-label={t.taken}>
        {sd === HAN && <small className={s.bonus}>+1.5 </small>}
        {g.taken[sd].map((tp, k) => (
          <i key={k} style={{ color: sd === CHO ? RED : GREEN }}>
            {HANJA[tp][1 - sd]}
          </i>
        ))}
      </span>
    );
  };

  const modeLabel = online ? o.online : mode === "2p" ? t.two : t[mode];
  const winnerSide = g.over?.winner ?? CHO;
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        stamp: (
          <span className={s.stamp} style={{ color: winnerSide === CHO ? GREEN : RED }}>
            {HANJA[K][winnerSide]}
          </span>
        ),
      }),
    [modeLabel, winnerSide],
  );

  // Menu lays the start card over the game; ✕ / Escape go back to it (Shoaib, 22 Nov 2026)
  const peek = useMenuPeek(phase === "play", toMenu);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={pick === "2p" ? t.two : t[pick === "online" ? "medium" : pick]}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {[R, H, K, C, P].map((tp, i) => (
            <svg key={i} viewBox="-6 -6 12 12" width={tp === K ? 58 : 46} height={tp === K ? 58 : 46}>
              <polygon points={oct(0, 0.6, 5.4)} fill="#5a3614" opacity=".5" />
              <polygon points={oct(0, 0, 5.4)} fill="#f7ecd3" stroke="#8a6a3d" strokeWidth=".4" />
              <polygon points={oct(0, 0, 4.4)} fill="none" stroke={i % 2 ? RED : GREEN} strokeWidth=".3" />
              <text y="2.1" textAnchor="middle" fontSize="5.6" className={s.han} fill={i % 2 ? RED : GREEN}>
                {HANJA[tp][i % 2]}
              </text>
            </svg>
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
        <div className={s.setupRow}>
          <span>{t.setup}</span>
          <div>
            {SETUP_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={s.setupBtn}
                data-on={setup === id || undefined}
                onClick={() => {
                  setSetup(id);
                  store(SETUP, id);
                  sfx.tap();
                }}
              >
                {setupHanja(id)}
              </button>
            ))}
          </div>
        </div>
      }
      cards={[
        { id: "2p", icon: <Icon d={ICONS.users} />, title: t.two, sub: t.twoSub, onClick: () => (choose("2p"), start("2p")) },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: o.online, sub: t.onlineSub, badge: "1:1", onClick: () => start("online") }]
          : []),
      ]}
      onPlay={() => start(pick === "2p" ? "medium" : pick)}
    />
  );

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="janggi"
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
      teach={phase === "play" && !online && mode !== "2p" ? { onClick: teach, disabled: !canAct } : null}
      overlay={online && phase === "play" && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="janggi" look={cz.online} /> : undefined}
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
                <CozyStat label={t.moves} value={Math.ceil(g.ply / 2)} />
                <CozyStat label={t.time} value={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`} />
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
              <div ref={body} className={s.field}>
              {size.w > 0 && (
                <div className={s.row}>
                <div className={s.col} style={{ width: boardW }}>
                  {!online && plate(top)}
                  <PlateStack
                    on={online && table.phase === "live"}
                    top={<SeatPlates className={cz.plates} table={table} locale={locale} colors={seatCols} who="them" piece={plateSeal} stat={plateTaken} />}
                    bottom={
                      <SeatPlates className={cz.plates} table={table} locale={locale} colors={seatCols} who="me" piece={plateSeal} stat={plateTaken}>
                        <button type="button" className={`${s.pass} ${s.mini}`} onClick={() => play(null)} disabled={!canAct || !canPass(g)}>
                          {t.pass}
                        </button>
                      </SeatPlates>
                    }
                  >
                  <svg className={s.board} viewBox={`0 0 ${W} ${HGT}`} style={{ width: boardW, height: (boardW * HGT) / W }} role="grid" aria-label={t.title}>
                    <defs>
                      <linearGradient id="jg-wood" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#f2cf8c" />
                        <stop offset=".5" stopColor="#e5b96f" />
                        <stop offset="1" stopColor="#d9a85b" />
                      </linearGradient>
                    </defs>
                    <rect width={W} height={HGT} rx="2.4" fill="url(#jg-wood)" />
                    {Array.from({ length: 15 }, (_, i) => (
                      <path key={i} d={`M0 ${5 + i * 7.4} Q ${W / 2} ${3 + i * 7.4 + (i % 3)} ${W} ${6 + i * 7.4}`} fill="none" stroke="#b88645" strokeWidth=".3" opacity=".45" />
                    ))}
                    <g stroke="#5a3614" strokeWidth=".5">
                      {Array.from({ length: 10 }, (_, r) => (
                        <line key={`r${r}`} x1={M} y1={M + r * U} x2={M + 8 * U} y2={M + r * U} />
                      ))}
                      {Array.from({ length: 9 }, (_, f) => (
                        <line key={`f${f}`} x1={M + f * U} y1={M} x2={M + f * U} y2={M + 9 * U} />
                      ))}
                      {[0, 7].map((r0) => (
                        <g key={r0}>
                          <line x1={M + 3 * U} y1={M + r0 * U} x2={M + 5 * U} y2={M + (r0 + 2) * U} />
                          <line x1={M + 5 * U} y1={M + r0 * U} x2={M + 3 * U} y2={M + (r0 + 2) * U} />
                        </g>
                      ))}
                    </g>
                    {lastMove &&
                      [lastMove.from, lastMove.to].map((i) => {
                        const [x, y] = px(i);
                        return <rect key={i} x={x - 4.6} y={y - 4.6} width="9.2" height="9.2" rx="1" fill="#ffd36b" opacity=".45" />;
                      })}
                    {hint &&
                      [hint.from, hint.to].map((i) => {
                        const [x, y] = px(i);
                        return <circle key={`h${i}`} cx={x} cy={y} r="5.4" fill="none" stroke="#e0a93d" strokeWidth=".9" strokeDasharray="1.6 1" />;
                      })}
                    {g.b.map((v, i) => {
                      if (!v) return null;
                      const tp = typeOf(v);
                      const side = sideOf(v);
                      const [x, y] = px(i);
                      const rr = SIZE[tp];
                      const on = sel === i;
                      const col = side === CHO ? GREEN : RED;
                      return (
                        <g key={ids.current[i] || `p${i}`} className={s.piece} style={{ transform: `translate(${x}px, ${y}px)` }}>
                          <polygon points={oct(0, 0.8, rr)} fill="#5a3614" opacity=".5" />
                          <polygon points={oct(0, 0, rr)} fill={on ? "#fff6d8" : "#f7ecd3"} stroke={i === checked ? RED : on ? "#e0a93d" : "#8a6a3d"} strokeWidth={i === checked || on ? 0.9 : 0.45} />
                          <polygon points={oct(0, 0, rr * 0.82)} fill="none" stroke={col} strokeWidth=".3" />
                          <text y={rr * 0.38} textAnchor="middle" fontSize={rr * 1.05} className={s.han} fill={col}>
                            {HANJA[tp][side]}
                          </text>
                          {i === checked && <polygon points={oct(0, 0, rr + 1.2)} fill="none" stroke={RED} strokeWidth=".5" className={s.pulse} />}
                        </g>
                      );
                    })}
                    {targets.map((m) => {
                      const [x, y] = px(m.to);
                      return g.b[m.to] ? (
                        <circle key={`t${m.to}`} cx={x} cy={y} r="5" fill="none" stroke="#e0a93d" strokeWidth=".9" />
                      ) : (
                        <circle key={`t${m.to}`} cx={x} cy={y} r="1.5" fill={GREEN} opacity=".8" />
                      );
                    })}
                    {/* tap areas over every point (the pieces and dots under them stay purely visual) */}
                    {g.b.map((_, i) => {
                      const [x, y] = px(i);
                      return <rect key={`a${i}`} x={x - 5} y={y - 5} width="10" height="10" fill="transparent" onClick={() => tapPoint(i)} className={canAct ? s.hit : undefined} role="gridcell" aria-label={g.b[i] ? t.pieces[typeOf(g.b[i])] : undefined} />;
                    })}
                  </svg>
                  </PlateStack>
                  {!online && (
                    <div className={s.bottomRow}>
                      {plate(bottom)}
                      <button type="button" className={s.pass} onClick={() => play(null)} disabled={!canAct || !canPass(g)}>
                        {t.pass}
                      </button>
                    </div>
                  )}
                </div>
                {showLog && (
                  <aside className={s.log} style={{ width: logW, maxHeight: (boardW * HGT) / W + plateH * 2 + 16 }} aria-label={t.log}>
                    <b>{t.log}</b>
                    <ol ref={logList}>
                      {Array.from({ length: Math.ceil(hist.length / 2) }, (_, n) => (
                        <li key={n}>
                          <span>{plyText(hist[n * 2], CHO)}</span>
                          <span className={s.han2}>{n * 2 + 1 < hist.length ? plyText(hist[n * 2 + 1], HAN) : ""}</span>
                        </li>
                      ))}
                    </ol>
                  </aside>
                )}
                </div>
              )}
              </div>
              {online && <aside ref={setChat} className={cz.olChat} />}
              </div>
            </div>
            {online && (
              <div className={cz.dock}>
                <OnlineBar table={table} locale={locale} colors={seatCols} plates />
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
