"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { SP_TEXT } from "@/lib/sponsoredStrings";
import { POOL_LIVE, REWARDS, owns, tierOf, type Reward, type RewardKind } from "@/lib/rewards";
import { EVENTS, eventDays, eventOn } from "@/lib/events";
import { eventStrings } from "@/lib/eventStrings";
import { todayKey } from "@/games/shared/dailies";
import { rewardName, rewardsStrings, titleName } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { meLookStrings } from "@/lib/meLookStrings";
import { lockerStrings } from "@/lib/lockerStrings";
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
 * Me → Rewards as "Your locker" (Shoaib approved the canvas "GameLake: Rewards locker", 3 Dec 2026, boards Locker,
 * LockerPhone, LockerItem): a big live preview of how others see you, one list of kinds (Avatars, Frames, Titles, Card
 * backs, Golf balls, Game looks, the running event, Trophies) and a grid with All / Yours / Still to get. Anything can be
 * tapped, locked ones too: the preview tries it on and the footer says how to get it. One sticky "Wear …" button.
 * It opens on the kind that was tapped (a frame on the Reward Road opens Frames).
 */
export type LockerKind = "avatar" | "frame" | "title" | "back" | "ball" | "looks" | "event" | "trophies";
const LOOKS: RewardKind[] = [...(POOL_LIVE ? (["table"] as const) : []), "sort", "memory", "spot", "hidden", "rink"];
const PREVIEWED: RewardKind[] = ["avatar", "frame", "title"];
type Filter = "all" | "yours" | "get";
type Sponsored = { id: string; kind: "back" | "ball"; name: string; sponsor: string; src?: string; color?: string; glow?: string; owned: boolean; how: string; pr: number | null };

export function lockerKindOf(k: RewardKind): LockerKind {
  return k === "avatar" || k === "frame" || k === "title" || k === "back" || k === "ball" ? k : "looks";
}

function Icon({ k }: { k: LockerKind | "lock" | "chest" | "check" | "search" }) {
  const p: Record<string, React.ReactNode> = {
    avatar: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    frame: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
    title: (
      <>
        <path d="M3 12V4h8l10 10-8 8z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </>
    ),
    back: (
      <>
        <rect x="4" y="3" width="12" height="16" rx="2" />
        <path d="M8 21h10a2 2 0 0 0 2-2V7" />
      </>
    ),
    ball: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="10" cy="9" r="1" />
        <circle cx="14" cy="11" r="1" />
        <circle cx="11" cy="14" r="1" />
      </>
    ),
    looks: <path d="M14 4l6 6-9 9H5v-6z" />,
    event: <path d="M12 3v18M4.5 7.5l15 9M4.5 16.5l15-9" />,
    trophies: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
        <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    ),
    chest: (
      <>
        <rect x="3" y="9" width="18" height="11" rx="2" />
        <path d="M3 13h18M5 9a7 5 0 0 1 14 0" />
      </>
    ),
    check: <path d="M5 12l5 5 9-10" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4-4" />
      </>
    ),
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[k]}
    </svg>
  );
}

