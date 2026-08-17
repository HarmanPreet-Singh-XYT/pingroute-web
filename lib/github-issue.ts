import { GITHUB_URL } from "@/lib/links";

export function buildIssueUrl({
  title,
  body,
  labels,
}: {
  title: string;
  body: string;
  labels?: string[];
}) {
  const params = new URLSearchParams({ title, body });
  if (labels && labels.length > 0) {
    params.set("labels", labels.join(","));
  }
  return `${GITHUB_URL}/issues/new?${params.toString()}`;
}
