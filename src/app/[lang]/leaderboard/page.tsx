import { notFound } from "next/navigation";
import { LeaderboardView, leaderboardMetadata } from "@/components/LeaderboardView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? leaderboardMetadata(lang) : {};
}

export default async function LocaleLeaderboardRoute({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LeaderboardView locale={lang} />;
}
