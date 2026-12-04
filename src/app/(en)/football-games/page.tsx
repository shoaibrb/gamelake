import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("football", "en");

export default function Page() {
  return <HubPage id="football" locale="en" />;
}
