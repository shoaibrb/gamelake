"use client";

/**
 * Scribble Scuffle (playtest, 28 Nov 2026): draw a fighter, it comes to life and fights on its own. The game is a
 * self-contained pencil-on-paper canvas page (`public/scribble-scuffle/`, its own HUD, start card and end card) shown here
 * edge to edge in a same-origin frame. The frame asks the page for full screen (`{ scribble: "full" }`) and reports finished
 * rounds (`{ scribble: "round", won }`) for XP.
 */

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import { useCozy } from "../shared/cozy/Cozy";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { scribbleStrings } from "./strings";
import s from "./scribble.module.css";

export function Scribble({ locale }: { locale: Locale }) {
  const t = scribbleStrings[locale];
  const ctl = useCozy();
  const frame = useRef<HTMLIFrameElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => setProfile(loadProfile()), []);

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { scribble?: string; won?: boolean } | null;
      if (!d || typeof d !== "object") return;
      if (d.scribble === "full") ctl.toggleFull();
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
          onLoad={() => frame.current?.contentWindow?.postMessage({ scribbleFull: ctl.full }, location.origin)}
        />
      </div>
    </GameShell>
  );
}
