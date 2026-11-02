import { MetadataRoute } from "next";
import { SITE_URL, tools } from "@/lib/tools";

const LAST_MODIFIED = new Date("2026-11-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [{ path: "", priority: 1.0 }, ...tools.map((tool) => ({ path: tool.href, priority: 0.8 })), { path: "/privacy-policy", priority: 0.3 }];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));
}
