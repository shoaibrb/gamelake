"use client";

import { cancelChallenge, challengeFriends, postChallenge, takeChallengeWish, takePostWish } from "@/lib/social";
import { useCallback, useEffect, useRef, useState } from "react";
import { ensureSession, getAccount } from "@/lib/account";
import { visitAct } from "@/lib/visit";
import type { Locale } from "@/lib/i18n";
import {
  hostOf,
  isTableGame as isTableGameId,
  soloTable,
  validCode,
  WAIT_FOR_PLAYER_S,
  LONG_WAIT_S,
  type ChatItem,
  type ChatNote,
  type ClientMsg,
  type ServerMsg,
  type TableGame,
  type TableOptions,
  type TableView,
} from "./tableProtocol";
import { noteTable, takeRematch } from "./recentTables";
import { showEmoteBubble } from "./emoteBubble";

/**
 * idle: not at a table · searching: asking the lobby · waiting: seated, nobody opposite yet
 * joining: opening a table from an invite link · live: both seats filled (playing or between rounds)
 */
export type TablePhase = "idle" | "searching" | "waiting" | "joining" | "live";
export type TableProblem = "full" | "started" | "gone" | "self" | "unavailable" | null;

/** What `useTable` tells the page-wide notices (`TableNotices` in SiteShell) through the `gl-table-note` window event. */
/** `cant`: a link or a typed code couldn't seat this page (`problem` says why); games whose start screen hides the online
 * card (the friend-code start screens) would otherwise drop the person back on it without a word. */
export type TableNote = { kind: "left" | "back" | "cant"; name: string; code: string; game: string; host: boolean; back: boolean; hat?: string; lv?: number; cc?: string; problem?: TableProblem };

let devId: string | null = null;
/** This page load's id (sent with every table connection): the same account opening its own invite elsewhere is told so. */
function dev(): string {
  if (!devId) devId = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join("");
  return devId;
}

let statusPromise: Promise<boolean> | null = null;
/** Whether the table server is set up on this site (checked once per page load). */
export function tablesOnline(): Promise<boolean> {
  statusPromise ??= fetch("/rt/status", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : { online: false }))
    .then((j: { online?: boolean }) => !!j.online)
    .catch(() => false);
  return statusPromise;
}

/** Longest a table request may take (the server gives up on a slow new table after 3 × 3.5 s, see functions/rt). */
const RT_TIMEOUT_MS = 12_000;

async function rt<T>(path: string, body: unknown): Promise<T> {
  const acc = (await ensureSession()) ?? getAccount();
  if (!acc) throw new Error("no_session");
  // never wait forever: a stalled request (19 Nov 2026) left players on "Looking for a player…" for good;
  // after RT_TIMEOUT_MS the caller shows "unavailable" and the player can press again
  const r = await fetch(`/rt/${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${acc.token}` },
    body: JSON.stringify(body),
    ...(typeof AbortSignal.timeout === "function" ? { signal: AbortSignal.timeout(RT_TIMEOUT_MS) } : {}),
  });
  if (!r.ok) throw new Error(`rt_${r.status}`);
  return r.json() as Promise<T>;
}

type Opts = {
  game: TableGame;
  locale: Locale;
  /** Quick match found nobody in time: the game should hand the seat to Hops. */
  onNoOpponent?: () => void;
  onEmote?: (seat: number, id: number) => void;
  /** A private reply from the table (e.g. how many letters are wrong, Word Guess marks). */
  onReply?: (d: unknown) => void;
  /** Live games: the table's tick messages (many a second; don't set React state on each). */
  onLive?: (d: unknown) => void;
};

