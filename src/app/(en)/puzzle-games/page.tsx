import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("puzzle", "en");

export default function Page() {
  return <HubPage id="puzzle" locale="en" />;
}
