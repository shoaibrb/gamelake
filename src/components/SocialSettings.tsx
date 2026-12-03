"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { socialStrings } from "@/lib/socialStrings";
import { dailyHubPath } from "@/lib/dailyRoute";
import { PUSH_KINDS, disablePush, enablePush, pushOff, pushState, setPushKind, syncPush, type PushState } from "@/lib/push";
import { loadSocial, myAge, setPrivacy, unblock, type Person, type Privacy } from "@/lib/social";
import { Select } from "./AgeCheck";
import m from "./me.module.css";
import x from "./social.module.css";

/**
 * One Notifications switch (Shoaib, 26 Nov 2026: not only the daily reminder): friends' challenges, a taken challenge
 * and the daily puzzles, even with GameLake closed.
 */
export function NotifySwitch({ locale, label, kinds, quiet }: { locale: Locale; label?: string; kinds?: Record<keyof typeof PUSH_KINDS, [string, string]>; quiet?: string }) {
  const t = socialStrings[locale];
  const [state, setState] = useState<PushState | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [off, setOff] = useState(0);
  useEffect(() => setOff(pushOff()), []);
  useEffect(() => {
    pushState()
      .then((st) => {
        setState(st);
        if (st === "on") void syncPush(locale);
      })
      .catch(() => setState("unsupported"));
  }, [locale]);
  if (state === null || state === "unsupported") return null;
  const on = state === "on";
  const toggle = async () => {
    setBusy(true);
    setErr("");
    try {
      setState(on ? await disablePush() : await enablePush(locale, dailyHubPath(locale)));
    } catch {
      setErr(t.notifError);
    } finally {
      setBusy(false);
    }
  };
  const note = state === "ios-install" ? t.notifIos : state === "denied" ? t.notifDenied : err;
  return (
    <div className={m.li} style={{ flexWrap: "wrap" }}>
      <span className={m.liText}>
        {label ?? t.notifTitle}
        <small>{note || (on && quiet) || t.notifBody}</small>
      </span>
      {(state === "on" || state === "off") && (
        <button type="button" role="switch" aria-checked={on} aria-label={t.notifTitle} className={m.switch} disabled={busy} onClick={() => void toggle()}>
          <span />
        </button>
      )}
      {/* which kinds (release 3b of the Me redesign): each one off stops that kind on this browser */}
      {on && kinds && (
        <div className={m.kinds}>
          {(Object.keys(PUSH_KINDS) as (keyof typeof PUSH_KINDS)[]).map((k) => {
            const kOn = !(off & PUSH_KINDS[k]);
            return (
              <label key={k} className={m.kind}>
                <span>
                  {kinds[k][0]}
                  <small>{kinds[k][1]}</small>
                </span>
                <button type="button" role="switch" aria-checked={kOn} aria-label={kinds[k][0]} className={m.switch} onClick={() => void setPushKind(k, !kOn, locale).then(setOff)}>
                  <span />
                </button>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Who can send requests, challenge you and see you online; blocked players; the age answer. Accounts only. */
export function PrivacySettings({ locale }: { locale: Locale }) {
  const t = socialStrings[locale];
  const [prv, setPrv] = useState<Privacy | null>(null);
  const [blocked, setBlocked] = useState<Person[]>([]);
  const [age, setAge] = useState(myAge());
  useEffect(() => {
    loadSocial()
      .then((s) => {
        setPrv(s.prv);
        setBlocked(s.blocked);
        setAge(s.age || myAge());
      })
      .catch(() => null);
  }, []);
  if (!prv) return null;
  const change = (p: Privacy) => {
    setPrv(p);
    void setPrivacy(p).catch(() => null);
  };
  return (
    <div className={m.group}>
      <h3 className={m.groupTitle}>{t.setTitle}</h3>
      <p className={m.muted}>{t.privIntro}</p>
      <div className={x.priv}>
        <label className={x.privRow}>
          <span>{t.reqLabel}</span>
          <Select label={t.reqLabel} value={String(prv.r)} onChange={(v) => change({ ...prv, r: Number(v) as 0 | 1 | 2 })}>
            <option value="0">{t.reqNobody}</option>
            <option value="1">{t.reqPlayed}</option>
            <option value="2">{t.reqAnyone}</option>
          </Select>
        </label>
        <label className={x.privRow}>
          <span>{t.chalLabel}</span>
          <Select label={t.chalLabel} value={String(prv.c)} onChange={(v) => change({ ...prv, c: Number(v) as 0 | 1 })}>
            <option value="0">{t.friendsWord}</option>
            <option value="1">{t.nobody}</option>
          </Select>
        </label>
        <label className={x.privRow}>
          <span>{t.onlineLabel}</span>
          <Select label={t.onlineLabel} value={String(prv.o)} onChange={(v) => change({ ...prv, o: Number(v) as 0 | 1 })}>
            <option value="0">{t.friendsWord}</option>
            <option value="1">{t.nobody}</option>
          </Select>
        </label>
      </div>
      {blocked.length > 0 && (
        <>
          <h3 className={m.groupTitle}>{t.blocked}</h3>
          {blocked.map((b) => (
            <div key={b.id} className={x.blockedRow}>
              <span>{b.name}</span>
              <button
                type="button"
                className={`${x.out} ${x.small}`}
                onClick={() => void unblock(b.id).then(() => setBlocked((l) => l.filter((y) => y.id !== b.id)))}
              >
                {t.unblock}
              </button>
            </div>
          ))}
        </>
      )}
      <p className={m.muted}>
        {t.ageLine(age)}
        {age ? ` · ${t.ageNote}` : ""}
      </p>
    </div>
  );
}
