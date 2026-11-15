import { ParkourView, parkourMetadata } from "@/components/ParkourView";

export const metadata = parkourMetadata("en");

export default function Page() {
  return <ParkourView locale="en" />;
}
