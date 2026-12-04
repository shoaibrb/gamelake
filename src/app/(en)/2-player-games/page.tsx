import { HubPage } from "@/components/hubs/HubPage";
import { TwoPlayerGamesView, twoMetadata } from "@/components/TwoPlayerGamesView";

export const metadata = twoMetadata("en");

export default function Page() {
  return <HubPage id="two" locale="en" />;
}
