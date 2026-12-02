"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiError, addEmail, authMethods, authStart, setPassword, unlinkLogin, type Methods, type Provider } from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { authStrings } from "@/lib/authStrings";
import type { Locale } from "@/lib/i18n";
import { DiscordMark, GoogleMark } from "./marks";
import m from "../me.module.css";
import s from "../auth.module.css";

const NAME = { google: "Google", discord: "Discord" } as const;

function waysIn(x: Methods) {
  return (x.password ? 1 : 0) + (x.google ? 1 : 0) + (x.discord ? 1 : 0);
}

/** Me › Settings › Sign-in methods: link or unlink Google/Discord, set a password, add an email for "Forgot password?". */
export default function SignInMethods({ locale }: { locale: Locale }) {
  const t = authStrings[locale];
  const a = accountStrings[locale];
  const [x, setX] = useState<Methods | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<"pw" | "mail" | null>(null);
  const [pw, setPw] = useState("");
  const [old, setOld] = useState("");
  const [mail, setMail] = useState("");
  const [sent, setSent] = useState("");

  useEffect(() => {
    void authMethods().then(setX).catch(() => {});
  }, []);
  const say = (e: unknown) => {
    const code = e instanceof ApiError ? e.code : "default";
    setErr((t.errors as Record<string, string>)[code] ?? a.errors[code] ?? a.errors.default);
  };
  const run = async (f: () => Promise<Methods | void>) => {
    setBusy(true);
    setErr("");
    try {
      const r = await f();
      if (r) setX(r);
      return true;
    } catch (e) {
      say(e);
      return false;
    } finally {
      setBusy(false);
    }
  };
  if (!x) return <p className={m.muted}>…</p>;
  const last = waysIn(x) <= 1;

  const provider = (p: Provider) => {
    const on = x[p];
    return (
      <div className={s.row} key={p}>
        <span className={s.ico} data-p={p} aria-hidden="true">
          {p === "google" ? <GoogleMark size={20} /> : <DiscordMark size={22} />}
        </span>
        <div className={s.txt}>
          <b>{NAME[p]}</b>
          {on ? <span className={s.ok}>{on.email ? t.linkedAs(on.email) : t.linked}</span> : <span>{t.signInWith(NAME[p])}</span>}
        </div>
        {on ? (
          <button type="button" className={s.small} disabled={busy || last} title={last ? t.lastWayNote : undefined} onClick={() => void run(() => unlinkLogin(p))}>
            {t.unlink}
          </button>
        ) : (
          <button type="button" className={s.small} data-go="" disabled={busy} onClick={() => void run(() => authStart(p, true))}>
            {t.link}
          </button>
        )}
      </div>
    );
  };

  const savePw = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => setPassword(pw, x.password ? old : undefined))) (setOpen(null), setPw(""), setOld(""));
  };
  const saveMail = async (e: FormEvent) => {
    e.preventDefault();
    const v = mail.trim();
    if (await run(() => addEmail(v, locale).then(() => undefined))) (setSent(v), setOpen(null), setMail(""));
  };

  return (
    <div className={s.rows}>
      <p className={s.sub}>{t.methodsSub}</p>
      {provider("google")}
      {provider("discord")}

      <div className={s.row}>
        <span className={s.ico} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        </span>
        <div className={s.txt}>
          <b>{t.userPass}</b>
          <span>{x.password ? `@${x.username}` : t.noPassword}</span>
        </div>
        <button type="button" className={s.small} data-go={x.password ? undefined : ""} disabled={busy} onClick={() => setOpen(open === "pw" ? null : "pw")}>
          {x.password ? t.change : t.setPassword}
        </button>
      </div>
      {open === "pw" && (
        <form className={s.inner} onSubmit={savePw}>
          {x.password && (
            <label className={m.field}>
              <span>{t.currentPassword}</span>
              <input type="password" autoComplete="current-password" value={old} onChange={(e) => setOld(e.target.value)} required />
            </label>
          )}
          <label className={m.field}>
            <span>{t.newPassword}</span>
            <input type="password" autoComplete="new-password" minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} placeholder={a.passwordHint} required />
          </label>
          <div className={s.actions}>
            <button type="button" className={m.btnGhost} onClick={() => setOpen(null)}>
              {t.cancel}
            </button>
            <button type="submit" className={m.btn} disabled={busy}>
              {t.save}
            </button>
          </div>
        </form>
      )}

      <div className={s.row}>
        <span className={s.ico} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </span>
        <div className={s.txt}>
          <b>{t.emailTitle}</b>
          {sent ? (
            <span>{t.checkSent(sent)}</span>
          ) : x.email ? (
            <span className={x.emailOk ? s.ok : undefined}>{x.emailOk ? `${x.email} · ${t.emailConfirmed}` : `${x.email} · ${t.emailPending}`}</span>
          ) : (
            <span>{t.emailNone}</span>
          )}
        </div>
        <button type="button" className={s.small} data-go={x.email ? undefined : ""} disabled={busy} onClick={() => setOpen(open === "mail" ? null : "mail")}>
          {x.email ? t.change : t.addEmail}
        </button>
      </div>
      {open === "mail" && (
        <form className={s.inner} onSubmit={saveMail}>
          <label className={m.field}>
            <span>{t.email}</span>
            <input type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} value={mail} onChange={(e) => setMail(e.target.value)} required />
          </label>
          <div className={s.actions}>
            <button type="button" className={m.btnGhost} onClick={() => setOpen(null)}>
              {t.cancel}
            </button>
            <button type="submit" className={m.btn} disabled={busy}>
              {t.save}
            </button>
          </div>
        </form>
      )}

      {err && (
        <p className={m.err} role="alert">
          {err}
        </p>
      )}
      {last && <p className={s.hint}>{t.lastWayNote}</p>}
    </div>
  );
}
