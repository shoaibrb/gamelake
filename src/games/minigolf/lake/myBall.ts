import { BALL_LOOK } from "@/lib/rewards";
import { equippedOf, loadProfile } from "@/games/shared/profile";

/** Your ball's look (Me → Rewards). */
export const myBall = () => BALL_LOOK[equippedOf(loadProfile()).ball] ?? BALL_LOOK.white;
