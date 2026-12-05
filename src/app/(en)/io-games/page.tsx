import { HubPage } from "@/components/hubs/HubPage";
import { ioMetadata } from "@/components/hubs/hubMeta";

export const metadata = ioMetadata("en");

export default function Page() {
  return <HubPage id="io" locale="en" />;
}
