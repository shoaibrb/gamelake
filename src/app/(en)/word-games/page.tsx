import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("word", "en");

export default function Page() {
  return <HubPage id="word" locale="en" />;
}
