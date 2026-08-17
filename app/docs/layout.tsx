import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "PingRoute documentation — installation, interface tour, multi-flow probing, hop inspector, export formats, and troubleshooting.",
  alternates: { canonical: "/docs" },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
