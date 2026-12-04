import { HubPage } from "@/components/hubs/HubPage";
import { FriendsGamesView, friendsMetadata } from "@/components/FriendsGamesView";

export const metadata = friendsMetadata("en");

export default function Page() {
  return <HubPage id="friends" locale="en" />;
}
