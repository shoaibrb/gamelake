import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("arcade", "en");

export default function Page() {
  return <HubPage id="arcade" locale="en" />;
}
