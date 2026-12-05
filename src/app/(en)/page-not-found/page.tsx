import type { Metadata } from "next";
import { IntentLink as Link } from "@/components/IntentLink";
import { SiteShell } from "@/components/SiteShell";
import { games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { gameHref } from "@/lib/gameRoute";
import { popularIds } from "@/lib/popular";
import { locales, type Locale } from "@/lib/i18n";
import n from "@/components/notFound.module.css";

const alternates = Object.fromEntries(locales.map((l) => [l, l === "en" ? "/" : `/${l}/`])) as Record<Locale, string>;

export const metadata: Metadata = { title: "Page not found | GameLake", robots: { index: false, follow: true } };

/** Most played this week (popular.json at build), else these. Only games anyone can start alone, with a cover. */
const FALLBACK = ["solitaire", "minesweeper", "sudoku", "2048", "wordguess", "ludo"];
function pick() {
  const ok = (id: string) => {
    const g = games.find((x) => x.id === id);
    return g && coverUrl(g.art) && g.category !== "couples" ? g : null;
  };
  const out: (typeof games)[number][] = [];
  for (const id of [...popularIds, ...FALLBACK]) {
    const g = ok(id);
    if (g && !out.includes(g)) out.push(g);
    if (out.length === 6) break;
  }
  return out;
}

/**
 * The site's 404 page. The build copies this page's HTML to out/404.html
 * (see package.json), which Cloudflare serves for any address that doesn't
 * exist, and the admin guard serves to non-admins. Built to the approved
 * canvas of 5 Dec 2026: Hops' face, a search box and six games, so a dead link still ends in a game.
 */
export default function NotFound() {
  const list = pick();
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={n.page}>
        <div className={n.face}>
          <img src="/hop/face-think.svg" alt="" width={150} height={150} />
          <span aria-hidden="true">?</span>
        </div>
        <p className={n.code}>Error 404</p>
        <h1>This page doesn&apos;t exist</h1>
        <p className={n.lead}>It may have moved, or the link has a typo. Search for the game you wanted, or play one of these.</p>
        <form className={n.search} role="search" action="/">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <label htmlFor="q404" className="sr-only">
            Search games
          </label>
          <input id="q404" name="q" placeholder="Search games" autoComplete="off" />
          <button type="submit">Search</button>
        </form>
        <ul className={n.games}>
          {list.map((g) => (
            <li key={g.id}>
              <a href={gameHref("en", g)} data-game={g.id}>
                <img src={coverUrl(g.art)!} alt="" width={180} height={180} loading="lazy" />
                <span>{g.name.en}</span>
              </a>
            </li>
          ))}
        </ul>
        <Link href="/" className={n.back}>
          Back to all games
        </Link>
        <p className={n.langs}>
          <span lang="es">Página no encontrada</span> · <span lang="pt">Página não encontrada</span> · <span lang="tr">Sayfa bulunamadı</span> ·{" "}
          <span lang="fr">Page introuvable</span> · <span lang="de">Seite nicht gefunden</span> · <span lang="it">Pagina non trovata</span> ·{" "}
          <span lang="pl">Nie znaleziono strony</span> · <span lang="nl">Pagina niet gevonden</span> · <span lang="sv">Sidan hittades inte</span> ·{" "}
          <span lang="ja">ページが見つかりません</span> · <span lang="ko">페이지를 찾을 수 없어요</span>
        </p>
      </main>
    </SiteShell>
  );
}
