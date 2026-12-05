import { HubPage } from "@/components/hubs/HubPage";
import { couplesMetadata } from "@/components/hubs/hubMeta";

export const metadata = couplesMetadata("en");

export default function Page() {
  return <HubPage id="couples" locale="en" />;
}
