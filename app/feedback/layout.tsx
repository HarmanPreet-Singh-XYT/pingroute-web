import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Submit Feedback",
  description:
    "Suggest a feature or improvement for PingRoute. Your idea opens as a tracked GitHub issue.",
  path: "/feedback",
});

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
