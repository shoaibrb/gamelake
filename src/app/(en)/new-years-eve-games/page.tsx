import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("newyear", "en");

export default function Page() {
  return <HubPage id="newyear" locale="en" />;
}
