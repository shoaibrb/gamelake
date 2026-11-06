import { CategoryView, categoryMetadata } from "@/components/CategoryView";

export const metadata = categoryMetadata("en", "board");

export default function Page() {
  return <CategoryView locale="en" category="board" />;
}
