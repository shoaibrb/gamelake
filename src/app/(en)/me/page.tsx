import { MyGamesView, meMetadata } from "@/components/MyGamesView";

export const metadata = meMetadata("en");

export default function MePage() {
  return <MyGamesView locale="en" />;
}
