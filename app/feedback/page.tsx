"use client";

import { Lightbulb, ThumbsUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import IssueForm, { type IssueField } from "@/components/IssueForm";
import { AnimateOnScroll } from "@/components/motion";
import { GITHUB_URL } from "@/lib/links";

const fields: IssueField[] = [
  { name: "title", label: "Feature or idea", type: "text", required: true, placeholder: "IPv6 support in the hop table" },
  {
    name: "area",
    label: "Area",
    type: "select",
    options: ["Multi-flow / views", "Hop table & inspector", "Charts & telemetry", "Target directory", "Export", "Platform support", "Other"],
  },
  { name: "problem", label: "What problem would this solve?", type: "textarea", required: true, rows: 3 },
  { name: "idea", label: "How do you picture it working?", type: "textarea", rows: 3 },
];

function buildTitle(v: Record<string, string>) {
  const tag = v.area ? `[${v.area}] ` : "";
  return `${tag}${v.title || "Feature request"}`;
}

function buildBody(v: Record<string, string>) {
  return `### Area
${v.area || "_"}

### Problem
${v.problem || "_"}

### Proposed Idea
${v.idea || "_"}
`;
}

export default function FeedbackPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="bg-grid glow border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted">
              <Lightbulb className="h-3.5 w-3.5 text-accent" />
              Shape what comes next
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Submit feedback
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Missing a feature, or think something could work better? This
              opens a tracked feature-request issue on GitHub.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-20">
          <AnimateOnScroll>
            <IssueForm
              fields={fields}
              labels={["enhancement"]}
              buildTitle={buildTitle}
              buildBody={buildBody}
              submitLabel="Submit as GitHub Issue"
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-surface-2 p-5 text-sm text-muted">
              <ThumbsUp className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                Already know what you want exists as a request? Search{" "}
                <a
                  href={`${GITHUB_URL}/issues?q=is%3Aissue+label%3Aenhancement`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline"
                >
                  open feature requests
                </a>{" "}
                and add a 👍 instead of opening a duplicate — it helps us
                prioritize.
              </span>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </>
  );
}
