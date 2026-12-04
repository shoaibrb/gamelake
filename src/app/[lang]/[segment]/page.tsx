import { notFound } from "next/navigation";
import { DailyHubView, dailyMetadata } from "@/components/DailyHubView";
import { GuidesIndexView, guidesIndexMeta } from "@/components/GuidesIndexView";
import { DevelopersView, developersMetadata } from "@/components/DevelopersView";
import { developersSegment } from "@/lib/developerStrings";
import { CouplesView, couplesMetadata } from "@/components/CouplesView";
import { couplesSegment } from "@/lib/couples";
import { ChristmasView, christmasMetadata } from "@/components/ChristmasView";
import { christmasSegment } from "@/lib/christmas";
import { NewYearView, newYearMetadata } from "@/components/NewYearView";
import { newYearSegment } from "@/lib/newyear";
import { ValentineView, valentineMetadata } from "@/components/ValentineView";
import { valentineSegment } from "@/lib/valentine";
import { ParkourView, parkourMetadata } from "@/components/ParkourView";
import { parkourSegment } from "@/lib/parkour";
import { FriendsGamesView, friendsMetadata } from "@/components/FriendsGamesView";
import { friendsSegment } from "@/lib/friendsGames";
import { TwoPlayerGamesView, twoMetadata } from "@/components/TwoPlayerGamesView";
import { IoGamesView, ioMetadata } from "@/components/IoGamesView";
import { ioLocales, ioSegment } from "@/lib/ioGames";
import { twoLocales, twoSegment } from "@/lib/twoPlayerGames";
import { IdleGamesView, idleMetadata } from "@/components/IdleGamesView";
import { footballSegment } from "@/lib/footballHub";
import { HubPage, hubMetadata } from "@/components/hubs/HubPage";
import { onHub } from "@/lib/hubs/onHub";
import { quizSegment } from "@/lib/quizHub";
import { NEW_HUB_IDS, NEW_HUBS, newHubFromSegment, type NewHubId } from "@/lib/hubs/newHubs";
import { idleLocales, idleSegment } from "@/lib/idleGames";
import { dailySegment } from "@/lib/dailyRoute";
import { guideLocales, guidesIndexAlternates, guidesSegment } from "@/lib/guides";
import { isLocale, prefixedLocales, type Locale } from "@/lib/i18n";
import type { Viewport } from "next";
import { partialMetadata, textViewport, viewport } from "@/lib/seo";
import { CategoryView, categoryMetadata } from "@/components/CategoryView";
import { VIEW_CATEGORIES, categoryFromSlug, categorySlug } from "@/lib/categories";
import type { Category } from "@/lib/games";

/**
 * One-segment localized pages:
 * - the Daily hub (/es/diarios/, /de/taeglich/ …), in every prefixed language;
 * - the guides index (/es/guias/, /de/ratgeber/ …), only for languages that have guides;
 * - the developers page (/es/desarrolladores/, /de/entwickler/ …), in every prefixed language;
 * - the parkour games page (/tr/parkur-oyunlari/ …), in every prefixed language;
 * - the games-to-play-with-friends page (/tr/arkadaslarla-oynanacak-oyunlar/ …), in every prefixed language;
 * - the two-player / co-op page (/tr/iki-kisilik-oyunlar/ …), only where its term passes the 900 rule;
 * - the football and quiz games hubs (/es/juegos-de-futbol/, /es/quiz/ …), in every prefixed language;
 * - the category pages (/es/juegos-de-mesa/, /de/brettspiele/ …), in every prefixed language.
 */
type Params = Promise<{ lang: string; segment: string }>;

export const dynamicParams = false;

/** The guides index can be pinch-zoomed; the rest keep the lock. */
export async function generateViewport({ params }: { params: Params }): Promise<Viewport> {
  const { lang, segment } = await params;
  return isLocale(lang) && segment === guidesSegment[lang] ? textViewport : viewport;
}

export function generateStaticParams() {
  const daily = prefixedLocales.map((lang) => ({ lang, segment: dailySegment[lang] }));
  const guides = guideLocales()
    .filter((lang) => lang !== "en")
    .map((lang) => ({ lang, segment: guidesSegment[lang] }));
  const developers = prefixedLocales.map((lang) => ({ lang, segment: developersSegment[lang] }));
  const cats = prefixedLocales.flatMap((lang) =>
    VIEW_CATEGORIES.map((c) => ({ lang, segment: categorySlug[c][lang] })),
  );
  const couples = prefixedLocales.map((lang) => ({ lang, segment: couplesSegment[lang] }));
  const christmas = prefixedLocales.map((lang) => ({ lang, segment: christmasSegment[lang] }));
  const newyear = prefixedLocales.map((lang) => ({ lang, segment: newYearSegment[lang] }));
  const valentine = prefixedLocales.map((lang) => ({ lang, segment: valentineSegment[lang] }));
  const parkour = prefixedLocales.map((lang) => ({ lang, segment: parkourSegment[lang] }));
  const friends = prefixedLocales.map((lang) => ({ lang, segment: friendsSegment[lang] }));
  const two = twoLocales.filter((l) => l !== "en").map((lang) => ({ lang, segment: twoSegment[lang]! }));
  const io = ioLocales.filter((l) => l !== "en").map((lang) => ({ lang, segment: ioSegment[lang]! }));
  const idle = idleLocales.filter((l) => l !== "en").map((lang) => ({ lang, segment: idleSegment[lang]! }));
  const football = prefixedLocales.map((lang) => ({ lang, segment: footballSegment[lang] }));
  const quiz = prefixedLocales.map((lang) => ({ lang, segment: quizSegment[lang] }));
  const hubs = prefixedLocales.flatMap((lang) => NEW_HUB_IDS.map((id) => ({ lang, segment: NEW_HUBS[id][lang].segment })));
  return [...hubs, ...daily, ...guides, ...developers, ...cats, ...couples, ...christmas, ...newyear, ...valentine, ...parkour, ...friends, ...two, ...io, ...idle, ...football, ...quiz];
}

