import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Why PingRoute exists, how it's built with Flutter, Fluent UI, fl_chart, and dart_ping, and its commitment to local-first, private network diagnostics.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
