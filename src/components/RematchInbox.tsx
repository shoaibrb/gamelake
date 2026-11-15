"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { hadPeopleLately } from "@/games/shared/recentTables";

/** What arrives in the inbox (see /rt/ping). */
export type InboxNote = {
  t: "rematch" | "declined";
  code: string;
  game?: string;
  many?: boolean;
  from: { id: string; name: string; hat: string };
  at: number;
};

const RematchPopup = dynamic(() => import("./RematchPopup").then((m) => m.RematchPopup), { ssr: false });

function token(): string | null {
  try {
    const a = JSON.parse(localStorage.getItem("gl-account") ?? "null") as { token?: string } | null;
    return a?.token ?? null;
  } catch {
    return null;
  }
}

/**
 * Keeps a quiet socket to your inbox on every page while you've played people lately, so a friend's
 * Rematch pops up wherever you are on GameLake. The pop-up itself loads only when a note arrives.
 */
export function RematchInbox({ locale }: { locale: Locale }) {
  const [notes, setNotes] = useState<InboxNote[]>([]);

  useEffect(() => {
    if (location.pathname.startsWith("/embed/") || !hadPeopleLately()) return;
    const tok = token();
    if (!tok) return;
    let ws: WebSocket | null = null;
    let stop = false;
    let tries = 0;
    let retry: ReturnType<typeof setTimeout> | null = null;
    let ping: ReturnType<typeof setInterval> | null = null;
    const connect = () => {
      if (stop || (ws && ws.readyState <= WebSocket.OPEN)) return;
      const proto = location.protocol === "https:" ? "wss" : "ws";
      const s = new WebSocket(`${proto}://${location.host}/rt/inbox`, ["gl", tok]);
      ws = s;
      s.onopen = () => {
        tries = 0;
      };
      s.onmessage = (e) => {
        if (e.data === "pong") return;
        try {
          const n = JSON.parse(String(e.data)) as InboxNote;
          if (n.t !== "rematch" && n.t !== "declined") return;
          // already at that table: nothing to ask
          if (n.t === "rematch" && new URLSearchParams(location.search).get("table") === n.code) return;
          setNotes((x) => [...x.filter((y) => !(y.code === n.code && y.t === n.t)), n].slice(-3));
        } catch {
          /* not a note */
        }
      };
      s.onclose = () => {
        if (ws === s) ws = null;
        if (stop || tries >= 8) return;
        const delay = Math.min(60_000, 2000 * 2 ** tries++);
        retry = setTimeout(connect, delay);
      };
    };
    connect();
    // networks drop sockets that stay silent; the inbox answers "ping" without waking up
    ping = setInterval(() => ws?.readyState === WebSocket.OPEN && ws.send("ping"), 45_000);
    const onVis = () => {
      if (document.visibilityState === "visible") {
        tries = 0;
        connect();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop = true;
      if (retry) clearTimeout(retry);
      if (ping) clearInterval(ping);
      document.removeEventListener("visibilitychange", onVis);
      ws?.close(1000, "bye");
    };
  }, []);

  if (!notes.length) return null;
  return <RematchPopup locale={locale} notes={notes} onDone={(n) => setNotes((x) => x.filter((y) => y !== n))} />;
}
