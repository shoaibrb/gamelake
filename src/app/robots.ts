import type { MetadataRoute } from "next";
import { locales, localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = ["/admin/", "/api/", "/page-not-found/", ...locales.flatMap((l) => [localePath(l, "me/"), localePath(l, "leaderboard/"), localePath(l, "together/")])];
  return { rules: { userAgent: "*", allow: "/", disallow: privatePaths }, sitemap: `${siteUrl}/sitemap.xml` };
}
