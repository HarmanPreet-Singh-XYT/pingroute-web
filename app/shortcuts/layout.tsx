import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keyboard Shortcuts",
  description:
    "Full keyboard shortcut reference for PingRoute — flow tabs, probing controls, export, target directory, and system diagnostics.",
  alternates: { canonical: "/shortcuts" },
};

export default function ShortcutsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
