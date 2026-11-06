import { CouplesView, couplesMetadata } from "@/components/CouplesView";

export const metadata = couplesMetadata("en");

export default function Page() {
  return <CouplesView locale="en" />;
}
