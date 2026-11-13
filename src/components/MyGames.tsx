"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ACCOUNT_EVENT,
  ApiError,
  SCORE_EVENT,
  claim,
  deleteAccount,
  ensureSession,
  getAccount,
  history,
  login,
  logout,
  refreshMe,
  rename,
  type AccountUser,
  type History,
} from "@/lib/account";
import { accountStrings, hatEmoji } from "@/lib/accountStrings";
import { games } from "@/lib/games";
import { localePath, type Locale } from "@/lib/i18n";
import { Mascot } from "@/games/shared/Mascot";
import { ACH_EVENT } from "@/games/shared/achievements";
import {
  levelFromXp,
  loadProfile,
  loadProfileForDailies,
  saveProfile,
  type Hat,
  type Profile,
} from "@/games/shared/profile";
import { gameHref } from "./GameCard";
import { OfflineDownloads } from "./Offline";
import { AppLanguage } from "./AppMode";
import { DailyReminder } from "./DailyReminder";
import { WallSwitch } from "./WallSwitch";
import { AchievementsGrid } from "./AchievementsGrid";
import { PageTracker } from "./PageTracker";
import s from "./account.module.css";
import { HopsBadge } from "@/components/HopsBadge";

export function MyGames({ locale, today }: { locale: Locale; today?: ReactNode }) {
  const t = accountStrings[locale];
  const [profile, setProfile] = useState<Profile | null>(null);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [online, setOnline] = useState<boolean | null>(null);
  const [hist, setHist] = useState<History | null>(null);
  const [name, setName] = useState("");
  const [nameMsg, setNameMsg] = useState("");
  const [form, setForm] = useState<"claim" | "login">("claim");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const errText = (e: unknown) =>
    t.errors[e instanceof ApiError ? e.code : "default"] ?? t.errors.default;

  const sync = useCallback(async () => {
    setProfile(loadProfileForDailies());
    const acc = getAccount() ?? (await ensureSession());
    if (!acc) {
      setOnline(false);
      return;
    }
    setOnline(true);
    setUser(acc.user);
    setName(acc.user.name);
    try {
      const u = await refreshMe();
      if (u) {
        setUser(u);
        setName(u.name);
      }
      setProfile(loadProfile());
      setHist(await history());
    } catch {
      /* show what we have */
    }
  }, []);

  useEffect(() => {
    void sync();
    const onScore = () =>
      void history()
        .then(setHist)
        .catch(() => {});
    window.addEventListener(SCORE_EVENT, onScore);
    return () => window.removeEventListener(SCORE_EVENT, onScore);
  }, [sync]);

  useEffect(() => {
    const onAch = () => setProfile(loadProfile());
    window.addEventListener(ACH_EVENT, onAch);
    return () => window.removeEventListener(ACH_EVENT, onAch);
  }, []);

  useEffect(() => {
    const onAcc = () => {
      const a = getAccount();
      if (a) setUser(a.user);
    };
    window.addEventListener(ACCOUNT_EVENT, onAcc);
    return () => window.removeEventListener(ACCOUNT_EVENT, onAcc);
  }, []);

  const saveName = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await rename(name);
      setNameMsg(t.saved);
    } catch (x) {
      setNameMsg(
        x instanceof ApiError && x.code === "bad_name" ? t.badName : errText(x),
      );
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      if (form === "claim") await claim(username, password);
      else await login(username, password);
      setPassword("");
      await sync();
    } catch (x) {
      setErr(errText(x));
    } finally {
      setBusy(false);
    }
  };

  const pickHat = (h: Hat) => {
    if (!profile) return;
    const p = { ...profile, hat: h };
    saveProfile(p);
    setProfile(p);
  };

  const lv = profile ? levelFromXp(profile.xp) : null;
  const gameName = (id: string) =>
    games.find((g) => g.id === id)?.name[locale] ?? id;

  return (
    <div className={s.page}>
      <PageTracker page="me" locale={locale} />
      <h1 className={s.title}>{t.myGames}</h1>
      {today}

      <div id="downloads" style={{ marginBottom: "var(--space-6)", scrollMarginTop: "var(--header-h)" }}>
        <OfflineDownloads locale={locale} />
      </div>
      <AppLanguage locale={locale} />

      <div className={s.grid}>
        {/* Hops and progress */}
        <section className={s.card}>
          <div className={s.hero}>
            <Mascot mood="happy" size={120} hat={profile?.hat ?? "none"} />
            <div>
              <p className={s.big}>{user?.name ?? "…"}</p>
              {lv && (
                <>
                  <p className={s.muted}>
                    {t.level} {lv.level} · {profile?.xp.toLocaleString(locale)}{" "}
                    {t.xp}
                  </p>
                  <div className={s.bar} aria-hidden="true">
                    <span
                      style={{
                        width: `${Math.round((lv.into / lv.need) * 100)}%`,
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
          {profile && (
            <>
              <h3 className={s.h3}>{t.hats}</h3>
              <div className={s.hats}>
                {profile.hats.map((h) => (
                  <button
                    key={h}
                    type="button"
                    className={s.hatBtn}
                    aria-pressed={profile.hat === h}
                    onClick={() => pickHat(h)}
                    aria-label={h}
                  >
                    {hatEmoji[h] || <HopsBadge size={24} />}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className={s.inline}>
            <DailyReminder locale={locale} />
          </div>
          {online && (
            <form className={s.inline} onSubmit={saveName}>
              <label htmlFor="nick">{t.nickname}</label>
              <div className={s.inlineRow}>
                <input
                  id="nick"
                  value={name}
                  maxLength={20}
                  onChange={(e) => (setName(e.target.value), setNameMsg(""))}
                />
                <button type="submit" className={s.btn}>
                  {t.save}
                </button>
              </div>
              {nameMsg && <p className={s.msg}>{nameMsg}</p>}
            </form>
          )}
        </section>

        {/* Account */}
        <section className={s.card}>
          {online === false ? (
            <p className={s.note}>{t.offline}</p>
          ) : user?.claimed ? (
            <>
              <p className={s.muted}>{t.signedInAs}</p>
              <p className={s.big}>@{user.username}</p>
              <WallSwitch locale={locale} />
              <div className={s.actions}>
                <button
                  type="button"
                  className={s.btnGhost}
                  onClick={() =>
                    void logout().then(
                      () => (setUser(null), setHist(null), sync()),
                    )
                  }
                >
                  {t.signOut}
                </button>
                <button
                  type="button"
                  className={s.btnDanger}
                  onClick={() => {
                    if (window.confirm(t.confirmDelete))
                      void deleteAccount().then(
                        () => (setUser(null), setHist(null), sync()),
                      );
                  }}
                >
                  {t.deleteAccount}
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className={s.h2}>
                {form === "claim" ? t.guestTitle : t.signIn}
              </h2>
              {form === "claim" && <p className={s.muted}>{t.guestBody}</p>}
              <form className={s.form} onSubmit={submit}>
                <label>
                  {t.username}
                  <input
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t.usernameHint}
                    required
                  />
                </label>
                <label>
                  {t.password}
                  <input
                    type="password"
                    autoComplete={
                      form === "claim" ? "new-password" : "current-password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={form === "claim" ? t.passwordHint : ""}
                    required
                  />
                </label>
                {err && <p className={s.err}>{err}</p>}
                <button type="submit" className={s.btn} disabled={busy}>
                  {form === "claim" ? t.createAccount : t.signIn}
                </button>
              </form>
              <p className={s.switch}>
                {form === "claim" ? t.haveAccount : t.newHere}{" "}
                <button
                  type="button"
                  onClick={() => (
                    setForm(form === "claim" ? "login" : "claim"),
                    setErr("")
                  )}
                >
                  {form === "claim" ? t.signIn : t.createAccount}
                </button>
              </p>
            </>
          )}
        </section>
      </div>

      <AchievementsGrid locale={locale} profile={profile} />

      {/* Stats */}
      <section className={s.card}>
        <h2 className={s.h2}>{t.recent}</h2>
        {!hist?.recent.length ? (
          <p className={s.note}>
            {t.noGames}{" "}
            <Link href={localePath(locale)} className={s.link}>
              {t.playSomething} →
            </Link>
          </p>
        ) : (
          <>
            <div className={s.totals}>
              {hist.totals.map((g) => {
                const game = games.find((x) => x.id === g.game);
                return (
                  <Link
                    key={g.game}
                    href={game ? gameHref(locale, game) : localePath(locale)}
                    className={s.total}
                  >
                    <b>{gameName(g.game)}</b>
                    <span>
                      {t.played} {g.played} · {t.won} {g.won}
                    </span>
                    <span>
                      {t.best} {g.best.toLocaleString(locale)}
                    </span>
                  </Link>
                );
              })}
            </div>
            <ol className={s.rows}>
              {hist.recent.slice(0, 12).map((r, i) => (
                <li key={i} className={`${s.row} ${s.histRow}`}>
                  <span className={s.hat}>{r.won ? "✅" : "💧"}</span>
                  <span className={s.name}>
                    {gameName(r.game)}{" "}
                    <em>· {t[r.mode as "easy"] ?? r.mode}</em>
                  </span>
                  <span className={s.lvl}>
                    {new Date(r.at * 1000).toLocaleDateString(locale, {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <b className={s.value}>{r.score.toLocaleString(locale)}</b>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </div>
  );
}
