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
import { TokenArt, COLORS } from "../ludo/Board";
import ms from "../minesweeper/minesweeper.module.css";
import sh from "../shared/shell.module.css";
import {
  advise,
  arrange,
  arrangePairs,
  botStep,
  colorOf,
  discard,
  draw,
  faceOf,
  finish,
  finishKind,
  finishes,
  isFalse,
  isPairs,
  isSets,
  isWild,
  leaders,
  newMatch,
  nextHand,
  numOf,
  show,
  showable,
  SHORT_POINTS,
  START_POINTS,
  step,
  type Advice,
  type Finish,
  type From,
  type HandOver,
  type Layout,
  type Level,
  type Match,
  type Tile,
} from "./engine";
import { okeyStrings, type OkeyStrings } from "./strings";
import s from "./okey.module.css";
import { fitTable, rackBlocks } from "./layout";

type Mode = Level | "online";
const COLS = 15;
const SLOTS = COLS * 2;
const SAVE = "gl-okey-save";
const LEN_KEY = "gl-okey-len";
type Slots = (Tile | null)[];
type Save = { mode: Level; match: Match; slots: Slots };

/** Something that happened at the table, by display seat (0 you, 1 right, 2 across, 3 left). */
type Ev =
  | { k: "draw"; d: number; from: From; t?: Tile }
  | { k: "discard"; d: number; t: Tile }
  | { k: "show"; d: number; t: Tile }
  | { k: "finish"; d: number; t: Tile; kind: Finish };

/** What the table server sends this seat (tables/src/plugins/okey.ts), by table position. */
type OnlineEv =
  | { n: number; k: "draw"; pos: number; from: From; t?: Tile }
  | { n: number; k: "discard"; pos: number; t: Tile }
  | { n: number; k: "show"; pos: number; t: Tile }
  | { n: number; k: "finish"; pos: number; t: Tile; kind: Finish };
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
  phase: "draw" | "discard" | "over";
  starter: number;
  first: boolean;
  shown: number;
  took: Tile[][];
  scores: number[];
  start: number;
  handNo: number;
  over: boolean;
  done: HandOver | null;
  ready: boolean[];
  n: number;
  ev: OnlineEv[];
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
  phase: "draw" | "discard" | "over";
  first: boolean;
  shown: number;
  scores: number[];
  names: string[];
  chars: number[];
  handNo: number;
  start: number;
  done: (HandOver & { d: number }) | null;
  over: boolean;
};

type Lesson = { text: string; tile?: Tile; at?: "stack" | "pile" | "show" | "finish" };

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

