"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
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
import { useOfflineState } from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import { Sheet } from "./Sheet";
import { authStrings } from "@/lib/authStrings";
import m from "./me.module.css";

const SignInMethods = dynamic(() => import("./auth/SignInMethods"), { ssr: false });

export type Section = "profile" | "sound" | "language" | "notify" | "privacy" | "signin" | "saved" | "account";

const ICON: Record<Section, string> = {
  profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6",
  sound: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
  language: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
  notify: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  privacy: "M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3",
  signin: "M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 12l9-9M17 6l3 3",
  saved: "M12 4v12M6 11l6 6 6-6M5 20h14",
  account: "M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10",
};
function Icon({ k }: { k: Section | "chev" | "back" }) {
  const d = k === "chev" ? "M9 6l6 6-6 6" : k === "back" ? "M15 6l-6 6 6 6" : ICON[k];
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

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
  section,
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
  /** Open on this part (the bell's cog opens "notify"). */
  section?: Section | null;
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

  const N = meMoreStrings[locale].setNav;
  const off = useOfflineState();
  const savedN = Object.keys(off.games).length;
  // a computer shows a section beside the menu at once; a phone starts on the list and opens one at a time
  const [wide, setWide] = useState(false);
  const [cur, setCur] = useState<Section | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 760px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (open) setCur(section ?? (window.matchMedia("(min-width: 760px)").matches ? "profile" : null));
  }, [open, section]);
  const list = (
    [
      { k: "sound", label: L.soundGroup, value: sound ? N.on : N.off, show: true },
      { k: "language", label: t.language, value: localeNames[locale], show: true },
      { k: "notify", label: socialStrings[locale].notifTitle, show: true },
      { k: "privacy", label: socialStrings[locale].setTitle, show: !!user?.claimed },
      { k: "signin", label: authStrings[locale].methodsTitle, show: !!user?.claimed },
      { k: "saved", label: offlineStrings[locale].downloads, value: String(savedN), show: savedN > 0 },
      { k: "account", label: t.account, show: true },
    ] as { k: Section; label: string; value?: string; show: boolean }[]
  ).filter((x) => x.show);
  const title = (k: Section) => (k === "profile" ? N.profile : (list.find((x) => x.k === k)?.label ?? ""));
  const pane = (k: Section): ReactNode => {
    switch (k) {
      case "profile":
        return (
          <>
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
          </>
        );
      case "sound":
        return (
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
        );
      case "language":
        return (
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
        );
      case "notify":
        return (
        <div className={m.list}>
          <NotifySwitch locale={locale} label={L.notifRow} kinds={meMoreStrings[locale].pushKinds} quiet={meMoreStrings[locale].pushQuiet} />
        </div>
        );
      case "privacy":
        return (
          <div className={m.setBare}>
            <PrivacySettings locale={locale} />
          </div>
        );
      case "signin":
        return open ? <SignInMethods locale={locale} /> : null;
      case "saved":
        return (
          <div className={m.setBare}>
            <SavedGames locale={locale} />
          </div>
        );
      case "account":
        return (
          <>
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
            {user?.claimed && <SupporterSettings locale={locale} />}
          </>
        );
    }
  };

  return (
    <Sheet open={open} onClose={onClose} title={t.settings} closeLabel={t.close} look="abyss" wide={wide}>
      {/* Settings, redone (approved board, 3 Dec 2026): sections on the left on a computer, a list that opens one
          section at a time on a phone */}
      <div className={m.setGrid} data-wide={wide || undefined}>
        {(wide || !cur) && (
          <nav className={m.setNav} aria-label={t.settings}>
            <button type="button" className={m.setMe} onClick={() => setCur("profile")} aria-current={wide && cur === "profile" ? "page" : undefined}>
              {eq ? <FramedAvatar name={user?.name || "★"} frame={eq.frame} avatar={eq.avatar} size="md" /> : <span className={m.avatarBlank} />}
              <span className={m.setMeText}>
                <b>{user?.name || t.guest}</b>
                <small>{N.nameLook}</small>
              </span>
              {!wide && <Icon k="chev" />}
            </button>
            <ul className={m.setList}>
              {list.map((x) => (
                <li key={x.k}>
                  <button type="button" className={m.setItem} onClick={() => setCur(x.k)} aria-current={wide && cur === x.k ? "page" : undefined}>
                    <Icon k={x.k} />
                    <span className={m.setLabel}>{x.label}</span>
                    {!wide && x.value && <span className={m.setValue}>{x.value}</span>}
                    {!wide && <Icon k="chev" />}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {cur && (
          <section className={m.setPane} aria-label={title(cur)}>
            <div className={m.setPaneHead}>
              {!wide && (
                <button type="button" className={m.setBack} onClick={() => setCur(null)} aria-label={t.settings}>
                  <Icon k="back" />
                </button>
              )}
              <h3>{title(cur)}</h3>
            </div>
            {pane(cur)}
          </section>
        )}
      </div>
    </Sheet>
  );
}

