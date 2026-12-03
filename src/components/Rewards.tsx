"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SP_TEXT } from "@/lib/sponsoredStrings";
import { POOL_LIVE, REWARDS, owns, tierOf, type Reward, type RewardKind } from "@/lib/rewards";
import { EVENTS, eventDays, eventOn } from "@/lib/events";
import { eventStrings } from "@/lib/eventStrings";
import { todayKey } from "@/games/shared/dailies";
import { rewardName, rewardsStrings, titleName } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { meLookStrings } from "@/lib/meLookStrings";
import { equip, equippedOf, levelFromXp, type Profile } from "@/games/shared/profile";
import { FramedAvatar, RewardSwatch, nameClass, nameColour, titleClass } from "./Flair";
import { AchievementsGrid } from "./AchievementsGrid";
import { Sheet } from "./Sheet";
import { meStrings } from "@/lib/meStrings";
import { games } from "@/lib/games";
import { useSponsoredRewards } from "@/lib/siteConfig";
import { sponsoredProgress } from "@/games/shared/sponsoredRewards";
import r from "./rewardsSheet.module.css";

/**
 * Me → Rewards (Shoaib approved "Rewards sheet · your look" and "· game skins", 23 Nov 2026, replacing the wall of eleven
 * chips): three tabs. Your look = avatars, frames and titles, picked with a live preview and worn with one button.
 * Game skins = one row per game that has looks, opened to its swatches (a tap wears an owned one). Badges = the badge grid.
 * A running event (or one whose prizes you own) gets a fourth tab.
 */
