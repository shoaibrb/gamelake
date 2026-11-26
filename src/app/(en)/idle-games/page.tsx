import { IdleGamesView, idleMetadata } from "@/components/IdleGamesView";

export const metadata = idleMetadata("en");

export default function Page() {
  return <IdleGamesView locale="en" />;
}
