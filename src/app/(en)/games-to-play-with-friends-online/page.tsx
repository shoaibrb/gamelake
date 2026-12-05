import { HubPage } from "@/components/hubs/HubPage";
import { friendsMetadata } from "@/components/hubs/hubMeta";

export const metadata = friendsMetadata("en");

export default function Page() {
  return <HubPage id="friends" locale="en" />;
}
