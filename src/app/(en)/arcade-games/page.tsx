import { CategoryView, categoryMetadata } from "@/components/CategoryView";

export const metadata = categoryMetadata("en", "arcade");

export default function Page() {
  return <CategoryView locale="en" category="arcade" />;
}
