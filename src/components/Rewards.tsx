"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SP_TEXT } from "@/lib/sponsoredStrings";
import { POOL_LIVE, REWARDS, levelTrack, owns, tierOf, type Reward, type RewardKind } from "@/lib/rewards";
import { EVENTS, eventDays, eventOn } from "@/lib/events";
import { eventStrings } from "@/lib/eventStrings";
import { todayKey } from "@/games/shared/dailies";
import { rewardName, rewardsStrings, titleName } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { equip, equippedOf, levelFromXp, type Profile } from "@/games/shared/profile";
import { FramedAvatar, RewardSwatch, nameClass, nameColour, titleClass } from "./Flair";
import { Sheet } from "./Sheet";
import { meStrings } from "@/lib/meStrings";
import { games } from "@/lib/games";
import { useSponsoredRewards } from "@/lib/siteConfig";
import { sponsoredProgress } from "@/games/shared/sponsoredRewards";
import me from "./me.module.css";
import rw from "./rewards.module.css";

const m = { ...me, ...rw };

/** Sponsored rewards (admin › Sponsors): the tag, who offers it, and how to earn it. */

const KINDS: RewardKind[] = ["avatar", "frame", "title", "back", "ball", ...(POOL_LIVE ? (["table"] as const) : []), "sort", "memory", "spot", "hidden"];

