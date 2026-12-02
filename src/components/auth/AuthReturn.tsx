"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ApiError, authFinish, authMethods, pickUsername, usernameFree, getAccount, type Provider } from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { authStrings } from "@/lib/authStrings";
import { meStrings } from "@/lib/meStrings";
import { loadProfile } from "@/games/shared/profile";
import { levelFromXp } from "@/games/shared/level";
import type { Locale } from "@/lib/i18n";
import { Sheet } from "../Sheet";
import { DiscordMark, GoogleMark } from "./marks";
import m from "../me.module.css";
import s from "../auth.module.css";

const NAME = { google: "Google", discord: "Discord" } as const;

/** A short line at the top of the screen (sign-in errors, "Discord is linked", email confirmed). */
function Toast({ text, bad }: { text: string; bad?: boolean }) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setOn(false), 6000);
    return () => clearTimeout(id);
  }, []);
  if (!on) return null;
  return (
    <div
      role={bad ? "alert" : "status"}
      onClick={() => setOn(false)}
      style={{
        position: "fixed",
        left: "50%",
        top: "calc(env(safe-area-inset-top) + 16px)",
        transform: "translateX(-50%)",
        zIndex: 2000,
        maxWidth: "min(92vw, 440px)",
        padding: "12px 16px",
        borderRadius: 12,
        background: "var(--surface-raised)",
        border: `1px solid ${bad ? "#7a3434" : "var(--line)"}`,
        color: "var(--ink)",
        font: "600 14px var(--font-sans)",
        boxShadow: "0 12px 32px rgba(0,0,0,.4)",
      }}
    >
      {text}
    </div>
  );
}

/** "You're in": a new Google/Discord account may change the name made for it, once. */
function NamePick({ locale, provider, onClose }: { locale: Locale; provider: Provider | null; onClose: () => void }) {
  const t = authStrings[locale];
  const a = accountStrings[locale];
  const me = meStrings[locale];
  const acc = getAccount();
  const [name, setName] = useState(acc?.user.username ?? "");
  const [state, setState] = useState<"ok" | "taken" | "bad" | "">("ok");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [mail, setMail] = useState<string | null>(null);
  const first = useRef(acc?.user.username ?? "");
  const prof = loadProfile();
  const { level } = levelFromXp(prof.xp ?? 0);

  useEffect(() => {
    if (provider) void authMethods().then((x) => setMail(x[provider]?.email ?? null)).catch(() => {});
  }, [provider]);
  useEffect(() => {
    const u = name.trim();
    if (!u || u === first.current) return setState(u ? "ok" : "");
    if (!/^[A-Za-z0-9_]{3,20}$/.test(u)) return setState("bad");
    setState("");
    const id = setTimeout(() => {
      void usernameFree(u)
        .then((r) => setState(r.bad ? "bad" : r.free ? "ok" : "taken"))
        .catch(() => {});
    }, 350);
    return () => clearTimeout(id);
  }, [name]);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const u = name.trim();
    if (u === first.current) return onClose();
    setBusy(true);
    setErr("");
    try {
      await pickUsername(u);
      onClose();
    } catch (x) {
      const code = x instanceof ApiError ? x.code : "default";
      setErr(code === "not_now" ? "" : (a.errors[code] ?? a.errors.default));
      if (code === "not_now") onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet open onClose={onClose} title={t.youreIn(first.current)} closeLabel={me.close}>
      <div className={s.who}>
        <span className={s.av} aria-hidden="true">
          {(name.trim()[0] ?? "?").toUpperCase()}
          {provider && (
            <span className={s.badge} data-p={provider}>
              {provider === "google" ? <GoogleMark size={14} /> : <DiscordMark size={15} />}
            </span>
          )}
        </span>
        <p className={m.muted}>{t.pickName}</p>
      </div>
      <form className={m.form} onSubmit={save}>
        <label className={m.field}>
          <span>{t.playerName}</span>
          <input autoCapitalize="none" spellCheck={false} maxLength={20} value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        {state === "ok" && name.trim() && <p className={s.free}>✓ {t.isFree(name.trim())}</p>}
        {state === "taken" && <p className={s.bad}>{t.nameTaken}</p>}
        {state === "bad" && <p className={s.bad}>{t.nameBad}</p>}
        {(prof.xp ?? 0) > 0 && (
          <div className={s.progress}>
            <span className={s.check} aria-hidden="true">
              ✓
            </span>
            <div>
              <b>{t.progressMoves}</b>
              {t.progressLine(level, (prof.xp ?? 0).toLocaleString(locale))}
            </div>
          </div>
        )}
        {err && (
          <p className={m.err} role="alert">
            {err}
          </p>
        )}
        <button type="submit" className={m.btnBig} disabled={busy || state === "taken" || state === "bad" || !name.trim()}>
          {t.letsPlay}
        </button>
      </form>
      {provider && <p className={s.foot}>{mail ? `${t.signedWith(NAME[provider])} · ${mail}` : t.signedWith(NAME[provider])}</p>}
    </Sheet>
  );
}

export default function AuthReturn({ locale, hash }: { locale: Locale; hash: string }) {
  const t = authStrings[locale];
  const [toast, setToast] = useState<{ text: string; bad?: boolean } | null>(null);
  const [pick, setPick] = useState<Provider | null | false>(false);
  useEffect(() => {
    const [k, v = ""] = hash.slice(1).split("=");
    const val = decodeURIComponent(v);
    if (k === "gl-auth") {
      void authFinish(val)
        .then((r) => {
          if (r.fresh) {
            // which provider made it: the methods list tells us; the name sheet shows either way
            void authMethods()
              .then((x) => setPick(x.nameAuto ? (x.google ? "google" : x.discord ? "discord" : null) : false))
              .catch(() => setPick(null));
          }
        })
        .catch((x) => setToast({ text: t.errors[(x instanceof ApiError ? x.code : "failed") as keyof typeof t.errors] ?? t.errors.failed, bad: true }));
    } else if (k === "gl-auth-err") setToast({ text: t.errors[val as keyof typeof t.errors] ?? t.errors.failed, bad: true });
    else if (k === "gl-auth-linked") setToast({ text: t.linkedNow(NAME[val as Provider] ?? val) });
    else if (k === "gl-email") setToast(val === "ok" ? { text: t.emailOk } : { text: val === "taken" ? t.errors.email_taken : t.emailBad, bad: true });
  }, [hash, t]);
  return (
    <>
      {toast && <Toast text={toast.text} bad={toast.bad} />}
      {pick !== false && <NamePick locale={locale} provider={pick} onClose={() => setPick(false)} />}
    </>
  );
}
