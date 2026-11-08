import { textViewport } from "@/lib/seo";
import { notFound } from "next/navigation";
import { LegalView, legalMetadata } from "@/components/LegalView";
import { isLocale, prefixedLocales } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang } = await params;
  return isLocale(lang) ? legalMetadata(lang, "terms") : {};
}

export default async function LocaleTermsPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LegalView locale={lang} kind="terms" />;
}

export const viewport = textViewport;