/** Me → Rewards: the level track and everything you can wear, by kind. Tap one you own to use it. */
export function RewardsSheet({
  locale,
  open,
  onClose,
  profile,
  name,
  onProfile,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
  name: string;
  onProfile: (p: Profile) => void;
}) {
  const t = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  // the running event (or the last one whose prizes you own) gets its own tab, first
  const today = todayKey();
  const live = eventOn(today);
  const ownedEvent = profile
    ? EVENTS.find((ev) => REWARDS.some((r) => r.limited === ev.id && owns(r, { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev })))
    : undefined;
  const evt = live ?? ownedEvent;
  const es = evt ? eventStrings[evt.id]?.[locale] : undefined;
  const [kindState, setKind] = useState<RewardKind | "event" | null>(null);
  const running = useSponsoredRewards(open);
  if (!profile) return null;
  const kind: RewardKind | "event" = kindState ?? (live && es ? "event" : "avatar");
  const lv = levelFromXp(profile.xp);
  const e = { level: lv.level, ach: profile.ach, ev: profile.ev };
  const eq = equippedOf(profile);
  const items = kind === "event" ? REWARDS.filter((r) => r.limited === evt?.id) : REWARDS.filter((r) => r.kind === kind && !(r.limited && !owns(r, e)));
  const evDays = evt ? eventDays(profile.ev, evt.id) : 0;
  // sponsored backs and balls: the ones you earned, then the ones running now that you can still earn
  const sponsored = (k: "back" | "ball") => {
    const sp = SP_TEXT[locale];
    const out: { id: string; kind: "back" | "ball"; name: string; sponsor: string; src?: string; color?: string; glow?: string; owned: boolean; how: string }[] = [];
    for (const [id, r] of Object.entries(profile.spr ?? {})) if (r.kind === k) out.push({ id, ...r, owned: true, how: "" });
    for (const { game, reward } of running) {
      if (reward.kind !== k || profile.spr?.[reward.id]) continue;
      const pr = sponsoredProgress(profile, reward);
      const gname = game ? (games.find((g) => g.id === game)?.name[locale] ?? game) : "";
      out.push({ ...reward, owned: false, how: `${reward.days ? sp.days(pr.of) : sp.rounds(pr.of, gname)} (${pr.done}/${pr.of})` });
    }
    return out;
  };
  const how = (r: Reward) =>
    "level" in r.unlock
      ? t.level(r.unlock.level)
      : "ach" in r.unlock
        ? t.earn(badges[r.unlock.ach]?.[0] ?? r.unlock.ach)
        : "event" in r.unlock && es
          ? `${es.days(r.unlock.days)} · ${es.toGo(Math.max(0, r.unlock.days - evDays))}`
          : "";

  return (
    <Sheet open={open} onClose={onClose} title={t.title} closeLabel={meStrings[locale].close}>
      {/* how others see you: avatar in its frame, name and title */}
      <div className={m.rwPreview}>
        <FramedAvatar name={name} frame={eq.frame} avatar={eq.avatar} size="xl" />
        <span className={m.rwWho}>
          <b className={nameClass(eq.frame)} style={{ color: nameColour(eq.frame) }}>
            {name || "…"}
          </b>
          {eq.title !== "none" && <span className={titleClass(eq.title)}>{titleName(locale, eq.title, badges)}</span>}
          <small>{t.seenAs}</small>
        </span>
      </div>
      <div className={m.rwHead}>
        <RewardTrack locale={locale} profile={profile} name={name} />
      </div>
      <div className={m.chips} role="tablist">
        {evt && es && (
          <button type="button" role="tab" className={`${m.chip} ${m.evChip}`} aria-pressed={kind === "event"} onClick={() => setKind("event")}>
            ❄ {es.tab}
          </button>
        )}
        {KINDS.map((k) => (
          <button key={k} type="button" role="tab" className={m.chip} aria-pressed={kind === k} onClick={() => setKind(k)}>
            {t.tabs[k]}
          </button>
        ))}
      </div>
      <p className={m.small}>{kind === "event" ? es?.note : t.kindNote[kind]}</p>
      <ul className={kind === "title" ? m.rwList : m.rwGrid}>
        {items.map((r) => {
          const have = owns(r, e);
          const on = eq[r.kind] === r.id;
          const label = rewardName(t, r.kind, r.id, badges);
          return (
            <li key={r.id}>
              <button
                type="button"
                className={`${m.rwItem} ${on ? m.rwOn : ""} ${have ? "" : m.rwLocked}`}
                disabled={!have}
                aria-pressed={on}
                onClick={() => onProfile(equip(r.kind, r.id))}
              >
                {on && <span className={m.rwTag}>{t.on}</span>}
                {r.limited && es && <span className={m.limitedTag}>{es.limited}</span>}
                <span className={m.rwArt}>
                  {r.kind === "title" && kind === "event" ? (
                    <span className={titleClass(r.id)}>{label}</span>
                  ) : (
                    <RewardSwatch r={r} name={name} avatar={eq.avatar} />
                  )}
                </span>
                <span className={m.rwName} style={kind === "title" && have ? { color: nameColour(eq.frame) } : undefined}>
                  {r.kind === "title" && kind === "event" ? t.tabs.title : label}
                </span>
                {!have && <span className={m.rwHow}>🔒{kind === "title" ? "" : ` ${how(r)}`}</span>}
                {have && !("start" in r.unlock) && kind !== "title" && (
                  <span className={`${m.rar} ${m[`rar_${r.limited ? "x" : tierOf(r)}`]}`}>{r.limited && es ? es.name : t.tiers[tierOf(r)]}</span>
                )}
              </button>
            </li>
          );
        })}
        {(kind === "back" || kind === "ball") &&
          sponsored(kind).map((x) => {
            const on = eq[kind] === x.id;
            const sp = SP_TEXT[locale];
            return (
              <li key={x.id}>
                <button
                  type="button"
                  className={`${m.rwItem} ${on ? m.rwOn : ""} ${x.owned ? "" : m.rwLocked}`}
                  disabled={!x.owned}
                  aria-pressed={on}
                  onClick={() => onProfile(equip(kind, x.id))}
                >
                  {on && <span className={m.rwTag}>{t.on}</span>}
                  <span className={m.limitedTag}>{sp.tag}</span>
                  <span className={m.rwArt}>
                    {x.kind === "back" ? (
                      // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
                      <img className={m.rwBack} src={x.src} alt="" width={46} height={64} loading="lazy" />
                    ) : (
                      <span
                        className={m.rwBall}
                        style={{ width: 40, height: 40, background: `radial-gradient(circle at 34% 30%, #fff 0 8%, ${x.color} 45%, color-mix(in srgb, ${x.color} 60%, #000) 100%)`, boxShadow: x.glow ? `0 0 14px ${x.glow}` : undefined }}
                      />
                    )}
                  </span>
                  <span className={m.rwName}>{x.name}</span>
                  <span className={m.rwHow}>{x.owned ? sp.by(x.sponsor) : `🔒 ${x.how}`}</span>
                </button>
              </li>
            );
          })}
      </ul>
    </Sheet>
  );
}

/** Level bar and the next five rewards that come with levels (Me and the Rewards sheet). */
export function RewardTrack({ locale, profile, name }: { locale: Locale; profile: Profile; name: string }) {
  const t = rewardsStrings[locale];
  const lv = levelFromXp(profile.xp);
  const next = levelTrack(lv.level, 5);
  return (
    <div className={m.rwTrackBox}>
      <div className={m.rwTrackTop}>
        <b>{t.level(lv.level)}</b>
        <span>{t.toLevel((lv.need - lv.into).toLocaleString(), lv.level + 1)}</span>
      </div>
      <div className={m.bar}>
        <i style={{ width: `${Math.round((lv.into / lv.need) * 100)}%` }} />
      </div>
      {next.length > 0 && (
        <ol className={m.rwTrack}>
          {next.map((r, i) => (
            <li key={`${r.kind}-${r.id}`} className={i === 0 ? m.rwNext : undefined}>
              <span className={m.rwTrackArt}>
                <RewardSwatch r={r} name={name} avatar={equippedOf(profile).avatar} size={0.62} />
              </span>
              <span>{"level" in r.unlock ? t.level(r.unlock.level) : ""}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
