"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { hadPeopleLately } from "@/games/shared/recentTables";
import { getAccount } from "@/lib/account";

/** What arrives in the inbox (see /rt/ping). */
export type InboxNote = {
  t: "rematch" | "declined" | "challenge" | "taken";
  code: string;
  game?: string;
  many?: boolean;
  from: { id?: string; name: string; hat: string; lv?: number; cc?: string | null };
  at: number;
  /** A parked seat is held until then (taken challenges). */
  until?: number;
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

const KINDS = new Set(["rematch", "declined", "challenge", "taken"]);

/**
 * Keeps a quiet socket to your inbox on every page for accounts (friends can challenge them, and their own open
 * challenge can be taken) and for guests who played people lately, so a Rematch, a friend's challenge or "took your
 * challenge" pops up wherever you are on GameLake. The pop-up itself loads only when a note arrives. The socket also
 * shows friends that you're online (unless you turned that off).
 */
export function RematchInbox({ locale }: { locale: Locale }) {
  const [notes, setNotes] = useState<InboxNote[]>([]);

  useEffect(() => {
    if (location.pathname.startsWith("/embed/")) return;
    if (!getAccount()?.user.username && !hadPeopleLately()) return;
    // the social bits that ride along: a browser's age answer reaches the account, notifications get linked to it
    void import("@/lib/social").then((m) => m.syncAge());
    void import("@/lib/push").then(async (m) => ((await m.pushState()) === "on" ? m.syncPush(document.documentElement.lang || "en") : undefined)).catch(() => null);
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
      // on a game page, which game (Friends shows "Playing Chess" to friends)
      const g = document.querySelector("[data-gl-game]")?.getAttribute("data-gl-game") ?? "";
      const s = new WebSocket(`${proto}://${location.host}/rt/inbox${/^[a-z0-9]{2,24}$/.test(g) ? `?g=${g}` : ""}`, ["gl", tok]);
      ws = s;
      s.onopen = () => {
        tries = 0;
      };
      s.onmessage = (e) => {
        if (e.data === "pong") return;
        try {
          const n = JSON.parse(String(e.data)) as InboxNote;
          if (!KINDS.has(n.t)) return;
          // already at that table: nothing to ask
          if (n.t !== "declined" && new URLSearchParams(location.search).get("table") === n.code) return;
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
