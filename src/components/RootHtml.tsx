import { splashLinks } from "@/lib/splash";
import type { ReactNode } from "react";
import { hreflang, type Locale } from "@/lib/i18n";
import { appModeScript } from "@/lib/appModeScript";
import { earlyTapScript, loadScript, thumbScript } from "@/lib/earlyTap";
import { seasonScript } from "@/lib/christmas";
import { rewardsScript } from "@/lib/rewards";
import "@/styles/globals.css";

/** Self-hosted (public/fonts): loading fonts from Google would send every visitor's IP address to Google without consent. */
const fontsHref = "/fonts/site.css";

export function RootHtml({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    // suppressHydrationWarning: embed pages set their theme on <html> before React loads
    <html lang={hreflang[locale]} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- app router root layout */}
      <head>
        <link rel="preload" href="/fonts/files/figtree-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/files/bricolage-grotesque-latin-opsz-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontsHref} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* AdSense site ownership (same publisher as public/ads.txt). Only a tag: Google's ad script still loads
            nowhere but guide pages, and only when Admin › Ads turns guide ads on (src/components/GuideAd.tsx). */}
        <meta name="google-adsense-account" content="ca-pub-9795946633198707" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        {splashLinks.map((l) => (
          <link key={l.href} rel="apple-touch-startup-image" href={l.href} media={l.media} />
        ))}
        <meta name="mobile-web-app-capable" content="yes" />
        {/* An address opened as gamelake.com//games/… (a bad link elsewhere): Next's router reads "//games/…" as
            another host and its history update throws SecurityError (Firefox, Health 4 Dec 2026). Tidy it first. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var p=location.pathname;if(/^\\/\\//.test(p))try{history.replaceState(history.state,"",p.replace(/^\\/+/,"/")+location.search+location.hash)}catch(e){}})();`,
          }}
        />
        {/* The Android app: mark <html data-app> before anything paints (src/lib/appMode.ts). */}
        <script dangerouslySetInnerHTML={{ __html: appModeScript }} />
        <script dangerouslySetInnerHTML={{ __html: earlyTapScript + thumbScript + loadScript }} />
        {/* Christmas header link from 1 Dec (src/lib/christmas.ts) */}
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
        {/* Your card back (Me → Rewards), before the cards paint (src/lib/rewards.ts) */}
        <script dangerouslySetInnerHTML={{ __html: rewardsScript }} />
        {/* If a page open from before a new release can't load one of its files,
            reload once into the new release instead of showing an error. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var k="gl-reloaded";function again(){if(navigator.onLine===false)return;try{var t=+sessionStorage.getItem(k)||0;if(Date.now()-t<15000)return;sessionStorage.setItem(k,String(Date.now()))}catch(e){}location.reload()}addEventListener("error",function(e){var s=e.target;if(s&&s.tagName&&(s.tagName==="SCRIPT"||s.tagName==="LINK")&&String(s.src||s.href).indexOf("/_next/")>-1)again()},true);addEventListener("unhandledrejection",function(e){var m=String(e.reason&&(e.reason.name+" "+e.reason.message));if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(m))again()})})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