type Resolved =
  | { lang: Locale; page: "daily" | "guides" | "developers" | "couples" | "christmas" | "newyear" | "valentine" | "parkour" | "friends" | "two" | "io" | "idle" | "football" | "quiz" }
  | { lang: Locale; page: "category"; category: Category }
  | { lang: Locale; page: "hub"; hub: NewHubId }
  | null;

async function resolve(params: Params): Promise<Resolved> {
  const { lang, segment } = await params;
  if (!isLocale(lang) || lang === "en") return null;
  if (segment === dailySegment[lang]) return { lang, page: "daily" };
  if (segment === developersSegment[lang]) return { lang, page: "developers" };
  if (segment === couplesSegment[lang]) return { lang, page: "couples" };
  if (segment === christmasSegment[lang]) return { lang, page: "christmas" };
  if (segment === newYearSegment[lang]) return { lang, page: "newyear" };
  if (segment === valentineSegment[lang]) return { lang, page: "valentine" };
  if (segment === parkourSegment[lang]) return { lang, page: "parkour" };
  if (segment === friendsSegment[lang]) return { lang, page: "friends" };
  if (segment === twoSegment[lang]) return { lang, page: "two" };
  if (segment === ioSegment[lang]) return { lang, page: "io" };
  if (segment === idleSegment[lang]) return { lang, page: "idle" };
  if (segment === footballSegment[lang]) return { lang, page: "football" };
  if (segment === quizSegment[lang]) return { lang, page: "quiz" };
  const hub = newHubFromSegment(lang, segment);
  if (hub) return { lang, page: "hub", hub };
  const category = categoryFromSlug(lang, segment);
  if (category) return { lang, page: "category", category };
  if (segment === guidesSegment[lang] && guideLocales().includes(lang))
    return { lang, page: "guides" };
  return null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) return {};
  if (r.page === "daily") return dailyMetadata(r.lang);
  if (r.page === "developers") return developersMetadata(r.lang);
  if (r.page === "couples") return couplesMetadata(r.lang);
  if (r.page === "christmas") return christmasMetadata(r.lang);
  if (r.page === "newyear") return newYearMetadata(r.lang);
  if (r.page === "valentine") return valentineMetadata(r.lang);
  if (r.page === "parkour") return parkourMetadata(r.lang);
  if (r.page === "friends") return friendsMetadata(r.lang);
  if (r.page === "two") return twoMetadata(r.lang);
  if (r.page === "io") return ioMetadata(r.lang);
  if (r.page === "idle") return idleMetadata(r.lang);
  if (r.page === "football" || r.page === "quiz") return hubMetadata(r.page, r.lang);
  if (r.page === "hub") return hubMetadata(r.hub, r.lang);
  if (r.page === "category") return onHub(r.category, r.lang) ? hubMetadata(r.category, r.lang) : categoryMetadata(r.lang, r.category);
  return partialMetadata({
    locale: r.lang,
    ...guidesIndexMeta(r.lang),
    alternates: guidesIndexAlternates(),
  });
}

export default async function LocaleSegmentPage({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  if (r.page === "developers") return <DevelopersView locale={r.lang} />;
  if (r.page === "couples") return onHub("couples", r.lang) ? <HubPage id="couples" locale={r.lang} /> : <CouplesView locale={r.lang} />;
  if (r.page === "christmas") return <ChristmasView locale={r.lang} />;
  if (r.page === "newyear") return <NewYearView locale={r.lang} />;
  if (r.page === "valentine") return <ValentineView locale={r.lang} />;
  if (r.page === "parkour") return onHub("parkour", r.lang) ? <HubPage id="parkour" locale={r.lang} /> : <ParkourView locale={r.lang} />;
  if (r.page === "friends") return onHub("friends", r.lang) ? <HubPage id="friends" locale={r.lang} /> : <FriendsGamesView locale={r.lang} />;
  if (r.page === "two") return onHub("two", r.lang) ? <HubPage id="two" locale={r.lang} /> : <TwoPlayerGamesView locale={r.lang} />;
  if (r.page === "io") return onHub("io", r.lang) ? <HubPage id="io" locale={r.lang} /> : <IoGamesView locale={r.lang} />;
  if (r.page === "idle") return onHub("idle", r.lang) ? <HubPage id="idle" locale={r.lang} /> : <IdleGamesView locale={r.lang} />;
  if (r.page === "football" || r.page === "quiz") return <HubPage id={r.page} locale={r.lang} />;
  if (r.page === "hub") return <HubPage id={r.hub} locale={r.lang} />;
  if (r.page === "category")
    return onHub(r.category, r.lang) ? <HubPage id={r.category} locale={r.lang} /> : <CategoryView locale={r.lang} category={r.category} />;
  return r.page === "daily" ? (
    onHub("daily", r.lang) ? <HubPage id="daily" locale={r.lang} /> : <DailyHubView locale={r.lang} />
  ) : (
    <GuidesIndexView locale={r.lang} />
  );
}
