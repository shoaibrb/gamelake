import { HubPage, hubMetadata } from "@/components/hubs/HubPage";

export const metadata = hubMetadata("board", "en");

export default function Page() {
  return <HubPage id="board" locale="en" />;
}
