import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("christmas", "en");

export default function Page() {
  return <HubPage id="christmas" locale="en" />;
}
