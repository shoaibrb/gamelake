import { notFound } from "next/navigation";
import { SupportView, supportMetadata } from "@/components/SupportView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? supportMetadata(lang) : {};
}

export default async function LocaleSupportPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SupportView locale={lang} />;
}
