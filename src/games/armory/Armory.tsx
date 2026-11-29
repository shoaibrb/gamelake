"use client";

/**
 * Armory Range (playtest, 29 Nov 2026): upgrade guns in the armory, clear the range in first person; the crew warns before it
 * fires. The game is a self-contained canvas page (`public/armory-range/`, its own HUD, armory, mission and end cards) shown
 * here edge to edge in a same-origin frame, like Scribble Scuffle. The frame asks for full screen (`{ armory: "full" }`) and
 * reports finished missions (`{ armory: "round", won, mission }`) for XP, recorded as practice while it's a playtest (no board).
 * The page tells it whether full screen is on (`{ armoryFull }`) so its own button shows enter or exit.
 */

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import { useCozy } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { armoryStrings } from "./strings";
import s from "./armory.module.css";

export function Armory({ locale }: { locale: Locale }) {
  const t = armoryStrings[locale];
  const ctl = useCozy();
  const frame = useRef<HTMLIFrameElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => setProfile(loadProfile()), []);

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { armory?: string; won?: boolean; mission?: number } | null;
      if (!d || typeof d !== "object") return;
      if (d.armory === "full") ctl.toggleFull();
      else if (d.armory === "round") {
        const p = loadProfile();
        recordGame(p, { won: !!d.won, score: 0, difficulty: "armory-solo", daily: null, practice: true });
        setProfile({ ...p });
      }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [ctl]);

  // the game's own full-screen button shows enter or exit
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ armoryFull: ctl.full }, location.origin);
  }, [ctl.full]);

  return (
    <GameShell
      locale={locale}
      scene="armory"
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
      mood="idle"
      quip=""
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={t.help}
    >
      <div {...ctl.rootProps} className={s.root}>
        {/* the page's full-screen exit goes here and stays hidden: the game's own button (and Escape) leave full screen */}
        <span data-player-tools className={s.tools} />
        <iframe
          ref={frame}
          className={s.frame}
          src="/armory-range/index.html"
          title={t.frame}
          allow="autoplay"
          onLoad={() => frame.current?.contentWindow?.postMessage({ armoryFull: ctl.full }, location.origin)}
        />
      </div>
    </GameShell>
  );
}
