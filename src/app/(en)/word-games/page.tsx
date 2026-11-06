import { CategoryView, categoryMetadata } from "@/components/CategoryView";

export const metadata = categoryMetadata("en", "word");

export default function Page() {
  return <CategoryView locale="en" category="word" />;
}
