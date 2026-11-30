"use client";

/**
 * Word Tiles, "Print room" (Shoaib approved the canvas "Word Tiles: start, game, online and chat", 30 Nov 2026): the board word
 * game on riso paper. 15 × 15 squares with GameLake's own premium squares, 7 tiles on a wooden composing stick, a seeded bag,
 * words checked against the page language's dictionary (`dict/<l>.json`, loaded with import()). Computers: the players' score
 * tickets (a yellow highlighter on whose turn it is) and the bag on the left, the board and the stick in the middle, the proof
 * of this move and the moves receipt on the right. Phones: the tickets on top, the board edge to edge, a proof line, the stick
 * and the buttons. Play finds the other players (2–4, people first, fillers for the rest; tables/src/plugins/wordtiles.ts holds
 * the bag and the racks); with no table server (no internet, or an embed) the others are Hops, at Easy (he thinks in a Web
 * Worker). Same device: 2–4 pass one device (the next player's tiles stay hidden until they're ready), with Hops' hint. The end
 * shows on the board: places on the tickets, a YOU WIN print and the game's receipt, no end card.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { FramedAvatar } from "@/components/Flair";
import { parseFlair } from "@/lib/rewards";
import { GameShell } from "../shared/GameShell";
import { wtSfx } from "./audio";
import type { Mood } from "../shared/Mascot";
import { loadProfile, equippedOf, type Profile } from "../shared/profile";
import { levelFromXp } from "../shared/level";
import { haptic, unlock } from "../shared/sfx";
import { addFontCss } from "../shared/fontLink";
import { useEmbed } from "../shared/EmbedContext";
import { finishVs } from "../shared/vs";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { useLoadProgress } from "../shared/loadProgress";
import { hopsName } from "../shared/hopsRoom";
import { HopFace } from "../shared/HopFace";
import { chatOpen } from "../shared/roomSlots";
import { COZY } from "../shared/cozy/Cozy";
import type { WtView } from "../../../tables/src/plugins/wordtiles";
import { BINGO, BLANK, CELLS, PREM, alphabetOf, apply, check, dictLocale, newGame, pointsOf, resign as resignSeat, winners, type Dict, type DictLocale, type Last, type Move, type Placed, type State } from "./engine";
import type { Found } from "./movegen";
import { wtStrings } from "./strings";
import { wtUi } from "./ui";
import { WtStart } from "./WtStart";
import s from "./wordtiles.module.css";

const ID = "wordtiles";
type Mode = "local" | "2p" | "online";
const FONTS = "/fonts/wordtiles.css";
const PLAYERS = "gl-wordtiles-players";
type Lists = { words: string[]; common: number };
type Over = { places: number[]; resigned?: boolean };
/** Letter avatars in the riso inks (Same device). */
const AV = ["#0078bf", "#c2187a", "#00804a", "#b06a00"];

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
type Log = { by: number; text: string; pts: number; bingo?: boolean };

/** Places at the end: highest score first; a seat that resigned last. */
function placesOf(g: G): number[] {
  return g.scores
    .map((_, i) => i)
    .sort((a, b) => (g.out?.includes(a) ? 1 : 0) - (g.out?.includes(b) ? 1 : 0) || g.scores[b] - g.scores[a] || a - b);
}

