import { MetadataRoute } from "next";

// Update when the content changes: a date that moves on every build teaches Google to ignore it.
const LAST_MODIFIED = "2026-12-29";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://testyourmouse.com";

  // Lista de todas las rutas con sus prioridades
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/click-visualizer", priority: 0.8 },
    { path: "/double-click", priority: 0.8 },
    { path: "/cps-test", priority: 0.9 },
    { path: "/scroll-test", priority: 0.8 },
    { path: "/tracking-jitter", priority: 0.8 },
    { path: "/polling-rate-test", priority: 0.8 },
    { path: "/reaction-time-test", priority: 0.8 },
    { path: "/ghost-click-test", priority: 0.8 },
    { path: "/mouse-latency-test", priority: 0.8 },
    { path: "/angle-snapping-test", priority: 0.8 },
    { path: "/1-second-cps-test", priority: 0.8 },
    { path: "/pro-tools", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));
}
