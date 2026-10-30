import type { ReactNode } from "react";
import { RootHtml } from "@/components/RootHtml";

export { viewport } from "@/lib/seo";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>;
}
