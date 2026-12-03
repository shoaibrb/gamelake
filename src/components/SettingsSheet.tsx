"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, deleteAccount, logout, rename, type AccountUser } from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { meStrings } from "@/lib/meStrings";
import { meMoreStrings } from "@/lib/meMoreStrings";
import { meLookStrings } from "@/lib/meLookStrings";
import { socialStrings } from "@/lib/socialStrings";
import { equippedOf } from "@/games/shared/profile";
import { FramedAvatar } from "./Flair";
import { localeNames, localePath, locales, type Locale } from "@/lib/i18n";
import { rememberAppLanguage, useAppMode } from "@/lib/appMode";
import { AUDIO_EVENT, isMuted, isMusicOn, setMusic, setMuted } from "@/games/shared/sfx";
import { type Profile } from "@/games/shared/profile";
import { NotifySwitch, PrivacySettings } from "./SocialSettings";
import { SupporterSettings } from "./SupporterSettings";
import { SavedGames } from "./OfflineLists";
import { Sheet } from "./Sheet";
import { authStrings } from "@/lib/authStrings";
import m from "./me.module.css";

const SignInMethods = dynamic(() => import("./auth/SignInMethods"), { ssr: false });

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={m.switch} onClick={() => onChange(!on)}>
      <span />
    </button>
  );
}

/** Everything that used to fill My games: sound, language, reminder, nickname, export and the account. */
export function SettingsSheet({
  locale,
  open,
  onClose,
  user,
  profile,
  onProfile,
  onSignUp,
  onAccountChange,
  onLook,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  user: AccountUser | null;
  profile: Profile | null;
  onProfile: (p: Profile) => void;
  onSignUp: () => void;
  onAccountChange: () => void;
  /** "Change your look" on the profile row opens the Rewards sheet. */
  onLook?: () => void;
}) {
  const t = meStrings[locale];
  const a = accountStrings[locale];
  const L = meLookStrings[locale];
  const eq = profile ? equippedOf(profile) : null;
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

  return (
    <Sheet open={open} onClose={onClose} title={t.settings} closeLabel={t.close} look="abyss">
      {/* the profile row of the approved Settings board: who you are, your look, your nickname */}
      <div className={m.profileRow}>
        {eq ? <FramedAvatar name={user?.name || "★"} frame={eq.frame} avatar={eq.avatar} size="lg" /> : <span className={m.avatarBlank} />}
        <div className={m.profileText}>
          <b>{user?.name || t.guest}</b>
          {onLook && (
            <button type="button" className={m.btnGhost} onClick={onLook}>
              {L.changeLook}
            </button>
          )}
        </div>
      </div>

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

      <div className={m.group}>
        <h3 className={m.groupTitle}>{L.soundGroup}</h3>
        <div className={m.list}>
          <div className={m.li}>
            <span className={m.liText}>{t.sound}</span>
            <Switch on={sound} label={t.sound} onChange={(v) => (setMuted(!v), setSound(v))} />
          </div>
          <div className={m.li}>
            <span className={m.liText}>{t.music}</span>
            <Switch on={music} label={t.music} onChange={(v) => (setMusic(v), setMusicOn(v))} />
          </div>
        </div>
      </div>

      <div className={m.group}>
        <div className={m.list}>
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
        </div>
      </div>

      <div className={m.group}>
        <h3 className={m.groupTitle}>{socialStrings[locale].notifTitle}</h3>
        <div className={m.list}>
          <NotifySwitch locale={locale} label={L.notifRow} kinds={meMoreStrings[locale].pushKinds} quiet={meMoreStrings[locale].pushQuiet} />
        </div>
      </div>

      {user?.claimed && <PrivacySettings locale={locale} />}

      <SavedGames locale={locale} />

      {user?.claimed && <SupporterSettings locale={locale} />}

      {user?.claimed && open && (
        <div className={m.group}>
          <h3 className={m.groupTitle}>{authStrings[locale].methodsTitle}</h3>
          <SignInMethods locale={locale} />
        </div>
      )}

      <div className={m.group}>
        <h3 className={m.groupTitle}>{t.account}</h3>
        {user?.claimed ? (
          <>
            <p className={m.muted}>
              {a.signedInAs} <b>@{user.username}</b>
            </p>
            <div className={m.inlineRow}>
              <button type="button" className={m.btnGhost} onClick={() =>
                  void logout()
                    // this device's notifications stop carrying the account (no friends' challenges after signing out)
                    .then(() => import("@/lib/push").then(async (p) => ((await p.pushState()) === "on" ? p.syncPush(locale) : undefined)).catch(() => null))
                    .then(onAccountChange)
                }>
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
