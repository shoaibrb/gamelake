"use client";

/**
 * AdSense units on guide pages only (Shoaib, 20 Nov 2026; the approved canvas "GameLake guide ads and consent banner").
 * Nothing renders and Google's script never loads unless Admin › Ads has guide ads on, the page's language is on and the
 * page isn't excluded (src/lib/adSettings.ts). Never used on the home page, game pages, inside games or in embeds.
 */
import { useEffect, useRef } from "react";
import { adPath, type GuideSlot } from "@/lib/adSettings";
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
  locale,
}: {
  cfg: Settings;
  slot: GuideSlot;
  label: string;
  rail?: boolean;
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
}: {
  locale: Locale;
  label: string;
}) {
  const cfg = useAllowed(locale);
  const wide =
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1440px)").matches;
  if (!cfg?.slots.rail || !wide) return null;
  return (
    <aside className={s.railTrack} aria-label={label}>
      <Unit cfg={cfg} slot="rail" label={label} rail locale={locale} />
    </aside>
  );
}
