import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { SupportBody } from "@/components/SupportBody";
import s from "@/components/site.module.css";
import { locales, type Locale } from "@/lib/i18n";

const alternates = Object.fromEntries(locales.map((l) => [l, "/admin/support-preview/"])) as Record<Locale, string>;

export const metadata: Metadata = { title: "Support page preview | GameLake admin", robots: { index: false, follow: false } };

/** Admin › Supporters › Open preview: the support page exactly as players will see it, while it is still switched off.
 *  Lives under /admin, so only the team reaches it (functions/admin/_middleware.ts). */
export default function SupportPreviewPage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <SupportBody locale="en" back="/admin/support-preview/" preview />
      </main>
    </SiteShell>
  );
}
