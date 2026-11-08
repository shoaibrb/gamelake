import { textViewport } from "@/lib/seo";
import { LegalView, legalMetadata } from "@/components/LegalView";

export const metadata = legalMetadata("en", "privacy");

export default function PrivacyPage() {
  return <LegalView locale="en" kind="privacy" />;
}

export const viewport = textViewport;
