import { textViewport } from "@/lib/seo";
import { GuidesIndexView, guidesIndexMeta } from "@/components/GuidesIndexView";
import { guidesIndexAlternates } from "@/lib/guides";
import { partialMetadata } from "@/lib/seo";

export const metadata = partialMetadata({
  locale: "en",
  ...guidesIndexMeta("en"),
  alternates: guidesIndexAlternates(),
});

export default function GuidesPage() {
  return <GuidesIndexView />;
}

export const viewport = textViewport;