export function WordTiles({ locale }: { locale: Locale }) {
  const t = wtStrings[locale];
  const u = wtUi[locale];
  const c = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>("local");
  const modeRef = useRef<Mode>("local");
  modeRef.current = mode;
  const [players, setPlayers] = useState(2);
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
  const [quip, setQuip] = useState("");
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [over, setOver] = useState<Over | null>(null);
  const [finding, setFinding] = useState(false);
  const [openStart, setOpenStart] = useState(0);
  const [armedResign, setArmedResign] = useState(false);
  const [dict, setDict] = useState<{ l: DictLocale; dict: Dict; lists: Lists } | null>(null);
  const [workerReady, setWorkerReady] = useState<DictLocale | null>(null);
  const [bubble, setBubble] = useState<{ seat: number; text: string; key: number } | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const waiting = useRef(new Map<number, (r: { move?: Move | null; best?: Found | null }) => void>());
  const recorded = useRef(false);
  const queued = useRef<(() => void) | null>(null);
  const online = mode === "online";

  useEffect(() => addFontCss(FONTS), []);

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online ----------------------------------------------------------------------------------
  const table = useTable({
    game: ID,
    locale,
    onEmote: (seat, id) => {
      if (seat === table.view?.you) return;
      wtSfx.theirs();
      setBubble({ seat, text: o.emotes[id] ?? "", key: Date.now() });
    },
  });
  useOnlineRound({
    table,
    locale,
    game: ID,
    active: online,
    profile,
    setProfile,
    // the end shows on the board (places on the tickets, the YOU WIN print): no card
    setEnd: (e) => {
      if (e) {
        const gg = table.view?.g as WtView | undefined;
        if (gg) setOver({ places: placesOf(gg) });
      }
    },
    say,
    sounds: { won: wtSfx.won, lost: wtSfx.lost },
    narrate: false,
  });
  const view = online ? table.view : null;
  const tv = online ? (view?.g as WtView | undefined) : undefined;

  const g: G | null = online ? (tv ?? null) : st ? asView(st) : null;
  const me = online ? (view?.you ?? 0) : mode === "2p" ? (st?.turn ?? 0) : 0;
  const lang: DictLocale = g?.locale ?? dictLocale(locale);
  const rack = useMemo(() => g?.racks[me] ?? [], [g, me]);
  const rackKey = rack.join("");
  const isHops = (i: number) => mode === "local" && i !== 0;
  const myTurn =
    !!g && !g.over && !over && !finding && g.turn === me && (online ? view?.status === "playing" && table.phase === "live" : mode === "2p" || !isHops(g.turn)) && cover === null;

  // a line from someone else while the chat is shut: a bubble under their ticket for a few seconds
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
  useEffect(() => () => worker.current?.terminate(), []);
  const ask = (msgOut: Record<string, unknown>) =>
    new Promise<{ move?: Move | null; best?: Found | null }>((res) => {
      const id = ++reqId.current;
      waiting.current.set(id, res);
      worker.current?.postMessage({ ...msgOut, id });
    });

  const ready = !!dict && dict.l === lang && workerReady === lang;
  const progress = useLoadProgress({ game: ID, on: !ready });
  // a Play pressed while the words were still on their way goes ahead as soon as they're in
  useEffect(() => {
    if (ready && queued.current) {
      const go = queued.current;
      queued.current = null;
      go();
    }
  }, [ready]);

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
  useEffect(() => {
    setSwapMode(false);
    setSwapSel([]);
    setHint(null);
  }, [g?.turn, g?.plays, g?.idle]);

  const nameOf = useCallback(
    (by: number) => {
      if (online) {
        if (by === (view?.you ?? -1)) return o.you;
        const sp = view?.seats[by];
        return sp?.bot ? o.hop : sp?.name || t.player(by + 1);
      }
      if (mode === "2p") return t.player(by + 1);
      if (by === 0) return t.you;
      return (g?.n ?? 2) > 2 ? `${hopsName(locale)} ${by}` : hopsName(locale);
    },
    [online, view, mode, t, o, locale, g?.n],
  );
  const describe = useCallback(
    (l: Last): Log => {
      const who = nameOf(l.by);
      if (l.kind === "play") return { by: l.by, text: l.words[0]?.w ?? "", pts: l.pts, bingo: l.cells.length === 7 };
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
  // a new online round (a rematch): a clean slate
  const roundSeen = useRef(-1);
  useEffect(() => {
    if (!online || !view || view.status !== "playing" || roundSeen.current === view.round) return;
    roundSeen.current = view.round;
    setOver(null);
    if (tv && !tv.plays && !tv.idle) setLog([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view?.round, view?.status]);

  // ---- the end (on this device) --------------------------------------------------------------------
  const finishLocal = (fin: State, resigned = false) => {
    if (recorded.current) return;
    recorded.current = true;
    const w = winners(fin);
    const m = modeRef.current;
    const result: "won" | "lost" | "draw" = m === "2p" ? "won" : resigned ? "lost" : w.length > 1 && w.includes(0) ? "draw" : w[0] === 0 ? "won" : "lost";
    // no table server: Hops at Easy, practice (Shoaib, 30 Nov 2026)
    const r = finishVs(ID, m === "2p" ? "2p" : "easy", result, profile, m !== "2p");
    setProfile(r.profile);
    if (result === "won") wtSfx.won();
    else if (result === "lost") wtSfx.lost();
    setTimeout(() => setOver({ places: placesOf(asView(fin)), resigned }), 500);
  };

  const commit = (next: State, fromBy: number) => {
    setSt(next);
    const l = next.last!;
    logRef.current = [...logRef.current, describe(l)];
    setLog(logRef.current);
    if (l.kind === "play") {
      if (l.cells.length === 7) say("win", fromBy !== 0 && mode === "local" ? t.hop.bingo : t.bingo);
      wtSfx.played(l.cells.length);
    } else wtSfx.slide();
    if (next.over) {
      finishLocal(next);
      return;
    }
    if (mode === "2p") {
      setCover(next.turn);
      say("idle", t.turnOf(t.player(next.turn + 1)));
    }
  };

  // Hops' seats against the page, at Easy
  useEffect(() => {
    if (mode !== "local" || !st || st.over || over || !isHops(st.turn) || !ready) return;
    let live = true;
    setThinking(true);
    const seat = st.turn;
    const started = Date.now();
    void ask({ k: "move", s: st, seat, level: "easy", seed: Math.floor(Math.random() * 2 ** 31) }).then((r) => {
      if (!live) return;
      const wait = Math.max(0, 900 - (Date.now() - started));
      setTimeout(() => {
        if (!live) return;
        setThinking(false);
        const nx = r.move ? apply(st, seat, r.move, dict!.dict) : null;
        const next = nx ?? apply(st, seat, { kind: "pass" }, null)!;
        commit(next, seat);
      }, wait);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, mode, ready, over]);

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
    wtSfx.slide();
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
  const drag = useRef<{ k: number; x: number; y: number; moved: boolean } | null>(null);
  const [ghost, setGhost] = useState<{ k: number; x: number; y: number } | null>(null);
  const onTileDown = (e: RPointerEvent, k: number) => {
    if (!myTurn) return;
    if (swapMode) {
      setSwapSel((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]));
      wtSfx.pick();
      return;
    }
    drag.current = { k, x: e.clientX, y: e.clientY, moved: false };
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

  const tiles: Placed[] = pend.map((p) => (p.b ? { i: p.i, l: p.l, b: 1 } : { i: p.i, l: p.l }));
  const preview = g && dict && pend.length ? check(g, rack, tiles, dict.dict) : null;

  const submit = () => {
    if (!g || !myTurn || !dict) return;
    unlock();
    const chk = check(g, rack, tiles, dict.dict);
    if (!chk.ok) {
      setMsg(chk.err === "word" ? t.err.word((chk.bad ?? []).join(", ")) : t.err[chk.err]);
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
    if (next) commit(next, me);
  };
  const doSwap = () => {
    if (!g || !myTurn) return;
    if (!swapSel.length) {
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
  // Hops' hint (Same device only): the best word for this rack, lit on the board
  const teach = () => {
    if (!g || !myTurn || mode !== "2p" || !ready) return;
    unlock();
    void ask({ k: "best", s: st, rack }).then((r) => {
      const b = r.best;
      if (!b) {
        setLesson(t.noTeach);
        say("think", t.noTeach);
        return;
      }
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
      const ix = left.findIndex((x) => x.l === want);
      if (ix < 0) return;
      out.push({ i: h.i, k: left[ix].k, l: h.l, ...(h.b ? { b: 1 as const } : {}) });
      left.splice(ix, 1);
    }
    setPend(out);
    setHint(null);
  };

  // ---- starting things -----------------------------------------------------------------------------
  useEffect(() => {
    setProfile(loadProfile());
    const n = store<number>(PLAYERS);
    if (n && n >= 2 && n <= 4) setPlayers(n);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fresh = () => {
    setOver(null);
    setLog([]);
    logRef.current = [];
    setPend([]);
    setMsg(null);
    setHint(null);
    setLesson(null);
    setThinking(false);
    setCover(null);
    setArmedResign(false);
    recorded.current = false;
  };
  const dealLocal = (m: "local" | "2p", n: number) => {
    fresh();
    setMode(m);
    setSt(newGame(locale, n, Math.floor(Math.random() * 2 ** 31), 0));
    say("idle", m === "2p" ? t.turnOf(t.player(1)) : t.hop.start);
  };
  /** Play: the others at a quick table when the table server answers (fillers take the seats nobody comes for); with no table
   *  server (no internet, or an embed) Hops takes the other seats here, at Easy (Shoaib, 30 Nov 2026). */
  function startMatch() {
    unlock();
    if (table.phase !== "idle") table.leave();
    if (!embedded && table.available !== false) {
      fresh();
      setSt(null);
      setMode("online");
      setFinding(true);
      table.setProblem(null);
      void table.quickMatch(false, players);
      return;
    }
    setFinding(false);
    const go = () => dealLocal("local", players);
    if (ready) go();
    else queued.current = go;
  }
  function beginTwo() {
    unlock();
    if (table.phase !== "idle") table.leave();
    setFinding(false);
    const go = () => dealLocal("2p", players);
    if (ready) go();
    else queued.current = go;
  }
  useEffect(() => {
    if (finding && view?.status === "playing") {
      setFinding(false);
      wtSfx.theirs();
    }
  }, [finding, view?.status]);
  useEffect(() => {
    if (finding && table.problem && table.phase === "idle") {
      setFinding(false);
      const go = () => dealLocal("local", players);
      if (ready) go();
      else queued.current = go;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finding, table.problem, table.phase]);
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
    if (online || table.phase !== "idle") table.leave();
    setFinding(false);
    setOver(null);
    setMode("local");
    setOpenStart((k) => k + 1);
  };
  useOnlineClose(toMenu);
  const again = () => {
    unlock();
    if (online) {
      table.send({ t: "rematch" });
      return;
    }
    dealLocal(mode === "2p" ? "2p" : "local", g?.n ?? players);
  };
  const newPlayers = () => {
    if (online) table.leave();
    startMatch();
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
    if (!st) return;
    // on this device a resign ends the game
    const next = { ...(resignSeat(st, 0) ?? st), over: true };
    setSt(next);
    setThinking(false);
    finishLocal(next, true);
  };

  // ---- drawing -----------------------------------------------------------------------------------
  const sq = t.sq;
  const bagN = g?.bagN ?? 0;
  const pts = g ? pointsOf(g.locale) : pointsOf(dictLocale(locale));
  const freshCells = new Set(g?.last?.kind === "play" ? g.last.cells : []);
  const hintAt = new Map((hint ?? []).map((h) => [h.i, h]));
  const canSwap = bagN >= 7;
  const eq = profile ? equippedOf(profile) : null;
  const myLevel = profile ? levelFromXp(profile.xp).level : 1;

  const winnerSeat = over && g ? (placesOf(g)[0] ?? 0) : 0;
  const tie = over && g ? winners(g as unknown as State).length > 1 : false;
  const print = over && g && (
    <div className={s.print} role="status">
      <b>{tie ? u.draw : over.resigned ? u.resigned : mode !== "2p" && winnerSeat === me ? u.youWin : u.wins(nameOf(winnerSeat))}</b>
      <span>{placesOf(g).map((i) => g.scores[i]).join(" · ")}</span>
    </div>
  );

  const boardEl = (
    <div ref={boardRef} className={s.board} role="grid" aria-label={t.title}>
      {g &&
        Array.from({ length: CELLS }, (_, i) => {
          const cell = g.board[i];
          const p = pendAt.get(i);
          const h = hintAt.get(i);
          const prem = PREM[i];
          if (cell)
            return (
              <div key={i} className={s.btile} data-fresh={freshCells.has(i) || undefined} data-blank={cell.b || undefined}>
                {cell.l}
                {!cell.b && <small>{pts[cell.l]}</small>}
              </div>
            );
          if (p)
            return (
              <button key={i} type="button" className={s.btile} data-pend="" data-cell={i} onClick={() => takeBack(i)} aria-label={`${p.l}`}>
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
      {!g &&
        Array.from({ length: CELLS }, (_, i) => (
          <span key={i} className={s.cell} data-p={PREM[i] || undefined}>
            {PREM[i] === 5 ? "★" : PREM[i] ? sq[PREM[i] - 1] : ""}
          </span>
        ))}
      {finding && (
        <div className={s.findCard} role="status">
          <b>{u.finding}</b>
          <small>{u.seated(view?.seats.filter((p) => p && !p.bot).length || 1, players)}</small>
        </div>
      )}
      {print}
    </div>
  );

  // ---- the score tickets ----
  const seatCount = finding ? players : (g?.n ?? players);
  const lastBy = (seat: number) => {
    for (let k = log.length - 1; k >= 0; k--) if (log[k].by === seat && log[k].pts > 0) return log[k];
    return null;
  };
  const bestBy = (seat: number) => log.filter((x) => x.by === seat && x.pts > 0).reduce<Log | null>((a, x) => (!a || x.pts > a.pts ? x : a), null);
  const tickets: ReactNode[] = [];
  for (let seat = 0; seat < seatCount; seat++) {
    const sp = online ? view?.seats[seat] : null;
    if (finding && (!sp || (sp.bot && seat !== me))) {
      tickets.push(
        <div key={seat} className={s.ticketCard} data-wait="">
          <span className={s.av} data-wait="">
            ?
          </span>
          <b className={s.waitName}>{u.looking}</b>
        </div>,
      );
      continue;
    }
    let avatar: ReactNode = null;
    let lv: number | null = null;
    let cc: string | undefined;
    if (online) {
      const fl = sp && !sp.bot ? parseFlair(sp.hat) : null;
      avatar = sp?.bot ? <HopFace mood="idle" size={26} /> : fl && sp ? <FramedAvatar name={sp.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : null;
      lv = sp && !sp.bot ? (sp.level ?? 1) : null;
      cc = sp && !sp.bot && sp.cc && /^[A-Z]{2}$/.test(sp.cc) ? sp.cc : undefined;
    } else if (mode !== "2p") {
      if (seat === 0) {
        avatar = <FramedAvatar name={t.you} frame={eq?.frame ?? "none"} avatar={eq?.avatar ?? "letter"} size="sm" />;
        lv = myLevel;
      } else avatar = <HopFace mood={g?.turn === seat && thinking ? "think" : "idle"} size={26} />;
    }
    if (!avatar)
      avatar = (
        <span className={s.av} style={{ background: AV[seat] }}>
          {nameOf(seat).slice(0, 1).toUpperCase()}
        </span>
      );
    const active = !!g && !over && !finding && !g.over && g.turn === seat;
    const place = over && g ? placesOf(g).indexOf(seat) : -1;
    const lb = lastBy(seat);
    const bb = bestBy(seat);
    const sub = finding ? null : over ? (bb ? u.best(bb.text, bb.pts) : null) : lb ? `${lb.text} +${lb.pts}` : null;
    tickets.push(
      <div key={seat} className={s.ticketCard} data-active={active || undefined} data-out={g?.out?.includes(seat) || undefined}>
        {place >= 0 && <span className={s.place}>{u.places[place]}</span>}
        <div className={s.tkName}>
          <span className={s.avWrap}>{avatar}</span>
          <b>{nameOf(seat)}</b>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {cc && <img src={`/flags/${cc.toLowerCase()}.svg`} alt={cc} width={16} height={12} loading="lazy" />}
        </div>
        <span className={s.big}>{finding ? `Lv ${lv ?? 1}` : (g?.scores[seat] ?? 0)}</span>
        {sub && <small className={s.tkSub}>{sub}</small>}
        {bubble && bubble.seat === seat && (
          <span key={bubble.key} className={s.bubble} role="status">
            {bubble.text}
          </span>
        )}
      </div>,
    );
  }

  // ---- the proof of this move, the receipt ----
  const mainWord = preview?.ok ? preview.words[0] : null;
  const dir = mainWord && mainWord.cells.length > 1 ? (mainWord.cells[1] - mainWord.cells[0] === 1 ? u.across : u.down) : null;
  const others = preview?.ok ? preview.words.slice(1).map((w) => w.w) : [];
  const proofSub = msg ?? (preview && !preview.ok ? (preview.err === "word" ? t.err.word((preview.bad ?? []).join(", ")) : t.err[preview.err]) : preview?.ok ? [dir, others.length ? u.alsoMakes(others.join(", ")) : ""].filter(Boolean).join(". ") : null);
  const lastLine = (() => {
    const l = g?.last;
    if (!l) return "";
    const who = nameOf(l.by);
    if (l.kind === "play") return t.played(who, l.words[0]?.w ?? "", l.pts);
    return l.kind === "swap" ? t.swapped(who, l.n ?? 0) : t.passed(who);
  })();
  const turnLine = !g
    ? ""
    : swapMode
      ? bagN >= 7
        ? t.swapHelp
        : t.swapNone
      : g.turn !== me || (mode === "local" && isHops(g.turn))
        ? online
          ? t.turnOf(nameOf(g.turn))
          : `${nameOf(g.turn)} · ${u.thinking}`
        : t.yourTurn;
  const proof = (
    <div className={s.proof} aria-live="polite">
      <span className={s.proofLabel}>{u.thisMove}</span>
      {preview?.ok && mainWord ? (
        <div className={s.proofWord}>
          <b>{mainWord.w}</b>
          <em>+{preview.score}</em>
        </div>
      ) : null}
      <p>{proofSub ?? (myTurn ? turnLine : lastLine || turnLine)}</p>
    </div>
  );
  const myLog = log.filter((x) => x.by === me && x.pts > 0);
  const myBest = myLog.reduce<Log | null>((a, x) => (!a || x.pts > a.pts ? x : a), null);
  const receipt = over ? (
    <div className={s.receipt}>
      <h3>*** {u.yourGame} ***</h3>
      <ol>
        <li>
          <span>{u.words}</span>
          <b>{myLog.length}</b>
        </li>
        <li>
          <span>{u.bestWord}</span>
          <b>{myBest ? myBest.text : "–"}</b>
        </li>
        <li>
          <span>{u.bingo}</span>
          <b data-pink="">+{myLog.filter((x) => x.bingo).length * BINGO}</b>
        </li>
        <li>
          <span>{u.tilesLeft}</span>
          <b>{g?.racks[me]?.filter(Boolean).length ?? 0}</b>
        </li>
        <li>
          <span>{u.total}</span>
          <b data-pink="">{g?.scores[me] ?? 0}</b>
        </li>
      </ol>
    </div>
  ) : (
    <div className={s.receipt}>
      <h3>*** {t.moves} ***</h3>
      <ol>
        {log.slice(-12).map((x, k) => (
          <li key={k} data-me={x.by === me || undefined}>
            <span>
              {nameOf(x.by)} {x.pts ? x.text : ""}
            </span>
            <b data-pink={(x.by === me && x.pts > 0) || undefined}>{x.pts ? x.pts : x.text}</b>
          </li>
        ))}
      </ol>
    </div>
  );
  const bag = (
    <div className={s.bag}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M8 14h24l-2 20H10z" fill="#0078bf" stroke="#1d2b4a" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M14 14v-3a6 6 0 0112 0v3" fill="none" stroke="#1d2b4a" strokeWidth="2.2" />
        <rect x="13" y="19" width="7" height="7" rx="1" fill="#ffe800" stroke="#1d2b4a" strokeWidth="1.5" transform="rotate(-10 16 22)" />
        <rect x="20" y="21" width="7" height="7" rx="1" fill="#ffe800" stroke="#1d2b4a" strokeWidth="1.5" transform="rotate(12 23 24)" />
      </svg>
      <span>
        <b>{bagN}</b>
        <small>{u.bagLine}</small>
      </span>
    </div>
  );

  const stick = (
    <div className={s.stick} data-cover={cover !== null || undefined}>
      {Array.from({ length: 7 }, (_, slot) => {
        const k = order[slot];
        if (k === undefined || k >= rack.length || !g) return <span key={`e${slot}`} className={s.slot} />;
        const l = rack[k];
        if (used.has(k) || cover !== null || !l) return <span key={k} className={s.slot} />;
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

  const actions = swapMode ? (
    <div className={s.acts}>
      <button type="button" className={s.whiteBtn} onClick={() => setSwapMode(false)}>
        {t.cancel}
      </button>
      <button type="button" className={s.pinkBtn} data-wt="swapgo" onClick={doSwap} disabled={!myTurn || (!!swapSel.length && !canSwap)}>
        {swapSel.length ? `${t.swap} ${swapSel.length}` : t.pass}
      </button>
    </div>
  ) : (
    <div className={s.acts}>
      <button type="button" className={`${s.whiteBtn} ${s.iconOnly}`} onClick={recall} disabled={!pend.length} aria-label={u.undo} title={u.undo}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-4" />
        </svg>
      </button>
      <button
        type="button"
        className={s.whiteBtn}
        data-wt="swap"
        onClick={() => {
          setSwapMode(true);
          setSwapSel([]);
          setPend([]);
        }}
        disabled={!myTurn}
      >
        {canSwap ? t.swap : t.pass}
      </button>
      <button type="button" className={s.whiteBtn} onClick={shuffle} disabled={!g || cover !== null}>
        {u.shuffle}
      </button>
      {hint ? (
        <button type="button" className={s.pinkBtn} data-wt="hint" onClick={applyHint}>
          {hint.map((h) => h.l).join("")}
        </button>
      ) : (
        <button type="button" className={s.pinkBtn} data-wt="play" data-ready={(myTurn && preview?.ok) || undefined} onClick={submit} disabled={!myTurn || !pend.length}>
          {t.play}
          {preview?.ok && ` +${preview.score}`}
        </button>
      )}
    </div>
  );

  const endBtns = over ? (
    <div className={s.endBtns}>
      <button type="button" className={s.pinkBtn} data-big="" onClick={again}>
        {online ? o.rematch : mode === "2p" ? u.playAgain : u.rematch}
      </button>
      {mode !== "2p" && (
        <button type="button" className={s.whiteBtn} onClick={newPlayers}>
          {u.newPlayers}
        </button>
      )}
      <button type="button" className={s.whiteBtn} onClick={toMenu}>
        {c.menu}
      </button>
    </div>
  ) : null;
  const sideBtn = over ? null : finding ? (
    <button type="button" className={s.whiteBtn} onClick={toMenu}>
      {u.cancel}
    </button>
  ) : mode !== "2p" && g && !g.over ? (
    <button type="button" className={s.whiteBtn} data-armed={armedResign || undefined} onClick={resign}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
      </svg>
      {armedResign ? u.resignSure : u.resign}
    </button>
  ) : null;

  const hopsHere = mode === "2p";
  const modeSub = mode === "2p" ? u.sameDevice : finding ? u.finding : online ? o.online : hopsName(locale);
  return (
    <GameShell
      locale={locale}
      room={{
        id: ID,
        title: t.title,
        board: true,
        flat: true,
        floatBar: true,
        hopInGame: !hopsHere,
        modeSub,
        ask: openStart || undefined,
        onPlay: () => startMatch(),
        startScreen: (api) => (
          <WtStart
            api={api}
            locale={locale}
            table={table}
            canOnline={!embedded && table.available !== false}
            players={players}
            onPlayers={(n) => {
              setPlayers(n);
              store(PLAYERS, n);
              wtSfx.pick();
            }}
            loading={ready ? null : (progress ?? 0.06)}
            onPlay={() => api.play()}
            onSame={() => {
              beginTwo();
              api.close();
            }}
            onJoined={() => {
              fresh();
              setSt(null);
              setFinding(false);
              setMode("online");
              api.close();
            }}
          />
        ),
      }}
      scene={ID}
      noMusic
      modes={[
        { id: "play", label: "" },
        { id: "online", label: o.online },
      ]}
      mode={online && !finding ? "online" : "play"}
      onMode={(m) => {
        if (m === "online") {
          if (table.phase !== "idle") table.leave();
          fresh();
          setSt(null);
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
      lesson={hopsHere ? lesson : null}
      teach={hopsHere ? { onClick: teach, disabled: !myTurn || !ready } : null}
      overlay={online && !finding && table.phase !== "live" && !table.isQuick ? <OnlineOverlay table={table} locale={locale} game={ID} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#0078bf", "#ff48b0", "#00a95c", "#ffb511"]} plates /> : undefined}
    >
      <div className={s.room} data-mode={mode} data-over={over ? "" : undefined} data-wt-turn={myTurn || undefined} data-n={seatCount}>
        <div className={s.layout}>
        <div className={s.left}>
          <div className={s.tickets}>{tickets}</div>
          {!over && !finding && g && bag}
        </div>
        <div className={s.centre}>
          <div className={s.boardWrap}>{boardEl}</div>
          {!over && !finding && g && (
            <>
              <div className={s.phoneLine} aria-hidden="true">
                {preview?.ok && mainWord ? (
                  <span className={s.proofTag}>
                    {mainWord.w} +{preview.score}
                  </span>
                ) : null}
                <span>{proofSub ?? (lastLine ? `${lastLine} · ${u.inBag(bagN)}` : u.inBag(bagN))}</span>
              </div>
              {hopsHere && lesson && (
                <div className={s.hintCard}>
                  <HopFace mood="think" size={34} />
                  <p>{lesson}</p>
                </div>
              )}
              {stick}
              {actions}
            </>
          )}
          {(over || finding) && <div className={s.phoneEnd}>{over ? endBtns : sideBtn}</div>}
        </div>
        <div className={s.right}>
          {!over && !finding && g && proof}
          {!finding && g && receipt}
          {over ? endBtns : sideBtn}
        </div>
        </div>
        {(lang !== dictLocale(locale) || locale === "ja" || locale === "ko") && g ? <p className={s.note}>{t.enWords}</p> : null}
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
              <button type="button" className={s.whiteBtn} onClick={() => setBlankAt(null)}>
                {t.cancel}
              </button>
            </div>
          </div>
        )}
        {cover !== null && g && !g.over && !over && (
          <div className={s.sheet} role="dialog" aria-label={t.passPhone(t.player(cover + 1))}>
            <div className={s.sheetCard}>
              <h3>{t.passPhone(t.player(cover + 1))}</h3>
              <p>{t.hideNote}</p>
              <button type="button" className={s.pinkBtn} data-wt="ready" onClick={() => setCover(null)}>
                {t.ready}
              </button>
            </div>
          </div>
        )}
      </div>
      {ghost && rack[ghost.k] !== undefined && (
        <span className={s.dragTile} style={{ left: ghost.x, top: ghost.y } as CSSProperties} aria-hidden="true">
          {rack[ghost.k] === BLANK ? "" : rack[ghost.k]}
        </span>
      )}
    </GameShell>
  );
}

export default WordTiles;
