import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Ways to contribute to PingRoute — code, documentation, testing, translations, and spreading the word — plus our code of conduct.",
  alternates: { canonical: "/community" },
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