type Tab = "look" | "skins" | "badges" | "event";
const LOOK: RewardKind[] = ["avatar", "frame", "title"];
const SKINS: RewardKind[] = ["back", "ball", ...(POOL_LIVE ? (["table"] as const) : []), "sort", "memory", "spot", "hidden"];
/** Rarity colours from the approved sheet: common grey, rare teal, epic purple, legendary gold. */
const TIER_CLASS = { c: r.rc, r: r.rr, e: r.re, l: r.rl } as const;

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
  const l = meLookStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const today = todayKey();
  const live = eventOn(today);
  const ownedEvent = profile
    ? EVENTS.find((ev) => REWARDS.some((x) => x.limited === ev.id && owns(x, { level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev })))
    : undefined;
  const evt = live ?? ownedEvent;
  const es = evt ? eventStrings[evt.id]?.[locale] : undefined;
  const [tabState, setTab] = useState<Tab | null>(null);
  const [kind, setKind] = useState<RewardKind>("avatar");
  const [pick, setPick] = useState<Reward | null>(null);
  const [openSkin, setOpenSkin] = useState<RewardKind | null>("back");
  const running = useSponsoredRewards(open);
  if (!profile) return null;
  const tab: Tab = tabState ?? (live && es ? "event" : "look");
  const lv = levelFromXp(profile.xp);
  const e = { level: lv.level, ach: profile.ach, ev: profile.ev };
  const eq = equippedOf(profile);
  const evDays = evt ? eventDays(profile.ev, evt.id) : 0;
  const listOf = (k: RewardKind) => REWARDS.filter((x) => x.kind === k && !(x.limited && !owns(x, e)));
  const countOf = (k: RewardKind) => {
    const all = listOf(k);
    return `${all.filter((x) => owns(x, e)).length}/${all.length}`;
  };
  const how = (x: Reward) =>
    "level" in x.unlock
      ? t.level(x.unlock.level)
      : "ach" in x.unlock
        ? t.earn(badges[x.unlock.ach]?.[0] ?? x.unlock.ach)
        : "event" in x.unlock && es
          ? `${es.days(x.unlock.days)} · ${es.toGo(Math.max(0, x.unlock.days - evDays))}`
          : "chest" in x.unlock
            ? t.fromChest
            : "";
  // how far along a locked one is (level or event days), 0–1; null when there's nothing to measure
  const progress = (x: Reward): number | null =>
    "level" in x.unlock
      ? Math.min(1, (lv.level - 1 + lv.into / lv.need) / Math.max(1, x.unlock.level - 1))
      : "event" in x.unlock
        ? Math.min(1, evDays / x.unlock.days)
        : null;

  // the preview shows what's picked (not yet worn) on top of what's worn
  const show = {
    frame: pick?.kind === "frame" ? pick.id : eq.frame,
    avatar: pick?.kind === "avatar" ? pick.id : eq.avatar,
    title: pick?.kind === "title" ? pick.id : eq.title,
  };
  const canWear = !!pick && owns(pick, e) && eq[pick.kind] !== pick.id;
  const wear = () => {
    if (!pick) return;
    onProfile(equip(pick.kind, pick.id));
    setPick(null);
  };

  // sponsored backs and balls: the ones you earned, then the ones running now that you can still earn
  const sponsored = (k: RewardKind) => {
    if (k !== "back" && k !== "ball") return [];
    const sp = SP_TEXT[locale];
    const out: {
      id: string;
      kind: "back" | "ball";
      name: string;
      sponsor: string;
      src?: string;
      color?: string;
      glow?: string;
      owned: boolean;
      how: string;
    }[] = [];
    for (const [id, x] of Object.entries(profile.spr ?? {})) if (x.kind === k) out.push({ id, ...x, owned: true, how: "" });
    for (const { game, reward } of running) {
      if (reward.kind !== k || profile.spr?.[reward.id]) continue;
      const pr = sponsoredProgress(profile, reward);
      const gname = game ? (games.find((g) => g.id === game)?.name[locale] ?? game) : "";
      out.push({ ...reward, owned: false, how: `${reward.days ? sp.days(pr.of) : sp.rounds(pr.of, gname)} (${pr.done}/${pr.of})` });
    }
    return out;
  };

  const item = (x: Reward, small = false) => {
    const have = owns(x, e);
    const on = eq[x.kind] === x.id;
    const picked = pick?.kind === x.kind && pick.id === x.id;
    const label = rewardName(t, x.kind, x.id, badges);
    const pr = have ? null : progress(x);
    const skin = !LOOK.includes(x.kind);
    return (
      <li key={`${x.kind}-${x.id}`}>
        <button
          type="button"
          className={`${r.item} ${small ? r.small : ""}`}
          data-on={on || undefined}
          data-picked={(picked && !on) || undefined}
          data-locked={!have || undefined}
          aria-pressed={skin ? on : picked || on}
          aria-disabled={!have || undefined}
          onClick={() => {
            if (!have) return setPick(skin ? null : x);
            // a skin is worn at once; a look is picked first so the preview shows it
            if (skin) onProfile(equip(x.kind, x.id));
            else setPick(on ? null : x);
          }}
        >
          {on && <span className={r.wearing}>{l.wearing}</span>}
          {x.limited && es && <span className={r.limited}>{es.limited}</span>}
          {"chest" in x.unlock && <span className={`${r.limited} ${r.chestTag}`}>{t.chestOnly}</span>}
          <span className={r.art} aria-hidden="true">
            {x.kind === "title" ? (
              <span className={`${r.titleArt} ${titleClass(x.id)}`}>{label}</span>
            ) : (
              <RewardSwatch r={x} name={name} avatar={eq.avatar} size={small ? 0.8 : 1} />
            )}
          </span>
          {x.kind !== "title" && (
            <span className={r.name}>
              {!have && (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              )}
              {label}
            </span>
          )}
          {have ? (
            !("start" in x.unlock) && (
              <span className={`${r.tier} ${x.limited ? r.rx : TIER_CLASS[tierOf(x)]}`}>{x.limited && es ? es.name : t.tiers[tierOf(x)].toUpperCase()}</span>
            )
          ) : (
            <>
              {pr !== null && (
                <span className={r.prog}>
                  <i style={{ width: `${Math.round(pr * 100)}%` }} />
                </span>
              )}
              <span className={r.how}>{how(x)}</span>
            </>
          )}
        </button>
      </li>
    );
  };

  const tabs: [Tab, string][] = [
    ...(evt && es ? ([["event", `❄ ${es.tab}`]] as [Tab, string][]) : []),
    ["look", l.yourLook],
    ["skins", l.gameSkins],
    ["badges", l.badges],
  ];
  const owned = REWARDS.filter((x) => !("start" in x.unlock) && owns(x, e)).length;
  const total = REWARDS.filter((x) => !("start" in x.unlock)).length;

  return (
    <Sheet
      open={open}
      onClose={() => (setPick(null), onClose())}
      title={t.title}
      aside={l.collected(owned, total)}
      closeLabel={meStrings[locale].close}
      look="abyss"
      footer={
        (tab === "look" || tab === "event") && canWear && pick ? (
          <button type="button" className={r.wear} onClick={wear}>
            {l.wear(pick.kind === "title" ? titleName(locale, pick.id, badges) : rewardName(t, pick.kind, pick.id, badges))}
          </button>
        ) : undefined
      }
    >
      {/* how others will see you: avatar in its frame, name and title (the picked look on top of what you wear) */}
      <div className={r.preview}>
        <FramedAvatar name={name} frame={show.frame} avatar={show.avatar} size="xl" />
        <span className={r.previewText}>
          <span className={r.cap}>{l.preview}</span>
          <b className={nameClass(show.frame)} style={{ color: nameColour(show.frame) }}>
            {name || "…"}
          </b>
          {show.title !== "none" && <span className={`${r.titlePill} ${titleClass(show.title)}`}>{titleName(locale, show.title, badges)}</span>}
        </span>
      </div>

      <div className={r.seg} role="tablist" aria-label={t.title}>
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => (setTab(id), setPick(null))}>
            {label}
          </button>
        ))}
      </div>

      {tab === "look" && (
        <>
          <div className={r.chips}>
            {LOOK.map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {t.tabs[k]} <small>{countOf(k)}</small>
              </button>
            ))}
          </div>
          <p className={r.note}>{t.kindNote[kind]}</p>
          <ul className={kind === "title" ? r.titles : r.grid}>{listOf(kind).map((x) => item(x))}</ul>
        </>
      )}

      {tab === "skins" && (
        <>
          <p className={r.note}>{l.skinsNote}</p>
          <div className={r.rows}>
            {SKINS.map((k) => {
              const list = listOf(k);
              const cur = list.find((x) => eq[k] === x.id) ?? list[0];
              const isOpen = openSkin === k;
              const sp = sponsored(k);
              return (
                <div key={k} className={r.skinRow}>
                  <button type="button" className={r.rowHead} aria-expanded={isOpen} onClick={() => setOpenSkin(isOpen ? null : k)}>
                    <span className={r.rowArt} aria-hidden="true">
                      {cur && <RewardSwatch r={cur} name={name} avatar={eq.avatar} size={0.55} />}
                    </span>
                    <span className={r.rowName}>{t.tabs[k]}</span>
                    <small>{countOf(k)}</small>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--ink-muted)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d={isOpen ? "M6 15l6-6 6 6" : "M9 5l7 7-7 7"} />
                    </svg>
                  </button>
                  {isOpen && (
                    <ul className={r.swatches}>
                      {list.map((x) => item(x, true))}
                      {sp.map((x) => {
                        const on = eq[x.kind] === x.id;
                        const s2 = SP_TEXT[locale];
                        return (
                          <li key={x.id}>
                            <button
                              type="button"
                              className={`${r.item} ${r.small}`}
                              data-on={on || undefined}
                              data-locked={!x.owned || undefined}
                              aria-pressed={on}
                              aria-disabled={!x.owned || undefined}
                              onClick={() => x.owned && onProfile(equip(x.kind, x.id))}
                            >
                              {on && <span className={r.wearing}>{l.wearing}</span>}
                              <span className={r.limited}>{s2.tag}</span>
                              <span className={r.art} aria-hidden="true">
                                {x.kind === "back" ? (
                                  // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
                                  <img src={x.src} alt="" width={37} height={51} loading="lazy" />
                                ) : (
                                  <span
                                    className={r.ball}
                                    style={{
                                      background: `radial-gradient(circle at 34% 30%, #fff 0 8%, ${x.color} 45%, color-mix(in srgb, ${x.color} 60%, #000) 100%)`,
                                      boxShadow: x.glow ? `0 0 14px ${x.glow}` : undefined,
                                    }}
                                  />
                                )}
                              </span>
                              <span className={r.name}>{x.name}</span>
                              <span className={r.how}>{x.owned ? s2.by(x.sponsor) : x.how}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab === "badges" && (
        <>
          <p className={r.note}>{l.badgesNote}</p>
          <AchievementsGrid locale={locale} profile={profile} bare />
        </>
      )}

      {tab === "event" && evt && es && (
        <>
          <p className={r.note}>{es.note}</p>
          <ul className={r.grid}>{REWARDS.filter((x) => x.limited === evt.id).map((x) => item(x))}</ul>
        </>
      )}
    </Sheet>
  );
}
