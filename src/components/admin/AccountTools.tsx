"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/account";
import { REWARDS, TITLE_ACH, type RewardKind } from "@/lib/rewards";
import { rewardsStrings } from "@/lib/rewardsStrings";
import s from "../admin.module.css";

/**
 * Admin › Accounts › a player › Account tools (23 Nov 2026, Shoaib approved: owners can change passwords, edit scores and give
 * rewards/badges). Shown only with the "accounts" permission (owners; staff only if an owner ticks it). Nobody ever sees or
 * types a player's password: the owner makes a one-time link (24 h, one use) and sends it to the player. Every change is logged.
 */
const R = rewardsStrings.en;
const nameOf = (id: string) => R.names[id] ?? id;
const KIND_ORDER: RewardKind[] = ["avatar", "frame", "title", "back", "ball", "table", "sort", "memory", "spot", "hidden"];
const GIFTS = KIND_ORDER.map((k) => ({ k, items: REWARDS.filter((r) => r.kind === k && !("start" in r.unlock)) })).filter((g) => g.items.length);
const ERR: Record<string, string> = {
  guest: "Guests have no password. They need an account first.",
  user_banned: "That player is banned. Unban them first.",
  protected: "Only an owner can change another team member.",
  no_permission: "You don't have the account tools.",
  bad_xp: "XP can only be given (1 to 100,000), not taken away: a player's device keeps the highest XP it has seen.",
  bad_badge: "Unknown badge.",
  bad_reward: "Unknown reward.",
  nothing: "Pick something to give.",
};
type LogRow = { at: number; actor: string; action: string; detail: string };
const when = (t: number) => new Date(t * 1000).toLocaleString("en", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const ACTION: Record<string, string> = { reset_link: "Password link made", reset_used: "Password changed by the player", score: "Score edited", grant: "Given" };

export function AccountTools({ id, claimed, have, onChanged }: { id: string; claimed: boolean; have: string[]; onChanged: () => void }) {
  const [link, setLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [xp, setXp] = useState("");
  const [badge, setBadge] = useState("");
  const [gift, setGift] = useState("");
  const [msg, setMsg] = useState("");
  const [log, setLog] = useState<LogRow[] | null>(null);

  const loadLog = useCallback(() => {
    api<{ rows: LogRow[] }>(`admin/players/${id}/log`)
      .then((r) => setLog(r.rows))
      .catch(() => setLog([]));
  }, [id]);
  useEffect(loadLog, [loadLog]);

  const fail = (e: unknown) => setMsg(e instanceof ApiError ? (ERR[e.code] ?? e.code.replace(/_/g, " ")) : "Couldn't do that. Check your connection.");

  const makeLink = async () => {
    if (!window.confirm("Make a one-time password link for this player? It works once, for 24 hours, and replaces any older link.")) return;
    try {
      const r = await api<{ link: string }>(`admin/players/${id}/reset`, { method: "POST" });
      setLink(r.link);
      setCopied(false);
      setMsg("");
      loadLog();
    } catch (e) {
      fail(e);
    }
  };
  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const give = async (ev: FormEvent) => {
    ev.preventDefault();
    const n = xp.trim() ? Number(xp) : 0;
    const body = { ...(n ? { xp: n } : {}), ...(badge ? { badge } : {}), ...(gift ? { reward: gift } : {}) };
    try {
      const r = await api<{ level: number; xp: number }>(`admin/players/${id}/grant`, { method: "POST", body });
      setMsg(`Given. Now level ${r.level} (${r.xp.toLocaleString()} XP). The player sees it next time a page loads.`);
      setXp("");
      setBadge("");
      setGift("");
      loadLog();
      onChanged();
    } catch (e) {
      fail(e);
    }
  };

  return (
    <section className={s.tools} aria-label="Account tools">
      <h3>Account tools</h3>

      <div className={s.toolBlock}>
        <b>Password</b>
        <p className={s.muted}>
          You never see or set the password. Make a one-time link and send it to the player (email reply, chat): they open it and choose a new
          one. It signs them out everywhere else.
        </p>
        {link ? (
          <div className={s.linkBox}>
            <input readOnly value={link} aria-label="One-time password link" onFocus={(e) => e.currentTarget.select()} />
            <button type="button" className={s.btnGhost} onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        ) : (
          <button type="button" className={s.btnGhost} onClick={makeLink} disabled={!claimed} title={claimed ? undefined : ERR.guest}>
            Make password link
          </button>
        )}
      </div>

      <form className={s.toolBlock} onSubmit={give}>
        <b>Give</b>
        <div className={s.giveGrid}>
          <label>
            <span>XP</span>
            <input type="number" inputMode="numeric" min={1} max={100000} step={1} value={xp} onChange={(e) => setXp(e.target.value)} placeholder="0" />
          </label>
          <label>
            <span>Badge</span>
            <select value={badge} onChange={(e) => setBadge(e.target.value)}>
              <option value="">None</option>
              {TITLE_ACH.map((a) => (
                <option key={a} value={a} disabled={have.includes(a)}>
                  {nameOf(a)}
                  {have.includes(a) ? " (has it)" : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Reward</span>
            <select value={gift} onChange={(e) => setGift(e.target.value)}>
              <option value="">None</option>
              {GIFTS.map((g) => (
                <optgroup key={g.k} label={R.tabs[g.k]}>
                  {g.items.map((r) => {
                    const key = `${r.kind}:${r.id}`;
                    const got = have.includes(`gift:${key}`);
                    return (
                      <option key={key} value={key} disabled={got}>
                        {nameOf(r.id)}
                        {got ? " (given)" : ""}
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <p className={s.muted} style={{ fontSize: 13 }}>
          Given XP doesn&apos;t count towards this week&apos;s leaderboard. A badge also unlocks its title. Scores are edited with the pencil in
          Recent games below.
        </p>
        <button type="submit" className={s.btnGhost} disabled={!xp.trim() && !badge && !gift}>
          Give
        </button>
      </form>

      {msg && (
        <p className={s.msg} role="status">
          {msg}
        </p>
      )}

      <div className={s.toolBlock}>
        <b>Changes made here</b>
        {!log ? (
          <p className={s.muted}>Loading…</p>
        ) : log.length ? (
          <ul className={s.logList}>
            {log.map((l, i) => (
              <li key={i}>
                <span>
                  {ACTION[l.action] ?? l.action}
                  {l.detail ? `: ${l.detail}` : ""}
                </span>
                <small className={s.dim}>
                  {l.actor} · {when(l.at)}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.muted}>Nothing yet.</p>
        )}
      </div>
    </section>
  );
}

/** The pencil on a score in a player's Recent games: new value, and whether it counts as a win. */
export async function editScore(playerId: string, scoreId: number, old: number, won: number): Promise<boolean> {
  const v = window.prompt(`New score (was ${old.toLocaleString()}):`, String(old));
  if (v === null) return false;
  const score = Number(v.replace(/[\s,]/g, ""));
  if (!Number.isFinite(score) || score < 0) {
    window.alert("That isn't a score.");
    return false;
  }
  const win = window.confirm(`Count it as a win? (It ${won ? "is" : "isn't"} now.) OK = win, Cancel = not a win.`);
  try {
    await api(`admin/players/${playerId}/scores/${scoreId}`, { method: "PATCH", body: { score, won: win } });
    return true;
  } catch (e) {
    window.alert(e instanceof ApiError ? ERR[e.code] ?? e.code.replace(/_/g, " ") : "Couldn't save.");
    return false;
  }
}
