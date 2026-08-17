import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download PingRoute from the Microsoft Store, or build it from source for macOS, Windows, Linux, iOS, and Android.",
  alternates: { canonical: "/download" },
};

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
