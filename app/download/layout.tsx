import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Download",
  description:
    "Download PingRoute from the Microsoft Store, or build it from source for macOS, Windows, Linux, iOS, and Android.",
  path: "/download",
});

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