export function useTable({ game, locale, onNoOpponent, onEmote, onReply, onLive }: Opts) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<TablePhase>("idle");
  const [view, setView] = useState<TableView | null>(null);
  const [problem, setProblem] = useState<TableProblem>(null);
  /** An invite link whose table has closed: who sent it (null = unknown, undefined = not that case). */
  const [closedInvite, setClosedInvite] = useState<{ host: string | null } | null>(null);
  const [connected, setConnected] = useState(true);
  const [code, setCode] = useState<string | null>(null);
  /** The options of the table being joined from a link or code, shown while joining (Chess: its time control). */
  const [joinOptions, setJoinOptions] = useState<TableOptions | null>(null);
  /** Seconds left before Hops sits in (quick match only). */
  const [waitLeft, setWaitLeft] = useState<number | null>(null);
  /** Quick match with Hops switched off: nobody came in time; the player picks what next. */
  const [waitedOut, setWaitedOut] = useState(false);
  /** Quick match with Hops on found nobody: Hops takes the seat (shown for a moment, then the game starts vs Hops). */
  const [hopsTook, setHopsTook] = useState(false);
  /** Together › Rematch: the people a pop-up went to for this table (shown while waiting for them). */
  const [asked, setAsked] = useState<{ name: string; hat: string }[] | null>(null);
  /** Private tables: the chat lines so far, and the last note about your own message (stopped, muted, reported). */
  const [chat, setChat] = useState<ChatItem[]>([]);
  const quickN = useRef(0);
  const [chatNote, setChatNote] = useState<{ n: ChatNote; at: number } | null>(null);
  /** Next connect asks the server not to use its 30 s cache of who you are (just signed up, to chat). */
  const fresh = useRef(false);
  /** Local clock minus server clock, so countdowns line up. */
  const skew = useRef(0);

  const ws = useRef<WebSocket | null>(null);
  const viewRef = useRef<TableView | null>(null);
  const codeRef = useRef<string | null>(null);
  const wanted = useRef(false); // true while we mean to stay at the table
  const retries = useRef(0);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const waitTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const quick = useRef(false);
  /**
   * The table this page is at, for the admin's player log (src/lib/visit.ts acts): when we made it (invites only),
   * whether we came by its link or code (and have sat down yet), how many other people we have seen at it, and
   * whether its socket has ever opened.
   */
  /** A guest's sign-up ask waiting for a moment between rounds. */
  const signupDue = useRef(false);
  const trail = useRef<{ code: string; made: number; joining: boolean; sat: boolean; seen: number; opened: boolean } | null>(null);
  /** Our open challenge (Friends › Post a challenge): when it comes off the list, and who may take it. */
  const [posted, setPostedState] = useState<{ until: number; scope: 0 | 1 } | null>(null);
  const postedRef = useRef<{ until: number; scope: 0 | 1 } | null>(null);
  const setPosted = useCallback((p: { until: number; scope: 0 | 1 } | null) => {
    postedRef.current = p;
    setPostedState(p);
  }, []);
  /** Our own new table is being made (Play a friend): the card says so instead of "looking for a player". */
  const [making, setMaking] = useState(false);
  const cb = useRef({ onNoOpponent, onEmote, onReply, onLive });
  cb.current = { onNoOpponent, onEmote, onReply, onLive };

  useEffect(() => {
    let off = false;
    void tablesOnline().then((ok) => !off && setAvailable(ok));
    return () => {
      off = true;
    };
  }, []);

  const stopWaitTimer = useCallback(() => {
    if (waitTimer.current) clearInterval(waitTimer.current);
    waitTimer.current = null;
    setWaitLeft(null);
  }, []);

  /** Leaving our own invite table before anyone came: say how long we waited (once per table). */
  const noteGaveUp = useCallback(() => {
    const tr = trail.current;
    if (tr && tr.made && !tr.seen) visitAct("gaveup", game, tr.code, String(Math.max(0, Math.round((Date.now() - tr.made) / 1000))));
    trail.current = null;
  }, [game]);

  const close = useCallback(() => {
    wanted.current = false;
    if (retryTimer.current) clearTimeout(retryTimer.current);
    const s = ws.current;
    ws.current = null;
    if (s && s.readyState <= WebSocket.OPEN) {
      try {
        if (s.readyState === WebSocket.OPEN) s.send(JSON.stringify({ t: "leave" } satisfies ClientMsg));
        s.close(1000, "bye");
      } catch {
        /* gone already */
      }
    }
  }, []);

  const reset = useCallback(() => {
    noteGaveUp();
    close();
    // leaving a posted challenge's table takes it off the list too
    if (postedRef.current) void cancelChallenge().catch(() => null);
    postedRef.current = null;
    setPosted(null);
    stopWaitTimer();
    setWaitedOut(false);
    codeRef.current = null;
    setCode(null);
    setView(null);
    setAsked(null);
    setChat([]);
    setChatNote(null);
    setPhase("idle");
    setConnected(true);
    // drop ?table= from the address so a refresh doesn't rejoin
    const u = new URL(window.location.href);
    if (u.searchParams.has("table")) {
      u.searchParams.delete("table");
      window.history.replaceState(null, "", u.toString());
    }
  }, [close, noteGaveUp, setPosted, stopWaitTimer]);

  const connect = useCallback(
    (c: string) => {
      const acc = getAccount();
      if (!acc) return;
      codeRef.current = c;
      setCode(c);
      wanted.current = true;
      const proto = location.protocol === "https:" ? "wss" : "ws";
      const extra = fresh.current ? "&fresh=1" : "";
      fresh.current = false;
      const s = new WebSocket(`${proto}://${location.host}/rt/table/${c}?d=${dev()}&l=${locale}${extra}`, ["gl", acc.token]);
      ws.current = s;
      let ping: ReturnType<typeof setInterval> | null = null;
      s.onopen = () => {
        if (trail.current?.code === c) trail.current.opened = true;
        retries.current = 0;
        setConnected(true);
        ping = setInterval(() => s.readyState === WebSocket.OPEN && s.send("ping"), 25000);
      };
      s.onmessage = (e) => {
        if (e.data === "pong") return;
        let m: ServerMsg;
        try {
          m = JSON.parse(e.data as string) as ServerMsg;
        } catch {
          return;
        }
        if (m.t === "live") {
          cb.current.onLive?.(m.d);
          return;
        }
        if (m.t === "state") {
          const tr = trail.current;
          if (tr && tr.code === c) {
            // we got in from a link or code: the friend sat down
            if (tr.joining && !tr.sat) {
              tr.sat = true;
              visitAct("join", game, c);
            }
            // someone else sat down at our invite table: how long after we made it
            const people = m.view.seats.filter((x, i) => x && !x.bot && i !== m.view.you).length;
            if (tr.made && people > tr.seen) visitAct("friend", game, c, String(Math.max(0, Math.round((Date.now() - tr.made) / 1000))));
            tr.seen = Math.max(tr.seen, people);
          }
          skew.current = Date.now() - m.view.now;
          // a guest's first finished online round of the visit: ask them to keep it (TableNotices draws the card)
          const was = viewRef.current;
          if (m.view.status === "over" && was?.status === "playing" && !getAccount()?.user.username) {
            try {
              if (!sessionStorage.getItem("gl-signup-later") && !sessionStorage.getItem("gl-ol-signup")) {
                sessionStorage.setItem("gl-ol-signup", "1");
                signupDue.current = true;
              }
            } catch {
              /* storage off */
            }
          }
          // the sheet waits for a moment between rounds: shown over a new round it covered the game (29 Nov 2026,
          // Scribble Scuffle: a quick rematch opened it over the drawing time and every stroke went to its backdrop)
          // (and only while that same table still shows its end: after New opponent or Play again the next table's
          // match started under it, 4 Dec 2026 Air Hockey; it waits for the end of that one instead)
          if (signupDue.current && m.view.status === "over" && was?.status === "playing") {
            const endedAt = m.view.code;
            setTimeout(() => {
              const now = viewRef.current;
              if (!signupDue.current || !now || now.code !== endedAt || now.status !== "over") return;
              signupDue.current = false;
              window.dispatchEvent(new Event("gl-online-signup"));
            }, 2500);
          }
          viewRef.current = m.view;
          setView(m.view);
          if (m.view.status !== "waiting") noteTable(m.view);
          if (m.view.status !== "waiting") {
            stopWaitTimer();
            setPhase("live");
          } else setPhase("waiting");
        } else if (m.t === "emote") {
          // games that draw emotes themselves pass onEmote; every other game gets the shared bubble
          if (cb.current.onEmote) cb.current.onEmote(m.seat, m.id);
          else {
            const v = viewRef.current;
            showEmoteBubble(m.id, v?.seats[m.seat]?.name ?? "", !!v && m.seat === v.you);
          }
        }
        else if (m.t === "quick") {
          // a quick line (io games): into the chat list as a local line; each page shows it in its own language
          const v = viewRef.current;
          const item: ChatItem = { id: -(quickN.current += 1), seat: m.seat, name: v?.seats[m.seat]?.name ?? "", text: "", at: Date.now(), q: m.q };
          setChat((x) => [...x, item].slice(-60));
        }
        else if (m.t === "reply") cb.current.onReply?.(m.d);
        else if (m.t === "chat") setChat((x) => (x.some((y) => y.id === m.m.id) ? x : [...x, m.m].slice(-60)));
        else if (m.t === "chatlog") setChat((x) => {
          const seen = new Set(x.map((y) => y.id));
          return [...x, ...m.items.filter((y) => !seen.has(y.id))].sort((a, b) => a.id - b.id).slice(-60);
        });
        else if (m.t === "chatnote") setChatNote({ n: m.n, at: Date.now() });
        else if (m.t === "left" || m.t === "back") {
          const v = viewRef.current;
          // their seat, for the avatar, flag and level on the pop-up
          const seat = v?.seats.find((x) => x?.name === m.name) ?? undefined;
          const note: TableNote = {
            kind: m.t,
            name: m.name,
            hat: seat?.hat,
            lv: seat?.level,
            cc: seat?.cc,
            code: c,
            game,
            host: !!v && hostOf(v) === v.you,
            back: m.t === "left" && m.back === "code",
          };
          window.dispatchEvent(new CustomEvent<TableNote>("gl-table-note", { detail: note }));
        } else if (m.t === "error") {
          if (trail.current?.code === c && trail.current.joining && !trail.current.sat) {
            visitAct("jfail", game, c, m.error === "full" || m.error === "started" || m.error === "self" ? m.error : "gone");
          }
          wanted.current = false;
          setProblem(m.error === "full" || m.error === "started" || m.error === "self" ? m.error : "gone");
          reset();
        }
      };
      s.onclose = (e) => {
        if (ping) clearInterval(ping);
        // a friend's link whose table we couldn't even connect to (said once; the page keeps trying)
        const tr = trail.current;
        if (tr && tr.code === c && tr.joining && !tr.opened && !tr.sat && e.code !== 1000 && e.code < 4000) {
          tr.opened = true;
          visitAct("jfail", game, c, "socket");
        }
        // 4003: the seat moved to another tab or device; this page stops trying to get it back
        if (e.code === 4003 && ws.current === s) wanted.current = false;
        if (ws.current !== s || !wanted.current || e.code === 1000 || e.code >= 4000) return;
        // dropped: try again with back-off while the table holds the seat
        setConnected(false);
        const delay = Math.min(8000, 600 * 2 ** retries.current++);
        retryTimer.current = setTimeout(() => {
          if (wanted.current && codeRef.current) connect(codeRef.current);
        }, delay);
      };
    },
    [game, locale, reset, stopWaitTimer],
  );

  const sitDown = useCallback(
    async (path: "match" | "new", size?: number, options?: TableOptions, realOnly = false, ready = false) => {
      setProblem(null);
      setWaitedOut(false);
      setPhase("searching");
      setMaking(path === "new");
      try {
        const r = await rt<{ code: string; host?: boolean }>(path, { game, locale, size, ...(options ? { options } : {}), ...(realOnly ? { wait: LONG_WAIT_S } : {}) });
        quick.current = path === "match";
        // a table for one (Escape Room solo) invites nobody
        const alone = path === "new" && soloTable(game, true, options);
        // a table a start card made ready on its own (PairStart) counts as an invite only once it's sent (`noteInvite`)
        // a posted open challenge says so ("post"), so Admin › Online tables can tell it from a friend's invite
        const post = path === "new" && !alone ? takePostWish(game) : null;
        if (!alone && !ready) visitAct(path === "match" ? "quick" : "invite", game, r.code, post ? "post" : "");
        noteGaveUp();
        trail.current = { code: r.code, made: path === "new" && !alone && !ready ? Date.now() : 0, joining: false, sat: true, seen: 0, opened: false };
        connect(r.code);
        if (path === "new" && !alone) {
          // Friends › Post a challenge: this table goes on the open challenges list; a friend row's Challenge: they get a pop-up
          if (post)
            void postChallenge(r.code, post.scope)
              .then((x) => x.until && setPosted({ until: x.until, scope: post.scope }))
              .catch(() => null);
          const dare = takeChallengeWish(game);
          if (dare) {
            setAsked([{ name: dare.name, hat: "" }]);
            void challengeFriends(r.code, [dare.to]).catch(() => setAsked(null));
          }
          const ask = takeRematch(game);
          if (ask) {
            visitAct("rematch", game, r.code);
            setAsked(ask.names.map((name, i) => ({ name, hat: ask.hats?.[i] ?? "" })));
            void rt("ping", { kind: "rematch", code: r.code, to: ask.to, many: ask.to.length > 1 }).catch(() => setAsked(null));
          }
          const u = new URL(window.location.href);
          u.searchParams.set("table", r.code);
          window.history.replaceState(null, "", u.toString());
        }
        if (path === "match") {
          let left = realOnly ? LONG_WAIT_S : WAIT_FOR_PLAYER_S;
          setWaitLeft(left);
          waitTimer.current = setInterval(() => {
            left--;
            setWaitLeft(left);
            if (left <= 0) {
              stopWaitTimer();
              void rt("cancel", { game, locale, code: r.code }).catch(() => null);
              if (realOnly) {
                // Hops is switched off: don't hand the seat to Hops, ask instead
                setWaitLeft(null);
                setWaitedOut(true);
                return;
              }
              // say so before the game starts against Hops, so it doesn't look like nothing happened
              setWaitLeft(null);
              setHopsTook(true);
              if (!cb.current.onNoOpponent) {
                // no offline game against Hops (Bingo, Christmas Quiz): start this table with Hops in the empty seat
                const sock = ws.current;
                if (sock?.readyState === WebSocket.OPEN) {
                  sock.send(JSON.stringify({ t: "start" } satisfies ClientMsg));
                  setTimeout(() => setHopsTook(false), 2200);
                } else {
                  setHopsTook(false);
                  reset();
                  setProblem("unavailable");
                }
                return;
              }
              setTimeout(() => {
                setHopsTook(false);
                reset();
                cb.current.onNoOpponent?.();
              }, 2200);
            }
          }, 1000);
        }
      } catch {
        setProblem("unavailable");
        setPhase("idle");
      }
    },
    [connect, game, locale, noteGaveUp, reset, setPosted, stopWaitTimer],
  );

  /** `size`: a quick table for more than two (Ludo's Play looks for three others); fillers take the seats nobody comes for. */
  const quickMatch = useCallback((realOnly = false, size?: number, options?: TableOptions) => sitDown("match", size, options, realOnly), [sitDown]);
  /** After a real-players-only quick match found nobody: play Hops instead. */
  const playHopsInstead = useCallback(() => {
    setWaitedOut(false);
    reset();
    cb.current.onNoOpponent?.();
  }, [reset]);
  /** A private table for friends; `size` seats for games that allow more than two, and the host's options. */
  const invite = useCallback((size?: number, options?: TableOptions) => sitDown("new", size, options), [sitDown]);
  /** A private table made ready before anyone asked (the couples start card): no invite in the log until it's sent. */
  const ready = useCallback((size?: number, options?: TableOptions) => sitDown("new", size, options, false, true), [sitDown]);
  /** The ready table's link was copied or shared: now it's an invite. */
  const noteInvite = useCallback(() => {
    const tr = trail.current;
    if (!tr || tr.made) return;
    tr.made = Date.now();
    visitAct("invite", game, tr.code);
  }, [game]);

  /**
   * Open a table from an invite link (?table=CODE) or a typed code. Returns false if the code isn't for
   * this game; with `anyGame` (a typed code) it instead goes to that code's game through /t/<code>.
   */
  const join = useCallback(
    async (c: string, opts?: { anyGame?: boolean }) => {
      if (!validCode(c)) return false;
      setProblem(null);
      setPhase("joining");
      const by = new URL(window.location.href).searchParams.get("table") === c ? "link" : "code";
      let said = false;
      try {
        const info = await fetch(`/rt/info/${c}`, { cache: "no-store" }).then(
          (r) => r.json() as Promise<{ ok: boolean; closed?: boolean; game?: string; host?: string | null; options?: TableOptions }>,
        );
        if (!info.ok) {
          const g = info.game && isTableGameId(info.game) ? info.game : game;
          visitAct("open", g, c, by);
          visitAct("jfail", g, c, info.closed ? "closed" : "gone");
          said = true;
          setProblem("gone");
          reset();
          // an invite for this game that has closed since it was sent: the card names who sent it
          if (info.closed && info.game === game && !opts?.anyGame) setClosedInvite({ host: typeof info.host === "string" ? info.host : null });
          return false;
        }
        setClosedInvite(null);
        if (info.game !== game) {
          if (opts?.anyGame) {
            window.location.assign(`/t/${c}`);
            return true;
          }
          setPhase("idle");
          return false;
        }
        setJoinOptions(info.options && typeof info.options === "object" ? info.options : null);
        visitAct("open", game, c, by);
        said = true;
        await ensureSession();
        quick.current = false;
        noteGaveUp();
        trail.current = { code: c, made: 0, joining: true, sat: false, seen: 0, opened: false };
        connect(c);
        // a typed code: keep it in the address too, so a refresh comes back to the same table
        const u = new URL(window.location.href);
        if (u.searchParams.get("table") !== c) {
          u.searchParams.set("table", c);
          window.history.replaceState(null, "", u.toString());
        }
        return true;
      } catch {
        // the table server didn't answer (or this device couldn't get a session): our side
        if (!said) visitAct("open", game, c, by);
        visitAct("jfail", game, c, "unavailable");
        setProblem("unavailable");
        setPhase("idle");
        return false;
      }
    },
    [connect, game, noteGaveUp, reset],
  );

  /**
   * io games (GameMeta.dropIn): sit down in a running public room near you, or open one. The page plays it like any table;
   * a room that filled up between the list's answer and the join ("full") is retried with another room.
   */
  const room = useCallback(async () => {
    setProblem(null);
    setPhase("joining");
    try {
      const r = await rt<{ code: string }>("room", { game, locale });
      quick.current = true;
      visitAct("quick", game, r.code);
      noteGaveUp();
      trail.current = { code: r.code, made: 0, joining: false, sat: true, seen: 0, opened: false };
      connect(r.code);
      return true;
    } catch {
      setProblem("unavailable");
      setPhase("idle");
      return false;
    }
  }, [connect, game, locale, noteGaveUp]);

  const send = useCallback((m: ClientMsg) => {
    const s = ws.current;
    if (s?.readyState === WebSocket.OPEN) s.send(JSON.stringify(m));
  }, []);

  // leave politely when the page goes away; mid-round only drop the socket. A page that goes away mid-round is often
  // coming back (a reload, or the host tapping their own link in a chat: 26 Nov 2026 that ended a couple's round 20 s in):
  // the table holds the seat for AWAY_S and the same account walks back into it, so the partner's round goes on.
  useEffect(() => {
    const bye = (e: PageTransitionEvent) => {
      if (viewRef.current?.status !== "playing") {
        noteGaveUp();
        close();
        return;
      }
      if (retryTimer.current) clearTimeout(retryTimer.current);
      const s = ws.current;
      ws.current = null;
      // kept in the back/forward cache: reconnect when it's shown again (pageshow below)
      wanted.current = e.persisted;
      try {
        s?.close(1000, "away");
      } catch {
        /* gone already */
      }
    };
    const back = (e: PageTransitionEvent) => {
      if (!e.persisted || !wanted.current || !codeRef.current || ws.current) return;
      retries.current = 0;
      connect(codeRef.current);
    };
    window.addEventListener("pagehide", bye);
    window.addEventListener("pageshow", back);
    return () => {
      window.removeEventListener("pagehide", bye);
      window.removeEventListener("pageshow", back);
      close();
      if (waitTimer.current) clearInterval(waitTimer.current);
    };
  }, [close, connect, noteGaveUp]);

  // back on the page (a phone woke up, or the host came back from sending the link): reconnect now, not after the back-off
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState !== "visible" || !wanted.current || !codeRef.current) return;
      const s = ws.current;
      if (s && s.readyState <= WebSocket.OPEN) return;
      if (retryTimer.current) clearTimeout(retryTimer.current);
      retries.current = 0;
      connect(codeRef.current);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [connect]);

  /**
   * Play Hops while a posted challenge waits: the socket goes quietly (no "leave"), so the table keeps our seat and the
   * challenge stays listed; whoever takes it waits on "{host} stepped away" while we get a pop-up (RematchInbox) or a
   * notification to come back to /t/<code>.
   */
  const park = useCallback((hops = true) => {
    wanted.current = false;
    if (retryTimer.current) clearTimeout(retryTimer.current);
    const s = ws.current;
    ws.current = null;
    try {
      s?.close(1000, "park");
    } catch {
      /* gone already */
    }
    trail.current = null;
    codeRef.current = null;
    setCode(null);
    setView(null);
    setPhase("idle");
    // the challenge stays listed: only this page's note of it goes
    postedRef.current = null;
    setPostedState(null);
    const u = new URL(window.location.href);
    if (u.searchParams.has("table")) {
      u.searchParams.delete("table");
      window.history.replaceState(null, "", u.toString());
    }
    if (hops) cb.current.onNoOpponent?.();
  }, []);

  /** After signing up at the table: sit down again as the account (the table only lets accounts type). */
  const rejoin = useCallback(() => {
    const c = codeRef.current;
    if (!c) return;
    fresh.current = true;
    const old = ws.current;
    ws.current = null;
    try {
      old?.close(1000, "rejoin");
    } catch {
      /* gone already */
    }
    connect(c);
  }, [connect]);

  const clearableProblem = useCallback((p: TableProblem) => {
    setProblem(p);
    if (!p) setClosedInvite(null);
  }, []);

  // invites go through /t/<code>, whose link preview names the host and the game
  const inviteUrl = code ? `${window.location.origin}/t/${code}` : null;

  /** Server time converted to this device's clock. */
  const local = useCallback((serverMs: number) => serverMs + skew.current, []);

  return {
    available,
    phase,
    view,
    problem,
    setProblem: clearableProblem,
    /** Opened from an invite whose table has closed (see /t/<code>): who sent it. */
    closedInvite: problem === "gone" ? closedInvite : null,
    /** This game has a game against Hops to fall back on (`onNoOpponent`). */
    canHops: !!onNoOpponent,
    connected,
    waitLeft,
    waitedOut,
    hopsTook,
    playHopsInstead,
    isQuick: quick.current,
    creating: making && phase === "searching",
    inviteUrl,
    asked,
    /** Our open challenge while its table waits (Friends › Post a challenge), and Play Hops meanwhile. */
    posted: phase === "waiting" ? posted : null,
    park,
    /** The table's code, to read out or type in instead of sending the link. */
    code,
    quickMatch,
    room,
    invite,
    ready,
    noteInvite,
    join,
    leave: reset,
    send,
    /** Host: start a bigger table now, with Hops in the empty seats (or the next round without waiting). */
    start: (fill = true) => send(fill ? { t: "start" } : { t: "start", fill: false }),
    /** Host: hand the host role to the person in `seat`. */
    makeHost: (seat: number) => send({ t: "host", seat }),
    /** Host, between games at a private table: new options for the next round. */
    setOptions: (o: TableOptions) => send({ t: "options", o }),
    /** The options of the table being joined (before its first state arrives). */
    joinOptions,
    local,
    /** Private tables: chat lines, the note about your last message, and sending / reporting. */
    chat,
    chatNote,
    clearChatNote: () => setChatNote(null),
    sendChat: (text: string, team?: boolean) => send(team ? { t: "chat", text, team: true } : { t: "chat", text }),
    report: (seat: number, reason: string) => send({ t: "report", seat, reason }),
    rejoin,
  };
}

export type TableApi = ReturnType<typeof useTable>;
