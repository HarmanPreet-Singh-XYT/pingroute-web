import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "Explore PingRoute's multi-flow tabs, split and grid views, real-time hop telemetry, hop inspector, incident log, target directory, and export tools.",
  path: "/features",
  ogImage: "/images/screenshot-1.png",
});

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
