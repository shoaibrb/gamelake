"use client";

import { useId, useMemo, type CSSProperties } from "react";
import { BALL_LOOK, FRAME_LOOK, MEMORY_LOOK, RINK_LOOK, REWARDS, HIDDEN_LOOK, SORT_LOOK, SPOT_LOOK, TABLE_LOOK, backUrl, parseFlair, rewardOf, tierOf, type Reward, type Tier } from "@/lib/rewards";
import { avatarSvg } from "@/lib/avatarArt";
import { ACHIEVEMENTS } from "@/games/shared/achievements";
import m from "./rewards.module.css";

const AV_COLOURS = ["#ffd65a", "#1fd1c1", "#ffb8c9", "#a7c4ff", "#ff9f7a", "#c8f53b", "#d6b4ff"];

/**
 * The frame someone wears: last week's top 3 get the crown frame instead, in gold, silver or bronze by place
 * ("crown", "crown2", "crown3"; Shoaib picked option B of the canvas "Crown frame: four upgrades", 3 Dec 2026).
 */
export function frameOf(code: string | null | undefined, crown?: boolean | number): string {
  if (!crown) return parseFlair(code).frame;
  return crown === 2 ? "crown2" : crown === 3 ? "crown3" : "crown";
}
const crownPlace = (frame: string) => (frame === "crown" ? 1 : frame === "crown2" ? 2 : frame === "crown3" ? 3 : 0);
/** How a frame behaves on screen: plain ring, breathing glow, fire, orbiting sparkles, rainbow, gold. */
const FRAME_FX: Record<string, string> = { sky: "fxRare", ember: "fxEmber", violet: "fxOrbit", aurora: "fxAurora", crown: "fxCrown", crown2: "fxCrown", crown3: "fxCrown", cane: "fxCane", circuit: "fxSpin", crystal: "fxSpin", cosmos: "fxCosmos", tide: "fxSpin", spectrum: "fxSpin", garland: "fxGarland" };

/** The tier a frame gives the name and title next to it. */
export const frameTier = (frame: string): Tier | "gold" => (crownPlace(frame) ? "gold" : tierOf(rewardOf("frame", frame)));

/** A player's picture (animated avatar or their letter) inside the frame they wear. */
export function FramedAvatar({
  name,
  frame,
  avatar = "letter",
  size = "md",
  coin = true,
}: {
  name: string;
  frame: string;
  avatar?: string;
  size?: "sm" | "md" | "lg" | "xl" | "xxl";
  /** The crown's coin shows LAST week's place: leave it off where a board shows its own rank beside the avatar. */
  coin?: boolean;
}) {
  const uid = useId();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) | 0;
  const look = FRAME_LOOK[frame];
  const fx = FRAME_FX[frame];
  const place = crownPlace(frame);
  const style = (look ? { "--ring": look.ring } : undefined) as CSSProperties | undefined;
  const svg = avatarSvg(avatar, uid);
  // The same object every render: React 19 writes innerHTML again whenever the object is new, which restarted the
  // avatar's animation on every re-render (Me re-renders each second for its clock: the "jerk").
  const html = useMemo(() => ({ __html: svg ?? "" }), [svg]);
  return (
    <span className={`${m.fav} ${m[`fav_${size}`]} ${look ? m.favOn : ""} ${fx ? m[fx] : ""}`} style={style} data-place={place || undefined} aria-hidden="true">
      {avatar === "hops" ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export; Hops as an offline opponent
        <img className={m.favIn} src="/hop/face-happy.svg" alt="" style={{ objectFit: "cover" }} />
      ) : svg ? (
        <span className={`${m.favIn} ${m.favArt}`} dangerouslySetInnerHTML={html} />
      ) : (
        <span className={`${m.favIn} ${m.favLetter}`} style={{ backgroundColor: AV_COLOURS[Math.abs(h) % AV_COLOURS.length] }}>
          {name.slice(0, 1).toUpperCase() || "★"}
        </span>
      )}
      {look && <i className={m.bevel} />}
      {(frame === "violet" || frame === "cosmos") && (
        <span className={m.orbit}>
          <i />
          <i />
          <i />
        </span>
      )}
      {frame === "aurora" && (
        <>
          <span className={m.twinkle} style={{ top: "-12%", left: "4%" }}>✦</span>
          <span className={m.twinkle} style={{ bottom: "-6%", right: "-6%", animationDelay: ".7s" }}>✦</span>
          <span className={m.twinkle} style={{ top: "30%", right: "-16%", animationDelay: "1.2s", fontSize: "0.7em" }}>✦</span>
        </>
      )}
      {place > 0 && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; the drawn crown (public/rewards/crown-<place>.svg) */}
          <img className={m.favCrown} src={`/rewards/crown-${place}.svg`} alt="" />
          {coin && size !== "sm" && <span className={m.crownCoin}>{place}</span>}
        </>
      )}
      {frame === "cane" && <span className={m.favTree}>🎄</span>}
    </span>
  );
}

