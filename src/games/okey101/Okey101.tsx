"use client";

import { gameName } from "@/lib/gameNames";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, Stat, type EndCard } from "../shared/GameShell";
import { chrome, vsStrings } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { finishVs } from "../shared/vs";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { TokenArt, COLORS } from "../ludo/Board";
import ms from "../minesweeper/minesweeper.module.css";
import sh from "../shared/shell.module.css";
import o from "../okey/okey.module.css";
import { okeyStrings, type OkeyStrings } from "../okey/strings";
import {
  addTo,
  advise,
  apply,
  arrange,
  botStep,
  colorOf,
  DEFAULT_LENGTH,
  handSum,
  isFalse,
  isWild,
  LENGTHS,
  makeMeld,
  meldPoints,
  newMatch,
  nextHand,
  numOf,
  OPEN_AT,
  openingOf,
  PAIRS_AT,
  partner,
  step,
  throwCost,
  totals,
  type Advice,
  type End,
  type Hand,
  type HandOver,
  type Level,
  type Match,
  type Meld,
  type Move,
  type Opened,
  type Tile,
} from "./engine";
import { okey101Strings, type Okey101Strings } from "./strings";
import s from "./okey101.module.css";
import { fitTable, rackBlocks, ROW } from "../okey/layout";

type Mode = Level | "online";
const COLS = 15;
const SLOTS = COLS * 2;
const SAVE = "gl-okey101-save";
const RULES_KEY = "gl-okey101-rules";
type Slots = (Tile | null)[];
type Rules = { length: number; teams: boolean };
type Save = { mode: Level; match: Match; slots: Slots };

/** Something that happened at the table, by display seat (0 you, 1 right, 2 across, 3 left). */
type Ev =
  | { k: "draw"; d: number; from: "stack" | "pile"; t?: Tile }
  | { k: "untake"; d: number; t: Tile }
  | { k: "lay"; d: number; ts: Tile[]; open: boolean }
  | { k: "add"; d: number; ts: Tile[]; mi: number }
  | { k: "discard"; d: number; t: Tile; cost: number };

/** What the table server sends this seat (tables/src/plugins/okey101.ts), by table position. */
type OnlineGame = {
  pos: number[];
  me: number;
  rack: Tile[];
  counts: number[];
  stack: number;
  piles: Tile[][];
  indicator: Tile;
  okey: number;
  turn: number;
  phase: "draw" | "play" | "over";
  starter: number;
  opened: Opened[];
  pen: number[];
  table: Meld[];
  must: Tile | null;
  back: Tile | null;
  laid: number;
  fresh: boolean;
  scores: number[];
  length: number;
  teams: boolean;
  handNo: number;
  over: boolean;
  done: HandOver | null;
  ready: boolean[];
  n: number;
  ev: ({ n: number; pos: number } & Record<string, unknown>)[];
};

/** The table as this screen draws it, by display seat. */
type Model = {
  rack: Tile[];
  counts: number[];
  piles: Tile[][];
  stack: number;
  indicator: Tile;
  okey: number;
  turn: number;
  phase: "draw" | "play" | "over";
  opened: Opened[];
  pen: number[];
  table: Meld[];
  must: Tile | null;
  back: Tile | null;
  scores: number[];
  names: string[];
  chars: number[];
  handNo: number;
  length: number;
  teams: boolean;
  /** Display seat d sits at table position (me + d) % 4: the meld owner's display seat. */
  dOf: (pos: number) => number;
  done: (HandOver & { d: number; deltaD: number[]; leftD: Tile[][] }) | null;
  over: boolean;
};

type Lesson = { text: string; tiles?: Tile[]; at?: "stack" | "pile" | "meld" | "tray"; mi?: number };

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

const pick = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];

/* ------------------------------ the rack ------------------------------ */

/** Lay blocks out on the two rows with a gap between them; leftovers after. */
function layoutSlots(blocks: Tile[][]): Slots {
  const out: Slots = new Array(SLOTS).fill(null);
  let row = 0;
  let col = 0;
  let ok = true;
  const melds = blocks.slice(0, -1);
  const loose = blocks[blocks.length - 1] ?? [];
  const put = (b: Tile[]) => {
    if (col > 0 && col + 1 + b.length > COLS) {
      row++;
      col = 0;
    } else if (col > 0) col++;
    if (row > 1 || b.length > COLS) {
      ok = false;
      return;
    }
    for (const t of b) out[row * COLS + col++] = t;
  };
  for (const b of melds) if (ok) put(b);
  if (ok && loose.length) {
    if (col > 0) col++;
    for (const t of loose) {
      if (col >= COLS) {
        row++;
        col = 0;
      }
      if (row > 1) {
        ok = false;
        break;
      }
      out[row * COLS + col++] = t;
    }
  }
  if (ok) return out;
  const all = blocks.flat();
  return Array.from({ length: SLOTS }, (_, i) => all[i] ?? null);
}

function slotForNew(sl: Slots): number {
  let last = -1;
  sl.forEach((t, i) => {
    if (t !== null) last = i;
  });
  if (last + 1 < SLOTS) return last + 1;
  return sl.indexOf(null);
}

/** Keep the player's own arrangement; take out tiles that left, put new ones at the end. A new rack is sorted. */
function syncSlots(sl: Slots, rack: Tile[], okey: number): Slots {
  const set = new Set(rack);
  const out = sl.map((t) => (t !== null && set.has(t) ? t : null));
  const have = new Set(out.filter((t): t is Tile => t !== null));
  const missing = rack.filter((t) => !have.has(t));
  if (!missing.length) return out;
  if (have.size === 0) return layoutSlots(arrange(rack, okey));
  for (const t of missing) {
    const i = slotForNew(out);
    if (i < 0) break;
    out[i] = t;
  }
  return out;
}

function moveTo(sl: Slots, from: number, to: number): Slots {
  if (from === to || to < 0 || to >= SLOTS) return sl;
  const t = sl[from];
  if (t === null) return sl;
  const a = sl.slice();
  a[from] = null;
  if (a[to] === null) {
    a[to] = t;
    return a;
  }
  const lo = Math.floor(to / COLS) * COLS;
  const hi = lo + COLS - 1;
  let r = to;
  while (r <= hi && a[r] !== null) r++;
  if (r <= hi) {
    for (let k = r; k > to; k--) a[k] = a[k - 1];
    a[to] = t;
    return a;
  }
  let l = to;
  while (l >= lo && a[l] !== null) l--;
  if (l >= lo) {
    for (let k = l; k < to; k++) a[k] = a[k + 1];
    a[to] = t;
    return a;
  }
  a[from] = a[to];
  a[to] = t;
  return a;
}

/* ------------------------------ tiles ------------------------------ */

const SHAPES = ["circle", "tri", "square", "diamond"] as const;

function tileName(x: OkeyStrings, t: Tile, okey: number) {
  if (isFalse(t)) return x.falseJoker;
  if (isWild(t, okey)) return x.okeyTile;
  const f = t % 52;
  return x.tile(x.colors[colorOf(f)], numOf(f));
}
const listOf = (x: OkeyStrings, ts: Tile[], okey: number) => ts.map((t) => tileName(x, t, okey)).join(", ");

