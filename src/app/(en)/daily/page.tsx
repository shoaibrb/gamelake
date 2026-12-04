import { HubPage } from "@/components/hubs/HubPage";
import { DailyHubView, dailyMetadata } from "@/components/DailyHubView";

export const metadata = dailyMetadata("en");

export default function DailyPage() {
  return <HubPage id="daily" locale="en" />;
}
