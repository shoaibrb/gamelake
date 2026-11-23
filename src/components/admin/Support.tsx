"use client";

import { useEffect, useState } from "react";
import { ApiError, api } from "@/lib/account";
import { SUPPORT_PIECES, type SupportSettings } from "@/lib/supportSettings";
import { PREVIEW_KEY } from "@/lib/useSupport";
import { Switch, SwitchRow } from "./Controls";
import s from "../admin.module.css";
import x from "./support.module.css";

/**
 * Admin › Supporters (perm `support`): the supporter program's main switch, a switch per piece, the Patreon link and its
 * numbers. Built to Shoaib's approved mockup (23 Nov 2026): keep it hidden until GameLake has the traffic for it.
 * Server: server/support.ts; settings: src/lib/supportSettings.ts.
 */
type State = {
  set: SupportSettings;
  ready: boolean;
  patreon: { name: string; at: number } | null;
  nums: { n: number; total: number; avg: number };
};

const PIECE_INFO: Record<(typeof SUPPORT_PIECES)[number], [string, string]> = {
  page: ["Support page", "gamelake.com/support, in every language"],
  footer: ["Footer link", "“Support GameLake” in the site footer"],
  me: ["Support card on Me", "The card under Rewards, plus Connect Patreon"],
  adLine: ["“Hide ads” line under guide ads", "One quiet line below each guide-page ad"],
  badges: ["Supporter badges", "On leaderboards and at online tables"],
  wall: ["Supporters wall", "Names on the support page"],
};
const BACK: Record<string, string> = {
  connected: "Patreon is connected. Pledges now sync on their own.",
  nocampaign: "That Patreon account has no creator page yet. Make one on Patreon, then connect again.",
  nohook: "Patreon didn't let us set up updates. Try connecting again.",
  fail: "Patreon didn't answer. Try again.",
  cancel: "Connecting was cancelled.",
};
const money = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export function SupportPanel({ owner, back }: { owner: boolean; back: string | null }) {
  const [d, setD] = useState<State | null>(null);
  const [msg, setMsg] = useState(back ? (BACK[back] ?? "") : "");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<State>("admin/support")
      .then(setD)
      .catch(() => setMsg("Couldn't load the supporter settings."));
  }, []);
  const save = async (change: Partial<SupportSettings>) => {
    setBusy(true);
    try {
      setD(await api<State>("admin/support", { method: "PUT", body: change }));
    } catch {
      setMsg("Couldn't save. Try again.");
    }
    setBusy(false);
  };
  const connect = async () => {
    setBusy(true);
    try {
      const r = await api<{ url: string }>("admin/support/connect", { method: "POST" });
      location.href = r.url;
    } catch (e) {
      setBusy(false);
      setMsg(
        e instanceof ApiError && e.code === "no_client"
          ? "Add PATREON_CLIENT_ID and PATREON_CLIENT_SECRET to the Pages settings first."
          : "Couldn't start connecting. Try again.",
      );
    }
  };
  const disconnect = async () => {
    if (!confirm("Disconnect Patreon? Supporters keep what they have now, but changes stop syncing until you connect again.")) return;
    await api("admin/support/disconnect", { method: "POST" }).catch(() => {});
    setD((v) => (v ? { ...v, patreon: null } : v));
  };
  const preview = () => {
    try {
      localStorage.setItem(PREVIEW_KEY, "1");
    } catch {
      /* fine: the page itself still opens */
    }
    window.open("/admin/support-preview/", "_blank", "noopener");
  };
  const stopPreview = () => {
    try {
      localStorage.removeItem(PREVIEW_KEY);
    } catch {
      /* fine */
    }
    setMsg("Preview off: this browser sees the site like everyone else again.");
  };

  if (!d) return <p className={s.muted}>{msg || "Loading…"}</p>;
  const on = d.set.on;
  return (
    <div className={x.wrap}>
      {msg && (
        <p className={x.msg} role="status">
          {msg}
        </p>
      )}
      <section className={`${s.card} ${x.main}`} data-on={on}>
        <div className={x.mainText}>
          <h2>
            Show the supporter program<span className={x.state}>{on ? "ON · LIVE" : "OFF · HIDDEN"}</span>
          </h2>
          <p className={s.muted}>
            {on
              ? "Players see the pieces switched on below. Switch this off and every one of them disappears at once."
              : "While off: /support answers “Not found” and stays out of search, every link and badge below is hidden, and nothing mentions Patreon anywhere on the site."}
          </p>
        </div>
        <span className={x.big}>
          <Switch on={on} label="Show the supporter program" disabled={busy || (!on && !d.patreon)} onChange={(v) => void save({ on: v })} />
        </span>
      </section>
      {!on && !d.patreon && <p className={s.muted}>Connect the creator page below before switching the program on.</p>}

      <section className={`${s.card} ${x.pieces}`}>
        <div className={x.piecesHead}>
          <p className={x.cap}>What shows when it&apos;s on</p>
          <p className={s.muted}>Pick each piece. These wait for the main switch.</p>
        </div>
        {SUPPORT_PIECES.map((k) => (
          <div key={k} className={x.piece}>
            <SwitchRow title={PIECE_INFO[k][0]} hint={PIECE_INFO[k][1]} on={d.set[k]} disabled={busy} onChange={(v) => void save({ [k]: v })} />
          </div>
        ))}
      </section>

      <div className={x.two}>
        <section className={s.card}>
          <p className={x.cap}>Patreon</p>
          <p className={x.status} data-ok={d.patreon ? "" : undefined}>
            <span className={x.dot} />
            {d.patreon ? `Connected${d.patreon.name ? ` as ${d.patreon.name}` : ""}` : "Not connected"}
          </p>
          <p className={s.muted}>
            {!d.ready
              ? "First add GameLake's Patreon client (PATREON_CLIENT_ID and PATREON_CLIENT_SECRET) in Cloudflare Pages › Settings › Variables, with the redirect address https://gamelake.com/api/patreon/back."
              : d.patreon
                ? `Since ${new Date(d.patreon.at * 1000).toLocaleDateString("en-GB")}. Pledges sync on their own.`
                : "Connect the GameLake creator page once. Pledges then sync on their own."}
          </p>
          {owner && (
            <div className={x.actions}>
              {d.patreon ? (
                <button type="button" className={s.btnDanger} onClick={() => void disconnect()}>
                  Disconnect
                </button>
              ) : (
                <button type="button" className={s.btnGhost} disabled={busy || !d.ready} onClick={() => void connect()}>
                  Connect creator page
                </button>
              )}
            </div>
          )}
        </section>
        <section className={s.card}>
          <p className={x.cap}>Preview</p>
          <p className={x.status}>See it before players do</p>
          <p className={s.muted}>
            Opens /support as players will see it. This browser also shows the footer link, Me card, badges and ad line while it&apos;s off.
          </p>
          <div className={x.actions}>
            <button type="button" className={s.btn} onClick={preview}>
              Open preview
            </button>
            <button type="button" className={s.btnGhost} onClick={stopPreview}>
              Stop preview
            </button>
          </div>
        </section>
      </div>

      <section className={`${s.card} ${x.nums}`}>
        <div>
          <p className={x.cap}>Supporters</p>
          <p className={x.num}>{d.nums.n}</p>
        </div>
        <div>
          <p className={x.cap}>Per month</p>
          <p className={x.num}>{money(d.nums.total)}</p>
        </div>
        <div>
          <p className={x.cap}>Average pledge</p>
          <p className={x.num}>{money(d.nums.avg)}</p>
        </div>
      </section>
    </div>
  );
}
