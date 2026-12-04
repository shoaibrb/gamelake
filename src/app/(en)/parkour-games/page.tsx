import { HubPage } from "@/components/hubs/HubPage";
import { ParkourView, parkourMetadata } from "@/components/ParkourView";

export const metadata = parkourMetadata("en");

export default function Page() {
  return <HubPage id="parkour" locale="en" />;
}
