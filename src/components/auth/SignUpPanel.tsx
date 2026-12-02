"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ApiError, authStart, claim, forgotPassword, login, type Provider } from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { authStrings } from "@/lib/authStrings";
import { meStrings } from "@/lib/meStrings";
import { localePath, type Locale } from "@/lib/i18n";
import { Sheet } from "../Sheet";
import m from "../me.module.css";
import s from "../auth.module.css";
import { DiscordMark, GoogleMark } from "./marks";

const PERK_ICONS = [
  <path key="t" d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M9 20h6" />,
  <path key="f" d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" />,
  <path key="d" d="M4 5h11v10H4zM2 18h15M18 8h4v11h-4z" />,
];

/** The two one-tap buttons (sign-up and sign-in alike). */
export function ProviderButtons({ locale, onErr }: { locale: Locale; onErr: (e: string) => void }) {
  const t = authStrings[locale];
  const [busy, setBusy] = useState<Provider | null>(null);
  const go = async (p: Provider) => {
    setBusy(p);
    onErr("");
    try {
      await authStart(p);
    } catch (x) {
      const code = x instanceof ApiError ? x.code : "failed";
      onErr((t.errors as Record<string, string>)[code] ?? accountStrings[locale].errors[code] ?? t.errors.failed);
      setBusy(null);
    }
  };
  return (
    <div className={s.providers}>
      <button type="button" className={s.google} onClick={() => go("google")} disabled={busy !== null} aria-busy={busy === "google"}>
        <GoogleMark />
        <span>{t.google}</span>
      </button>
      <button type="button" className={s.discord} onClick={() => go("discord")} disabled={busy !== null} aria-busy={busy === "discord"}>
        <DiscordMark />
        <span>{t.discord}</span>
      </button>
    </div>
  );
}

export type SignMode = "pick" | "claim" | "login" | "forgot" | "sent";

/** Forgot password: an email field, then "Check your inbox" with a resend timer. */
function Forgot({ locale, sent, onSent, onBack }: { locale: Locale; sent: string | null; onSent: (e: string | null) => void; onBack: () => void }) {
  const t = authStrings[locale];
  const a = accountStrings[locale];
  const [email, setEmail] = useState(sent ?? "");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);
  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (busy) return;
    setBusy(true);
    setErr("");
    try {
      await forgotPassword(email.trim(), locale);
      onSent(email.trim());
      setWait(45);
    } catch (x) {
      const code = x instanceof ApiError ? x.code : "default";
      setErr((t.errors as Record<string, string>)[code] ?? a.errors[code] ?? a.errors.default);
    } finally {
      setBusy(false);
    }
  };
  if (sent) {
    const gmail = /@(gmail|googlemail)\.com$/i.test(sent);
    return (
      <div className={s.sent}>
        <span className={s.mailIcon} aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </span>
        <p className={s.lead}>{t.sentBody(sent)}</p>
        {gmail && (
          <a className={m.btnBig} href="https://mail.google.com/mail/u/0/#search/from%3Agamelake.com" target="_blank" rel="noopener noreferrer">
            {t.openGmail}
          </a>
        )}
        <button type="button" className={gmail ? m.btnGhost : m.btnBig} disabled={wait > 0 || busy} onClick={() => send()}>
          {wait > 0 ? t.resendIn(`0:${String(wait).padStart(2, "0")}`) : t.resend}
        </button>
        {err && (
          <p className={m.err} role="alert">
            {err}
          </p>
        )}
        <p className={s.tip}>{t.spam}</p>
        <p className={s.tip}>
          {t.wrongEmail}{" "}
          <button type="button" className={m.linkBtn} onClick={() => onSent(null)}>
            {t.tryAnother}
          </button>
        </p>
      </div>
    );
  }
  return (
    <>
      <p className={s.lead}>{t.forgotBody}</p>
      <form className={m.form} onSubmit={send}>
        <label className={m.field}>
          <span>{t.email}</span>
          <input type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        {err && (
          <p className={m.err} role="alert">
            {err}
          </p>
        )}
        <button type="submit" className={m.btnBig} disabled={busy}>
          {t.sendLink}
        </button>
      </form>
      <div className={s.note}>
        <b>{t.socialNote}</b>
        <span>{t.socialNoteBody}</span>
      </div>
      <div className={m.signFoot}>
        <button type="button" className={m.linkBtn} onClick={onBack}>
          {t.back}
        </button>
      </div>
    </>
  );
}

