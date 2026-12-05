import { getDictionary, type Locale } from "@/lib/i18n";
import type { Category } from "@/lib/gameCovers";
import { categoryAlternates, categoryCopy, categoryPath } from "@/lib/categories";
import { quizAlternates, quizPath } from "@/lib/quizHub";
import { footballAlternates, footballPath } from "@/lib/footballHub";
import { quizPage } from "@/lib/quizPage";
import { footballPage } from "@/lib/footballPage";
import { pageMetadata, partialMetadata } from "@/lib/seo";
import type { HubId } from "@/lib/hubs/defs";
import { hubText } from "@/content/hubs";
import { NEW_HUBS, newHubAlternates, newHubPath, type NewHubId } from "@/lib/hubs/newHubs";
import { HUB_LINKS } from "@/lib/hubs/registry";
import { twoSwitcher } from "@/lib/twoPlayerGames";
import { friendsAlternates } from "@/lib/friendsGames";
import { parkourAlternates } from "@/lib/parkour";
import { ioSwitcher } from "@/lib/ioGames";
import { idleSwitcher } from "@/lib/idleGames";
import { couplesAlternates } from "@/lib/couples";
import { dailyHubPath } from "@/lib/dailyRoute";
import { locales } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { SiteShell } from "../SiteShell";
import { PageTracker } from "../PageTracker";
import { HubView } from "./HubView";
import { SeasonDeco } from "./SeasonDeco";
import { christmasAlternates, christmasPath, christmasWords } from "@/lib/christmas";
import { newYearAlternates, newYearOwn, newYearPath, newYearWords } from "@/lib/newyear";
import { valentineAlternates, valentinePath, valentineWords } from "@/lib/valentine";

/** the season pages: their header and footer dress (SiteShell look) and backdrop */
const SEASON_LOOK: Partial<Record<HubId, "xmas" | "ny" | "val">> = { christmas: "xmas", newyear: "ny", valentine: "val" };

type Page = { alternates: Record<Locale, string>; path: string; name: string; track: string };

function pageOf(id: HubId, locale: Locale): Page {
  const t = getDictionary(locale);
  if (id === "quiz") return { alternates: quizAlternates, path: quizPath(locale), name: quizPage[locale].h1, track: "quiz" };
  if (id === "football") return { alternates: footballAlternates, path: footballPath(locale), name: footballPage[locale].h1, track: "football" };
  if (id === "multi" || id === "solitaire" || id === "sports")
    return { alternates: newHubAlternates(id), path: newHubPath(id, locale), name: NEW_HUBS[id][locale].h1, track: id };
  if (id === "christmas") return { alternates: christmasAlternates, path: christmasPath(locale), name: christmasWords[locale].nav, track: "christmas" };
  if (id === "newyear") return { alternates: newYearAlternates, path: newYearPath(locale), name: newYearWords[locale].nav, track: "newyear" };
  if (id === "valentine") return { alternates: valentineAlternates, path: valentinePath(locale), name: valentineWords[locale].nav, track: "valentine" };
  // pages that had their own layout before (their search words stay in their old metadata functions, called by the routes)
  const own: Partial<Record<HubId, [() => Record<Locale, string>, string]>> = {
    two: [twoSwitcher, "twoplayer"],
    friends: [() => friendsAlternates, "friends"],
    parkour: [() => parkourAlternates, "parkour"],
    io: [ioSwitcher, "io"],
    idle: [idleSwitcher, "idle"],
    couples: [() => couplesAlternates, "couples"],
    daily: [() => Object.fromEntries(locales.map((l) => [l, dailyHubPath(l)])) as Record<Locale, string>, "daily"],
  };
  const o = own[id];
  if (o) return { alternates: o[0](), path: HUB_LINKS[id].path(locale) ?? "/", name: id === "daily" ? retentionStrings[locale].hub.title : HUB_LINKS[id].name(locale), track: o[1] };
  const cat = id as Category;
  return { alternates: categoryAlternates(cat), path: categoryPath(locale, cat), name: t.footer.cats[cat], track: `cat-${id}` };
}

/** Search titles and descriptions stay each market's own (researched per page; quizPage, footballPage, categoryCopy). */
export function hubMetadata(id: HubId, locale: Locale) {
  if (id === "quiz") {
    const p = quizPage[locale];
    return partialMetadata({ locale, title: p.title, description: p.description, alternates: quizAlternates, share: "quiz" });
  }
  if (id === "football") {
    const p = footballPage[locale];
    return partialMetadata({ locale, title: p.title, description: p.description, alternates: footballAlternates, share: "football" });
  }
  if (id === "multi" || id === "solitaire" || id === "sports") {
    const w = NEW_HUBS[id as NewHubId][locale];
    return pageMetadata({ locale, title: w.title, description: w.description, alternates: newHubAlternates(id), share: id === "solitaire" ? "cat-cards" : "home" });
  }
  // season pages keep their researched search words; Turkey's New Year page is its Christmas page (newYearOwn leaves tr out)
  if (id === "christmas") {
    const w = christmasWords[locale];
    return pageMetadata({ locale, title: w.title, description: w.description, alternates: christmasAlternates, share: "christmas" });
  }
  if (id === "newyear") {
    const w = newYearWords[locale];
    return partialMetadata({ locale, title: w.title, description: w.description, alternates: newYearOwn, share: "newyear" });
  }
  if (id === "valentine") {
    const w = valentineWords[locale];
    return pageMetadata({ locale, title: w.title, description: w.description, alternates: valentineAlternates, share: "valentine" });
  }
  // the description is the page's own lead (categoryCopy's counted "27 free card games" broke the no-numbers rule)
  const cat = id as Category;
  const c = categoryCopy(locale, cat);
  return pageMetadata({ locale, title: c.title, description: hubText(id, locale).lead, alternates: categoryAlternates(cat), share: `cat-${cat}` });
}

/** A hub or category page in the 5 Dec 2026 layout, with the site's header and footer. */
export function HubPage({ id, locale }: { id: HubId; locale: Locale }) {
  const p = pageOf(id, locale);
  return (
    <SiteShell locale={locale} alternates={p.alternates} look={SEASON_LOOK[id]}>
      <PageTracker page={p.track} locale={locale} />
      <main>
        <HubView locale={locale} id={id} name={p.name} url={p.path} deco={SEASON_LOOK[id] ? <SeasonDeco kind={SEASON_LOOK[id]!} /> : undefined} />
      </main>
    </SiteShell>
  );
}
