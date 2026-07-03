import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/guides/preparedness-checklist/print"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
