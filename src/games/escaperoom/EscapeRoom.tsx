"use client";

import { visitStage } from "@/lib/visit";
import { DndEye } from "../shared/DndEye";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { haptic, setMusicIntensity, setMusicTrack, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { OnlineBar, OnlineOverlay } from "../shared/Online";
import { peekPlayLink } from "../shared/playLink";
import { TableChat } from "../shared/TableChat";
import { onlineStrings, onlineWords } from "../shared/onlineStrings";
import { HopFace } from "../shared/HopFace";
import { hostOf, showCode, validCode } from "../shared/tableProtocol";
import { erUiA } from "./uiA";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useVelvet, velvetCss } from "../shared/velvet/Velvet";
import { CASES, type LockDef, type Spot, type View } from "./cases";
import { caseTrack, TUNE } from "./music";
import {
  canWork,
  caseOf,
  comboOf,
  finalMs,
  hintsAt,
  hintsUsed,
  inShared,
  open as isOpen,
  penaltyMs,
  ready,
  starsOf,
  SOLO_PULL_MS,
  TOGETHER_MS,
  TELL,
  TELL_MAX,
  wrongTries,
  type ErReply,
  type ErState,
  type Msg,
} from "./engine";
import { erStrings, type ErStrings } from "./strings";
import type { Pano as PanoT } from "./Pano";
import { useLoadProgress } from "../shared/loadProgress";
import { useFullHeight } from "../shared/edgeFrame";
import e from "./escaperoom.module.css";

/**
 * Escape room for two (online; or solo: one person at a table for one plays both rooms and switches between them). Each player sees their own room, rendered in Blender from CC0 models
 * (public/escape/<case>/): a 360° picture of the room to look round, and close-ups to tap into. Locks open with clues from the other
 * room, so the pair talks through the speaking tube and passes things through the hatch. The table keeps the state
 * (src/games/escaperoom/engine.ts); this page draws the room, the locks and the cards.
 */
type Mode = "files" | "online" | "solo";
type Sheet =
  | null
  | { k: "lock"; id: string }
  | { k: "hatch" }
  | { k: "chat" }
  | { k: "note"; id: string }
  | { k: "final" };
const SAVE = "gl-escape";
const SEAT_COLORS = ["#e98aa8", "#7fb3d9"];
const ARROW: Record<string, string> = { N: "↑", E: "→", S: "↓", W: "←" };
const SYM: Record<string, string> = {
  moon: "☾",
  star: "★",
  club: "♣",
  diamond: "♦",
  heart: "♥",
  spade: "♠",
  // The Night Gallery's crests (text presentation where the font has a coloured one)
  crown: "♛",
  eye: "👁\uFE0E",
  sun: "☀\uFE0E",
  feather: "🪶",
};
const COMPASS_LETTERS: Partial<Record<Locale, Record<string, string>>> = {
  es: { N: "N", E: "E", S: "S", W: "O" },
  pt: { N: "N", E: "L", S: "S", W: "O" },
  fr: { N: "N", E: "E", S: "S", W: "O" },
  it: { N: "N", E: "E", S: "S", W: "O" },
  de: { N: "N", E: "O", S: "S", W: "W" },
  nl: { N: "N", E: "O", S: "Z", W: "W" },
  sv: { N: "N", E: "Ö", S: "S", W: "V" },
  tr: { N: "K", E: "D", S: "G", W: "B" },
  pl: { N: "N", E: "E", S: "S", W: "W" },
  ja: { N: "北", E: "東", S: "南", W: "西" },
};
/** A code-pad key as shown: dial symbols, lever arrows, compass points in the page's letters. */
const LEVER: Record<string, string> = { U: "↑", D: "↓" };
const tokenOf = (k: string, loc: Locale) => SYM[k] ?? LEVER[k] ?? COMPASS_LETTERS[loc]?.[k] ?? k;
/** A chat line as text: typed, a quick ping, or code-pad tokens. */
const msgText = (m: Msg, pings: string[], loc: Locale) =>
  "m" in m ? m.m : "p" in m ? pings[m.p] : m.d.map((k) => tokenOf(k, loc)).join(" ");
type Best = Record<string, { ms: number; stars: number }>;
const readBest = (): Best => {
  try {
    return JSON.parse(localStorage.getItem(SAVE) || "{}") as Best;
  } catch {
    return {};
  }
};
const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
};
const visible = (
  sp: Spot | { when?: string; unless?: string },
  flags: string[],
) =>
  (!sp.when || flags.includes(sp.when)) &&
  (!sp.unless || !flags.includes(sp.unless));

