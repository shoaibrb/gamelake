import { HubPage } from "@/components/hubs/HubPage";
import { IdleGamesView, idleMetadata } from "@/components/IdleGamesView";

export const metadata = idleMetadata("en");

export default function Page() {
  return <HubPage id="idle" locale="en" />;
}
