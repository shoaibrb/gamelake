import type { Metadata } from "next";
import { IntentLink as Link } from "@/components/IntentLink";
import { Mascot } from "@/games/shared/Mascot";
import { SiteShell } from "@/components/SiteShell";
import { locales, type Locale } from "@/lib/i18n";
import s from "@/components/site.module.css";

const alternates = Object.fromEntries(locales.map((l) => [l, l === "en" ? "/" : `/${l}/`])) as Record<Locale, string>;

export const metadata: Metadata = { title: "Page not found | GameLake", robots: { index: false, follow: true } };

/**
 * The site's 404 page. The build copies this page's HTML to out/404.html
 * (see package.json), which Cloudflare serves for any address that doesn't
 * exist, and the admin guard serves to non-admins.
 */
export default function NotFound() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <div className={s.notFound}>
          <Mascot mood="think" size={150} />
          <h1>This page swam away</h1>
          <p className={s.muted}>
            We couldn&apos;t find that page. It may have moved, or the link has a typo.
            <br />
            <span lang="es">No encontramos esta página.</span> · <span lang="pt">Página não encontrada.</span> · <span lang="tr">Sayfa bulunamadı.</span> ·{" "}
            <span lang="fr">Page introuvable.</span> · <span lang="de">Seite nicht gefunden.</span> · <span lang="pl">Nie znaleziono strony.</span> ·{" "}
            <span lang="it">Pagina non trovata.</span> · <span lang="nl">Pagina niet gevonden.</span> · <span lang="sv">Sidan hittades inte.</span> ·{" "}
            <span lang="ja">ページが見つかりません。</span> · <span lang="ko">페이지를 찾을 수 없어요.</span>
          </p>
          <Link href="/" className={s.notFoundBtn}>
            Back to games
          </Link>
        </div>
      </main>
    </SiteShell>
  );
}
