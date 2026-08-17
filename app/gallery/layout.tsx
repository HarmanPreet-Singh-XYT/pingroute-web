import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Screenshots of PingRoute's tab view, 4-flow grid, hop inspector, and dark mode traceroute interface.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
