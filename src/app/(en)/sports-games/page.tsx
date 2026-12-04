import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("sports", "en");

export default function Page() {
  return <HubPage id="sports" locale="en" />;
}
