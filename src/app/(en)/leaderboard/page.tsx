import { LeaderboardView, leaderboardMetadata } from "@/components/LeaderboardView";

export const metadata = leaderboardMetadata("en");

export default function LeaderboardRoute() {
  return <LeaderboardView locale="en" />;
}
