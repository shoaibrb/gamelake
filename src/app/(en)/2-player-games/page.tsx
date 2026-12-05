import { HubPage } from "@/components/hubs/HubPage";
import { twoMetadata } from "@/components/hubs/hubMeta";

export const metadata = twoMetadata("en");

export default function Page() {
  return <HubPage id="two" locale="en" />;
}
