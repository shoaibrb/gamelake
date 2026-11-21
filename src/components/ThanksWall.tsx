"use client";

import { useEffect, useState } from "react";
import { contributeStrings } from "@/lib/contributeStrings";
import { getAccount } from "@/lib/account";
import { localePath, type Locale } from "@/lib/i18n";
import { IntentLink as Link } from "@/components/IntentLink";
import c from "./contribute.module.css";

type Person = { name: string; hat: string; role: string };

/**
 * The Thank-you wall: signed-in players who switched it on in My games and whose contributions were used.
 * Fetched at run time (/api/contributors); nothing is shown for anyone who has not opted in.
 */
export function ThanksWall({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale].thanks;
  const [people, setPeople] = useState<Person[] | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    setSignedIn(!!getAccount()?.user.claimed);
    fetch("/api/contributors")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("x"))))
      .then((d: { people: Person[] }) => setPeople(d.people))
      .catch(() => setPeople([]));
  }, []);
  return (
    <section className={c.section} aria-labelledby="thanks-title">
      <h2 id="thanks-title">{t.title}</h2>
      <p className={c.muted} style={{ maxWidth: 640 }}>
        {t.body}
      </p>
      <div className={c.wall}>
        {(people ?? []).map((p) => (
          <div key={p.name} className={c.person}>
            <span className={c.avatar} aria-hidden="true">
              {p.name.slice(0, 1).toUpperCase()}
            </span>
            <span>
              <span className={c.personName}>{p.name}</span>
              <span className={c.personRole}>{t.roles[p.role] ?? t.roles.idea}</span>
            </span>
          </div>
        ))}
        <div className={c.join}>
          <strong>{t.join}</strong>
          {!signedIn && (
            <Link href={localePath(locale, "me/")} className={`${c.btn} ${c.btnPrimary}`}>
              {t.signIn}
            </Link>
          )}
        </div>
      </div>
      {people !== null && people.length === 0 && <p className={c.muted}>{t.empty}</p>}
    </section>
  );
}
