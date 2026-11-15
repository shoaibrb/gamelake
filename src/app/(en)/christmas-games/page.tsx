import { ChristmasView, christmasMetadata } from "@/components/ChristmasView";

export const metadata = christmasMetadata("en");

export default function Page() {
  return <ChristmasView locale="en" />;
}
