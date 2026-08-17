import type { MetadataRoute } from "next";

const base = "https://pingroute.harmanita.com";

const routes = [
  { path: "", priority: 1, freq: "weekly" as const },
  { path: "/features", priority: 0.9, freq: "monthly" as const },
  { path: "/gallery", priority: 0.7, freq: "monthly" as const },
  { path: "/download", priority: 0.9, freq: "monthly" as const },
  { path: "/about", priority: 0.6, freq: "monthly" as const },
  { path: "/shortcuts", priority: 0.6, freq: "monthly" as const },
  { path: "/docs", priority: 0.8, freq: "monthly" as const },
  { path: "/faq", priority: 0.7, freq: "monthly" as const },
  { path: "/community", priority: 0.5, freq: "monthly" as const },
  { path: "/contact", priority: 0.4, freq: "yearly" as const },
  { path: "/report-bug", priority: 0.4, freq: "yearly" as const },
  { path: "/feedback", priority: 0.4, freq: "yearly" as const },
  { path: "/privacy", priority: 0.3, freq: "yearly" as const },
  { path: "/terms", priority: 0.3, freq: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
