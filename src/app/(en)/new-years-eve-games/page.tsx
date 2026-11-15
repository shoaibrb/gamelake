import { NewYearView, newYearMetadata } from "@/components/NewYearView";

export const metadata = newYearMetadata("en");

export default function Page() {
  return <NewYearView locale="en" />;
}
