import { CategoryView, categoryMetadata } from "@/components/CategoryView";

export const metadata = categoryMetadata("en", "cards");

export default function Page() {
  return <CategoryView locale="en" category="cards" />;
}
