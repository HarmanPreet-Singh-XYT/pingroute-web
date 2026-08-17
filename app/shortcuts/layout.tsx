import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Keyboard Shortcuts",
  description:
    "Full keyboard shortcut reference for PingRoute — flow tabs, probing controls, export, target directory, and system diagnostics.",
  path: "/shortcuts",
});

export default function ShortcutsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
