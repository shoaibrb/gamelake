import { textViewport } from "@/lib/seo";
import { LegalView, legalMetadata } from "@/components/LegalView";

export const metadata = legalMetadata("en", "terms");

export default function TermsPage() {
  return <LegalView locale="en" kind="terms" />;
}

export const viewport = textViewport;
