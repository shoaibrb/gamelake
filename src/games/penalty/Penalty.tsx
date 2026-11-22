"use client";

// Penalty Shootout (playtest, 22 Nov 2026): the 3D game (play/game.ts) in its own frame inside GameShell, vs Hops or online 1v1
// through the table (tables/src/plugins/penalty.ts). Only on the hidden page /playtest/penalty-shootout/ until it is finished.
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import type { OnlineView, PenaltyApi } from "./play/game";
import s from "./play/penalty.module.css";
import w from "./penalty.module.css";

export function Penalty({ locale }: { locale: Locale }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const api = useRef<PenaltyApi | null>(null);
  const [mode, setMode] = useState<"hops" | "online">("hops");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const full = useFull();
  const { touch } = useSideways();
  const fullH = useFullHeight(boxRef, full);
  const fullRef = useRef(full);
  fullRef.current = full;

  useEffect(() => setProfile(loadProfile()), []);

  const table = useTable({
    game: "penalty",
    locale,
    // nobody came: the table seats Hops, nothing to do here
    onNoOpponent: () => {},
  });
  const tableRef = useRef(table);
  tableRef.current = table;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "penalty",
    active: online,
    profile,
    setProfile,
    setEnd,
    narrate: false,
    say: (m, text) => {
      setMood(m);
      setQuip(text);
    },
  });

  // the 3D game lives in a plain element: mounted once, told about the table as views arrive
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let gone = false;
    let made: PenaltyApi | null = null;
    import("./play/game").then(({ mountPenalty }) => {
      if (gone) return;
      made = mountPenalty(el, {
        send: (m) => tableRef.current.send({ t: "move", m }),
        wantOnline: () => setMode("online"),
        full: () => toggleFull(fullRef.current, touch),
      });
      api.current = made;
    });
    return () => {
      gone = true;
      made?.destroy();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const view = round.view;
  const g = view?.g as OnlineView | undefined;
  const playing = online && !!g && (view?.status === "playing" || view?.status === "over");
  const me = view?.you ?? 0;
  const them = view ? round.nameOf(me === 0 ? 1 : 0) : "";
  useEffect(() => {
    if (!api.current) return;
    api.current.online(playing && g ? g : null, them, view?.round ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, g?.n, g?.kicks?.length, g?.phase, view?.round, them]);

  // a friend's link (/t/<code> → ?table=<code>): straight into that table
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (!code) return;
    setMode("online");
    void table.join(code.toUpperCase());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const leave = () => {
    table.leave();
    setMode("hops");
    setEnd(null);
    api.current?.menu();
  };
  useOnlineClose(leave);

  return (
    <GameShell
      locale={locale}
      scene="pool"
      modes={[{ id: "hops", label: "vs Hops" }, { id: "online", label: "Online" }]}
      mode={mode}
      onMode={(m) => (m === "online" ? setMode("online") : leave())}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={online ? end : null}
      help="Swipe through the ball to shoot. In goal, swipe to where you dive."
      lesson={null}
      teach={null}
      overlay={
        online && !end && !playing ? (
          <div className={w.onlineWrap}>
            <OnlineOverlay table={table} locale={locale} game="penalty" look={w.olLook} />
          </div>
        ) : undefined
      }
      below={online && view ? <OnlineBar table={table} locale={locale} colors={["#f2f3f5", "#17191e"]} /> : undefined}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={w.look}
    >
      <div
        ref={boxRef}
        className={w.box}
        data-gl-whole={full || undefined}
        style={full && fullH ? { height: fullH } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={rootRef} className={s.root} />
      </div>
    </GameShell>
  );
}
