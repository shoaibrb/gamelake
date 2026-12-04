import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("solitaire", "en");

export default function Page() {
  return <HubPage id="solitaire" locale="en" />;
}
