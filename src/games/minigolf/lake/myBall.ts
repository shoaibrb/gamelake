import { BALL_LOOK } from "@/lib/rewards";
import { equippedOf, loadProfile } from "@/games/shared/profile";

/** Your ball's look (Me → Rewards): one of the catalogue's, or a sponsored ball you earned. */
export const myBall = (): { color: string; glow?: string } => {
  const p = loadProfile();
  const id = equippedOf(p).ball;
  const sp = p.spr?.[id];
  if (sp?.kind === "ball" && sp.color) return { color: sp.color, ...(sp.glow ? { glow: sp.glow } : {}) };
  return BALL_LOOK[id] ?? BALL_LOOK.white;
};
