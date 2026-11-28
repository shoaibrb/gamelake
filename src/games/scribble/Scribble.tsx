"use client";

/**
 * Scribble Scuffle (playtest, 28 Nov 2026): draw a fighter, it comes to life and fights on its own. The game is a
 * self-contained pencil-on-paper canvas page (`public/scribble-scuffle/`, its own HUD, start card and end card) shown here
 * edge to edge in a same-origin frame. The frame asks the page for full screen (`{ scribble: "full" }`) and reports finished
 * rounds (`{ scribble: "round", won }`) for XP. Its stampbook (`{ scribble: "book", data }`) is kept on the player's account
 * (cloudSave, game "scribble"): the account's copy goes into the frame on load and after signing in, the frame puts both
 * together and sends the result back. A guest who opens the stampbook (`{ scribble: "bookOpen" }`) is asked to make a quick
 * account so it isn't lost with this browser ("Not now" holds for the session).
 */

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ACCOUNT_EVENT, getAccount } from "@/lib/account";
import { cloudReady, flushCloud, loadCloud, saveCloud } from "@/lib/cloudSave";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import { useCozy } from "../shared/cozy/Cozy";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { scribbleStrings } from "./strings";
import s from "./scribble.module.css";

const SignUpSheet = lazy(() => import("@/components/SignUpSheet").then((m) => ({ default: m.SignUpSheet })));
const LATER = "gl-signup-later";

export function Scribble({ locale }: { locale: Locale }) {
  const t = scribbleStrings[locale];
  const ctl = useCozy();
  const frame = useRef<HTMLIFrameElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  const [ask, setAsk] = useState(false);

  useEffect(() => setProfile(loadProfile()), []);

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
      const d = e.data as { scribble?: string; won?: boolean; data?: unknown } | null;
      if (!d || typeof d !== "object") return;
      if (d.scribble === "full") ctl.toggleFull();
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
        recordGame(p, { won: !!d.won, score: d.won ? 200 : 0, difficulty: "scribble-solo", daily: null, practice: true });
        setProfile({ ...p });
      }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [ctl.toggleFull]);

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
      look={s.look}
      mood="idle"
      quip={t.quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={t.help}
    >
      <div {...ctl.rootProps} className={s.root}>
        {/* the page's full-screen exit goes here and stays hidden: the game's own pencil button (and Escape) leave full screen */}
        <span data-player-tools className={s.tools} />
        <iframe
          ref={frame}
          className={s.frame}
          src="/scribble-scuffle/index.html"
          title={t.frame}
          allow="clipboard-write; autoplay"
          onLoad={() => {
            frame.current?.contentWindow?.postMessage({ scribbleFull: ctl.full }, location.origin);
            void pull();
          }}
        />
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
