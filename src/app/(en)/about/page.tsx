import { textViewport } from "@/lib/seo";
import { LegalView, legalMetadata } from "@/components/LegalView";

export const metadata = legalMetadata("en", "about");

export default function AboutPage() {
  return <LegalView locale="en" kind="about" />;
}

export const viewport = textViewport;
