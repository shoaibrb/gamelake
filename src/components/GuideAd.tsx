"use client";

/**
 * AdSense units on guide pages (Shoaib, 20 Nov 2026; the approved canvas "GameLake guide ads and consent banner") and in
 * the three spots around the game on game pages (GameAd, layout A of 29 Nov 2026). Nothing renders and Google's script
 * never loads unless Admin › Ads has that kind of page and that spot on, the page's language is on and the page isn't
 * excluded (src/lib/adSettings.ts). Never inside games, on the home page, in embeds or in the app.
 */
import { adsPersonal, cmpRunning } from "@/lib/consent";
import { useEffect, useRef, type ReactNode } from "react";
import { adPath, type AdSlot, type GameSlot, type GuideSlot } from "@/lib/adSettings";
import { useGuideAdSettings } from "@/lib/siteConfig";
import { localePath, type Locale } from "@/lib/i18n";
import { useSupport } from "@/lib/useSupport";
import { supportMini } from "@/lib/supportMini";
import s from "./guideAd.module.css";

type Settings = NonNullable<ReturnType<typeof useGuideAdSettings>>;

/** The settings when this page may show ads, else null. */
function useAllowed(locale: Locale): Settings | null {
  const cfg = useGuideAdSettings();
  // supporters (Patreon, Admin › Supporters) see no ads anywhere while the program is on
  const { pieces, me } = useSupport(!!cfg);
  if (!cfg || typeof window === "undefined") return null;
  if (pieces && me?.active) return null;
  if (
    document.documentElement.hasAttribute("data-embed") ||
    document.documentElement.hasAttribute("data-app")
  )
    return null;
  if (cfg.offLocales.includes(locale)) return null;
  if (cfg.exclude.includes(adPath(location.pathname) ?? "")) return null;
  return cfg;
}

let scriptFor = "";
/** Google's ad script, once per page, only when a unit is about to show. */
function loadScript(client: string) {
  if (scriptFor === client) return;
  scriptFor = client;
  // our own notice's choice (Türkiye, Brazil, elsewhere): no "yes" to personalised ads = ads without profiling cookies
  if (!cmpRunning() && !adsPersonal()) {
    const w = window as unknown as { adsbygoogle: unknown[] & { requestNonPersonalizedAds?: number } };
    w.adsbygoogle = w.adsbygoogle || [];
    w.adsbygoogle.requestNonPersonalizedAds = 1;
  }
  const el = document.createElement("script");
  el.async = true;
  el.crossOrigin = "anonymous";
  el.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  document.head.appendChild(el);
}

/** One quiet line under an in-article ad (Admin › Supporters › "Hide ads" line): never in the app (store rules). */
function HideAdsLine({ locale }: { locale: Locale }) {
  const { pieces } = useSupport();
  if (!pieces?.adLine || !pieces.page) return null;
  const t = supportMini[locale];
  return (
    <p className={s.hideAds} data-app-hide="">
      <a href={localePath(locale, "support/")}>{t.hideAds}</a> · {t.pwywShort}
    </p>
  );
}

function Unit({
  cfg,
  slot,
  label,
  rail,
  size,
  locale,
}: {
  cfg: Settings;
  slot: AdSlot;
  label: string;
  rail?: boolean;
  /** A fixed size (game-page spots): width × height of the unit. */
  size?: [number, number];
  locale: Locale;
}) {
  const ref = useRef<HTMLModElement>(null);
  const id = cfg.slots[slot]!;
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.pushed) return;
    el.dataset.pushed = "1";
    loadScript(cfg.client);
    try {
      const w = window as unknown as { adsbygoogle: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      /* blocked by an ad blocker: the box stays empty */
    }
  }, [cfg.client, id]);
  if (size)
    return (
      <div className={s.fixed} data-ad-slot-name={slot}>
        <span className={s.label}>{label}</span>
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: "inline-block", width: size[0], height: size[1] }}
          data-ad-client={cfg.client}
          data-ad-slot={id}
          data-adtest={cfg.test ? "on" : undefined}
        />
      </div>
    );
  return (
    <div className={rail ? s.rail : s.ad} data-ad-slot-name={slot}>
      <span className={s.label}>{label}</span>
      {rail ? (
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: "inline-block", width: 300, height: 600 }}
          data-ad-client={cfg.client}
          data-ad-slot={id}
          data-adtest={cfg.test ? "on" : undefined}
        />
      ) : (
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: "block", textAlign: "center" }}
          data-ad-layout="in-article"
          data-ad-format="fluid"
          data-ad-client={cfg.client}
          data-ad-slot={id}
          data-adtest={cfg.test ? "on" : undefined}
        />
      )}
      {!rail && <HideAdsLine locale={locale} />}
    </div>
  );
}

/** An in-article unit (slots g1, g2, g3). */
export function GuideAd({
  slot,
  locale,
  label,
}: {
  slot: Exclude<GuideSlot, "rail">;
  locale: Locale;
  label: string;
}) {
  const cfg = useAllowed(locale);
  if (!cfg?.slots[slot]) return null;
  return <Unit cfg={cfg} slot={slot} label={label} locale={locale} />;
}

/** The 300×600 unit in the right margin, wide screens only (CSS); its parent spans the article body. */
export function GuideRail({
  locale,
  label,
  inline,
}: {
  locale: Locale;
  label: string;
  /** In its own column of the guide's grid (the redesign of 5 Dec 2026), not the right margin. */
  inline?: boolean;
}) {
  const cfg = useAllowed(locale);
  const wide =
    typeof window !== "undefined" &&
    window.matchMedia(inline ? "(min-width: 1360px)" : "(min-width: 1440px)").matches;
  if (!cfg?.slots.rail || !wide) return null;
  return (
    <aside className={inline ? s.railInline : s.railTrack} aria-label={label}>
      <Unit cfg={cfg} slot="rail" label={label} rail locale={locale} />
    </aside>
  );
}

const GAME_SIZE: Record<GameSlot, [number, number, number]> = {
  // width, height, the narrowest window it shows on (the spot's own CSS hides it below that)
  p1: [300, 250, 0],
  p2: [728, 90, 761],
  p3: [300, 600, 1100],
  p4: [160, 600, 1800],
};

/**
 * A spot around the game on a game page: the AdSense unit while Admin › Ads has game-page ads and this spot on,
 * else GameLake's own covers or banner (children), so the page never looks empty.
 */
export function GameAd({
  slot,
  locale,
  label,
  children,
}: {
  slot: GameSlot;
  locale: Locale;
  label: string;
  children: ReactNode;
}) {
  const cfg = useAllowed(locale);
  const [w, h, min] = GAME_SIZE[slot];
  const fits = typeof window !== "undefined" && window.matchMedia(`(min-width: ${min}px)`).matches;
  if (!cfg?.slots[slot] || !fits) return <>{children}</>;
  return <Unit cfg={cfg} slot={slot} label={label} size={[w, h]} locale={locale} />;
}
