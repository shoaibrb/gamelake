"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiError, deleteAccount, logout, rename, type AccountUser } from "@/lib/account";
import { accountStrings, hatEmoji } from "@/lib/accountStrings";
import { meStrings } from "@/lib/meStrings";
import { localeNames, localePath, locales, type Locale } from "@/lib/i18n";
import { rememberAppLanguage, useAppMode } from "@/lib/appMode";
import { AUDIO_EVENT, isMuted, isMusicOn, setMusic, setMuted } from "@/games/shared/sfx";
import { saveProfile, type Hat, type Profile } from "@/games/shared/profile";
import { DailyReminder } from "./DailyReminder";
import { WallSwitch } from "./WallSwitch";
import { HopsBadge } from "./HopsBadge";
import { Sheet } from "./Sheet";
import m from "./me.module.css";

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={m.switch} onClick={() => onChange(!on)}>
      <span />
    </button>
  );
}

/** Everything that used to fill My games: sound, language, reminder, Hops' hat, nickname, export and the account. */
export function SettingsSheet({
  locale,
  open,
  onClose,
  user,
  profile,
  onProfile,
  onSignUp,
  onAccountChange,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  user: AccountUser | null;
  profile: Profile | null;
  onProfile: (p: Profile) => void;
  onSignUp: () => void;
  onAccountChange: () => void;
}) {
  const t = meStrings[locale];
  const a = accountStrings[locale];
  const app = useAppMode();
  const [sound, setSound] = useState(false);
  const [music, setMusicOn] = useState(false);
  const [name, setName] = useState("");
  const [nameMsg, setNameMsg] = useState("");

  useEffect(() => {
    const sync = () => (setSound(!isMuted()), setMusicOn(isMusicOn()));
    sync();
    window.addEventListener(AUDIO_EVENT, sync);
    return () => window.removeEventListener(AUDIO_EVENT, sync);
  }, []);
  useEffect(() => setName(user?.name ?? ""), [user?.name]);

  const saveName = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await rename(name);
      setNameMsg(a.saved);
    } catch (x) {
      setNameMsg(x instanceof ApiError && x.code === "bad_name" ? a.badName : a.errors.default);
    }
  };

  const pickHat = (h: Hat) => {
    if (!profile) return;
    const p = { ...profile, hat: h };
    saveProfile(p);
    onProfile(p);
  };

  const exportProgress = () => {
    const data: Record<string, unknown> = { app: "gamelake", exported: new Date().toISOString() };
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        // progress only: never the sign-in token
        if (k && k.startsWith("gl-") && k !== "gl-account") data[k] = localStorage.getItem(k);
      }
    } catch {
      /* nothing to read */
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `gamelake-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Sheet open={open} onClose={onClose} title={t.settings} closeLabel={t.close}>
      <div className={m.list}>
        <div className={m.li}>
          <span className={m.liText}>{t.sound}</span>
          <Switch on={sound} label={t.sound} onChange={(v) => (setMuted(!v), setSound(v))} />
        </div>
        <div className={m.li}>
          <span className={m.liText}>{t.music}</span>
          <Switch on={music} label={t.music} onChange={(v) => (setMusic(v), setMusicOn(v))} />
        </div>
        <label className={m.li}>
          <span className={m.liText}>{t.language}</span>
          <select
            className={m.select}
            value={locale}
            onChange={(e) => {
              const l = e.target.value as Locale;
              if (app) rememberAppLanguage(l);
              window.location.href = localePath(l, "me/");
            }}
          >
            {locales.map((l) => (
              <option key={l} value={l}>
                {localeNames[l]}
              </option>
            ))}
          </select>
        </label>
        <div className={m.liBlock}>
          <DailyReminder locale={locale} compact />
        </div>
      </div>

      {profile && profile.hats.length > 1 && (
        <div className={m.group}>
          <h3 className={m.groupTitle}>{a.hats}</h3>
          <div className={m.hats}>
            {profile.hats.map((h) => (
              <button key={h} type="button" className={m.hatBtn} aria-pressed={profile.hat === h} onClick={() => pickHat(h)} aria-label={h}>
                {hatEmoji[h] || <HopsBadge size={24} />}
              </button>
            ))}
          </div>
        </div>
      )}

      {user && (
        <form className={m.group} onSubmit={saveName}>
          <label className={m.groupTitle} htmlFor="gl-nick">
            {a.nickname}
          </label>
          <div className={m.inlineRow}>
            <input id="gl-nick" className={m.input} value={name} maxLength={20} onChange={(e) => (setName(e.target.value), setNameMsg(""))} />
            <button type="submit" className={m.btnGhost}>
              {a.save}
            </button>
          </div>
          {nameMsg && <p className={m.muted}>{nameMsg}</p>}
        </form>
      )}

      <div className={m.list}>
        <button type="button" className={m.li} onClick={exportProgress}>
          <span className={m.liText}>
            {t.export}
            <small>{t.exportHint}</small>
          </span>
          <span className={m.chev} aria-hidden="true">›</span>
        </button>
      </div>

      <div className={m.group}>
        <h3 className={m.groupTitle}>{t.account}</h3>
        {user?.claimed ? (
          <>
            <p className={m.muted}>
              {a.signedInAs} <b>@{user.username}</b>
            </p>
            <WallSwitch locale={locale} />
            <div className={m.inlineRow}>
              <button type="button" className={m.btnGhost} onClick={() => void logout().then(onAccountChange)}>
                {a.signOut}
              </button>
              <button
                type="button"
                className={m.btnDanger}
                onClick={() => {
                  if (window.confirm(a.confirmDelete)) void deleteAccount().then(onAccountChange);
                }}
              >
                {a.deleteAccount}
              </button>
            </div>
          </>
        ) : (
          <div className={m.inlineRow}>
            <span className={m.muted} style={{ flex: 1 }}>
              {t.guest}
            </span>
            <button type="button" className={m.btn} onClick={onSignUp}>
              {a.createAccount}
            </button>
          </div>
        )}
      </div>
    </Sheet>
  );
}
