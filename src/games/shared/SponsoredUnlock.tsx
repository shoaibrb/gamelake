"use client";

/**
 * The big moment when a sponsored reward (card back or Mini Golf ball) is earned: the sponsor's logo and name, the
 * reward, "Use it now" / "Later". Loaded only when one is earned (`countSponsoredRound`), drawn into its own root.
 */
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { isLocale, type Locale } from "@/lib/i18n";
import { rewardsStrings } from "@/lib/rewardsStrings";
import { SP_TEXT } from "@/lib/sponsoredStrings";
import type { PublicReward } from "@/lib/sponsorTypes";
import { visitSponsor } from "@/lib/visit";
import { equip } from "./profile";
import r from "@/components/rewards.module.css";

export type SponsoredWin = { reward: PublicReward; logo?: string; sid: string; where: string };

function Moment({ win, locale, onClose }: { win: SponsoredWin; locale: Locale; onClose: () => void }) {
  const t = rewardsStrings[locale];
  const sp = SP_TEXT[locale];
  const { reward } = win;
  const [bye, setBye] = useState(false);
  const close = () => (setBye(true), onClose());
  useEffect(() => {
    visitSponsor("sv", win.sid, "reward", win.where);
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per moment
  }, []);
  if (bye) return null;
  return (
    <div className={`${r.bigUnlock} ${r.big_sp}`} role="dialog" aria-modal="true" aria-label={t.newUnlock}>
      <div className={r.bigRays} aria-hidden="true" />
      <div className={r.bigBody}>
        <p className={r.bigKicker}>
          {win.logo && (
            // eslint-disable-next-line @next/next/no-img-element -- sponsor logo served by the API
            <img className={r.bigLogo} src={win.logo} alt="" width={28} height={28} />
          )}
          {sp.tag} · {sp.by(reward.sponsor)}
        </p>
        <h2 className={r.bigName}>{reward.name}</h2>
        <p className={r.bigWhy}>{t.tabs[reward.kind]}</p>
        <div className={r.bigArt}>
          {reward.kind === "back" ? (
            // eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API
            <img src={reward.src} alt="" width={120} height={168} />
          ) : (
            <span
              className={r.rwBall}
              style={{
                background: `radial-gradient(circle at 34% 30%, #fff 0 8%, ${reward.color} 45%, color-mix(in srgb, ${reward.color} 60%, #000) 100%)`,
                boxShadow: reward.glow ? `0 0 30px ${reward.glow}` : undefined,
              }}
            />
          )}
          <span className={r.bigStar} style={{ top: "-6%", left: "-4%" }}>✦</span>
          <span className={r.bigStar} style={{ top: "22%", right: "-12%", animationDelay: ".5s" }}>✦</span>
          <span className={r.bigStar} style={{ bottom: "-4%", left: "8%", animationDelay: "1s" }}>✦</span>
        </div>
      </div>
      <div className={r.bigActs}>
        <button type="button" className={r.bigUse} onClick={() => (equip(reward.kind, reward.id), close())} autoFocus>
          {t.useNow}
        </button>
        <button type="button" className={r.bigLater} onClick={close}>
          {t.later}
        </button>
      </div>
    </div>
  );
}

/** Shows the moments one after another (more than one can be earned by the same round). */
export function showSponsoredUnlocks(wins: SponsoredWin[]) {
  if (!wins.length || typeof document === "undefined") return;
  const lang = document.documentElement.lang.slice(0, 2);
  const locale: Locale = isLocale(lang) ? lang : "en";
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host);
  const next = (i: number) => {
    if (i >= wins.length) {
      setTimeout(() => (root.unmount(), host.remove()), 0);
      return;
    }
    root.render(<Moment key={i} win={wins[i]} locale={locale} onClose={() => next(i + 1)} />);
  };
  next(0);
}
