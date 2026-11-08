import { ContributeView, contributeMetadata } from "@/components/ContributeView";

export const metadata = contributeMetadata("en");

export default function ContributePage() {
  return <ContributeView locale="en" />;
}
