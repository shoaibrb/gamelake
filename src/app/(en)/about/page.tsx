import { LegalView, legalMetadata } from "@/components/LegalView";

export const metadata = legalMetadata("en", "about");

export default function AboutPage() {
  return <LegalView locale="en" kind="about" />;
}
