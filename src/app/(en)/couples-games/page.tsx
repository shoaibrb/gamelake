import { HubPage } from "@/components/hubs/HubPage";
import { CouplesView, couplesMetadata } from "@/components/CouplesView";

export const metadata = couplesMetadata("en");

export default function Page() {
  return <HubPage id="couples" locale="en" />;
}
