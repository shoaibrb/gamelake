import { FootballGamesView, footballMetadata } from "@/components/FootballGamesView";

export const metadata = footballMetadata("en");

export default function Page() {
  return <FootballGamesView locale="en" />;
}
