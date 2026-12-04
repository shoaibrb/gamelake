import { getDictionary, type Locale } from "@/lib/i18n";
import { categoryAlternates, categoryCopy, categoryPath } from "@/lib/categories";
import { quizAlternates, quizPath } from "@/lib/quizHub";
import { footballAlternates, footballPath } from "@/lib/footballHub";
import { quizPage } from "@/lib/quizPage";
import { footballPage } from "@/lib/footballPage";
import { pageMetadata, partialMetadata } from "@/lib/seo";
import type { HubId } from "@/lib/hubs/defs";
import { hubText } from "@/content/hubs";
import { NEW_HUBS, newHubAlternates, newHubPath, type NewHubId } from "@/lib/hubs/newHubs";
import { SiteShell } from "../SiteShell";
import { PageTracker } from "../PageTracker";
import { HubView } from "./HubView";

type Page = { alternates: Record<Locale, string>; path: string; name: string; track: string };

function pageOf(id: HubId, locale: Locale): Page {
  const t = getDictionary(locale);
  if (id === "quiz") return { alternates: quizAlternates, path: quizPath(locale), name: quizPage[locale].h1, track: "quiz" };
  if (id === "football") return { alternates: footballAlternates, path: footballPath(locale), name: footballPage[locale].h1, track: "football" };
  if (id === "multi" || id === "solitaire" || id === "sports")
    return { alternates: newHubAlternates(id), path: newHubPath(id, locale), name: NEW_HUBS[id][locale].h1, track: id };
  return { alternates: categoryAlternates(id), path: categoryPath(locale, id), name: t.footer.cats[id], track: `cat-${id}` };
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
  // the description is the page's own lead (categoryCopy's counted "27 free card games" broke the no-numbers rule)
  const c = categoryCopy(locale, id);
  return pageMetadata({ locale, title: c.title, description: hubText(id, locale).lead, alternates: categoryAlternates(id), share: `cat-${id}` });
}

/** A hub or category page in the 5 Dec 2026 layout, with the site's header and footer. */
export function HubPage({ id, locale }: { id: HubId; locale: Locale }) {
  const p = pageOf(id, locale);
  return (
    <SiteShell locale={locale} alternates={p.alternates}>
      <PageTracker page={p.track} locale={locale} />
      <main>
        <HubView locale={locale} id={id} name={p.name} url={p.path} />
      </main>
    </SiteShell>
  );
}