/**
 * Sign up / sign in: Google and Discord first, a username and password behind a button, "Forgot password?" mails a link
 * (the sign-up sheet and the Friends page's card).
 */
export function SignUpForm({ locale, onDone, onMode, after }: { locale: Locale; onDone: () => void; onMode?: (m: SignMode) => void; after?: ReactNode }) {
  const a = accountStrings[locale];
  const t = authStrings[locale];
  const [form, setFormRaw] = useState<SignMode>("pick");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const setForm = (f: SignMode) => (setFormRaw(f), setErr(""), onMode?.(f));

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

  if (form === "forgot" || form === "sent")
    return <Forgot locale={locale} sent={form === "sent" ? sent : null} onSent={(e) => (setSent(e), setForm(e ? "sent" : "forgot"))} onBack={() => setForm("login")} />;

  const errLine = err && (
    <p className={m.err} role="alert">
      {err}
    </p>
  );
  const privacy = (
    <p className={s.privacy}>
      {t.privacy}{" "}
      <a href={localePath(locale, "privacy")} target="_blank" rel="noopener">
        {t.privacyLink}
      </a>
    </p>
  );

  if (form === "pick")
    return (
      <>
        <ProviderButtons locale={locale} onErr={setErr} />
        {errLine}
        <div className={s.or}>
          <span>{t.or}</span>
        </div>
        <button type="button" className={s.userBtn} onClick={() => setForm("claim")}>
          {t.useUsername}
        </button>
        {privacy}
        <div className={m.signFoot}>
          <button type="button" className={m.linkBtn} onClick={() => setForm("login")}>
            {`${a.haveAccount} ${a.signIn}`}
          </button>
          {after}
        </div>
      </>
    );

  return (
    <>
      {form === "login" && (
        <>
          <ProviderButtons locale={locale} onErr={setErr} />
          <div className={s.or}>
            <span>{t.or}</span>
          </div>
        </>
      )}
      <form className={m.form} onSubmit={submit}>
        <label className={m.field}>
          <span>{form === "login" ? t.usernameOrEmail : a.username}</span>
          <input
            autoComplete={form === "login" ? "username email" : "username"}
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={form === "claim" ? a.usernameHint : ""}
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
        {form === "login" && (
          <button type="button" className={`${m.linkBtn} ${s.forgot}`} onClick={() => setForm("forgot")}>
            {t.forgot}
          </button>
        )}
        {errLine}
        <button type="submit" className={m.btnBig} disabled={busy}>
          {form === "claim" ? a.createAccount : a.signIn}
        </button>
      </form>
      <div className={m.signFoot}>
        {form === "claim" ? (
          <button type="button" className={m.linkBtn} onClick={() => setForm("pick")}>
            {t.back}
          </button>
        ) : (
          <button type="button" className={m.linkBtn} onClick={() => setForm("pick")}>
            {`${a.newHere} ${a.createAccount}`}
          </button>
        )}
        {after}
      </div>
    </>
  );
}

/** Sign up with Google, Discord or a username: the guest account becomes a real one and shows on the leaderboards. */
export function SignUpSheetBody({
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
  const au = authStrings[locale];
  const [form, setForm] = useState<SignMode>("pick");
  const signUp = form === "pick" || form === "claim";
  const title = signUp ? (ownTitle ?? t.signupTitle) : form === "login" ? t.welcomeBack : form === "forgot" ? au.forgotTitle : au.sentTitle;
  const sub = signUp ? (ownSub ?? au.oneTap) : form === "login" ? au.signInWay : "";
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
          {sub && <p className={m.muted}>{sub}</p>}
        </div>
      </div>
      {form === "pick" && (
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
          form === "pick" || form === "claim" || form === "login" ? (
            <button type="button" className={m.quietBtn} onClick={onClose}>
              {t.notNow}
            </button>
          ) : null
        }
      />
    </Sheet>
  );
}
