"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contributeStrings } from "@/lib/contributeStrings";
import { CONTRIBUTE_MAX, sendContribution, type SendResult } from "@/lib/contribute";
import { games } from "@/lib/games";
import type { Locale } from "@/lib/i18n";
import c from "./contribute.module.css";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

/** One send with the form's honeypot and timing fields, and the status the form shows. */
export function useSend(locale: Locale) {
  const t = contributeStrings[locale].form;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = performance.now();
  }, []);
  const send = async (body: Record<string, unknown>, fieldNames: Record<string, string>) => {
    setStatus({ kind: "sending" });
    const r: SendResult = await sendContribution({ ...body, locale, page: location.pathname, elapsed: Math.round(performance.now() - shownAt.current) });
    if (r.ok) return setStatus({ kind: "done" });
    if (r.reason === "slow") return setStatus({ kind: "error", message: t.errorSlow });
    if (r.reason === "field") return setStatus({ kind: "error", message: `${t.errorField} ${fieldNames[r.field ?? ""] ?? r.field}` });
    setStatus({ kind: "error", message: t.errorGeneric });
  };
  const reset = () => {
    shownAt.current = performance.now();
    setStatus({ kind: "idle" });
  };
  return { status, send, reset };
}

export function Sent({ locale, onAgain }: { locale: Locale; onAgain: () => void }) {
  const t = contributeStrings[locale].form;
  return (
    <div className={c.sent} role="status">
      <h3>{t.sent}</h3>
      <p className={c.muted}>{t.sentBody}</p>
      <button type="button" className={`${c.btn} ${c.btnGhost}`} onClick={onAgain}>
        {t.again}
      </button>
    </div>
  );
}

const Honeypot = () => (
  <div className={c.hp} aria-hidden="true">
    <label>
      Website
      <input name="website" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

/** The two forms side by side: report a bug (also used for corrections) and suggest a game or an idea. */
export function ContributeForms({ locale }: { locale: Locale }) {
  return (
    <section className={c.forms} aria-label="Forms">
      <BugForm locale={locale} />
      <IdeaForm locale={locale} />
    </section>
  );
}

function BugForm({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale].bug;
  const { status, send, reset } = useSend(locale);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const str = (k: string) => String(f.get(k) ?? "").trim();
    void send(
      { kind: "bug", game: str("game"), text: str("text"), email: str("email"), website: str("website") },
      { game: t.game, text: t.what, email: t.email },
    );
  };
  return (
    <div id="bug" className={c.form}>
      <span className={c.eyebrowBuoy}>{t.eyebrow}</span>
      <h2>{t.title}</h2>
      {status.kind === "done" ? (
        <Sent locale={locale} onAgain={reset} />
      ) : (
        <form onSubmit={submit} className={c.form} style={{ padding: 0, boxShadow: "none", background: "transparent", flexGrow: 1 }}>
          <label className={c.field}>
            {t.game}
            <select name="game" required defaultValue="">
              <option value="" disabled>
                {t.pick}
              </option>
              {games.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name[locale]}
                </option>
              ))}
              <option value="site">{t.other}</option>
            </select>
          </label>
          <label className={c.field}>
            {t.what}
            <textarea name="text" required minLength={5} maxLength={CONTRIBUTE_MAX.text} placeholder={t.whatHelp} />
          </label>
          <label className={c.field}>
            {t.email}
            <input name="email" type="email" maxLength={CONTRIBUTE_MAX.email} autoComplete="email" placeholder={t.emailHelp} />
          </label>
          <p className={c.hint}>{t.device}</p>
          <Honeypot />
          <div className={c.formEnd}>
            <button type="submit" className={`${c.btn} ${c.btnPrimary}`} disabled={status.kind === "sending"}>
              {status.kind === "sending" ? contributeStrings[locale].form.sending : t.send}
            </button>
            {status.kind === "error" && (
              <p className={c.error} role="alert">
                {status.message}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function IdeaForm({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale].idea;
  const { status, send, reset } = useSend(locale);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const str = (k: string) => String(f.get(k) ?? "").trim();
    void send(
      { kind: "game_idea", game: str("name"), text: str("how"), mode: str("mode"), website: str("website") },
      { game: t.name, text: t.how, mode: t.mode },
    );
  };
  return (
    <div id="suggest" className={c.form}>
      <span className={c.eyebrowLime}>{t.eyebrow}</span>
      <h2>{t.title}</h2>
      {status.kind === "done" ? (
        <Sent locale={locale} onAgain={reset} />
      ) : (
        <form onSubmit={submit} className={c.form} style={{ padding: 0, boxShadow: "none", background: "transparent", flexGrow: 1 }}>
          <label className={c.field}>
            {t.name}
            <input name="name" required minLength={2} maxLength={CONTRIBUTE_MAX.short} placeholder={t.nameHelp} />
          </label>
          <label className={c.field}>
            {t.how}
            <textarea name="how" required minLength={5} maxLength={CONTRIBUTE_MAX.text} placeholder={t.howHelp} />
          </label>
          <label className={c.field}>
            {t.mode}
            <select name="mode" defaultValue="0">
              {t.modes.map((m, i) => (
                <option key={m} value={i}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <Honeypot />
          <div className={c.formEnd}>
            <button type="submit" className={`${c.btn} ${c.btnPrimary}`} disabled={status.kind === "sending"}>
              {status.kind === "sending" ? contributeStrings[locale].form.sending : t.send}
            </button>
            {status.kind === "error" && (
              <p className={c.error} role="alert">
                {status.message}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
