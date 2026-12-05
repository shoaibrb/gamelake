import { HubPage } from "@/components/hubs/HubPage";
import { dailyMetadata } from "@/components/hubs/hubMeta";

export const metadata = dailyMetadata("en");

export default function DailyPage() {
  return <HubPage id="daily" locale="en" />;
}
