"use client";

/**
 * Word Tiles ("Riso Print", approved mockup 25 Nov 2026): the board word game. 15 × 15 squares with GameLake's own premium
 * squares, 7 tiles on the rack, a seeded bag, words checked against the page language's dictionary (`dict/<l>.json`, loaded
 * with import()). Modes: against Hops (Easy / Normal / Hard; he thinks in a Web Worker), 2 players on one device (the next
 * player's tiles stay hidden until they're ready) and online for 2–4 (tables/src/plugins/wordtiles.ts holds the bag and the
 * racks; each seat sees only its own tiles). Own frame (Cozy kit). Drag a tile onto the board, or tap a tile and then a square.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import { wtSfx } from "./audio";
import { SeatPlates } from "../shared/SeatPlates";
import { PlateStack } from "../shared/PlateStack";
import { RoomSlotsContext, useSlotEls } from "../shared/roomSlots";
import { CozyBar, CozyStart, cozyEnd, cz, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { useEmbed } from "../shared/EmbedContext";
import { finishVs } from "../shared/vs";
import { EmoteBubble, OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useLoadProgress } from "../shared/loadProgress";
import type { WtView } from "../../../tables/src/plugins/wordtiles";
import { BLANK, CELLS, N, PREM, alphabetOf, apply, check, dictLocale, newGame, pointsOf, winners, type Dict, type DictLocale, type Last, type Move, type Placed, type State } from "./engine";
import type { Found, Level } from "./movegen";
import { wtStrings } from "./strings";
import s from "./wordtiles.module.css";

type Mode = Level | "local" | "online";
type Phase = "menu" | "play";
const PICK = "gl-wordtiles-pick";
const FONTS = "/fonts/wordtiles.css";
type Lists = { words: string[]; common: number };

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

const listCache = new Map<DictLocale, Promise<{ lists: Lists; dict: Dict }>>();
function loadDict(l: DictLocale) {
  let p = listCache.get(l);
  if (!p) {
    p = import(`./dict/${l}.json`).then((m) => {
      const lists = (m.default ?? m) as Lists;
      const set = new Set(lists.words);
      return { lists, dict: { has: (w: string) => set.has(w) } };
    });
    listCache.set(l, p);
  }
  return p;
}

/** The game as one seat sees it: the full state offline is turned into the same shape the table sends. */
type G = WtView;
const asView = (st: State): G => {
  const { bag, ...rest } = st;
  return { ...rest, bagN: bag.length };
};

type Pend = { i: number; k: number; l: string; b?: 1 };
type Log = { by: number; text: string; pts: number };

