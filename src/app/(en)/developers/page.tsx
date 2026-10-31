import { DevelopersView, developersMetadata } from "@/components/DevelopersView";

export const metadata = developersMetadata("en");

export default function DevelopersPage() {
  return <DevelopersView locale="en" />;
}