export function RewardsSheet({
  locale,
  open,
  onClose,
  profile,
  name,
  onProfile,
  initial,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
  name: string;
  onProfile: (p: Profile) => void;
  /** the kind to open on (the Reward Road passes the tapped card's kind) */
  initial?: LockerKind;
}) {
  const t = rewardsStrings[locale];
  const l = meLookStrings[locale];
  const w = lockerStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const today = todayKey();
  const live = eventOn(today);
  const lvNow = profile ? levelFromXp(profile.xp) : null;
  const e = profile && lvNow ? { level: lvNow.level, ach: profile.ach, ev: profile.ev } : null;
  const ownedEvent = e ? EVENTS.find((ev) => REWARDS.some((x) => x.limited === ev.id && owns(x, e))) : undefined;
  const evt = live ?? ownedEvent;
  const es = evt ? eventStrings[evt.id]?.[locale] : undefined;
  const [kind, setKind] = useState<LockerKind>(initial ?? "avatar");
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [pick, setPick] = useState<Reward | null>(null);
  const [spPick, setSpPick] = useState<Sponsored | null>(null);
  const running = useSponsoredRewards(open);

  // every opening starts on the kind that was tapped, with nothing picked
  useEffect(() => {
    if (!open) return;
    setKind(initial ?? "avatar");
    setFilter("all");
    setQ("");
    setPick(null);
    setSpPick(null);
  }, [open, initial]);

  const sponsored = useMemo(() => {
    const out: Sponsored[] = [];
    if (!profile) return out;
    const sp = SP_TEXT[locale];
    for (const [id, x] of Object.entries(profile.spr ?? {})) if (x.kind === "back" || x.kind === "ball") out.push({ id, ...x, kind: x.kind, owned: true, how: "", pr: null });
    for (const { game, reward } of running) {
      if ((reward.kind !== "back" && reward.kind !== "ball") || profile.spr?.[reward.id]) continue;
      const pr = sponsoredProgress(profile, reward);
      const gname = game ? (games.find((g) => g.id === game)?.name[locale] ?? game) : "";
      out.push({ ...reward, kind: reward.kind, owned: false, how: `${reward.days ? sp.days(pr.of) : sp.rounds(pr.of, gname)} (${pr.done}/${pr.of})`, pr: pr.of ? pr.done / pr.of : 0 });
    }
    return out;
  }, [profile, running, locale]);

  if (!profile || !e || !lvNow) return null;
  const lv = lvNow;
  const eq = equippedOf(profile);
  const evDays = evt ? eventDays(profile.ev, evt.id) : 0;
  const visible = (x: Reward) => !(x.limited && !owns(x, e));
  const listOf = (k: LockerKind): Reward[] =>
    k === "trophies"
      ? []
      : k === "event"
        ? REWARDS.filter((x) => evt && x.limited === evt.id)
        : k === "looks"
          ? REWARDS.filter((x) => LOOKS.includes(x.kind) && visible(x))
          : REWARDS.filter((x) => x.kind === k && visible(x));
  const spOf = (k: LockerKind) => (k === "back" || k === "ball" ? sponsored.filter((x) => x.kind === k) : []);
  const countOf = (k: LockerKind) => {
    const all = listOf(k);
    const sp = spOf(k);
    return { have: all.filter((x) => owns(x, e)).length + sp.filter((x) => x.owned).length, of: all.length + sp.length };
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
  const progress = (x: Reward): number | null =>
    "level" in x.unlock
      ? Math.min(1, (lv.level - 1 + lv.into / lv.need) / Math.max(1, x.unlock.level - 1))
      : "event" in x.unlock
        ? Math.min(1, evDays / x.unlock.days)
        : null;
  const nameOf = (x: Reward) => (x.kind === "title" ? (x.id === "none" ? w.noTitle : titleName(locale, x.id, badges)) : rewardName(t, x.kind, x.id, badges));
  const kindLabel = (k: LockerKind) => (k === "looks" ? l.gameSkins : k === "trophies" ? l.trophies : k === "event" ? (es?.tab ?? "") : t.tabs[k]);

  // the preview tries on what's picked (even a locked one) over what's worn
  const show = {
    frame: pick?.kind === "frame" ? pick.id : eq.frame,
    avatar: pick?.kind === "avatar" ? pick.id : eq.avatar,
    title: pick?.kind === "title" ? pick.id : eq.title,
  };
  const wornOf = (k: RewardKind) => REWARDS.find((x) => x.kind === k && x.id === eq[k]);
  const showBack = pick?.kind === "back" ? pick : wornOf("back");
  const showBall = pick?.kind === "ball" ? pick : wornOf("ball");
  const choose = (x: Reward | null) => (setSpPick(null), setPick(x));

  const kinds: LockerKind[] = ["avatar", "frame", "title", "back", "ball", "looks", ...(evt && es ? (["event"] as const) : []), "trophies"];
  const owned = REWARDS.filter((x) => !("start" in x.unlock) && owns(x, e)).length;
  const total = REWARDS.filter((x) => !("start" in x.unlock) && visible(x)).length;

  // what the grid shows: the kind's rewards, or (with a search) every kind's rewards whose name matches
  const query = q.trim().toLowerCase();
  const base = query
    ? REWARDS.filter((x) => visible(x) && (PREVIEWED.includes(x.kind) || x.kind === "back" || x.kind === "ball" || LOOKS.includes(x.kind)) && nameOf(x).toLowerCase().includes(query))
    : listOf(kind);
  const list = base.filter((x) => (filter === "all" ? true : filter === "yours" ? owns(x, e) : !owns(x, e)));
  const spList = query ? [] : spOf(kind).filter((x) => (filter === "all" ? true : filter === "yours" ? x.owned : !x.owned));
  const cnt = countOf(kind);

  const card = (x: Reward) => {
    const have = owns(x, e);
    const on = eq[x.kind] === x.id;
    const picked = pick?.kind === x.kind && pick.id === x.id;
    const tier = tierOf(x);
    const chest = "chest" in x.unlock;
    const pr = have ? null : progress(x);
    return (
      <li key={`${x.kind}-${x.id}`}>
        <button
          type="button"
          className={r.it}
          data-tier={x.limited ? "x" : tier}
          data-on={on || undefined}
          data-picked={picked || undefined}
          data-locked={!have || undefined}
          data-title={x.kind === "title" || undefined}
          aria-pressed={picked || on}
          onClick={() => choose(picked ? null : x)}
        >
          <span className={r.tierline} aria-hidden="true" />
          {!have && (
            <span className={r.lk} aria-hidden="true">
              <Icon k="lock" />
            </span>
          )}
          {on && <span className={r.wearTag}>{l.wearing}</span>}
          <span className={r.art} aria-hidden="true">
            {x.kind === "title" ? (
              <span className={`${r.titleArt} ${titleClass(x.id)}`}>{nameOf(x)}</span>
            ) : (
              <RewardSwatch r={x} name={name} avatar={eq.avatar} size={x.kind === "avatar" || x.kind === "frame" ? 1.15 : 1} />
            )}
          </span>
          {x.kind !== "title" && <span className={r.nm}>{nameOf(x)}</span>}
          {have ? (
            <span className={r.sub} data-c>
              {x.limited && es ? es.name : t.tiers[tier]}
            </span>
          ) : chest ? (
            <span className={r.sub} data-chest>
              <Icon k="chest" /> {t.chestOnly}
            </span>
          ) : (
            <>
              <span className={r.sub}>{how(x)}</span>
              {pr !== null && (
                <span className={r.bar}>
                  <i style={{ width: `${Math.round(pr * 100)}%` }} />
                </span>
              )}
            </>
          )}
        </button>
      </li>
    );
  };

  const spCard = (x: Sponsored) => {
    const on = eq[x.kind] === x.id;
    const picked = spPick?.id === x.id;
    const s2 = SP_TEXT[locale];
    return (
      <li key={`sp-${x.id}`}>
        <button
          type="button"
          className={r.it}
          data-tier="s"
          data-on={on || undefined}
          data-picked={picked || undefined}
          data-locked={!x.owned || undefined}
          aria-pressed={picked || on}
          onClick={() => (setPick(null), setSpPick(picked ? null : x))}
        >
          <span className={r.tierline} aria-hidden="true" />
          {!x.owned && (
            <span className={r.lk} aria-hidden="true">
              <Icon k="lock" />
            </span>
          )}
          {on && <span className={r.wearTag}>{l.wearing}</span>}
          <span className={r.art} aria-hidden="true">
            {x.kind === "back" ? (
              // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
              <img className={r.spBack} src={x.src} alt="" width={46} height={64} loading="lazy" />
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
          <span className={r.nm}>{x.name}</span>
          <span className={r.sub} data-c>
            {x.owned ? s2.by(x.sponsor) : x.how}
          </span>
          {!x.owned && x.pr !== null && (
            <span className={r.bar}>
              <i style={{ width: `${Math.round(x.pr * 100)}%` }} />
            </span>
          )}
        </button>
      </li>
    );
  };

  // the footer: what's picked, how rare, how to get it, and one Wear button (or Back to what you wear)
  let footer: React.ReactNode;
  if (pick) {
    const have = owns(pick, e);
    const on = eq[pick.kind] === pick.id;
    const worn = wornOf(pick.kind);
    const tier = tierOf(pick);
    const pr = have ? null : progress(pick);
    footer = (
      <div className={r.foot}>
        <span className={r.footArt} aria-hidden="true">
          {pick.kind === "title" ? <span className={`${r.titleArt} ${titleClass(pick.id)}`}>{nameOf(pick)}</span> : <RewardSwatch r={pick} name={name} avatar={eq.avatar} size={0.7} />}
        </span>
        <span className={r.footText}>
          <b>{nameOf(pick)}</b>
          <span>
            <em data-tier={pick.limited ? "x" : tier}>{pick.limited && es ? es.name : t.tiers[tier]}</em>
            {` · ${have ? kindLabel(lockerKindOf(pick.kind)) : how(pick)}`}
          </span>
          {pr !== null && (
            <span className={r.bar} data-wide>
              <i style={{ width: `${Math.round(pr * 100)}%` }} />
            </span>
          )}
        </span>
        {worn && !on && worn.id !== pick.id && (
          <button type="button" className={r.ghost} onClick={() => choose(null)}>
            {w.backTo(nameOf(worn))}
          </button>
        )}
        {have && !on && (
          <button type="button" className={r.wear} onClick={() => (onProfile(equip(pick.kind, pick.id)), choose(null))}>
            <Icon k="check" />
            <span className={r.wearLong}>{l.wear(nameOf(pick))}</span>
            <span className={r.wearShort}>{w.wearOne}</span>
          </button>
        )}
      </div>
    );
  } else if (spPick) {
    const on = eq[spPick.kind] === spPick.id;
    footer = (
      <div className={r.foot}>
        <span className={r.footText}>
          <b>{spPick.name}</b>
          <span>{spPick.owned ? SP_TEXT[locale].by(spPick.sponsor) : spPick.how}</span>
        </span>
        {spPick.owned && !on && (
          <button type="button" className={r.wear} onClick={() => (onProfile(equip(spPick.kind, spPick.id)), setSpPick(null))}>
            <Icon k="check" />
            <span className={r.wearLong}>{l.wear(spPick.name)}</span>
            <span className={r.wearShort}>{w.wearOne}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <Sheet
      open={open}
      onClose={() => (choose(null), onClose())}
      title={w.title}
      aside={l.collected(owned, total)}
      closeLabel={meStrings[locale].close}
      look="abyss"
      size="locker"
      footer={footer}
    >
      <div className={r.locker}>
        {/* how others see you: the picked look tried on over what you wear */}
        <aside className={r.side}>
          <div className={r.stage}>
            <span className={r.cap}>{w.howOthers}</span>
            <span className={r.plat} aria-hidden="true" />
            <span className={r.stageAv}>
              <FramedAvatar name={name} frame={show.frame} avatar={show.avatar} size="xl" />
            </span>
            <span className={r.stageText}>
              <b className={nameClass(show.frame)} style={{ color: nameColour(show.frame) }}>
                {name || "…"}
              </b>
              {show.title !== "none" && <span className={`${r.titlePill} ${titleClass(show.title)}`}>{titleName(locale, show.title, badges)}</span>}
            </span>
          </div>
          <div className={r.also}>
            <span className={r.cap}>{w.alsoWearing}</span>
            <div className={r.slots}>
              {showBack && (
                <button type="button" className={r.slot} onClick={() => (setKind("back"), setQ(""))}>
                  <span className={r.slotArt} aria-hidden="true">
                    <RewardSwatch r={showBack} name={name} size={0.55} />
                  </span>
                  <span>
                    <b>{nameOf(showBack)}</b>
                    <small>{t.tabs.back}</small>
                  </span>
                </button>
              )}
              {showBall && (
                <button type="button" className={r.slot} onClick={() => (setKind("ball"), setQ(""))}>
                  <span className={r.slotArt} aria-hidden="true">
                    <RewardSwatch r={showBall} name={name} size={0.7} />
                  </span>
                  <span>
                    <b>{nameOf(showBall)}</b>
                    <small>{t.tabs.ball}</small>
                  </span>
                </button>
              )}
            </div>
          </div>
          {evt && es && (
            <button type="button" className={r.event} onClick={() => (setKind("event"), setQ(""), choose(null))}>
              <Icon k="event" />
              <span>
                <b>{es.name}</b>
                <small>{es.note}</small>
              </span>
              <em>{w.see}</em>
            </button>
          )}
        </aside>

        <nav className={r.rail} aria-label={w.kinds}>
          {kinds.map((k) => {
            const c = k === "trophies" ? null : countOf(k);
            return (
              <button key={k} type="button" className={r.ri} aria-pressed={!query && kind === k} onClick={() => (setKind(k), setQ(""), setFilter("all"), choose(null))}>
                <Icon k={k} />
                <span>{kindLabel(k)}</span>
                {c && (
                  <b>
                    {c.have}/{c.of}
                  </b>
                )}
              </button>
            );
          })}
          <div className={r.legend}>
            <span className={r.cap}>{w.rarity}</span>
            {(["l", "e", "r", "c"] as const).map((k) => (
              <span key={k} className={r.lg} data-tier={k}>
                <i />
                {t.tiers[k]}
              </span>
            ))}
          </div>
        </nav>

        <section className={r.main}>
          <div className={r.mainHead}>
            {(query || kind !== "trophies") && <h3>{query ? w.search : kindLabel(kind)}</h3>}
            {!query && kind !== "trophies" && <small>{l.collected(cnt.have, cnt.of)}</small>}
            <span className={r.grow} />
            {kind !== "trophies" && !query && (
              <div className={r.filters} role="group">
                {(
                  [
                    ["all", w.all],
                    ["yours", w.yours],
                    ["get", w.toGet],
                  ] as const
                ).map(([f, label]) => (
                  <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                    {label}
                  </button>
                ))}
              </div>
            )}
            <label className={r.search}>
              <Icon k="search" />
              <input type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={w.search} aria-label={w.search} />
            </label>
          </div>
          {kind === "trophies" && !query ? (
            <div className={r.trophies}>
              <AchievementsGrid locale={locale} profile={profile} bare />
            </div>
          ) : list.length + spList.length === 0 ? (
            <p className={r.empty}>{w.nothing}</p>
          ) : (
            <ul className={r.grid} data-titles={(!query && kind === "title") || undefined}>
              {list.map(card)}
              {spList.map(spCard)}
            </ul>
          )}
        </section>
      </div>
    </Sheet>
  );
}
