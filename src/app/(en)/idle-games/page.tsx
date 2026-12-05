import { HubPage } from "@/components/hubs/HubPage";
import { idleMetadata } from "@/components/hubs/hubMeta";

export const metadata = idleMetadata("en");

export default function Page() {
  return <HubPage id="idle" locale="en" />;
}
