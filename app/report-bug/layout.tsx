import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Report a Bug",
  description:
    "Report a bug in PingRoute. Fill out the form to open a pre-filled GitHub issue with the details maintainers need to reproduce it.",
  alternates: { canonical: "/report-bug" },
};

export default function ReportBugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
