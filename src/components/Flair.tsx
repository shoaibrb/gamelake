import type { CSSProperties } from "react";
import { BALL_LOOK, FRAME_LOOK, backUrl, parseFlair, type Reward } from "@/lib/rewards";
import { ACHIEVEMENTS } from "@/games/shared/achievements";
import m from "./rewards.module.css";

const AV_COLOURS = ["#ffd65a", "#1fd1c1", "#ffb8c9", "#a7c4ff", "#ff9f7a", "#c8f53b", "#d6b4ff"];

/** The frame someone wears: last week's top 3 get the gold crown frame instead. */
export function frameOf(code: string | null | undefined, crown?: boolean): string {
  return crown ? "crown" : parseFlair(code).frame;
}

/** A player's letter avatar inside the frame they wear (leaderboards, online seats, Me → Rewards). */
export function FramedAvatar({ name, frame, size = "md" }: { name: string; frame: string; size?: "sm" | "md" | "lg" | "xl" }) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) | 0;
  const look = FRAME_LOOK[frame];
  const style = (look ? { "--ring": look.ring } : undefined) as CSSProperties | undefined;
  return (
    <span className={`${m.fav} ${m[`fav_${size}`]} ${look ? m.favOn : ""} ${look?.glow ? m.favGlow : ""}`} style={style} aria-hidden="true">
      <span className={m.favIn} style={{ background: AV_COLOURS[Math.abs(h) % AV_COLOURS.length] }}>
        {name.slice(0, 1).toUpperCase() || "★"}
      </span>
      {frame === "crown" && <span className={m.favCrown}>👑</span>}
    </span>
  );
}

/** The colour a name takes from its frame (undefined: normal ink). */
export const nameColour = (frame: string) => FRAME_LOOK[frame]?.name;

/** A small picture of a reward: the card back, the ball, the frame on your avatar, or the title tag. */
export function RewardSwatch({ r, name, size = 1 }: { r: Reward; name: string; size?: number }) {
  if (r.kind === "back")
    // eslint-disable-next-line @next/next/no-img-element -- static export
    return <img className={m.rwBack} src={backUrl(r.id)} alt="" width={46 * size} height={64 * size} loading="lazy" />;
  if (r.kind === "ball") {
    const b = BALL_LOOK[r.id] ?? BALL_LOOK.white;
    return (
      <span
        className={m.rwBall}
        style={{ width: 40 * size, height: 40 * size, background: `radial-gradient(circle at 34% 30%, #fff 0 8%, ${b.color} 45%, color-mix(in srgb, ${b.color} 60%, #000) 100%)`, boxShadow: b.glow ? `0 0 14px ${b.color}` : undefined }}
      />
    );
  }
  if (r.kind === "frame") return <FramedAvatar name={name} frame={r.id} size={size > 1 ? "xl" : "lg"} />;
  return <span className={m.rwTitleIcon}>{ACHIEVEMENTS.find((a) => a.id === r.id)?.icon ?? "🏷️"}</span>;
}

