import { HomeView } from "@/components/HomeView";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const t = getDictionary("en");
const alternates = Object.fromEntries(locales.map((l) => [l, localePath(l)])) as Record<Locale, string>;

export const metadata = pageMetadata({ locale: "en", title: t.metaTitle, description: t.metaDescription, alternates });

export default function Home() {
  return <HomeView locale="en" />;
}
