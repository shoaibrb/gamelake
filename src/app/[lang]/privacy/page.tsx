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
  return isLocale(lang) ? legalMetadata(lang, "privacy") : {};
}

export default async function LocalePrivacyPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LegalView locale={lang} kind="privacy" />;
}

export const viewport = textViewport;