function TileFace({ t, okey, back, className, style }: { t: Tile; okey: number; back?: boolean; className?: string; style?: CSSProperties }) {
  if (back) return <span className={`${o.tile} ${o.back} ${className ?? ""}`} style={style} aria-hidden="true" />;
  if (isFalse(t))
    return (
      <span className={`${o.tile} ${o.fake} ${className ?? ""}`} style={style} aria-hidden="true">
        <i className={o.star} />
      </span>
    );
  const f = t % 52;
  const c = colorOf(f);
  return (
    <span className={`${o.tile} ${o[`c${c}`]} ${isWild(t, okey) ? o.wild : ""} ${className ?? ""}`} style={style} aria-hidden="true">
      <b className={o.num}>{numOf(f)}</b>
      <i className={`${o.shape} ${o[SHAPES[c]]}`} />
    </span>
  );
}

function tileEl(t: Tile | null, okey: number): HTMLElement {
  const el = document.createElement("span");
  if (t === null) {
    el.className = `${o.tile} ${o.back}`;
    return el;
  }
  if (isFalse(t)) {
    el.className = `${o.tile} ${o.fake}`;
    const i = document.createElement("i");
    i.className = o.star;
    el.appendChild(i);
    return el;
  }
  const f = t % 52;
  const c = colorOf(f);
  el.className = `${o.tile} ${o[`c${c}`]} ${isWild(t, okey) ? o.wild : ""}`;
  const b = document.createElement("b");
  b.className = o.num;
  b.textContent = String(numOf(f));
  const i = document.createElement("i");
  i.className = `${o.shape} ${o[SHAPES[c]]}`;
  el.append(b, i);
  return el;
}

/** A table meld's name for screen readers. */
const meldLabel = (x: OkeyStrings, y: Okey101Strings, m: Meld, okey: number, who: string) =>
  `${y.kinds[m.kind]} (${who}): ${listOf(x, m.ts, okey)}`;

/* ------------------------------ the game ------------------------------ */

