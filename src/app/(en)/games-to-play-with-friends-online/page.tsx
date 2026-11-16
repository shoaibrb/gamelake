import { FriendsGamesView, friendsMetadata } from "@/components/FriendsGamesView";

export const metadata = friendsMetadata("en");

export default function Page() {
  return <FriendsGamesView locale="en" />;
}