/** Lay sets out on the two rows with a gap between them; leftovers after. */
function layoutSlots(l: Layout): Slots {
  const blocks = [...l.melds, ...l.near];
  const out: Slots = new Array(SLOTS).fill(null);
  let row = 0;
  let col = 0;
  let ok = true;
  const putBlock = (b: Tile[]) => {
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
  for (const b of blocks) if (ok) putBlock(b);
  if (ok && l.loose.length) {
    if (col > 0) col++;
    for (const t of l.loose) {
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
  // too many sets for gaps: pack them tight
  const all = [...blocks.flat(), ...l.loose];
  return Array.from({ length: SLOTS }, (_, i) => all[i] ?? null);
}

/** Where a newly drawn tile goes: just after the last tile, or the first gap. */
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
  if (have.size === 0) return layoutSlots(arrange(rack, okey, "runs"));
  for (const t of missing) {
    const i = slotForNew(out);
    if (i < 0) break;
    out[i] = t;
  }
  return out;
}

/** Move the tile at `from` to `to`, nudging tiles along the row to make room (or swapping on a full row). */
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

/** Up to two rack tiles that go with t: the same tile, the same number, or close in its colour. */
function neighbours(rack: Tile[], t: Tile, okey: number): Tile[] {
  const f = faceOf(t, okey);
  return rack
    .filter((r) => {
      if (isWild(r, okey)) return false;
      const g = faceOf(r, okey);
      return g % 13 === f % 13 || (colorOf(g) === colorOf(f) && Math.abs((g % 13) - (f % 13)) <= 2);
    })
    .slice(0, 2);
}

/* ------------------------------ tiles ------------------------------ */

const SHAPES = ["circle", "tri", "square", "diamond"] as const;

/** A tile's name in words ("red 7", "false joker", "okey"). */
function tileName(x: OkeyStrings, t: Tile, okey: number) {
  if (isFalse(t)) return x.falseJoker;
  if (isWild(t, okey)) return x.okeyTile;
  const f = t % 52;
  return x.tile(x.colors[colorOf(f)], numOf(f));
}
const listOf = (x: OkeyStrings, ts: Tile[], okey: number) => ts.map((t) => tileName(x, t, okey)).join(", ");

function TileFace({ t, okey, back, className, style }: { t: Tile; okey: number; back?: boolean; className?: string; style?: CSSProperties }) {
  if (back) return <span className={`${s.tile} ${s.back} ${className ?? ""}`} style={style} aria-hidden="true" />;
  if (isFalse(t))
    return (
      <span className={`${s.tile} ${s.fake} ${className ?? ""}`} style={style} aria-hidden="true">
        <i className={s.star} />
      </span>
    );
  const f = t % 52;
  const c = colorOf(f);
  return (
    <span className={`${s.tile} ${s[`c${c}`]} ${isWild(t, okey) ? s.wild : ""} ${className ?? ""}`} style={style} aria-hidden="true">
      <b className={s.num}>{numOf(f)}</b>
      <i className={`${s.shape} ${s[SHAPES[c]]}`} />
    </span>
  );
}

/** The same tile as plain DOM, for the ones flying across the table. */
function tileEl(t: Tile | null, okey: number): HTMLElement {
  const el = document.createElement("span");
  if (t === null) {
    el.className = `${s.tile} ${s.back}`;
    return el;
  }
  if (isFalse(t)) {
    el.className = `${s.tile} ${s.fake}`;
    const i = document.createElement("i");
    i.className = s.star;
    el.appendChild(i);
    return el;
  }
  const f = t % 52;
  const c = colorOf(f);
  el.className = `${s.tile} ${s[`c${c}`]} ${isWild(t, okey) ? s.wild : ""}`;
  const b = document.createElement("b");
  b.className = s.num;
  b.textContent = String(numOf(f));
  const i = document.createElement("i");
  i.className = `${s.shape} ${s[SHAPES[c]]}`;
  el.append(b, i);
  return el;
}

/* ------------------------------ the game ------------------------------ */

export function Okey({ locale }: { locale: Locale }) {
  const c = chrome(locale);
  const v = vsStrings[locale];
  const x = okeyStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();

  const [mode, setMode] = useState<Mode>("easy");
  const [start, setStart] = useState(START_POINTS);
  // a fixed deal for the server render (so hydration matches); the real one is dealt on mount
  const [match, setMatch] = useState<Match>(() => newMatch(START_POINTS, () => 0.42, 0));
  const [slots, setSlots] = useState<Slots>(() => new Array(SLOTS).fill(null));
  const [sel, setSel] = useState<Tile | null>(null);
  const [drag, setDrag] = useState<{ t: Tile; dx: number; dy: number } | null>(null);
  const [fresh, setFresh] = useState<Tile | null>(null);
  const [landing, setLanding] = useState<{ d: number; t: Tile } | null>(null);
  const [flash, setFlash] = useState<Tile[]>([]);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(v.hop.idle[0]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [summary, setSummary] = useState(false);
  const [ready, setReady] = useState(false);
  const [box, setBox] = useState({ w: 900, h: 620 });
  const [lenPick, setLenPick] = useState(START_POINTS);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLButtonElement>(null);
  const pileRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const seatRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const gen = useRef(0);
  const dragRef = useRef<{ t: Tile; x0: number; y0: number; moved: boolean } | null>(null);
  /** Where my last thrown tile was, for its flight (the rack redraws without it at once). */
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
    game: "okey",
    locale,
    onNoOpponent: () => {
      begin("medium", start);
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
  const round = useOnlineRound({
    table,
    locale,
    game: "okey",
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

  /** Who sits at a table position online: people by name, Hops in empty seats, his pond friends elsewhere. */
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
    if (seat >= 0) return view?.seats[seat]?.bot ? 1 : 0;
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
        first: og.first,
        shown: og.shown >= 0 ? dOf(og.shown) : -1,
        scores: byD(og.scores),
        names: [0, 1, 2, 3].map((d) => oNameOf((me + d) % 4)),
        chars: [0, 1, 2, 3].map((d) => oCharOf((me + d) % 4)),
        handNo: og.handNo,
        start: og.start,
        done: og.done ? { ...og.done, d: og.done.winner < 0 ? -1 : dOf(og.done.winner) } : null,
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
      first: h.turns[0] === 0,
      shown: h.shown,
      scores: match.scores,
      names: x.names,
      chars: [0, 1, 2, 3],
      handNo: match.handNo,
      start: match.start,
      done: h.over ? { ...h.over, d: h.over.winner } : null,
      over: match.over,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, match, x, view?.seats]);

  const okey = model.okey;
  const shownSlots = useMemo(() => syncSlots(slots, model.rack, okey), [slots, model.rack, okey]);
  useEffect(() => {
    if (shownSlots !== slots && shownSlots.some((t, i) => t !== slots[i])) setSlots(shownSlots);
  }, [shownSlots, slots]);

  const live = !online || (round.live && !!og);
  const myTurn = ready && live && !end && !summary && model.turn === 0 && model.phase !== "over";
  const canDraw = myTurn && model.phase === "draw";
  const canThrow = myTurn && model.phase === "discard" && model.rack.length === 15;
  const leftPile = model.piles[3];
  const canShow =
    myTurn &&
    model.first &&
    model.shown < 0 &&
    model.rack.some((t) => t < 104 && t % 52 === model.indicator % 52);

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
  const geo = useMemo(() => fitTable(box.w, box.h, COLS, [118, 230]), [box.w, box.h]);
  const rackTw = geo.tw;
  const tableTw = geo.ttw;
  // complete runs and sets on the rack get a green line under them, pairs a blue one
  const lines = useMemo(
    () =>
      rackBlocks(shownSlots, COLS).flatMap((b) => {
        const kind = b.tiles.length >= 3 && isSets(b.tiles, okey) ? "meld" : b.tiles.length === 2 && isPairs(b.tiles, okey) ? "pair" : null;
        return kind ? [{ ...b, kind }] : [];
      }),
    [shownSlots, okey],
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
    el.classList.add(s.flyer);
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

  /** Show something that happened: tiles fly, sounds, Hops says it. */
  const showEv = (e: Ev, names: string[]) => {
    if (e.k === "draw") {
      const src = e.from === "stack" ? rectOf(stackRef.current) : rectOf(pileRefs.current[(e.d + 3) % 4]);
      if (e.d === 0) {
        if (e.t !== undefined) {
          setFresh(e.t);
          // the rack draws the new tile first; then it flies in
          requestAnimationFrame(() => fly(src, tileRect(e.t!), e.t!, rackTw));
        }
        sfx.pop(3);
        haptic(8);
      } else {
        fly(src, rectOf(seatRefs.current[e.d]), e.from === "pile" && e.t !== undefined ? e.t : null, tableTw * 0.8);
        sfx.pop(6);
        if (e.from === "pile" && e.t !== undefined) say("think", x.took(names[e.d], tileName(x, e.t, okey)));
      }
    } else if (e.k === "discard") {
      const src = e.d === 0 ? throwFrom.current : rectOf(seatRefs.current[e.d]);
      throwFrom.current = null;
      setLanding({ d: e.d, t: e.t });
      requestAnimationFrame(() => fly(src, rectOf(pileRefs.current[e.d]), e.t, tableTw));
      sfx.snap();
      if (e.d === 0) haptic(10);
    } else if (e.k === "show") {
      sfx.flag();
      say(e.d === 0 ? "happy" : "nervous", e.d === 0 ? x.youShowed : x.showed(names[e.d]));
    } else if (e.k === "finish") {
      const src = e.d === 0 ? throwFrom.current : rectOf(seatRefs.current[e.d]);
      throwFrom.current = null;
      fly(src, rectOf(stackRef.current), e.t, tableTw, 420);
      if (e.d === 0) {
        sfx.win();
        haptic([20, 40, 20]);
        const r = rectOf(stackRef.current);
        const sr = stage.current?.getBoundingClientRect();
        if (r && sr) particles.current?.burst(r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
      } else sfx.boom();
    }
  };

  /* ------------------------------ local play ------------------------------ */

  const begin = useCallback(
    (m: Level, pts: number) => {
      clearLater();
      const n = newMatch(pts);
      setMode(m);
      setStart(pts);
      setMatch(n);
      setSlots(layoutSlots(arrange(n.hand.racks[0], n.hand.okey, "runs")));
      setSel(null);
      setFresh(null);
      setLanding(null);
      setLesson(null);
      setEnd(null);
      setSummary(false);
      announce(n);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [x],
  );

  const announce = (m: Match) => {
    const st = m.hand.starter;
    if (st === 0) say("idle", x.newHand(m.handNo, null));
    else say("think", x.newHand(m.handNo, x.names[st]));
  };

  useEffect(() => {
    setProfile(loadProfile());
    const len = store<number>(LEN_KEY);
    const pts = len === SHORT_POINTS ? SHORT_POINTS : START_POINTS;
    setLenPick(pts);
    const sv = store<Save>(SAVE);
    if (sv && sv.match && !sv.match.over && sv.match.hand?.racks?.length === 4) {
      setMode(sv.mode);
      setStart(sv.match.start);
      setMatch(sv.match);
      setSlots(Array.isArray(sv.slots) && sv.slots.length === SLOTS ? sv.slots : new Array(SLOTS).fill(null));
      if (sv.match.hand.over) setSummary(true);
      else if (sv.match.hand.turn === 0) say("idle", sv.match.hand.phase === "draw" ? x.drawPrompt : x.throwPrompt);
    } else begin("easy", pts);
    setReady(true);
    // opened from an invite link: go straight to that table
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      goOnline();
      void table.join(code.toUpperCase());
    }
    const t = timers.current;
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the game across reloads
  useEffect(() => {
    if (!ready || online) return;
    if (match.over) store(SAVE, null);
    else store<Save>(SAVE, { mode: mode as Level, match, slots });
  }, [ready, online, mode, match, slots]);

  const handEnded = (m: Match) => {
    const r = m.hand.over!;
    setSel(null);
    setLesson(null);
    if (r.winner < 0) {
      say("think", x.how.stack);
      sfx.unflag();
    } else if (r.winner === 0) say("lost", `${x.youFinish} ${x.how[r.kind as Finish]}`);
    else say(r.winner === 1 ? "win" : "happy", `${x.theyFinish(x.names[r.winner])}! ${x.how[r.kind as Finish]}`);
    if (!m.over) {
      later(() => setSummary(true), 1100);
      return;
    }
    const top = leaders(m.scores);
    const result: "won" | "lost" | "draw" = top.includes(0) ? (top.length === 1 ? "won" : "draw") : "lost";
    const res = finishVs("okey", mode as Level, result, profile);
    setProfile(res.profile);
    const low = m.scores.indexOf(Math.min(...m.scores));
    const winnerName = x.names[top[0]];
    later(() => {
      if (result === "won") {
        sfx.win();
        haptic([20, 40, 20, 40, 60]);
        particles.current?.fireworks();
        say("lost", pick(v.hop.lost));
      } else if (result === "lost") {
        sfx.boom();
        say("win", pick(v.hop.win));
      } else say("think", x.matchDraw);
      const best = Math.max(...m.scores.filter((_, i) => i !== 0));
      setEnd({
        result,
        title: result === "won" ? x.matchWon : result === "lost" ? x.matchLost(winnerName) : x.matchDraw,
        body: `${x.matchBody(x.names[low], m.scores[low])} ${result === "won" ? v.winBody : result === "lost" ? v.loseBody : v.drawBody}`,
        cells: [
          { label: x.you, value: String(m.scores[0]) },
          { label: x.names[m.scores.indexOf(best, 1)], value: String(best) },
          { label: x.hands, value: String(m.handNo) },
        ],
        xp: res.xp,
        hats: res.hats,
        leveled: res.leveled,
        primary: { label: c.playAgain, onClick: () => begin(mode as Level, start) },
      });
    }, 1700);
  };

  /** Apply one engine step locally, with its flight and sound. */
  const act = (by: number, mv: { show?: boolean; draw?: From; discard?: Tile; finish?: Tile }) => {
    const h = match.hand;
    let n: Match | null = null;
    let e: Ev | null = null;
    if (mv.show) {
      const t = showable(h, by);
      n = step(match, show(h, by));
      if (t !== null) e = { k: "show", d: by, t };
    } else if (mv.draw) {
      n = step(match, draw(h, mv.draw));
      if (n) {
        const r = n.hand.racks[by];
        e = { k: "draw", d: by, from: mv.draw, t: r[r.length - 1] };
      }
    } else if (mv.finish !== undefined) {
      n = step(match, finish(h, mv.finish));
      if (n?.hand.over && n.hand.over.kind !== "stack") e = { k: "finish", d: by, t: mv.finish, kind: n.hand.over.kind };
    } else if (mv.discard !== undefined) {
      n = step(match, discard(h, mv.discard));
      if (n) e = { k: "discard", d: by, t: mv.discard };
    }
    if (!n) return;
    if (by === 0 && (mv.discard !== undefined || mv.finish !== undefined)) {
      throwFrom.current = tileRect((mv.discard ?? mv.finish)!);
      setSel(null);
      setFresh(null);
    }
    setLesson(null);
    setMatch(n);
    if (e) showEv(e, x.names);
    if (n.hand.over) handEnded(n);
    else if (by === 0 && mv.draw) say("idle", x.throwPrompt);
    else if (by === 0 && mv.discard !== undefined) {
      if (isWild(mv.discard, n.hand.okey)) say("nervous", x.threwOkey);
      else if (n.hand.stack.length <= 4) say("nervous", x.lowStack);
      else say("think", x.thinking(x.names[n.hand.turn]));
    } else if (n.hand.turn === 0 && n.hand.phase === "draw" && mv.discard !== undefined) {
      if (n.hand.stack.length <= 4) say("nervous", x.lowStack);
      else if (by === 3 && pick([0, 1, 2]) === 0) say("idle", pick(v.hop.idle));
      else say("idle", x.drawPrompt);
    } else if (mv.discard !== undefined) say("think", x.thinking(x.names[n.hand.turn]));
  };

  // Hops and his friends take their turns
  useEffect(() => {
    if (online || !ready || end || summary || match.over) return;
    const h = match.hand;
    if (h.phase === "over" || h.turn === 0) return;
    const p = h.turn;
    const wait = h.phase === "draw" ? 620 : h.turns[p] === 0 && h.racks[p].length === 15 && h.piles.every((q) => !q.length) ? 1100 : 560;
    const id = setTimeout(() => {
      const b = botStep(h, p, mode as Level);
      if (b) act(p, b);
    }, wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match, ready, end, summary, online]);

  const nextLocal = () => {
    unlock();
    if (online) {
      table.send({ t: "move", m: { next: true } });
      return;
    }
    const n = nextHand(match);
    setMatch(n);
    setSlots(layoutSlots(arrange(n.hand.racks[0], n.hand.okey, "runs")));
    setSummary(false);
    setFresh(null);
    setLanding(null);
    setSel(null);
    announce(n);
  };

  /* ------------------------------ online events ------------------------------ */

  const seen = useRef<{ round: number; n: number } | null>(null);
  useEffect(() => {
    if (!online || !og || !view) {
      seen.current = null;
      return;
    }
    const prev = seen.current;
    seen.current = { round: view.round, n: og.n };
    if (!prev || prev.round !== view.round) return;
    const fresh_ = og.ev.filter((e) => e.n > prev.n);
    const dOf = (pos: number) => (pos - og.me + 4) % 4;
    let at = 0;
    for (const e of fresh_) {
      const ev: Ev = { ...e, d: dOf(e.pos) } as Ev;
      if (at === 0) showEv(ev, model.names);
      else later(() => showEv(ev, model.names), at);
      at += e.k === "draw" ? 260 : 340;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.n, view?.round]);

  // online: Hops narrates the table
  useEffect(() => {
    if (!og || !online || view?.status !== "playing") return;
    if (og.phase === "over" && og.done) {
      const r = og.done;
      const d = r.winner < 0 ? -1 : (r.winner - og.me + 4) % 4;
      if (og.ready[meSeat]) say("think", x.waitNext);
      else if (d < 0) say("think", x.how.stack);
      else if (d === 0) say("happy", `${x.youFinish} ${x.how[r.kind as Finish]}`);
      else say("think", `${x.theyFinish(model.names[d])}! ${x.how[r.kind as Finish]}`);
      return;
    }
    if (model.turn === 0) say("idle", og.phase === "draw" ? x.drawPrompt : og.first && og.starter === og.me ? x.youStart : x.throwPrompt);
    else if (model.turn > 0) say("think", x.thinking(model.names[model.turn]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.turn, og?.phase, og?.handNo, og?.ready?.join(), view?.status]);

  // a new hand online: a fresh rack (sorted again, even where tile numbers repeat from the last hand)
  useEffect(() => {
    if (online) setSlots(new Array(SLOTS).fill(null));
    setSel(null);
    setFresh(null);
    setLanding(null);
    setLesson(null);
  }, [og?.handNo, view?.round]);

  function goOnline() {
    clearLater();
    setMode("online");
    setSel(null);
    setFresh(null);
    setLanding(null);
    setLesson(null);
    setEnd(null);
    setSummary(false);
    setSlots(new Array(SLOTS).fill(null));
    say("idle", o.pickTitle);
  }

  /* ------------------------------ my moves ------------------------------ */

  const doDraw = (from: From) => {
    unlock();
    if (!canDraw) return;
    if (from === "pile" && !leftPile.length) return;
    if (online) {
      table.send({ t: "move", m: { draw: from } });
      return;
    }
    act(0, { draw: from });
  };

  const doThrow = (t: Tile) => {
    unlock();
    if (!canThrow || !model.rack.includes(t)) return;
    if (online) {
      throwFrom.current = tileRect(t);
      setSel(null);
      setFresh(null);
      setLesson(null);
      table.send({ t: "move", m: { discard: t } });
      return;
    }
    act(0, { discard: t });
  };

  const doFinish = (t: Tile) => {
    if (online) {
      throwFrom.current = tileRect(t);
      setSel(null);
      setLesson(null);
      table.send({ t: "move", m: { finish: t } });
      return;
    }
    act(0, { finish: t });
  };

  const tryFinish = (t?: Tile | null) => {
    unlock();
    if (!canThrow) return;
    const rack = model.rack;
    const opts = finishes(rack, okey);
    if (t !== undefined && t !== null && finishKind(rack, t, okey)) {
      doFinish(t);
      return;
    }
    if (opts.length && (t === undefined || t === null)) {
      doFinish(opts[0].t);
      return;
    }
    if (opts.length) {
      const o0 = opts[0];
      say("think", x.teach.finish[o0.kind](tileName(x, o0.t, okey)));
      setSel(o0.t);
      return;
    }
    // not yet: show which tiles don't fit
    const lay = arrange(rack, okey);
    const off = [...lay.near.flat(), ...lay.loose];
    setFlash(off);
    later(() => setFlash([]), 1500);
    say("think", x.notYet(Math.max(1, off.length - 1)));
    sfx.unflag();
    haptic(15);
  };

  const doShow = () => {
    unlock();
    if (!canShow) return;
    if (online) {
      table.send({ t: "move", m: { show: true } });
      return;
    }
    act(0, { show: true });
  };

  const sortBy = (how: "runs" | "groups" | "pairs") => {
    unlock();
    if (!model.rack.length) return;
    const l = how === "pairs" ? arrangePairs(model.rack, okey) : arrange(model.rack, okey, how);
    setSlots(layoutSlots(l));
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
    if (a.k === "show") l = { text: x.teach.show(nm(a.t)), tile: a.t, at: "show" };
    else if (a.k === "draw") {
      if (a.from === "stack") l = { text: a.t !== undefined ? x.teach.drawNothing(nm(a.t)) : x.teach.drawStack, at: "stack" };
      else {
        const t = a.t!;
        const text =
          a.why === "finish"
            ? x.teach.drawFinish(nm(t))
            : a.why === "wild"
              ? x.teach.drawWild
              : a.why === "meld"
                ? x.teach.drawMeld(nm(t), listOf(x, a.with ?? [], okey))
                : x.teach.drawNear(nm(t), listOf(x, a.with?.length ? a.with : neighbours(match.hand.racks[0], t, okey), okey));
        l = { text, at: "pile" };
      }
    } else if (a.k === "finish") l = { text: x.teach.finish[a.kind](nm(a.t)), tile: a.t, at: "finish" };
    else {
      const t = nm(a.t);
      const w = listOf(x, a.with ?? [], okey);
      const text =
        a.why === "pairs"
          ? x.teach.pairs(t)
          : a.why === "feed"
            ? x.teach.feed(t, w, x.names[1])
            : a.why === "spare"
              ? x.teach.spare(t, w)
              : a.why === "weak"
                ? x.teach.weak(t, w)
                : x.teach.loose(t);
      l = { text, tile: a.t };
    }
    setLesson(l);
    if (l.tile !== undefined && l.at !== "show") setSel(l.tile);
    say("think", l.text);
    sfx.flag();
  };

  /* ------------------------------ input ------------------------------ */

  const tapTile = (t: Tile) => {
    unlock();
    if (sel === t) {
      setSel(null);
      return;
    }
    setSel(t);
    sfx.tap();
    if (myTurn && model.phase === "draw") say("think", x.drawPrompt);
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
    if (canThrow && inside(rectOf(pileRefs.current[0]), cx, cy, 18)) {
      doThrow(d.t);
      return;
    }
    if (canThrow && inside(rectOf(stackRef.current), cx, cy, 14)) {
      tryFinish(d.t);
      return;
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
    setSel(t);
    setSlots(moveTo(shownSlots, from, to));
    requestAnimationFrame(() => rackRef.current?.querySelector<HTMLElement>(`[data-tile="${t}"]`)?.focus());
  };

  /* ------------------------------ view ------------------------------ */

  const pickLen = (pts: number) => {
    store(LEN_KEY, pts);
    setLenPick(pts);
  };

  const modes = [
    { id: "easy", label: c.easy },
    { id: "medium", label: c.medium },
    { id: "hard", label: c.hard },
    ...onlineMode(table, embedded, "online", o.online),
  ];

  const turnLabel =
    model.turn === 0 ? v.yourTurn : model.turn > 0 ? x.thinking(model.names[model.turn]) : "—";
  const done = model.done;
  const showSummary = online ? !!og && og.phase === "over" && !!done && !og.over && view?.status === "playing" : summary && !!done && !match.over;
  const waitingNext = !!og && og.phase === "over" && og.ready[meSeat];
  const prevScores = done && done.winner >= 0 ? model.scores.map((sc, d) => (d === done.d ? sc : sc + done.lose)) : model.scores;
  const winLayout: Layout | null =
    done && done.winner >= 0
      ? done.kind === "pairs" || done.kind === "pairsOkey"
        ? arrangePairs(done.rack, okey)
        : arrange(done.rack, okey, "runs")
      : null;
  const teachAt = lesson?.at;
  const pileTop = (d: number) => model.piles[d][model.piles[d].length - 1];

  const seatBlock = (d: number) => (
    <div
      key={`seat${d}`}
      ref={(el) => {
        seatRefs.current[d] = el;
      }}
      className={`${s.seat} ${s[`seat${d}`]} ${model.turn === d ? s.seatTurn : ""}`}
      style={{ "--pc": COLORS[model.chars[d]] } as CSSProperties}
    >
      <span className={s.avatar} aria-hidden="true">
        <TokenArt char={model.chars[d]} />
      </span>
      <span className={s.who}>
        <b>{model.names[d]}</b>
        <span className={s.pts} aria-label={`${x.points}: ${model.scores[d]}`}>
          {model.scores[d]}
        </span>
      </span>
    </div>
  );

  /** A discard spot: 1 and 2 sit in the table's top corners, 3 (yours to take) and 0 (your throws) beside the rack. */
  const pileBlock = (d: number) => {
    const top = pileTop(d);
    const n = model.piles[d].length;
    const takeIt = d === 3 && canDraw && n > 0;
    const throwIt = d === 0 && canThrow && sel !== null;
    const label = d === 0 ? x.yourPile : x.pileOf(model.names[d]);
    const inner = (
      <>
        {n > 1 && <TileFace t={0} okey={okey} back className={s.under} />}
        {top !== undefined ? (
          <TileFace key={`${top}-${n}`} t={top} okey={okey} className={landing && landing.d === d && landing.t === top ? s.land : ""} />
        ) : (
          <span className={s.emptySpot} />
        )}
      </>
    );
    const cls = `${s.pile} ${takeIt || throwIt ? s.can : ""} ${teachAt === "pile" && d === 3 ? s.teach : ""}`;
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
          data-teach={teachAt === "pile" && d === 3 ? "1" : undefined}
          onClick={() => (d === 3 ? doDraw("pile") : sel !== null && doThrow(sel))}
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
      <div key={`p${d}`} className={`${s.pileBox} ${s[`pile${d}`]} ${takeIt || throwIt ? s.live : ""}`}>
        {spot}
        <small className={s.pileCap}>{cap}</small>
      </div>
    );
  };

  const prompt = !live || !ready ? "" : myTurn ? (canDraw ? x.drawPrompt : x.throwPrompt) : turnLabel;

  return (
    <GameShell
      locale={locale}
      room={{
        id: "okey",
        title: gameName("okey", locale),
        icon: "/covers/okey.webp",
        flat: true,
        landscape: true,
        options: online
          ? undefined
          : [
              {
                label: x.game,
                items: [START_POINTS, SHORT_POINTS].map((n) => ({ id: String(n), label: x.pointsOf(n) })),
                value: String(lenPick),
                onPick: (id) => pickLen(Number(id)),
              },
            ],
        onPlay: online ? undefined : (md) => begin(md as Level, lenPick),
        inPlay: !online && ready && !match.over && start === lenPick,
      }}
      scene="mahjong"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") {
          table.setProblem(null);
          goOnline();
        } else begin(m as Level, lenPick);
      }}
      stats={
        <>
          <span className={sh.turn}>
            <span className={sh.turnDot} style={{ background: model.turn >= 0 ? COLORS[model.chars[model.turn]] : undefined }} />
            {turnLabel}
          </span>
          <Stat label={x.points}>
            <span className={sh.score3}>
              <b>{model.scores[0]}</b>
            </span>
            <small className={s.of}>/{model.start}</small>
          </Stat>
        </>
      }
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={x.help}
      lesson={lesson?.text}
      teach={!online ? { onClick: useTeach, disabled: !myTurn } : null}
      overlay={
        online && table.phase !== "live" && !end ? (
          <OnlineOverlay table={table} locale={locale} game="okey" />
        ) : showSummary && done ? (
          <div className={ms.end} role="dialog" aria-label={x.handN(model.handNo)}>
            <div className={`${ms.card} ${s.sumCard}`} data-result={done.d === 0 ? "won" : "lost"}>
              <small className={s.kicker}>{x.handN(model.handNo)}</small>
              <h2 className={s.sumTitle}>
                {done.d < 0 ? x.how.stack : done.d === 0 ? x.youFinish : x.theyFinish(model.names[done.d])}
              </h2>
              {done.d >= 0 && <p className={ms.endBody}>{x.how[done.kind as Finish]}</p>}
              {winLayout && (
                <div className={s.winRack} style={{ "--tw": "21px", "--th": "29px" } as CSSProperties} aria-label={listOf(x, done.rack, okey)}>
                  {[...winLayout.melds, ...winLayout.near, ...(winLayout.loose.length ? [winLayout.loose] : [])].map((g, i) => (
                    <span key={i} className={s.winSet}>
                      {g.map((t) => (
                        <TileFace key={t} t={t} okey={okey} />
                      ))}
                    </span>
                  ))}
                  {done.tile !== null && (
                    <span className={`${s.winSet} ${s.winThrown}`}>
                      <TileFace t={done.tile} okey={okey} />
                    </span>
                  )}
                </div>
              )}
              <ol className={s.sumScores}>
                {[0, 1, 2, 3].map((d) => {
                  const diff = model.scores[d] - prevScores[d];
                  return (
                    <li key={d} className={d === done.d ? s.sumWinner : ""}>
                      <span className={s.sumAvatar} aria-hidden="true">
                        <TokenArt char={model.chars[d]} />
                      </span>
                      <b>{model.names[d]}</b>
                      <em>{diff < 0 ? x.lose(-diff) : ""}</em>
                      <span>{model.scores[d]}</span>
                    </li>
                  );
                })}
              </ol>
              <button type="button" className={ms.play} onClick={nextLocal} disabled={waitingNext} autoFocus>
                {waitingNext ? x.waitNext : x.nextHand}
              </button>
            </div>
          </div>
        ) : null
      }
      below={online ? <OnlineBar table={table} locale={locale} colors={COLORS} /> : null}
    >
      <div
        ref={wrap}
        className={`${s.game} ${geo.small ? s.small : ""}`}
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
          } as CSSProperties
        }
      >
        <div className={s.table} role="group" aria-label={`${x.middle}: ${x.stackLeft(model.stack)}`}>
          {[1, 2, 3].map(seatBlock)}
          {[2, 1].map(pileBlock)}

          {/* the middle: the stack, the indicator and what the okey is */}
          <div className={s.center}>
            <div className={s.centerCol}>
              <button
                ref={stackRef}
                type="button"
                className={`${s.stack} ${canDraw ? s.can : ""} ${teachAt === "stack" ? s.teach : ""}`}
                data-okey="stack"
                data-teach={teachAt === "stack" ? "1" : undefined}
                onClick={() => doDraw("stack")}
                disabled={!canDraw}
                aria-label={`${x.middle}: ${x.stackLeft(model.stack)}`}
              >
                {model.stack > 1 && <TileFace t={0} okey={okey} back className={s.stack2} />}
                {model.stack > 0 && <TileFace t={0} okey={okey} back />}
                <span className={s.stackCount}>{model.stack}</span>
              </button>
              <small>{x.middle}</small>
            </div>
            <div className={`${s.centerCol} ${s.indicator}`}>
              <TileFace t={model.indicator} okey={-1} />
              <small>{x.indicator}</small>
            </div>
            <div className={`${s.centerCol} ${s.okeyIs}`} aria-label={`${x.okey}: ${x.tile(x.colors[colorOf(okey)], numOf(okey))}`}>
              <TileFace t={okey} okey={okey} className={s.okeyMini} />
              <small>{x.okey}</small>
            </div>
          </div>
        </div>

        <div className={s.bar}>
          <p className={`${s.prompt} ${myTurn ? s.promptOn : ""}`} aria-live="polite">
            <span className={s.clock} aria-hidden="true" />
            <span>{prompt}</span>
          </p>
          <div className={s.sorts} role="group" aria-label={x.sort}>
            <button type="button" className={s.sortBtn} onClick={() => sortBy("runs")} disabled={!model.rack.length} title={x.sortRuns}>
              <span className={s.sortIcon} aria-hidden="true">
                <i className={s.c0}>3</i>
                <i className={s.c0}>4</i>
                <i className={s.c0}>5</i>
              </span>
              <span className={s.sortLab}>{x.sortRuns}</span>
            </button>
            <button type="button" className={s.sortBtn} onClick={() => sortBy("groups")} disabled={!model.rack.length} title={x.sortGroups}>
              <span className={s.sortIcon} aria-hidden="true">
                <i className={s.c0}>7</i>
                <i className={s.c2}>7</i>
                <i className={s.c3}>7</i>
              </span>
              <span className={s.sortLab}>{x.sortGroups}</span>
            </button>
            <button type="button" className={s.sortBtn} onClick={() => sortBy("pairs")} disabled={!model.rack.length} title={x.sortPairs}>
              <span className={s.sortIcon} aria-hidden="true">
                <i className={s.c1}>9</i>
                <i className={s.c1}>9</i>
              </span>
              <span className={s.sortLab}>{x.sortPairs}</span>
            </button>
          </div>
          <div className={s.acts}>
            {canShow && (
              <button
                type="button"
                className={`${s.actBtn} ${s.showBtn} ${teachAt === "show" ? s.teach : ""}`}
                data-okey="show"
                data-teach={teachAt === "show" ? "1" : undefined}
                onClick={doShow}
              >
                {x.show}
              </button>
            )}
            <button
              type="button"
              className={`${s.actBtn} ${s.throwBtn}`}
              data-okey="throw"
              onClick={() => (sel !== null ? doThrow(sel) : say("think", x.pickFirst))}
              disabled={!canThrow}
            >
              {x.throwBtn}
            </button>
            <button
              type="button"
              className={`${s.actBtn} ${s.finishBtn} ${teachAt === "finish" ? s.teach : ""}`}
              data-okey="finish"
              data-teach={teachAt === "finish" ? "1" : undefined}
              onClick={() => tryFinish(sel)}
              disabled={!canThrow}
            >
              {x.finish}
            </button>
          </div>
        </div>

        <div className={s.rackRow}>
          {pileBlock(3)}
          <div ref={rackRef} className={s.rack} role="group" aria-label={x.rack}>
            {shownSlots.map((t, i) => (
              <div key={i} className={s.slot} data-slot={i} style={{ gridColumn: (i % COLS) + 1, gridRow: Math.floor(i / COLS) + 1 }}>
                {t !== null && (
                  <button
                    type="button"
                    className={[
                      s.rackTile,
                      sel === t ? s.sel : "",
                      fresh === t ? s.fresh : "",
                      lesson?.tile === t && lesson.at !== "show" ? s.teach : "",
                      flash.includes(t) ? s.flash : "",
                      drag?.t === t ? s.dragging : "",
                    ].join(" ")}
                    style={drag?.t === t ? ({ "--dx": `${drag.dx}px`, "--dy": `${drag.dy}px` } as CSSProperties) : undefined}
                    data-tile={t}
                    data-teach={lesson?.tile === t && lesson.at !== "show" ? "1" : undefined}
                    aria-label={tileName(x, t, okey)}
                    aria-pressed={sel === t}
                    onPointerDown={(ev) => onDown(ev, t)}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={() => {
                      dragRef.current = null;
                      setDrag(null);
                    }}
                    onKeyDown={(ev) => onKey(ev, t)}
                    onClick={(ev) => {
                      // pointer input is handled above; this is for keyboard players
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
                key={`${l.row}-${l.col}`}
                className={`${s.meldLine} ${l.kind === "pair" ? s.pairLine : ""}`}
                style={{ gridColumn: `${l.col + 1} / span ${l.tiles.length}`, gridRow: l.row + 1 }}
                aria-hidden="true"
              />
            ))}
          </div>
          {pileBlock(0)}
        </div>
        <div ref={layer} className={s.layer} aria-hidden="true" />
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
