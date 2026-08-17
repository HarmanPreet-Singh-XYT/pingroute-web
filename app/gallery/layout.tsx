import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Screenshots of PingRoute's tab view, 4-flow grid, hop inspector, and dark mode traceroute interface.",
  path: "/gallery",
  ogImage: "/images/screenshot-4.png",
});

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
