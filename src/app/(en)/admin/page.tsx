import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";
import { SiteShell } from "@/components/SiteShell";
import { locales, type Locale } from "@/lib/i18n";
import s from "@/components/site.module.css";

export const metadata: Metadata = { title: "Admin | GameLake", robots: { index: false, follow: false } };

const alternates = Object.fromEntries(locales.map((l) => [l, "/admin/"])) as Record<Locale, string>;

export default function AdminPage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <AdminPortal />
      </main>
    </SiteShell>
  );
}
