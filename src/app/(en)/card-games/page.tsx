import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("cards", "en");

export default function Page() {
  return <HubPage id="cards" locale="en" />;
}
