import { SupportView, supportMetadata } from "@/components/SupportView";

export const metadata = supportMetadata("en");

export default function SupportPage() {
  return <SupportView locale="en" />;
}
