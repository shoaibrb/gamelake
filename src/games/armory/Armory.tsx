"use client";

/**
 * Armory Range (29 Nov 2026): upgrade guns in the armory, clear the range in first person; the crew warns before it fires.
 * The game is a self-contained canvas page (`public/armory-range/`, its own HUD, armory, mission and end cards, words in
 * js/l/<locale>.js) shown here edge to edge in a same-origin frame, like Scribble Scuffle. Messages:
 * - frame → page: `{ armory: "full" }` full screen, `{ armory: "round", won, mission }` a mission played (XP; a new mission
 *   cleared goes on the "missions cleared" board), `{ armory: "save", data }` the save, kept on the account (cloudSave),
 *   `{ armory: "challenge" }` the Challenge button, `{ armory: "duel", kills, heads, hp, done }` Challenge progress.
 * - page → frame: `{ armoryFull }`, `{ armoryOnline }` (show the Challenge button), `{ armorySave }` the account's copy
 *   (the frame keeps whichever is further), `{ armoryDuel: { seed } }` start the Challenge crew, `{ armoryDuelStop }`.
 * Challenge = race plugin tables/src/plugins/armory.ts (same crew and loaner gun for both, the table keeps the score).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ACCOUNT_EVENT, getAccount } from "@/lib/account";
import { cloudReady, flushCloud, loadCloud, saveCloud } from "@/lib/cloudSave";
import { GameShell, type EndCard } from "../shared/GameShell";
import { cozyEnd, useCozy } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import type { Mood } from "../shared/Mascot";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { OnlineOverlay, RaceCountdown, RaceStrip, useOnlineClose, useRaceClock } from "../shared/Online";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { peekPlayLink } from "../shared/playLink";
import { useEmbed } from "../shared/EmbedContext";
import { armoryStrings } from "./strings";
import s from "./armory.module.css";

export function Armory({ locale }: { locale: Locale }) {
  const t = armoryStrings[locale];
  const ctl = useCozy();
  const embedded = !!useEmbed();
  const frame = useRef<HTMLIFrameElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [race, setRace] = useState(false);
  const [raceEnd, setRaceEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);
  const toFrame = useCallback((m: object) => frame.current?.contentWindow?.postMessage(m, location.origin), []);

  useEffect(() => setProfile(loadProfile()), []);

  // ---- Challenge on GameLake's tables
  const table = useTable({ game: "armory", locale, onNoOpponent: () => stopRace() });
  useOnlineRound({ table, locale, game: "armory", active: race, profile, setProfile, setEnd: setRaceEnd, say });
  const clock = useRaceClock(table, race);
  const racePub = clock.race?.pub as { seed: number } | undefined;
  const started = useRef("");
  const stopRace = useCallback(() => {
    toFrame({ armoryDuelStop: true });
    started.current = "";
    setRace(false);
    setRaceEnd(null);
  }, [toFrame]);
  const startRace = useCallback(() => {
    setRaceEnd(null);
    setRace(true);
  }, []);
  // the crew comes in when the countdown ends: the table's start time on this page's clock
  useEffect(() => {
    if (!race || !racePub || !clock.race || !clock.running) return;
    const key = `${clock.race.startsAt}:${racePub.seed}`;
    if (started.current === key) return;
    started.current = key;
    setRaceEnd(null);
    toFrame({ armoryDuel: { seed: racePub.seed } });
  }, [race, racePub, clock.race, clock.running, toFrame]);
  // a finished round, or leaving the table, gives the player their own armory back
  useEffect(() => {
    if (raceEnd) toFrame({ armoryDuelStop: true });
  }, [raceEnd, toFrame]);
  const toMenu = useCallback(() => {
    if (race) table.leave();
    stopRace();
  }, [race, table, stopRace]);
  useOnlineClose(toMenu);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      startRace();
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!table.available || embedded) return;
    if (peekPlayLink()) startRace();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);
  const canRace = onlineMode(table, embedded, "race", "").length > 0;
  useEffect(() => {
    toFrame({ armoryOnline: canRace });
  }, [canRace, toFrame]);

  // ---- the save on the player's account
  const pull = useCallback(async () => {
    if (!cloudReady()) return;
    const data = await loadCloud("armory");
    if (data) toFrame({ armorySave: data });
  }, [toFrame]);
  useEffect(() => {
    let who = getAccount()?.user?.username ?? "";
    const signed = () => {
      const now = getAccount()?.user?.username ?? "";
      if (now && now !== who) void pull();
      who = now;
    };
    const hide = () => document.visibilityState === "hidden" && flushCloud("armory");
    const gone = () => flushCloud("armory");
    window.addEventListener(ACCOUNT_EVENT, signed);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", gone);
    return () => {
      window.removeEventListener(ACCOUNT_EVENT, signed);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", gone);
    };
  }, [pull]);

  // ---- messages from the frame
  const best = useRef(0);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { armory?: string; won?: boolean; mission?: number; data?: { mission?: number }; kills?: number; heads?: number; hp?: number; done?: boolean } | null;
      if (!d || typeof d !== "object") return;
      if (d.armory === "full") ctl.toggleFull();
      else if (d.armory === "round") {
        // a mission cleared for the first time puts "missions cleared" on the board; replays and losses are practice
        const m = Number(d.mission) || 0;
        const fresh = !!d.won && m > best.current;
        if (fresh) best.current = m;
        const p = loadProfile();
        recordGame(p, { won: !!d.won, score: fresh ? m : 0, difficulty: "armory-solo", daily: null, practice: !fresh });
        setProfile({ ...p });
      } else if (d.armory === "save") {
        const data = d.data;
        if (data && typeof data === "object") {
          best.current = Math.max(best.current, (Number(data.mission) || 1) - 1);
          saveCloud("armory", data);
        }
      } else if (d.armory === "challenge") {
        if (canRace) startRace();
      } else if (d.armory === "duel") {
        if (race) table.send({ t: "race", d: { kills: d.kills, heads: d.heads, hp: d.hp, done: !!d.done } });
      }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [ctl, race, table, canRace, startRace]);

  // the game's own full-screen button shows enter or exit
  useEffect(() => {
    toFrame({ armoryFull: ctl.full });
  }, [ctl.full, toFrame]);

  // the notch and home bar, sent into the frame: the range fills the screen under them, the game's HUD stays inside them
  const safeRef = useRef<HTMLSpanElement>(null);
  const sendInsets = useCallback(() => {
    const el = safeRef.current;
    if (!el) return toFrame({ armoryInsets: [0, 0, 0, 0] });
    const cs = getComputedStyle(el);
    const px = (v: string) => Math.round(parseFloat(v) || 0);
    toFrame({ armoryInsets: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)] });
  }, [toFrame]);
  useEffect(() => {
    sendInsets();
    const el = safeRef.current;
    if (!el) return;
    const ro = new ResizeObserver(sendInsets);
    ro.observe(el);
    window.addEventListener("orientationchange", sendInsets);
    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", sendInsets);
    };
  }, [ctl.full, sendInsets]);

  const endSkin = useMemo(() => cozyEnd({ kicker: t.title }), [t.title]);
  const src = locale === "en" ? "/armory-range/index.html" : `/armory-range/index.html?l=${locale}`;

  return (
    <GameShell
      locale={locale}
      scene="armory"
      modes={[{ id: "play", label: t.title }]}
      mode={race ? "race" : "play"}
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
      end={race ? raceEnd : null}
      endSkin={endSkin}
      help={t.help}
      overlay={
        race && !raceEnd ? (
          table.phase !== "live" ? (
            <OnlineOverlay table={table} locale={locale} game="armory" look={cz.online} />
          ) : clock.counting ? (
            <RaceCountdown table={table} locale={locale} game="armory" />
          ) : undefined
        ) : undefined
      }
    >
      <div {...ctl.rootProps} className={s.root}>
        {/* the page's full-screen exit goes here and stays hidden: the game's own button (and Escape) leave full screen */}
        <span data-player-tools className={s.tools} />
        {ctl.full && <span ref={safeRef} className={s.safe} aria-hidden="true" />}
        <iframe
          ref={frame}
          className={s.frame}
          src={src}
          title={t.frame}
          allow="autoplay"
          onLoad={() => {
            toFrame({ armoryFull: ctl.full, armoryOnline: canRace });
            sendInsets();
            void pull();
          }}
        />
        {race && table.phase === "live" && !clock.counting && !raceEnd && (
          <div className={s.raceBox}>
            <RaceStrip table={table} locale={locale} emotes />
          </div>
        )}
      </div>
    </GameShell>
  );
}
