import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore PingRoute's multi-flow tabs, split and grid views, real-time hop telemetry, hop inspector, incident log, target directory, and export tools.",
  alternates: { canonical: "/features" },
};

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
