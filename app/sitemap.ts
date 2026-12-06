import type { MetadataRoute } from "next";

import { siteInfo } from "./legal/siteInfo";

const publicPaths = ["/", "/pricing", "/terms", "/privacy", "/refund", "/login", "/signup"];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: `${siteInfo.websiteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