/** The colour a name takes from its frame (undefined: normal ink). */
export const nameColour = (frame: string) => FRAME_LOOK[frame]?.name;

/** Class for a name in its frame's tier: legendary rainbow, gold shine, epic glow. */
export function nameClass(frame: string): string {
  if (frame === "cane") return m.nmXmas;
  const t = frameTier(frame);
  return t === "l" ? m.nmLeg : t === "gold" ? m.nmGold : t === "e" ? m.nmEpic : "";
}

/** Class for a title tag by the title's own tier. */
export const titleClass = (id: string) => {
  const r = rewardOf("title", id);
  return `${m.titleTag} ${r?.limited ? m.tt_x : m[`tt_${tierOf(r)}`]}`;
};

/** A small picture of a reward: the card back, the ball, the avatar, the frame on your avatar, or the title's badge icon. */
export function RewardSwatch({ r, name, avatar, size = 1 }: { r: Reward; name: string; avatar?: string; size?: number }) {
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
  if (r.kind === "table") {
    const t = TABLE_LOOK[r.id] ?? TABLE_LOOK.walnut;
    return (
      <span className={m.rwTable} style={{ width: 64 * size, height: 38 * size, background: t.rail, ["--metal" as string]: t.metal, ["--felt" as string]: t.felt }}>
        <i />
      </span>
    );
  }
  if (r.kind === "sort") {
    // Water Sort's look: its backdrop with one vessel holding three of its colours
    const l = SORT_LOOK[r.id] ?? SORT_LOOK.atelier;
    return (
      <span className={m.rwSort} style={{ width: 52 * size, height: 52 * size, background: l.bg }}>
        <i style={{ background: l.glass, ["--cap" as string]: l.cap }}>
          {l.c.map((c) => (
            <b key={c} style={{ background: c, boxShadow: l.glow ? `0 0 8px ${c}` : undefined }} />
          ))}
        </i>
      </span>
    );
  }
  if (r.kind === "spot") {
    // Spot the Difference's look: two little pictures, one circled in the look's pen
    const l = SPOT_LOOK[r.id] ?? SPOT_LOOK.ink;
    const pic = (ring: boolean) => (
      <i style={{ background: l.bg, borderColor: l.line }}>
        <b style={{ background: l.c[0], borderColor: l.line }} />
        <b style={{ background: l.c[1], borderColor: l.line }} />
        {ring && <u style={{ borderColor: l.ring }} />}
      </i>
    );
    return (
      <span className={m.rwSpot} style={{ width: 60 * size, height: 44 * size }}>
        {pic(false)}
        {pic(true)}
      </span>
    );
  }
  if (r.kind === "hidden") {
    // Hidden Objects' look: a busy little picture with one thing ringed
    const l = HIDDEN_LOOK[r.id] ?? HIDDEN_LOOK.sticker;
    return (
      <span className={m.rwSpot} style={{ width: 52 * size, height: 44 * size }}>
        <i style={{ background: l.bg, borderColor: l.line }}>
          <b style={{ background: l.c[0], borderColor: l.line }} />
          <b style={{ background: l.c[1], borderColor: l.line }} />
          <u style={{ borderColor: l.ring }} />
        </i>
      </span>
    );
  }
  if (r.kind === "rink") {
    // Air Hockey's rink: a little table with its centre line and both mallets
    const l = RINK_LOOK[r.id] ?? RINK_LOOK.arena;
    return (
      <span className={m.rwRink} style={{ width: 64 * size, height: 40 * size, background: l.ice, ["--line" as string]: l.line, ["--a" as string]: l.a, ["--b" as string]: l.b }}>
        <i />
        <b />
      </span>
    );
  }
  if (r.kind === "memory") {
    // Memory Match's look: two of its cards, one face down
    const l = MEMORY_LOOK[r.id] ?? MEMORY_LOOK.zellige;
    return (
      <span className={m.rwMemory} style={{ width: 56 * size, height: 48 * size }}>
        <i style={{ background: l.back, borderColor: l.edge }} />
        <i style={{ background: l.back, borderColor: l.edge, ["--dot" as string]: l.dot }} />
      </span>
    );
  }
  const big = size > 1.5 ? "xxl" : size > 1 ? "xl" : size < 0.8 ? "sm" : "lg";
  if (r.kind === "avatar") return <FramedAvatar name={name} frame="none" avatar={r.id} size={big} />;
  if (r.kind === "frame") return <FramedAvatar name={name} frame={r.id} avatar={avatar} size={big} />;
  return <span className={m.rwTitleIcon}>{ACHIEVEMENTS.find((a) => a.id === r.id)?.icon ?? (r.limited ? "🎄" : "🏷️")}</span>;
}

/** All avatars, for code that lists them. */
export const AVATARS = REWARDS.filter((r) => r.kind === "avatar");
