import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit Feedback",
  description:
    "Suggest a feature or improvement for PingRoute. Your idea opens as a tracked GitHub issue.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
