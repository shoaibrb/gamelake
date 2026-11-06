import { CategoryView, categoryMetadata } from "@/components/CategoryView";

export const metadata = categoryMetadata("en", "puzzle");

export default function Page() {
  return <CategoryView locale="en" category="puzzle" />;
}