export function EscapeRoom({ locale }: { locale: Locale }) {
  const x0 = erStrings(locale);
  const o = onlineStrings[locale];
  const ow = onlineWords(locale, "escaperoom");
  const ua = erUiA(locale);
  const vel = useVelvet("escaperoom");
  const embedded = !!useEmbed();
  const letters = COMPASS_LETTERS[locale] ?? { N: "N", E: "E", S: "S", W: "W" };
  const [mode, setMode] = useState<Mode>("files");
  // the 3D viewer (three.js) comes after the case files card, never in the page's first scripts; the room shows a bar until it and the picture are in
  const [Pano, setPanoMod] = useState<typeof PanoT | null>(null);
  const [panoShown, setPanoShown] = useState("");
  useEffect(() => {
    let on = true;
    void import("./Pano").then((m) => on && setPanoMod(() => m.Pano));
    return () => {
      on = false;
    };
  }, []);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x0.tagline);
  const say = (m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  };
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [best, setBest] = useState<Best>({});
  useEffect(() => {
    setProfile(loadProfile());
    setBest(readBest());
    if (!document.querySelector("link[data-er-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "/fonts/escaperoom.css"; // self-hosted (public/fonts): no requests to Google
      l.dataset.erFonts = "1";
      document.head.appendChild(l);
    }
  }, []);

  /* ---------------- the table ---------------- */
  const onReply = useRef<(d: ErReply) => void>(() => undefined);
  const table = useTable({
    game: "escaperoom",
    locale,
    onLive: (d) => onReply.current(d as ErReply),
  });
  const online = mode === "online";
  // solo runs on a table for one too, so the time is the table's and the boards are written there (never by this page)
  const solo = mode === "solo";
  const atTable = online || solo;
  /** solo: the room you're in now (the other is a tap away) */
  const [room, setRoom] = useState<0 | 1>(0);
  const round = useOnlineRound({
    table,
    locale,
    game: "escaperoom",
    active: atTable,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: () => undefined,
    say,
    narrate: false,
    together: true,
  });
  const st = atTable ? (round.view?.g as ErState | undefined) : undefined;
  const me = (solo ? room : (round.view?.you ?? 0)) as 0 | 1;
  // a quick match always opens on the first case; the one who was waiting (seat 0) moves the pair to the case they
  // picked, once, before anything has happened in it
  const casePicked = useRef(false);
  useEffect(() => {
    if (!st) {
      casePicked.current = false;
      return;
    }
    if (!st.q || me !== 0 || casePicked.current) return;
    casePicked.current = true;
    if (st.v === 1 && st.c !== picked && !st.f.length) table.send({ t: "live", d: { k: "new", c: picked } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st?.v]);
  const other = (1 - me) as 0 | 1;
  const [picked, setPicked] = useState(CASES[0].id);
  // the case files open on the first case this browser hasn't solved yet
  useEffect(() => {
    const b = readBest();
    const first = CASES.find((k) => !b[k.id]);
    if (first) setPicked(first.id);
  }, []);
  const c = st ? caseOf(st.c) : caseOf(picked);
  // where a round stops: s = solo, case number, locks and flags so far, the newest one (Admin › Games › Escape Room › Modes)
  const progress = st ? `${mode === "solo" ? "s" : ""}c${CASES.findIndex((k) => k.id === st.c) + 1}:${st.f.length}:${st.f[st.f.length - 1] ?? ""}` : "";
  useEffect(() => {
    if (progress) visitStage("escaperoom", progress);
  }, [progress]);
  // each case plays its own quiet track (music stays off until the player turns it on); the gallery keeps only its drone in the dark
  const dark = !!st?.f.includes("dark");
  useEffect(() => {
    setMusicTrack(caseTrack(c.id));
  }, [c.id]);
  useEffect(() => {
    setMusicIntensity(c.id === "gallery" && dark ? 0.6 : 0);
    return () => setMusicIntensity(0);
  }, [c.id, dark]);
  // a case may rename the shared parts (the train: "Knock on the wall", "Under the door")
  const x: ErStrings = { ...x0, ...(x0.cases[c.id]?.over ?? {}) };
  const nameOf = (k: number) =>
    round.nameOf(k) || (k === me ? x.you : x.partner);
  // solo: every message says which room it's done in (`r`; a lock that belongs to one seat passes its own)
  const send = (d: Record<string, unknown>) => table.send({ t: "live", d: solo ? { r: me, ...d } : d });
  // a link from Together (?play=…): the online card for the case on the files (the mode row that does this is hidden)
  useEffect(() => {
    if (!table.available || embedded || mode !== "files" || !peekPlayLink()) return;
    table.setProblem(null);
    setMode("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- where I am ---------------- */
  // my room, the shared room once I'm in it (hard cases), and the close-ups of things I can hold
  const inside = !!st && inShared(st, c, me);
  const myViews = useMemo(
    () => c.views.filter((v) => v.item || v.room === me || (v.room === 2 && inside)),
    [c, me, inside],
  );
  const pano = useMemo(() => myViews.find((v) => v.pano && v.room === me), [myViews, me]);
  const home = pano;
  const [vid, setVid] = useState("");
  useEffect(() => {
    setVid(home?.id ?? "");
  }, [home]);
  const view: View | undefined = myViews.find((v) => v.id === vid) ?? home;
  // where you were looking in the 360° room, kept while you're in a close-up
  const look = useMemo(
    () => ({ current: { yaw: home?.yaw ?? 0, pitch: -4, fov: 92 } }),
    [home],
  );
  const flags = st?.f ?? [];
  // walking into the shared room the moment its door opens for me
  const wasInside = useRef(false);
  const wasMe = useRef(me);
  useEffect(() => {
    // solo: switching rooms isn't walking through a door that just opened
    const moved = wasMe.current !== me;
    wasMe.current = me;
    if (inside && !wasInside.current && !moved) {
      const strong = c.views.find((v) => v.room === 2 && v.pano);
      if (strong) setVid(strong.id);
    }
    wasInside.current = inside;
  }, [inside, c, me]);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    t: string;
    k: "ok" | "no" | "info";
    n: number;
  } | null>(null);
  const toastN = useRef(0);
  const flash = (t: string, k: "ok" | "no" | "info" = "info") => {
    toastN.current++;
    setToast({ t, k, n: toastN.current });
  };
  /** Play solo / Play online. Until the page knows whether the table server answers (`table.available` is null for
   *  the first second or two on a slow phone) the press is kept and played as soon as it does: a tap on the case file
   *  right after the page showed used to answer "Online play isn't available" and lose the press (29 Nov 2026). */
  const wanted = useRef<{ kind: "solo" | "online"; id: string } | null>(null);
  /** Our own table from Play with a friend: its waiting screen is the game's "two doors" screen, not the online card. */
  const [ownInvite, setOwnInvite] = useState(false);
  const [typedCode, setTypedCode] = useState("");
  const [badCode, setBadCode] = useState(false);
  const [copied, setCopied] = useState(false);
  /** Hops' hints card in a room (tap Hops to open or close it). */
  const [tipsOn, setTipsOn] = useState(false);
  const begin = (kind: "solo" | "online", id: string) => {
    if (table.available === null && !embedded) {
      wanted.current = { kind, id };
      setPicked(id);
      if (kind === "solo") setMode("solo");
      return;
    }
    wanted.current = null;
    if (!onlineMode(table, embedded, "online", o.online).length) {
      setMode("files");
      return flash(x.needOnline, "no");
    }
    table.setProblem(null);
    setPicked(id);
    if (kind === "solo") {
      setRoom(0);
      setMode("solo");
      void table.invite(1, { case: id, solo: "1" });
    } else {
      // Play with a friend opens the table straight away: the code and link show in the game's own screen (no pop-up)
      setOwnInvite(true);
      setMode("online");
      void table.invite(2, { case: id });
    }
  };
  useEffect(() => {
    const w = wanted.current;
    if (w && table.available !== null) begin(w.kind, w.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);
  const [shake, setShake] = useState(0);
  // hard cases: resting locks and when hints open, on this page's own clock. The table sends its times with `at`, the
  // table's time of that state, so the gap (not the two clocks) is what counts.
  const [rest, setRest] = useState<Record<string, number>>({});
  const [hintOpen, setHintOpen] = useState<Record<string, number>>({});
  useEffect(() => {
    if (!st?.at) return;
    const here = Date.now();
    const r: Record<string, number> = {};
    for (const [l, t] of Object.entries(st.out ?? {})) if (t > st.at) r[l] = here + (t - st.at);
    setRest(r);
    const h: Record<string, number> = {};
    for (const l of c.locks) {
      const t = hintsAt(st, l);
      if (t) h[l.id] = here + (t - st.at);
    }
    setHintOpen(h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st?.v]);

  // an answer came back
  onReply.current = (d) => {
    if (!d) return;
    if (d.k === "yes") {
      vel.sfx.match();
      haptic(30);
      flash(x.open, "ok");
      setSheet(null);
      setHeld(null);
      say("happy", x.open);
    } else if (d.k === "no") {
      vel.sfx.miss();
      haptic([20, 40, 20]);
      setShake((n) => n + 1);
      flash(x.wrong, "no");
    } else if (d.k === "wait") {
      vel.sfx.miss();
      haptic([20, 40, 20, 40, 20]);
      setShake((n) => n + 1);
      setRest((r) => ({ ...r, [d.l]: Date.now() + d.ms }));
      flash(x.resting(Math.ceil(d.ms / 1000)), "no");
    } else if (d.k === "made") {
      vel.sfx.reveal();
      haptic(30);
      setHeld(d.i);
      flash(x.made(x.itemNames[d.i] ?? d.i), "ok");
    }
  };

  // things arriving: through the hatch, over the speaking tube
  const seenHatch = useRef<string>("");
  const seenChat = useRef(0);
  const [bubble, setBubble] = useState<{ t: string; n: number } | null>(null);
  useEffect(() => {
    if (!st) return;
    const theirs = st.hatch.filter((h) => h.by === other).map((h) => h.i);
    const key = theirs.join(",");
    if (seenHatch.current && key !== seenHatch.current && theirs.length) {
      const fresh = theirs.find(
        (i) => !seenHatch.current.split(",").includes(i),
      );
      if (fresh) {
        vel.sfx.reveal();
        flash(x.arrived(x.itemNames[fresh] ?? fresh), "info");
      }
    }
    seenHatch.current = key || "-";
    const n = st.chat.length;
    if (seenChat.current && n > seenChat.current) {
      const m = st.chat[n - 1];
      if (m.s === other) {
        vel.sfx.tap();
        setBubble({ t: msgText(m, x.pings, locale), n });
      }
    }
    seenChat.current = n;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st?.v]);
  // a line your partner typed in the table chat pops up like their pings do
  const typed = table.chat[table.chat.length - 1];
  useEffect(() => {
    if (!typed || typed.seat === me || Date.now() - typed.at > 10_000) return;
    vel.sfx.tap();
    setBubble({ t: typed.text, n: -typed.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed?.id]);
  useEffect(() => {
    if (!bubble) return;
    const id = setTimeout(() => setBubble(null), 6500);
    return () => clearTimeout(id);
  }, [bubble]);

  // flags that were just set: a container stays open in its close-up for a moment (to show what was inside), then closes
  const seenFlags = useRef<string[] | null>(null);
  const [justSet, setJustSet] = useState<string[]>([]);
  useEffect(() => {
    if (!st) {
      seenFlags.current = null;
      return;
    }
    const prev = seenFlags.current;
    seenFlags.current = st.f.slice();
    if (!prev) return;
    const fresh = st.f.filter((f) => !prev.includes(f));
    if (!fresh.length) return;
    setJustSet((j) => [...j, ...fresh]);
    // not cleared when the state moves on (it changes every few moments); the page leaving ends the timer harmlessly
    setTimeout(
      () => setJustSet((j) => j.filter((f) => !fresh.includes(f))),
      2600,
    );
  }, [st]);

  // the clock on the wall
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!st || st.done) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [st]);

  // escaped: once per case run
  const recorded = useRef(0);
  useEffect(() => {
    if (!st?.done || recorded.current === st.t0) return;
    recorded.current = st.t0;
    // hard cases count each hint shown as HINT_COST_MS more
    const ms = finalMs(st);
    const stars = starsOf(st);
    const b = readBest();
    const prev = b[st.c];
    if (!prev || ms < prev.ms || stars > prev.stars) {
      b[st.c] = {
        ms: prev ? Math.min(ms, prev.ms) : ms,
        stars: Math.max(stars, prev?.stars ?? 0),
      };
      try {
        localStorage.setItem(SAVE, JSON.stringify(b));
      } catch {
        /* private mode */
      }
      setBest(b);
    }
    recordGame(profile ?? loadProfile(), {
      won: true,
      score: Math.max(100, 6000 - Math.floor(ms / 1000)),
      difficulty: "escaperoom-time",
      daily: null,
      // the boards are written by the table (first escapes only), never from here: this round counts for XP and stats
      practice: true,
    });
    setProfile(loadProfile());
    particles.current?.fireworks();
    vel.sfx.done();
    say("win", x.escaped(fmt(ms)));
    setSheet(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st?.done]);

  /* ---------------- acting ---------------- */
  const lockOf = (id: string) => c.locks.find((l) => l.id === id) as LockDef;
  /** Look at another view. Solo: walking from the shared room into one of the two rooms makes it the room you're in. */
  const goView = (id: string) => {
    const to = c.views.find((v) => v.id === id);
    if (solo && to && (to.room === 0 || to.room === 1) && to.room !== me) {
      setHeld(null);
      setRoom(to.room);
      return;
    }
    setVid(id);
  };
  const tapSpot = (sp: Spot) => {
    unlock();
    vel.sfx.pick();
    if (sp.go) {
      goView(sp.go);
      return;
    }
    if (sp.hatch) return setSheet({ k: "hatch" });
    if (sp.note) return setSheet({ k: "note", id: sp.note });
    if (sp.exit) return setSheet({ k: "final" });
    if (sp.lock) {
      const l = lockOf(sp.lock);
      // the table ignores a lock whose turn hasn't come (its needs unset): say so here instead of opening a pad that answers nothing
      if (st && !ready(st, l)) return flash(x.notYet, "info");
      if (l.kind === "item") {
        if (!held) return flash(x.needItem, "info");
        send({ k: "use", i: held, on: l.id });
        return;
      }
      setSheet({ k: "lock", id: l.id });
    }
  };

  /* ---------------- pieces ---------------- */
  const img = (name: string) => `/escape/${c.id}/${name}.webp`;
  const spotKey = (sp: Spot) =>
    sp.go ??
    sp.lock ??
    (sp.hatch ? "hatch" : sp.exit ? "exit" : (sp.note ?? ""));
  const spotLabel = (sp: Spot) =>
    (sp.lock
      ? x.lockNames[sp.lock]
      : sp.hatch
        ? x.hatch
        : sp.exit
          ? x.turnHandle
          : sp.go
            ? x.look
            : x.back) ?? "";
  const hot = (sp: Spot) =>
    !!(sp.lock && held && lockOf(sp.lock).kind === "item");
  // solo: you are both people, so what only one of them would see shows too
  const mine = (L: { seat?: number }) => solo || L.seat === undefined || L.seat === me;
  const spots = view
    ? view.spots.filter((sp) => visible(sp, flags) && mine(sp))
    : [];
  const onLayers = (view?.layers ?? []).filter(
    (L) =>
      flags.includes(L.when) &&
      (!L.brief || justSet.includes(L.when)) &&
      (!L.unless || !flags.includes(L.unless)) &&
      // UV torch, magnifier: what only shows while that thing is in your hands
      (!L.held || (st?.inv[me] ?? []).includes(L.held)) &&
      mine(L),
  );
  // the room with its lights out (and any other base picture a state swaps in)
  const baseOf = (v: View) =>
    [...(v.alt ?? [])].reverse().find((a) => flags.includes(a.when))?.img ?? v.id;
  // hard cases: no glow on tap targets, you find them yourself
  const quiet = !!c.hard;
  const overlays = (
    <>
      {bubble && (
        <button
          type="button"
          className={e.bubble}
          key={bubble.n}
          onClick={() => setSheet({ k: "chat" })}
        >
          <span className={e.av} style={{ background: SEAT_COLORS[other] }}>
            {(nameOf(other).trim()[0] ?? "?").toUpperCase()}
          </span>
          <span>{bubble.t}</span>
        </button>
      )}
      {toast && (
        <span
          className={`${e.toast} ${toast.k === "ok" ? e.toastOk : toast.k === "no" ? e.toastNo : ""}`}
          key={toast.n}
          role="status"
        >
          {toast.t}
        </span>
      )}
    </>
  );
  const roomOf = (k: number) => x.cases[c.id]?.rooms[k] ?? "";
  const roomName =
    (view?.room === 2
      ? x.cases[c.id]?.shared
      : x.cases[c.id]?.rooms[me]) ?? "";
  const panoSrc = view?.pano ? img(baseOf(view)) : "";
  const panoLoad = useLoadProgress({ game: "escaperoom", files: panoSrc ? [panoSrc] : [], on: !Pano || (!!view?.pano && panoShown !== view.id) });
  const scene =
    view && st ? (
      view.pano ? (
        <div className={e.scene} key={view.id}>
          {(!Pano || panoShown !== view.id) && (
            <div className={e.panoWait} role="status">
              <span>{x.opening}</span>
              <i className="gl-fill" style={{ "--p": panoLoad ?? 0.06 } as CSSProperties} aria-hidden="true" />
            </div>
          )}
          {Pano && <Pano
            onReady={() => setPanoShown(view.id)}
            className={e.pano}
            glintClass={quiet ? e.glintQuiet : e.glint}
            hotClass={e.glintHot}
            src={img(baseOf(view))}
            // every state that has happened is painted in, in order (a later one may cover an earlier one)
            layers={onLayers.map((L) => ({ img: img(L.img), r: L.r }))}
            spots={spots.map((sp) => ({
              r: sp.r,
              key: spotKey(sp),
              hot: hot(sp),
              label: spotLabel(sp),
            }))}
            onSpot={(k, fly) => {
              const sp = spots.find((q) => spotKey(q) === k);
              if (!sp) return;
              if (sp.go) {
                unlock();
                vel.sfx.pick();
                fly(() => goView(sp.go as string));
              } else tapSpot(sp);
            }}
            look={look.current}
            onLook={(l) => (look.current = l)}
          />}
          <span className={e.dragHint} aria-hidden="true">
            {x.dragToLook}
          </span>
          {overlays}
        </div>
      ) : (
        <div className={e.scene} key={view.id}>
          <img className={e.blur} src={img(baseOf(view))} alt="" draggable={false} />
          <Still>
            <img
              className={e.pic}
              src={img(baseOf(view))}
              alt={roomName}
              draggable={false}
            />
            {(c.hard ? onLayers : onLayers.slice(-1)).map((L) => (
              // Cases 1–3 show only the latest state of a close-up; the hard case stacks them (the UV writing over an opened case)
              <img
                key={L.img}
                className={e.layer}
                src={img(L.img)}
                alt=""
                draggable={false}
                style={{
                  left: `${L.r[0]}%`,
                  top: `${L.r[1]}%`,
                  width: `${L.r[2]}%`,
                  height: `${L.r[3]}%`,
                }}
              />
            ))}
            {spots.map((sp, k) => (
              <button
                key={k}
                type="button"
                className={`${e.spot} ${hot(sp) ? e.spotHot : ""}`}
                style={{
                  left: `${sp.r[0]}%`,
                  top: `${sp.r[1]}%`,
                  width: `${sp.r[2]}%`,
                  height: `${sp.r[3]}%`,
                }}
                onClick={() => tapSpot(sp)}
                data-spot={spotKey(sp)}
                aria-label={spotLabel(sp)}
              >
                {!quiet && <span className={e.glint} />}
              </button>
            ))}
          </Still>
          <button
            type="button"
            className={e.backBtn}
            onClick={() =>
              setVid(view.back ?? (view.item ? backTo.current : home?.id) ?? "")
            }
          >
            ‹ {x.back}
          </button>
          {overlays}
        </div>
      )
    ) : null;

  const finalReady =
    !!st &&
    c.final.needs.every((f) => flags.includes(f)) &&
    (!c.shared || inside);
  // an item you can look at closely (the night log, the calling card): Back returns to where you were
  const backTo = useRef("");
  const itemView = held ? c.views.find((v) => v.item === held) : undefined;
  const pickSlot = (it: string) => {
    if (held && held !== it && st && comboOf(c, held, it)) {
      send({ k: "combine", a: held, b: it });
      return;
    }
    setHeld(held === it ? null : it);
  };
  const hatchMine = st ? st.hatch.filter((h) => h.by === other) : [];
  const inv = st ? st.inv[me] : [];
  /** Solo: an item goes through the hatch and straight into your hands in the other room. */
  const carry = (it: string) => {
    send({ k: "hatch", i: it });
    send({ k: "take", i: it, r: other });
    if (held === it) setHeld(null);
    flash(x.carried(x.itemNames[it] ?? it, roomOf(other)), "ok");
  };
  // the line over the items: only while it has something to say (holding an item, the doors ready)
  const caption = st && (held || finalReady) && (
    <p className={e.caption}>
      <span>{held ? x.holding(x.itemNames[held] ?? held) : x.doorOpen}</span>
      {itemView && vid !== itemView.id && (
        <button
          type="button"
          className={e.small}
          onClick={() => {
            backTo.current = view?.id ?? home?.id ?? "";
            setVid(itemView.id);
          }}
        >
          {x.lookCloser}
        </button>
      )}
      {solo && held && (
        <button type="button" className={e.small} disabled={st.hatch.length >= 4} onClick={() => carry(held)}>
          {x.carry(roomOf(other))}
        </button>
      )}
    </p>
  );
  const bar = st && (
    <div className={e.tray} aria-label={x.items}>
      {Array.from({ length: 5 }, (_, k) => {
        const it = inv[k];
        return it ? (
          <button
            key={k}
            type="button"
            className={`${e.slot} ${held === it ? e.slotOn : ""}`}
            onClick={() => pickSlot(it)}
            aria-pressed={held === it}
            aria-label={x.itemNames[it] ?? it}
            title={x.itemNames[it]}
          >
            <img src={`/escape/items/${it}.webp`} alt="" />
          </button>
        ) : (
          <span key={k} className={`${e.slot} ${e.slotEmpty}`} aria-hidden="true" />
        );
      })}
      {!solo && (
        <button
          type="button"
          className={`${e.slot} ${e.slotTool}`}
          onClick={() => setSheet({ k: "hatch" })}
          aria-label={x.hatch}
          title={x.hatch}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="6" width="16" height="12" rx="2" />
            <path d="M4 12h16M10 9h4" />
          </svg>
          {hatchMine.length > 0 && <span className={e.badge}>{hatchMine.length}</span>}
        </button>
      )}
    </div>
  );

  /* ---------------- sheets ---------------- */
  const sheetBody = () => {
    if (!st || !sheet) return null;
    if (sheet.k === "lock") {
      const l = lockOf(sheet.id);
      return (
        <LockPad
          key={l.id + shake}
          lock={l}
          x={x}
          restUntil={rest[l.id] ?? 0}
          letters={letters}
          onTry={(v) => send({ k: "try", l: l.id, v, ...(l.seat !== undefined ? { r: l.seat } : {}) })}
          shake={shake}
        />
      );
    }
    if (sheet.k === "hatch") {
      return (
        <div className={e.col}>
          <h3 className={e.h3}>{x.hatchTitle}</h3>
          {st.hatch.length === 0 ? (
            <p className={e.soft}>{x.hatchEmpty}</p>
          ) : null}
          <div className={e.items}>
            {st.hatch.map((h, k) => (
              <div key={k} className={e.item}>
                <img src={`/escape/items/${h.i}.webp`} alt="" />
                <span>{x.itemNames[h.i]}</span>
                {h.by === other ? (
                  <button
                    type="button"
                    className={e.small}
                    onClick={() => send({ k: "take", i: h.i })}
                  >
                    {x.take}
                  </button>
                ) : (
                  <span className={e.soft}>→ {nameOf(other)}</span>
                )}
              </div>
            ))}
          </div>
          {inv.length > 0 && (
            <>
              <span className={e.kick}>{x.items}</span>
              <div className={e.items}>
                {inv.map((it) => (
                  <div key={it} className={e.item}>
                    <img src={`/escape/items/${it}.webp`} alt="" />
                    <span>{x.itemNames[it]}</span>
                    <button
                      type="button"
                      className={e.small}
                      disabled={st.hatch.length >= 4}
                      onClick={() => {
                        send({ k: "hatch", i: it });
                        if (held === it) setHeld(null);
                        if (solo) {
                          // solo: through the hatch and straight into your hands on the other side
                          send({ k: "take", i: it, r: other });
                          flash(x.carried(x.itemNames[it] ?? it, roomOf(other)), "ok");
                        } else flash(x.sent(x.itemNames[it] ?? it));
                      }}
                    >
                      {solo ? x.carry(roomOf(other)) : x.putIn}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      );
    }
    if (sheet.k === "chat")
      return (
        <Chat
          st={st}
          me={me}
          x={x}
          nameOf={nameOf}
          typed={st.q ? null : <TableChat table={table} locale={locale} colors={SEAT_COLORS} inline />}
          onPing={(p) => send({ k: "ping", p })}
          onTell={(d) => send({ k: "tell", d })}
          loc={locale}
        />
      );
    if (sheet.k === "note" && sheet.id === "slide") {
      const seq = lockOf("sdoor").answer.split("");
      return (
        <div className={e.col}>
          <h3 className={e.h3}>{x.lockNames.scope}</h3>
          <p className={e.soft}>{x.slideNote}</p>
          <div className={e.lens}>
            {seq.map((d, k) => (
              <span key={k}>{ARROW[d]}</span>
            ))}
          </div>
        </div>
      );
    }
    if (sheet.k === "note" && x.notes?.[sheet.id]) {
      return (
        <div className={e.col}>
          <p className={e.soft}>{x.notes[sheet.id]}</p>
        </div>
      );
    }
    if (sheet.k === "final") {
      const mineAt = st.pull[me];
      const theirAt = st.pull[other];
      const fresh = (t: number) => t && now - t < (solo ? SOLO_PULL_MS : (c.final.ms ?? TOGETHER_MS));
      return (
        <div className={`${e.col} ${e.center}`}>
          <h3 className={e.h3}>{x.finalTitle}</h3>
          <p className={e.soft}>{finalReady ? (solo && !c.shared ? x.soloPull : x.finalBody) : x.doorOpen}</p>
          {solo ? (
            fresh(theirAt) ? (
              <p className={e.ok}>{x.soloHeld(roomOf(other), Math.max(1, Math.ceil((theirAt + SOLO_PULL_MS - now) / 1000)))}</p>
            ) : null
          ) : fresh(theirAt) ? (
            <p className={e.ok}>{x.partnerTurned(nameOf(other))}</p>
          ) : fresh(mineAt) ? (
            <p className={e.soft}>{x.waitingFor(nameOf(other))}</p>
          ) : null}
          <button
            type="button"
            className={e.go}
            disabled={!finalReady}
            onClick={() => {
              send({ k: "pull" });
              vel.sfx.reveal();
              haptic(40);
            }}
          >
            {x.turnHandle}
          </button>
        </div>
      );
    }
    return null;
  };

  /* ---------------- Hops' hints ---------------- */
  const hintLocks = st
    ? c.locks.filter(
        (l) => (canWork(st, c, l, me) || (solo && canWork(st, c, l, (1 - me) as 0 | 1))) && !isOpen(st, l.id) && ready(st, l),
      )
    : [];
  // solo: the hints that talk to two people ("ask your friend", "through the hatch") say it for one
  const hintLine = (id: string, k: number) => (solo ? ua.solo[id]?.[k as 0 | 1 | 2] : undefined) ?? x.hintText[id]?.[k] ?? "";
  const tips = st && tipsOn && (
    <aside className={e.tips} aria-label={x.hintsTitle}>
      <div className={e.tipsHead}>
        <HopFace mood="think" size={40} />
        <span className={e.tipsTitle}>
          {hintLocks.length === 1 && <small>{x.hintsTitle}</small>}
          <strong>{hintLocks.length === 1 ? x.lockNames[hintLocks[0].id] : x.hintsTitle}</strong>
        </span>
        <button type="button" className={e.tipsClose} onClick={() => setTipsOn(false)} aria-label={x.back}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className={e.tipsBody}>
        {hintLocks.length === 0 && <p className={e.tipsText}>{solo ? ua.soloNone : x.hintsNone}</p>}
        {hintLocks.map((l) => {
          const n = st.hints[l.id] ?? 0;
          const wait = c.hard ? (hintOpen[l.id] ?? Infinity) - now : 0;
          return (
            <div key={l.id} className={e.tipsLock}>
              {hintLocks.length > 1 && <strong className={e.tipsName}>{x.lockNames[l.id]}</strong>}
              {Array.from({ length: n }, (_, k) => (
                <p key={k} className={e.tipsText}>
                  <b>{x.hintStep[k]}</b>
                  {hintLine(l.id, k)}
                </p>
              ))}
              {n < 3 &&
                (wait > 0 ? (
                  <p className={e.tipsCost}>{x.hintsOpenIn(Number.isFinite(wait) ? fmt(wait) : "")}</p>
                ) : (
                  <span className={e.tipsAsk}>
                    <button type="button" className={e.tipsBtn} onClick={() => send({ k: "hint", l: l.id })}>
                      {x.showHint} ({x.hintStep[n]})
                    </button>
                    <span className={e.tipsCost}>{c.hard ? x.hintCost : x.hintCostEasy}</span>
                  </span>
                ))}
            </div>
          );
        })}
      </div>
    </aside>
  );

  /* ---------------- cards ---------------- */
  const go = (kind: "solo" | "online", id: string) => {
    unlock();
    vel.sfx.pick();
    // phones play the room full screen; ask now, while we have the click (the page frame does the rest)
    if (window.matchMedia("(pointer: coarse)").matches) window.dispatchEvent(new Event("gl-want-full"));
    begin(kind, id);
  };
  const sel = CASES[Math.max(0, CASES.findIndex((k) => k.id === picked))];
  const selN = CASES.indexOf(sel) + 1;
  const selS = x0.cases[sel.id];
  const selBest = best[sel.id];
  const closedN = CASES.filter((k) => best[k.id]).length;
  const brand = (cls: string) => (
    <div className={cls}>
      <HopChip className={e.hop} quiet />
      <span className={e.brandText}>
        <strong>{x.title}</strong>
        <small>{ua.closedOf(closedN, CASES.length)}</small>
      </span>
    </div>
  );
  // the approved case files (option A): the cases listed down the left on a computer (a row of covers on a phone),
  // the picked case filling the rest, its words over the picture
  const files = (
    <div className={e.cf} data-gl-menu="">
      {brand(e.brandRail)}
      <nav className={e.rail} aria-label={x.caseFiles}>
        {CASES.map((cs, n) => {
          const b = best[cs.id];
          const on = cs.id === picked;
          return (
            <button
              key={cs.id}
              type="button"
              className={`${e.case} ${on ? e.caseOn : ""}`}
              aria-pressed={on}
              aria-label={x0.cases[cs.id]?.name}
              onClick={() => {
                vel.sfx.pick();
                setPicked(cs.id);
              }}
            >
              <img src={cs.cover} alt="" className={e.caseThumb} />
              <span className={e.caseNo}>{n + 1}</span>
              <span className={e.caseText}>
                <small>No. {n + 1}</small>
                <strong>{x0.cases[cs.id]?.name}</strong>
                <em className={cs.hard ? e.caseHard : undefined}>
                  {cs.hard ? `${x.hard} · ${ua.about(cs.par)}` : b ? `✓ ${fmt(b.ms)} ${"★".repeat(b.stars)}` : ua.about(cs.par)}
                </em>
              </span>
            </button>
          );
        })}
      </nav>
      <img className={e.cfPic} src={sel.cover} alt={selS?.name ?? ""} key={sel.id} />
      <div className={e.cfShade} aria-hidden="true" />
      {brand(e.brandTop)}
      {selBest && <span className={e.bestStamp}>{x.best(fmt(selBest.ms), selBest.stars)}</span>}
      <div className={e.cfHead}>
        <span className={e.chips}>
          <span className={e.chipNo}>No. {selN}</span>
          {sel.hard && <span className={e.chipHard}>{x.hard}</span>}
          <span className={e.chipMeta}>{ua.playersAbout(sel.par)}</span>
        </span>
        <h2 className={e.cfName}>{selS?.name}</h2>
      </div>
      <div className={e.cfBody}>
        <p className={e.cfBlurb}>{selS?.blurb}</p>
        <p className={e.rooms}>
          <span>{selS?.rooms[0]}</span>
          <svg width="34" height="10" viewBox="0 0 34 10" aria-hidden="true">
            <path d="M1 5h32M5 1 1 5l4 4M29 1l4 4-4 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
          <span>{selS?.rooms[1]}</span>
          <em>· {ua.oneEach}</em>
        </p>
        <div className={e.plays}>
          <button type="button" className={e.goFriend} onClick={() => go("online", sel.id)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="8" cy="9" r="3" />
              <circle cx="16" cy="9" r="3" />
              <path d="M3 19q5-6 10 0M11 19q5-6 10 0" />
            </svg>
            {ua.playFriend}
          </button>
          <button type="button" className={e.goSolo} onClick={() => go("solo", sel.id)}>
            {x.playSolo}
          </button>
        </div>
        <p className={e.cfNote}>
          <span className={e.soloLine}>{x.soloBlurb} · </span>
          <button type="button" className={e.linkBtn} onClick={() => go("online", sel.id)}>
            {ua.joinLink}
          </button>
        </p>
        {toast && !st && <p className={e.soft}>{toast.t}</p>}
      </div>
    </div>
  );

  const next = CASES[(CASES.findIndex((k) => k.id === c.id) + 1) % CASES.length];
  const end = st?.done ? (
    <div className={`${e.end} ${e[`end_${c.id}`] ?? ""}`}>
      <span className={e.stamp}>{x.closed}</span>
      <h2 className={e.h2}>{x.cases[c.id]?.name}</h2>
      {x.ticketLine && <p className={e.admit}>{x.ticketLine}</p>}
      <p className={e.lead}>{x.escaped(fmt(finalMs(st)))}</p>
      {penaltyMs(st) > 0 && (
        <p className={e.soft}>{x.penaltyLine(hintsUsed(st), fmt(penaltyMs(st)))}</p>
      )}
      {st.rec && (
        <p className={e.boardNote}>
          {st.rec === "on" ? x.boardOn : st.rec === "again" ? x.boardAgain : x.boardGuest}
        </p>
      )}
      <div className={e.stars} aria-label={`${starsOf(st)} / 3`}>
        {[0, 1, 2].map((k) => (
          <span key={k} className={k < starsOf(st) ? e.starOn : ""}>
            ★
          </span>
        ))}
      </div>
      <div className={e.pair}>
        {(solo ? [0] : [0, 1]).map((k) => (
          <span key={k} className={e.who}>
            <span className={e.av} style={{ background: SEAT_COLORS[k] }}>
              {(nameOf(k).trim()[0] ?? "?").toUpperCase()}
            </span>
            {nameOf(k)}
            <small>{solo ? x.soloName : x.cases[c.id]?.rooms[k]}</small>
          </span>
        ))}
      </div>
      <dl className={e.stats}>
        <div>
          <dt>{x.statTime}</dt>
          <dd>{fmt(finalMs(st))}</dd>
        </div>
        <div>
          <dt>{x.statHints}</dt>
          <dd>{hintsUsed(st)}</dd>
        </div>
        <div>
          <dt>{x.statTries}</dt>
          <dd>{wrongTries(st)}</dd>
        </div>
      </dl>
      <div className={e.row}>
        <button
          type="button"
          className={`${e.go} ${e.nextGo}`}
          onClick={() => {
            setPicked(next.id);
            send({ k: "new", c: next.id });
          }}
        >
          <span>{x.nextCase} →</span>
          <small>{x.cases[next.id]?.name}</small>
        </button>
        <button
          type="button"
          className={`${e.btn} ${e.btnAlt}`}
          onClick={() => send({ k: "new", c: st.c })}
        >
          {x.again}
        </button>
        <button
          type="button"
          className={`${e.btn} ${e.btnAlt}`}
          onClick={() => {
            const text = x.shareText(fmt(finalMs(st)));
            if (navigator.share)
              void navigator
                .share({ text, url: location.href.split("?")[0] })
                .catch(() => undefined);
            else
              void navigator.clipboard?.writeText(
                `${text} ${location.href.split("?")[0]}`,
              );
          }}
        >
          {x.share}
        </button>
      </div>
    </div>
  ) : null;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // the page's full screen (PlayerFrame puts `gl-full` on <html>): then the room covers everything, with only its own exit button;
  // otherwise it plays inside the page like any other game. The same button enters and leaves (also on iPhones, which have no
  // browser full screen); the app is always full screen, so it gets no button.
  const [isFull, setIsFull] = useState(false);
  const [inApp, setInApp] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const on = () => setIsFull(html.classList.contains("gl-full"));
    on();
    setInApp(html.hasAttribute("data-app"));
    const mo = new MutationObserver(on);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  const toggleFull = () =>
    window.dispatchEvent(new Event(isFull ? "gl-want-exit" : "gl-want-full"));
  const tune = TUNE[locale][c.id];
  const playingNow = !!(atTable && st && !st.done);
  const fullBtn = !inApp && (
    <button
      type="button"
      className={e.gBtn}
      onClick={toggleFull}
      aria-label={isFull ? x.fullOff : x.fullOn}
      title={isFull ? x.fullOff : x.fullOn}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d={isFull ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
  // the game's own buttons, floating over the picture (no bar): sound, the full-screen eye, full screen
  const tools = (
    <div className={`${e.glass} ${e.tools}`}>
      <AudioMenu locale={locale} className={e.gBtn} track={tune} />
      {/* the full-screen eye hides the page's own bar; a case being played covers it anyway */}
      {!playingNow && <DndEye locale={locale} className={e.gBtn} />}
      {fullBtn}
    </div>
  );
  const switchTo = (r: 0 | 1) => {
    if (r === me) return;
    vel.sfx.pick();
    setHeld(null);
    setSheet(null);
    setRoom(r);
  };
  const swapIcon = (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 7h12l-3-3M17 17H5l3 3" />
    </svg>
  );
  const leave = () => {
    if (!window.confirm(x.leaveSure)) return;
    table.leave();
    setMode("files");
    setSheet(null);
    setHeld(null);
    if (isFull) window.dispatchEvent(new Event("gl-want-exit"));
  };
  const clock = st ? fmt((st.done || now) - st.t0 + penaltyMs(st)) : "";
  const hudTop = st && (
    <div className={e.hudTop}>
      <div className={e.glass}>
        <button type="button" className={e.gBtn} onClick={leave} aria-label={x.leave} title={x.leave}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 4H6v16h8M10 12h10M17 8l4 4-4 4" />
          </svg>
        </button>
      </div>
      {solo ? (
        <>
          {/* computers: both rooms, the one you're in lit; phones: one button to the other room */}
          <div className={`${e.glass} ${e.rooms2}`} role="group" aria-label={x.youAreIn}>
            {([0, 1] as const).map((r) => (
              <button
                key={r}
                type="button"
                className={`${e.roomBtn} ${view?.room === r ? e.roomOn : ""}`}
                aria-pressed={view?.room === r}
                onClick={() => switchTo(r)}
              >
                {roomOf(r)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`${e.glass} ${e.roomSwap}`}
            onClick={() => switchTo(other)}
            aria-label={x.goTo(roomOf(other))}
            title={x.goTo(roomOf(other))}
          >
            {swapIcon}
            <span>{roomOf(other)}</span>
          </button>
        </>
      ) : (
        <>
          <span className={`${e.glass} ${e.roomChip}`}>
            <small>{x.youAreIn}</small>
            <strong>{roomName}</strong>
          </span>
          {/* your partner: tap to talk (the speaking tube) */}
          <button
            type="button"
            className={`${e.glass} ${e.partnerBtn}`}
            onClick={() => setSheet({ k: "chat" })}
            aria-label={`${x.chat} · ${x.partnerIn(nameOf(other), roomOf(other))}`}
            title={x.partnerIn(nameOf(other), roomOf(other))}
          >
            <span className={e.av} style={{ background: SEAT_COLORS[other] }}>
              {(nameOf(other).trim()[0] ?? "?").toUpperCase()}
              <span className={e.dot} />
            </span>
          </button>
        </>
      )}
      <span className={`${e.glass} ${e.timerPill}`} role="timer">
        {clock}
      </span>
    </div>
  );

  const playing = !!(atTable && st && !st.done);
  const covering = playing && isFull;
  // full screen outside a case (case files, the friend screen, end card): the root takes the whole stage; with
  // `data-gl-whole` the shell no longer shrinks it to fit, which left it narrow and off-centre with a band beside it
  const fullH = useFullHeight(stage, isFull && !covering);
  useEffect(() => {
    if (!covering) return;
    const b = document.body.style;
    const was = b.overflow;
    b.overflow = "hidden";
    return () => {
      b.overflow = was;
    };
  }, [covering]);
  useEffect(() => {
    if (!playing) setTipsOn(false);
  }, [playing]);
  const stageEl = playing && (
    <div
      className={`${e.vars} ${e.stage} ${covering ? e.cover : e.inline} ${view && !view.pano ? e.closeView : ""}`}
      data-case={c.id}
      data-online={!solo || undefined}
      style={vel.style as CSSProperties}
    >
      <div className={e.stageMain}>{scene}</div>
      {hudTop}
      <div className={e.hudRight}>{tools}</div>
      {tips}
      <div className={e.hudBottom}>
        {caption}
        {finalReady && sheet?.k !== "final" && (
          <button type="button" className={e.finalBar} onClick={() => setSheet({ k: "final" })}>
            {x.finalTitle} · {x.turnHandle}
          </button>
        )}
        <div className={e.dock}>
          <div className={e.glass}>{bar}</div>
          <button
            type="button"
            className={`${e.hopsBtn} ${tipsOn ? e.hopsOn : ""}`}
            onClick={() => setTipsOn((v) => !v)}
            aria-expanded={tipsOn}
            aria-label={x.hints}
          >
            <HopFace mood="think" size={56} />
            <span className={e.hopsLabel}>{x.hints}</span>
          </button>
        </div>
      </div>
      {sheet && (
        <div className={e.sheetWrap} onClick={() => setSheet(null)}>
          <div className={e.sheet} onClick={(ev) => ev.stopPropagation()} role="dialog" aria-modal="true">
            <button type="button" className={e.close} onClick={() => setSheet(null)} aria-label={x.back}>
              ×
            </button>
            {sheetBody()}
          </div>
        </div>
      )}
    </div>
  );

  /* ---------------- Play with a friend: two doors, one case ---------------- */
  const v0 = table.view;
  const ownWaiting =
    table.phase === "waiting" && !table.isQuick && !!table.code && (!v0 || hostOf(v0) === v0.you);
  const friendScreen = online && !st && ownInvite && !table.problem && (table.phase === "idle" || table.phase === "searching" || ownWaiting);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(table.inviteUrl ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the code is on screen to read out */
    }
  };
  const shareLink = async () => {
    if (!table.inviteUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ text: ow.shareText, url: table.inviteUrl });
        return;
      } catch {
        /* closed the sheet: copy instead */
      }
    }
    await copyLink();
  };
  const toFiles = () => {
    if (atTable) table.leave();
    setOwnInvite(false);
    setMode("files");
    setSheet(null);
    setHeld(null);
  };
  const joinTyped = () => {
    const code = typedCode.replace(/[\s-]/g, "").toUpperCase();
    if (!validCode(code)) return setBadCode(true);
    setBadCode(false);
    setOwnInvite(false);
    table.leave();
    void table.join(code, { anyGame: true });
  };
  const selName = x0.cases[c.id]?.name ?? "";
  const friend = friendScreen && (
    <div className={e.fr}>
      <img className={e.frPic} src={c.cover} alt="" />
      <button type="button" className={`${e.glass} ${e.frBack}`} onClick={toFiles} aria-label={x.caseFiles} title={x.caseFiles}>
        <span className={e.gBtn}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </span>
      </button>
      {tools}
      <div className={e.frBody}>
        <div className={e.frHead}>
          <span className={e.kick}>
            No. {CASES.findIndex((k) => k.id === c.id) + 1} · {selName}
            {c.hard ? ` · ${x.hard}` : ""}
          </span>
          <h2 className={e.frTitle}>{ua.twoDoors}</h2>
          <p className={e.frLead}>{ua.sendBody}</p>
        </div>
        <div className={e.doors}>
          <div className={e.door}>
            <span className={e.doorAv} style={{ background: SEAT_COLORS[0] }}>
              {(round.nameOf(0) || x.you).trim()[0]?.toUpperCase()}
            </span>
            <strong>{x.you}</strong>
            <small>{roomOf(0)}</small>
          </div>
          <div className={e.doorMid}>
            <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="5" y="10" width="14" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            <span>{ua.opensForTwo}</span>
          </div>
          <div className={`${e.door} ${e.doorWait}`}>
            <span className={e.doorAv}>?</span>
            <strong>{table.code ? ow.waitingFriend : ow.creating}</strong>
            <small>{roomOf(1)}</small>
          </div>
        </div>
        <div className={e.ticket}>
          <span className={e.ticketCode}>
            <small>{ow.codeLabel}</small>
            <b aria-label={table.code ? table.code.split("").join(" ") : ow.creating}>{table.code ? showCode(table.code) : "··· ···"}</b>
          </span>
          <span className={e.ticketCut} aria-hidden="true" />
          <span className={e.ticketUrl}>{table.inviteUrl ? table.inviteUrl.replace(/^https?:\/\//, "") : ""}</span>
          <span className={e.ticketBtns}>
            <button type="button" className={e.ticketCopy} disabled={!table.code} onClick={() => void copyLink()}>
              {copied ? ow.copied : ow.copy}
            </button>
            <button type="button" className={e.ticketShare} disabled={!table.code} onClick={() => void shareLink()}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
              </svg>
              {ow.share}
            </button>
          </span>
        </div>
        <form
          className={e.joinForm}
          onSubmit={(ev) => {
            ev.preventDefault();
            joinTyped();
          }}
        >
          <label htmlFor="er-code">{ua.joining}</label>
          <span className={e.joinRow}>
            <input
              id="er-code"
              value={typedCode}
              onChange={(ev) => {
                setTypedCode(ev.target.value);
                setBadCode(false);
              }}
              placeholder={ua.theirCode}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={8}
              aria-invalid={badCode || undefined}
            />
            <button type="submit">{ow.join}</button>
          </span>
          {badCode && <span className={e.joinBad} role="alert">{ow.badCode}</span>}
        </form>
      </div>
    </div>
  );

  return (
    <GameShell
      locale={locale}
      scene="escaperoom"
      modes={[
        { id: "files", label: x.caseFiles },
        ...(onlineMode(table, embedded, "online", o.online) as {
          id: string;
          label: string;
        }[]),
      ]}
      mode={mode}
      onMode={(m) => {
        if (atTable && m !== mode) table.leave();
        if (m === "online") table.setProblem(null);
        setOwnInvite(false);
        setMode(m as Mode);
        setSheet(null);
        setHeld(null);
      }}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={null}
      help={x.tagline}
      teach={null}
      together
      edge
      noCoach
      hideModes
      hopInside
      noAudio
      look={`${vel.look} ${e.look}`}
      lookStyle={vel.style}
      overlay={
        solo && !st ? (
          <div className={`${e.vars} ${e.opening}`} role="status">
            <p>{table.problem ? x.needOnline : x.opening}</p>
            {table.problem && (
              <button type="button" className={e.btn} onClick={() => setMode("files")}>
                {x.caseFiles}
              </button>
            )}
          </div>
        ) : online && !st && !friendScreen ? (
          <OnlineOverlay
            table={table}
            locale={locale}
            game="escaperoom"
            intro={x.steps[0]}
            look={velvetCss.online}
            preset={{ case: picked }}
          />
        ) : undefined
      }
      below={
        online && table.phase === "live" ? (
          <OnlineBar
            table={table}
            locale={locale}
            colors={SEAT_COLORS}
            showTurn={false}
            coop
            ownChat
          />
        ) : undefined
      }
    >
      {/* no bar: the case files, the friend screen and the end card float their own buttons over the picture */}
      <div
        className={`${e.vars} ${e.root}`}
        ref={stage}
        data-gl-whole={(isFull && !covering) || undefined}
        style={isFull && !covering && fullH ? { height: fullH } : undefined}
      >
        {playing ? (
          covering ? (
            <div className={e.playing} />
          ) : (
            stageEl
          )
        ) : st?.done && atTable ? (
          <div className={e.endWrap}>
            <button type="button" className={`${e.glass} ${e.frBack}`} onClick={toFiles} aria-label={x.caseFiles} title={x.caseFiles}>
              <span className={e.gBtn}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </span>
            </button>
            {tools}
            {end}
          </div>
        ) : friend ? (
          friend
        ) : (
          <>
            {files}
            {tools}
          </>
        )}
      </div>
      {mounted && covering && stageEl && createPortal(stageEl, document.body)}
      <Particles ref={particles} />
    </GameShell>
  );
}

/* ---------------- a lock ---------------- */
function LockPad({
  lock,
  x,
  restUntil,
  letters,
  onTry,
  shake,
}: {
  lock: LockDef;
  x: ReturnType<typeof erStrings>;
  /** hard cases: the lock rests until then (this page's clock), after too many wrong codes */
  restUntil: number;
  letters: Record<string, string>;
  onTry: (v: string) => void;
  shake: number;
}) {
  const [tick, setTick] = useState(() => Date.now());
  useEffect(() => {
    if (restUntil <= Date.now()) return;
    const id = setInterval(() => setTick(Date.now()), 250);
    return () => clearInterval(id);
  }, [restUntil]);
  const resting = Math.max(0, Math.ceil((restUntil - tick) / 1000));
  const len = lock.answer.replace(":", "").length;
  const [dig, setDig] = useState<number[]>(() =>
    Array(lock.kind === "digits" || lock.kind === "symbols" ? len : 0).fill(0),
  );
  const [hh, setHh] = useState(12);
  const [mm, setMm] = useState(0);
  const [seq, setSeq] = useState<string[]>([]);
  const [lev, setLev] = useState<boolean[]>(() =>
    Array(lock.kind === "levers" ? len : 0).fill(false),
  );
  const spin = (k: number, d: number) =>
    setDig(dig.map((v, i) => (i === k ? (v + d + 10) % 10 : v)));
  let body: React.ReactNode = null;
  let value = "";
  if (lock.kind === "digits" || lock.kind === "symbols") {
    value = dig.join("");
    body = (
      <div className={e.dials}>
        {dig.map((v, k) => (
          <div key={k} className={e.dial}>
            {lock.kind === "symbols" && (
              <span className={e.mark}>{SYM[lock.marks?.[k] ?? ""] ?? ""}</span>
            )}
            <button type="button" onClick={() => spin(k, 1)} aria-label="+1">
              ▲
            </button>
            <span className={e.digit}>{v}</span>
            <button type="button" onClick={() => spin(k, -1)} aria-label="−1">
              ▼
            </button>
          </div>
        ))}
      </div>
    );
  } else if (lock.kind === "clock") {
    value = `${hh}:${String(mm).padStart(2, "0")}`;
    const ha = ((hh % 12) + mm / 60) * 30;
    const ma = mm * 6;
    body = (
      <div className={e.clockWrap}>
        <svg viewBox="-110 -110 220 220" className={e.clock} aria-label={value}>
          <circle r="104" className={e.clockRim} />
          <circle r="94" className={e.clockFace} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <text
                key={i}
                x={Math.sin(a) * 74}
                y={-Math.cos(a) * 74 + 7}
                textAnchor="middle"
                className={e.clockNum}
              >
                {
                  [
                    "XII",
                    "I",
                    "II",
                    "III",
                    "IIII",
                    "V",
                    "VI",
                    "VII",
                    "VIII",
                    "IX",
                    "X",
                    "XI",
                  ][i]
                }
              </text>
            );
          })}
          <line
            x1="0"
            y1="0"
            x2={Math.sin((ha * Math.PI) / 180) * 46}
            y2={-Math.cos((ha * Math.PI) / 180) * 46}
            className={e.handH}
          />
          <line
            x1="0"
            y1="0"
            x2={Math.sin((ma * Math.PI) / 180) * 72}
            y2={-Math.cos((ma * Math.PI) / 180) * 72}
            className={e.handM}
          />
          <circle r="6" className={e.pin} />
        </svg>
        <div className={e.clockBtns}>
          <span>
            <button
              type="button"
              onClick={() => setHh(((hh + 10) % 12) + 1)}
              aria-label="−1 h"
            >
              −
            </button>
            <b>h</b>
            <button
              type="button"
              onClick={() => setHh((hh % 12) + 1)}
              aria-label="+1 h"
            >
              +
            </button>
          </span>
          <span>
            <button
              type="button"
              onClick={() => setMm((mm + 55) % 60)}
              aria-label="−5 min"
            >
              −
            </button>
            <b>min</b>
            <button
              type="button"
              onClick={() => setMm((mm + 5) % 60)}
              aria-label="+5 min"
            >
              +
            </button>
          </span>
        </div>
      </div>
    );
  } else if (lock.kind === "compass") {
    value = seq.join("");
    body = (
      <div className={e.compass}>
        <div className={e.seq}>
          {Array.from({ length: len }, (_, k) => (
            <span key={k}>{seq[k] ? ARROW[seq[k]] : "·"}</span>
          ))}
        </div>
        <div className={e.rose}>
          {(["N", "E", "S", "W"] as const).map((d) => (
            <button
              key={d}
              type="button"
              className={e[`r${d}`]}
              onClick={() => seq.length < len && setSeq([...seq, d])}
            >
              {letters[d]} <small>{ARROW[d]}</small>
            </button>
          ))}
        </div>
        <button type="button" className={e.small} onClick={() => setSeq([])}>
          {x.clear}
        </button>
      </div>
    );
  } else if (lock.kind === "levers") {
    value = lev.map((u) => (u ? "U" : "D")).join("");
    body = (
      <div className={e.levers}>
        {lev.map((u, k) => (
          <button
            key={k}
            type="button"
            className={`${e.lever} ${u ? e.leverUp : ""}`}
            onClick={() => setLev(lev.map((v, i) => (i === k ? !v : v)))}
            aria-pressed={u}
          >
            <span className={e.knob} />
            <small>{u ? x.up : x.down}</small>
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className={`${e.col} ${e.center} ${shake ? e.shake : ""}`}>
      <span className={e.kick}>{x.lockNames[lock.id]}</span>
      <h3 className={e.h3}>{x.lockTitle[lock.kind]}</h3>
      {body}
      {resting > 0 && (
        <p className={e.rest} role="status">
          {x.resting(resting)}
        </p>
      )}
      <button
        type="button"
        className={e.go}
        onClick={() => onTry(value)}
        disabled={(lock.kind === "compass" && seq.length < len) || resting > 0}
      >
        {x.tryIt}
      </button>
    </div>
  );
}

/* ---------------- the speaking tube ---------------- */
function Chat({
  st,
  me,
  x,
  nameOf,
  typed,
  onPing,
  onTell,
  loc,
}: {
  st: ErState;
  me: number;
  x: ReturnType<typeof erStrings>;
  nameOf: (k: number) => string;
  /** The table's moderated chat; null at a quick-match table: strangers get no free text */
  typed: React.ReactNode | null;
  onPing: (p: number) => void;
  onTell: (d: string[]) => void;
  loc: Locale;
}) {
  const [code, setCode] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current?.scrollTo({ top: 1e6 });
  }, [st.chat.length]);
  return (
    <div className={e.col}>
      <h3 className={e.h3}>{x.chatTitle}</h3>
      {st.chat.length > 0 && (
      <div className={e.chatList} ref={list}>
        {st.chat.map((m, k) => (
          <p key={k} className={m.s === me ? e.mine : e.theirs}>
            <b>{nameOf(m.s)}</b> {"d" in m ? <span className={e.tellLine}>{msgText(m, x.pings, loc)}</span> : msgText(m, x.pings, loc)}
          </p>
        ))}
      </div>
      )}
      <div className={e.pings}>
        {x.pings.map((p, k) => (
          <button
            key={k}
            type="button"
            className={e.ping}
            onClick={() => onPing(k)}
          >
            {p}
          </button>
        ))}
      </div>
      <div className={e.tell} role="group" aria-label={x.tellTitle}>
        <div className={e.tellOut} aria-live="polite">
          <span>{code.length ? code.map((k) => tokenOf(k, loc)).join(" ") : x.tellTitle}</span>
          {code.length > 0 && (
            <button type="button" className={e.tellDel} aria-label={x.tellBack} onClick={() => setCode((c) => c.slice(0, -1))}>
              ⌫
            </button>
          )}
          <button
            type="button"
            className={e.small}
            disabled={!code.length}
            onClick={() => {
              onTell(code);
              setCode([]);
            }}
          >
            {x.send}
          </button>
        </div>
        <div className={e.tellKeys}>
          {TELL.map((k) => (
            <button
              key={k}
              type="button"
              className={e.tellKey}
              disabled={code.length >= TELL_MAX}
              onClick={() => setCode((c) => [...c, k])}
            >
              {tokenOf(k, loc)}
            </button>
          ))}
        </div>
      </div>
          {typed ?? <p className={e.soft}>{x.strangerNote}</p>}
    </div>
  );
}

/* ---------------- a still picture (close-ups), as big as fits, 3:4 ---------------- */
function Still({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [sz, setSz] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = box.current?.parentElement;
    if (!el) return;
    const fit = () => {
      const w = Math.min(el.clientWidth, (el.clientHeight * 3) / 4);
      setSz({ w, h: (w * 4) / 3 });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={box}
      className={e.still}
      style={sz ? { width: sz.w, height: sz.h } : undefined}
    >
      {children}
    </div>
  );
}
