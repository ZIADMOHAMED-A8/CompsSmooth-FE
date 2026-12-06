import type { MetadataRoute } from "next";

import { siteInfo } from "./legal/siteInfo";

/** Public marketing, pricing and legal pages are crawlable; account pages are not useful to index. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/profile", "/usage", "/plans", "/checkout"],
    },
    sitemap: `${siteInfo.websiteUrl}/sitemap.xml`,
    host: siteInfo.websiteUrl,
  };
}
