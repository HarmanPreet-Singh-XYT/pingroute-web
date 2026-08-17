import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Report a Bug",
  description:
    "Report a bug in PingRoute. Fill out the form to open a pre-filled GitHub issue with the details maintainers need to reproduce it.",
  path: "/report-bug",
});

export default function ReportBugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
