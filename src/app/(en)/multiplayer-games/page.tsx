import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("multi", "en");

export default function Page() {
  return <HubPage id="multi" locale="en" />;
}
