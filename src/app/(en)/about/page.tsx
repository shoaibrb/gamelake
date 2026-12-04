import { textViewport } from "@/lib/seo";
import { AboutView, aboutMetadata } from "@/components/about/AboutView";

export const metadata = aboutMetadata("en");

export default function AboutPage() {
  return <AboutView locale="en" />;
}

export const viewport = textViewport;
