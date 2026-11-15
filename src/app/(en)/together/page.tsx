import { TogetherView, togetherMetadata } from "@/components/TogetherView";

export const metadata = togetherMetadata("en");

export default function TogetherPage() {
  return <TogetherView locale="en" />;
}