export function Okey101({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = okeyStrings[locale];
  const y = okey101Strings[locale];
  const ol = onlineStrings[locale];
  const rs = ROOM_STRINGS[locale];
  const embedded = !!useEmbed();

  const [mode, setMode] = useState<Mode>("easy");
  const [rules, setRules] = useState<Rules>({ length: DEFAULT_LENGTH, teams: false });
  // a fixed deal for the server render (so hydration matches); the real one is dealt on mount
  const [match, setMatch] = useState<Match>(() => newMatch(DEFAULT_LENGTH, false, () => 0.42, 0));
  const [slots, setSlots] = useState<Slots>(() => new Array(SLOTS).fill(null));
  const [sel, setSel] = useState<Tile[]>([]);
  /** The opening being put together (not on the table until Open). */
  const [tray, setTray] = useState<Tile[][]>([]);
  const [drag, setDrag] = useState<{ t: Tile; dx: number; dy: number } | null>(null);
  const [fresh, setFresh] = useState<Tile | null>(null);
  const [flash, setFlash] = useState<Tile[]>([]);
  const [glow, setGlow] = useState<Tile[]>([]);
  const [warn, setWarn] = useState<Tile | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [summary, setSummary] = useState(false);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [box, setBox] = useState({ w: 900, h: 660 });
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLButtonElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const pileRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const seatRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const gen = useRef(0);
  const dragRef = useRef<{ t: Tile; x0: number; y0: number; moved: boolean } | null>(null);
  const throwFrom = useRef<DOMRect | null>(null);

  const later = (fn: () => void, msDelay: number) => {
    const g = gen.current;
    timers.current.push(
      setTimeout(() => {
        if (g === gen.current) fn();
      }, msDelay),
    );
  };
  const clearLater = () => {
    gen.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  const online = mode === "online";

  /* ------------------------------ online ------------------------------ */

  const table = useTable({
    game: "okey101",
    locale,
    onNoOpponent: () => {
      begin("medium", rules);
      say("happy", ol.hopSits);
    },
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: ol.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const round = useOnlineRound({
    table,
    locale,
    game: "okey101",
    active: online,
    profile,
    setProfile,
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  const view = round.view;
  const og = online && view?.g ? (view.g as OnlineGame) : null;
  const meSeat = view?.you ?? 0;

  const oNameOf = (pos: number) => {
    if (!og) return "";
    const seat = og.pos.indexOf(pos);
    if (seat === meSeat) return x.you;
    if (seat >= 0) return round.nameOf(seat);
    const friends = [0, 1, 2, 3].filter((p) => !og.pos.includes(p));
    return [x.names[2], x.names[3]][friends.indexOf(pos)] ?? x.names[2];
  };
  const oCharOf = (pos: number) => {
    if (!og) return 0;
    const seat = og.pos.indexOf(pos);
    if (seat >= 0) return seat === meSeat ? 0 : view?.seats[seat]?.bot ? 1 : [2, 3, 1][(seat + 3) % 3];
    const friends = [0, 1, 2, 3].filter((p) => !og.pos.includes(p));
    return friends.indexOf(pos) === 1 ? 3 : 2;
  };

  /* ------------------------------ the model ------------------------------ */

  const model: Model = useMemo(() => {
    if (online && og) {
      const me = og.me;
      const byD = <T,>(arr: T[]) => [0, 1, 2, 3].map((d) => arr[(me + d) % 4]);
      const dOf = (pos: number) => (pos - me + 4) % 4;
      return {
        rack: og.rack,
        counts: byD(og.counts),
        piles: byD(og.piles),
        stack: og.stack,
        indicator: og.indicator,
        okey: og.okey,
        turn: og.phase === "over" ? -1 : dOf(og.turn),
        phase: og.phase,
        opened: byD(og.opened),
        pen: byD(og.pen),
        table: og.table,
        must: og.must,
        back: og.back,
        scores: byD(og.scores),
        names: [0, 1, 2, 3].map((d) => oNameOf((me + d) % 4)),
        chars: [0, 1, 2, 3].map((d) => oCharOf((me + d) % 4)),
        handNo: og.handNo,
        length: og.length,
        teams: og.teams,
        dOf,
        done: og.done ? { ...og.done, d: og.done.winner < 0 ? -1 : dOf(og.done.winner), deltaD: byD(og.done.delta), leftD: byD(og.done.left) } : null,
        over: og.over,
      };
    }
    const h = match.hand;
    return {
      rack: online ? [] : h.racks[0],
      counts: h.racks.map((r) => r.length),
      piles: online ? [[], [], [], []] : h.piles,
      stack: h.stack.length,
      indicator: h.indicator,
      okey: h.okey,
      turn: online || h.phase === "over" ? -1 : h.turn,
      phase: online ? "over" : h.phase,
      opened: h.opened,
      pen: h.pen,
      table: online ? [] : h.table,
      must: h.must,
      back: h.back,
      scores: match.scores,
      names: x.names,
      chars: [0, 1, 2, 3],
      handNo: match.handNo,
      length: match.length,
      teams: match.teams,
      dOf: (p: number) => p,
      done: h.over ? { ...h.over, d: h.over.winner, deltaD: h.over.delta, leftD: h.over.left } : null,
      over: match.over,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, match, x, view?.seats]);

  const okey = model.okey;
  const shownSlots = useMemo(() => syncSlots(slots, model.rack, okey), [slots, model.rack, okey]);
  useEffect(() => {
    if (shownSlots !== slots && shownSlots.some((t, i) => t !== slots[i])) setSlots(shownSlots);
  }, [shownSlots, slots]);
  // tiles that left the rack leave the selection and the tray
  const rackKey = model.rack.join(",");
  useEffect(() => {
    const r = new Set(model.rack);
    setSel((l) => (l.every((t) => r.has(t)) ? l : l.filter((t) => r.has(t))));
    setTray((l) => (l.flat().every((t) => r.has(t)) ? l : l.filter((m) => m.every((t) => r.has(t)))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rackKey]);

  const live = !online || (round.live && !!og);
  const myTurn = ready && started && live && !end && !summary && model.turn === 0 && model.phase !== "over";
  const canDraw = myTurn && model.phase === "draw";
  const canPlay = myTurn && model.phase === "play";
  const iOpened = model.opened[0];
  const leftTop = model.piles[3][model.piles[3].length - 1];
  const inTray = useMemo(() => new Set(tray.flat()), [tray]);
  const trayInfo = useMemo(() => (tray.length ? openingOf(model.rack, tray, okey) : null), [tray, model.rack, okey]);

  /* ------------------------------ geometry ------------------------------ */

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () =>
      setBox((b) => (Math.abs(b.w - el.clientWidth) > 1 || Math.abs(b.h - el.clientHeight) > 1 ? { w: el.clientWidth, h: el.clientHeight } : b));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const geo = useMemo(() => fitTable(box.w, box.h, COLS, [150, 330]), [box.w, box.h]);
  const rackTw = geo.tw;
  const tableTw = geo.ttw;
  // the felt above the rack holds three rows of lanes: each meld tile fits a lane's height
  const tableH = box.h - (2 * ROW(geo.tw) + 8) - (geo.small ? 40 : 52) - 10;
  const meldTw = Math.max(15, Math.min(40, Math.round(((tableH - 12) / 3 - (geo.small ? 10 : 30)) / 1.38)));
  // tiles in the opening tray leave the rack (they sit in your lane); complete melds on the rack get a line and their value
  const rackShown = useMemo(() => shownSlots.map((t) => (t !== null && inTray.has(t) ? null : t)), [shownSlots, inTray]);
  const lines = useMemo(
    () =>
      rackBlocks(rackShown, COLS).flatMap((bl) => {
        if (bl.tiles.length < 2) return [];
        const m = makeMeld(bl.tiles, okey);
        return m ? [{ ...bl, kind: m.kind, pts: m.kind === "pair" ? 0 : meldPoints(m) }] : [];
      }),
    [rackShown, okey],
  );

  /* ------------------------------ animation ------------------------------ */

  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const rectOf = (el: Element | null | undefined) => (el ? el.getBoundingClientRect() : null);
  const tileRect = (t: Tile) => rectOf(rackRef.current?.querySelector(`[data-tile="${t}"]`));

  const fly = (from: DOMRect | null, to: DOMRect | null, t: Tile | null, w: number, dur = 300) => {
    const host = layer.current;
    if (!from || !to || !host || reduced.current) return;
    const hr = host.getBoundingClientRect();
    const h = Math.round(w * 1.38);
    const el = tileEl(t, okey);
    el.classList.add(o.flyer);
    el.style.setProperty("--tw", `${w}px`);
    el.style.setProperty("--th", `${h}px`);
    host.appendChild(el);
    const fx = from.left + from.width / 2 - w / 2 - hr.left;
    const fy = from.top + from.height / 2 - h / 2 - hr.top;
    const tx = to.left + to.width / 2 - w / 2 - hr.left;
    const ty = to.top + to.height / 2 - h / 2 - hr.top;
    const a = el.animate(
      [
        { transform: `translate(${fx}px, ${fy}px) scale(${Math.max(0.5, from.width / w)})`, opacity: 0.9 },
        { transform: `translate(${tx}px, ${ty}px) scale(1)`, opacity: 1 },
      ],
      { duration: dur, easing: "cubic-bezier(.2,.75,.25,1)" },
    );
    a.onfinish = () => el.remove();
    a.oncancel = () => el.remove();
  };

  const glowFor = (ts: Tile[]) => {
    setGlow(ts);
    later(() => setGlow([]), 1400);
  };

  const showEv = (e: Ev, names: string[], tableNow: Meld[]) => {
    if (e.k === "draw") {
      const src = e.from === "stack" ? rectOf(stackRef.current) : rectOf(pileRefs.current[(e.d + 3) % 4]);
      if (e.d === 0) {
        if (e.t !== undefined) {
          setFresh(e.t);
          requestAnimationFrame(() => fly(src, tileRect(e.t!), e.t!, rackTw));
        }
        sfx.pop(3);
        haptic(8);
      } else {
        fly(src, rectOf(seatRefs.current[e.d]), e.from === "pile" && e.t !== undefined ? e.t : null, tableTw * 0.8);
        sfx.pop(6);
        if (e.from === "pile" && e.t !== undefined) say("think", x.took(names[e.d], tileName(x, e.t, okey)));
      }
    } else if (e.k === "untake") {
      sfx.unflag();
    } else if (e.k === "lay" || e.k === "add") {
      sfx.flag();
      glowFor(e.ts);
      if (e.d !== 0) {
        requestAnimationFrame(() => {
          const to = rectOf(boardRef.current?.querySelector(`[data-mt="${e.ts[0]}"]`));
          for (const t of e.ts.slice(0, 3)) fly(rectOf(seatRefs.current[e.d]), to, t, meldTw);
        });
        if (e.k === "lay" && e.open) {
          const ms_ = tableNow.filter((m) => m.ts.some((t) => e.ts.includes(t)));
          const pairs = ms_.some((m) => m.kind === "pair");
          say("nervous", pairs ? y.openedPairs(names[e.d]) : y.opened(names[e.d], ms_.reduce((a, m) => a + meldPoints(m), 0)));
        }
      }
    } else if (e.k === "discard") {
      const src = e.d === 0 ? throwFrom.current : rectOf(seatRefs.current[e.d]);
      throwFrom.current = null;
      requestAnimationFrame(() => fly(src, rectOf(pileRefs.current[e.d]), e.t, tableTw));
      sfx.snap();
      if (e.d === 0) haptic(10);
      if (e.cost > 0) {
        sfx.unflag();
        say(e.d === 0 ? "nervous" : "happy", e.d === 0 ? y.youPenalty : y.penalty(names[e.d]));
      }
    }
  };

  /* ------------------------------ local play ------------------------------ */

  const begin = useCallback(
    (m: Level, r: Rules) => {
      clearLater();
      const n = newMatch(r.length, r.teams);
      setMode(m);
      setRules(r);
      setMatch(n);
      setSlots(layoutSlots(arrange(n.hand.racks[0], n.hand.okey)));
      setSel([]);
      setTray([]);
      setFresh(null);
      setLesson(null);
      setWarn(null);
      setEnd(null);
      setSummary(false);
      setStarted(true);
      announce(n);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [x, y],
  );

  const announce = (m: Match) => {
    const st = m.hand.starter;
    if (st === 0) say("idle", y.youStart(m.handNo));
    else say("think", y.newHand(m.handNo, x.names[st]));
  };

  useEffect(() => {
    setProfile(loadProfile());
    const r = store<Rules>(RULES_KEY);
    const rr: Rules = r && LENGTHS.includes(r.length as 3) ? { length: r.length, teams: !!r.teams } : { length: DEFAULT_LENGTH, teams: false };
    setRules(rr);
    const sv = store<Save>(SAVE);
    if (sv && sv.match && !sv.match.over && sv.match.hand?.racks?.length === 4 && Array.isArray(sv.match.hand.table)) {
      setMode(sv.mode);
      setMatch(sv.match);
      setRules({ length: sv.match.length, teams: sv.match.teams });
      setSlots(Array.isArray(sv.slots) && sv.slots.length === SLOTS ? sv.slots : new Array(SLOTS).fill(null));
      setStarted(true);
      if (sv.match.hand.over) setSummary(true);
      else if (sv.match.hand.turn === 0) say("idle", sv.match.hand.phase === "draw" ? y.drawPrompt : y.playPrompt);
    } else {
      const n = newMatch(rr.length, rr.teams);
      setMatch(n);
      setSlots(layoutSlots(arrange(n.hand.racks[0], n.hand.okey)));
    }
    setReady(true);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      goOnline();
      void table.join(code.toUpperCase());
    }
    const t = timers.current;
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready || online || !started) return;
    if (match.over) store(SAVE, null);
    else store<Save>(SAVE, { mode: mode as Level, match, slots });
  }, [ready, online, started, mode, match, slots]);

  const winnerText = (d: number, kind: End | "stack", names: string[]) =>
    d < 0 ? y.how.stack : `${d === 0 ? y.youFinish : y.theyFinish(names[d])} ${y.how[kind]}`;

  const handEnded = (m: Match) => {
    const r = m.hand.over!;
    setSel([]);
    setTray([]);
    setLesson(null);
    if (r.winner < 0) {
      say("think", y.how.stack);
      sfx.unflag();
    } else if (r.winner === 0) {
      say("lost", winnerText(0, r.kind, x.names));
      sfx.win();
    } else {
      say(r.winner === 1 ? "win" : "happy", winnerText(r.winner, r.kind, x.names));
      sfx.boom();
    }
    if (!m.over) {
      later(() => setSummary(true), 1100);
      return;
    }
    const t = totals(m);
    const lo = Math.min(...t);
    const mine = t[0];
    const top = t.filter((v) => v === lo).length;
    const result: "won" | "lost" | "draw" = mine === lo ? (top === 1 ? "won" : "draw") : "lost";
    const res = finishVs("okey101", mode as Level, result, profile);
    setProfile(res.profile);
    const winI = t.indexOf(lo);
    const winName = m.teams ? (winI === 0 ? y.teamUs : y.teamThem) : x.names[winI];
    later(() => {
      if (result === "won") {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
        say("lost", pick(v.hop.lost));
      } else if (result === "lost") say("win", pick(v.hop.win));
      else say("think", y.matchDraw);
      const others = t.map((v, i) => ({ v, i })).filter((e) => e.i !== 0);
      const best = others.reduce((a, b) => (b.v < a.v ? b : a));
      setEnd({
        result,
        title: result === "won" ? (m.teams ? y.teamWon : y.matchWon) : result === "lost" ? y.matchLost(winName) : y.matchDraw,
        body: `${y.matchBody(winName, lo)} ${result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody}`,
        cells: m.teams
          ? [
              { label: y.teamUs, value: String(t[0]) },
              { label: y.teamThem, value: String(t[1]) },
              { label: y.hands, value: String(m.handNo) },
            ]
          : [
              { label: x.you, value: String(t[0]) },
              { label: x.names[best.i], value: String(best.v) },
              { label: y.hands, value: String(m.handNo) },
            ],
        xp: res.xp,
        hats: res.hats,
        leveled: res.leveled,
        primary: { label: c.playAgain, onClick: () => begin(mode as Level, rules) },
      });
    }, 1700);
  };

  /** Apply one engine move locally, with its flight and sound. */
  const act = (by: number, mv: Move) => {
    const h = match.hand;
    const nh = apply(h, mv);
    const n = nh ? step(match, nh) : null;
    if (!n || !nh) return false;
    let e: Ev | null = null;
    if ("draw" in mv && mv.draw) {
      const r = n.hand.racks[by];
      e = { k: "draw", d: by, from: mv.draw, t: r[r.length - 1] };
    } else if ("untake" in mv) e = { k: "untake", d: by, t: h.must! };
    else if ("lay" in mv) e = { k: "lay", d: by, ts: mv.lay.flat(), open: !h.opened[by] };
    else if ("add" in mv) e = { k: "add", d: by, ts: mv.ts, mi: mv.add };
    else if ("discard" in mv) e = { k: "discard", d: by, t: mv.discard, cost: n.hand.pen[by] - h.pen[by] };
    if (by === 0 && "discard" in mv) {
      throwFrom.current = tileRect(mv.discard);
      setFresh(null);
    }
    setLesson(null);
    setWarn(null);
    setMatch(n);
    if (e) showEv(e, x.names, n.hand.table);
    if (n.hand.over) handEnded(n);
    else if (by === 0 && "discard" in mv) {
      if (n.hand.stack.length <= 4) say("nervous", x.lowStack);
      else say("think", x.thinking(x.names[n.hand.turn]));
    } else if (by === 0 && "lay" in mv && e?.k === "lay" && e.open) {
      const pts = n.hand.table.filter((m) => m.by === 0).reduce((a, m) => a + meldPoints(m), 0);
      say("happy", n.hand.opened[0] === "pairs" ? y.youOpenedPairs : y.youOpened(pts));
    } else if (by === 0 && "draw" in mv) say("idle", n.hand.must !== null ? y.mustUse(tileName(x, n.hand.must, okey)) : y.playPrompt);
    else if (n.hand.turn === 0 && n.hand.phase === "draw" && by !== 0 && "discard" in mv) {
      if (n.hand.stack.length <= 4) say("nervous", x.lowStack);
      else if (by === 3 && pick([0, 1, 2]) === 0) say("idle", pick(v.hop.idle));
      else say("idle", y.drawPrompt);
    } else if (by !== 0 && "discard" in mv) say("think", x.thinking(x.names[n.hand.turn]));
    return true;
  };

  // Hops and his friends take their turns, one step at a time
  useEffect(() => {
    if (online || !ready || !started || end || summary || match.over) return;
    const h = match.hand;
    if (h.phase === "over" || h.turn === 0) return;
    const p = h.turn;
    const wait = h.phase === "draw" ? 560 : h.racks[p].length >= 21 && !h.opened[p] ? 900 : 620;
    const id = setTimeout(() => {
      const b = botStep(h, p, mode as Level);
      if (!b || !act(p, b)) {
        // never stall: draw from the middle, or throw something
        const fb = h.phase === "draw" ? ({ draw: "stack" } as Move) : ({ discard: h.racks[p][0] } as Move);
        act(p, fb);
      }
    }, wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match, ready, started, end, summary, online]);

  const nextLocal = () => {
    unlock();
    if (online) {
      table.send({ t: "move", m: { next: true } });
      return;
    }
    const n = nextHand(match);
    setMatch(n);
    setSlots(layoutSlots(arrange(n.hand.racks[0], n.hand.okey)));
    setSummary(false);
    setFresh(null);
    setSel([]);
    setTray([]);
    announce(n);
  };

  /* ------------------------------ online events ------------------------------ */

  const seen = useRef<{ round: number; n: number } | null>(null);
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      return;
    }
    const pv = seen.current;
    seen.current = { round: view.round, n: og.n };
    if (!pv || pv.round !== view.round) return;
    const fresh_ = og.ev.filter((e) => e.n > pv.n);
    const dOf = (pos: number) => (pos - og.me + 4) % 4;
    let at = 0;
    for (const e of fresh_) {
      const ev = { ...e, d: dOf(e.pos) } as unknown as Ev;
      if (at === 0) showEv(ev, model.names, og.table);
      else later(() => showEv(ev, model.names, og.table), at);
      at += ev.k === "draw" ? 260 : 340;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);

  useEffect(() => {
    if (!og || !online || view?.status !== "playing") return;
    if (og.phase === "over" && og.done) {
      const r = og.done;
      const d = r.winner < 0 ? -1 : (r.winner - og.me + 4) % 4;
      if (og.ready[meSeat]) say("think", x.waitNext);
      else say(d === 0 ? "happy" : "think", winnerText(d, r.kind, model.names));
      return;
    }
    if (model.turn === 0) say("idle", og.phase === "draw" ? y.drawPrompt : og.must !== null ? y.mustUse(tileName(x, og.must, og.okey)) : y.playPrompt);
    else if (model.turn > 0) say("think", x.thinking(model.names[model.turn]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.turn, og?.phase, og?.handNo, og?.ready?.join(), view?.status]);

  useEffect(() => {
    if (online) setSlots(new Array(SLOTS).fill(null));
    setSel([]);
    setTray([]);
    setFresh(null);
    setLesson(null);
  }, [og?.handNo, view?.round, online]);

  function goOnline() {
    clearLater();
    setMode("online");
    setSel([]);
    setTray([]);
    setFresh(null);
    setLesson(null);
    setEnd(null);
    setSummary(false);
    setStarted(true);
    setSlots(new Array(SLOTS).fill(null));
    say("idle", ol.pickTitle);
  }

  /* ------------------------------ my moves ------------------------------ */

  /** Send a move (online) or play it here; false if the engine says no. */
  const send = (mv: Move): boolean => {
    if (online) {
      table.send({ t: "move", m: mv });
      return true;
    }
    return act(0, mv);
  };

  /** The hand as the engine sees it, for checks before sending (online too). */
  const myHand = (): Hand => {
    if (!online) return match.hand;
    const racks = [model.rack, [], [], []];
    return {
      racks,
      stack: [],
      piles: model.piles,
      indicator: model.indicator,
      okey,
      turn: 0,
      phase: model.phase,
      starter: 0,
      opened: model.opened,
      pen: model.pen,
      table: model.table,
      must: model.must,
      laid: 0,
      fresh: false,
      back: model.back,
      over: null,
    };
  };

  const doDraw = (from: "stack" | "pile") => {
    unlock();
    if (!canDraw) return;
    if (from === "pile") {
      if (leftTop === undefined) return;
      const nh = apply(myHand(), { draw: "pile" });
      if (!nh) {
        say("think", leftTop === model.back ? y.putBackOnce : y.cantTake(tileName(x, leftTop, okey)));
        sfx.unflag();
        return;
      }
    }
    send({ draw: from });
  };

  const doThrow = () => {
    unlock();
    if (!canPlay) return;
    if (model.must !== null) {
      say("think", y.mustUse(tileName(x, model.must, okey)));
      setFlash([model.must]);
      later(() => setFlash([]), 1200);
      return;
    }
    if (sel.length !== 1) {
      say("think", y.pickThrow);
      return;
    }
    const t = sel[0];
    const cost = throwCost(myHand(), t);
    if (cost > 0 && warn !== t) {
      setWarn(t);
      say("nervous", isWild(t, okey) ? y.wildWarn : y.costWarn(tileName(x, t, okey)));
      sfx.unflag();
      return;
    }
    throwFrom.current = tileRect(t);
    setSel([]);
    setFresh(null);
    if (online) {
      setLesson(null);
      setWarn(null);
    }
    send({ discard: t });
  };

  /** Lay the picked tiles: into the opening tray, or (once open) straight on the table. */
  const doLay = () => {
    unlock();
    if (!canPlay) return;
    const ts = sel.filter((t) => !inTray.has(t));
    if (ts.length < 2) {
      say("think", y.pickLay);
      return;
    }
    const kinds = iOpened === "pairs" ? (["pair"] as const) : iOpened === "sets" ? (["run", "set"] as const) : undefined;
    const m = makeMeld(ts, okey, kinds ? [...kinds] : undefined);
    if (!m) {
      say("think", iOpened === "pairs" && ts.length !== 2 ? y.pairsOnly : iOpened === "sets" && ts.length === 2 ? y.noPairs : y.badMeld);
      setFlash(ts);
      later(() => setFlash([]), 1200);
      sfx.unflag();
      haptic(15);
      return;
    }
    if (!iOpened) {
      const all = [...tray, m.ts];
      const kindsIn = new Set(all.map((b) => makeMeld(b, okey)?.kind === "pair"));
      if (kindsIn.size > 1) {
        say("think", y.mixed);
        sfx.unflag();
        return;
      }
      if (all.flat().length >= model.rack.length) {
        say("think", y.keepOne);
        return;
      }
      setTray(all);
      setSel([]);
      sfx.tap();
      const info = openingOf(model.rack, all, okey);
      say(info.ok ? "happy" : "think", info.kind === "pairs" ? y.trayPairs(info.pairs) : info.ok ? y.trayReady(info.points) : y.trayPts(info.points));
      return;
    }
    if (ts.length >= model.rack.length) {
      say("think", y.keepOne);
      return;
    }
    setSel([]);
    if (!send({ lay: [m.ts] })) say("think", y.badMeld);
  };

  const doOpen = () => {
    unlock();
    if (!canPlay || !tray.length) return;
    const info = openingOf(model.rack, tray, okey);
    if (!info.ok) {
      say("think", info.kind === "pairs" ? y.needPairs(info.pairs) : y.needPts(info.points));
      sfx.unflag();
      return;
    }
    const batch = tray;
    setTray([]);
    setSel([]);
    if (!send({ lay: batch })) say("think", y.badMeld);
  };

  const takeBack = () => {
    setTray([]);
    sfx.tap();
  };

  /** Add the picked tiles (or the one dragged) to a meld on the table. */
  const doAdd = (mi: number, ts0?: Tile[]) => {
    unlock();
    if (!canPlay) return;
    const ts = (ts0 ?? sel).filter((t) => !inTray.has(t));
    if (!ts.length) {
      say("think", y.tapAdd);
      return;
    }
    if (!iOpened) {
      say("think", y.notOpen);
      sfx.unflag();
      return;
    }
    if (ts.length >= model.rack.length) {
      say("think", y.keepOne);
      return;
    }
    const m = model.table[mi];
    let cur: Meld | null = m;
    let left = ts.slice();
    while (cur && left.length) {
      const k = left.findIndex((t) => addTo(cur!, t, okey) !== null);
      if (k < 0) {
        cur = null;
        break;
      }
      cur = addTo(cur, left[k], okey);
      left = left.filter((_, i) => i !== k);
    }
    if (!cur) {
      say("think", y.addNo);
      setFlash(ts);
      later(() => setFlash([]), 1200);
      sfx.unflag();
      return;
    }
    setSel([]);
    send({ add: mi, ts });
  };

  const doUntake = () => {
    unlock();
    if (!canPlay || model.must === null) return;
    send({ untake: true });
  };

  const sortBy = (by: "sets" | "pairs") => {
    unlock();
    if (!model.rack.length) return;
    setSlots(layoutSlots(arrange(model.rack, okey, by)));
    sfx.tap();
  };

  /* ------------------------------ Teach me ------------------------------ */

  const useTeach = () => {
    unlock();
    if (online || !myTurn) return;
    const a: Advice | null = advise(match.hand, 0);
    if (!a) return;
    const nm = (t: Tile) => tileName(x, t, okey);
    let l: Lesson;
    if (a.k === "pile") l = { text: y.teach.pile(nm(a.t)), at: "pile" };
    else if (a.k === "stack") l = { text: leftTop !== undefined ? y.teach.stackNot(nm(leftTop)) : y.teach.stack, at: "stack" };
    else if (a.k === "untake") l = { text: y.teach.untake };
    else if (a.k === "open") {
      setTray(a.melds);
      setSel([]);
      l = { text: a.pairs ? y.teach.openPairs(a.melds.length) : y.teach.open(a.points), at: "tray", tiles: a.melds.flat() };
    } else if (a.k === "lay") {
      setSel(a.melds[0]);
      l = { text: y.teach.lay(listOf(x, a.melds[0], okey)), tiles: a.melds[0] };
    } else if (a.k === "add") {
      setSel([a.t]);
      l = { text: y.teach.add(nm(a.t)), tiles: [a.t], at: "meld", mi: a.mi };
    } else {
      setSel([a.t]);
      l = {
        text: isWild(a.t, okey) ? y.teach.throwWild : a.why === "high" ? y.teach.throwHigh(nm(a.t)) : a.why === "keep" ? y.teach.throwKeep(nm(a.t)) : y.teach.throwLoose(nm(a.t)),
        tiles: [a.t],
      };
    }
    setLesson(l);
    say("think", l.text);
    sfx.flag();
  };

  /* ------------------------------ input ------------------------------ */

  const tapTile = (t: Tile) => {
    unlock();
    if (inTray.has(t)) {
      // a tile in the opening: tapping takes its meld back out
      setTray((l) => l.filter((m) => !m.includes(t)));
      sfx.tap();
      return;
    }
    setWarn(null);
    setSel((l) => (l.includes(t) ? l.filter((q) => q !== t) : [...l, t]));
    sfx.tap();
    if (myTurn && model.phase === "draw") say("think", y.drawPrompt);
  };

  const slotAt = (cx: number, cy: number) => {
    const els = rackRef.current?.querySelectorAll<HTMLElement>("[data-slot]");
    if (!els) return -1;
    let best = -1;
    let bd = Infinity;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
      if (d < bd) {
        bd = d;
        best = Number(el.dataset.slot);
      }
    });
    return best;
  };
  const inside = (r: DOMRect | null, cx: number, cy: number, pad = 12) =>
    !!r && cx >= r.left - pad && cx <= r.right + pad && cy >= r.top - pad && cy <= r.bottom + pad;

  const onDown = (e: RPointerEvent<HTMLButtonElement>, t: Tile) => {
    if (e.button !== 0) return;
    dragRef.current = { t, x0: e.clientX, y0: e.clientY, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }
  };
  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) > 7) d.moved = true;
    if (d.moved) setDrag({ t: d.t, dx, dy });
  };
  const onUp = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (!d.moved) {
      tapTile(d.t);
      return;
    }
    setDrag(null);
    const cx = e.clientX;
    const cy = e.clientY;
    if (canPlay && inside(rectOf(pileRefs.current[0]), cx, cy, 18)) {
      setSel([d.t]);
      if (model.must === null && sel.length <= 1) {
        const t = d.t;
        const cost = throwCost(myHand(), t);
        if (cost > 0) {
          setWarn(t);
          say("nervous", isWild(t, okey) ? y.wildWarn : y.costWarn(tileName(x, t, okey)));
          return;
        }
        throwFrom.current = tileRect(t);
        setSel([]);
        send({ discard: t });
      } else doThrow();
      return;
    }
    if (canPlay) {
      const els = boardRef.current?.querySelectorAll<HTMLElement>("[data-mi]");
      let hit = -1;
      els?.forEach((el) => {
        if (inside(el.getBoundingClientRect(), cx, cy, 6)) hit = Number(el.dataset.mi);
      });
      if (hit >= 0) {
        doAdd(hit, [d.t]);
        return;
      }
    }
    const rr = rectOf(rackRef.current);
    if (!inside(rr, cx, cy, 30)) return;
    const from = shownSlots.indexOf(d.t);
    const to = slotAt(cx, cy);
    if (from >= 0 && to >= 0) {
      setSlots(moveTo(shownSlots, from, to));
      sfx.tap();
    }
  };
  const onKey = (e: RKeyboardEvent<HTMLButtonElement>, t: Tile) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const from = shownSlots.indexOf(t);
    const to = from + (e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" ? -COLS : COLS);
    if (from < 0 || to < 0 || to >= SLOTS) return;
    setSlots(moveTo(shownSlots, from, to));
    requestAnimationFrame(() => rackRef.current?.querySelector<HTMLElement>(`[data-tile="${t}"]`)?.focus());
  };

  /* ------------------------------ view ------------------------------ */

  const setRule = (r: Rules) => {
    setRules(r);
    store(RULES_KEY, r);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", ol.online),
  ];

  const turnLabel = model.turn === 0 ? v.yourTurn : model.turn > 0 ? x.thinking(model.names[model.turn]) : "—";
  const done = model.done;
  const showSummary = online ? !!og && og.phase === "over" && !!done && !og.over && view?.status === "playing" : summary && !!done && !match.over;
  const waitingNext = !!og && og.phase === "over" && og.ready[meSeat];
  const tot = totals(model);
  const teachAt = lesson?.at;
  const pileTop = (d: number) => model.piles[d][model.piles[d].length - 1];
  const opPts = (d: number) => model.table.filter((m) => model.dOf(m.by) === d && m.kind !== "pair").reduce((a, m) => a + meldPoints(m), 0);
  const badge = (d: number) =>
    model.opened[d] === "pairs" ? y.badgePairs : model.opened[d] === "sets" ? y.badgeOpen : y.badgeClosed;
  const partnerD = (d: number) => (model.teams ? partner(d) : -1);

  const pickedFree = sel.filter((t) => !inTray.has(t));
  const addable = canPlay && !!iOpened && pickedFree.length > 0;

  /** A player's lane on the table: their plate, then the melds they've laid (yours also holds the opening tray). */
  const lane = (d: number) => {
    const mine = model.table.map((m, mi) => ({ m, mi })).filter(({ m }) => model.dOf(m.by) === d);
    const turn = model.turn === d;
    return (
      <section
        key={`lane${d}`}
        className={`${s.lane} ${s[`lane${d}`]} ${turn ? s.laneTurn : ""} ${d === 0 ? s.laneMe : ""} ${d === 0 && teachAt === "tray" ? o.teach : ""}`}
        style={{ "--pc": COLORS[model.chars[d]] } as CSSProperties}
        aria-label={model.names[d]}
      >
        <header
          ref={(el) => {
            seatRefs.current[d] = el;
          }}
          className={s.laneHead}
        >
          <span className={s.laneAvatar} aria-hidden="true">
            <TokenArt char={model.chars[d]} />
          </span>
          <span className={s.laneWho}>
            <b>{model.names[d]}</b>
            <span className={s.laneMeta}>
              <span className={o.pts} aria-label={`${y.total}: ${model.scores[d]}`}>
                {model.scores[d]}
              </span>
              <span className={`${s.badge} ${model.opened[d] ? s.badgeOn : ""}`}>
                {badge(d)}
                {model.opened[d] === "sets" ? ` ${opPts(d)}` : ""}
                {partnerD(0) === d ? ` · ${y.partnerTag}` : ""}
              </span>
            </span>
          </span>
        </header>
        <div className={s.melds}>
          {d === 0 &&
            !iOpened &&
            tray.map((m, i) => (
              <button
                key={`t${i}`}
                type="button"
                className={`${s.meld} ${s.trayMeld}`}
                onClick={() => setTray((l) => l.filter((_, k) => k !== i))}
                aria-label={`${y.takeBack}: ${listOf(x, m, okey)}`}
              >
                {(makeMeld(m, okey)?.ts ?? m).map((t) => (
                  <TileFace key={t} t={t} okey={okey} />
                ))}
              </button>
            ))}
          {mine.map(({ m, mi }) => {
            const fits = addable && pickedFree.some((t) => addTo(m, t, okey) !== null);
            return (
              <button
                key={`${m.ts[0]}-${mi}`}
                type="button"
                data-mi={mi}
                className={`${s.meld} ${fits ? s.meldFits : ""} ${teachAt === "meld" && lesson?.mi === mi ? o.teach : ""}`}
                onClick={() => doAdd(mi)}
                aria-label={meldLabel(x, y, m, okey, model.names[d])}
              >
                {m.ts.map((t) => (
                  <span key={t} data-mt={t} className={glow.includes(t) ? s.glow : ""}>
                    <TileFace t={t} okey={okey} />
                  </span>
                ))}
              </button>
            );
          })}
          {d === 0 && !iOpened && !tray.length && !mine.length && <small className={s.laneHint}>{y.trayHint}</small>}
        </div>
        {d === 0 && !iOpened && tray.length > 0 && (
          <span className={`${s.meter} ${trayInfo?.ok ? s.meterOk : ""}`} aria-live="polite">
            <span className={s.meterBar}>
              <span
                style={{
                  width: `${Math.min(100, trayInfo?.kind === "pairs" ? ((trayInfo?.pairs ?? 0) / PAIRS_AT) * 100 : ((trayInfo?.points ?? 0) / OPEN_AT) * 100)}%`,
                }}
              />
            </span>
            {trayInfo?.kind === "pairs" ? y.pairsOf(trayInfo.pairs, PAIRS_AT) : y.ptsOf(trayInfo?.points ?? 0, OPEN_AT)}
          </span>
        )}
      </section>
    );
  };

  /** A discard spot: 1 and 2 in the table's top corners, 3 (yours to take) and 0 (your throws) beside the rack. */
  const pileBlock = (d: number) => {
    const top = pileTop(d);
    const n = model.piles[d].length;
    const takeIt = d === 3 && canDraw && n > 0;
    const throwIt = d === 0 && canPlay && sel.length === 1 && model.must === null;
    const label = d === 0 ? x.yourPile : x.pileOf(model.names[d]);
    const inner = (
      <>
        {n > 1 && <TileFace t={0} okey={okey} back className={o.under} />}
        {top !== undefined ? <TileFace key={`${top}-${n}`} t={top} okey={okey} /> : <span className={o.emptySpot} />}
      </>
    );
    const cls = `${o.pile} ${takeIt || throwIt ? o.can : ""} ${teachAt === "pile" && d === 3 ? o.teach : ""}`;
    const ref = (el: HTMLElement | null) => {
      pileRefs.current[d] = el;
    };
    const spot =
      d === 3 || d === 0 ? (
        <button
          type="button"
          ref={ref}
          className={cls}
          data-okey={d === 3 ? "pile" : "mine"}
          onClick={() => (d === 3 ? doDraw("pile") : doThrow())}
          disabled={d === 3 ? !takeIt : !throwIt}
          aria-label={top !== undefined ? `${label}: ${tileName(x, top, okey)}` : label}
        >
          {inner}
        </button>
      ) : (
        <div ref={ref} className={cls} role="img" aria-label={top !== undefined ? `${label}: ${tileName(x, top, okey)}` : label}>
          {inner}
        </div>
      );
    const cap = d === 3 ? x.takeFrom(model.names[3]) : d === 0 ? x.throwHere : model.names[d];
    return (
      <div key={`p${d}`} className={`${o.pileBox} ${o[`pile${d}`]} ${takeIt || throwIt ? o.live : ""}`}>
        {spot}
        <small className={o.pileCap}>{cap}</small>
      </div>
    );
  };

  const prompt = !live || !ready || !started
    ? ""
    : canDraw
      ? y.drawPrompt
      : canPlay
        ? model.must !== null
          ? y.mustUse(tileName(x, model.must, okey))
          : y.playPrompt
        : turnLabel;

  const summaryCard =
    showSummary && done ? (
      <div className={ms.end} role="dialog" aria-label={x.handN(model.handNo)}>
        <div className={`${ms.card} ${o.sumCard}`} data-result={done.d === 0 || (model.teams && done.d === 2) ? "won" : "lost"}>
          <small className={o.kicker}>
            {x.handN(model.handNo)} / {model.length}
          </small>
          <h2 className={o.sumTitle}>{done.d < 0 ? y.stackTitle : done.d === 0 ? y.youFinish : y.theyFinish(model.names[done.d])}</h2>
          <p className={ms.endBody}>{y.how[done.kind]}</p>
          <ol className={`${o.sumScores} ${s.sumScores}`}>
            {[0, 1, 2, 3].map((d) => (
              <li key={d} className={d === done.d ? o.sumWinner : ""}>
                <span className={o.sumAvatar} aria-hidden="true">
                  <TokenArt char={model.chars[d]} />
                </span>
                <b>
                  {model.names[d]}
                  <small className={s.sumLeft}>
                    {d === done.d ? "" : model.opened[d] ? y.leftWith(done.leftD[d].length, handSum(done.leftD[d], okey)) : y.neverOpened}
                    {model.pen[d] ? ` · ${y.penShort(model.pen[d])}` : ""}
                  </small>
                </b>
                <em>{done.deltaD[d] > 0 ? `+${done.deltaD[d]}` : String(done.deltaD[d])}</em>
                <span>{model.scores[d]}</span>
              </li>
            ))}
          </ol>
          {model.teams && (
            <p className={s.teamLine}>
              {y.teamUs}: <b>{tot[0]}</b> · {y.teamThem}: <b>{tot[1]}</b>
            </p>
          )}
          <button type="button" className={ms.play} onClick={nextLocal} disabled={waitingNext} autoFocus>
            {waitingNext ? x.waitNext : x.nextHand}
          </button>
        </div>
      </div>
    ) : null;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "okey101",
        title: gameName("okey101", locale),
        // tiles, not cards: the start card shows the cover
        icon: "/covers/okey101.webp",
        flat: true,
        landscape: true,
        options: online
          ? undefined
          : [
              {
                label: y.players,
                items: [
                  { id: "solo", label: y.solo },
                  { id: "teams", label: y.teams },
                ],
                value: rules.teams ? "teams" : "solo",
                onPick: (id) => setRule({ ...rules, teams: id === "teams" }),
              },
              {
                label: rs.length,
                items: LENGTHS.map((n) => ({ id: String(n), label: y.handsOf(n) })),
                value: String(rules.length),
                onPick: (id) => setRule({ ...rules, length: Number(id) }),
              },
            ],
        onPlay: online
          ? undefined
          : (md) => {
              begin(md as Level, rules);
            },
        inPlay: started && !match.over && !online && match.length === rules.length && match.teams === rules.teams,
      }}
      scene="mahjong"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") {
          table.setProblem(null);
          goOnline();
        } else begin(m as Level, rules);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: model.turn >= 0 ? COLORS[model.chars[model.turn]] : undefined }} />
            {turnLabel}
          </span>
          <Stat label={model.teams ? y.teamUs : y.total}>
            <span className={sh.score3}>
              <b>{tot[0]}</b>
            </span>
          </Stat>
          <Stat label={y.handLabel}>
            <span className={o.stackStat}>
              {model.handNo}
              <small className={o.of}>/{model.length}</small>
            </span>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={y.help}
      lesson={lesson?.text}
      teach={!online ? { onClick: useTeach, disabled: !myTurn } : null}
      overlay={online && table.phase !== "live" && !end ? <OnlineOverlay table={table} locale={locale} game="okey101" /> : summaryCard}
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} /> : null}
    >
      <div
        ref={wrap}
        className={`${o.game} ${s.game} ${geo.small ? `${o.small} ${s.small}` : ""}`}
        style={
          {
            "--cols": COLS,
            "--rtw": `${geo.tw}px`,
            "--rth": `${Math.round(geo.tw * 1.38)}px`,
            "--gap": `${geo.gap}px`,
            "--pad": `${geo.pad}px`,
            "--ptw": `${geo.ptw}px`,
            "--pth": `${Math.round(geo.ptw * 1.38)}px`,
            "--side": `${geo.side}px`,
            "--ttw": `${tableTw}px`,
            "--tth": `${Math.round(tableTw * 1.38)}px`,
            "--mtw": `${meldTw}px`,
            "--mth": `${Math.round(meldTw * 1.38)}px`,
          } as CSSProperties
        }
      >
        <div className={o.table} role="group" aria-label={`${x.middle}: ${x.stackLeft(model.stack)}`}>
          {[2, 1].map(pileBlock)}

          {/* the table: each player's melds in their own lane (Pip on top, Shelly and Hops either side of the stack, you
              nearest the rack, where your opening is put together) */}
          <div ref={boardRef} className={s.board} role="group" aria-label={y.tableMelds}>
            {[2, 3, 1, 0].map(lane)}
            <div className={s.mid}>
              <div className={o.centerCol}>
                <button
                  ref={stackRef}
                  type="button"
                  className={`${o.stack} ${canDraw ? o.can : ""} ${teachAt === "stack" ? o.teach : ""}`}
                  data-okey="stack"
                  onClick={() => doDraw("stack")}
                  disabled={!canDraw}
                  aria-label={`${x.middle}: ${x.stackLeft(model.stack)}`}
                >
                  {model.stack > 1 && <TileFace t={0} okey={okey} back className={o.stack2} />}
                  {model.stack > 0 && <TileFace t={0} okey={okey} back />}
                  <span className={o.stackCount}>{model.stack}</span>
                </button>
                <small>{x.middle}</small>
              </div>
              <div className={`${o.centerCol} ${o.indicator}`}>
                <TileFace t={model.indicator} okey={-1} />
                <small>{x.indicator}</small>
              </div>
              <div className={`${o.centerCol} ${o.okeyIs}`} aria-label={`${x.okey}: ${x.tile(x.colors[colorOf(okey)], numOf(okey))}`}>
                <TileFace t={okey} okey={okey} className={o.okeyMini} />
                <small>{x.okey}</small>
              </div>
            </div>
          </div>
        </div>

        <div className={o.bar}>
          <p className={`${o.prompt} ${myTurn ? o.promptOn : ""}`} aria-live="polite">
            <span className={o.clock} aria-hidden="true" />
            <span>{prompt}</span>
          </p>
          <div className={o.sorts} role="group" aria-label={x.sort}>
            <button type="button" className={o.sortBtn} onClick={() => sortBy("sets")} disabled={!model.rack.length} title={y.sortSets}>
              <span className={o.sortIcon} aria-hidden="true">
                <i className={o.c0}>3</i>
                <i className={o.c0}>4</i>
                <i className={o.c2}>4</i>
              </span>
              <span className={o.sortLab}>{y.sortSets}</span>
            </button>
            <button type="button" className={o.sortBtn} onClick={() => sortBy("pairs")} disabled={!model.rack.length} title={x.sortPairs}>
              <span className={o.sortIcon} aria-hidden="true">
                <i className={o.c1}>9</i>
                <i className={o.c1}>9</i>
              </span>
              <span className={o.sortLab}>{x.sortPairs}</span>
            </button>
          </div>
          <div className={o.acts}>
            {model.must !== null && canPlay && (
              <button type="button" className={`${o.actBtn} ${o.throwBtn}`} onClick={doUntake} data-okey="untake">
                {y.putBack}
              </button>
            )}
            {!iOpened && tray.length > 0 && (
              <>
                <button type="button" className={`${o.actBtn} ${o.throwBtn}`} onClick={takeBack}>
                  {y.takeBack}
                </button>
                <button
                  type="button"
                  className={`${o.actBtn} ${o.finishBtn} ${teachAt === "tray" ? o.teach : ""}`}
                  onClick={doOpen}
                  disabled={!canPlay || !trayInfo?.ok}
                  data-okey="open"
                >
                  {y.open}
                </button>
              </>
            )}
            <button type="button" className={`${o.actBtn} ${s.layBtn}`} onClick={doLay} disabled={!canPlay || pickedFree.length < 2} data-okey="lay">
              {y.lay}
            </button>
            <button
              type="button"
              className={`${o.actBtn} ${warn !== null ? s.warnBtn : o.throwBtn}`}
              data-okey="throw"
              onClick={doThrow}
              disabled={!canPlay || sel.length !== 1 || model.must !== null}
            >
              {warn !== null ? y.throwAnyway : x.throwBtn}
            </button>
          </div>
        </div>

        <div className={o.rackRow}>
          {pileBlock(3)}
          <div ref={rackRef} className={o.rack} role="group" aria-label={x.rack}>
            {rackShown.map((t, i) => (
              <div key={i} className={o.slot} data-slot={i} style={{ gridColumn: (i % COLS) + 1, gridRow: Math.floor(i / COLS) + 1 }}>
                {t !== null && (
                  <button
                    type="button"
                    className={[
                      o.rackTile,
                      sel.includes(t) ? o.sel : "",
                      fresh === t ? o.fresh : "",
                      model.must === t ? s.must : "",
                      lesson?.tiles?.includes(t) && lesson.at !== "tray" ? o.teach : "",
                      flash.includes(t) ? o.flash : "",
                      drag?.t === t ? o.dragging : "",
                    ].join(" ")}
                    style={drag?.t === t ? ({ "--dx": `${drag.dx}px`, "--dy": `${drag.dy}px` } as CSSProperties) : undefined}
                    data-tile={t}
                    aria-label={tileName(x, t, okey)}
                    aria-pressed={sel.includes(t)}
                    onPointerDown={(ev) => onDown(ev, t)}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={() => {
                      dragRef.current = null;
                      setDrag(null);
                    }}
                    onKeyDown={(ev) => onKey(ev, t)}
                    onClick={(ev) => {
                      if (ev.detail === 0) tapTile(t);
                    }}
                  >
                    <TileFace t={t} okey={okey} />
                  </button>
                )}
              </div>
            ))}
            {lines.map((l) => (
              <span
                key={`l${l.row}-${l.col}`}
                className={`${o.meldLine} ${l.kind === "pair" ? o.pairLine : s.goldLine}`}
                style={{ gridColumn: `${l.col + 1} / span ${l.tiles.length}`, gridRow: l.row + 1 }}
                aria-hidden="true"
              />
            ))}
            {lines
              .filter((l) => l.pts > 0)
              .map((l) => (
                <span
                  key={`v${l.row}-${l.col}`}
                  className={o.meldVal}
                  style={{ gridColumn: `${l.col + 1} / span ${l.tiles.length}`, gridRow: l.row + 1 }}
                  aria-hidden="true"
                >
                  {l.pts}
                </span>
              ))}
          </div>
          {pileBlock(0)}
        </div>
        <div ref={layer} className={o.layer} aria-hidden="true" />
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
