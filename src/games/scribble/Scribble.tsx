"use client";

/**
 * Scribble Scuffle (playtest, 28 Nov 2026): draw a fighter, it comes to life and fights on its own. The game is a
 * self-contained pencil-on-paper canvas page (`public/scribble-scuffle/`, its own HUD, start card and end card) shown here
 * edge to edge in a same-origin frame. The frame asks the page for full screen (`{ scribble: "full" }`) and reports finished
 * rounds (`{ scribble: "round", won }`) for XP. Its stampbook (`{ scribble: "book", data }`) is kept on the player's account
 * (cloudSave, game "scribble"): the account's copy goes into the frame on load and after signing in, the frame puts both
 * together and sends the result back. A guest who opens the stampbook (`{ scribble: "bookOpen" }`) is asked to make a quick
 * account so it isn't lost with this browser ("Not now" holds for the session).
 *
 * Online (2–6, live plugin tables/src/plugins/scribble.ts): the frame's "invite a friend" (`{ scribble: "online" }`) opens the
 * online card here; once the table starts a round the frame is told its seat (`{ scribbleNet }`), the table's snapshots go in
 * as they come (`{ scribbleLive }`) and the frame's drawing and drops go out (`{ scribble: "net", d }`). The end card, rematch
 * and leaving are the site's own (useOnlineRound).
 */

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ACCOUNT_EVENT, getAccount } from "@/lib/account";
import { cloudReady, flushCloud, loadCloud, saveCloud } from "@/lib/cloudSave";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import { useUprightPhone } from "../shared/edgeFrame";
import { lockLandscape, TurnSideways } from "../shared/TurnSideways";
import { cozyEnd, useCozy } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import { addFontCss } from "../shared/fontLink";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import type { EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { scribbleStrings } from "./strings";
import s from "./scribble.module.css";

const SignUpSheet = lazy(() => import("@/components/SignUpSheet").then((m) => ({ default: m.SignUpSheet })));
const LATER = "gl-signup-later";

export function Scribble({ locale }: { locale: Locale }) {
  const t = scribbleStrings[locale];
  const ctl = useCozy();
  // phones play sideways only (Shoaib, 29 Nov 2026: upright was too cramped to draw and fight in)
  const upright = useUprightPhone();
  const frame = useRef<HTMLIFrameElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  const [ask, setAsk] = useState(false);
  const [online, setOnline] = useState(false);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.quip);

  useEffect(() => {
    setProfile(loadProfile());
    addFontCss("/scribble-scuffle/css/font.css");
  }, []);

  const post = useCallback((m: unknown) => frame.current?.contentWindow?.postMessage(m, location.origin), []);
  const table = useTable({ game: "scribble", locale, onLive: (d) => post({ scribbleLive: d }) });
  const sendRef = useRef(table.send);
  sendRef.current = table.send;
  const round = useOnlineRound({
    table,
    locale,
    game: "scribble",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd,
    say: (m, q) => {
      setMood(m);
      setQuip(q);
    },
    narrate: false,
  });
  const view = round.view;
  const endSkin = useMemo(() => cozyEnd({ kicker: t.title }), [t.title]);

  // the table started a round: the frame gets its seat and starts the drawing (a rematch is a new round)
  const seat = online && view && view.status === "playing" ? `${view.you}:${view.seats.length}:${view.round}` : "";
  const seated = useRef(false);
  useEffect(() => {
    if (seat && view) {
      seated.current = true;
      setEnd(null);
      post({ scribbleNet: { on: true, me: view.you, n: view.seats.length, round: view.round } });
    } else if (!online && seated.current) {
      seated.current = false;
      post({ scribbleNet: { on: false } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seat, online]);

  const leave = useCallback(() => {
    table.leave();
    setOnline(false);
    setEnd(null);
  }, [table]);
  const leaveRef = useRef(leave);
  leaveRef.current = leave;
  // the online card's × goes back to the game's own start screen
  useOnlineClose(leave);

  // an invite link (?table=CODE) or a Friends link (?play=…) opens online straight away
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setOnline(true);
      void table.join(code.toUpperCase());
    } else if (table.available && peekPlayLink()) setOnline(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // the account's stampbook into the frame (it merges with this browser's and sends the whole book back to keep)
  const pull = useCallback(async () => {
    if (!cloudReady()) return;
    const data = await loadCloud("scribble");
    frame.current?.contentWindow?.postMessage({ scribbleBook: data }, location.origin);
  }, []);

  useEffect(() => {
    let who = getAccount()?.user?.username ?? "";
    // `me` refreshes fire this too: only a new sign-in brings the account's book in again
    const signed = () => {
      const now = getAccount()?.user?.username ?? "";
      if (now && now !== who) void pull();
      who = now;
    };
    const hide = () => document.visibilityState === "hidden" && flushCloud("scribble");
    const gone = () => flushCloud("scribble");
    window.addEventListener(ACCOUNT_EVENT, signed);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", gone);
    return () => {
      window.removeEventListener(ACCOUNT_EVENT, signed);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", gone);
      flushCloud("scribble");
    };
  }, [pull]);

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { scribble?: string; won?: boolean; streak?: number; data?: unknown; d?: unknown } | null;
      if (!d || typeof d !== "object") return;
      if (d.scribble === "full") {
        if (!ctl.full && matchMedia("(pointer: coarse)").matches) lockLandscape();
        ctl.toggleFull();
      }
      else if (d.scribble === "online") {
        if (table.available === false) return;
        table.setProblem(null);
        setEnd(null);
        setOnline(true);
      } else if (d.scribble === "leave") {
        // the frame's Menu during an online round: leave the table (the frame goes back to its start screen)
        leaveRef.current();
      } else if (d.scribble === "net") {
        if (d.d && typeof d.d === "object") sendRef.current({ t: "live", d: d.d });
      }
      else if (d.scribble === "book") {
        if (d.data && typeof d.data === "object") saveCloud("scribble", d.data);
      } else if (d.scribble === "bookOpen") {
        let later = false;
        try {
          later = sessionStorage.getItem(LATER) === "1";
        } catch {
          /* storage blocked: ask anyway */
        }
        if (!cloudReady() && !later) setAsk(true);
      }
      else if (d.scribble === "round") {
        const p = loadProfile();
        // a ladder win carries the streak so far: that is the "Best win streak" board; losses and party rounds are XP only
        const streak = Math.floor(Number(d.streak) || 0);
        const onBoard = !!d.won && streak > 0 && streak <= 999;
        recordGame(p, { won: !!d.won, score: onBoard ? streak : 0, board: onBoard ? streak : undefined, difficulty: "scribble-solo", daily: null, practice: !onBoard });
        setProfile({ ...p });
      }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctl.toggleFull, ctl.full, table.available]);

  // an offline round waits while the turn card covers the game
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ scribbleHold: upright }, location.origin);
  }, [upright]);

  // tell the game whether the page is in full screen (its pencil button shows enter or exit)
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ scribbleFull: ctl.full }, location.origin);
  }, [ctl.full]);

  return (
    <GameShell
      locale={locale}
      scene="scribble"
      modes={[{ id: "play", label: t.title }]}
      mode="play"
      onMode={() => {}}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={online ? end : null}
      endSkin={endSkin}
      help={t.help}
      overlay={online && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="scribble" intro={t.online} look={cz.online} /> : undefined}
      below={online && table.phase === "live" ? <OnlineBar table={table} locale={locale} showTurn={false} /> : undefined}
    >
      <div {...ctl.rootProps} className={s.root}>
        {/* the page's full-screen exit goes here and stays hidden: the game's own pencil button (and Escape) leave full screen */}
        <span data-player-tools className={s.tools} />
        <iframe
          ref={frame}
          className={s.frame}
          src={locale === "en" ? "/scribble-scuffle/index.html" : `/scribble-scuffle/index.html?l=${locale}`}
          title={t.frame}
          allow="clipboard-write; autoplay"
          onLoad={() => {
            frame.current?.contentWindow?.postMessage({ scribbleFull: ctl.full }, location.origin);
            frame.current?.contentWindow?.postMessage({ scribbleHold: upright }, location.origin);
            void pull();
            // the frame came back (a reload) during a round: seat it again
            if (seat && view) post({ scribbleNet: { on: true, me: view.you, n: view.seats.length, round: view.round } });
          }}
        />
        {upright && (
          <TurnSideways
            locale={locale}
            name={t.title}
            waits={!online}
            look={{ bg: "#f6f1e4", ink: "#1f1a17", card: "#fffdf6", line: "#1d4ed8", font: '"Patrick Hand", "Comic Sans MS", cursive' }}
          />
        )}
        {ask && (
          <Suspense fallback={null}>
            <SignUpSheet
              locale={locale}
              open
              title={t.keepTitle}
              sub={t.keepSub}
              onClose={() => {
                try {
                  sessionStorage.setItem(LATER, "1");
                } catch {
                  /* nothing to keep */
                }
                setAsk(false);
              }}
              onDone={() => {
                setAsk(false);
                void pull();
              }}
            />
          </Suspense>
        )}
      </div>
    </GameShell>
  );
}
