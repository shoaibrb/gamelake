"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiError, supportStart } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { useAccount } from "@/lib/useAccount";
import { useSupport } from "@/lib/useSupport";
import { centsOf } from "@/lib/supportSettings";
import { dollars, supportStrings } from "@/lib/supportStrings";
import { supportMe } from "@/lib/supportMe";
import { FramedAvatar } from "./Flair";
import { parseFlair } from "@/lib/rewards";
import { SignUpSheet } from "./SignUpSheet";
import s from "./support.module.css";

const Check = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="var(--splash)"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const PAYS = [
  <path key="s" d="M3 4h18v7H3zM3 13h18v7H3z" />,
  <path
    key="g"
    d="M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.2 2.1L9 15h6l1.8 2.1A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z"
  />,
  <path key="a" d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />,
];
type Result = "ok" | "none" | "fail" | null;

/** /support/ (and the admin's preview): pay what you want on Patreon. Shown only while switched on (functions/support). */
export function SupportBody({ locale, back, preview }: { locale: Locale; back: string; preview?: boolean }) {
  const t = supportStrings[locale];
  const { user, sync } = useAccount();
  // the sign-up sheet opens only when someone presses Support as a guest (never on its own here)
  const [signUp, setSignUp] = useState(false);
  const { pieces, me } = useSupport();
  const [amount, setAmount] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const [wall, setWall] = useState<{ n: number; names: { name: string; hat: string }[] } | null>(null);
  const [pending, setPending] = useState<"join" | "link" | null>(null);

  // Patreon sends people back with ?patreon=ok|none|fail|cancel: say how it went once, then tidy the address
  useEffect(() => {
    const p = new URLSearchParams(location.search).get("patreon");
    if (p === "ok" || p === "none" || p === "fail") {
      setResult(p);
      void sync();
    }
    if (p) history.replaceState(null, "", location.pathname + location.hash);
  }, [sync]);

  const showWall = preview || !!pieces?.wall;
  useEffect(() => {
    if (!showWall) return;
    let live = true;
    fetch("/api/support/wall")
      .then((r) => (r.ok ? r.json() : { n: 0, names: [] }))
      .then((w) => live && setWall(w))
      .catch(() => live && setWall({ n: 0, names: [] }));
    return () => {
      live = false;
    };
  }, [showWall]);

  const go = async (mode: "join" | "link", signedUp = false) => {
    const cents = mode === "join" ? centsOf(amount) : 0;
    if (mode === "join" && cents === null) return setErr(t.badAmount);
    setErr("");
    // perks need somewhere to go: a guest makes an account first, then carries on
    if (!user?.claimed && !signedUp) {
      setPending(mode);
      setErr(t.needAccount);
      setSignUp(true);
      return;
    }
    setBusy(true);
    try {
      location.href = await supportStart(mode, cents ?? 0, back);
    } catch (e) {
      setBusy(false);
      setErr(e instanceof ApiError && (e.code === "not_found" || e.code === "not_connected") ? t.notOpen : t.back.fail);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void go("join");
  };

  const active = !!me?.active;
  return (
    <div className={s.page}>
      {result && (
        <p className={s.banner} role="status" data-bad={result === "ok" ? undefined : ""}>
          {t.back[result]}
        </p>
      )}
      <section className={s.hero}>
        <div>
          <p className={s.cap}>{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className={s.intro}>{t.intro}</p>
        </div>
        <div className={s.pays}>
          <p className={s.cap}>{t.paysFor}</p>
          <ul className={s.list}>
            {t.pays.map(([a, b], i) => (
              <li key={a} className={s.perk}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--ripple)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {PAYS[i]}
                </svg>
                <span>
                  {a}
                  <small>{b}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.offer}>
        {active && me ? (
          <article className={`${s.card} ${s.main} ${s.youCard}`}>
            <p className={s.cap}>{supportMe[locale].thanks}</p>
            <h2>{t.youSupport(dollars(me.cents, locale))}</h2>
            <p>{supportMe[locale].meThanks}</p>
            <a className={s.manage} href="https://www.patreon.com/settings/memberships" target="_blank" rel="noopener noreferrer">
              {t.manage} ›
            </a>
          </article>
        ) : (
          <form className={`${s.card} ${s.main}`} onSubmit={submit} noValidate>
            <h2>{t.pwyw}</h2>
            <p className={s.sub}>{t.pwywSub}</p>
            <div className={s.give}>
              <label htmlFor="sup-amount">{t.give}</label>
              <span className={s.amount}>
                <span aria-hidden="true">$</span>
                <input
                  id="sup-amount"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="3"
                  aria-label={t.amountLabel}
                  aria-invalid={!!err || undefined}
                  aria-describedby="sup-help"
                  value={amount}
                  maxLength={8}
                  onChange={(e) => (setAmount(e.target.value.replace(/[^\d.,]/g, "")), setErr(""))}
                />
              </span>
              <span>{t.aMonth}</span>
            </div>
            {err ? (
              <p id="sup-help" className={s.err} role="alert">
                {err}
              </p>
            ) : (
              <p id="sup-help" className={s.helps}>
                {t.helps}
              </p>
            )}
            <button type="submit" className={s.cta} disabled={busy}>
              {t.cta}
            </button>
            <p className={s.note}>{t.ctaNote}</p>
            <p className={s.already}>
              {t.already}
              <button type="button" className={s.linkBtn} onClick={() => void go("link")}>
                {t.connect}
              </button>
            </p>
          </form>
        )}

        <article className={`${s.card} ${s.perks}`}>
          <h3 className={s.cap}>{t.everyone}</h3>
          <p className={s.sub}>{t.samePerks}</p>
          <ul className={s.list}>
            {t.perks.map(([a, b]) => (
              <li key={a} className={s.perk}>
                <Check />
                <span>
                  {a}
                  {b && <small>{b}</small>}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <p className={s.fine}>{t.fine}</p>

      {showWall && (
        <section className={s.block} aria-labelledby="sup-wall">
          <div className={s.blockHead}>
            <h2 id="sup-wall">{t.wall}</h2>
            {wall && wall.n > 0 && <span className={s.cap}>{t.wallCount(wall.n)}</span>}
          </div>
          <ul className={s.wall}>
            {wall?.names.map((x, i) => (
              <li key={`${x.name}-${i}`} className={s.name}>
                <FramedAvatar name={x.name} frame={parseFlair(x.hat).frame} avatar={parseFlair(x.hat).avatar} size="sm" />
                {x.name}
              </li>
            ))}
            {wall && !wall.n && <li className={s.empty}>{t.wallEmpty}</li>}
          </ul>
        </section>
      )}

      <section className={s.block}>
        <h2 style={{ marginBottom: 8 }}>{t.faqTitle}</h2>
        {t.faq.map(([q, a]) => (
          <div key={q} className={s.faq}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      <SignUpSheet
        locale={locale}
        open={signUp}
        onClose={() => (setPending(null), setSignUp(false))}
        onDone={() => {
          setSignUp(false);
          void sync().then(() => pending && void go(pending, true));
        }}
      />
    </div>
  );
}
