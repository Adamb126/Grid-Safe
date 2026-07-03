import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getGuideSlugs } from "@/lib/guides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/calculator/battery-size",
    "/calculator/tariff-savings",
    "/guides",
    "/free-guide",
    "/about",
    "/contact",
  ];

  const slugs = await getGuideSlugs();
  const guideRoutes = slugs.map((slug) => `/guides/${slug}`);

  const routes = [...staticRoutes, ...guideRoutes];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
