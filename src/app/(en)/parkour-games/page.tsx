import { HubPage } from "@/components/hubs/HubPage";
import { parkourMetadata } from "@/components/hubs/hubMeta";

export const metadata = parkourMetadata("en");

export default function Page() {
  return <HubPage id="parkour" locale="en" />;
}
