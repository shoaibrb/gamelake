"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { categoryNames } from "@/lib/games";
import { type Category } from "@/lib/gameCovers";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { developersStrings } from "@/lib/developerStrings";
import { repoOf } from "@/lib/repoUrl";
import d from "./developers.module.css";

const OTHER: Record<Locale, string> = { en: "Other", es: "Otra", pt: "Outra", tr: "Diğer", fr: "Autre", de: "Andere", it: "Altro", pl: "Inne", nl: "Overig", sv: "Övrigt", ja: "その他", ko: "기타" };
const CATEGORIES: (Category | "other")[] = ["puzzle", "word", "board", "cards", "arcade", "other"];

/** Limits shared with the API (functions/api/[[path]].ts, /api/submissions). */
const MAX = { name: 80, email: 254, title: 80, description: 600, url: 300 };

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

/**
 * "Submit your game" on the developers page. Posts to /api/submissions, which validates
 * every field again, rate-limits per IP and stores the entry for the owner to review.
 */
export function SubmitGameForm({ locale, locked = false, takes }: { locale: Locale; locked?: boolean; takes?: string }) {
  const t = developersStrings[locale].form;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  // how long the form was open before sending: bots fill it in instantly
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

  const fieldName: Record<string, string> = {
    name: t.name,
    email: t.email,
    title: t.title,
    description: t.description,
    play_url: t.playUrl,
    source_url: t.sourceUrl,
    category: t.category,
    languages: t.languages,
    rights: t.rights,
    consent: t.consent,
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const str = (k: string) => String(f.get(k) ?? "").trim();
    for (const k of ["play_url", "source_url"]) {
      const v = str(k);
      if (v && !/^https:\/\//i.test(v)) {
        setStatus({ kind: "error", message: `${fieldName[k]}: ${t.errors.https}` });
        return;
      }
    }
    if (!repoOf(str("source_url"))) {
      setStatus({ kind: "error", message: `${fieldName.source_url}: ${t.errors.repo}` });
      return;
    }
    const body = {
      name: str("name"),
      email: str("email"),
      title: str("title"),
      description: str("description"),
      play_url: str("play_url"),
      source_url: str("source_url"),
      category: str("category"),
      languages: f.getAll("languages").map(String),
      rights: f.get("rights") === "on",
      consent: f.get("consent") === "on",
      website: str("website"),
      locale,
      elapsed: Math.round(performance.now() - shownAt.current),
    };
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; field?: string } | null;
      if (res.ok && data?.ok) {
        setStatus({ kind: "done" });
        formRef.current?.reset();
        return;
      }
      if (res.status === 429) return setStatus({ kind: "error", message: t.errors.slowDown });
      if (data?.field === "source_url") return setStatus({ kind: "error", message: `${fieldName.source_url}: ${t.errors.repo}` });
      if (data?.field && fieldName[data.field]) return setStatus({ kind: "error", message: t.errors.check(fieldName[data.field]) });
      setStatus({ kind: "error", message: t.errors.offline });
    } catch {
      setStatus({ kind: "error", message: t.errors.offline });
    }
  };

  if (status.kind === "done")
    return (
      <div className={d.done} role="status">
        <h3>{t.successTitle}</h3>
        <p>{t.successBody}</p>
        <button
          type="button"
          className={d.secondary}
          onClick={() => {
            shownAt.current = performance.now();
            setStatus({ kind: "idle" });
          }}
        >
          {t.another}
        </button>
      </div>
    );

  return (
    <form ref={formRef} onSubmit={submit} noValidate={false}>
      <fieldset className={d.form} disabled={locked} data-locked={locked || undefined}>
      <label className={d.field}>
        {t.name}
        <input name="name" required maxLength={MAX.name} autoComplete="name" />
      </label>
      <label className={d.field}>
        {t.email}
        <input name="email" type="email" required maxLength={MAX.email} autoComplete="email" />
      </label>
      <label className={d.field}>
        {t.title}
        <input name="title" required maxLength={MAX.title} />
      </label>
      <label className={d.field}>
        {t.category}
        <select name="category" required defaultValue="">
          <option value="" disabled>
            …
          </option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === "other" ? OTHER[locale] : categoryNames[c][locale]}
            </option>
          ))}
        </select>
      </label>
      <label className={`${d.field} ${d.wide}`}>
        {t.description}
        <textarea name="description" required minLength={20} maxLength={MAX.description} />
        <small>{t.descriptionHint}</small>
      </label>
      <label className={d.field}>
        {t.playUrl}
        <input name="play_url" type="url" required maxLength={MAX.url} placeholder="https://" pattern="https://.+" inputMode="url" />
        <small>{t.playUrlHint}</small>
      </label>
      <label className={d.field}>
        {t.sourceUrl}
        <input name="source_url" type="url" required maxLength={MAX.url} placeholder="https://github.com/…" pattern="https://.+" inputMode="url" />
        <small>{t.sourceHint}</small>
      </label>
      <fieldset className={`${d.langs} ${d.wide}`}>
        <legend>{t.languages}</legend>
        {locales.map((l) => (
          <label key={l}>
            <input type="checkbox" name="languages" value={l} defaultChecked={l === locale} />
            {localeNames[l]}
          </label>
        ))}
        <label>
          <input type="checkbox" name="languages" value="other" />
          {OTHER[locale]}
        </label>
      </fieldset>
      <label className={`${d.agree} ${d.wide}`}>
        <input type="checkbox" name="rights" required />
        <span>{t.rights}</span>
      </label>
      <label className={`${d.agree} ${d.wide}`}>
        <input type="checkbox" name="consent" required />
        <span>{t.consent}</span>
      </label>
      <div className={d.hp} aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className={`${d.submitRow} ${d.wide}`}>
        <button type="submit" className={d.primaryTeal} disabled={status.kind === "sending"}>
          {status.kind === "sending" ? t.sending : t.submit}
        </button>
        {status.kind === "error" && (
          <p className={d.error} role="alert">
            {status.message}
          </p>
        )}
        {takes && status.kind !== "error" && <span className={d.takes}>{takes}</span>}
      </div>
      </fieldset>
    </form>
  );
}
