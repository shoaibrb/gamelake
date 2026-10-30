import {
  GuidesIndexView,
  guidesIndexDescription,
  guidesIndexTitle,
} from "@/components/GuidesIndexView";
import { guidesPath } from "@/content/articles";
import { englishMetadata } from "@/lib/seo";

export const metadata = englishMetadata({
  title: `${guidesIndexTitle} | GameLake`,
  description: guidesIndexDescription,
  path: guidesPath,
});

export default function GuidesPage() {
  return <GuidesIndexView />;
}
