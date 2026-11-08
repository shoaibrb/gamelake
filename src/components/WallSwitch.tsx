"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/account";
import { contributeStrings } from "@/lib/contributeStrings";
import type { Locale } from "@/lib/i18n";
import c from "./contribute.module.css";

/** My games › "Show me on the Thank you wall": opt in to being named on the Contribute page (signed-in accounts only). */
export function WallSwitch({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale].account;
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api<{ wall?: boolean }>("me")
      .then((r) => setOn(!!r.wall))
      .catch(() => {});
  }, []);
  const change = (next: boolean) => {
    setOn(next);
    setMsg("");
    api("me", { method: "PATCH", body: { wall: next } })
      .then(() => setMsg(t.wallSaved))
      .catch(() => setOn(!next));
  };
  return (
    <label className={c.wallSwitch}>
      <input type="checkbox" checked={on} onChange={(e) => change(e.target.checked)} />
      <span>
        <strong>{t.wallLabel}</strong>
        <small>{t.wallHelp}</small>
        {msg && <small role="status"> {msg}</small>}
      </span>
    </label>
  );
}
