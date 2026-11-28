"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ApiError, claim, login } from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { meStrings } from "@/lib/meStrings";
import type { Locale } from "@/lib/i18n";
import { Sheet } from "./Sheet";
import m from "./me.module.css";

const PERK_ICONS = [
  <path key="t" d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M9 20h6" />,
  <path key="f" d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" />,
  <path key="d" d="M4 5h11v10H4zM2 18h15M18 8h4v11h-4z" />,
];

/** The username and password form, with its switch to signing in (the sign-up sheet and the Friends page's card). */
export function SignUpForm({ locale, onDone, onMode, after }: { locale: Locale; onDone: () => void; onMode?: (m: "claim" | "login") => void; after?: ReactNode }) {
  const a = accountStrings[locale];
  const [form, setFormRaw] = useState<"claim" | "login">("claim");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const setForm = (f: "claim" | "login") => (setFormRaw(f), onMode?.(f));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      if (form === "claim") await claim(username, password);
      else await login(username, password);
      setPassword("");
      onDone();
    } catch (x) {
      setErr(a.errors[x instanceof ApiError ? x.code : "default"] ?? a.errors.default);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <form className={m.form} onSubmit={submit}>
        <label className={m.field}>
          <span>{a.username}</span>
          <input
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={a.usernameHint}
            required
          />
        </label>
        <label className={m.field}>
          <span>{a.password}</span>
          <input
            type="password"
            autoComplete={form === "claim" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={form === "claim" ? a.passwordHint : ""}
            required
          />
        </label>
        {err && (
          <p className={m.err} role="alert">
            {err}
          </p>
        )}
        <button type="submit" className={m.btnBig} disabled={busy}>
          {form === "claim" ? a.createAccount : a.signIn}
        </button>
      </form>
      <div className={m.signFoot}>
        <button type="button" className={m.linkBtn} onClick={() => (setForm(form === "claim" ? "login" : "claim"), setErr(""))}>
          {form === "claim" ? `${a.haveAccount} ${a.signIn}` : `${a.newHere} ${a.createAccount}`}
        </button>
        {after}
      </div>
    </>
  );
}

/** Pick a username and password (no email): the guest account becomes a real one and shows on the leaderboards. */
export function SignUpSheet({
  locale,
  open,
  onClose,
  onDone,
  title: ownTitle,
  sub: ownSub,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  /** a game's own reason to sign up (e.g. "Keep your stampbook"), shown instead of the usual heading */
  title?: string;
  sub?: string;
}) {
  const t = meStrings[locale];
  const a = accountStrings[locale];
  const [form, setForm] = useState<"claim" | "login">("claim");
  const title = form === "claim" ? (ownTitle ?? t.signupTitle) : t.welcomeBack;
  return (
    <Sheet open={open} onClose={onClose} title={title} closeLabel={t.close} hideTitle>
      <div className={m.signHead}>
        <span className={m.signIcon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {PERK_ICONS[0]}
          </svg>
        </span>
        <div>
          <h2 className={m.signTitle}>{title}</h2>
          <p className={m.muted}>{form === "claim" ? (ownSub ?? t.signupSub) : a.signIn}</p>
        </div>
      </div>
      {form === "claim" && (
        <ul className={m.perks}>
          {t.perks.map((p, i) => (
            <li key={p}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {PERK_ICONS[i]}
              </svg>
              {p}
            </li>
          ))}
        </ul>
      )}
      <SignUpForm
        locale={locale}
        onDone={onDone}
        onMode={setForm}
        after={
          <button type="button" className={m.quietBtn} onClick={onClose}>
            {t.notNow}
          </button>
        }
      />
    </Sheet>
  );
}
