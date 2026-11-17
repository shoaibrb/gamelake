/**
 * Sponsored rewards (admin › Sponsors): a card back or a Mini Golf ball a sponsor offers. Players earn it by playing
 * the sponsored game a number of rounds (or, for the Holiday Event bundle, a number of event days) while the deal
 * runs, then choose whether to wear it. Earned rewards are kept in the profile with their look (`Profile.spr`), so
 * they stay after the sponsorship ends; progress is `Profile.spn`. Never on embeds.
 */
import { loadSiteConfig, sponsoredRewards, type PublicReward } from "@/lib/siteConfig";
import { eventDays, eventOn } from "@/lib/events";
import { visitSponsor } from "@/lib/visit";
import { REWARDS_EVENT, loadProfile, saveProfile, type Profile } from "./profile";
import { todayKey } from "./dailies";
import type { SponsoredWin } from "./SponsoredUnlock";

/** The sponsored card back this profile wears, as a picture (undefined when it wears a normal one). */
export function wornSponsoredBack(): string | undefined {
  try {
    const p = loadProfile();
    const id = p.eq?.back ?? "";
    const r = p.spr?.[id];
    return r?.kind === "back" ? r.src : undefined;
  } catch {
    return undefined;
  }
}

const sponsorOf = (rewardId: string) => /-([a-z0-9]{6,12})$/.exec(rewardId)?.[1] ?? "";

function grant(p: Profile, r: PublicReward, where: string, wins: SponsoredWin[], logo?: string): boolean {
  if (p.spr?.[r.id]) return false;
  p.spr = {
    ...(p.spr ?? {}),
    [r.id]: {
      kind: r.kind,
      name: r.name,
      sponsor: r.sponsor,
      ...(r.src ? { src: r.src } : {}),
      ...(r.color ? { color: r.color } : {}),
      ...(r.glow ? { glow: r.glow } : {}),
    },
  };
  visitSponsor("sr", sponsorOf(r.id), "reward", where);
  wins.push({ reward: r, logo, sid: sponsorOf(r.id), where });
  return true;
}

/**
 * After a finished round of `game` (gamelake.com only): one more round towards its sponsored reward, and a check
 * of the event bundle's reward (event days). Dispatches "gl-rewards" when something was earned.
 */
export async function countSponsoredRound(game: string) {
  const c = await loadSiteConfig();
  const list = sponsoredRewards(c);
  if (!list.length) return;
  const p = loadProfile();
  let changed = false;
  const wins: SponsoredWin[] = [];
  for (const { game: g, bundle, reward } of list) {
    if (p.spr?.[reward.id]) continue;
    if (g === game && reward.plays) {
      const n = (p.spn?.[reward.id] ?? 0) + 1;
      p.spn = { ...(p.spn ?? {}), [reward.id]: n };
      changed = true;
      if (n >= reward.plays) grant(p, reward, game, wins, c.games[game]?.brand.src);
    } else if (bundle === "event" && reward.days) {
      const ev = eventOn(todayKey());
      if (ev && eventDays(p.ev, ev.id) >= reward.days && grant(p, reward, "event", wins, c.bundles.event?.src)) changed = true;
    }
  }
  if (!changed) return;
  saveProfile(p);
  if (!wins.length) return;
  dispatchEvent(new CustomEvent(REWARDS_EVENT));
  // the big moment with the sponsor's logo (its own small chunk, loaded only now)
  void import("./SponsoredUnlock").then((m) => m.showSponsoredUnlocks(wins));
}

/** How far this profile is towards a sponsored reward: rounds (or event days) done and needed. */
export function sponsoredProgress(p: Profile, r: PublicReward): { done: number; of: number; owned: boolean } {
  const owned = !!p.spr?.[r.id];
  if (r.days) {
    const ev = eventOn(todayKey());
    return { done: ev ? Math.min(r.days, eventDays(p.ev, ev.id)) : 0, of: r.days, owned };
  }
  const of = r.plays ?? 1;
  return { done: owned ? of : Math.min(of, p.spn?.[r.id] ?? 0), of, owned };
}