export function WordTiles({ locale }: { locale: Locale }) {
  const t = wtStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Mode>("medium");
  const [st, setSt] = useState<State | null>(null);
  const [pend, setPend] = useState<Pend[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [swapMode, setSwapMode] = useState(false);
  const [swapSel, setSwapSel] = useState<number[]>([]);
  const [blankAt, setBlankAt] = useState<{ i: number; k: number } | null>(null);
  const [cover, setCover] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [hint, setHint] = useState<Placed[] | null>(null);
  const [log, setLog] = useState<Log[]>([]);
  const logRef = useRef<Log[]>([]);
  logRef.current = log;
  const [thinking, setThinking] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dict, setDict] = useState<{ l: DictLocale; dict: Dict; lists: Lists } | null>(null);
  const [workerReady, setWorkerReady] = useState<DictLocale | null>(null);
  const [emote, setEmote] = useState<{ text: string | null; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctl = useCozy();
  const { slots, setTools, setChat } = useSlotEls();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const waiting = useRef(new Map<number, (r: { move?: Move | null; best?: Found | null }) => void>());
  const taught = useRef(false);
  const recorded = useRef(false);
  const queued = useRef<Mode | null>(null);
  const online = mode === "online";
  const size = useBoxSize(body, phase === "play");
  // narrow frames: the board takes the room the scores, status line, online seats, rack and buttons leave
  const topRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [around, setAround] = useState(0);
  useEffect(() => {
    const els = [topRef.current, dockRef.current].filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const measure = () => setAround(els.reduce((a, e) => a + e.offsetHeight, 0));
    measure();
    const ro = new ResizeObserver(measure);
    els.forEach((e) => ro.observe(e));
    return () => ro.disconnect();
  });

  useEffect(() => addFontCss(FONTS), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online ----------------------------------------------------------------------------------
  const table = useTable({
    game: "wordtiles",
    locale,
    onNoOpponent: () => {
      setPhase("play");
      begin("medium");
      setTimeout(() => say("happy", o.hopSits), 80);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) wtSfx.theirs();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "wordtiles",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
  });
  const view = round.view;
  const tv = online ? (view?.g as WtView | undefined) : undefined;

  const g: G | null = online ? (tv ?? null) : st ? asView(st) : null;
  const me = online ? (view?.you ?? 0) : mode === "local" ? (st?.turn ?? 0) : 0;
  const lang: DictLocale = g?.locale ?? dictLocale(locale);
  const rack = useMemo(() => g?.racks[me] ?? [], [g, me]);
  const rackKey = rack.join("");
  const myTurn = !!g && !g.over && g.turn === me && (online ? view?.status === "playing" && table.phase === "live" : mode === "local" || g.turn === 0) && cover === null;

  // the dictionary of the board's language (online: the table's), then the worker gets the same list
  useEffect(() => {
    let live = true;
    void loadDict(lang).then((d) => {
      if (!live) return;
      setDict({ l: lang, ...d });
      if (!worker.current) {
        worker.current = new Worker(new URL("./bot.worker.ts", import.meta.url));
        worker.current.onmessage = (e: MessageEvent<{ id?: number; k?: string; l?: DictLocale; move?: Move | null; best?: Found | null }>) => {
          if (e.data.k === "ready") {
            setWorkerReady(e.data.l ?? null);
            return;
          }
          const cb = e.data.id !== undefined ? waiting.current.get(e.data.id) : undefined;
          if (cb) {
            waiting.current.delete(e.data.id!);
            cb(e.data);
          }
        };
      }
      worker.current.postMessage({ k: "words", l: lang, words: d.lists.words, common: d.lists.common });
    });
    return () => {
      live = false;
    };
  }, [lang]);
  useEffect(
    () => () => {
      worker.current?.terminate();
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
    },
    [],
  );
  const ask = (msgOut: Record<string, unknown>) =>
    new Promise<{ move?: Move | null; best?: Found | null }>((res) => {
      const id = ++reqId.current;
      waiting.current.set(id, res);
      worker.current?.postMessage({ ...msgOut, id });
    });

  const ready = !!dict && dict.l === lang && workerReady === lang;
  const progress = useLoadProgress({ game: "wordtiles", on: !ready });

  // a new rack (after a play, a swap or another seat's turn on one device): fresh order, nothing pending
  useEffect(() => {
    setOrder(rack.map((_, i) => i));
    setPend([]);
    setSel(null);
    setSwapSel([]);
    setSwapMode(false);
    setHint(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rackKey, me]);

  // every turn change (a pass leaves the rack as it was): leave swap mode and drop a stale hint
  useEffect(() => {
    setSwapMode(false);
    setSwapSel([]);
    setHint(null);
  }, [g?.turn, g?.plays, g?.idle]);

  const nameOf = useCallback(
    (by: number) => {
      if (online) return by === (view?.you ?? -1) ? t.you : round.nameOf(by) || t.player(by + 1);
      if (mode === "local") return t.player(by + 1);
      return by === 0 ? t.you : t.hops;
    },
    [online, view?.you, round, mode, t],
  );
  const describe = useCallback(
    (l: Last): Log => {
      const who = nameOf(l.by);
      if (l.kind === "play") return { by: l.by, text: l.words[0]?.w ?? "", pts: l.pts };
      if (l.kind === "swap") return { by: l.by, text: t.swapped(who, l.n ?? 0), pts: 0 };
      return { by: l.by, text: t.passed(who), pts: 0 };
    },
    [nameOf, t],
  );

  // online: keep a move list from the table's last move
  const seenLast = useRef("");
  useEffect(() => {
    if (!online || !tv?.last) return;
    const key = `${view?.round}:${tv.plays}:${tv.idle}:${tv.turn}`;
    if (key === seenLast.current) return;
    seenLast.current = key;
    setLog((x) => [...x, describe(tv.last!)]);
    if (tv.last.by !== view?.you) {
      wtSfx.theirs();
      haptic(8);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, tv, view?.round]);
  useEffect(() => {
    if (online && view?.status === "playing" && tv && !tv.plays && !tv.idle) setLog([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round]);

  // ---- offline game ------------------------------------------------------------------------------
  const begin = useCallback(
    (m: Mode) => {
      setMode(m);
      setEnd(null);
      setLog([]);
      setPend([]);
      setMsg(null);
      setHint(null);
      setLesson(null);
      setThinking(false);
      setCover(null);
      taught.current = false;
      recorded.current = false;
      if (m === "online") {
        setSt(null);
        return;
      }
      const n = 2;
      setSt(newGame(locale, n, Math.floor(Math.random() * 2 ** 31), 0));
      say("idle", m === "local" ? t.turnOf(t.player(1)) : t.hop.start);
    },
    [locale, say, t],
  );

  const finish = useCallback(
    (fin: State) => {
      if (recorded.current) return;
      recorded.current = true;
      const w = winners(fin);
      const local = mode === "local";
      const result: "won" | "lost" | "draw" = w.length > 1 ? "draw" : local || w[0] === 0 ? "won" : "lost";
      const r = finishVs("wordtiles", local ? "2p" : (mode as Level), result, profile, taught.current);
      setProfile(r.profile);
      if (result === "won") {
        particles.current?.fireworks();
        wtSfx.won();
      } else if (result === "lost") wtSfx.lost();
      const title = w.length > 1 ? t.draw : local ? t.winner(t.player(w[0] + 1)) : w[0] === 0 ? t.won : t.lost;
      say(result === "lost" ? "lost" : "win", title);
      const mine = logRef.current.filter((x) => x.by === 0 && x.pts > 0);
      const best = mine.reduce((a, x) => (x.pts > a.pts ? x : a), { by: 0, text: "–", pts: 0 });
      setTimeout(
        () =>
          setEnd({
            result: local ? "won" : result,
            title,
            body: t.endBody(fin.scores[0], fin.scores[1]),
            cells: [
              { label: t.points, value: String(fin.scores[0]) },
              { label: t.bestWord, value: best.pts ? `${best.text} ${best.pts}` : "–" },
              { label: t.words, value: String(mine.length) },
            ],
            xp: r.xp,
            hats: r.hats,
            leveled: r.leveled,
            primary: { label: t.again, onClick: () => begin(mode) },
          }),
        700,
      );
    },
    [mode, profile, t, say, begin],
  );

  const commit = useCallback(
    (next: State, fromBy: number) => {
      setSt(next);
      const l = next.last!;
      logRef.current = [...logRef.current, describe(l)];
      setLog(logRef.current);
      if (l.kind === "play") {
        if (l.cells.length === 7) {
          say("win", fromBy === 0 && mode !== "local" ? t.hop.bingo : t.bingo);
          particles.current?.fireworks();
        }
        wtSfx.played(l.cells.length);
      } else wtSfx.slide();
      if (next.over) {
        finish(next);
        return;
      }
      if (mode === "local") {
        setCover(next.turn);
        say("idle", t.turnOf(t.player(next.turn + 1)));
      }
    },
    [describe, mode, say, t, finish],
  );

  // Hops' turn against the page
  useEffect(() => {
    if (online || mode === "local" || !st || st.over || st.turn !== 1 || !ready) return;
    let live = true;
    setThinking(true);
    say("think", t.thinking);
    const started = Date.now();
    void ask({ k: "move", s: st, seat: 1, level: mode, seed: Math.floor(Math.random() * 2 ** 31) }).then((r) => {
      if (!live) return;
      const wait = Math.max(0, 900 - (Date.now() - started));
      setTimeout(() => {
        if (!live) return;
        setThinking(false);
        const nx = r.move ? apply(st, 1, r.move, dict!.dict) : null;
        const next = nx ?? apply(st, 1, { kind: "pass" }, null)!;
        if (next.last?.kind === "play") say("happy", t.played(t.hops, next.last.words[0]?.w ?? "", next.last.pts));
        else say("idle", next.last?.kind === "swap" ? t.swapped(t.hops, next.last.n ?? 0) : t.passed(t.hops));
        commit(next, 1);
      }, wait);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, online, mode, ready]);

  // ---- placing tiles -----------------------------------------------------------------------------
  const pendAt = useMemo(() => new Map(pend.map((p) => [p.i, p])), [pend]);
  const used = useMemo(() => new Set(pend.map((p) => p.k)), [pend]);
  const placeAt = (i: number, k: number) => {
    if (!g || !myTurn || g.board[i] || pendAt.has(i) || used.has(k)) return;
    unlock();
    const l = rack[k];
    setMsg(null);
    setHint(null);
    if (l === BLANK) {
      setBlankAt({ i, k });
      return;
    }
    setPend((x) => [...x, { i, k, l }]);
    setSel(null);
    wtSfx.place();
  };
  const takeBack = (i: number) => {
    setPend((x) => x.filter((p) => p.i !== i));
    wtSfx.slide();
  };
  const recall = () => {
    setPend([]);
    setSel(null);
    setMsg(null);
  };
  const shuffle = () => {
    setOrder((o2) => {
      const a = o2.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    });
    wtSfx.slide();
  };

  // drag: the tile follows the finger; let go over a square to place it there
  const drag = useRef<{ k: number; x: number; y: number; moved: boolean; el: HTMLElement | null } | null>(null);
  const [ghost, setGhost] = useState<{ k: number; x: number; y: number } | null>(null);
  const onTileDown = (e: RPointerEvent, k: number) => {
    if (!myTurn) return;
    if (swapMode) {
      setSwapSel((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]));
      wtSfx.pick();
      return;
    }
    drag.current = { k, x: e.clientX, y: e.clientY, moved: false, el: e.currentTarget as HTMLElement };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onTileMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
    d.moved = true;
    setGhost({ k: d.k, x: e.clientX, y: e.clientY });
  };
  const onTileUp = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    setGhost(null);
    if (!d) return;
    if (!d.moved) {
      setSel((x) => (x === d.k ? null : d.k));
      wtSfx.pick();
      return;
    }
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((el) => (el as HTMLElement).dataset?.cell !== undefined) as HTMLElement | undefined;
    if (hit) placeAt(Number(hit.dataset.cell), d.k);
  };
  const onCell = (i: number) => {
    if (pendAt.has(i)) return takeBack(i);
    if (sel !== null) placeAt(i, sel);
  };

  // keyboard: type a letter to drop that tile on the next square after the last one placed (or the centre)
  const tiles: Placed[] = pend.map((p) => (p.b ? { i: p.i, l: p.l, b: 1 } : { i: p.i, l: p.l }));
  const preview = g && dict && pend.length ? check(g, rack, tiles, dict.dict) : null;

  const submit = () => {
    if (!g || !myTurn || !dict) return;
    unlock();
    const c = check(g, rack, tiles, dict.dict);
    if (!c.ok) {
      setMsg(c.err === "word" ? t.err.word((c.bad ?? []).join(", ")) : t.err[c.err]);
      haptic([10, 30, 10]);
      wtSfx.nope();
      return;
    }
    const m: Move = { kind: "play", tiles };
    setLesson(null);
    if (online) {
      table.send({ t: "move", m });
      setPend([]);
      return;
    }
    const next = apply(st!, me, m, dict.dict);
    if (!next) return;
    say("happy", t.hop.nice[Math.floor(Math.random() * t.hop.nice.length)]);
    commit(next, me);
  };
  const doSwap = () => {
    if (!g || !myTurn) return;
    if (!swapSel.length) {
      // nothing chosen: a pass
      const m: Move = { kind: "pass" };
      if (online) table.send({ t: "move", m });
      else commit(apply(st!, me, m, null)!, me);
      return;
    }
    const m: Move = { kind: "swap", tiles: swapSel.map((k) => rack[k]) };
    if (online) {
      table.send({ t: "move", m });
      return;
    }
    const next = apply(st!, me, m, null);
    if (next) commit(next, me);
  };
  const teach = () => {
    if (!g || !myTurn || online || mode === "local" || !ready) return;
    unlock();
    void ask({ k: "best", s: st, rack }).then((r) => {
      const b = r.best;
      if (!b) {
        setLesson(t.noTeach);
        say("think", t.noTeach);
        return;
      }
      taught.current = true;
      setPend([]);
      setHint(b.tiles);
      const line = t.teach(b.main, b.score);
      setLesson(line);
      say("think", line);
      wtSfx.bell();
    });
  };
  const applyHint = () => {
    if (!hint) return;
    const left = rack.map((l, k) => ({ l, k }));
    const out: Pend[] = [];
    for (const h of hint) {
      const want = h.b ? BLANK : h.l;
      const at = left.findIndex((x) => x.l === want);
      if (at < 0) return;
      out.push({ i: h.i, k: left[at].k, l: h.l, ...(h.b ? { b: 1 as const } : {}) });
      left.splice(at, 1);
    }
    setPend(out);
    setHint(null);
  };

  // ---- menu ---------------------------------------------------------------------------------------
  useEffect(() => {
    setProfile(loadProfile());
    const saved = store<Mode>(PICK);
    if (saved && ["easy", "medium", "hard", "local"].includes(saved)) setPick(saved);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      begin("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  // a Play pressed while the words were still on their way starts as soon as they're in
  useEffect(() => {
    if (ready && queued.current) {
      const m = queued.current;
      queued.current = null;
      setPhase("play");
      begin(m);
    }
  }, [ready, begin]);

  const play = (m: Mode) => {
    unlock();
    if (online && m !== "online") table.leave();
    if (m === "online") {
      table.setProblem(null);
      setPhase("play");
      begin("online");
      return;
    }
    if (!ready) {
      queued.current = m;
      return;
    }
    setPhase("play");
    begin(m);
  };
  const choose = (m: Mode) => {
    setPick(m);
    store(PICK, m);
    wtSfx.pick();
  };
  const toMenu = () => {
    if (online) table.leave();
    setPhase("menu");
  };
  useOnlineClose(toMenu);
  const peek = useMenuPeek(phase === "play", toMenu);

  const modeLabel = online ? o.online : mode === "local" ? t.local : `${t.vsHops} · ${t[mode]}`;
  const endSkin = useMemo(
    () =>
      cozyEnd({
        kicker: modeLabel,
        extra: () =>
          g ? (
            <ol className={s.endScores}>
              {g.scores.map((v, i) => (
                <li key={i} data-me={i === me || undefined}>
                  <span>{nameOf(i)}</span>
                  <b>{v}</b>
                </li>
              ))}
            </ol>
          ) : null,
      }),
    [modeLabel, g, me, nameOf],
  );

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={pick === "local" ? t.local : t.vsHops}
      title={t.title}
      blurb={t.help}
      hero={
        <div className={s.hero} aria-hidden="true">
          {Array.from(t.title.replace(/\s+/g, "").toUpperCase().slice(0, 9)).map((ch, i) => (
            <span key={i} className={s.heroTile} style={{ "--r": `${((i * 37) % 7) - 3}deg` } as CSSProperties}>
              {ch}
            </span>
          ))}
        </div>
      }
      diffs={[
        { id: "easy", label: t.easy, sub: t.easySub },
        { id: "medium", label: t.medium, sub: t.mediumSub },
        { id: "hard", label: t.hard, sub: t.hardSub },
      ]}
      diff={pick === "local" || pick === "online" ? undefined : pick}
      onDiff={(id) => choose(id as Mode)}
      loading={ready ? null : (progress ?? 0.06)}
      cards={[
        { id: "local", icon: <Icon d={ICONS.play} />, title: t.local, sub: t.localSub, onClick: () => play("local") },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: o.online, sub: t.onlineSub, badge: "2–4", onClick: () => play("online") }]
          : []),
      ]}
      onPlay={() => play(pick === "local" ? "local" : pick)}
    />
  );

  // ---- layout ---------------------------------------------------------------------------------------
  const wide = size.w >= 760 && size.w > size.h;
  const RACK_H = Math.min(64, Math.max(44, Math.floor((wide ? 360 : size.w) / 7.6)));
  // online the players' plates (52 px each) sit on the board's edges, each seat with its riso colour
  const SEAT_COLS = ["#0078bf", "#ff48b0", "#00a95c", "#ffb511"];
  const plateRoom = online ? 2 * 52 : 0;
  const cellPx = (() => {
    if (!size.w || !size.h) return 22;
    if (wide) {
      const side = Math.min(size.h - 8 - plateRoom, size.w - 320);
      return Math.max(18, Math.floor(side / N));
    }
    const room = size.h - (around || RACK_H + 166) - 24 - plateRoom;
    return Math.max(online ? 14 : 18, Math.floor(Math.min(size.w - 4, room) / N));
  })();
  const sq = t.sq;
  const bagN = g?.bagN ?? 0;
  const pts = g ? pointsOf(g.locale) : {};
  const status = (() => {
    if (!g) return "";
    if (msg) return msg;
    if (g.over) return "";
    if (swapMode) return bagN >= 7 ? t.swapHelp : t.swapNone;
    if (!online && mode !== "local" && g.turn === 1) return t.thinking;
    if (online && g.turn !== me) return t.turnOf(nameOf(g.turn));
    return t.yourTurn;
  })();
  const lastLine = (() => {
    const l = g?.last;
    if (!l) return null;
    const who = nameOf(l.by);
    if (l.kind === "play") return <><b>{t.played(who, l.words[0]?.w ?? "", l.pts)}</b>{l.cells.length === 7 ? ` ${t.bingo}` : ""}</>;
    return <b>{l.kind === "swap" ? t.swapped(who, l.n ?? 0) : t.passed(who)}</b>;
  })();
  const fresh = new Set(g?.last?.kind === "play" ? g.last.cells : []);
  const hintAt = new Map((hint ?? []).map((h) => [h.i, h]));
  const canSwap = bagN >= 7;

  const boardEl = g && (
    <div ref={boardRef} className={s.board} style={{ "--c": `${cellPx}px` } as CSSProperties} role="grid" aria-label={t.title}>
      {Array.from({ length: CELLS }, (_, i) => {
        const cell = g.board[i];
        const p = pendAt.get(i);
        const h = hintAt.get(i);
        const prem = PREM[i];
        if (cell)
          return (
            <div key={i} className={s.tile} data-fresh={fresh.has(i) || undefined} data-blank={cell.b || undefined}>
              {cell.l}
              {!cell.b && <small>{pts[cell.l]}</small>}
            </div>
          );
        if (p)
          return (
            <button key={i} type="button" className={s.tile} data-pend="" data-cell={i} onClick={() => takeBack(i)} aria-label={`${p.l}`}>
              {p.l}
              {!p.b && <small>{pts[p.l]}</small>}
            </button>
          );
        return (
          <button
            key={i}
            type="button"
            className={s.cell}
            data-cell={i}
            data-p={prem || undefined}
            data-hint={h ? "" : undefined}
            onClick={() => onCell(i)}
            aria-label={h ? h.l : prem === 5 ? "★" : prem ? sq[prem - 1] : ""}
          >
            {h ? <span className={s.hintL}>{h.l}</span> : prem === 5 ? "★" : prem ? sq[prem - 1] : ""}
          </button>
        );
      })}
    </div>
  );

  const plated = (el: ReactNode) => (
    <PlateStack
      on={online && table.phase === "live"}
      top={<SeatPlates className={`${cz.plates} ${s.plates}`} table={table} locale={locale} colors={SEAT_COLS} who="them" stat={(i) => <b className={s.plateScore}>{g?.scores[i] ?? 0}</b>} />}
      bottom={<SeatPlates className={`${cz.plates} ${s.plates}`} table={table} locale={locale} colors={SEAT_COLS} who="me" stat={(i) => <b className={s.plateScore}>{g?.scores[i] ?? 0}</b>} />}
    >
      {el}
    </PlateStack>
  );
  const scoresEl = g && (
    <div className={s.scores}>
      {g.scores.map((v, i) => (
        <div key={i} className={s.score} data-turn={(!g.over && g.turn === i) || undefined} data-me={i === me || undefined}>
          <span>{nameOf(i)}</span>
          <b>{v}</b>
        </div>
      ))}
    </div>
  );

  const rackEl = g && (
    <div className={s.rack} style={{ "--rh": `${RACK_H}px` } as CSSProperties}>
      {order.map((k) => {
        if (k >= rack.length) return null;
        const l = rack[k];
        // one device: the next player's tiles stay face down until they tap that they're ready
        if (used.has(k) || cover !== null) return <span key={k} className={s.slot} />;
        return (
          <button
            key={k}
            type="button"
            className={s.rtile}
            data-wt="tile"
            data-l={l}
            data-sel={(sel === k && !swapMode) || undefined}
            data-swap={(swapMode && swapSel.includes(k)) || undefined}
            data-dragging={ghost?.k === k || undefined}
            onPointerDown={(e) => onTileDown(e, k)}
            onPointerMove={onTileMove}
            onPointerUp={onTileUp}
            onPointerCancel={() => {
              drag.current = null;
              setGhost(null);
            }}
            disabled={!myTurn}
            aria-pressed={sel === k}
          >
            {l === BLANK ? "" : l}
            {l !== BLANK && <small>{pts[l]}</small>}
          </button>
        );
      })}
    </div>
  );

  const actionsEl = g && (
    <div className={s.actions}>
      {swapMode ? (
        <>
          <button type="button" className={s.ghostBtn} onClick={() => setSwapMode(false)}>
            {t.cancel}
          </button>
          <button type="button" className={s.go} data-wt="swapgo" onClick={doSwap} disabled={!myTurn || (!!swapSel.length && !canSwap)}>
            {swapSel.length ? `${t.swap} ${swapSel.length}` : t.pass}
          </button>
        </>
      ) : (
        <>
          <button type="button" className={s.iconBtn} onClick={pend.length ? recall : shuffle} aria-label={pend.length ? t.recall : t.shuffle} title={pend.length ? t.recall : t.shuffle}>
            {pend.length ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>
            )}
          </button>
          <button type="button" className={s.ghostBtn} data-wt="swap" onClick={() => { setSwapMode(true); setSwapSel([]); setPend([]); }} disabled={!myTurn}>
            {canSwap ? t.swap : t.pass}
          </button>
          {hint ? (
            <button type="button" className={s.go} data-wt="hint" onClick={applyHint}>
              {hint.map((h) => h.l).join("")}
            </button>
          ) : (
            <button type="button" className={s.go} data-wt="play" onClick={submit} disabled={!myTurn || !pend.length}>
              {t.play}
              {preview?.ok && <em>{preview.score}</em>}
            </button>
          )}
        </>
      )}
    </div>
  );

  const logEl = (
    <div className={s.log}>
      <h3>{t.moves}</h3>
      <ol>
        {log.slice(-40).map((x, i) => (
          <li key={i} data-me={x.by === me || undefined}>
            <span>{nameOf(x.by)}</span>
            <b>{x.text}</b>
            <em>{x.pts ? `+${x.pts}` : ""}</em>
          </li>
        ))}
      </ol>
      <p className={s.bag}>
        {t.bag}: <b>{bagN}</b>
      </p>
    </div>
  );

  return (
    <RoomSlotsContext.Provider value={slots}>
    <GameShell
      locale={locale}
      scene="wordtiles"
      noMusic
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
      teach={phase === "play" && !online && mode !== "local" ? { onClick: teach, disabled: !myTurn || !ready } : null}
      overlay={online && phase === "play" && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="wordtiles" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          noMusic
          title={t.title}
          mode={phase === "play" ? `${modeLabel} · ${t.tilesLeft(bagN)}` : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          slot={online && phase === "play" ? setTools : undefined}
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <div className={cz.body}>
          <div className={cz.olRow}>
          <div ref={body} className={s.field} data-wide={wide || undefined} data-wt-turn={myTurn || undefined}>
            {!g ? (
              <div data-gl-wait="" style={{ minHeight: 320 }} />
            ) : wide ? (
              <>
                {plated(boardEl)}
                <aside className={s.side}>
                  {!online && scoresEl}
                  <p className={s.status} aria-live="polite">
                    {lastLine} {status}
                  </p>
                  {logEl}
                  {online && <OnlineBar table={table} locale={locale} plates />}
                  {rackEl}
                  {actionsEl}
                </aside>
              </>
            ) : (
              <>
                <div ref={topRef} className={s.part}>
                  {!online && scoresEl}
                </div>
                {plated(boardEl)}
                <div ref={dockRef} className={s.part}>
                  <p className={s.status} aria-live="polite">
                    {lastLine} {status}
                  </p>
                  {online && <OnlineBar table={table} locale={locale} plates />}
                  {rackEl}
                  {actionsEl}
                </div>
              </>
            )}
            {lang !== dictLocale(locale) || (locale === "ja" || locale === "ko") ? <p className={s.note}>{t.enWords}</p> : null}
            {blankAt && (
              <div className={s.sheet} role="dialog" aria-label={t.blankAsk}>
                <div className={s.sheetCard}>
                  <p>{t.blankAsk}</p>
                  <div className={s.letters}>
                    {alphabetOf(lang).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => {
                          setPend((x) => [...x, { i: blankAt.i, k: blankAt.k, l, b: 1 }]);
                          setBlankAt(null);
                          setSel(null);
                        }}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                  <button type="button" className={s.ghostBtn} onClick={() => setBlankAt(null)}>
                    {t.cancel}
                  </button>
                </div>
              </div>
            )}
            {cover !== null && g && !g.over && (
              <div className={s.sheet} role="dialog" aria-label={t.passPhone(t.player(cover + 1))}>
                <div className={s.sheetCard}>
                  <h3>{t.passPhone(t.player(cover + 1))}</h3>
                  <p>{t.hideNote}</p>
                  <button type="button" className={s.go} data-wt="ready" onClick={() => setCover(null)}>
                    {t.ready}
                  </button>
                </div>
              </div>
            )}
            {thinking && <span className={s.dots} aria-hidden="true" />}
          </div>
          {online && <aside ref={setChat} className={cz.olChat} />}
          </div>
          </div>
        )}
        {ghost && rack[ghost.k] !== undefined && (
          <span className={s.dragTile} style={{ left: ghost.x, top: ghost.y, "--rh": `${RACK_H}px` } as CSSProperties} aria-hidden="true">
            {rack[ghost.k] === BLANK ? "" : rack[ghost.k]}
          </span>
        )}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
    </RoomSlotsContext.Provider>
  );
}

export default WordTiles;
