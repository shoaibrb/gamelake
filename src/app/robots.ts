import type { MetadataRoute } from "next";
import { locales, localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // /cdn-cgi/: Cloudflare's Email Obfuscation rewrites mailto links to /cdn-cgi/l/email-protection, a 404 for crawlers
  // that run no JavaScript (Ahrefs counted it as a broken link on every page). The setting stays on.
  const privatePaths = ["/admin/", "/api/", "/cdn-cgi/", "/page-not-found/", ...locales.flatMap((l) => [localePath(l, "me/"), localePath(l, "leaderboard/"), localePath(l, "together/")])];
  return { rules: { userAgent: "*", allow: "/", disallow: privatePaths }, sitemap: `${siteUrl}/sitemap.xml` };
}
