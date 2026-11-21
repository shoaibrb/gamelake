import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { OfflineView } from "@/components/OfflineLists";
import { locales, type Locale } from "@/lib/i18n";
import s from "@/components/site.module.css";

const alternates = Object.fromEntries(locales.map((l) => [l, l === "en" ? "/" : `/${l}/`])) as Record<Locale, string>;

export const metadata: Metadata = { title: "Offline | GameLake", robots: { index: false, follow: false } };

/**
 * Shown by the service worker (public/sw.js) instead of a page that wasn't downloaded, when
 * there's no internet. It lists the games saved on this device, in the language of the address
 * that was asked for.
 */
export default function OfflinePage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <OfflineView />
      </main>
    </SiteShell>
  );
}
