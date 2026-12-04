import { HubPage } from "@/components/hubs/HubPage";
import { IoGamesView, ioMetadata } from "@/components/IoGamesView";

export const metadata = ioMetadata("en");

export default function Page() {
  return <HubPage id="io" locale="en" />;
}
