import { DailyHubView, dailyMetadata } from "@/components/DailyHubView";

export const metadata = dailyMetadata("en");

export default function DailyPage() {
  return <DailyHubView locale="en" />;
}
