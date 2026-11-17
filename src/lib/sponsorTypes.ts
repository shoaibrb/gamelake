/** What the site gets about sponsors from /api/config (server/sponsors.ts makes it). No imports: the API uses it too. */

export const BUNDLES = ["daily", "event", "valentine", "xmas"] as const;
export type BundleId = (typeof BUNDLES)[number];
export type RewardKind = "back" | "ball";

/** What a page shows for a sponsor. */
export type Brand = { s: string; name: string; src?: string; url: string; tag?: string; line?: string };
export type PublicReward = {
  id: string;
  kind: RewardKind;
  name: string;
  sponsor: string;
  plays?: number;
  days?: number;
  src?: string;
  color?: string;
  glow?: string;
  until?: string;
};
export type PublicGameSponsor = { brand: Brand; end?: true; chip?: true; spot?: true; button?: { label: string }; reward?: PublicReward };
export type PublicSponsors = {
  games: Record<string, PublicGameSponsor>;
  bundles: Partial<Record<BundleId, Brand & { reward?: PublicReward }>>;
  jigsaw: { id: string; title: string; url: string; src: string; dates?: string[]; s?: string }[];
};

